export const dataSource = import.meta.env?.VITE_DATA_SOURCE || 'local';
export const isLocalData = dataSource === 'local';
export function apiUrl(base, path) {
  return `${(base?.trim() || '/api').replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
export async function httpRequest(base, path, { method = 'GET', body, signal } = {}, fetcher = globalThis.fetch) {
  const url = apiUrl(base, path);
  let response;
  try {
    response = await fetcher(url, { method, signal, headers: { Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Сервис временно недоступен. Попробуйте ещё раз позже.', { cause: error });
  }
  if (!response.ok) {
    if (response.status === 401) throw new Error('Необходимо войти в систему.');
    if (response.status === 403) throw new Error('Недостаточно прав для этой операции.');
    if (response.status === 409) throw new Error('Данные изменились. Обновите страницу и повторите действие.');
    throw new Error('Не удалось выполнить операцию. Попробуйте ещё раз позже.');
  }
  if (response.status === 204) return null;
  try { return await response.json(); }
  catch { throw new Error('Не удалось получить данные. Попробуйте ещё раз позже.'); }
}
let localRequest;
export async function request(path, options) {
  if (isLocalData) {
    const { createLocalApi } = await import('./localApi.js');
    try {
      localRequest ??= createLocalApi(window.localStorage);
      return await localRequest(path, options);
    } catch (error) {
      if (error.name === 'SecurityError') throw new Error('Хранилище браузера недоступно. Разрешите сохранение данных для этого сайта.');
      throw error;
    }
  }
  if (dataSource !== 'api') throw new Error('Сервис настроен некорректно. Обратитесь к администратору.');
  return httpRequest(import.meta.env?.VITE_API_BASE_URL, path, options);
}
