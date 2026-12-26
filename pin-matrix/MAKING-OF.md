# The pin field

The original enamel panel uses a recessed dark green cell holder, contrasting rod-like brass pins and warm highlights. Selected pins visibly rise: they translate and scale in the same DOM cell, instead of swapping to a decorative image. A pressed or raised state is derived directly from the Boolean matrix. The number of raised pins is computed from that data; invert performs a complete real Boolean complement.

Drag painting models a hand moving across a physical push-pin board. The first pin determines the intended state, and the stroke applies it to newly visited cells. The pointer-owned gesture provides a rollback boundary on cancellation. Native keyboard movement uses directional focus and a real button action for each cell. Reduced motion removes position transition without changing selected, focus or form semantics.

The runtime is fully self-contained, with original procedural graphics and no external artwork or dependencies.
