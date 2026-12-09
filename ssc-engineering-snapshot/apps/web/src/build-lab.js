import { MODULES, getSectorTemplate } from "./experience-catalog.js";

export const BUILD_TARGETS = Object.freeze([
  { id: "web", label: "Static web application", description: "Responsive browser app starter. Produces an SSC Forge static-web job manifest." },
  { id: "research", label: "Research workspace", description: "Evidence-led project folder with research plan and source ledger." },
  { id: "workflow", label: "Workflow blueprint", description: "Versioned workflow proposal with roles, handoffs and acceptance gates." },
  { id: "flutter", label: "Flutter mobile starter", description: "Android/iOS Flutter project scaffold for later device and CI builds." }
]);

export const BUILDER_SIDECARS = Object.freeze([
  { id: "base44", name: "Base44 CLI + JavaScript SDK", role: "Optional project-specific backend compatibility", status: "catalogued · not connected", boundary: "MIT client tools; managed Base44 backend remains proprietary." },
  { id: "dyad", name: "Dyad", role: "Local-first desktop app authoring", status: "catalogued · not connected", boundary: "Apache-2.0 core only; src/pro is separately licensed." },
  { id: "bolt-diy", name: "bolt.diy", role: "Browser AI authoring workbench", status: "catalogued · not connected", boundary: "WebContainers commercial terms and browser key handling require review." },
  { id: "appsmith", name: "Appsmith", role: "Optional internal admin and operations UI", status: "catalogued · not connected", boundary: "Separate self-hosted service; not SSC's public app generator." }
]);

const targetIds = new Set(BUILD_TARGETS.map((target) => target.id));
const encoder = new TextEncoder();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

export function slugifyProjectName(value) {
  const slug = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 54)
    .replace(/-+$/g, "");
  return slug.length >= 3 ? slug : "ssc-project";
}

const DART_RESERVED_WORDS = new Set([
  "abstract", "as", "assert", "async", "await", "break", "case", "catch",
  "class", "const", "continue", "covariant", "default", "deferred", "do",
  "dynamic", "else", "enum", "export", "extends", "extension", "external",
  "factory", "false", "final", "finally", "for", "function", "get", "hide",
  "if", "implements", "import", "in", "interface", "is", "late", "library",
  "mixin", "new", "null", "of", "on", "operator", "part", "required",
  "rethrow", "return", "set", "show", "static", "super", "switch", "sync",
  "this", "throw", "true", "try", "typedef", "var", "void", "while", "with",
  "yield"
]);

export function dartPackageName(slug) {
  const name = String(slug ?? "").replace(/-/g, "_");
  return /^[a-z][a-z0-9_]*$/.test(name) && !DART_RESERVED_WORDS.has(name)
    ? name
    : "ssc_" + name;
}

function normalizeInput(input = {}) {
  const title = String(input.title ?? "").trim();
  const summary = String(input.summary ?? "").trim();
  const target = String(input.target ?? "web");
  const moduleId = String(input.moduleId ?? "flesh-out");
  const sectorTemplateId = String(input.sectorTemplateId ?? "business-services");
  const module = MODULES.find((entry) => entry.id === moduleId);
  const sectorTemplate = getSectorTemplate(sectorTemplateId);

  if (!title) throw new Error("project_title_required");
  if (title.length > 80) throw new Error("project_title_too_long");
  if (!summary) throw new Error("project_brief_required");
  if (summary.length > 4000) throw new Error("project_brief_too_long");
  if (!targetIds.has(target)) throw new Error("unsupported_build_target");
  if (!module) throw new Error("unknown_project_module");
  if (!sectorTemplate) throw new Error("unknown_sector_template");

  return { title, summary, target, moduleId, module, sectorTemplateId, sectorTemplate, slug: slugifyProjectName(title) };
}

function makeManifest(project) {
  return {
    schemaVersion: "1.0",
    generatedBy: "SSC Build Lab Demo",
    project: {
      name: project.title,
      slug: project.slug,
      summary: project.summary,
      target: project.target,
      moduleId: project.moduleId,
      moduleName: project.module.name,
      sectorTemplateId: project.sectorTemplateId,
      sectorTemplateName: project.sectorTemplate.name,
      sector: project.sectorTemplate.sector
    },
    execution: {
      packageGeneration: "completed_in_browser",
      compilation: "NOT_RUN",
      automatedAgentExecution: "NOT_RUN",
      deployment: "NOT_RUN",
      productionDataAccess: "NONE"
    },
    acceptanceCriteria: [
      "Review generated source and adjust requirements before implementation.",
      "Run the target platform's compiler and test suite.",
      "Perform dependency, license and secret scans before importing into a connected workspace.",
      "Require human review before signing, publishing or production deployment."
    ],
    safety: [
      "No secrets or credentials are generated or embedded.",
      "No network calls, external APIs, model inference or paid services are invoked by this demo.",
      "Generated source is untrusted until reviewed and tested."
    ]
  };
}

function webFiles(project, manifest) {
  const title = escapeHtml(project.title);
  const summary = escapeHtml(project.summary);
  const moduleName = escapeHtml(project.module.name);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${summary.slice(0, 150)}">
  <meta name="theme-color" content="#0b1020">
  <title>${title}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="shell">
    <header><span class="eyebrow">BUILT WITH SSC FORGE</span><span class="status">PROTOTYPE STARTER</span></header>
    <section class="hero">
      <p class="eyebrow">${moduleName}</p>
      <h1>${title}</h1>
      <p class="lead">${summary}</p>
      <button id="action" type="button">Test prototype interaction</button>
      <p id="feedback" role="status" aria-live="polite">Starter is ready for your next implementation step.</p>
    </section>
    <section class="grid">
      <article><span>01</span><h2>Define</h2><p>Refine the brief and confirm the acceptance criteria.</p></article>
      <article><span>02</span><h2>Build</h2><p>Implement one small, testable increment at a time.</p></article>
      <article><span>03</span><h2>Verify</h2><p>Run tests, scan dependencies and review the output before release.</p></article>
    </section>
    <footer>Starter scaffold only. Compilation, agent execution and deployment have not been performed.</footer>
  </main>
  <script src="app.js" defer></script>
</body>
</html>
`;
  const css = `:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,sans-serif;background:#0b1020;color:#ecf2ff}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(circle at 15% 0%,#1d3558 0,transparent 42%),#0b1020}.shell{width:min(1080px,calc(100% - 36px));margin:0 auto;padding:34px 0 24px}header{display:flex;justify-content:space-between;align-items:center}.eyebrow{color:#7fd8c2;font-size:.72rem;font-weight:800;letter-spacing:.15em;text-transform:uppercase}.status{border:1px solid #53637d;border-radius:99px;padding:7px 12px;color:#bfcee5;font-size:.7rem}.hero{margin:54px 0 26px;padding:clamp(28px,6vw,64px);border:1px solid #31435f;border-radius:24px;background:linear-gradient(140deg,#172944,#10192b 65%,#1c2e40);box-shadow:0 24px 80px #0005}h1{max-width:850px;margin:14px 0;font-size:clamp(2.6rem,8vw,5.6rem);line-height:.98;letter-spacing:-.055em}.lead{max-width:750px;color:#bcc9dd;font-size:1.1rem;line-height:1.7}button{margin-top:18px;border:0;border-radius:10px;padding:13px 18px;background:#7fd8c2;color:#08251f;font-weight:800;cursor:pointer}#feedback{min-height:1.5em;color:#b5c7dd}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.grid article{padding:22px;border:1px solid #2c3d57;border-radius:16px;background:#111c30}.grid article span{color:#7fd8c2;font-weight:800}.grid h2{margin:10px 0}.grid p,footer{color:#aebdd4;line-height:1.6}footer{padding:30px 4px;font-size:.85rem}@media(max-width:700px){.grid{grid-template-columns:1fr}.hero{margin-top:30px}}`;
  const js = `const action = document.querySelector("#action");\nconst feedback = document.querySelector("#feedback");\naction?.addEventListener("click", () => {\n  feedback.textContent = "Prototype interaction verified in this browser.";\n});\n`;
  return [
    { path: "index.html", content: html },
    { path: "styles.css", content: css },
    { path: "app.js", content: js },
    { path: "README.md", content: "# " + project.title + "\n\n" + project.summary + "\n\n## Next steps\n\n1. Review the generated requirements and acceptance criteria.\n2. Run the prototype locally.\n3. Add application logic and tests.\n4. Scan dependencies and review the diff before import or deployment.\n\nThis package was created by the SSC browser Build Lab. It has not been compiled, tested in a device emulator, connected to an agent runtime or deployed.\n" },
    { path: "project-manifest.json", content: JSON.stringify(manifest, null, 2) + "\n" }
  ];
}

function researchFiles(project, manifest) {
  return [
    { path: "README.md", content: "# " + project.title + "\n\n" + project.summary + "\n\nThis is an evidence-led research workspace scaffold. No external sources have been collected by generating this package.\n" },
    { path: "research/plan.md", content: "# Research plan\n\n## Question\n" + project.summary + "\n\n## Initial method\n- Define falsifiable questions and operational terms.\n- Identify primary and institutional sources before secondary commentary.\n- Record methods, sample, dates, limitations and potential conflicts.\n- Separate observed evidence, interpretation and speculation.\n- Reproduce calculations and preserve source provenance.\n\n## Module context\n" + project.module.workflowPrompt + "\n" },
    { path: "research/sources.json", content: JSON.stringify({ schemaVersion: "1.0", sources: [], note: "No sources were fetched by this local scaffold generator." }, null, 2) + "\n" },
    { path: "research/evidence-policy.md", content: "# Evidence policy\n\nLabel each claim as verified, reported, inferred, disputed, unsupported or speculative. Preserve source URLs, access dates, quotations within copyright limits, methods and uncertainty. Never fabricate a source or treat absence of evidence as proof.\n" },
    { path: "project-manifest.json", content: JSON.stringify(manifest, null, 2) + "\n" }
  ];
}

function workflowFiles(project, manifest) {
  const steps = project.module.capabilities.map((capability, index) => ({
    id: "step-" + String(index + 1).padStart(2, "0"),
    title: capability,
    owner: project.module.assignedAgent,
    state: "PROPOSED",
    requiresHumanReview: true
  }));
  return [
    { path: "README.md", content: "# " + project.title + "\n\n" + project.summary + "\n\nThis is a workflow blueprint, not an active worker deployment. Review roles, permissions, inputs and acceptance conditions before connecting a runtime.\n" },
    { path: "workflow.json", content: JSON.stringify({ schemaVersion: "1.0", name: project.title, moduleId: project.moduleId, state: "PROPOSED", steps, safety: { defaultPaused: true, leastPrivilege: true, requireApprovalForExternalSideEffects: true } }, null, 2) + "\n" },
    { path: "acceptance.md", content: "# Acceptance gates\n\n- [ ] Input contract and allowed data sources are defined.\n- [ ] Role permissions are scoped to the task.\n- [ ] Worker runtime is isolated and health-checked.\n- [ ] Tests cover failure, retry and cancellation.\n- [ ] Audit and artifact provenance are retained.\n- [ ] Human review approves consequential actions.\n" },
    { path: "project-manifest.json", content: JSON.stringify(manifest, null, 2) + "\n" }
  ];
}

function flutterFiles(project, manifest) {
  const packageName = dartPackageName(project.slug);
  const appTitle = project.title.replace(/[^A-Za-z0-9 ]/g, "").slice(0, 40) || "SSC Starter";
  const dartTitle = appTitle.replace(/'/g, "\\'");
  const dart = `import 'package:flutter/material.dart';\n\nvoid main() => runApp(const StarterApp());\n\nclass StarterApp extends StatelessWidget {\n  const StarterApp({super.key});\n  @override\n  Widget build(BuildContext context) => MaterialApp(\n    title: '${dartTitle}',\n    theme: ThemeData(colorSchemeSeed: const Color(0xFF62CDB2), useMaterial3: true),\n    home: Scaffold(\n      appBar: AppBar(title: const Text('${dartTitle}')),\n      body: const Center(child: Text('Replace this screen with the approved project UI.')),\n    ),\n  );\n}\n`;
  return [
    { path: "README.md", content: "# " + project.title + "\n\n" + project.summary + "\n\nFlutter starter scaffold. Run flutter pub get, flutter analyze and flutter test in the approved development environment. No APK has been built by the browser demo.\n" },
    { path: "pubspec.yaml", content: "name: " + packageName + "\ndescription: " + JSON.stringify(project.summary.replace(/[\r\n]/g, " ").slice(0, 240)) + "\npublish_to: none\nversion: 0.1.0+1\nenvironment:\n  sdk: '>=3.3.0 <4.0.0'\ndependencies:\n  flutter:\n    sdk: flutter\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\nflutter:\n  uses-material-design: true\n" },
    { path: "lib/main.dart", content: dart },
    { path: "test/widget_test.dart", content: "import 'package:flutter_test/flutter_test.dart';\nimport 'package:" + packageName + "/main.dart';\n\nvoid main() {\n  testWidgets('starter app renders', (tester) async {\n    await tester.pumpWidget(const StarterApp());\n    expect(find.text('Replace this screen with the approved project UI.'), findsOneWidget);\n  });\n}\n" },
    { path: "project-manifest.json", content: JSON.stringify(manifest, null, 2) + "\n" }
  ];
}

function sectorFiles(project) {
  const template = project.sectorTemplate;
  const blueprint = [
    "# " + template.name + " starter blueprint", "", template.summary, "",
    "## Primary users", ...template.primaryUsers.map((item) => "- " + item), "",
    "## Starter sections", ...template.starterSections.map((item) => "- " + item), "",
    "## Suggested workflows", ...template.workflows.map((item) => "- " + item), "",
    "## Guardrails", ...template.guardrails.map((item) => "- " + item), "",
    "## Recommended SSC modules", ...template.recommendedModules.map((item) => "- " + item), "",
    "## Implementation note",
    "This is a reviewable starter blueprint, not a deployed application, legal opinion, compliance certification or authorization to connect production data."
  ].join("\n") + "\n";
  const json = {
    schemaVersion:"1.0", id:template.id, name:template.name, sector:template.sector,
    defaultTarget:template.defaultTarget, summary:template.summary, primaryUsers:template.primaryUsers,
    starterSections:template.starterSections, workflows:template.workflows,
    guardrails:template.guardrails, recommendedModules:template.recommendedModules
  };
  return [
    {path:"sector-template.json",content:JSON.stringify(json,null,2)+"\n"},
    {path:"sector-blueprint.md",content:blueprint}
  ];
}

export function buildProjectFiles(input) {
  const project = normalizeInput(input);
  const manifest = makeManifest(project);
  let files;
  if (project.target === "web") files = webFiles(project, manifest);
  else if (project.target === "research") files = researchFiles(project, manifest);
  else if (project.target === "workflow") files = workflowFiles(project, manifest);
  else files = flutterFiles(project, manifest);
  return [...files, ...sectorFiles(project)];
}

export function createForgeJob(input, files = buildProjectFiles({ ...input, target: "web" })) {
  const project = normalizeInput({ ...input, target: "web" });
  if (!Array.isArray(files) || files.length < 1 || files.length > 100) throw new Error("invalid_forge_job_files");
  for (const file of files) {
    if (!file || typeof file.path !== "string" || typeof file.content !== "string") throw new Error("invalid_forge_job_file");
    if (file.path.startsWith("/") || file.path.includes("\\") || file.path.split("/").some((part) => !part || part === "." || part === "..")) {
      throw new Error("unsafe_forge_job_path");
    }
    if (!/\.(html|css|js|json|md|svg|txt)$/i.test(file.path)) throw new Error("unsupported_forge_job_file_type");
    if (file.content.length > 1_000_000) throw new Error("forge_job_file_too_large");
  }
  const filePaths = new Set();
  for (const file of files) {
    if (filePaths.has(file.path)) throw new Error("duplicate_forge_job_file");
    filePaths.add(file.path);
  }
  return {
    schemaVersion: "1.0",
    jobId: "ssc-" + project.slug.slice(0, 54),
    projectId: project.slug.slice(0, 64),
    sourceRevision: "ssc-build-lab-browser-demo-v1",
    target: "static-web",
    files
  };
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concat(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

export function createZipArchive(files) {
  if (!Array.isArray(files) || files.length < 1 || files.length > 100) throw new Error("invalid_archive_files");
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  const seen = new Set();

  for (const file of files) {
    if (!file || typeof file.path !== "string" || typeof file.content !== "string") throw new Error("invalid_archive_file");
    const path = file.path;
    if (path.startsWith("/") || path.includes("\\") || path.includes("\0") || path.split("/").some((part) => !part || part === "." || part === "..")) {
      throw new Error("unsafe_archive_path");
    }
    if (seen.has(path)) throw new Error("duplicate_archive_path");
    seen.add(path);

    const name = encoder.encode(path);
    const data = encoder.encode(file.content);
    if (name.length > 240 || data.length > 1_000_000) throw new Error("archive_file_too_large");
    const checksum = crc32(data);

    const localHeader = new Uint8Array(30);
    const local = new DataView(localHeader.buffer);
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, 0, true);
    local.setUint16(12, 33, true);
    local.setUint32(14, checksum, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    localParts.push(localHeader, name, data);

    const centralHeader = new Uint8Array(46);
    const central = new DataView(centralHeader.buffer);
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0x0800, true);
    central.setUint16(10, 0, true);
    central.setUint16(12, 0, true);
    central.setUint16(14, 33, true);
    central.setUint32(16, checksum, true);
    central.setUint32(20, data.length, true);
    central.setUint32(24, data.length, true);
    central.setUint16(28, name.length, true);
    central.setUint16(30, 0, true);
    central.setUint16(32, 0, true);
    central.setUint16(34, 0, true);
    central.setUint16(36, 0, true);
    central.setUint32(38, 0, true);
    central.setUint32(42, localOffset, true);
    centralParts.push(centralHeader, name);
    localOffset += localHeader.length + name.length + data.length;
  }

  const centralDirectory = concat(centralParts);
  const localData = concat(localParts);
  const end = new Uint8Array(22);
  const footer = new DataView(end.buffer);
  footer.setUint32(0, 0x06054b50, true);
  footer.setUint16(4, 0, true);
  footer.setUint16(6, 0, true);
  footer.setUint16(8, files.length, true);
  footer.setUint16(10, files.length, true);
  footer.setUint32(12, centralDirectory.length, true);
  footer.setUint32(16, localData.length, true);
  footer.setUint16(20, 0, true);
  return concat([localData, centralDirectory, end]);
}

export function createBuildDemo(input) {
  const project = normalizeInput(input);
  const files = buildProjectFiles(project);
  const forgeJob = project.target === "web" ? createForgeJob(project, files) : null;
  const packageFiles = forgeJob
    ? [...files, { path: "ssc-forge-job.json", content: JSON.stringify(forgeJob, null, 2) + "\n" }]
    : files;
  const archive = createZipArchive(packageFiles);

  return {
    id: project.slug + "-demo",
    project: { title: project.title, slug: project.slug, target: project.target, moduleId: project.moduleId, moduleName: project.module.name, sectorTemplateId: project.sectorTemplateId, sectorTemplateName: project.sectorTemplate.name, sector: project.sectorTemplate.sector },
    status: "PACKAGE_READY",
    files: packageFiles,
    fileCount: packageFiles.length,
    archive,
    archiveName: project.slug + "-ssc-starter.zip",
    forgeJob,
    steps: [
      { id: "brief", label: "Validate project brief and module boundaries", state: "PASS" },
      { id: "scaffold", label: "Generate source scaffold and project manifest", state: "PASS" },
      { id: "policy", label: "Check file paths, file types and package bounds", state: "PASS" },
      { id: "package", label: "Package project source for export", state: "PASS" },
      { id: "compile", label: "Compile and run target-platform tests", state: "NOT_RUN" },
      { id: "agents", label: "Execute connected AI workers", state: "NOT_RUN" },
      { id: "deploy", label: "Deploy to a public environment", state: "NOT_RUN" }
    ],
    nextCommand: forgeJob
      ? "node forge/worker.mjs --job ssc-forge-job.json --out ./build-output --artifact ./artifacts/" + project.slug + ".tar"
      : project.target === "flutter"
        ? "flutter pub get && flutter analyze && flutter test"
        : "Review the generated project files and add target-specific validation before execution."
  };
}

export function crc32Hex(input) {
  const bytes = typeof input === "string" ? encoder.encode(input) : input;
  return crc32(bytes).toString(16).padStart(8, "0");
}
