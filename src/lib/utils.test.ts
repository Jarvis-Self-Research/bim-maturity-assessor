import { describe, it, expect } from 'vitest';
import { formatNumber } from './utils';

describe('formatNumber', () => {
  it('should format integers with commas', () => {
    expect(formatNumber(1000)).toBe('1,000');
    expect(formatNumber(1234567)).toBe('1,234,567');
  });

  it('should handle zero', () => {
    expect(formatNumber(0)).toBe('0');
  });
});
