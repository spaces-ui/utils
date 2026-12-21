/**
 * A debounced function, delayed by `delay`
 * milliseconds. If the method is called again before the timeout ends,
 * the previous call is cancelled.
 */
export interface DebouncedFunction<T extends unknown[]> {
  (...a: T): void;

  /**
   * Cancels the call
   */
  cancel(): void;
}

/**
 * Returns a debounced function that delays calling `fn` by
 * `delay` milliseconds. If the method is called again before the
 * timeout ends, the previous call is cancelled.
 *
 * @param fn Function to delay
 * @param delay Call delay in milliseconds
 * @param context Context to call the function with
 */
export function debounce<T extends any[]>(
  fn: (...args: T) => unknown,
  delay: number,
  context: (Window & typeof globalThis) | undefined = typeof window !== 'undefined'
    ? window
    : undefined,
): DebouncedFunction<T> {
  let timeoutId: ReturnType<typeof setTimeout>;
  let args: T;

  const later = () => fn.apply(context, args);
  const debouncedFn = (...a: T) => {
    args = a;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(later, delay);
  };

  debouncedFn.cancel = () => {
    clearTimeout(timeoutId);
  };

  return debouncedFn;
}
