import Card from '../../../components/ui/Card';
import FormField from '../../../components/ui/FormField';
import SelectField from '../../../components/ui/SelectField';
const gateways = [{ value: 'Gateway-1', label: 'Gateway-1' }];
const ips = ['192.168.0.1', '192.168.0.2'].map(value => ({ value, label: value }));
export default function NetworkTab({ data, onChange, onBlur, errors }) {
  return <Card>
    <FormField label="Edge Name" required value={data.edge_name} onChange={onChange('edge_name')} onBlur={onBlur('edge_name')} error={errors.edge_name} />
    <SelectField label="Gateway Name" required value={data.gateway_name} options={gateways} onChange={onChange('gateway_name')} onBlur={onBlur('gateway_name')} error={errors.gateway_name} />
    <SelectField label="Gateway IP" required value={data.gateway_ip} options={ips} onChange={onChange('gateway_ip')} onBlur={onBlur('gateway_ip')} error={errors.gateway_ip} />
  </Card>;
}
