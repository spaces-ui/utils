import { leadingZero } from '../other/numbers.ts';

/**
 * Formats a duration in seconds as "MM:SS" or "HH:MM:SS".
 * If `forceHours` is `true`, "HH:MM:SS" is always used, even if
 * the duration is less than an hour
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { formatDuration } from '@spaces-ui/utils';
 *
 * assert.strictEqual(
 *   formatDuration(123456),
 *   "34:17:36",
 * );
 *
 * assert.strictEqual(
 *   formatDuration(1234, true),
 *   "0:20:34",
 * );
 * ```
 *
 * @param durationInSeconds Number of seconds to format
 * @param forceHours If `true`, "HH:MM:SS" is always used, even
 * if the duration is less than an hour
 */
export function formatDuration(durationInSeconds: number, forceHours?: boolean): string {
  if (!durationInSeconds) {
    durationInSeconds = 0;
  }

  durationInSeconds = Math.abs(durationInSeconds);

  const MINUTE = 60;
  const HOUR = 3600;

  const hours = Math.floor(durationInSeconds / HOUR);
  const minutes = Math.floor(durationInSeconds / MINUTE) % MINUTE;
  const seconds = durationInSeconds % MINUTE;

  if (durationInSeconds >= HOUR || forceHours) {
    return [hours, leadingZero(minutes), leadingZero(seconds)].join(':');
  } else {
    return [minutes, leadingZero(seconds)].join(':');
  }
}
