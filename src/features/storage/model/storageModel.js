const unique = values => [...new Set(values.filter(Boolean))];
export const getOrganizations = catalog => unique(catalog.map(row => row.org_name));
export const getPvdcs = (catalog, org) => unique(catalog.filter(row => row.org_name === org).map(row => row.pvdc_name));
export const getPolicies = (catalog, org, pvdc) => unique(catalog.filter(row => row.org_name === org && row.pvdc_name === pvdc).map(row => row.storage_policy_name));
export function selectOrganization(catalog, org_name) {
  const pvdc_name = getPvdcs(catalog, org_name)[0] || '';
  return { org_name, pvdc_name, storage_policy_name: getPolicies(catalog, org_name, pvdc_name)[0] || '' };
}
export function selectPvdc(catalog, org_name, pvdc_name) {
  return { pvdc_name, storage_policy_name: getPolicies(catalog, org_name, pvdc_name)[0] || '' };
}
export function validateStorageData(data, catalog) {
  const errors = {};
  if (!getOrganizations(catalog).includes(data.org_name)) errors.org_name = 'Выберите организацию';
  if (!getPvdcs(catalog, data.org_name).includes(data.pvdc_name)) errors.pvdc_name = 'Выберите PVDC этой организации';
  if (!getPolicies(catalog, data.org_name, data.pvdc_name).includes(data.storage_policy_name)) errors.storage_policy_name = 'Выберите политику этого PVDC';
  const capacity = Number(data.new_capacity);
  if (!Number.isSafeInteger(capacity) || capacity < 1) errors.new_capacity = 'Введите целое число GB больше нуля';
  const current = catalog.find(row => row.org_name === data.org_name && row.pvdc_name === data.pvdc_name && row.storage_policy_name === data.storage_policy_name);
  if (current && Number.isFinite(Number(current.capacity_gb)) && capacity <= Number(current.capacity_gb)) errors.new_capacity = `Новая ёмкость должна быть больше ${current.capacity_gb} GB`;
  return errors;
}
export function assertCatalog(data) {
  if (!Array.isArray(data) || data.some(row => !row || ['org_name', 'pvdc_name', 'storage_policy_name'].some(key => typeof row[key] !== 'string' || !row[key].trim()) || !Number.isSafeInteger(row.capacity_gb) || row.capacity_gb < 1)) {
    throw new Error('API вернул неверный каталог хранилищ');
  }
  return data;
}
