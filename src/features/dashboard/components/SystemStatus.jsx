const SystemStatus = () => {
  return (
    <div className="dashboard-card card">
      <div className="card-header">
        <h2>System Status</h2>
      </div>
      <div className="system-status">
        <div className="status-row">
          <span>API</span>
          <span className="success">
            ● Connected
          </span>
        </div>
        {/* <div className="status-row">
          <span>Backend</span>
          <span>
            Running
          </span>
        </div>
        <div className="status-row">
          <span>Version</span>
          <span>
            v1.0
          </span>
        </div> */}
      </div>
    </div>
  );
};

export default SystemStatus;