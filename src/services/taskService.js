import { request } from './apiClient.js';
import { assertTasks } from '../features/tasks/model/taskStatus.js';
export async function getTasks(signal) {
  return assertTasks(await request('tasks', { signal }));
}
