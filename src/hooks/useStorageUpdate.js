import { useEffect, useState } from "react";

import {
  getOrganizationData,
  getPvdcList,
  getStoragePolicies,
} from "../services/storageService";

export const useStorageUpdate = () => {
  const [storageData, setStorageData] = useState({
    org_name: "",
    pvdc_name: "",
    storage_policy_name: "",
    new_capacity: "3000",
  });

  const [organizations, setOrganizations] = useState([]);
  const [pvdcs, setPvdcs] = useState([]);
  const [policies, setPolicies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Общий обработчик для обычных полей
  const handleChange = (field) => (e) => {
    const value = e.target.value;

    setStorageData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Получаем организации при открытии страницы
  useEffect(() => {
    const loadOrganizations = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getOrganizationData();

        setOrganizations(data);

        if (data.length > 0) {
          const firstOrg = data[0];

          setStorageData((prev) => ({
            ...prev,
            org_name: firstOrg,
          }));

          const pvdcData = await getPvdcList(firstOrg);

          setPvdcs(pvdcData);

          if (pvdcData.length > 0) {
            const firstPvdc = pvdcData[0];

            setStorageData((prev) => ({
              ...prev,
              pvdc_name: firstPvdc,
            }));

            const policyData = await getStoragePolicies(firstOrg, firstPvdc);

            setPolicies(policyData);

            if (policyData.length > 0) {
              setStorageData((prev) => ({
                ...prev,
                storage_policy_name: policyData[0],
              }));
            }
          }
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrganizations();
  }, []);

  // Organization -> pVDC
  const handleOrganizationChange = async (e) => {
    const orgName = e.target.value;

    setStorageData((prev) => ({
      ...prev,
      org_name: orgName,
      pvdc_name: "",
      storage_policy_name: "",
    }));

    setPvdcs([]);
    setPolicies([]);

    if (!orgName) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const pvdcData = await getPvdcList(orgName);

      setPvdcs(pvdcData);

      if (pvdcData.length > 0) {
        const firstPvdc = pvdcData[0];

        setStorageData((prev) => ({
          ...prev,
          org_name: orgName,
          pvdc_name: firstPvdc,
        }));

        const policyData = await getStoragePolicies(orgName, firstPvdc);

        console.log("Storage policies:", policyData);

        setPolicies(policyData);

        if (policyData.length > 0) {
          setStorageData((prev) => ({
            ...prev,
            org_name: orgName,
            pvdc_name: firstPvdc,
            storage_policy_name: policyData[0],
          }));
        }
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  // VDC -> Storage Policies
  const handlePvdcChange = async (e) => {
    const pvdcName = e.target.value;

    setStorageData((prev) => ({
      ...prev,
      pvdc_name: pvdcName,
      storage_policy_name: "",
    }));

    setPolicies([]);

    if (!pvdcName) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getStoragePolicies(storageData.org_name, pvdcName);

      setPolicies(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    storageData,
    setStorageData,

    organizations,
    pvdcs,
    policies,

    loading,
    error,

    handleChange,
    handleOrganizationChange,
    handlePvdcChange,
  };
};
