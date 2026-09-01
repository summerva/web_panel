const FormField = (props) => {
  const {
    label,
    required = false,
    type = "text",
    placeholder = "",
    value,
    onChange
} = props

    return (
        <div className="form-field">

            <label>
                {label}
                {required && <span className="required">*</span>}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />

        </div>
    );
};

export default FormField;