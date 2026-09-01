import Button from "@/components/ui/Button";
import SelectField from "../../../components/ui/SelectField";
import FormField from "../../../components/ui/FormField";

import { useStorageUpdate } from "../../../hooks/useStorageUpdate";

const StorageForm = () => {
  const {
    storageData,
    organizations,
    pvdcs,
    policies,
    handleChange,
    handleOrganizationChange,
    handlePvdcChange,
    loading,
    error,
  } = useStorageUpdate();

  const orgOptions = organizations.map((name) => ({
    value: name,
    label: name,
  }));

  const pvdcOptions = pvdcs.map((name) => ({
    value: name,
    label: name,
  }));

  const policyOptions = policies.map((name) => ({
    value: name,
    label: name,
  }));

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="card storage-form">
      <div className="card-header">
        <h2>Update Configuration</h2>
      </div>

      <SelectField
        label="Organization"
        value={storageData.org_name}
        onChange={handleOrganizationChange}
        options={orgOptions}
      />

      <SelectField
        label="Virtual Data Center"
        value={storageData.pvdc_name}
        onChange={handlePvdcChange}
        options={pvdcOptions}
      />

      <SelectField
        label="Storage Policy"
        value={storageData.storage_policy_name}
        onChange={handleChange("storage_policy_name")}
        options={policyOptions}
      />

      <FormField
        label="New Capacity"
        type="number"
        placeholder="Enter new capacity"
        value={storageData.new_capacity}
        onChange={handleChange("new_capacity")}
      />

      <Button type="submit">
        Update Storage
      </Button>
    </div>
  );
};

export default StorageForm;