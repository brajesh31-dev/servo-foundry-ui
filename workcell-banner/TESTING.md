# Workcell Banner verification plan

Exact source [workcell-banner.js](workcell-banner.js) reviewed, with planned checks below; this is not historical browser or release evidence.

| Setup/action | Expected |
| --- | --- |
| omitted open | case hidden, no dismiss |
| open with info/success/warning | exact heading and literal text, tone reflected |
| invalid kind | info/NOTICE fallback |
| long markup-like message and newlines | textContent preserved, no injected elements, wraps |
| click dismiss on open dismissible | close then one dismiss event with exact kind/message |
| repeat dismiss while closed | false and no event |
| persistent/open | button hidden, dismiss() false, open stays true |
| persistent app open=false | closes silently |
| direct config assignment and reset | no dismiss; reset original four attributes |
| app waits | no timer/automatic close |
| two notices | independent configuration and state |
| consumer dismiss listener | appropriate focus restored to opener |

Use [consumer](examples/consumer.html) to open all tones, edit literal message, toggle persistent, test user close and app close, reset to custom original. Check Tab focus, role=status, normal flow, text overflow at 1280/390/320 and reduced/normal motion. Screen-reader quality is manual follow-up. This app notice has no emergency semantics. New example script syntax and eventual relative links checked; hosted and TypeScript verification pending.
