import PageHeader from "@/components/layout/PageHeader";
import KPISection from "../features/dashboard/components/KPISection";
// import QuickActions from "./components/QuickActions";
import RecentTasks from "../features/dashboard/components/RecentTasks";
// import SystemStatus from "./components/SystemStatus";
// import Button from "@/components/ui/Button";

const Dashboard = () => {
  return (
    <>
      <div className="dashboard">
        <PageHeader title="Dashboard" description="Данила Кутузкин" />
        {/* <Button>Refresh</Button> */}
        <KPISection />
        <div className="dashboard-grid">
          <RecentTasks />
          <div className="dashboard-side">
            {/* <QuickActions /> */}
            {/* <SystemStatus /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
