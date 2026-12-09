import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { runDockerStaticWebJob, isPinnedContainerImage } from "./docker.mjs";

const job = {
  schemaVersion: "1.0", jobId: "ssc-docker-test-001", projectId: "ssc-forge",
  sourceRevision: "test-revision", target: "static-web",
  files: [{ path: "index.html", content: "<h1>isolated</h1>" }],
};
const image = `ghcr.io/example/ssc-forge@sha256:${"a".repeat(64)}`;
const sha = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

test("requires an immutable image digest", async () => {
  assert.equal(isPinnedContainerImage(image), true);
  assert.equal(isPinnedContainerImage("node:22"), false);
  await assert.rejects(
    runDockerStaticWebJob({ job, artifactPath: "/tmp/a.tar", image: "node:22" }),
    /immutable_image_digest_required/
  );
});

test("uses deny-by-default container flags and verifies the returned artifact", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ssc-docker-test-"));
  const artifactPath = path.join(root, "result.tar");
  const bytes = Buffer.from("test archive");
  const execFileImpl = async (_command, args) => {
    assert.ok(args.includes("--network=none"));
    assert.ok(args.includes("--read-only"));
    assert.ok(args.includes("--cap-drop=ALL"));
    assert.ok(args.includes("--pull=never"));
    assert.ok(args.includes("--security-opt=no-new-privileges:true"));
    const outputMount = args.find((arg) => arg.includes("dst=/output"));
    const outputDir = outputMount.split(",").find((part) => part.startsWith("src=")).slice(4);
    await fs.writeFile(path.join(outputDir, "artifact.tar"), bytes);
    return { stdout: JSON.stringify({ status: "SUCCEEDED", jobId: job.jobId, sourceRevision: job.sourceRevision, artifactSha256: sha(bytes) }), stderr: "" };
  };
  const result = await runDockerStaticWebJob({ job, artifactPath, image, execFileImpl });
  assert.equal(result.status, "SUCCEEDED");
  assert.equal(result.provider, "docker-isolated");
  assert.equal(result.artifactSha256, sha(bytes));
  assert.deepEqual(await fs.readFile(artifactPath), bytes);
  await assert.rejects(runDockerStaticWebJob({ job, artifactPath, image, execFileImpl }), /artifact_file_exists/);
});

test("rejects invalid timeout and output buffer limits before dispatch", async () => {
  const neverRun = async () => { throw new Error("docker_must_not_run"); };
  await assert.rejects(
    runDockerStaticWebJob({ job, artifactPath: "/tmp/ssc-invalid-timeout.tar", image, timeoutMs: 999, execFileImpl: neverRun }),
    /invalid_timeout/
  );
  await assert.rejects(
    runDockerStaticWebJob({ job, artifactPath: "/tmp/ssc-invalid-buffer.tar", image, maxBufferBytes: 10, execFileImpl: neverRun }),
    /invalid_max_buffer/
  );
});
