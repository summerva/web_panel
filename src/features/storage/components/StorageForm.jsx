import Button from '@/components/ui/Button';
import SelectField from '../../../components/ui/SelectField';
import FormField from '../../../components/ui/FormField';
import { useStorageUpdate } from '../../../hooks/useStorageUpdate';
export default function StorageForm() {
  const { storageData, organizations, pvdcs, policies, load, submission, visibleErrors, current, retry, handleChange, handleOrganizationChange, handlePvdcChange, handleSubmit } = useStorageUpdate();
  if (load.status === 'loading') return <p role="status">Загрузка каталога хранилищ…</p>;
  if (load.status === 'error') return <div className="card"><p className="error" role="alert">{load.message}</p><Button onClick={retry}>Повторить загрузку</Button></div>;
  if (!organizations.length) return <div className="card"><p>Каталог пуст. Доступных организаций нет.</p><Button onClick={retry}>Обновить каталог</Button></div>;
  const pending = submission.status === 'pending';
  return <form className="card storage-form" onSubmit={handleSubmit} noValidate aria-busy={pending}>
    <div className="card-header"><h2>Update Configuration</h2></div>
    <fieldset className="form-lock" disabled={pending}>
      <SelectField label="Organization" required value={storageData.org_name} onChange={handleOrganizationChange} options={organizations} error={visibleErrors.org_name} />
      <SelectField label="Virtual Data Center" required value={storageData.pvdc_name} onChange={handlePvdcChange} options={pvdcs} disabled={!pvdcs.length} error={visibleErrors.pvdc_name} />
      <SelectField label="Storage Policy" required value={storageData.storage_policy_name} onChange={handleChange('storage_policy_name')} options={policies} disabled={!policies.length} error={visibleErrors.storage_policy_name} />
      {current && <p className="capacity-note">Текущая ёмкость: {current.capacity_gb} GB</p>}
      <FormField label="New Capacity (GB)" type="number" min="1" step="1" value={storageData.new_capacity} onChange={handleChange('new_capacity')} error={visibleErrors.new_capacity} />
      <Button type="submit" disabled={pending || !policies.length}>{pending ? 'Сохранение…' : 'Update Storage'}</Button>
    </fieldset>
    {submission.message && <p className={`form-feedback ${submission.status === 'error' ? 'error' : 'success'}`} role={submission.status === 'error' ? 'alert' : 'status'}>{submission.message}</p>}
  </form>;
}
