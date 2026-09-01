import Filters from "./components/Filters";
import TasksTable from "./components/TasksTable";
import PageHeader from "@/components/layout/PageHeader";

const Tasks = () => {
  return (
    <div className="tasks">
      <PageHeader title="All Deploy`s" description="Monitor infrastructure operations" />
      <h3>Filters</h3>
      <Filters />
      <div className="tasks-list">
        <h3>Active Tasks</h3>
        <TasksTable />
      </div>
    </div>
  );
};

export default Tasks;
