# Reset Coil verification notes

The first deployed source revision containing Reset Coil was b9560a02acf51f975f9bf20d63e7925b30ad582b. Hosted [run 51826988217](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51826988217) passed the actual interaction suite at 1280, 390 and 320 CSS pixels.

## Browser regression

See [test-seventh-controls.cjs](../tools/test-seventh-controls.cjs). The session begins with request count zero. The test moves the consumer slider to 100 then clicks the native spring button. It checks the command count and the consumer's resulting value of 25. Next it moves the slider again and presses Space on the button; the app again restores 25, and the component's accepted requests equal two. The captured event payloads are compared exactly, not merely counted. Under the 320px reduced-motion test, the coil must not have a running decorative Web Animation. Disabling stops an in-flight effect and prevents new native activation. A literal label resembling markup is read as text rather than creating an element. A silent local reset clears the counter and does not emit another command. The gallery's overall scrollWidth and page exceptions are checked.

## Consumer-specific boundary

The consumer example tests two independent coils and an app-owned local slider. One is wired to update its slider; the other intentionally has no action handler. Activating the second still counts a request, but does not reset the slider or change the first count. The first then receives its own event and restores the local sample. This distinction makes the reusable button safe to integrate with consumer-managed state: the visual recoil does not prove the app performed an operation.

## Do not generalize

The hosted tests demonstrate a browser-native momentary control and actual local value restoration; they do not test remote state, physical equipment, universal screen reader behavior or all native platforms. Confirm actual consumer logic and exact revision after changes.
