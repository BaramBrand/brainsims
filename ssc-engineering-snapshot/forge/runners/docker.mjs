import fs from "node:fs/promises";
import { constants as fsConstants } from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const IMAGE_DIGEST = /^.+@sha256:[a-f0-9]{64}$/;
const SHA256 = /^[a-f0-9]{64}$/;

const digest = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

function validateInputs({ job, artifactPath, image, timeoutMs }) {
  if (!job || typeof job !== "object" || Array.isArray(job)) throw new Error("job_must_be_object");
  if (typeof artifactPath !== "string" || !artifactPath.trim()) throw new Error("artifact_path_required");
  if (typeof image !== "string" || !IMAGE_DIGEST.test(image)) throw new Error("immutable_image_digest_required");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1000 || timeoutMs > 15 * 60 * 1000) throw new Error("invalid_timeout");
  if (process.platform === "win32" || typeof process.getuid !== "function" || typeof process.getgid !== "function") {
    throw new Error("posix_runner_host_required");
  }
}

function mountArg(source, target, readonly = false) {
  if (source.includes(",")) throw new Error("mount_path_contains_unsupported_comma");
  return `type=bind,src=${source},dst=${target}${readonly ? ",readonly" : ""}`;
}

/**
 * Execute the existing static-web assembler in a separately managed Docker
 * worker. The image must be prebuilt, reviewed and pinned by digest.
 * This adapter deliberately does not build images, install packages, expose
 * credentials, enable network access, or run arbitrary project scripts.
 */
export async function runDockerStaticWebJob({
  job,
  artifactPath,
  image,
  dockerPath = "docker",
  timeoutMs = 120_000,
  maxBufferBytes = 1_000_000,
  execFileImpl = execFileAsync,
}) {
  validateInputs({ job, artifactPath, image, timeoutMs });
  if (!Number.isInteger(maxBufferBytes) || maxBufferBytes < 1024 || maxBufferBytes > 10_000_000) {
    throw new Error("invalid_max_buffer");
  }

  const destination = path.resolve(artifactPath);
  const destinationParent = path.dirname(destination);
  await fs.mkdir(destinationParent, { recursive: true });
  try {
    await fs.access(destination);
    throw new Error("artifact_file_exists");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "ssc-forge-docker-"));
  const inputDir = path.join(tempRoot, "input");
  const outputDir = path.join(tempRoot, "output");
  await fs.mkdir(inputDir, { mode: 0o700 });
  await fs.mkdir(outputDir, { mode: 0o700 });
  const jobPath = path.join(inputDir, "job.json");
  await fs.writeFile(jobPath, `${JSON.stringify(job)}\n`, { mode: 0o400, flag: "wx" });

  const uid = process.getuid();
  const gid = process.getgid();
  const args = [
    "run", "--rm", "--pull=never",
    "--network=none", "--read-only",
    "--cap-drop=ALL", "--security-opt=no-new-privileges:true",
    "--pids-limit=64", "--memory=512m", "--cpus=1",
    "--user", `${uid}:${gid}`,
    "--tmpfs", "/tmp:rw,noexec,nosuid,size=16m",
    "--workdir", "/tmp",
    "--mount", mountArg(inputDir, "/input", true),
    "--mount", mountArg(outputDir, "/output"),
    image,
    "node", "/opt/ssc/forge/worker.mjs",
    "--job", "/input/job.json",
    "--out", "/output/site",
    "--artifact", "/output/artifact.tar",
  ];

  try {
    const result = await execFileImpl(dockerPath, args, {
      timeout: timeoutMs,
      maxBuffer: maxBufferBytes,
      windowsHide: true,
    });
    const artifactBytes = await fs.readFile(path.join(outputDir, "artifact.tar"));
    const artifactSha256 = digest(artifactBytes);
    const stdout = typeof result.stdout === "string" ? result.stdout.trim() : "";
    let workerResult;
    try { workerResult = JSON.parse(stdout); } catch { throw new Error("worker_result_invalid_json"); }
    if (workerResult.status !== "SUCCEEDED" || workerResult.artifactSha256 !== artifactSha256) {
      throw new Error("worker_artifact_verification_failed");
    }
    await fs.copyFile(path.join(outputDir, "artifact.tar"), destination, fsConstants.COPYFILE_EXCL);
    return {
      status: "SUCCEEDED",
      provider: "docker-isolated",
      jobId: workerResult.jobId,
      sourceRevision: workerResult.sourceRevision,
      artifactPath: destination,
      artifactBytes: artifactBytes.length,
      artifactSha256,
      image,
      isolation: {
        network: "none",
        rootFilesystem: "read-only",
        capabilities: "all-dropped",
        noNewPrivileges: true,
        memory: "512m",
        cpus: 1,
        pids: 64,
      },
    };
  } finally {
    await fs.rm(tempRoot, { recursive: true, force: true });
  }
}

export function isPinnedContainerImage(image) {
  return typeof image === "string" && IMAGE_DIGEST.test(image);
}
