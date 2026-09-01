import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import SelectField from "../../../components/ui/SelectField";

const ResourcesTab = (props) => {
  const { data, onChange, onBlur, errors } = props;
  return (
    <Card>
      <SelectField
        label="PVDC Name"
        required
        value={data.pvdc_name}
        onChange={onChange("pvdc_name")}
        onBlur={onBlur("pvdc_name")}
        options={[
          {
            value: "PVDC-1",
            label: "PVDC-1",
          },
          {
            value: "PVDC-2",
            label: "PVDC-2",
          },
        ]}
      />

      <FormField
        label="CPU Cores"
        type="number"
        placeholder="CPU"
        value={data.cpu_cores}
        onChange={onChange("cpu_cores")}
        onBlur={onBlur("cpu_cores")}
      />
      {errors.cpu_cores && <span className="error">{errors.cpu_cores}</span>}
      <FormField
        label="Memory (GB)"
        type="number"
        placeholder="GB"
        value={data.memory_gb}
        onChange={onChange("memory_gb")}
        onBlur={onBlur("memory_gb")}
      />
      {errors.memory_gb && <span className="error">{errors.memory_gb}</span>}
      <FormField
        label="Storage Limit (GB)"
        type="number"
        placeholder="GB"
        value={data.storage_limit_gb}
        onChange={onChange("storage_limit_gb")}
        onBlur={onBlur("storage_limit_gb")}
      />
      {errors.storage_limit_gb && <span className="error">{errors.storage_limit_gb}</span>}
      <SelectField
        label="Storage Policy Name"
        required
        value={data.storage_policy_name}
        onChange={onChange("storage_policy_name")}
        onBlur={onBlur("storage_policy_name")}
        options={[
          {
            value: "Gold",
            label: "Gold",
          },
          {
            value: "Silver",
            label: "Silver",
          },
        ]}
      />
      {errors.storage_policy_name && <span className="error">{errors.storage_policy_name}</span>}
    </Card>
  );
};

export default ResourcesTab;
