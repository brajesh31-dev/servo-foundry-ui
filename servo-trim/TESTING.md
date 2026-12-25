# Servo Trim verification

## Historical source evidence

The existing registry identifies commit `f21494aad3a3b8c9495285d85534925b30ab8e26` and [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413) as historical preview evidence for 28 controls at 1280, 390 and 320 pixels. These new documentation, declaration and consumer files are outside that historical evidence.

The [next-control browser suite](../tools/test-next-controls.cjs) used a native X slider ArrowRight, group ArrowUp, Home, actual pointer drag to x=50 and Escape cancellation. It checked the restored vector and that no change event was added by the cancelled gesture. It also tested out-of-range programmatic assignment clamping to {x:100,y:-100}, exact serialized FormData, reset, disabled fieldset and browser widths. Preserve actual gestures and state assertions.

## Regression matrix

| Action | Assert |
| --- | --- |
| Default center | x=0,y=0; both range values and knob/link center agree. |
| X native ArrowRight with step5 | {x:5,y:0}; X alone changes. |
| Group ArrowUp then Shift+ArrowLeft | Actual y increases by 5, x changes by 50, clamped to bounds. |
| Group Home / center button | Both axes zero; no duplicate change if already centered. |
| Pointer drag from center to quarter-width right | Actual x=50 for limit100, y=0; exact projected linkage x=190, y=160. |
| Drag outside travel square | Values clamp independently to signed limit; no diagonal normalization. |
| Escape, pointercancel, lost capture | Pre-gesture vector restored; rollback input only if needed; no commit. |
| Disabled/reset during drag | Pre-gesture cancellation and cleanup silently, no accidental change; reset restores original normalized value. |
| Limit100 step6 | Effective step1; changing to step5 snaps values onto new lattice. |
| Partial programmatic assignment | x or y alone accepted, other axis unchanged; no user events. |
| Multiple instances | Values, axes, pointer state, events independent. |
| FormData, native form reset, disabled fieldset | Named JSON vector, original reset point, disabled omitted. |

Open the [consumer example](examples/consumer.html) directly. Drag within the square, Escape before release, observe rollback input with retained previous committed state. Commit a native slider key, then read form. Reset restores the initial point. The consumer distinguishes previews and actual commitment; it never treats an input preview as a persisted commit.

Test real mouse and touch-like pointer behavior, keyboard focus on pad and both sliders, layout at 320/390 widths and reduced motion. Inspect actual transformed knob position and connector path rather than relying on screenshots. Check no overflow, uncaught page errors or external network action.
