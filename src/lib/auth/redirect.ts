const DEFAULT_RETURN_TO = '/dashboard';

export function getSafeReturnTo(value: FormDataEntryValue | string | null): string {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) {
    return DEFAULT_RETURN_TO;
  }

  try {
    const url = new URL(value, 'https://bytewise.invalid');

    if (url.origin !== 'https://bytewise.invalid') {
      return DEFAULT_RETURN_TO;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return DEFAULT_RETURN_TO;
  }
}
