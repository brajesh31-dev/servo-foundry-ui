# Routing Matrix: named logical ports and real committed edges

## A local graph, expressed as a patch panel

The original visual board has two rails of actual native port buttons with a central SVG cable space. Each named source/destination is a real option. Pressing a source arms or disarms a transient selection; it does not mutate the graph. Pressing a destination toggles the exact (armed source ID, destination ID) edge. It can create an additional connection or remove an existing pair; pressing the same destination twice reverses the same logical edit. A separate committed list shows source label → destination label and gives every edge a native removal button. No electrical wiring, networks or hardware are connected.

The two option arrays are independent: sources and destinations each accept objects with nonempty string id and label. The code trims and bounds IDs to 48 and labels to 64 UTF-16 units; it examines at most the first eight entries per rail and discards duplicates within the rail. IDs can be reused in different rails because graph endpoints are namespaced by direction. Invalid array/JSON values produce no ports; absent attributes use the built-in fictional token/tray sample.

The retained value is an array of {from,to} pairs. Validation filters malformed edges, uses sets of current source/destination IDs to remove invalid endpoints, deduplicates exact ordered pairs and caps the result at 64. Each public getter returns a newly normalized array rather than exposing mutable internal objects. The component never infers edges from a button's visual color.

Changing the configured port arrays immediately hides invalid edges from the normalized value, form and graphics. The underlying value attribute is not automatically rewritten solely by a port-array edit, so an edge referring to a temporarily absent port can reappear if that port is restored. If an application wants permanent pruning, it can explicitly assign the current normalized value back to the host after changing ports. This is a deliberate contract consequence of the exact source rather than a claim of destructive pruning.

## Cables are generated from actual row positions

Each rail uses a number of equal-height rows matching its actual option count. The shared patch area height accommodates the larger rail. For each committed edge, its source endpoint y=(source index + 0.5)/source count × 100 and destination endpoint y=(destination index + 0.5)/destination count × 100. A generated SVG cubic path passes between these normalized row centers; the paths are not prerecorded graphics. They resize with the patch layout. The armed source's committed paths receive a distinct highlight, while the full committed list remains readable independent of path color.

A logical graph mutation is explicit: adding/removing an edge emits one composed input followed by one change, both with fresh normalized value arrays. Source arming, navigation and programmatic assignment are silent. Switching source retains existing edges. Destination buttons are disabled while no source is armed; their pressed state and accessible connect/disconnect label reflect whether that destination is joined to the currently armed source.

The native buttons support Tab and Enter/Space. Up/Down/Home/End navigate inside each port rail without committing. When the panel rebuilds its rows after a state change, focus is restored to the same surviving port or removal control where possible. The SVG is hidden from assistive technology; the real buttons, textual connection list and status communicate graph state.

## Local form data and rendering safety

Labels and IDs are rendered using textContent, including strings that look like HTML. Geometry is derived from numeric array positions, and port identifiers are kept as dataset values rather than interpolated into executable markup. The host serializes the normalized current graph as one JSON string; an empty enabled graph produces [] rather than omitting the field. Disabled host/fieldset excludes the field. State restoration accepts a JSON graph; reset clears armed source and restores initial normalized edges against the currently configured ports.

The [consumer example](examples/consumer.html) uses invented source and tray labels, reads actual local form JSON and shows how a caller can permanently accept a filtered graph after a port change. Nothing is sent to a device, router, service, file or network.
