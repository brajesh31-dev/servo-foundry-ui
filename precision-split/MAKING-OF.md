# Precision Split: one total, two complementary allocations

The illustrated chamber has two colored compartments separated by a physical movable divider. Both have a real native allocation slider beneath the chamber. Unlike an independent comparator or an ordered interval, this control has one invariant: A + B equals the configured total. A change to either side changes the other by the complementary amount, so the chamber depicts actual retained allocation rather than two unrelated meters.

The original responsive SVG uses one fixed 400-pixel-wide chamber from x50 to x450. The A rectangle starts at x50 and has width A/total × 400. The B rectangle begins exactly at x50+widthA and has width 400−widthA. The divider translates to their boundary, so neither overlap nor gap is fabricated. Zero allocation yields an empty A rectangle and full B rectangle; total allocation reverses that. The centered sum and numeric readout make the same invariant legible without relying on color.

## Normalize one dimension, derive the other

Total is an integer 1–1000, default100. Step is a positive integer no larger than total, with effective step1 when the requested integer does not divide total. This keeps both endpoints valid and ensures the complementary allocation also lies on the same step lattice. A missing/invalid A value defaults to a rounded fallback half of the total and then snaps. Finite input rounds, snaps and clamps to the inclusive 0..total domain.

A is the authoritative stored attribute. B is derived as total−A. Setting B snaps and clamps its input and inversely assigns A. The value getter always returns a fresh {a,b} object. The setter accepts either field and preserves the invariant; if both A and B are supplied, A is authoritative rather than attempting to reconcile contradictory inputs. A total or step change re-normalizes exposed A and derived B under new bounds. It may leave the old raw A attribute intact until reassignment; a caller that wants a clamp to persist across later total expansion can assign the normalized A back explicitly.

This makes the two input routes physically linked while avoiding two independent sources of truth. Both native sliders share the actual total and effective step; one slider exposes A, the other exposes B. They carry descriptive names and aria-valuetext including both allocations and the total.

## Gesture, forms and visibility

Each native range interaction records its starting allocation A in a per-input map. Actual input changes emit composed input with the current pair and total. A native committed change emits change only when final A differs from that gesture's start. Unchanged endpoints and programmatic updates do not create commits. Disconnection, disabling and reset clear pending range-start entries so old gestures are not reused.

The host's named native form value is one JSON string containing A and B. Total is configuration and is not separately serialized. State restoration reads that pair and re-normalizes against current total/step; reset restores the first connected A under current configuration. Disabled host or fieldset prevents native interaction and excludes the form field. Each shadow root owns its own pair, controls and events.

The [consumer example](examples/consumer.html) changes the actual linked sliders and displays previews, committed pair snapshots, total and actual FormData. An application-owned “allocate half” action demonstrates silent programmatic updates rather than pretending a user moved a slider. The example is a fictional allocation UI, not connected to resources, equipment or any service.
