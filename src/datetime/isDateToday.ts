import { isSameDate } from './isSameDate.ts';

/**
 * Checks whether the given date is today
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { isDateToday } from '@spaces-ui/utils';
 *
 * assert.ok(isDateToday(new Date());
 * ```
 */
export function isDateToday(date: Date): boolean {
  return isSameDate(date, new Date());
}
