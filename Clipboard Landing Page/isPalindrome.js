// isPalindrome.test.js
import { describe, test, expect } from 'vitest';
import { isPalindrome } from './isPalindrome';

describe('isPalindrome function', () => {
  test('returns true for "racecar"', () => expect(isPalindrome('racecar')).toBe(true));
  test('returns false for "hello"', () => expect(isPalindrome('hello')).toBe(false));
});

// isPalindrome.js
export function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}