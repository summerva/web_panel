import Card from '../../../components/ui/Card';
import FormField from '../../../components/ui/FormField';
import SelectField from '../../../components/ui/SelectField';
const pvdcs = ['PVDC-1', 'PVDC-2'].map(value => ({ value, label: value }));
const policies = ['Gold', 'Silver'].map(value => ({ value, label: value }));
const numbers = [['cpu_cores', 'CPU Cores'], ['memory_gb', 'Memory (GB)'], ['storage_limit_gb', 'Storage Limit (GB)']];
export default function ResourcesTab({ data, onChange, onBlur, errors }) {
  return <Card>
    <SelectField label="PVDC Name" required value={data.pvdc_name} options={pvdcs} onChange={onChange('pvdc_name')} onBlur={onBlur('pvdc_name')} error={errors.pvdc_name} />
    {numbers.map(([field, label]) => <FormField key={field} label={label} type="number" min="1" step="1" value={data[field]} onChange={onChange(field)} onBlur={onBlur(field)} error={errors[field]} />)}
    <SelectField label="Storage Policy Name" required value={data.storage_policy_name} options={policies} onChange={onChange('storage_policy_name')} onBlur={onBlur('storage_policy_name')} error={errors.storage_policy_name} />
  </Card>;
}
