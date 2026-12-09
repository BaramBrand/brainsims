import test from "node:test";
import assert from "node:assert/strict";
import {
  BUILD_TARGETS,
  BUILDER_SIDECARS,
  buildProjectFiles,
  createForgeJob,
  createBuildDemo,
  createZipArchive,
  crc32Hex,
  slugifyProjectName,
  dartPackageName
} from "./build-lab.js";

test("lists all supported demo targets and only catalogued builder sidecars", () => {
  assert.deepEqual(BUILD_TARGETS.map((item) => item.id), ["web", "research", "workflow", "flutter"]);
  assert.deepEqual(BUILDER_SIDECARS.map((item) => item.id), ["base44", "dyad", "bolt-diy", "appsmith"]);
  assert.ok(BUILDER_SIDECARS.every((item) => item.status.includes("not connected")));
});

test("slugifies names into safe Forge project identifiers", () => {
  assert.equal(slugifyProjectName("Hello, SSC!"), "hello-ssc");
  assert.equal(slugifyProjectName("../../"), "ssc-project");
});

test("generates a responsive web starter and a Forge-compatible job contract", () => {
  const input = { title: "Signal Dashboard", summary: "A safe project brief.", target: "web", moduleId: "flesh-out" };
  const files = buildProjectFiles(input);
  const job = createForgeJob(input, files);
  assert.ok(files.some((file) => file.path === "index.html"));
  assert.ok(files.some((file) => file.path === "app.js"));
  assert.equal(job.target, "static-web");
  assert.equal(job.schemaVersion, "1.0");
  assert.ok(job.files.every((file) => /\.(html|css|js|json|md|svg|txt)$/i.test(file.path)));
  assert.equal(job.projectId, "signal-dashboard");
});

test("escapes user input before inserting it into generated HTML", () => {
  const files = buildProjectFiles({ title: "<script>alert(1)</script>", summary: "Safe <img src=x onerror=alert(1)>", target: "web", moduleId: "oracle" });
  const html = files.find((file) => file.path === "index.html").content;
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(html.includes("&lt;img"));
  assert.ok(!html.includes("<script>alert(1)</script>"));
});

test("generates separate research, workflow and Flutter project scaffolds", () => {
  const research = buildProjectFiles({ title: "Research Desk", summary: "Compare the evidence.", target: "research", moduleId: "oracle" });
  const workflow = buildProjectFiles({ title: "Safe Workflow", summary: "Design a gated flow.", target: "workflow", moduleId: "flesh-out" });
  const flutter = buildProjectFiles({ title: "Mobile Desk", summary: "A mobile workspace.", target: "flutter", moduleId: "wifi-signal-radar" });
  assert.ok(research.some((file) => file.path === "research/evidence-policy.md"));
  assert.ok(workflow.some((file) => file.path === "workflow.json"));
  assert.ok(flutter.some((file) => file.path === "lib/main.dart"));
});

test("quotes Flutter package descriptions so colons and quotes remain valid YAML scalars", () => {
  const summary = 'A safe mobile app: user says "review before publish".';
  const files = buildProjectFiles({
    title: "Mobile Desk",
    summary,
    target: "flutter",
    moduleId: "flesh-out"
  });
  const pubspec = files.find((file) => file.path === "pubspec.yaml").content;
  assert.ok(pubspec.includes("description: " + JSON.stringify(summary)));
});

test("creates valid Dart package identifiers for numeric and reserved-word slugs", () => {
  assert.equal(dartPackageName("signal-dashboard"), "signal_dashboard");
  assert.equal(dartPackageName("2026-field-planner"), "ssc_2026_field_planner");
  assert.equal(dartPackageName("class"), "ssc_class");
});

test("uses the same sanitized Dart package identifier in pubspec and widget test imports", () => {
  const files = buildProjectFiles({
    title: "2026 Field Planner",
    summary: "A mobile planning workspace.",
    target: "flutter",
    moduleId: "flesh-out"
  });
  const pubspec = files.find((file) => file.path === "pubspec.yaml").content;
  const widgetTest = files.find((file) => file.path === "test/widget_test.dart").content;
  assert.match(pubspec, /^name: ssc_2026_field_planner$/m);
  assert.ok(widgetTest.includes("package:ssc_2026_field_planner/main.dart"));
});

test("rejects missing briefs, invalid targets and unknown module IDs", () => {
  assert.throws(() => buildProjectFiles({ title: "Valid", summary: "", target: "web", moduleId: "flesh-out" }), /project_brief_required/);
  assert.throws(() => buildProjectFiles({ title: "Valid", summary: "Brief", target: "unknown", moduleId: "flesh-out" }), /unsupported_build_target/);
  assert.throws(() => buildProjectFiles({ title: "Valid", summary: "Brief", target: "web", moduleId: "not-a-module" }), /unknown_project_module/);
});

test("ZIP builder creates a valid stored archive with CRC32 and central directory", () => {
  assert.equal(crc32Hex("123456789"), "cbf43926");
  const archive = createZipArchive([{ path: "index.html", content: "<h1>test</h1>" }, { path: "README.md", content: "test package" }]);
  const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
  assert.equal(view.getUint32(0, true), 0x04034b50);
  assert.equal(view.getUint32(archive.length - 22, true), 0x06054b50);
  assert.equal(view.getUint16(archive.length - 12, true), 2);
});

test("archive builder rejects duplicate and traversal paths", () => {
  assert.throws(() => createZipArchive([{ path: "../escape.txt", content: "no" }]), /unsafe_archive_path/);
  assert.throws(() => createZipArchive([{ path: "same.txt", content: "" }, { path: "same.txt", content: "" }]), /duplicate_archive_path/);
});

test("complete Build Lab demo returns package-ready state without claiming compilation, agent execution or deployment", () => {
  const result = createBuildDemo({ title: "Research Studio", summary: "Build a traceable evidence review app.", target: "web", moduleId: "oracle" });
  assert.equal(result.status, "PACKAGE_READY");
  assert.ok(result.forgeJob);
  assert.equal(result.steps.find((step) => step.id === "compile").state, "NOT_RUN");
  assert.equal(result.steps.find((step) => step.id === "agents").state, "NOT_RUN");
  assert.equal(result.steps.find((step) => step.id === "deploy").state, "NOT_RUN");
  assert.ok(result.files.some((file) => file.path === "ssc-forge-job.json"));
});
