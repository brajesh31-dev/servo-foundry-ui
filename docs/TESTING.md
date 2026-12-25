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
