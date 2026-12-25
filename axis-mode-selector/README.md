# Axis Mode Selector

A real native finite select mapped to a rotating mechanical switch. The numbered ring and actual native option order share the same index; choosing an available mode moves the physical knob. Disabled options remain visible and explicitly labelled unavailable in the native select, but cannot be chosen. The modes are fictional local view labels, not machinery modes.

## Contract

Load the script and use `<rf-axis-mode-selector name="mode" value="horizontal"></rf-axis-mode-selector>`. Default modes horizontal, vertical, paired, legacy (disabled). `options` is an array of up to eight unique trimmed nonempty `{id,label,disabled}` objects (disabled true only), or JSON attribute. Missing options uses defaults, malformed options yields empty. Values are valid enabled IDs; an unknown/disabled ID falls back to first enabled option, and no enabled choices yields an empty value and disabled native select. Option updates normalize the exposed current state silently; if a previously stored ID becomes valid again it can be exposed unless caller explicitly reassigns normalized value. `label` customizes native label. Actual native select keyboard/pointer and one input/change pair per changed choice, `{value}` details; programmatic updates silent. Named enabled form ID, omit if unavailable/disabled, reset/restore and disabled fieldset behavior.

## Verify

Default choices and unavailable option native disabled, keyboard and pointer select, actual knob angle per option, no-enabled state, malformed options/duplicates/HTML-looking label literal, invalid fallback, programmatic silence, actual FormData/reset/disabled and independent instances and 320px/reduced motion. No device/hardware/control network, sound or external resources. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./axis-mode-selector --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-axis-mode-selector` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
