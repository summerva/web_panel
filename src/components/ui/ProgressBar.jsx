const ProgressBar = (props) => {
    const { value = 0 } = props
  return (
    <div className="progress">
      <div
        className="progress-fill"
        style={{ width: `${value}%` }}
      />
    </div>
  );
};

export default ProgressBar;