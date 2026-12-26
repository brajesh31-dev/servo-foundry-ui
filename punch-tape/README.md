# Punch Tape · RF-051

Punch tape is a small, original mechanical metaphor for an ordered sequence editor. It records locally supplied fictional inspection steps, rather than sending commands to a real machine. The tape physically moves beneath a die, and each visible pattern is derived from one actual committed token. Insertions in the middle shift later records instead of replacing them.

[Standalone demo](index.html) · [API](API.md) · [Mechanism notes](MAKING-OF.md) · [Verification](TESTING.md)

## One-file runtime, zero dependencies

The only runtime asset is `punch-tape.js`. All styles, markup and original mechanism rendering are scoped in its shadow root. No images, sounds, external fonts, dependencies or network calls are needed. Import the module by side effect in modern browsers, or load it as a classic deferred script.

```html
<script type="module" src="./punch-tape.js"></script>
<form>
  <rf-punch-tape name="steps" maxlength="12" value="inspect,clean"></rf-punch-tape>
</form>
```

The element uses genuine form-associated custom elements. The submitted `steps` value is the JSON string `["inspect","clean"]`. Browser-native form reset restores the declared value. Set `disabled` to remove it from form submission.

## Interact

- Press **Inspect**, **Clean**, or **Label**. The die strikes and the tape advances. Hole patterns correspond to the committed token rather than being arbitrary animation.
- Use the transport controls to move the insertion cursor left or right. The next punch is inserted at that point.
- Remove previous deletes the token before the cursor.
- When the configured capacity is reached, insertion buttons are disabled. Transport and removal remain available.
- All controls are actual native HTML buttons; Tab followed by Space or Enter is equivalent to clicking.

Each instance is independent. No action performs anything outside the component. This is a fictional visual editor, not a machine-control interface.

The original runtime code is MIT licensed. The development manifest is deliberately private; no public registry publication is claimed.
