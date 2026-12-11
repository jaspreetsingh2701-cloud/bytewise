import { describe, expect, it } from 'vitest';
import { getSafeReturnTo } from './redirect';

describe('getSafeReturnTo', () => {
  it('keeps a safe in-app path and query string', () => {
    expect(getSafeReturnTo('/learn/java?lesson=variables')).toBe(
      '/learn/java?lesson=variables',
    );
  });

  it('uses the dashboard when the value is missing or invalid', () => {
    expect(getSafeReturnTo(null)).toBe('/dashboard');
    expect(getSafeReturnTo('https://example.com')).toBe('/dashboard');
    expect(getSafeReturnTo('//example.com')).toBe('/dashboard');
    expect(getSafeReturnTo('/\\\\example.com')).toBe('/dashboard');
  });
});
