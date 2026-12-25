# Drawing the capacity bank

The capacity bank uses ten separately indexed vector cells. Each frame contains a real fill rectangle with a 100-unit travel and a baseline at y=110. If the app ratio is r, cell i receives clamp(10r−i, 0, 1) times 100 units. The y value is 110 minus that height, so every fill rises from the same physical floor. At 65/100 the sequence is 100,100,100,100,100,100,50,0,0,0; a fractional cell does not mean an eleventh discrete state.

The decorative enclosure establishes a clear boundary: the rectangular steel chassis holds cells and terminals but is not interactive. The slot number markers never change the numeric value. The three color bands are secondary to the accessible value and text. The capacity indication remains a local controlled presentation: there is no timer and no method which initiates discharge or another physical operation.

Transitioning height, y and fill only animates the same target geometry calculated from the value. Reduced motion disables interpolation. Disabling the meter dims the casing and changes the text to "READING MUTED", while external capacity can still be set. See the [two-instance consumer](examples/consumer.html) to confirm independent geometry and app state. The [API guide](README.md) documents the actual normalization.
