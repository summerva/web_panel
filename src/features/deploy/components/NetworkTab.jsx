import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import SelectField from "../../../components/ui/SelectField";

const NetworkTab = (props) => {
  const { data, onChange, onBlur, errors } = props;
  return (
    <Card>
      <FormField
        label="Edge Name"
        placeholder="Name"
        value={data.edge_name}
        onChange={onChange("edge_name")}
        onBlur={onBlur("edge_name")}
      />
      {errors.edge_name && (
        <span className="error">{errors.edge_name}</span>
      )}
      <SelectField
        label="Gateway Name"
        value={data.gateway_name}
        onChange={onChange("gateway_name")}
        onBlur={onBlur("gateway_name")}
        options={[
          {
            value: "Gateway-1",
            label: "Gateway-1",
          },
        ]}
      />
      {errors.gateway_name && (
        <span className="error">{errors.gateway_name}</span>
      )}
      <SelectField
        label="Gateway IP"
        value={data.gateway_ip}
        onChange={onChange("gateway_ip")}
        onBlur={onBlur("gateway_ip")}
        options={[
          {
            value: "192.168.0.1",
            label: "192.168.0.1",
          },
          {
            value: "192.168.0.2",
            label: "192.168.0.2",
          },
        ]}
      />
      {errors.gateway_ip && (
        <span className="error">{errors.gateway_ip}</span>
      )}
    </Card>
  );
};

export default NetworkTab;
