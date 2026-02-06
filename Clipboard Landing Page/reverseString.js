// reverseString.test.js
import { describe, test, expect } from 'vitest';
import { reverseString } from './reverseString';

describe('reverseString function', () => {
  test('reverses "hello" to "olleh"', () => expect(reverseString('hello')).toBe('olleh'));
  test('handles empty strings', () => expect(reverseString('')).toBe(''));
});

// reverseString.js
export function reverseString(str) {
  return str.split('').reverse().join('');
}