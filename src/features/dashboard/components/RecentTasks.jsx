import { getTaskStatus } from '../../tasks/model/taskStatus';
function timeLabel(task) {
  const date = task.started_at ? new Date(task.started_at) : null;
  const started = date && !Number.isNaN(date.getTime()) ? date.toLocaleString('ru-RU') : null;
  return [`#${task.id}`, task.org_name, started].filter(Boolean).join(' · ');
}
export default function RecentTasks({ tasks, title = 'Recent Tasks', emptyMessage = 'Операций пока нет.' }) {
  return <section className="dashboard-card card">
    <div className="card-header"><h2>{title}</h2></div>
    <div className="recent-list">
      {!tasks.length && <p>{emptyMessage}</p>}
      {tasks.map(task => {
        const status = getTaskStatus(task.status);
        return <div className="recent-item" key={task.id}>
          <div><h3>{task.display_name || (task.type === 'storage' ? 'Storage Update' : 'Deploy Infrastructure')}</h3><span>{timeLabel(task)}</span></div>
          <span className={`status-badge ${status.color}`}>{status.label}</span>
        </div>;
      })}
    </div>
  </section>;
}
