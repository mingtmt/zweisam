# Anniversary date and days-together counter

## Goal
Let a couple save the date they got together and see how many days it has been.

## Scope
- `couples/{coupleId}.anniversary`: optional `"YYYY-MM-DD"` string, editable by either partner.
- Profile, Pairing section: show, set, change or clear the date.
- Home, points card: day count between the two avatars, or a link to Profile when no date is set.
- Vietnamese and English texts.

## Non-goals
- Yearly countdown, milestones, greetings, notifications.

## Decisions
- Count elapsed days (the date itself is 0): a non-leap year is exactly 365, in line with the yearly anniversary.
- Store a plain calendar date, not a timestamp: the date must not shift between time zones.
- Keep the date on disconnect: re-pairing restores it like quests and rewards. A new partner has another couple doc, so never sees it.

## Edge cases
- Future dates are rejected by the form. A date that is still "tomorrow" in the viewer's time zone counts as 0.
- Daylight saving changes must not add or drop a day.
- The count moves on at local midnight while the app stays open.
- While the couple doc is loading, Home shows neither the count nor the link.

## Acceptance criteria
- AC-1: Saving a date in Profile shows it there and the day count on Home, for both partners. Check: two signed-in browsers.
- AC-2: The count equals the calendar days between the date and today, across leap years and DST. Check: unit test in several time zones.
- AC-3: Clearing the date brings back the link on Home. Check: browser.
- AC-4: Only current members can write `anniversary`, and only as `YYYY-MM-DD` or by removing it. Check: Firestore rules.
- AC-5: Disconnecting and pairing again with the same person keeps the date. Check: browser.
