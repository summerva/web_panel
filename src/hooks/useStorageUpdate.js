import { isLocalData } from '../services/apiClient.js';
import { useState, useMemo, useEffect, useRef } from 'react';
import { getStorageCatalog, updateStorage } from '../services/storageService.js';
import { getOrganizations, getPvdcs, getPolicies, selectOrganization, selectPvdc, validateStorageData } from '../features/storage/model/storageModel.js';
const options = names => names.map(name => ({ value: name, label: name }));
export function useStorageUpdate() {
  const [catalog, setCatalog] = useState([]);
  const [storageData, setStorageData] = useState({ org_name: '', pvdc_name: '', storage_policy_name: '', new_capacity: '3000' });
  const [load, setLoad] = useState({ status: 'loading', message: '' });
  const [attempt, setAttempt] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submission, setSubmission] = useState({ status: 'idle', message: '' });
  const inFlight = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const data = await getStorageCatalog(controller.signal);
        if (controller.signal.aborted) return;
        setCatalog(data);
        setStorageData(prev => ({ ...prev, ...selectOrganization(data, getOrganizations(data)[0] || '') }));
        setLoad({ status: 'ready', message: '' });
      } catch (error) {
        if (!controller.signal.aborted) setLoad({ status: 'error', message: error.message });
      }
    }
    loadCatalog();
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => () => inFlight.current?.abort(), []);
  const organizations = useMemo(() => options(getOrganizations(catalog)), [catalog]);
  const pvdcs = useMemo(() => options(getPvdcs(catalog, storageData.org_name)), [catalog, storageData.org_name]);
  const policies = useMemo(() => options(getPolicies(catalog, storageData.org_name, storageData.pvdc_name)), [catalog, storageData.org_name, storageData.pvdc_name]);
  const errors = validateStorageData(storageData, catalog);
  const visibleErrors = submitted ? errors : {};
  const clearResult = () => setSubmission({ status: 'idle', message: '' });
  const handleOrganizationChange = e => {
    const org = e.target.value;
    setStorageData(prev => ({ ...prev, ...selectOrganization(catalog, org) }));
    clearResult();
  };
  const handlePvdcChange = e => {
    const pvdc = e.target.value;
    setStorageData(prev => ({ ...prev, ...selectPvdc(catalog, prev.org_name, pvdc) }));
    clearResult();
  };
  const handleChange = field => e => {
    const value = e.target.value;
    setStorageData(prev => prev[field] === value ? prev : { ...prev, [field]: value });
    clearResult();
  };
  const retry = () => { setLoad({ status: 'loading', message: '' }); setAttempt(prev => prev + 1); };
  const current = catalog.find(row => row.org_name === storageData.org_name && row.pvdc_name === storageData.pvdc_name && row.storage_policy_name === storageData.storage_policy_name);
  const handleSubmit = async e => {
    e.preventDefault();
    if (inFlight.current || load.status !== 'ready') return;
    setSubmitted(true);
    if (Object.keys(errors).length) { setSubmission({ status: 'error', message: 'Проверьте параметры хранилища.' }); return; }
    const controller = new AbortController();
    inFlight.current = controller;
    const payload = { ...storageData, new_capacity: Number(storageData.new_capacity) };
    setSubmission({ status: 'pending', message: '' });
    try {
      await updateStorage(payload, controller.signal);
      if (controller.signal.aborted) return;
      setCatalog(prev => prev.map(row => row.org_name === payload.org_name && row.pvdc_name === payload.pvdc_name && row.storage_policy_name === payload.storage_policy_name ? { ...row, capacity_gb: payload.new_capacity } : row));
      setSubmitted(false);
      setSubmission({ status: 'success', message: isLocalData ? `Настройки хранилища сохранены: ${payload.new_capacity} GB` : `Ёмкость обновлена: ${payload.new_capacity} GB` });
    } catch (error) {
      if (!controller.signal.aborted) setSubmission({ status: 'error', message: error.message });
    } finally { inFlight.current = null; }
  };
  return { storageData, organizations, pvdcs, policies, load, submission, visibleErrors, current, retry, handleChange, handleOrganizationChange, handlePvdcChange, handleSubmit };
}
