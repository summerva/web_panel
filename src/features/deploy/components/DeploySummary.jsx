import Card from "../../../components/ui/Card";
// import ProgressBar from "../../../components/ui/ProgressBar";
import Button from "../../../components/ui/Button";
import SummaryItem from "../../../components/ui/SummaryItem";

const DeploySummary = ({ deployData, pending }) => {
  const summaryFields = [
    {
      label: "Название организации",
      value: deployData.org_name,
    },
    {
      label: "Отображаемое имя",
      value: deployData.display_name,
    },
    {
      label: "PVDC",
      value: deployData.pvdc_name,
    },
    {
      label: "Storage Policy",
      value: deployData.storage_policy_name,
    },
    {
      label: "CPU",
      value: `${deployData.cpu_cores} cores`,
    },
    {
      label: "Memory",
      value: `${deployData.memory_gb} GB`,
    },
    {
      label: "Storage",
      value: `${deployData.storage_limit_gb} GB`,
    },
    {
      label: "Gateway",
      value: deployData.gateway_name,
    },
    {
      label: "Gateway IP",
      value: deployData.gateway_ip,
    },
  ];

  // const handleClick = (e) => {
  //   if (!isValid) return;

  //   handleSubmit(e);
  // };

  return (
    <Card className="summary-card">
      <h2>Deployment Summary</h2>
      <div className="summary-scroll">
        {summaryFields.map((item) => (
          <SummaryItem
            key={item.label}
            label={item.label}
            description={item.value || "-"}
          />
        ))}
        {/* <ProgressBar value={65} /> */}
      </div>
      <Button className="summary-btn" type="submit" disabled={pending}>
        {pending ? "Отправка…" : "Deploy"}
      </Button>
    </Card>
  );
};

export default DeploySummary;
