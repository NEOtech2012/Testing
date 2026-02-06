// findMax.test.js
import { describe, test, expect } from 'vitest';
import { findMax } from './findMax';

describe('findMax function', () => {
  test('finds 10 as max in [1, 5, 10, 3]', () => expect(findMax([1, 5, 10, 3])).toBe(10));
  test('works with negative numbers', () => expect(findMax([-1, -5, -2])).toBe(-1));
});

// findMax.js
export function findMax(arr) {
  return Math.max(...arr);
}