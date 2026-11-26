export const initialDeployData = {
  api_key: '', org_name: '', description: '', display_name: '', day_work: '0',
  vdc_name: '', pvdc_name: 'PVDC-1', cpu_cores: 10, memory_gb: 16,
  storage_limit_gb: 100, storage_policy_name: 'Gold', edge_name: '',
  gateway_name: 'Gateway-1', gateway_ip: '192.168.0.1',
};
export const tabFields = {
  basic: ['api_key', 'org_name', 'description', 'display_name', 'vdc_name', 'day_work'],
  resources: ['pvdc_name', 'cpu_cores', 'memory_gb', 'storage_limit_gb', 'storage_policy_name'],
  network: ['edge_name', 'gateway_name', 'gateway_ip'],
};
export function validateDeployData(data, isTest = Number(data.day_work) > 0) {
  const errors = {};
  for (const field of ['api_key', 'org_name', 'display_name', 'vdc_name', 'pvdc_name', 'storage_policy_name', 'edge_name', 'gateway_name', 'gateway_ip']) {
    if (!String(data[field] ?? '').trim()) errors[field] = 'Обязательное поле';
  }
  for (const field of ['cpu_cores', 'memory_gb', 'storage_limit_gb']) {
    const n = Number(data[field]);
    if (!Number.isSafeInteger(n) || n < 1) errors[field] = 'Введите целое число больше нуля';
  }
  const days = Number(data.day_work);
  if (!Number.isSafeInteger(days) || (isTest ? days < 1 : days !== 0)) {
    errors.day_work = isTest ? 'Для Test укажите целое число дней от 1' : 'Для Production количество дней должно быть 0';
  }
  const ip = String(data.gateway_ip ?? '').split('.');
  if (ip.length !== 4 || ip.some(part => !/^\d{1,3}$/.test(part) || Number(part) > 255)) errors.gateway_ip = 'Неверный IPv4 адрес';
  return errors;
}
export function deployPayload(data) {
  return { ...data, org_name: data.org_name.trim(), display_name: data.display_name.trim(),
    vdc_name: data.vdc_name.trim(), edge_name: data.edge_name.trim(),
    cpu_cores: Number(data.cpu_cores), memory_gb: Number(data.memory_gb),
    storage_limit_gb: Number(data.storage_limit_gb), day_work: Number(data.day_work) };
}
