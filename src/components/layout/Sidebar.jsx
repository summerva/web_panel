import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-inner">
        <div className="sidebar-header">
          <h1>VMware</h1>
        </div>
        <div className="sidebar-nav">
          <ul className="sidebar-nav-item">
            <li>
              <NavLink to="/dashboard">Dashboard</NavLink>
            </li>
            <li>
              <NavLink to="/deploy">Deploy IaaS</NavLink>
            </li>
            <li>
              <NavLink to="/storage">Storage Update</NavLink>
            </li>
          </ul>
        </div>
        <div className="sidebar-footer">
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
