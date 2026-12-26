# Tool Dock: native public API

[Live independent preview](https://brajesh31-dev.github.io/servo-foundry-ui/tool-dock/) · [Original source](tool-dock.js) · [Component demo](index.html)

## Embed a named instance

The actual original classic script registers `rf-dock` once and contains its scoped stylesheet and vector geometry. It needs browser custom elements, not a framework or runtime dependency. Copy the module into a served app; the source demo and `examples/consumer.html` are development examples, not required runtime assets.

```html
<script src="tool-dock.js" defer></script>
<rf-dock name="tool" value="SEN,CLP"></rf-dock>
```

## State and normalization

`value` property is an array of exact IDs SEN (Sensor), CLP (Clamp), PRO (Probe), BRU (Brush), in fixed catalogue order. Getter allocates fresh array. Setter filters unknown and duplicate IDs, normalizes non-array to empty, reflects comma-separated values. Attribute accepts exact comma-delimited IDs with no trimming or case folding. `disabled` reflects attribute or form-disabled ancestor.

```js
await customElements.whenDefined('rf-dock');
const el = document.querySelector('rf-dock');
el.value = ['BRU','SEN','SEN'];
console.log(el.value); // ['SEN','BRU']
el.value = [];
```

## Event contract

Each actual native checkbox change redistributes input then change with detail `{value: ServoFoundryDockTool[]}`. Native input propagation stopped. Setter/reset silent; returned arrays newly constructed on each read. Event recipients should treat snapshot as read-only rather than mutating it, since this runtime shares the selection value across the pair.

## Native form and lifecycle

Each enabled selected ID contributes a repeated native form name, use getAll. Empty or unnamed has no entries. Set the name before connection: name is not an observed attribute, so renaming alone need not refresh the cached FormData until next sync. Native reset/reset() restore selection captured on latest connection. No separate formStateRestoreCallback.

## Accessible mechanism

Native labelled checkbox group, Tab visits each and Space toggles independently. Label text includes name and code; 0..4 count mirrors actual checked IDs. Focus outline around slot survives invisible native input. Reduced motion retains final seated geometry. Four labelled native checkbox overlays in responsive four-column grid. Each original slot SVG viewBox112×182, has separate part, bracket, and indicator; state translates part from −19px to +13px, seats bracket and lights indicator. scopeSVG prefixes internal references per dock slot, isolating gradient identifiers in the shadow tree.

## Consumer boundary

The original browser-local mechanism represents sample state only. Never infer equipment motion, repair, authorization or authenticated measurement from a UI value. Host code owns actual validation, persistence and actions. Do not insert private application data into demos. The private original development manifest is not a public registry claim; published scope/version/contents must be verified independently. See [collection security policy](../SECURITY.md) for reporting and [component README](README.md) for local source use.
