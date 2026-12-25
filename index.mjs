const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday']

export function parseReminder(text) {
  const match = typeof text === 'string' && text.trim().match(/^(.+) every ([a-z]+) at ([01]\d|2[0-3]):([0-5]\d)$/i)
  if (!match) throw new TypeError('Expected title every day at HH:mm')
  const [, title, raw, hour, minute] = match
  const name = raw.toLowerCase()
  const weekdays = name === 'day' ? [0,1,2,3,4,5,6]
    : name === 'weekday' ? [1,2,3,4,5] : [days.indexOf(name)]
  if (weekdays.includes(-1)) throw new RangeError('Unknown day')
  return { title: title.trim(), weekdays, hour: Number(hour), minute: Number(minute) }
}

export function nextDue({ weekdays, hour, minute }, after = new Date()) {
  if (!(after instanceof Date) || !Number.isFinite(after.getTime())) throw new TypeError('Invalid date')
  if (!Array.isArray(weekdays) || !weekdays.length ||
      !weekdays.every(n => Number.isInteger(n) && n >= 0 && n <= 6) ||
      !Number.isInteger(hour) || hour < 0 || hour > 23 ||
      !Number.isInteger(minute) || minute < 0 || minute > 59) throw new RangeError('Invalid rule')
  for (let offset = 0; offset <= 14; offset++) {
    const date = new Date(after)
    date.setDate(after.getDate() + offset)
    date.setHours(hour, minute, 0, 0)
    if (date > after && weekdays.includes(date.getDay()) &&
        date.getHours() === hour && date.getMinutes() === minute) return date
  }
  throw new RangeError('No matching date')
}
