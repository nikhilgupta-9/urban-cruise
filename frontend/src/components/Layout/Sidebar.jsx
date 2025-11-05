import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>
          Urban Cruise
        </h3>
      </div>
      <nav className="sidebar-menu">
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink to="/dashboard" className="nav-link">
              <i className="fas fa-home"></i>
              Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/leads" className="nav-link">
              <i className="fas fa-users"></i>
              Lead Management
            </NavLink>
          </li>
          
          <li className="nav-item">
            <NavLink to="/reports" className="nav-link">
              <i className="fas fa-file-alt"></i>
              Reports
            </NavLink>
          </li>
          <li className="nav-item">
            <a href="#analytics" className="nav-link">
              <i className="fas fa-chart-bar"></i>
              Analytics
            </a>
          </li>
          <li className="nav-item">
            <a href="#settings" className="nav-link">
              <i className="fas fa-cog"></i>
              Settings
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;