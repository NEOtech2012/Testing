// multiply.test.js
import { describe, test, expect } from 'vitest';
import { multiply } from './multiply';

describe('multiply function', () => {
  test('multiplies 4 * 3 to equal 12', () => expect(multiply(4, 3)).toBe(12));
  test('multiplying by 0 returns 0', () => expect(multiply(5, 0)).toBe(0));
});

// multiply.js
export function multiply(a, b) { return a * b; }