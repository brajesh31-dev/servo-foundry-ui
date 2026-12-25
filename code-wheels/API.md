# Code Wheels API reference

Load code-wheels.js and mount the rf-code-wheels native custom element. [TypeScript declaration](types.d.ts) describes the actual implementation.

| API | Type | Contract |
| --- | --- | --- |
| length | number | integer 2–8, default 4; resizing normalizes current labels |
| value | string | fixed-length ASCII digit string, leading zeros retained |
| disabled | boolean | native wheel controls blocked, named form omitted |
| reset() | void | restore first connected digit label under current length |
| name | host attribute | actual named form association |

Short valid digit labels are right padded with zero; longer labels are truncated. Non-ASCII or invalid strings become zeros. Each next/previous wheel wraps independently modulo ten without carrying into another digit. An actual changed native digit emits one input then one change, each detail.value as the retained string. No event is created by programmatic resize or reselecting the same digit. Actual FormData includes the exact string including leading zero.

The state is a fictional local digit label, not authentication or verification. The [standalone consumer](examples/consumer.html) uses two independent labels. [Making of](MAKING-OF.md) and [testing](TESTING.md) describe the underlying native selects, bounds and regression checks.
