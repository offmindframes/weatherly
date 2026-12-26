import { fmt, t } from '../i18n';

export type RequestErrorContext = 'forecast' | 'search' | 'archive' | 'map';

const NETWORK_ERROR_RE =
  /failed to fetch|networkerror|load failed|network request failed|fetch failed|internet disconnected|err_network|err_internet|offline|no-response/i;

const TIMEOUT_ERROR_RE = /timeout|timed out|aborted due to timeout/i;
const PARSE_ERROR_RE = /unexpected token|json|syntaxerror/i;
const HTTP_STATUS_RE = /^HTTP\s+(\d{3})\b/i;

function isOfflineNavigator(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function hasReadableRussian(text: string): boolean {
  return /[А-Яа-яЁё]/.test(text) && !NETWORK_ERROR_RE.test(text) && !HTTP_STATUS_RE.test(text);
}

export function formatRequestErrorRu(
  err: unknown,
  context: RequestErrorContext = 'forecast'
): string {
  const rawMessage = err instanceof Error ? err.message.trim() : typeof err === 'string' ? err.trim() : '';

  const httpMatch = HTTP_STATUS_RE.exec(rawMessage);
  if (httpMatch) {
    const code = Number(httpMatch[1]);
    if (code === 429) {
      return t.errors.rateLimited;
    }
    if (code >= 500) {
      if (context === 'search') {
        return fmt(t.errors.server5xxSearch, { code });
      }
      if (context === 'archive') {
        return fmt(t.errors.server5xxArchive, { code });
      }
      return fmt(t.errors.server5xxForecast, { code });
    }
    return fmt(t.errors.httpGeneric, { code });
  }

  if (isOfflineNavigator()) {
    return t.errors.offline;
  }

  if (err instanceof TypeError || NETWORK_ERROR_RE.test(rawMessage)) {
    if (context === 'search') {
      return t.errors.networkSearch;
    }
    if (context === 'archive') {
      return t.errors.networkArchive;
    }
    if (context === 'map') {
      return t.errors.networkMap;
    }
    return t.errors.networkForecast;
  }

  if (TIMEOUT_ERROR_RE.test(rawMessage)) {
    return t.errors.timeout;
  }

  if (err instanceof SyntaxError || PARSE_ERROR_RE.test(rawMessage)) {
    return t.errors.parseError;
  }

  if (rawMessage && hasReadableRussian(rawMessage)) {
    return rawMessage.endsWith('.') ? rawMessage : `${rawMessage}.`;
  }

  switch (context) {
    case 'search':
      return t.errors.genericSearch;
    case 'archive':
      return t.errors.genericArchive;
    case 'map':
      return t.errors.genericMap;
    default:
      return t.errors.genericForecast;
  }
}
