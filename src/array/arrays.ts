import { uniqueArrayFallback } from '../internal/uniqueArray.ts';

/**
 * Creates an array of numbers of the given length
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { createArray } from '@spaces-ui/utils';
 *
 * assert.deepStrictEqual(createArray(5), [0, 1, 2, 3, 4]);
 * assert.deepStrictEqual(createArray(3, 2), [2, 3, 4]);
 * ```
 *
 * @param arrayLength Array length
 * @param startIndex Start index (0 by default)
 */
export function createArray(arrayLength: number, startIndex = 0): number[] {
  return Array.from({ length: arrayLength }, (_, index) => startIndex + index);
}

/**
 * Calculates the sum of array elements
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { createArray } from '@spaces-ui/utils';
 *
 * assert.strictEqual(sumArray([0, 1, 2, 3, 4]), 10);
 * ```
 */
export function sumArray(array: readonly number[]): number {
  if (!Array.isArray(array) || !array.length) {
    return 0;
  }
  return array.reduce((previous, current) => current + previous);
}

/**
 * Calculates the arithmetic mean of array elements
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { createArray } from '@spaces-ui/utils';
 *
 * assert.strictEqual(averageArray([0, 1, 2, 3, 4]), 2);
 * ```
 */
export function averageArray(array: readonly number[]): number {
  if (!Array.isArray(array) || !array.length) {
    return 0;
  }
  return sumArray(array) / array.length;
}

/**
 * Returns a new array of unique elements
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { createArray } from '@spaces-ui/utils';
 *
 * assert.deepStrictEqual(uniqueArray([1, 1, 2, 2, 3]), [1, 2, 3]);
 * ```
 */
export function uniqueArray<T>(array: readonly T[]): T[] {
  if (!Array.isArray(array) || !array.length) {
    return [];
  }

  if (typeof Set !== 'undefined') {
    return Array.from(new Set(array));
  }

  return uniqueArrayFallback(array);
}

/**
 * Returns a new shuffled array
 */
export function shuffleArray<T>(array: readonly T[]): T[] {
  const result = array.slice();

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/**
 * Splits an array into chunks
 *
 * @example
 * ```ts
 * import assert from 'node:assert';
 * import { createArray } from '@spaces-ui/utils';
 *
 * assert.deepStrictEqual(
 *   chunkArray([1,2,3,4,5,6,7], 2),
 *   [[1,2], [3,4], [5,6], [7]],
 * );
 * ```
 */
export function chunkArray<T>(array: readonly T[], size: number): T[][] {
  if (!Array.isArray(array) || !array.length) {
    return [];
  }

  if (!size) {
    return [array];
  }

  const head = array.slice(0, size);
  const tail = array.slice(size);

  return [head, ...chunkArray(tail, size)];
}

/**
 * Removes an element from the array by value.
 * If the element was removed, returns a new array.
 *
 * @example
 *
 * omitFromArray([1, 2, 3], 3) // [1, 2]
 * omitFromArray([1, 2, 3], 5) // [1, 2, 3]
 */
export function omitFromArray<T>(array: T[] = [], value: T): T[] {
  const index = array.indexOf(value);

  if (index < 0) {
    return array;
  } else {
    return [...array.slice(0, index), ...array.slice(index + 1)];
  }
}

/**
 * Returns the difference between two arrays.
 * Returns the elements missing from the second array.
 *
 * @example
 *
 * difference([1, 2, 3], [1, 2, 3]) // []
 * difference([1, 2, 3], [1]) // [2, 3]
 * difference([1, 2, 3], [1, 10, 100]) // [2, 3]
 */
export function difference<T>(array1: readonly T[] = [], array2: readonly T[] = []): T[] {
  return array1.reduce<T[]>((res, item) => {
    if (!array2.includes(item)) {
      res.push(item);
    }
    return res;
  }, []);
}
