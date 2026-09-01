const ResetItem = (props) => {
  const { label, time, status, statusColor } = props;
  return (
    <div className="recent-item">
      <div>
        <h3>{label}</h3>
        <span className="info">{time}</span>
      </div>
      <span className="status-badge warning">{status}</span>
    </div>
  );
};

export default ResetItem;
