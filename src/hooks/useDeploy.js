import { isLocalData } from '../services/apiClient.js';
import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { initialDeployData, validateDeployData, deployPayload, tabFields } from '../features/deploy/model/deployModel.js';
import { createDeploy } from '../services/deployService.js';
function useDeploy() {
  const [activeTab, setActiveTab] = useState('basic');
  const [deployData, setDeployData] = useState(initialDeployData);
  const [isTest, setIsTest] = useState(false);
  const [touched, setTouched] = useState({});
  const [submission, setSubmission] = useState({ status: 'idle', message: '' });
  const inFlight = useRef(null);
  useEffect(() => () => inFlight.current?.abort(), []);
  const changes = useMemo(() => Object.fromEntries(Object.keys(initialDeployData).map(field => [field, e => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setDeployData(prev => prev[field] === value ? prev : { ...prev, [field]: value });
    setSubmission(prev => prev.status === 'idle' ? prev : { status: 'idle', message: '' });
  }])), []);
  const blurs = useMemo(() => Object.fromEntries(Object.keys(initialDeployData).map(field => [field, () => {
    setTouched(prev => prev[field] ? prev : { ...prev, [field]: true });
  }])), []);
  const handleChange = useCallback(field => changes[field], [changes]);
  const handleBlur = useCallback(field => blurs[field], [blurs]);
  const handleDeployMode = useCallback(test => {
    setIsTest(test);
    setDeployData(prev => ({ ...prev, day_work: test ? '1' : '0' }));
    setSubmission({ status: 'idle', message: '' });
  }, []);
  const allErrors = useMemo(() => validateDeployData(deployData, isTest), [deployData, isTest]);
  const errors = useMemo(() => Object.fromEntries(Object.entries(allErrors).filter(([field]) => touched[field])), [allErrors, touched]);
  const handleSubmit = async e => {
    e.preventDefault();
    if (inFlight.current) return;
    if (Object.keys(allErrors).length) {
      setTouched(Object.fromEntries(Object.keys(allErrors).map(field => [field, true])));
      setActiveTab(Object.keys(tabFields).find(tab => tabFields[tab].some(field => allErrors[field])));
      setSubmission({ status: 'error', message: 'Проверьте выделенные поля. Данные не отправлены.' });
      return;
    }
    const controller = new AbortController();
    inFlight.current = controller;
    setSubmission({ status: 'pending', message: '' });
    try {
      const result = await createDeploy(deployPayload(deployData), controller.signal);
      if (controller.signal.aborted) return;
      setDeployData(initialDeployData);
      setIsTest(false);
      setTouched({});
      setActiveTab('basic');
      setSubmission({ status: 'success', message: isLocalData ? 'Конфигурация сохранена.' : `Запрос на создание отправлен${result?.id ? `: ${result.id}` : ''}` });
    } catch (error) {
      if (!controller.signal.aborted) setSubmission({ status: 'error', message: error.message });
    } finally { inFlight.current = null; }
  };
  return { deployData, activeTab, setActiveTab, handleChange, handleBlur, handleDeployMode, isTest, errors, handleSubmit, submission };
}
export default useDeploy;
