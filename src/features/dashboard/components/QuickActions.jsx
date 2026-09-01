import Button from '@/components/ui/Button'

const QuickActions = () => {
  return (
    <div className="dashboard-card card">
      <div className="card-header">
        <h2>Quick Actions</h2>
      </div>
      <div className="quick-actions">
        {/* <button className="button">
          Deploy Infrastructure
        </button> */}
        {/* <button className="button-secondary">
          Update Storage
        </button> */}
        <Button>Deploy Infrastructure</Button>
        <Button className="button-secondary">Update Storage</Button>
      </div>
    </div>
  );
};

export default QuickActions;