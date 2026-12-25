# Weekday Reminders

Parse English reminders and find the next matching local date without a scheduler.

## Quick start

Save `index.mjs` next to your own ES module and run it with Node.js 22 or later. No dependencies or network access are required.

```js
import { parseReminder, nextDue } from './index.mjs'

const rule = parseReminder('Water plants every Monday at 08:30')
const due = nextDue(rule, new Date(2026, 0, 4, 12))
// Monday, January 5 at 08:30 local time
```

## Behavior and limits

Use a title followed by `every day`, `every weekday`, or `every Monday` (any full English day name), then `at HH:mm` in 24-hour time. Matching ignores case. nextDue returns the first minute strictly after the reference instant. It uses the host time zone. Spring-forward gaps skip the missing time and fall-back overlaps use the earlier occurrence. No timers, persistence or notifications are included.

## Tests and contributions

Run `node --test index.test.mjs` from the repository root. For bug reports, include a small synthetic example, your Node version and the expected result. Keep real records and personal information out of issues and pull requests.

## License

MIT. See [LICENSE](LICENSE).
