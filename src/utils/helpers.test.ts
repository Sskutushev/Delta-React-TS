import { describe, it, expect } from 'vitest';
import { formatNumber, formatPercentage } from './helpers';

describe('formatNumber', () => {
  it('formats number with spaces', () => {
    expect(formatNumber(500521)).toBe('500 521');
    expect(formatNumber(1000)).toBe('1 000');
  });
});

describe('formatPercentage', () => {
  it('formats positive percentage with plus sign', () => {
    expect(formatPercentage(4)).toBe('+4%');
  });

  it('formats negative percentage with minus sign', () => {
    expect(formatPercentage(-6)).toBe('-6%');
  });
});
