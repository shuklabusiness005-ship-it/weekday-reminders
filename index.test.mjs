import test from 'node:test'
import assert from 'node:assert/strict'
import { parseReminder, nextDue } from './index.mjs'
const rule = parseReminder('Walk every weekday at 09:00')
test('Friday cutoff rolls to Monday', () => {
  assert.deepEqual(nextDue(rule, new Date(2026,0,2,9)), new Date(2026,0,5,9))
})
test('same day before cutoff', () => {
  assert.deepEqual(nextDue(rule, new Date(2026,0,2,8)), new Date(2026,0,2,9))
})
test('weekly across year boundary', () => {
  const weekly = parseReminder('Run every THURSDAY at 00:00')
  assert.deepEqual(nextDue(weekly, new Date(2025,11,31)), new Date(2026,0,1))
})
test('invalid rules', () => {
  for (const s of ['Run every day at 24:00','Run every june at 10:00','']) assert.throws(() => parseReminder(s))
  assert.throws(() => nextDue(rule, new Date(NaN)))
})
