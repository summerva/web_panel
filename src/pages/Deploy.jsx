import useDeploy from '../hooks/useDeploy';
import DeploySummary from '../features/deploy/components/DeploySummary';
import BasicTab from '../features/deploy/components/BasicTab';
import ResourcesTab from '../features/deploy/components/ResourcesTab';
import NetworkTab from '../features/deploy/components/NetworkTab';
import DeployJson from '../features/deploy/components/DeployJson';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/layout/PageHeader';
const tabs = [{ id: 'basic', label: 'Основные', Component: BasicTab }, { id: 'resources', label: 'Ресурсы', Component: ResourcesTab }, { id: 'network', label: 'Сеть', Component: NetworkTab }];
export default function Deploy() {
  const { deployData, activeTab, setActiveTab, handleChange, handleDeployMode, isTest, errors, handleSubmit, handleBlur, submission } = useDeploy();
  const ActiveTab = tabs.find(tab => tab.id === activeTab).Component;
  const pending = submission.status === 'pending';
  return <section className="deploy">
    <PageHeader title="Deploy IaaS" description="Создание окружения" />
    <form onSubmit={handleSubmit} noValidate aria-busy={pending}>
      <div className="deploy-editor">
      <div className="deploy-tabs">{tabs.map(tab => <Button key={tab.id} className={`deploy-tab ${activeTab === tab.id ? 'active' : ''}`} aria-pressed={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}>{tab.label}</Button>)}</div>
        <div className="deploy-content"><fieldset className="form-lock" disabled={pending}><ActiveTab data={deployData} onChange={handleChange} onBlur={handleBlur} errors={errors} isTest={isTest} handleDeployMode={handleDeployMode} /></fieldset></div>
      </div>
      <DeploySummary deployData={deployData} pending={pending} />
      <DeployJson deployData={deployData} />
      {submission.message && <p className={`form-feedback ${submission.status === 'error' ? 'error' : 'success'}`} role={submission.status === 'error' ? 'alert' : 'status'}>{submission.message}</p>}
    </form>
  </section>;
}
