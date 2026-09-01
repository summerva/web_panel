export async function getOrganizationData() {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/deploy`);

  console.log("response:", response);

  if (!response.ok) {
    throw new Error("Ошибка при получении организаций");
  }

  const data = await response.json();
  console.log("data:", data);

  const organizations = [
    ...new Set(data.map((item) => item.org_name).filter(Boolean)),
  ];
  console.log("organizations:", organizations);
  return organizations;
}

export async function getPvdcList(orgName) {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/deploy`);

  if (!response.ok) {
    throw new Error("Ошибка при получении PVDC");
  }

  const data = await response.json();

  const pvdcs = [
    ...new Set(
      data
        .filter((item) => item.org_name === orgName)
        .map((item) => item.pvdc_name)
        .filter(Boolean),
    ),
  ];

  return pvdcs;
}

export async function getStoragePolicies(orgName, pvdcName) {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/deploy`);

  if (!response.ok) {
    throw new Error("Ошибка при получении Storage Policies");
  }

  const data = await response.json();

  const policies = [
    ...new Set(
      data
        .filter(
          (item) => item.org_name === orgName && item.pvdc_name === pvdcName,
        )
        .map((item) => item.storage_policy_name)
        .filter(Boolean),
    ),
  ];

  console.log("policies:", policies);
  return policies;
}

export async function updateStorage() {}
