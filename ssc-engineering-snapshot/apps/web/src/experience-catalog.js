export const DEFAULT_LOADOUT = 'A';

export const LOADOUTS = Object.freeze([
  Object.freeze({
    id: 'A',
    name: 'Core workspace',
    badge: 'Default',
    preload: 'light',
    summary: 'Fast startup for everyday work. Loads the command center, shared workspace views, template gallery and lightweight planning tools.',
    includes: ['Vite command center UI', 'Shared coordinator read models', 'Task and audit views', 'Offline encrypted workspace cache', 'Forge planning requests', 'Selectable UI templates'],
    deferred: ['Ephemeral coding sandbox', 'GPU media renderer', 'KVM or Kubernetes runtime', 'Long-running Temporal workers'],
    guidance: 'Use for browsing, planning, research intake, review and ordinary project coordination. It does not start extra compute services.',
  }),
  Object.freeze({
    id: 'B',
    name: 'Advanced workload',
    badge: 'On demand',
    preload: 'on-demand',
    summary: 'An explicitly selected higher-capacity profile for large builds, multi-step research, isolated repair and media jobs. It is requested per job, not preloaded at sign-in.',
    includes: ['Core workspace capabilities', 'Dagger pipeline execution request', 'OpenCode task-scoped coding session request', 'OpenSandbox isolated runtime request', 'Extended artifact and provenance checks', 'Long-running workflow request'],
    deferred: ['Hosted runner capacity until ARC runner is verified', 'KVM/microVM pool until dedicated host is enrolled', 'OpenBao/SPIRE broker until deployed', 'GPU renderer until model rights and worker are approved'],
    guidance: 'Select only for a job that needs the extra workload profile. SSC must verify each required service, budget and policy gate before dispatch. Missing infrastructure keeps the job queued for review.',
  }),
]);

export const UI_TEMPLATES = Object.freeze([
  Object.freeze({
    id: 'vercel-command-center',
    name: 'Vercel · Command Center',
    source: 'Vercel-hosted SSC web prototype',
    sourceUrl: 'https://signal-sense-command-f59djmcqw-barambrands-projects.vercel.app',
    level: 'Beginner to advanced',
    summary: 'The primary desktop-first command workspace: navigation rail, project overview, shared task board, Forge planner, agent activity and governance.',
    preloadDescription: 'Lightweight web shell. The preview is a Vercel deployment; selecting this template changes the workspace presentation, not the production deployment target.',
    abilities: ['Monitor shared tasks and role profiles', 'Create bounded Forge planning requests', 'Inspect audit and pause state', 'Work from an encrypted offline snapshot'],
    tools: ['Vite web client', 'SSC coordinator API adapter', 'IndexedDB encrypted offline cache', 'Shared task and audit contracts'],
    infrastructure: ['Vercel preview hosting', 'Cloudflare Worker/D1 read model when connected', 'Browser session token handling'],
    guide: ['Open Overview to inspect workspace health and recent work.', 'Connect a coordinator URL and runtime token to load shared records.', 'Use Forge to submit a goal for decomposition; planning requires coordinator authorization.', 'Use Governance to inspect the pause state. Do not unpause until release gates are approved.'],
    limitations: ['Vercel preview is not production promotion.', 'Agent execution is not implied by a READY web deployment.'],
  }),
  Object.freeze({
    id: 'tinyfish-continuity-pipeline',
    name: 'TinyFish-verified · Continuity Pipeline',
    source: 'Anima continuity prototype inspected by TinyFish',
    sourceUrl: 'https://view.animaapp.com/preview/MhvqKhu_9W_9MQ4bCyipTg',
    level: 'Intermediate to advanced',
    summary: 'Operations-oriented visual language for release pipelines, pause levels, evidence gates, integration registers and controlled rollout.',
    preloadDescription: 'Design/reference template only. TinyFish was used to inspect and verify the Anima prototype; it is not itself the hosting runtime or a production workflow engine.',
    abilities: ['Explain global, workflow and rollout pause levels', 'Show PASS, FAIL, UNKNOWN and HUMAN release outcomes', 'Present integration readiness and operator guidance', 'Make production authorization visibly human-gated'],
    tools: ['TinyFish browser verification workflow', 'Anima prototype source', 'SSC release-gate and component-catalog concepts'],
    infrastructure: ['Anima preview hosting', 'TinyFish browser automation for inspection', 'SSC release policy integration still required'],
    guide: ['Use the pipeline view to inspect the three pause levels.', 'Read each gate outcome before treating a release as ready.', 'Treat UNKNOWN as a hold, never as an implicit pass.', 'Require a named human approval for production release, signing-key use, destructive infrastructure changes and global unpause.'],
    limitations: ['Prototype inspection is not an integration test.', 'Preview may require an authorized Anima session.', 'TinyFish automation must use scoped profiles and must not receive secrets in prompts.'],
  }),
  Object.freeze({
    id: 'fluttergo-mobile-workspace',
    name: 'FlutterGo · Mobile Workspace',
    source: 'FlutterGo Signal & Sense Command mobile prototype',
    sourceUrl: 'https://fluttergo.ai',
    level: 'Beginner to intermediate',
    summary: 'Touch-first mobile workspace with onboarding, home, modules, agent console, research library, AURORA workspace, audit, analytics and security settings.',
    preloadDescription: 'Mobile presentation template. It is a separate FlutterGo project and is not bundled into the Vite web client by selecting it.',
    abilities: ['Navigate SSC modules on a phone', 'Review agent and task surfaces', 'Open AURORA research workspace', 'Inspect audit, analytics and security screens'],
    tools: ['Flutter', 'Riverpod state management', 'GoRouter navigation', 'Flutter SVG and Google Fonts'],
    infrastructure: ['FlutterGo hosted project workspace', 'Android/iOS project scaffolding', 'SSC API adapter currently represented by a data port'],
    guide: ['Start with onboarding and the Home screen.', 'Open Modules to inspect available product areas.', 'Use Agent Console and Audit for oversight, not assumed live execution.', 'Open AURORA for the mock/research workspace and verify its connection state before trusting displayed data.'],
    limitations: ['A Flutter project existing does not prove an APK has passed device acceptance.', 'The current AURORA port and mock catalog must be replaced or connected to approved live APIs before live operational claims.'],
  }),
]);

export const MODULES = Object.freeze([
  Object.freeze({
    id: 'flesh-out',
    assignedAgent: 'architect',
    name: 'Flesh Out',
    category: 'Product engineering',
    level: 'Beginner to advanced',
    summary: 'Turn a rough idea, incomplete prototype or backlog into a scoped, testable implementation plan.',
    capabilities: ['Requirements and acceptance-criteria drafting', 'Architecture and dependency planning', 'Incremental implementation and test planning'],
    workflowTitle: 'Flesh Out implementation brief',
    workflowPrompt: 'Flesh Out: refine the supplied product goal into a scoped, dependency-aware implementation plan with acceptance criteria, test cases, security boundaries and a staged delivery sequence. Do not deploy or change production state.',
    boundaries: ['Creates a coordinator-backed planning workflow; execution remains subject to runner availability and approval.', 'Does not claim code has been changed until a real runner records artifacts and test evidence.'],
  }),
  Object.freeze({
    id: 'media-forge',
    assignedAgent: 'architect',
    name: 'Media Forge',
    category: 'Creative production',
    level: 'Intermediate to advanced',
    summary: 'Build a rights-aware media brief with scenes, shots, continuity references, render settings and QA requirements.',
    capabilities: ['Screenplay and scene-graph planning', 'Character, environment and prop continuity', 'Render-job specifications and editorial QA'],
    workflowTitle: 'Media Forge production brief',
    workflowPrompt: 'Media Forge: create a rights-aware production plan with a screenplay outline, scene and shot IDs, continuity bible, asset provenance, model/provider requirements, render settings, budget caps and human review criteria. Do not render, publish or use unapproved likeness/voice assets.',
    boundaries: ['ComfyUI/GPU rendering and media artifact custody are not yet deployed.', 'No external publishing or rights assumptions; human review is required.'],
  }),
  Object.freeze({
    id: 'aurora',
    assignedAgent: 'data',
    name: 'AURORA',
    category: 'Research and paper trading',
    level: 'Advanced',
    summary: 'Evaluate market hypotheses, source quality and historical signals in a research-first, mock-only workflow.',
    capabilities: ['Research registry and source-quality review', 'Strategy hypothesis and risk-rule planning', 'Paper-trading/backtest workflow specification'],
    workflowTitle: 'AURORA research and paper-simulation request',
    workflowPrompt: 'AURORA: prepare a research-only analysis plan. Validate data provenance and freshness, define a falsifiable strategy hypothesis, specify an out-of-sample backtest and realistic fees/slippage, and report risk metrics and limitations. MOCK/PAPER ONLY. No broker connection, live orders, financial transfers or investment claims.',
    boundaries: ['Mock simulator is not a live trading system and no brokerage execution is available.', 'No real-money trading, credential collection or autonomous investment action.'],
  }),
  Object.freeze({
    id: 'oracle',
    assignedAgent: 'research',
    name: 'ORACLE',
    category: 'Knowledge and decision support',
    level: 'Beginner to advanced',
    summary: 'Turn a question or evidence bundle into a traceable research brief, competing explanations and a decision record.',
    capabilities: ['Evidence collection and source traceability', 'Hypothesis comparison and uncertainty labeling', 'Decision briefs with unresolved questions'],
    workflowTitle: 'ORACLE evidence and synthesis request',
    workflowPrompt: 'ORACLE: create a source-traceable research and decision workflow. Separate observed facts, interpretations and hypotheses; compare plausible explanations; identify missing evidence and confidence; preserve citations and a reproducible decision log. Do not fabricate sources or present speculation as established fact.',
    boundaries: ['This starts a coordinator workflow plan; it does not create a hidden autonomous oracle or guarantee external research execution.', 'External source access and any consequential action remain separately authorized.'],
  }),
  Object.freeze({
    id: 'wifi-signal-radar',
    assignedAgent: 'protocols',
    name: 'Wi-Fi Signal Radar',
    category: 'Connectivity diagnostics',
    level: 'Intermediate',
    summary: 'Analyze user-supplied Wi-Fi measurements and map signal strength, channel congestion and dead-zone trends.',
    capabilities: ['RSSI and signal-quality trend analysis', 'Channel and access-point comparison', 'Coverage survey reports and recommended measurements'],
    workflowTitle: 'Wi-Fi Signal Radar survey',
    workflowPrompt: 'Wi-Fi Signal Radar: analyze only user-authorized Wi-Fi survey data. Define a passive measurement plan, summarize RSSI by location/time, compare channel occupancy where supplied, flag coverage gaps and produce a repeatable survey report. Do not scan, deauthenticate, intercept traffic or access networks without explicit authorization.',
    boundaries: ['Browser-only clients cannot reliably perform native Wi-Fi scans; device-native permissions and a trusted collector are required.', 'No packet capture, credential extraction, deauthentication or unauthorized network probing.'],
  }),
]);

export function resolveLoadout(id = DEFAULT_LOADOUT) {
  return LOADOUTS.find(loadout => loadout.id === id) || LOADOUTS.find(loadout => loadout.id === DEFAULT_LOADOUT);
}

export function getTemplate(id) {
  return UI_TEMPLATES.find(template => template.id === id) || null;
}

export const SECTOR_TEMPLATES = Object.freeze([
  Object.freeze({ id:"business-services", name:"Business & Professional Services", sector:"Business", defaultTarget:"web", summary:"A client and operations workspace for service intake, qualification, estimating, delivery and follow-up.", primaryUsers:["Owners and operators","Client-service teams","Project and field coordinators"], starterSections:["Client and opportunity register","Service catalog and scope","Estimate and approval record","Project delivery board","Quality review and follow-up"], workflows:["Intake → qualification → estimate → owner approval","Approved scope → delivery milestones → quality review","Client feedback → corrective action → closeout"], guardrails:["No payment processing or financial account connection by default.","Quotes and commitments require an authorized human review.","Keep client data minimized and role-scoped."], recommendedModules:["flesh-out","oracle"] }),
  Object.freeze({ id:"media-studio", name:"Media & Creative Production", sector:"Media", defaultTarget:"web", summary:"A rights-aware studio workspace for briefs, scripts, assets, production stages, editorial review and distribution planning.", primaryUsers:["Producers and editors","Writers and designers","Rights and continuity reviewers"], starterSections:["Creative brief and audience","Script and storyboard","Asset and likeness provenance ledger","Production schedule and review","Distribution checklist"], workflows:["Brief → script/storyboard → rights review","Asset production → editorial QA → owner approval","Approved master → channel-specific export → release record"], guardrails:["Record licenses, consent and provenance for every external asset.","No automatic publishing or voice/likeness generation without approval.","Keep source assets and generated derivatives traceable."], recommendedModules:["media-forge","flesh-out"] }),
  Object.freeze({ id:"scientific-research", name:"Scientific Research & Laboratories", sector:"Science", defaultTarget:"research", summary:"A reproducible research workspace for questions, protocols, datasets, analysis, peer review and evidence synthesis.", primaryUsers:["Principal investigators","Research scientists and analysts","Data stewards and reviewers"], starterSections:["Research question and hypotheses","Protocol and preregistration","Dataset registry and data dictionary","Analysis and reproducibility log","Results, limitations and peer review"], workflows:["Question → protocol → source/data provenance","Dataset validation → analysis → independent reproduction","Results → uncertainty review → publication decision"], guardrails:["Preserve provenance, methods, versions and reproducible calculations.","Separate observation, interpretation, hypothesis and speculation.","Do not upload personal or restricted research data without an approved privacy plan."], recommendedModules:["oracle","aurora","flesh-out"] }),
  Object.freeze({ id:"education-university", name:"Education & University", sector:"Education", defaultTarget:"web", summary:"A learning and campus-operations workspace for courses, labs, advising, research programs and accessible student services.", primaryUsers:["Faculty and instructors","Students and research assistants","Advising and campus operations teams"], starterSections:["Program and course catalog","Learning outcomes and assignments","Lab and research projects","Advising and support requests","Accessibility and feedback review"], workflows:["Course setup → outcomes → accessible materials","Assignment → instructor review → feedback","Research request → ethics review → supervised project"], guardrails:["Do not claim FERPA or other regulatory compliance from this template.","Keep student records private and access-controlled.","Human instructors retain grading and consequential student decisions."], recommendedModules:["flesh-out","oracle"] }),
  Object.freeze({ id:"government-civic", name:"Government & Civic Services", sector:"Government", defaultTarget:"workflow", summary:"A transparent public-service workflow for service intake, case routing, status communication, records and human review.", primaryUsers:["Public-service administrators","Case workers and program teams","Residents and community partners"], starterSections:["Service directory and eligibility information","Request intake and consent","Case triage and assignment","Status and records timeline","Appeal, escalation and public reporting"], workflows:["Resident request → identity/data minimization → human triage","Case assignment → service delivery → status updates","Decision → explanation → appeal/escalation"], guardrails:["Do not automate eligibility, enforcement or benefit decisions.","Maintain accessible service paths and a human escalation route.","Do not claim legal, records-retention or accessibility compliance without independent review."], recommendedModules:["flesh-out","oracle"] }),
  Object.freeze({ id:"enterprise-operations", name:"Enterprise & Regulated Operations", sector:"Enterprise", defaultTarget:"workflow", summary:"A multi-team operating workspace for portfolio visibility, controlled workflows, data contracts, approvals and audit.", primaryUsers:["Program and operations leaders","Security and risk teams","Product, data and engineering teams"], starterSections:["Portfolio and service catalog","Team ownership and RACI","Data contracts and integration register","Change and approval workflow","Audit, incidents and service review"], workflows:["Request → risk classification → scoped approval","Change proposal → tests → release review","Incident → containment → evidence → corrective action"], guardrails:["Least privilege and human approval for consequential changes.","No compliance certification claims without independent validation.","Do not connect production systems or export regulated data until security review passes."], recommendedModules:["flesh-out","oracle","wifi-signal-radar"] })
]);

export function getSectorTemplate(id) {
  return SECTOR_TEMPLATES.find((template) => template.id === id) || null;
}
