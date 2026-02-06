// subtract.test.js
import { describe, test, expect } from 'vitest';
import { subtract } from './subtract';

describe('subtract function', () => {
  test('subtracts 5 - 2 to equal 3', () => expect(subtract(5, 2)).toBe(3));
  test('returns negative result when b > a', () => expect(subtract(2, 5)).toBe(-3));
});

// subtract.js
export function subtract(a, b) { return a - b; }