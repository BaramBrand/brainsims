# SSC Engineering Inspection Snapshot

This directory is a public, read-only engineering inspection snapshot copied from the private canonical repository `BaramBrand/Signal-sense-command`.

- Source repository: https://github.com/BaramBrand/Signal-sense-command
- Exact source revision: `9a30f0dc0180b6bb141b15ec7ef2209128465246`
- Snapshot purpose: make selected Build Lab, Docker artifact runner, and OpenCode runner source available for engineering review.
- This is a source snapshot, not a release, compiled product, deployment, or canonical SSC repository.
- No changes were made to the private canonical repository by this publication.

## Included source

- Browser Build Lab generator and tests
- Experience catalog dependency required by the Build Lab
- Docker static-web artifact runner and tests
- OpenCode task runner

## Engineering findings at the source revision

1. The browser Build Lab generates starter files and ZIP bytes in memory. Its demo reports compilation, automated agent execution, and deployment as `NOT_RUN`. `PACKAGE_READY` means package generation completed, not that an application was compiled or deployed.
2. The disk-backed artifact path is `forge/runners/docker.mjs`. Its temporary-directory cleanup `try/finally` begins after directory and job-file setup. Failures during setup can therefore leave temporary files behind. A correction should place all setup after `mkdtemp` inside the cleanup `try/finally`.
3. The Docker runner verifies the worker-reported SHA-256 before copying the artifact. The copy step should be followed by destination digest verification, and the source should be protected against replacement between read/hash and copy.
4. Existing Docker tests cover pinned image digests, restrictive container flags, artifact digest comparison, copying, duplicate destination rejection, and input limits. Additional failure-path cleanup, destination-integrity, and replacement-race tests are still warranted.
5. The OpenCode runner enforces pause/governance, provider approval and quota checks, task budget, runner attestation, workspace confinement, and host cleanup. No FileHandle reuse issue was identified in that file.
6. The Node FileHandle partial-stream lifecycle probe was conducted in isolated Linux sandboxes. It does not establish that the same issue occurs in SSC's real artifact path or on native Android/Termux.

## Validation status

Previously reported tests at the integration revision:
- Coordinator tests: 40/40 passed
- Build Lab tests: 12/12 passed
- Isolated SQLite migration/staging rehearsal: 22/22 passed
- Total: 74 passed, 0 failed

These results are historical reported test results, not a fresh test run performed by publishing this snapshot. The SQLite rehearsal is not a production D1 migration.

## Operational boundaries

- Production Worker pause remains enabled.
- No production D1 migration, queue dispatch, production deployment, or production mutation is authorized by this snapshot.
- AURORA remains paper/mock only.
- No claim is made that Factory Build 001 has been executed.
- Review licenses, provenance, and dependencies before reuse.
