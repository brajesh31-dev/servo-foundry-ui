# Security policy

Servo Foundry UI is an original browser-native component library and static workshop-themed gallery. Its current distribution is a functional development preview. The code is not intended to control actual equipment, authorize real actions, handle sensitive records, or verify that a remote task was successful. Every control is an application-owned UI value, interaction, or local sample. No individual demo should be treated as a real safety mechanism.

## Supported source and release status

| Source | Support |
| --- | --- |
| main development preview | Security reports welcome; fixes evaluated against current source and hosted verification. |
| Reviewed GitHub release | Use its exact tag, checksums and release record when a production release exists. |
| Unpublished local packages | No registry support claim. Review the local package's actual contents before integration. |
| Unverified copies or repackaged media | Not supported by this repository. |

A passed workflow, an empty alert dashboard or an offline archive installation does not guarantee absence of vulnerabilities. Where an integrating application handles network requests, authentication, devices or private data, it is responsible for validating those actions independently.

## Report a vulnerability

Use this repository's [private vulnerability reporting](https://github.com/brajesh31-dev/servo-foundry-ui/security/advisories/new) if it is enabled. If you cannot use it, use [repository security](https://github.com/brajesh31-dev/servo-foundry-ui/security) to locate the appropriate owner reporting path. For routine visual issues, missing documentation or interaction bugs that do not expose data or undermine security, use a normal issue via [Issues](https://github.com/brajesh31-dev/servo-foundry-ui/issues).

Please include:

1. The exact repository commit or release, the component name and standalone/gallery path.
2. Browser and version, viewport, relevant feature support, and whether the behavior occurs with an isolated source checkout.
3. A minimal, fictional input or local fixture showing the incorrect behavior, without real credentials or private data.
4. Expected and observed behavior. Describe the plausible impact and whether it crosses an instance, form, document or consumer boundary.
5. Any diagnostic output necessary for reproduction, with sensitive strings removed. Share only what is needed to understand the issue.

Do not post secrets, real personal files or exploit instructions in public bug reports. Do not probe third-party sites, connected machines, accounts or infrastructure. This project only authorizes testing of your own local checkout or its non-sensitive static examples. Do not attack the hosting service. Do not expect a bounty or guaranteed response time.

## Data boundaries and threat model

The runtime components use browser-native state and local DOM/SVG rendering. Inputs and event payloads come from the consumer and must be treated as untrusted data. Use textContent or explicit finite allowlists for dynamic values rather than constructing executable markup. Restrict SVG transforms and styles to validated numbers or finite known selectors. Keep DOM queries scoped to the owning instance's shadow root. Validate form values at the consuming application's actual trust boundary; native range, required flags and MIME/extension filters are not a replacement for server or application validation.

Optical Tray accepts a local File reference, displays its supplied metadata and allows the caller to remove it. It does not read, upload, scan, transform or interpret file bytes. MIME and extension metadata can be inaccurate or malicious. No secrets, personal files or production records are required to demonstrate the component.

The gallery uses local sample state and does not claim to connect to actual machinery, devices, agents, storage, authorization systems or external services. The static examples do not contain telemetry or external media. Runtime code does not depend on npm production packages. The build/test toolchain has development-only dependencies, which still require careful version and source review.

## Maintainer verification

Repository protections are separate from functional tests. The owner has enabled private vulnerability reporting, dependency scanning, Dependabot alerts, secret scanning, push protection, malware alerts and CodeQL default scanning for JavaScript/TypeScript and GitHub Actions. Read the latest actual dashboard and run evidence before stating what was checked. The exact first observed scan, Pages run, and alert count are recorded in [testing notes](docs/TESTING.md). The absence of alerts at a recorded time is not a proof of security.

Each meaningful runtime fix needs a regression demonstrating the defect and corrected behavior. Preserve existing tests. Run the source registry check, relevant browser interaction tests, isolated offline archive verification and Pages artifact checks. Check CodeQL results after substantive changes. A package must contain only reviewed original software and relevant documentation; do not include fan art, unknown assets, credentials, generated local artifacts, or dependencies merely to increase file count.

## Disclosure and fixes

Maintain an accurate report record and distinguish confirmed defects from hypotheses. Assess scope and impact; reproduce using a safe fixture when possible. Correct the underlying defect, not the test or alert threshold. Review the patch and run relevant checks; update the report with the verified result. Do not close a valid security issue simply because a scan changed or a claim of completion is convenient. Public release notes should explain a fixed issue without publishing sensitive details. The owner may coordinate follow-up and disclosure as appropriate.

Original code is MIT licensed. See [NOTICE](NOTICE.md) for media/provenance boundaries and [contributing](CONTRIBUTING.md) for the normal workflow.
