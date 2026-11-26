import { initialTasks } from '../data/initialTasks.js';
import { initialData } from '../data/initialData.js';
import { validateDeployData, deployPayload } from '../features/deploy/model/deployModel.js';
import { assertCatalog, validateStorageData } from '../features/storage/model/storageModel.js';
export const LOCAL_STORAGE_KEY = 'web-panel-data-v1';
const seed = () => structuredClone(initialData);
function wait(delay, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
    const abort = () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); };
    const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve(); }, delay);
    signal?.addEventListener('abort', abort, { once: true });
  });
}
export function createLocalApi(storage, { delay = 250 } = {}) {
  function read() {
    const raw = storage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return seed();
    try {
      const db = JSON.parse(raw);
      assertCatalog(db.catalog);
      if (!Array.isArray(db.deploy)) throw new Error('Invalid deployments');
      return db;
    } catch { throw new Error('Не удалось прочитать сохранённые данные.'); }
  }
  return async function localRequest(path, { method = 'GET', body, signal } = {}) {
    await wait(delay, signal);
    const db = read();
    if (path === 'tasks' && method === 'GET') return structuredClone(db.tasks ?? initialTasks);
    if (path === 'storage/catalog' && method === 'GET') return structuredClone(db.catalog);
    if (path === 'deploy' && method === 'GET') return structuredClone(db.deploy);
    if (path === 'deploy' && method === 'POST') {
      if (Object.keys(validateDeployData(body)).length) throw new Error('Проверьте параметры окружения');
      const { api_key: _secret, ...safeData } = deployPayload(body);
      void _secret; // Credentials are deliberately excluded from browser persistence.
      const record = { ...safeData, id: `config-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, status: 'saved', created_at: new Date().toISOString() };
      db.deploy.push(record);
      if (!db.catalog.some(row => row.org_name === record.org_name && row.pvdc_name === record.pvdc_name && row.storage_policy_name === record.storage_policy_name)) {
        db.catalog.push({ org_name: record.org_name, pvdc_name: record.pvdc_name, storage_policy_name: record.storage_policy_name, capacity_gb: record.storage_limit_gb });
      }
      try { storage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db)); }
      catch { throw new Error('Не удалось сохранить изменения. Проверьте доступность хранилища браузера.'); }
      return structuredClone(record);
    }
    if (path === 'storage' && method === 'PATCH') {
      const errors = validateStorageData(body, db.catalog);
      if (Object.keys(errors).length) throw new Error(Object.values(errors)[0]);
      const row = db.catalog.find(row => row.org_name === body.org_name && row.pvdc_name === body.pvdc_name && row.storage_policy_name === body.storage_policy_name);
      row.capacity_gb = Number(body.new_capacity);
      try { storage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db)); }
      catch { throw new Error('Не удалось сохранить изменения. Проверьте доступность хранилища браузера.'); }
      return structuredClone(row);
    }
    throw new Error(`Операция недоступна: ${method} ${path}`);
  };
}
