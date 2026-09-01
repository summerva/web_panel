const CheckboxField = (props) => {
  const { id, label, checked, onChange } = props;
  return (
    <label htmlFor={id} className="checkbox-field">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} />

      <span>{label}</span>
    </label>
  );
};

export default CheckboxField;

{
  /* <CheckboxField
    label="Enable Backup"
/> */
}
 