const StorageHistory = () => {
  return (
    <div className="tasks-list">
      <div className="card-header">
        <h2>Recent Updates</h2>
      </div>
      <div className="tasks-table">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Organization</th>
              <th>Old</th>
              <th>New</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Today</td>
              <td>Production</td>
              <td>2.3 TB</td>
              <td>3 TB</td>
              <td className="success">● Success</td>
            </tr>
            <tr>
              <td>Yesterday</td>
              <td>Development</td>
              <td>1.5 TB</td>
              <td>2 TB</td>
              <td className="success">● Success</td>
            </tr>
            <tr>
              <td>Monday</td>
              <td>Testing</td>
              <td>900 GB</td>
              <td>1.2 TB</td>
              <td className="warning">● Running</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StorageHistory;