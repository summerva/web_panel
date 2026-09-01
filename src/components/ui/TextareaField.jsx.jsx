const TextareaField = (props) => {
  const { label, placeholder } = props;
  return (
    <div className="form-field">
      <label>{label}</label>

      <textarea placeholder={placeholder} />
    </div>
  );
};

export default TextareaField;
