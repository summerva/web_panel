const StorageInfo = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Current Storage</h2>
      </div>
      <div className="storage-progress">
        <div className="storage-progress-bar">
          <div className="storage-progress-fill"></div>
        </div>
        <span>76% Used</span>
      </div>
      <div className="summary-item">
        <span>Used</span>
        <strong>2.3 TB</strong>
      </div>
      <div className="summary-item">
        <span>Total</span>
        <strong>3 TB</strong>
      </div>
      <div className="summary-item">
        <span>Available</span>
        <strong>700 GB</strong>
      </div>
      <div className="summary-item">
        <span>Storage Policy</span>
        <strong>Gold</strong>
      </div>
    </div>
  );
};

export default StorageInfo;