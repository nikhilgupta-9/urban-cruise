const Header = ({ onToggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>Lead Management System</h1>
        </div>
        <div className="header-actions">
          <div className="d-flex align-items-center gap-3">
            <div className="text-end">
              <div className="small text-muted">Welcome back,</div>
              <div className="fw-bold">Admin User</div>
            </div>
            <div className="dropdown">
              <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                <i className="fas fa-user-circle me-2"></i>
                Admin
              </button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item"><i className="fas fa-user me-2"></i>Profile</button></li>
                <li><button className="dropdown-item"><i className="fas fa-cog me-2"></i>Settings</button></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item"><i className="fas fa-sign-out-alt me-2"></i>Logout</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;