export const taskStatuses = {
  pending: { label: 'Pending', color: 'info', active: true },
  running: { label: 'Running', color: 'warning', active: true },
  completed: { label: 'Completed', color: 'success', active: false },
  failed: { label: 'Failed', color: 'error', active: false },
};
// Accept the existing API-style success value without storing duplicate status state.
export const normalizeTaskStatus = status => status === 'success' ? 'completed' : status;
export function getTaskStatus(status) {
  return taskStatuses[normalizeTaskStatus(status)] || { label: 'Unknown', color: '', active: false };
}
export function assertTasks(data) {
  if (!Array.isArray(data) || data.some(row => !row || !['string','number'].includes(typeof row.id) || typeof row.type !== 'string' || typeof row.status !== 'string')) {
    throw new Error('Не удалось получить список операций.');
  }
  return data;
}
