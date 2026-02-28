import "./dashboard.css";

function Admin() {
  return (
    <div className="dashboard">
      <h2>🛠 System Administration Panel</h2>
      <p className="subtitle">
        Control users, roles, platform data, and security settings
      </p>

      <div className="stats">
        <div className="stat-card">
          <h3>120</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>4</h3>
          <p>User Roles</p>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>👥 User Management</h3>
          <p>
            Create, update, or deactivate users and assign roles.
          </p>
          <button>Manage Users</button>
        </div>

        <div className="card">
          <h3>📊 System Reports</h3>
          <p>
            Monitor platform activity and case statistics.
          </p>
          <button>View Reports</button>
        </div>
      </div>
    </div>
  );
}

export default Admin;