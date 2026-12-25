# Routing Matrix verification

## Historical source evidence and scope

The registry identifies commit `6dc222816c688dffc14d80db5a5f397376e1f65c` and [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986) as earlier hosted 34-control preview evidence across 1280, 390 and 320px. The new declarations, guides and additional standalone consumer page were not part of that run.

The [tenth browser suite](../tools/test-tenth-controls.cjs) checked actual two initial SVG cables, destination disabled before source arming and no emitted graph event on source selection. Clicking a destination created a third edge; clicking its changed Disconnect label removed it. Keyboard ArrowDown focused the next source and Enter armed it. A removal button removed the exact selected pair; the final graph and SVG path counts were asserted. The suite compared six event entries (input/change lengths 3, 2, 1), tested duplicate/missing endpoint filtering, safe literal markup-looking port label, native FormData/reset/disabled fieldset, widths and browser errors.

## Regression matrix

| Interaction | Expected graph and focus state |
| --- | --- |
| Fresh graph with two edges, no source armed | Two cable paths/list items, destination buttons disabled, armedSource empty. |
| Arm Blue then navigate another source with ArrowDown | No graph events; focus goes to next native button, arming changes only on activation. |
| Connect Blue → Tray B | Third unique edge, one new path/list row, destination accessible name changes to disconnect, one input/change pair. |
| Toggle same destination again | Exact edge removed; other two edges remain; one input/change pair. |
| Remove committed list entry | Exact pair removed, focus returns to surviving removal/port where possible. |
| Replace source/destination arrays | Current exposed graph filters unavailable endpoints immediately; no synthetic events. |
| Restore temporarily removed port | Previously stored raw edge may reappear unless application explicitly commits filtered value; test normalized getter/form contract. |
| Invalid pairs, duplicates, invalid/malformed options | Safe normalization; no duplicate paths or invalid endpoints in public graph. |
| Literal labels such as <img src=x> | Visible as strings; no inserted image tag, no external request. |
| Empty enabled graph | Named form value [] rather than omitted. |
| Disabled host/fieldset and native reset | Actions disabled, disabled FormData omitted, original graph restored against current ports. |

Open the [consumer example](examples/consumer.html) from its served location. Arm a source and connect/disconnect two destinations; read actual form JSON; remove a list connection. Use the explicit “Remove Mint option permanently” button to filter the current source array and reassign normalized graph so that lost edges do not reappear when sources are restored. Reset restores the first connected normalized graph under current available ports. Check event readout distinguishes arming from a graph commit.

Verify keyboard navigation and focus after row rebuilding, two independent graph instances, long literal label wrapping, dense rail layouts, 320px/390px and reduced motion. Assert path count and actual logical edge list together; SVG colors alone are not a sufficient functional test. No page errors, external connections, hardware behavior or network acts.
