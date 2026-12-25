# Making Control Tray

The original mechanical cassette represents a real local command chooser. Its latch rotates and the drawer translates only while the actual native trigger exposes an expanded menu. The component never executes an application command; it returns the identifier and the application's literal label.

## Data and command boundaries

The command array is normalized in order. IDs are trimmed and bounded to 60 characters, labels to 100, duplicate IDs skipped and only strict boolean true disables an item. Up to twelve valid entries are retained; invalid or non-array input uses default fictional choices, while an empty array intentionally means no choices. Labels are inserted as literal text, not interpreted as HTML. An application can own a router using a fixed allowlist of IDs; the component does not authorize a command or infer a result.

Property assignment and the JSON attribute both rebuild the actual menu. The getter returns fresh normalized items with explicit disabled boolean even when callers omit it. Exposed open state requires both an open attribute and at least one enabled command; it cannot remain true when the host is disabled.

## Physical and semantic coupling

The trigger contains original SVG tracks, cassette face, latch and rails. aria-expanded controls its 45-degree latch rotation and 20-pixel drawer translation. The real menu remains hidden when closed. Each command is a native button with menuitem role; disabled entries stay visible and cannot be chosen.

Opening by user activation focuses the first enabled item, or the last with ArrowUp. Enabled-only roving tabindex, arrow wrapping, Home/End and Escape implement navigation. Selection and Escape close and restore the trigger. Outside pointer or focus departure closes without stealing focus. Programmatic open is silent and prepares navigation but does not force external focus.

## Events and cleanup

The component closes the menu before emitting one composed bubbling command event with id and label. No generic input event is invented. Changing command data closes the old drawer; if a focused item was replaced, focus returns to the trigger when available. The document pointer listener is connected only for an open connected instance and removed on close/disconnect. Reset closes without asserting execution.

The [two-cassette consumer](examples/consumer.html) handles known local IDs and updates counters only. Commands selected in one component do not execute an action in the other.
