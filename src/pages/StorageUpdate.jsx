import StorageForm from '../features/storage/components/StorageForm';
import PageHeader from '@/components/layout/PageHeader';
export default function StorageUpdate() {
  return <section className="storage"><PageHeader title="Update storage policy" description="Увеличение ёмкости хранилища" /><StorageForm /></section>;
}
