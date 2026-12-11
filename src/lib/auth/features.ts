type AuthEnvironment = {
  BYTEWISE_AUTH_ENABLED?: string;
  BYTEWISE_SIGNUP_ENABLED?: string;
  BYTEWISE_SIGNIN_ENABLED?: string;
  BYTEWISE_SITE_URL?: string;
  NODE_ENV?: string;
};

export type AuthFeatures = {
  enabled: boolean;
  signupEnabled: boolean;
  signinEnabled: boolean;
};

/**
 * Authentication is opt-in per deployment. Missing or malformed environment
 * values fail closed, keeping public learning available by default.
 */
export function getAuthFeatures(
  env: AuthEnvironment = process.env,
): AuthFeatures {
  const enabled = env.BYTEWISE_AUTH_ENABLED === 'true';

  return {
    enabled,
    signupEnabled: enabled && env.BYTEWISE_SIGNUP_ENABLED === 'true',
    signinEnabled: enabled && env.BYTEWISE_SIGNIN_ENABLED === 'true',
  };
}

/**
 * The confirmation URL must be explicitly configured. Never fall back to
 * localhost in a deployed environment.
 */
export function getConfiguredSiteUrl(
  env: NodeJS.ProcessEnv = process.env,
): URL | null {
  const value = env.BYTEWISE_SITE_URL;

  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    const isLocalhost =
      url.hostname === 'localhost' || url.hostname === '127.0.0.1';

    if (url.protocol !== 'https:' && !(env.NODE_ENV !== 'production' && isLocalhost && url.protocol === 'http:')) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
}
