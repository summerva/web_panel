import { request } from './apiClient.js';
export const createDeploy = (data, signal) => request('deploy', { method: 'POST', body: data, signal });
export async function getDeployments(signal) {
  const data = await request('deploy', { signal });
  if (!Array.isArray(data) || data.some(row => !row || typeof row.org_name !== 'string')) throw new Error('Не удалось получить список конфигураций.');
  return data;
}
