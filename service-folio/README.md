# Service Folio · RF-17

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/service-folio/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Service Folio is a real single-open accordion in a hinged tool-case motif. The three mechanical covers disclose independently slotted application content. The consumer can insert actual interactive HTML, not just placeholder labels, and closing the cover does not discard its input state.

## Local use

```sh
npm pack ./service-folio --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The manifest is private during development; these local archive commands do not claim a registry release.

```html
<script src="service-folio/service-folio.js" defer></script>
<rf-service-folio value="inspection">
  <div slot="inspection"><label><input type="checkbox"> Reviewed</label></div>
  <div slot="parts"><p>Local reference list</p></div>
  <div slot="notes"><label>Note <input type="text"></label></div>
</rf-service-folio>
```

## API

| API | Contract |
| --- | --- |
| `value` | inspection, parts, notes, or empty to close all. Invalid becomes empty. |
| `inspection-label`, `parts-label`, `notes-label` | Literal optional replacement titles. |
| Named slots | inspection, parts, notes; actual consumer content is maintained in light DOM. |
| `disabled` | Blocks native header actions, does not erase content. |
| `reset()` | Restores first connected open panel, not mutable state in host content. |
| `input`, `change` | Actual user toggle only, composed and bubbling with detail.value. |

A programmatic selection is silent and does not report a user action. The disclosure component is navigation/presentation, not itself a form value. Embedded native controls behave according to the consumer's own form and data handling.

## Design choreography and accessibility

Each case plate has a fixed hinge and a latch-driven lid. The lid rotates open when the matching native header's expanded state changes; the region below is then genuinely exposed. When closed, the panel is hidden so its controls are not in ordinary focus traversal. Opening and closing preserves the slotted nodes rather than cloning them. The heading contains a real button with aria-expanded, an explicit region relationship and visible focus outline. Up/Down/Home/End move between native headers, Enter and Space activate them. If host state hides a focused content panel while the header is enabled, focus returns to that panel's header. Reduced motion disables the lid and panel transition while preserving disclosure.

The example includes a local checkbox and a text field to demonstrate actual input persistence, not an application saving or recording service notes on its own. Provide meaningful content and labels for your application; test the actual integration.

## Verification

Check exclusive open state, closed behavior, native keyboard focus and activation, slotted value persistence, hidden panel and focus handoff, disabled header actions, event counts, malformed value normalization, independent instances and narrow viewport behavior. The current registry and exact hosted run, not the presence of this guide, determine verification state.

Original MIT software, original SVG geometry, silent and dependency-free browser runtime.
