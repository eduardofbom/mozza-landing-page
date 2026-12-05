import { describe, expect, it } from 'vitest';
import { getNextScrollTop, hasMoreContentBelow } from './scrollIndicator';

describe('scrollIndicator utilities', () => {
  it('returns false when content fits without overflow or dimensions are zero', () => {
    expect(hasMoreContentBelow(0, 0, 0)).toBe(false);
    expect(hasMoreContentBelow(0, 500, 500)).toBe(false);
    expect(hasMoreContentBelow(0, 500, 420)).toBe(false);
  });

  it('returns true when remaining content exceeds sub-pixel threshold', () => {
    expect(hasMoreContentBelow(0, 500, 820)).toBe(true);
    expect(hasMoreContentBelow(300, 500, 820)).toBe(true);
  });

  it('returns false at the bottom or within the 8px sub-pixel tolerance', () => {
    expect(hasMoreContentBelow(320, 500, 820)).toBe(false);
    expect(hasMoreContentBelow(312, 500, 820)).toBe(false);
    expect(hasMoreContentBelow(311, 500, 820)).toBe(true);
  });

  it('calculates bounded smooth scroll step without overshooting max scroll', () => {
    expect(getNextScrollTop(0, 500, 1200)).toBe(325);
    expect(getNextScrollTop(600, 500, 1200)).toBe(700);
    expect(getNextScrollTop(0, 500, 500)).toBe(0);
  });
});
