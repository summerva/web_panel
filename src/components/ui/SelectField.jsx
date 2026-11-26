import { memo, useId } from 'react';
const SelectField = memo(function SelectField({ label, options = [], required = false, value, onChange, onBlur, error, ...rest }) {
  const id = useId();
  return <div className="form-field">
    <label htmlFor={id}>{label}{required && <span className="required">*</span>}</label>
    <select id={id} value={value} onChange={onChange} onBlur={onBlur} aria-required={required} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...rest}>
      {!options.length && <option value="">Нет доступных значений</option>}
      {options.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
    </select>
    {error && <span id={`${id}-error`} className="error" role="alert">{error}</span>}
  </div>;
});
export default SelectField;
