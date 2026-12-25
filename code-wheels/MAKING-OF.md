# Making Code Wheels

This fictional local sample label consists of independently rotating-looking physical drums. Each drum is a genuine native digit select with native next/previous buttons. The retained data is a fixed-length ASCII digit string, not authentication, an OTP, a password or a generated verification code.

## Actual digit contract

The length is an integer from 2 through 8, default four. Invalid or non-ASCII data normalizes to zeros. Digit strings are truncated or right padded with zeros, and leading zeros remain part of the string. Each native button changes exactly one digit modulo ten; 9 advances to 0 and 0 goes back to 9. There is no carry between drums because the local value is a label, not an arithmetic counter.

Changes to the genuine native selection emit exactly one input and change pair when the retained digit changes. Rechoosing the current digit, assigning a value or resizing programmatically does not manufacture an event. The shadow grid rebuilds when length changes, attempting to retain focus on the same surviving digit action. A short seating animation belongs only to a changed drum and reduced motion suppresses it.

## Native form and independence

The form-associated value is the literal normalized string, including zero prefix. A disabled host or fieldset omits it. Reset restores the first connected string under current length, while state restoration accepts the serialized sample. The [consumer example](examples/consumer.html) supplies separate four- and six-digit local labels and captures form data without external submission. No authentication, comparison against a reference, network, equipment or sound is connected.
