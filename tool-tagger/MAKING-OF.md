# Seated unique paper labels

The mandrel is a genuine labelled text field with an add button. The rack displays committed label tiles, each with its own native removal button. Every accepted tag is normalized once to a finite string, then compared using a case-insensitive NFC key. The draft is a separate transient variable, so typing cannot create a submitted label until the user commits it.

The DOM creates label text with textContent and a known static button structure. Tile placement briefly settles through an original CSS animation, while the actual list length and FormData update synchronously and independently of animation. The input's Backspace behavior on an empty draft removes the last committed label only; it does not intercept a normal text-edit Backspace. Remove returns focus to the draft input, and programmatic list changes preserve a valid removal target when possible. Duplicates and over-capacity drafts receive explicit status and no false event.

The consumer example reads repeated native fields in a local form, tests the actual required state and disables the entire fieldset. Only committed labels are contributed. No external printing, inventory or machinery operation is implied.
