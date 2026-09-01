import Button from "../../../components/ui/Button";

const tabs = [
  {
    id: "basic",
    title: "Базовое"
  },
  {
    id: "resources",
    title: "Ресурсы"
  },
  {
    id: "network",
    title: "Сеть"
  },
  {
    id: "options",
    title: "Настройки"
  }
];

const DeployTabs = ({
  activeTab,
  setActiveTab
}) => {

  return (

    <div className="deploy-tabs">

      {tabs.map(tab => (

        <Button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`deploy-tab ${
            activeTab === tab.id ? "active" : ""
          }`}
        >
          {tab.title}
        </Button>

      ))}

    </div>

  );
};

export default DeployTabs;