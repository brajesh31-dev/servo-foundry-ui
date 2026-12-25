# Support and troubleshooting

Servo Foundry UI contains original reusable browser-native components. The gallery is a development preview, not a guarantee of universal browser support or a production release. The intended environment is a modern browser that supports custom elements and Shadow DOM. Components using native form association additionally require ElementInternals support for form data and validation.

## Where to start

- [Live gallery](https://brajesh31-dev.github.io/servo-foundry-ui/) and the standalone demo index show actual current controls.
- The [root README](README.md) explains local source, package commands and current release status.
- Each component's README describes its actual attributes, values, events, form behavior and reset/disabled semantics.
- [Testing evidence](docs/TESTING.md) explains hosted checks and their limits. The registry links actual current source.

## Common local problems

If a standalone page is blank, serve the intended checkout through a simple local HTTP server, open the component's folder, and check the browser console for missing scripts or exceptions. Check the exact tag name and entry file; register its script only once. Do not embed unreviewed copies of raw custom element shadow markup.

If a visual mechanism is moving but the value does not behave as expected, inspect the element's actual property, its documented native input behavior and event detail. Not every visual part is interactive. A controlled display only follows the supplied value; a command component emits a request but does not claim completion; and a slotted panel preserves the consumer's own content without saving it.

If a form value is omitted, confirm the component supports form association, has an actual name, is not disabled or in a disabled fieldset, and uses the browser's native form lifecycle. Some controls are intentionally displays or navigation and don't submit values. Test with actual FormData and the component-specific guide.

If a local package cannot install, review the package manifest and use an offline archive from the exact source in a disposable consumer. Development manifests are private; a scoped name in a README does not prove its existence in a public registry.

## Reporting a reproducible issue

Use [Issues](https://github.com/brajesh31-dev/servo-foundry-ui/issues) for actionable bugs and documentation fixes. Provide the exact path/commit, browser and viewport, real steps, expected state, observed state, and a small safe demonstration. For maintainers to correct a bug, a reproducible sequence is more useful than a general visual complaint. Compare specific input events and actual output, not just animation appearance. Do not post private data or secrets. For suspected security defects, follow [SECURITY](SECURITY.md).

There is no guaranteed support response time. The repository owner reviews and fixes meaningful reports as verification permits.
