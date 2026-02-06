// capitalize.test.js
import { describe, test, expect } from 'vitest';
import { capitalize } from './capitalize';

describe('capitalize function', () => {
  test('turns "apple" into "Apple"', () => expect(capitalize('apple')).toBe('Apple'));
  test('handles single letters', () => expect(capitalize('a')).toBe('A'));
});

// capitalize.js
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}