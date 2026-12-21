/**
 * A throttled function, delayed by
 * `threshold` milliseconds from the last call. If the method is called again
 * before the timeout ends, the previous call is cancelled.
 */
export interface ThrottledFunction<T extends unknown[]> {
  (...a: T): void;

  /**
   * Cancels the call
   */
  cancel(): void;
}

/**
 * Returns a throttled function that delays calling `fn` by
 * `threshold` milliseconds from the last call. If the method is called again before
 * the previous call runs, the previous call is cancelled.
 *
 * @param fn Function to call
 * @param threshold Duration in milliseconds
 * @param scope Context to call the function with
 */
export function throttle<T extends any[]>(
  fn: (...args: T) => unknown,
  threshold = 50,
  scope: (Window & typeof globalThis) | undefined = typeof window !== 'undefined'
    ? window
    : undefined,
): ThrottledFunction<T> {
  let prevDate: number = Date.now() - threshold;
  let timeoutId: ReturnType<typeof setTimeout>;

  const throttledFn = (...args: T) => {
    const timeLeft = prevDate + threshold - Date.now();

    clearTimeout(timeoutId);
    if (timeLeft > 0) {
      timeoutId = setTimeout(() => {
        prevDate = Date.now();
        fn.apply(scope, args);
      }, timeLeft);
      return;
    }

    prevDate = Date.now();
    fn.apply(scope, args);
  };

  throttledFn.cancel = () => {
    clearTimeout(timeoutId);
  };

  return throttledFn;
}
