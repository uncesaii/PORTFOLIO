import { describe, expect, it } from 'vitest';
import { achievements } from './achievements';

describe('achievements data', () => {
  it('includes the certification and award entries', () => {
    expect(achievements.map((item) => item.kind).sort()).toEqual(['award', 'certification']);
  });

  it('provides the required fields for each entry', () => {
    achievements.forEach((item) => {
      expect(item.title.length).toBeGreaterThan(0);
      expect(item.issuer.length).toBeGreaterThan(0);
      expect(item.summary.length).toBeGreaterThan(0);
      expect(item.highlights.length).toBeGreaterThan(0);
      expect(item.image.startsWith('/images/')).toBe(true);
      expect(item.imageWidth).toBeGreaterThan(0);
      expect(item.imageHeight).toBeGreaterThan(0);
    });
  });

  it('gives the certification a verification link', () => {
    const certification = achievements.find((item) => item.kind === 'certification');

    expect(certification?.link?.href.startsWith('https://')).toBe(true);
  });
});
