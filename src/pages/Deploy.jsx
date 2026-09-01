import useDeploy from "../hooks/useDeploy";

import DeploySummary from "../features/deploy/components/DeploySummary";
import BasicTab from "../features/deploy/components/BasicTab";
import ResourcesTab from "../features/deploy/components/ResourcesTab";
import NetworkTab from "../features/deploy/components/NetworkTab";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/layout/PageHeader";
import JsonPreview from "../features/deploy/components/JsonPreview";

const Deploy = () => {
  const {
    deployData,
    setDeployData,
    activeTab,
    setActiveTab,
    handleChange,
    handleDeployMode,
    isTest,
    show,
    setShow,
    errors,
    // isValid,
    handleSubmit,
    handleBlur,
  } = useDeploy();

  const tabs = [
    {
      id: "basic",
      label: "Основные",
      component: (
        <BasicTab
          data={deployData}
          onChange={handleChange}
          isTest={isTest}
          handleDeployMode={handleDeployMode}
          onBlur={handleBlur}
          errors={errors}
        />
      ),
    },
    {
      id: "resources",
      label: "Ресурсы",
      component: (
        <ResourcesTab
          data={deployData}
          setData={setDeployData}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors}
        />
      ),
    },
    {
      id: "network",
      label: "Сеть",
      component: (
        <NetworkTab
          data={deployData}
          setData={setDeployData}
          onChange={handleChange}
          onBlur={handleBlur}
          errors={errors}
        />
      ),
    },
  ];

  return (
    <section className="deploy">
      <PageHeader title="Deploy IaaS" description="Полина Самураева" />
      <form onSubmit={handleSubmit}>
        <div className="deploy-tabs">
          {tabs.map((tab) => (
            <Button
              type="button"
              key={tab.id}
              className={`deploy-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>
        <div className="deploy-body">
          <div className="deploy-content">
            {tabs.find((tab) => tab.id === activeTab).component}
          </div>
          <DeploySummary
            deployData={deployData}
            // isValid={isValid}
            handleSubmit={handleSubmit}
          />
        </div>
        <div className="deploy-show">
          <Button
            type="button"
            className="button-secondary show"
            onClick={() => setShow(!show)}
          >
            {show ? "Скрыть" : "Показать JSON"}
          </Button>

          <div className={`json-wrap ${show ? "open" : ""}`}>
            <JsonPreview deployData={deployData} />
          </div>
        </div>
      </form>
    </section>
  );
};

export default Deploy;
