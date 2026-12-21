/**
 * A function that does nothing
 */
export const noop = (): void => {
  // Does nothing at all
};

/**
 * Creates a function that calls `fn` only once. Subsequent calls
 * are ignored.
 *
 * @example
 * ```ts
 * import {once} from '@spaces-ui/utils';
 *
 * let counter = 0;
 * const onceFn = once(() => counter++);
 *
 * onceFn();
 * onceFn();
 * onceFn();
 *
 * console.log(counter); // 1
 * ```
 *
 * @param fn Function to call only once
 */
export function once<T extends (...args: any) => any>(fn: T) {
  // TODO: once should cache the result, but it does not
  let called = false;
  return function (...args) {
    if (called) {
      return;
    }

    called = true;
    return fn.apply(this, args);
  } as T;
}
