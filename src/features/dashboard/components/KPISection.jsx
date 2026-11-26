import { normalizeTaskStatus, getTaskStatus } from '../../tasks/model/taskStatus';
export default function KPISection({ tasks, catalog }) {
  const active = tasks.filter(task => getTaskStatus(task.status).active).length;
  const completed = tasks.filter(task => normalizeTaskStatus(task.status) === 'completed').length;
  const failed = tasks.filter(task => normalizeTaskStatus(task.status) === 'failed').length;
  const pvdcs = new Set(catalog.map(row => `${row.org_name}/${row.pvdc_name}`)).size;
  return <div className="dashboard-kpis">
    <div className="kpi-card card"><label>Active Tasks</label><div className="kpi-card-value warning">{active}</div><p className="kpi-description">Running и Pending</p></div>
    <div className="kpi-card card"><label>Virtual Datacenters</label><div className="kpi-card-value">{pvdcs}</div><p className="kpi-description">В доступных организациях</p></div>
    <div className="kpi-card card"><label>Всего операций</label><div className="kpi-card-value">{tasks.length}</div><p className="kpi-description">{completed} Completed · {failed} Failed</p></div>
  </div>;
}
