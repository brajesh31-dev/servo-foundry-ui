# Precision Cradle · RF-16

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/precision-cradle/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Three fictional workshop inspection parts form a genuine matching transfer UI. A bearing ring, hex insert and index pin each have an original physical silhouette and a matching receiving socket. A placement changes the actual local state, not just an image. The seated part moves visually into the cradle and its retaining clamps close. A mismatch cannot commit.

## Local use

```sh
npm pack ./precision-cradle --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

Use the local source or reviewed code-only archive. The manifest is development-private until registry publication is confirmed.

```html
<script src="precision-cradle/precision-cradle.js" defer></script>
<rf-precision-cradle value="ring"></rf-precision-cradle>
```

## API and state

| API | Meaning |
| --- | --- |
| `value` | Fresh normalized array of seated IDs in canonical ring, hex, pin order. The attribute is comma separated. |
| `selected` | Read-only draft source ID or null, not committed state. |
| `disabled` | Cancels the draft and blocks all interaction. |
| `reset()` | Restores the first connected initial placement. |
| `input`, `change` | Actual successful placement or return only; each event includes `{value,id,action}`, where action is seat or return. |

Duplicate and unknown IDs are filtered. Caller assignments are silent and cancel a stale draft. Selecting a part only starts a reversible draft; it emits no value events. Matching target activation commits, mismatched activation retains the selected source and describes the mismatch. A release outside the target and source cancels. The return action removes an occupied ID only when no draft conflicts with it. This is not a real device control or inspection result, and the element has no form association.

## Choreography and accessibility

The drawer and cradle both use native buttons with visible part labels and occupancy descriptions. The source lifts on selection; its silhouette fades out only when a matching transfer actually commits. The destination highlights the matching profile before placement and then fills the socket, closes retaining jaws and lights the indicator. A pointer drag uses capture and releases only on an actual target; a native keyboard user may select source and target in sequence with Space or Enter and cancel with Escape. The result and occupied count are announced in a text status. Returning an occupied part restores focus to its source. Color reinforces, rather than solely communicates, validity. Reduced motion preserves the same final placement with no decorative interpolation.

## Verification

Check native keyboard source and target selection, pointer click and actual drag, matching and mismatched target, cancel/outside release, return, normalized value and reset, disabled/reconnect, independent instances, actual emitted order and action, 320px viewport and reduced motion. The actual hosted evidence is recorded per revision, and the documentation should not be interpreted as certification of equipment, hardware or a remote workflow.

Original MIT software; all shape art is code-authored, silent and local.
