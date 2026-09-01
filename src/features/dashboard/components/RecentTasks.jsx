const RecentTasks = () => {
  return (
    <div className="dashboard-card card">
      <div className="card-header">
        <h2>Recent Tasks</h2>
      </div>
      <div className="recent-list">
        <div className="recent-item">
          <div>
            <h3>Deploy Infrastructure</h3>
            <span className="info">
              2 minutes ago
            </span>
          </div>
          <span className="status-badge warning">
            Running
          </span>
        </div>
        <div className="recent-item">
          <div>
            <h3>Storage Update</h3>
            <span className="info">
              14 minutes ago
            </span>
          </div>
          <span className="status-badge success">
            Completed
          </span>
        </div>
        <div className="recent-item">
          <div>
            <h3>Deploy Infrastructure</h3>
            <span className="info">
              1 hour ago
            </span>
          </div>
          <span className="status-badge error">
            Failed
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecentTasks;