import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
// import SelectField from "../../../components/ui/SelectField";

const BasicTab = (props) => {
  const { data, onChange, onBlur, errors, isTest, handleDeployMode } = props;
  // const isTest = Number(deployData.day_work) > 0;

  return (
    <Card>
      <FormField
        label="API Key"
        placeholder="Введите API Key"
        value={data.api_key}
        onChange={onChange("api_key")}
        onBlur={onBlur("api_key")}
        required
        type="password"
      />
      {errors.api_key && <span className="error">{errors.api_key}</span>}
      <FormField
        label="Название организации"
        placeholder="Название организации"
        value={data.org_name}
        onChange={onChange("org_name")}
        onBlur={onBlur("org_name")}
        required
      />
      {errors.org_name && <span className="error">{errors.org_name}</span>}
      <FormField
        label="Описание"
        placeholder="Описание"
        value={data.description}
        onChange={onChange("description")}
        onBlur={onBlur("description")}
      />
      {errors.description && <span className="error">{errors.description}</span>}
      <FormField
        label="Отображаемое имя"
        placeholder="Отображаемое имя"
        value={data.display_name}
        onChange={onChange("display_name")}
        onBlur={onBlur("display_name")}
      />
      {errors.display_name && <span className="error">{errors.display_name}</span>}
      {/* <SelectField
        label="Предоставление ресурсов"
        value={data.deploymentType}
        onChange={onChange("deploymentType")}
        options={[
          {
            value: "production",
            label: "Production",
          },
          {
            value: "test",
            label: "Test",
          },
        ]}
      /> */}
      <div className="deploy-mode">
        <label className="deploy-mode-item">
          <input
            type="radio"
            name="deploy-mode"
            checked={!isTest}
            onChange={() => handleDeployMode(false)}
          />
          <span>Production</span>
        </label>
        <label className="deploy-mode-item">
          <input
            type="radio"
            name="deploy-mode"
            checked={isTest}
            onChange={() => handleDeployMode(true)}
          />

          <span>Test</span>
        </label>
      </div>
      {isTest && (
        <FormField
          label="Test Days"
          type="number"
          placeholder="Количество дней"
          value={data.day_work}
          onChange={onChange("day_work")}
        />
      )}
    </Card>
  );
};

export default BasicTab;
