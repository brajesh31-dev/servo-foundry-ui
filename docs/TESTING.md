# Test and preview verification

The normal [Pages workflow](../.github/workflows/pages.yml) runs on `main` or an expressly requested workflow event. It uses pinned GitHub Actions and an isolated test-only Playwright 1.56.0 browser runtime. There are no production runtime dependencies. Browser installation failure or unavailable execution is a blocker, not a passing test.

## Source and artifact

```sh
node tools/verify-site.cjs
node tools/assemble-pages.cjs
node tools/verify-site.cjs _site
```

The verifier counts real distinct registry tags/slugs, checks each actual standalone script/demo/README/package manifest, and confirms the gallery contains its real tag and load path. Artifact validation checks all expected routes, not just the clone. The assembler refuses to copy into an existing `_site` directory and only copies the explicit allowlisted registry directories and selected root paths. Check source and artifact integrity before deployment.

## Browser checks

The test at [tools/test-controls.cjs](../tools/test-controls.cjs) uses the actual gallery entry point, at 1280px, 390px and 320px (reduced motion at 320px). It checks initial state, switch click and keyboard reversal, slider keyboard bounds, selection of independent dock modules, stage progression to 100% and reset, programmatic value updates, disabled-state control, document overflow and page exceptions. It exercises actual interaction results, not screenshots alone. It is not an exhaustive keyboard, screen-reader, physical-device, pointer-cancellation, form and cross-browser audit; expand meaningful regression scenarios before production release.

Hosted preview run [51817183917](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51817183917) succeeded for the exact initial preview commit `9ab1d1720434ccf9f6bc973091e1389d5aa75004`, including browser, registry, artifact and Pages deploy jobs. Four controls were then individually spot-checked in the live gallery: Coupler true, Optic 33%, two selected Tool Dock modules, Bench Assembly 25%. That run is historical evidence for its exact revision, not future code. New components count as verified only when the current hosted test matrix passes and the deployment is confirmed.

The local root environment had no working local Chromium executable; no browser pass is claimed from local syntax checks. Do not retry denied installers, skip previously meaningful checks or weaken failures. The normal hosted acceptance gate is the recorded source of truth.

## Ten-control verification checkpoint

Exact source revision [0461944](https://github.com/brajesh31-dev/servo-foundry-ui/commit/0461944e18353dfd604482cb450fff173bcc6c72) passed [hosted Pages run 51821002171](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51821002171). The original four, Gear Ratio/Servo Trim/Pivot Encoder and Service Guard/Module Conveyor/Core Relay suites all passed at widths 1280, 390 and 320 CSS pixels. Eleven offline archive installations passed (ten independent plus umbrella); the assembled registry and Pages artifact held ten actual entries. Direct deployed-gallery checks confirmed the guard opens, reviews and commits a fictional sample; optics can be moved into the second conveyor position and placed; and the relay transitions from error to ready. Historical run evidence does not prove exhaustive screen-reader, device, security or cross-browser coverage. The component source, exact tests and their limits remain authoritative.

## Thirteen-control verification checkpoint

Exact source revision [3d8e07c](https://github.com/brajesh31-dev/servo-foundry-ui/commit/3d8e07c3fe5d6d2ee1f4c017444d2c3384b5c86a) passed [hosted Pages run 51822467505](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51822467505). All four test suites passed at 1280, 390 and 320 CSS pixels, including the new capacity, interval and searchable selector suite. The suite checks actual SVG cell geometry, reduced-motion state, cap clamping, two native slider keyboard/pointer changes, named form reset/disable, explicit query/selection events, zero matches and literal dynamic label text. Fourteen offline archive installs and a fourteen-location generated sitemap passed. The public gallery was directly exercised: 65→100 capacity, interval 25–75→30–75, and search trim→committed trim. The suite is evidence for this source, not a comprehensive certification.

## Sixteen-control verification checkpoint

Exact source revision [3383f19](https://github.com/brajesh31-dev/servo-foundry-ui/commit/3383f19b9391ddb4578045237e2841ade2d36936) passed [hosted Pages run 51823929052](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51823929052). All five suites and the fourth standalone consumer suite passed, including actual dismissible notice state and focus, local File identity with picker and browser-generated drop fixture, invalid-file rejection without remote transmission, matching cradle pointer and keyboard interaction and state events. Seventeen offline code-only archives and the 17-URL sitemap passed. The public notice dismissal and ring placement were directly verified. Initial CodeQL run [51824193607](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51824193607) completed Actions and JavaScript/TypeScript jobs successfully. GitHub security pages showed zero open CodeQL, Dependabot vulnerability and malware alerts at the recorded 25 Dec 2026 23:19 IST check. This historical observation is not a guarantee no defects exist; future changes deserve their own tests and scan review.

## Nineteen-control verification checkpoint

Exact source revision [aceb94a](https://github.com/brajesh31-dev/servo-foundry-ui/commit/aceb94acd465bc5bc8fcd43669266f4be72ac6c2) passed [hosted Pages run 51825336121](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51825336121). All original suites and the new disclosure/tab/threshold suite passed at 1280, 390 and 320 CSS pixels. The actual regression exercises native disclosure and arrow-focus semantics, hidden panel state retention, literal slotted input values, programmatic focus handoff, manual tab selection, true rotary transform, native pointer and keyboard threshold input, local FormData, and reset/disabled fieldset. Twenty isolated offline code archives and the 20-URL sitemap passed. Configured CodeQL run [51825334801](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51825334801) passed both Actions and JavaScript/TypeScript jobs. These are exact historical checks, not universal device, accessibility or security certification.

## Twenty-two-control verification checkpoint

Exact revision [b9560a0](https://github.com/brajesh31-dev/servo-foundry-ui/commit/b9560a02acf51f975f9bf20d63e7925b30ad582b) passed [hosted Pages run 51826988217](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51826988217) at 1280, 390 and 320 CSS pixels. The seventh suite verified actual consumer reset, silent command counter reset, truthful history states and truncated redo branch, literal snapshot text, bounded history length, native checkbox progression, canonical selections, repeated FormData and disabled fieldset/reset. Twenty-three offline code archives and a 23-URL sitemap passed. The six-declaration strict TypeScript compiler check succeeded on the preceding docs run 51826239425 and stayed in the seventh gate. CodeQL run [51826988353](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51826988353) analyzed JavaScript/TypeScript and Actions successfully. Current source and historical run evidence remain distinct from any future change.

## Documentation integrity

Run node tools/verify-doc-links.cjs from the source checkout to validate actual local Markdown file paths and Markdown heading anchors. The checker scans the root project docs, docs/making-of, GitHub templates and registered component guides. It deliberately does not fetch external sources, publish packages or run external requests. It rejects relative paths escaping the source root. The separate documentation workflow runs this real check on meaningful documentation and registry changes. This is a portable local-link check, not an external availability or license certification.

## Twenty-five-control verification checkpoint

Exact source revision [8ec23aa](https://github.com/brajesh31-dev/servo-foundry-ui/commit/8ec23aa9b3c661e4ded2acbd50c0f66907f776a2) passed [Pages run 51828565010](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51828565010). Eighth interaction suite passed at 1280, 390 and 320 CSS pixels: actual native color value and exact two SVG fills, literal serial engraving and constraint flags, surrogate boundary, unique tags, duplicate and full-rack rejection, native removal, repeated FormData, reset and disabled fieldset. Twenty-six code-only offline archive installations, strict existing declaration gate and a 26-URL sitemap passed. CodeQL [run 51828564325](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51828564325) passed both configured Actions and JavaScript/TypeScript jobs. The work remains a verified functional preview of 25 of the 50 target controls, not the production release.

## Twenty-eight-control verification checkpoint

Exact revision [f21494a](https://github.com/brajesh31-dev/servo-foundry-ui/commit/f21494aad3a3b8c9495285d85534925b30ab8e26) passed [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413). All nine browser interaction suites passed, including native calendar and local clock values and constraints, FormData, actual timer elapsed time, pause and reconnect at 1280, 390 and 320 CSS pixels. Four standalone consumer suites, strict twelve-declaration compiler gate, twenty-nine isolated offline code archives and the 29-URL generated sitemap passed. The Pages deploy job completed successfully. Both configured CodeQL languages passed [run 51830418189](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418189). These are historical checks for the exact revision, not a universal security or accessibility certification.
