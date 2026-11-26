import { memo, useId } from 'react';
const FormField = memo(function FormField({ label, required = false, type = 'text', placeholder = '', value, onChange, onBlur, error, ...rest }) {
  const id = useId();
  return <div className="form-field">
    <label htmlFor={id}>{label}{required && <span className="required">*</span>}</label>
    <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} onBlur={onBlur} aria-required={required} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...rest} />
    {error && <span id={`${id}-error`} className="error" role="alert">{error}</span>}
  </div>;
});
export default FormField;
