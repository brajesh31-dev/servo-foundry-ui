# Servo Foundry UI

**An original robot workshop where the mechanism is the interface.**

Servo Foundry is a development-stage library of physically expressive, browser-native UI controls by Brajesh Kumar. Its fixed initial scope is **50 independently useful controls**, selected once from the requested 30–300 range. The count refers to real reusable components, not demo variants, artwork files, repeats, or placeholder entries.

## Development status

| Milestone | Status |
| --- | --- |
| Repository creation | Complete |
| Original workshop concepts | Defined |
| First four interactive prototypes | Source preparation and hosted verification pending |
| Verified live components | 0 at repository initialization |
| Target | 50 distinct controls |
| GitHub Pages, releases and code-only packages | Pending actual verification |

We will update this table based on completed verification rather than counting prepared work as shipped.

## Design thesis

A person operates a physical mechanism and that same object changes the underlying UI value. The control remains meaningful without its animation, and the animation reflects the committed state. The goal is not a dashboard, an illustration beside a generic input, or themed colors on a default control.

The workshop visual language uses enamel-coated brass, aged green-grey instrument steel, visible bolts, insulated contacts, accurately aligned rails and warm amber controls. Cyan-green indicates actual engagement, with text as a redundant indication. Original vector and procedural art is authored for the mechanisms. No reference repository's artwork, character, source code, or distinctive component scene is copied.

## First prototype set

| Original control | Actual functionality | Physical mechanism |
| --- | --- | --- |
| Iris Coupler | Boolean switch | Engage or release the central rotor with independently moving jaws. |
| Optic Gantry | Range input | Drag a real optical carriage along a calibration screw and track its value. |
| Tool Dock | Multiple selection | Seat or lift independent sensor, clamp, probe and brush modules. |
| Bench Assembly | Controlled progress indicator | The service robot gains mechanically separate parts as the supplied progress advances. |

Prototype source will be uploaded in coherent one-file changes. The public gallery will distinguish working source previews from verified releases.

## Reference benchmarks

The following repositories are creative and engineering benchmarks, not templates:

- [CelRift UI](https://github.com/brajesh31-dev/CelRift-UI): expressive motion, native custom elements, reusable state, animation engine and contracts.
- [StencilKit UI](https://github.com/brajesh31-dev/stencilkit-ui): material interactions, visible reversal, physical controls and event-driven commitments.
- [RelicKit UI](https://github.com/brajesh31-dev/relickit-ui): registered rendered parts, physically meaningful contact, linked mechanisms and cancellation.
- [ColossusKit UI](https://github.com/brajesh31-dev/colossuskit-ui): miniature scenes as native controls, visible functional animation, responsive keyboard and form integration.

## Engineering standards

Each component should have a separate folder and native Web Component implementation, configurable values and attributes, semantic controls, real events, state and disabled behavior, reset/reversal where meaningful, touch and pointer input, keyboard navigation, visual feedback, system reduced motion, responsive sizing and tests. The application owns business actions and authorization; animation never invents a successful result.

Document exact installation and usage, event payloads, input boundaries, accessibility limits, sample interactions, tests, making-of and artwork provenance. Include source, isolated demos, a searchable gallery and a manifest or registry with the verified inventory. Use meaningful documentation and fixtures, never manufactured file counts.

## Distribution and verification

Original authored software will use MIT. Illustrations and optional media receive explicit provenance and rights documentation; public GitHub Packages are code-only, and public npm is not in scope. Registered and installed versions, real tags and release assets are recorded only after successful verification. GitHub Pages deployment via GitHub Actions must run browser tests and validate the artifact before reporting a live component.

## Safety and privacy

The controls are fictional browser-local interfaces, not actual physical machinery control or remote services. Do not enter secrets, confidential information, or dangerous commands in demos. The initial development prototype is silent. No external assets, analytics, remote requests or protected media are required.
