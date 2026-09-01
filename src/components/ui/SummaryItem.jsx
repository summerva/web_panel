const SummaryItem = (props) => {
  const { label, description } = props;
  return (
    <div className="summary-item">
      <span>{label}</span>
      <span>{description}</span>
    </div>
  );
};

export default SummaryItem;
