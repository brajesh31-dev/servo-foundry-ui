# Making Workcell Banner

A small recessed square signalplate with inset mechanical flag is integrated into the left of a notice panel. Original SVG shape is constant; different tone states color its flag mint, copper or neutral. A steel surface, left accent rule and explicit NOTICE/READY/CAUTION heading make state visible without relying on color alone. Unlike an overlay, the panel sits in normal document flow. Closing hides the case rather than creating an invisible modal or intercepting unrelated focus.

Application state consists of open (boolean presence), kind (validated finite enum), literal message and inverse persistent/dismissible flag. Kind validation uses own-property lookup, rejecting prototype keys. The element has no timer, no side effects, no service connection and no ownership of the task it describes. The app chooses when to open or update; message setter writes strings and render uses textContent. This permits literal markup, line breaks, and long strings to remain message text. There is no arbitrary truncation. Long text wraps in minmax(0,1fr) content column.

The only user action is dismiss. Native close button has explicit aria-label and a 44px minimum; hidden when persistent. Method checks open and dismissible, captures kind/message before closing, emits one event after actual closure and returns true. Direct app close doesn't fabricate dismissal; a second dismiss call returns false. Persistent means user cannot dismiss, not that the app cannot close its own notice. Reset restores the original four attributes in a guarded update and syncs once. First connection saves baseline exactly once.

Semantically the message is role=status, polite and atomic; warning style doesn't claim urgency, emergency or modal alert. The native dismiss button sits outside live text and requires explicit action. Focus restoration is outside the component; an app can focus an opener when dismissal removes the currently focused inner button, as in consumer example. There is no hidden focus trap or forced focus as status changes. At narrow view, SVG column shrinks to48px and text column can wrap. Reduced motion disables transitions and animations, no timed notice removal.

This is a fictional local information display. It cannot guarantee acknowledgement, equipment readiness, emergency presentation, or delivery to another service. [API](API.md) and [TESTING](TESTING.md) specify boundaries.

## Notice label isolation regression

The case has a kind data attribute for styling, while the actual status label inside the notice also has a kind data attribute. Rendering the kind must target the specific descendant notice label rather than the enclosing case. This preserves the actual message, dismissal button and status region across repeated application updates.
