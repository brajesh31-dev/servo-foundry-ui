# Integrating the controls into a local application

![Original diagram of the component state flow](../art/servo-state-flow.svg)

Servo Foundry exposes native custom elements that make a fictional physical mechanism the actual control. The application still owns its domain data and side effects. A visual spring, guard, status light or prompt is not evidence of a real machine action.

## Mounting and isolation

Load only the component script you need, then instantiate its custom element. Each registered tag and its standalone demo is recorded in [registry.json](../registry.json). For local development use an HTTP static server. Browser shadow roots contain each mechanism, native control and styling, so two instances do not share private selection, timer, graph or editor state. Test two instances instead of relying on visual isolation.

```html
<script src="servo-foundry-ui/gear-ratio/gear-ratio.js" defer></script>
<rf-gear-ratio name="example" value="direct"></rf-gear-ratio>
```

This is a relative local path example, not a claim that a registry version is already available. Use the [package release guide](PACKAGE-RELEASE.md) for private offline archives and verified future registry installation.

## Distinguish value, preview and command

Some components expose committed state through value; input indicates a user's change in progress or immediate mutable state, and change indicates commitment. Do not assume all component values are strings: Servo Trim uses an object, Tool Dock uses an array and Optical Tray represents a local File. Use the relevant component guide for exact shapes.

- **Gear Ratio:** a literal choice, suitable for a named form value. Confirm actual choice through the property and event.
- **Module Conveyor:** the reversible ordering interaction has a draft and a commitment; do not persist a temporary preview simply because the artwork moved.
- **Reset Coil:** emits a request for the app to reset its own state. The request itself does not assert that external state was restored. See [its guide](../reset-coil/README.md).
- **Core Relay:** receives explicit app status. Do not use a decorative success state as a substitute for a confirmed outcome.
- **Routing Matrix:** source arming is transient; the committed edge set changes only when a destination is toggled or a listed link removed.
- **Control Tray:** the command identifier and label are emitted once. The consumer decides whether to accept, ignore or handle it.
- **Vent Hood:** disclosure manages visibility of actual slotted nodes; closing does not delete the consumer's input value.
- **Inspection Timer:** uses a browser-local monotonic deadline. Pausing freezes remaining time. It is not an operating-system alarm or remote job.

## Native form integration

For components that explicitly implement ElementInternals and form association, use ordinary named form controls. Verify actual FormData and native form constraints. A disabled fieldset excludes a named value. A programmatic reset restores the component's initial state without inventing user input events.

```html
<form id="settings">
  <rf-gear-ratio name="ratio" value="direct"></rf-gear-ratio>
  <rf-paint-cartridge name="color" value="#168b77"></rf-paint-cartridge>
  <button type="submit">Read local values</button>
  <button type="reset">Restore defaults</button>
</form>
```

The consumer should intercept submission if it is only a local prototype. FormData values and events must be treated as application input, not trusted authority or remote effects. A native File selected through Optical Tray is not uploaded by that component.

## Programmatic changes and events

Use the element's documented properties rather than mutating its private shadow-tree markup. Programmatic changes are generally silent unless a specific command contract states otherwise. Observe the mechanism and data after setting a property; do not synthesize user events simply to update the consumer.

Use the [strict TypeScript contract check](../tools/types-consumer.ts) to catch incorrect assignments. Type definitions do not replace actual browser behavior testing. Some attributes normalize input, clamp bounds, or reject invalid choices; read the normalized property rather than assuming the assigned value was accepted literally.

## Accessibility and reduced motion

The visual material provides feedback, while native keyboard controls, named values and focus preserve functionality. System reduced-motion preference should not change semantic state or event correctness. Avoid clipping controls or hiding focus indicators when you embed components inside cards. See [Accessibility verification](ACCESSIBILITY-VERIFICATION.md).

## Integration boundaries

Do not treat any demonstration as hardware control, an access-control mechanism, authentication, financial authorization, or safety infrastructure. Keep external service calls in your application layer, obtain appropriate consent and validate all inputs at the actual trust boundary. This library does not transmit or persist sample form data.
