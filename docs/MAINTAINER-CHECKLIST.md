# Maintainer checklist

Use the following checklist for a meaningful contribution or release. Each step is intended to verify actual source and behavior, not inflate counts or turn a red check green cosmetically.

## Component review

- Identify the native semantic control and actual application-owned state. Inspect both the visual feedback and the public property/event interface.
- Confirm the original interaction works independently in its standalone demo, has appropriate keyboard access, preserves focus and handles disabled/reset state.
- Exercise actual values, form data where supported, normalized limits and explicit consumer boundaries. A screenshot alone is insufficient.
- Inspect literal text handling, any local File objects, derived values and lifecycle cleanup. Avoid external services, unreviewed content or invented hardware outcomes.

## Repository review

- Follow [CONTRIBUTING.md](../CONTRIBUTING.md) and [SECURITY.md](../SECURITY.md). Report security issues through the described private process; avoid publishing credentials or exploit details.
- Maintain the actual [registry](../registry.json), root README, [roadmap](ROADMAP.md) and [testing record](TESTING.md) with truthful distinction between source-ready and verified live.
- Check current actual GitHub Pages and documentation workflow results on the intended source, not just a previous green run.
- Preserve CodeQL and other configured security checks. An empty alert list or successful CodeQL job is not a universal security guarantee.
- Prefer a single genuinely changed path per commit in this project. Never add empty changes or delete tests only to produce activity.

## Package review

- Keep original software and authorized documentation only. Use [release readiness](../.github/workflows/release-readiness.yml) to inspect actual offline archive contents and manifests.
- Confirm all expected component tags, typed APIs, fixtures and independent examples. The archive should contain code, not external illustrations, credentials, unrelated files, or audio.
- Require the complete verified component target and meaningful developer-file inventory before registry publication. Check actual version and integrity receipt and install each exact package.
- Confirm public registry visibility separately from authenticated access. Only then create the versioned GitHub release as described in [the release process](PACKAGE-RELEASE.md).
- Document remaining limitations and release links in [the changelog](../CHANGELOG.md).

## Incident and rollback

If a hosted check fails, inspect the specific test or browser exception stack. Reproduce and fix the actual defect; avoid hidden bypasses or relaxed evidence. Keep the most recent verified Pages deployment visible until a corrected source deploy succeeds. If package publication has an uncertain outcome, inspect the exact version and receipt before resuming; do not republish blindly or switch registries.
