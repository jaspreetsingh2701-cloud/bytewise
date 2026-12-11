import { describe, expect, it } from 'vitest';
import { getAuthFeatures, getConfiguredSiteUrl } from './features';

describe('getAuthFeatures', () => {
  it('fails closed when switches are missing', () => {
    expect(getAuthFeatures({})).toEqual({
      enabled: false,
      signupEnabled: false,
      signinEnabled: false,
    });
  });

  it('keeps child switches off when the master switch is off', () => {
    expect(
      getAuthFeatures({
        BYTEWISE_AUTH_ENABLED: 'false',
        BYTEWISE_SIGNUP_ENABLED: 'true',
        BYTEWISE_SIGNIN_ENABLED: 'true',
      }),
    ).toEqual({
      enabled: false,
      signupEnabled: false,
      signinEnabled: false,
    });
  });

  it('supports independent signup and signin switches', () => {
    expect(
      getAuthFeatures({
        BYTEWISE_AUTH_ENABLED: 'true',
        BYTEWISE_SIGNUP_ENABLED: 'false',
        BYTEWISE_SIGNIN_ENABLED: 'true',
      }),
    ).toEqual({
      enabled: true,
      signupEnabled: false,
      signinEnabled: true,
    });
  });

  it('requires exact true values', () => {
    expect(
      getAuthFeatures({
        BYTEWISE_AUTH_ENABLED: 'TRUE',
        BYTEWISE_SIGNUP_ENABLED: '1',
        BYTEWISE_SIGNIN_ENABLED: 'yes',
      }),
    ).toEqual({
      enabled: false,
      signupEnabled: false,
      signinEnabled: false,
    });
  });
});

describe('getConfiguredSiteUrl', () => {
  it('accepts an explicit HTTPS origin', () => {
    expect(
      getConfiguredSiteUrl({
        BYTEWISE_SITE_URL: 'https://bytewise.example',
        NODE_ENV: 'production',
      })?.origin,
    ).toBe('https://bytewise.example');
  });

  it('accepts localhost HTTP only outside production', () => {
    expect(
      getConfiguredSiteUrl({
        BYTEWISE_SITE_URL: 'http://localhost:3000',
        NODE_ENV: 'development',
      })?.origin,
    ).toBe('http://localhost:3000');

    expect(
      getConfiguredSiteUrl({
        BYTEWISE_SITE_URL: 'http://localhost:3000',
        NODE_ENV: 'production',
      }),
    ).toBeNull();
  });

  it.each([
    undefined,
    'http://bytewise.example',
    'https://user:pass@bytewise.example',
    'https://bytewise.example/path',
    'https://bytewise.example?redirect=elsewhere',
  ])('rejects an unsafe or missing URL: %s', (siteUrl) => {
    expect(
      getConfiguredSiteUrl({
        BYTEWISE_SITE_URL: siteUrl,
        NODE_ENV: 'production',
      }),
    ).toBeNull();
  });
});
