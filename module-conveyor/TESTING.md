# Module Conveyor verification

The [third browser suite](../tools/test-third-controls.cjs) at widths 1280/390/320 verifies initial order; native Space pickup plus ArrowRight changes draft only; second Space commits; exact resulting array; Escape cancellation preserves committed state; direct reset restores default; real pointer drag to slot 3; paired input/change ordering and identical details; defensive normalization of duplicate and unknown inputs. The suite checks overflow and no page errors. At 320 reduced motion is enabled.

The [registry](../registry.json) historical 43-source checkpoint is 3157203e72f0fcc4b2d9de672510895f6ce91611, Pages run 51839056926. This is prior evidence, not browser verification of this new example.

| Regression | Assert |
| --- | --- |
| empty or missing attribute, invalid raw IDs | Four unique known IDs; stable order |
| draft moves to Home/End | Committed value and form JSON still previous |
| unchanged placement | No input/change |
| changed placement | Exactly input then change, detail fresh array for each |
| mutate first input detail array | Change array and committed state unaffected |
| release outside rail, pointercancel, Escape | No commit, focus returns when possible |
| form reset after reorder | Initial connected order, no input/change |
| containing fieldset disabled during draft | Draft canceled, omitted FormData field |
| direct property assignment while draft active | Draft canceled; normalized new committed order |
| two instances | Independent selection, order and reset |

The [consumer](examples/consumer.html) uses a real named form field and snapshot of JSON FormData. First move a draft and read before placement, then Place and inspect the event log. Use native form reset and verify the read is taken in the next task after default reset. Use disabled fieldset and verify FormData omits the field, then enable and see previous order. Assigning example preset should not produce input/change. Check focus and wrapping with 320/390 width, keyboard and pointer, no preference and reduced motion. Role checks do not replace screen reader testing.

Local syntax and relative references for the new example are checked. New hosted browser/TypeScript compilation and all added cases remain pending.
