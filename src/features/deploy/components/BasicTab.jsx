import Card from '../../../components/ui/Card';
import FormField from '../../../components/ui/FormField';
const fields = [ ['api_key', 'API Key', 'password'], ['org_name', 'Название организации'], ['description', 'Описание'], ['display_name', 'Отображаемое имя'], ['vdc_name', 'VDC Name'] ];
export default function BasicTab({ data, onChange, onBlur, errors, isTest, handleDeployMode }) {
  return <Card>
    {fields.map(([field, label, type]) => <FormField key={field} label={label} type={type || 'text'} value={data[field]} onChange={onChange(field)} onBlur={onBlur(field)} error={errors[field]} required={field !== 'description'} />)}
    <div className="deploy-mode">
      <label className="deploy-mode-item"><input type="radio" name="deploy-mode" checked={!isTest} onChange={() => handleDeployMode(false)} />Production</label>
      <label className="deploy-mode-item"><input type="radio" name="deploy-mode" checked={isTest} onChange={() => handleDeployMode(true)} />Test</label>
    </div>
    {isTest && <FormField label="Test Days" type="number" min="1" step="1" value={data.day_work} onChange={onChange('day_work')} onBlur={onBlur('day_work')} error={errors.day_work} />}
  </Card>;
}
