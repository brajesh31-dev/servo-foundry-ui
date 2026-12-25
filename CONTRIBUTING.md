# Contributing to Servo Foundry UI

Thank you for contributing original, genuinely functional UI work. Servo Foundry's design goal is that the mechanical metaphor conveys the real control's state. Contributions should improve usable behavior, correctness, maintainability, accessible interaction or actual documentation, not inflate component/file/commit counts.

## Get the source running

Clone the repository normally and start a local static server from the checkout. Do not serve your home directory.

```sh
git clone https://github.com/brajesh31-dev/servo-foundry-ui.git
cd servo-foundry-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

The gallery uses self-contained classic JavaScript custom elements, system fonts and authored SVG/CSS. Each component folder has an independent entry script and standalone page. See [README](README.md) for exact current inventory and [design](DESIGN.md) for the visual language. Use local sample values only; never enter private data or account credentials. Do not add external assets, remote telemetry, copyrighted soundtrack or undocumented production dependencies.

## A real control contribution

A proposed control must be an independently useful browser UI component. Describe the user value, relevant input/selection/interaction semantics, actual state contract, consumer-owned actions and accessible replacement or native control. Design artwork around the hit target and meaningful state. Do not produce visual variants of an existing control as separate components unless they implement materially different useful behavior. Keep fictional machinery only: a mechanical-looking control never operates a physical machine or authorizes a concrete real-world action.

Each accepted component should include:

- One native custom element script with a stable independent tag and lifecycle.
- Standalone demo that exercises real component state and events, rather than pretending a remote result.
- Responsive code-authored original mechanism; reduced-motion behavior and readable textual output.
- Specific README with name, API, attributes, properties, events, reset/disabled/form semantics if relevant, and exact local npm pack/install usage.
- Actual tests with the expected values, keyboard/pointer behavior, distinct instances, actual form data if applicable and safe input handling.
- Useful developer examples, typed contracts and making-of notes where their source warrants them.
- An explicit registry entry, gallery entry, standalone link, and consistent local manifest; preserve prior entries.

Keep input state and animation separate. Native range/checkbox/color/text/file/date/time controls should retain native behavior; transparent overlays must be tested with actual input, not only programmatic assignment. Slotted regions should preserve real consumer content and focus. Use a bounded data model, reject invalid IDs, render dynamic labels using safe text, and dispatch actual user events once per state change or commit. Avoid inventing security claims or progress.

## Source and testing workflow

The maintainer works on a single main branch and meaningful one-path commits. Preserve existing checks and protection settings. When a collaborator contributes through a normal review, the owner reviews the actual diff and results before accepting. Never inflate commit counts with unchanged files, manufacture duplicate issues/PRs, bypass branch or review protections, or claim a change was tested when it was not.

Test the source before uploading. The root repository check verifies the actual registry and entry path correspondence. Hosted workflow installs a pinned development browser; do not treat a failed local browser install as a passing test.

```sh
node tools/verify-site.cjs
node tools/verify-pack.cjs
```

The full hosted suites run actual behavior across desktop and mobile widths; see [testing](docs/TESTING.md) for the exact commands and known evidence. The declaration compiler gate checks TypeScript consumers in strict mode. The isolated archive check packs only reviewed local files and installs into a temporary offline consumer without package scripts. Do not run publish commands just to check a local tarball. Use the exact source revision and record real failures.

In a browser test, change the actual control using its native interaction, inspect the final property and visible state, and verify the event payload. Check disabled and reset. Include boundary and invalid values, and test no unwanted mutation/event with rejected inputs. For a form-associated component, test actual FormData and a disabled fieldset. For motion, compare final state in both normal and reduced-motion conditions; neither should depend on artwork alone. New tests should catch real regressions rather than simplify assertions to pass.

## Reviewing changes

Check the entire relevant diff, not just the title. Confirm the change solves its stated issue, handles state and validity, renders data safely, respects the original design quality, and includes an appropriate test or reproducible evidence. Examine unintended effects on existing behavior, packaging, security and disclosure. Provide concrete actionable review feedback and allow corrections.

Do not approve or merge unrelated, empty, duplicate, unverified or self-reviewed changes simply to increase recorded activity. Keep real build failures visible until resolved. When a valid issue is addressed, include the actual fix and evidence in its record; don't close it merely because work has begun.

## Documentation and release

Documentation should explain the current source, not market a future feature as complete. Use exact local install commands if public package names are not actually published. Add original illustrations or making-of descriptions only where they clarify behavior. Link to actual standalone demos, exact hosted evidence and known limitations. Check all relative paths, headings and claims.

The package registry target is GitHub Packages for original code only. The static gallery is deployed through GitHub Actions. Public releases and registry packages must reflect reviewed source, package inventory, checksums and actual successful verification. Until then, development manifests stay private. See [security](SECURITY.md), [support](SUPPORT.md) and [release process](docs/PACKAGE-RELEASE.md).

## Community

Be constructive and specific. Respect original code/art and contributors, privacy, and the repository's [code of conduct](CODE_OF_CONDUCT.md). Use private vulnerability reporting for security issues rather than public exploitation details.
