const TasksTable = () => {
  return (
    <div className="tasks-table">
      <table>
        <thead>
          <tr>
            <th>Task ID</th>
            <th>Type</th>
            <th>Status</th>
            <th>Started</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>#123</td>
            <td>Deploy</td>
            <td className="warning">● Running</td>
            <td>12:30</td>
            <td>Done</td>
          </tr>
          <tr>
            <td>#124</td>
            <td>Storage</td>
            <td className="success">● Success</td>
            <td>12:10</td>
            <td>2m</td>
          </tr>
          <tr>
            <td>#125</td>
            <td>Deploy</td>
            <td className="error">● Failed</td>
            <td>11:50</td>
            <td>1m</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TasksTable;