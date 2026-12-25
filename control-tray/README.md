# Control Tray

**Development source preview; hosted verification pending.** Open the physical cassette and choose an actual app-owned command, with keyboard focus restitution. The component emits a selected ID; it does not execute a command.

## Local use

Open the [standalone demo](index.html) from a static server, or load `control-tray.js` into an HTML document. Build the private preview with `npm pack ./control-tray --offline --ignore-scripts`. `@brajesh31-dev/servo-foundry-control-tray` is a proposed registry name, not a published package claim.

## Actual interaction contract

The `commands` property and JSON attribute accept up to twelve distinct named entries `{id,label,disabled?}`. IDs and labels are literal, trimmed and bounded; duplicates/invalid entries are filtered; empty arrays mean no commands. `open` tracks actual menu availability and `disabled` blocks user opening. Changing commands closes the old drawer. Native trigger Enter/Space opens the first enabled item, ArrowUp opens the last. Arrow keys wrap through enabled items, Home/End jump, Escape or selection restores trigger focus, outside pointer and Tab departure close without taking focus. The exact composed `command` event detail is `{id,label}`; application code owns execution. Test literal labels, disabled skips, selection event count, focus, outside closure, programmatic silent reset and independent instances.

## Boundaries

The native mechanism is the semantic control, not a static image. SVG and CSS artwork are original and local, with reduced-motion support. No external equipment, network request, credential, audio or third-party image is used. Production integration requires independently verifying your own application behavior.

## Detailed developer resources

- [Making of](MAKING-OF.md): exact geometry, semantic state and lifecycle design.
- [Testing](TESTING.md): actual component-specific contracts and historical evidence.
- [Standalone consumer](examples/consumer.html): independent app-owned local state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event detail.
