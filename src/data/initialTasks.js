// Initial operation records. Replace the data source with GET /tasks when API is connected.
export const initialTasks = [
  { id: '123', type: 'deploy', status: 'running', org_name: '1', display_name: 'Deploy Infrastructure', started_at: null, duration_seconds: null },
  { id: '124', type: 'storage', status: 'completed', org_name: '1', display_name: 'Storage Update', started_at: null, duration_seconds: 120 },
  { id: '125', type: 'deploy', status: 'failed', org_name: '2', display_name: 'Deploy Infrastructure', started_at: null, duration_seconds: 60 },
];
