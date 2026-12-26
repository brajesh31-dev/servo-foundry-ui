# Verification plan

The Playwright test at `tools/test-stencil-aperture.cjs` targets 1280, 390 and 320 pixels. It checks the exact initial rectangle; pointer movement of a blade; keyboard constraints; actual clip path percentages; independently configurable slot content; status area calculation; native form reset and disabled behavior; independent instance state; and reduced-motion/mobile overflow.

The source geometry must remain bounded and preserve minimum width and height. Every actual user edit emits copied state; no events are fabricated for programmatic assignment. The test is not evidence of real optical calibration.

No hosted test pass is claimed until its independent pinned browser workflow completes.
