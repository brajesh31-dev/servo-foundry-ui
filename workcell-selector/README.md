# Workcell Selector · RF-18

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/workcell-selector/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Workcell Selector is an accessible manually activated tab component with a rotary workbench. Each indexed station corresponds to actual slotted application content. The carousel rotates the selected station to the fixed visible pointer. It does not navigate to a hidden route or claim that an external workflow is completed.

## Install locally

```sh
npm pack ./workcell-selector --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The private development manifest is a local coordinate only, not a public registry version.

```html
<script src="workcell-selector/workcell-selector.js" defer></script>
<rf-workcell-selector value="assembly">
  <div slot="assembly">Receiving area content</div>
  <div slot="inspection">Inspection content</div>
  <div slot="dispatch">Dispatch content</div>
</rf-workcell-selector>
```

## Contract

| API | Meaning |
| --- | --- |
| `value` | assembly, inspection or dispatch; invalid values fall back to assembly. |
| Named slots | assembly, inspection, dispatch. Actual supplied content is kept, even when hidden. |
| `assembly-label`, `inspection-label`, `dispatch-label` | Optional literal visible labels. |
| `disabled` | Disables tab navigation/action without clearing the selected content. |
| `reset()` | Restores first connected selected station; does not reset consumer data. |
| `input`, `change` | Actual committed new selection only; bubbling composed detail.value. |

Programmatic changes do not dispatch user events. The tab selection is not a submitted form value; independent controls in supplied panels remain consumer-owned.

## Mechanical motion and semantics

The three fixture plates are distributed at 120-degree positions around a central rotary disc. When the actual selected station changes, the mechanism takes the shortest indexed step towards the fixed pointer, and the corresponding panel is revealed. The rotary form accompanies native functionality, but the visual wheel is decorative. Native tab buttons expose role and selected state; the controlling tablist uses a roving tab stop. ArrowLeft and ArrowRight, Home and End move focus. Enter, Space and a genuine click activate the focused station. This manual activation supports content whose selection should not occur merely from keyboard exploration.

Only the selected station panel is visible, and actual slotted state persists between choices. The tab and panel IDs are scoped within the shadow tree. A programmatic change away from a focused content panel moves focus to the selected tab when enabled. Reduced motion removes the rotary interpolation while preserving selection.

## Verify

Test focus movement before selection, native activation, shortest station rotation, correct chosen panel, slotted checkbox/text persistence, disabled/reset, programmatic change with no forged user event, independent instances, narrow viewport and reduced motion. The exact hosted browser regression is recorded separately in the registry. No hardware, workflow backend or external media is used.

Original MIT software, local original SVG rendering.
