const StorageSummary = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Update Summary</h2>
      </div>
      <div className="summary-item">
        <span>Current</span>
        <strong>2.3 TB</strong>
      </div>
      <div className="summary-item">
        <span>Requested</span>
        <strong>3 TB</strong>
      </div>
      <div className="summary-item">
        <span>Increase</span>
        <strong>700 GB</strong>
      </div>
      <div className="summary-item">
        <span>Estimated Time</span>
        <strong>2 min</strong>
      </div>
      <div className="summary-item">
        <span>Estimated Cost</span>
        <strong>$12.50</strong>
      </div>
    </div>
  );
};

export default StorageSummary;