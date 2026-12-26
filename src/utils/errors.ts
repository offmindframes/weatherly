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
      return 'Слишком много запросов к серверу. Попробуйте через минуту.';
    }
    if (code >= 500) {
      if (context === 'search') {
        return `Сервер поиска временно недоступен (ошибка ${code}).`;
      }
      if (context === 'archive') {
        return `Сервер архивных данных временно недоступен (ошибка ${code}).`;
      }
      return `Сервер погоды временно недоступен (ошибка ${code}).`;
    }
    return `Не удалось получить ответ от сервера (ошибка ${code}).`;
  }

  if (isOfflineNavigator()) {
    return 'Нет подключения к интернету.';
  }

  if (err instanceof TypeError || NETWORK_ERROR_RE.test(rawMessage)) {
    if (context === 'search') {
      return 'Нет связи с сервером поиска. Проверьте подключение к интернету.';
    }
    if (context === 'archive') {
      return 'Нет связи с сервером архивных данных.';
    }
    if (context === 'map') {
      return 'Нет связи с сервером карт.';
    }
    return 'Нет связи с сервером погоды. Проверьте подключение к интернету.';
  }

  if (TIMEOUT_ERROR_RE.test(rawMessage)) {
    return 'Сервер слишком долго не отвечает. Попробуйте ещё раз.';
  }

  if (err instanceof SyntaxError || PARSE_ERROR_RE.test(rawMessage)) {
    return 'Сервер вернул некорректные данные.';
  }

  if (rawMessage && hasReadableRussian(rawMessage)) {
    return rawMessage.endsWith('.') ? rawMessage : `${rawMessage}.`;
  }

  switch (context) {
    case 'search':
      return 'Не удалось выполнить поиск. Попробуйте ещё раз.';
    case 'archive':
      return 'Не удалось загрузить архивные данные.';
    case 'map':
      return 'Не удалось загрузить данные карты.';
    default:
      return 'Не удалось получить данные от сервера. Попробуйте ещё раз.';
  }
}
