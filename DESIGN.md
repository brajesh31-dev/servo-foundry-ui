# Servo Foundry design system

## The object is the interface

Servo Foundry is a fictional robot repair workshop. Each reusable control turns a physical mechanism into an actual browser UI contract. The interface should retain its meaning if decorative movement is removed. A captured pointer action can preview a value; only an explicitly committed state changes application data. A simulation is labeled and does not imply a completed remote operation.

The four initial controls are original vector-rendered mechanical specimens, not yet the full final 50-control production collection. The visual benchmark is neither an ordinary dashboard nor a recolored stock UI.

## Material language

The instrument base is light sage enamel and bone paper (`#e4e5d9`, `#f3f1e6`); shades of cool slate and green-gray metal give depth (`#172e34`, `#334c50`, `#a7b0a7`). Copper and amber (`#e98146`, darker oxide shadows) identify touchable moving parts. Jade is a committed engagement indicator, paired with readable text. Etched rulers, screws, rails, offset shadows, bevels and clipped-corner housing are part of the mechanism. Reserve highlight and color for action or a true state, rather than covering a static surface with decorative effects.

The specimen gallery is a responsive 2-column bench with a single-column breakpoint at 780px. Each stage uses a shared consistent drawing ratio, but the mechanism itself is independently usable. Text and status remain outside decorative SVG; the visible orange rotor, optic head, modules and assembly act as recognizable affordances. Controls use buttons or native inputs inside shadow roots. The gallery does not inject duplicate IDs or mix state across instances.

## First mechanisms: visual state and function

| Control | Rest | Contact/gesture | Committed state | Reverse |
| --- | --- | --- | --- | --- |
| Iris Coupler | Jaws open; orange rotor centered. | A real switch button activates a Boolean state; rotor starts rotating and jaws translate. | Bearing engaged, green indicator and ON text; aria-checked true. | Another activation disengages; CSS transitions naturally reverse. |
| Optic Gantry | Optical head at current rail coordinate. | Native range updates physical carriage coordinate and inspection beam. | Exact numeric output mirrors native input and application events. | Drag or keyboard changes the coordinate in either direction. |
| Tool Dock | Tool modules are raised above their slots. | Individual native checkboxes pull corresponding tools into fixed sockets. | Selected module set and count, each socket lights when seated. | Deselect lifts just that module; other tools remain selected. |
| Bench Assembly | Bare robot body on specimen platter. | An application-supplied progress value changes the physical frame, limb and optic stage positions. | Four threshold transitions at 25/50/75/100, progressbar semantics and actual numeric value. | Programmatic progress can decrease or reset; sample simulation is explicitly local. |

## Runtime and integration boundary

Each current control is a single self-contained classic script which registers a uniquely named browser-native custom element and creates an open shadow root. It embeds its original SVG and style, avoiding external art requests. The root gallery is the demonstration consumer and registers event listeners, not a shared source of component state.

- `rf-coupler` has checked/value state, native button switch semantics, form value and disabled behavior.
- `rf-optic` retains a bounded 0–100 numeric value. Native input/change events are translated to composed host events with explicit values rather than double-propagating.
- `rf-dock` retains a canonical ordered array of selected module IDs. Native checkboxes remain independently focusable; the form value represents each selected module under its name.
- `rf-assembly` is a controlled display, not a form widget. Actual app value drives progress; an external local simulation is visibly labeled.

Programmatic assignment updates the view without fabricating user input events. Native semantics, visible labels and numeric/text output supplement optics and color. Current component-specific READMEs describe the public contract and integration limits. Reduced motion styles suppress decorative interpolation; source and browser testing verify actual supported behaviors, not blanket accessibility or production claims.

## Original creative process

The geometric components use separately constructed plates, moving jaws, calibrated rails, modules and assembly parts. Registration happens in shared SVG coordinate spaces. Small color changes support mechanically meaningful transitions, not a generic loading effect. All drawing is authored specifically for Servo Foundry. Reference libraries inform the engineering principle of object-as-control and meaningful timing, not copied artwork or source. For future rendered vector/raster upgrades, use original authored projections, registered moving layers and a clear source-of-truth control contract; verify each committed pose before release.

See [the 50-control roadmap](docs/ROADMAP.md), [verification](docs/TESTING.md), and individual control guides. No media is required for the first stage; original/licensed optional cues may be considered as a distinct rights-reviewed scope, with silent and reduced-motion equivalence. Public package output is code-only; no unreviewed artwork or recorded audio is included.
