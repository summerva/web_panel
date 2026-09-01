const SelectField = (props) =>{
const {
  label,
  options = [],
  required = false,
  value,
  onChange,
  onBlur,
} = props
  return (
    <div className="form-field">
      <label>{label}
        {required && <span className="required">*</span>}
      </label>
      <select value={value} onChange={onChange} onBlur={onBlur}>
        {options.map((item) => (
          <option
            key={item.value}
            value={item.value}
          >
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
