# Hinged folio disclosure

The cover plate is an independently drawn SVG with a stationary housing, a separate hinge and the latched cover. The same native header button controls the disclosure and visual hinge state. Expanded content is a real named-slot region. The slot is not rendered by reading or storing the user's content; the browser maintains the actual supplied nodes. Hidden panels use the hidden attribute, removing the content from normal navigation without replacing its inputs. The example uses a checkbox and text field to confirm persistent state through close/reopen.

Keyboard arrow keys move among headers without opening them. Native Enter or Space performs the command; the code emits only when the committed disclosure ID changes. Programmatic closing restores focus from a now-hidden panel if the header is enabled. The header's literal title can be customized without overriding the stable slot names. This keeps the artwork and accessibility relationship synchronized.
