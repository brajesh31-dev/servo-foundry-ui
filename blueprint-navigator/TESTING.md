# Blueprint Navigator verification

The [fifteenth browser suite](../tools/test-fifteenth-controls.cjs) checks initial centered state; native horizontal/vertical sliders change both axes; zoom End to250; exact SVG transform string; Home resets neutral; actual pointer drag moves to x100,y50; exactly one commit; Escape during subsequent drag restores prior state, no new change; clamping and disable; native form serialization/reset and disabled omission. Historical [registry](../registry.json) records commit d8b4c8389fa0f2f505ef6389e27b334d00b1a348 / Pages 51840808686, widths1280/390/320; new consumer not yet hosted-tested.

| Regression | Expected |
| --- | --- |
| omitted/invalid/empty attrs | x0,y0,zoom100 |
| fractional pan/zoom and extremes | snapped and bounded exactly |
| partial setter x only | y,zoom unchanged, no host event |
| native slider unchanged value | no fabricated input/change |
| pointerup after real movement | input per changed step; one change if final differs |
| pointercancel, lost capture, Escape | restore starting view, input restoration if changed, no change |
| disable during drag | restore silently, controls disabled, form omitted |
| disconnect or explicit reset mid-drag | capture cleared; reset restores baseline |
| custom initial view then Home | neutral; native form reset restores custom initial |
| key Shift+Arrow, +, minus | coarse25 pan, ten percent zoom, clamped |
| independent instances | per-instance view/drag state |

In the [consumer](examples/consumer.html), start from custom baseline x10,y-5,zoom110. Move native sliders or viewport, read FormData, center, then reset via form and check output after next task. Apply partial preset, toggle disabled fieldset and verify omission. At 320/390/1280 and both motion modes, verify keyboard/pointer focus, stationary clip and crosshair and output wraps. Visual geometry is fictional; test no physical behavior. Accessibility names are checked by source/host tests but manual screen-reader quality is separate. New example syntax and links checked; compiler/host browser pending.
