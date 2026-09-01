const Filters = () => {
  return (
    <div className="tasks-filters">
      <div className="form-field">
        <label htmlFor="">Status</label>
        <select name="providerVdc">
          <option value="pvdc1">All</option>
          <option value="pvdc2">Processing</option>
          <option value="pvdc3">Success</option>
          <option value="pvdc3">Error</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="">Type</label>
        <select name="providerVdc">
          <option value="pvdc1">Deploy</option>
          <option value="pvdc2">Storage Update</option>
          <option value="pvdc3">Organization</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="">Search</label>
        <input type="text" placeholder="search" />
      </div>
    </div>
  );
};

export default Filters;