# Rack Position verification plan

Exact draft source [rack-position.js](rack-position.js) was inspected. Source and this consumer are not yet hosted/browser/compiler verified. The following are required assertions, not past results.

| Interaction | Expected |
| --- | --- |
| omitted shape/value | 3x4, row1,column1; exactly one checked |
| shape0/99/fraction/nonfinite | bounds 1..6, nearest integer, default as applicable |
| value row outside shape | bounded valid coordinate |
| direct partial setter | other coordinate retained, zero events |
| ArrowLeft/Right boundary | same row, circular columns |
| ArrowUp/Down boundary | same column, circular rows |
| Home/End | first/last column in current row |
| Space/click new cell | one input then change, exact coordinate detail |
| same selected radio click | no semantic pair |
| resize shape focused | focus returns to effective radio if possible |
| shrink then expand with unchanged raw attrs | previously out-of-grid raw coordinate may reappear |
| effective fieldset disable | all radios disabled, named FormData absent |
| native form reset | first connected coordinate bounded by live shape |
| two racks | independent radio grouping and state |

In [consumer](examples/consumer.html), begin custom 3x4 row2,column3; use keyboard wrap and pointer, read actual named JSON, apply a partial preset then resize to2x2 and back. Native reset is observed on next task, after default reset. Test 1280/390/320, reduced and normal motion, all cell accessible names, focus, unique checked state, no horizontal overflow and no page errors. Screen reader review remains manual. Local script syntax and eventual relative references checked; no hosted claim.
