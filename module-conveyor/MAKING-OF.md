# Making Module Conveyor

The four pucks ride a ridged dark rail, each with a different originally drawn faceplate: circular optics, crossed servo rotor, logic chip leads, and a fork-shaped coupler. The illustration actually changes order, rather than surrounding a generic sortable list. Each of four native buttons owns a fixed slot node and position number. Rendering updates plate color, visible SVG group, name, aria-label and aria-pressed from the current draft or committed order. The pickup effect lifts the selected module and exposes an offset shadow. Fixed slot nodes retain stable pointer capture even when artwork changes.

## Order and interaction

There are three distinct layers: current attribute-derived normalized order, private provisional array, and selected ID. The selected ID, not a slot index, follows movement. On pickup, the current public value is copied. On each move a splice removes the selected ID and inserts it at the destination index, bounded 0 to 3. This avoids holes or duplicates and keeps untouched items in relative order. Arrow navigation places focus on the new selected slot; Home and End move to the endpoints. Press Space/Enter on a selected button again or use Place to commit. Escape and Cancel discard all provisional moves and restore focus to the original selected module when possible.

Direct pointer sessions set capture after pickup, track whether the gesture moved, use slot client rects to map destination, and release capture with IDs cleared. The outer hitbox allows a small vertical tolerance, taking account of the lifted tile. Release outside all slots cancels. First stationary press intentionally leaves a draft; a later click places it. Suppression of positive click detail avoids duplicate pointer and click handling; keyboard-generated click works through the native button.

## Integration and accessibility

The form value always serializes the committed normalized array, even while art represents a different draft. A changed commit clones the draft, sets the attribute under a private commit guard, rerenders and sends independent copied event arrays. This prevents a consumer mutating the event array from changing the internal state. Direct updates, native reset and cancellation don't announce false changes. FormDisabledCallback suppresses interaction and cancels transient draft on fieldset disable. Disconnect clears capture and draft but doesn't replace committed attribute.

Native buttons expose understandable module names and one-based position in their accessible names. aria-pressed identifies the picked state, and auxiliary controls offer a complete non-drag path. Output explains either draft position or actual order. Narrow rail slots use minmax(0,1fr), SVG widths are fluid, text breaks if needed, and extra controls wrap. Reduced motion removes lift transition but keeps the selected slot state.

Only four IDs are designed; adding custom modules isn't part of this version's API. It is a fictional local sequence editor, not a conveyor protocol, equipment scheduler or remote operation. All visuals are self-contained and original. [API](API.md) and [testing](TESTING.md) specify behavior and regression checks.
