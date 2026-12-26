# Verification plan

The standalone hosted Playwright suite exercises actual pointer painting, repeated visit idempotence and one commit event; native keyboard navigation/activation, selected count and accessible state; bulk invert/clear, shape bounds, copied value, disabled form omission and reset, independent instances, narrow viewport and reduced motion at 1280, 390 and 320 CSS pixels.

The fixture checks normalized dimensions, field content, independent copied arrays and native form values. No hosted completion is asserted before its pinned browser workflow succeeds.
