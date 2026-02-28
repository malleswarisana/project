import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Survivor() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2>🛡 Survivor Safety & Support Portal</h2>
      <p className="subtitle">
        This secure platform helps survivors of domestic violence access
        protection, counselling, and legal support confidentially.
      </p>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">
          <h3>24/7</h3>
          <p>Support Access</p>
        </div>
        <div className="stat-card">
          <h3>100%</h3>
          <p>Confidential</p>
        </div>
        <div className="stat-card">
          <h3>Multi-Role</h3>
          <p>Professional Help</p>
        </div>
      </div>

      {/* Actions */}
      <div className="card-grid">
        <div className="card">
          <h3>📄 File a Case</h3>
          <p>
            Report domestic abuse securely. Your case will be reviewed by
            counsellors and legal experts.
          </p>
          <button onClick={() => navigate("/file-case")}>
            Start Case Filing
          </button>
        </div>

        <div className="card">
          <h3>📊 Track Case Status</h3>
          <p>
            Monitor updates, assigned professionals, and legal progress of your
            submitted cases.
          </p>
          <button onClick={() => navigate("/my-cases")}>
            View My Cases
          </button>
        </div>

        <div className="card">
          <h3>🚨 Safety Planning</h3>
          <p>
            Learn emergency safety strategies, exit planning, and resources to
            protect yourself.
          </p>
          <button>
            View Safety Tools
          </button>
        </div>
      </div>
    </div>
  );
}

export default Survivor;