import { useEffect, useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import KPISection from '../features/dashboard/components/KPISection';
import RecentTasks from '../features/dashboard/components/RecentTasks';
import { getTaskStatus } from '../features/tasks/model/taskStatus';
import { getTasks } from '../services/taskService';
import { getStorageCatalog } from '../services/storageService';
export default function Dashboard() {
  const [state, setState] = useState({ status: 'loading', tasks: [], catalog: [], message: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const [tasks, catalog] = await Promise.all([getTasks(controller.signal), getStorageCatalog(controller.signal)]);
        if (!controller.signal.aborted) setState({ status: 'ready', tasks, catalog, message: '' });
      } catch (error) {
        if (!controller.signal.aborted) setState({ status: 'error', tasks: [], catalog: [], message: error.message });
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);
  const retry = () => { setState(prev => ({ ...prev, status: 'loading' })); setAttempt(prev => prev + 1); };
  const active = state.tasks.filter(task => getTaskStatus(task.status).active);
  const recent = [...state.tasks].sort((a,b) => {
    const timeA = Date.parse(a.started_at) || 0;
    const timeB = Date.parse(b.started_at) || 0;
    return timeB - timeA;
  }).slice(0, 5);
  return <section className="dashboard">
    <PageHeader title="Dashboard" description="Мониторинг операций инфраструктуры" />
    {state.status === 'loading' && <p role="status">Загрузка данных…</p>}
    {state.status === 'error' && <div className="card"><p className="error" role="alert">{state.message}</p><Button onClick={retry}>Повторить загрузку</Button></div>}
    {state.status === 'ready' && <>
      <KPISection tasks={state.tasks} catalog={state.catalog} />
      <div className="dashboard-grid">
        <RecentTasks tasks={active} title="Active Tasks" emptyMessage="Активных операций нет." />
        <RecentTasks tasks={recent} />
      </div>
      <Button className="button-secondary" onClick={retry} style={{ marginTop: 24 }}>Обновить</Button>
    </>}
  </section>;
}
