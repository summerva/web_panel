import { useState, useMemo, useCallback } from "react";

const initialDeployData = {
  api_key: "",
  org_name: "",
  description: "",
  display_name: "",
  day_work: "0",
  vdc_name: "",
  pvdc_name: "PVDC-1",
  cpu_cores: 10,
  memory_gb: 16,
  storage_limit_gb: 100,
  storage_policy_name: "Gold",
  edge_name: "",
  gateway_name: "Gateway-1",
  gateway_ip: "192.168.0.1",
};

function validateDeployData(data) {
  const errors = {};

  if (!data.api_key.trim()) errors.api_key = "API key обязателен";
  if (!data.org_name.trim())
    errors.org_name = "Название организации обязательно";
  if (!data.display_name.trim())
    errors.display_name = "Отображаемое имя обязательно";
  if (!data.vdc_name.trim()) errors.vdc_name = "VDC обязателен";
  if (!data.pvdc_name.trim()) errors.pvdc_name = "PVDC обязателен";
  if (!data.storage_policy_name.trim())
    errors.storage_policy_name = "Storage Policy обязателен";
  if (!data.edge_name.trim()) errors.edge_name = "Edge обязателен";
  if (!data.gateway_name.trim()) errors.gateway_name = "Gateway обязателен";
  if (!data.gateway_ip.trim()) errors.gateway_ip = "Gateway IP обязателен";

  const cpu = Number(data.cpu_cores);
  if (!cpu || cpu < 1) errors.cpu_cores = "CPU должен быть больше 0";

  const memory = Number(data.memory_gb);
  if (!memory || memory < 1) errors.memory_gb = "Memory должен быть больше 0";

  const storage = Number(data.storage_limit_gb);
  if (!storage || storage < 1)
    errors.storage_limit_gb = "Storage должен быть больше 0";

  const dayWork = Number(data.day_work);
  if (Number.isNaN(dayWork) || dayWork < 0)
    errors.day_work = "Неверное значение";

  return errors;
}

function useDeploy() {
  const [activeTab, setActiveTab] = useState("basic");
  const [show, setShow] = useState(false);
  const [deployData, setDeployData] = useState(initialDeployData);
  const [isTest, setIsTest] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = useCallback(
    (field) => (e) => {
      const value =
        e.target.type === "checkbox" ? e.target.checked : e.target.value;

      setDeployData((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    [],
  );

  const sendDeploy = async (data) => {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/deploy`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Ошибка при отправке");
    }

    return await res.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateDeployData(deployData);

    if (Object.keys(validationErrors).length > 0) {
      setTouched((prev) => ({
        ...prev,
        ...Object.keys(validationErrors).reduce((acc, field) => {
          acc[field] = true;
          return acc;
        }, {}),
      }));

      return;
    }

    try {
      const result = await sendDeploy(deployData);
      console.log("Успешно сохранено:", result);
      setDeployData(initialDeployData);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeployMode = (test) => {
    setIsTest(test);

    setDeployData((prev) => ({
      ...prev,
      day_work: test ? "1" : "0",
    }));
  };

  const handleBlur = useCallback(
    (field) => () => {
      setTouched((prev) => ({
        ...prev,
        [field]: true,
      }));
    },
    [],
  );

  const allErrors = useMemo(() => {
    return validateDeployData(deployData);
  }, [deployData]);

  const errors = useMemo(() => {
    const visibleErrors = {};

    Object.keys(allErrors).forEach((field) => {
      if (touched[field]) {
        visibleErrors[field] = allErrors[field];
      }
    });

    return visibleErrors;
  }, [allErrors, touched]);

  const isValid = Object.keys(allErrors).length === 0;

  return {
    deployData,
    setDeployData,
    activeTab,
    setActiveTab,
    handleChange,
    handleDeployMode,
    show,
    setShow,
    isTest,
    setIsTest,
    handleSubmit,
    errors,
    isValid,
    touched,
    handleBlur,
  };
}

export default useDeploy;
