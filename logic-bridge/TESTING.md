# Verification plan

The hosted standalone test at `tools/test-logic-bridge.cjs` must verify all twelve combinations of two inputs and three modes using the actual interactive switches and radios; the output, trace, indicator and textual expression must agree with the truth function. The test also verifies real keyboard and pointer activation, exact copied events, independent instances, disabled native submission and form reset. Desktop/mobile values use 1280, 390 and 320 widths, with reduced motion for 320.

No browser pass or actual hardware function is claimed before hosted verification.
