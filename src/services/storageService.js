import { request } from './apiClient.js';
import { assertCatalog } from '../features/storage/model/storageModel.js';
export async function getStorageCatalog(signal) {
  return assertCatalog(await request('storage/catalog', { signal }));
}
export const updateStorage = (data, signal) => request('storage', { method: 'PATCH', body: { ...data, new_capacity: Number(data.new_capacity) }, signal });
