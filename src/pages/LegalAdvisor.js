import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function LegalAdvisor() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2>⚖ Legal Advisor Dashboard</h2>
      <p className="subtitle">
        Handle legal actions, protection orders, and survivor rights
      </p>

      <div className="stats">
        <div className="stat-card">
          <h3>8</h3>
          <p>Active Legal Cases</p>
        </div>
        <div className="stat-card">
          <h3>5</h3>
          <p>Orders Filed</p>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>📂 Assigned Cases</h3>
          <p>
            Review survivor cases and update legal proceedings.
          </p>
          <button onClick={() => navigate("/legal-cases")}>
            View Legal Cases
          </button>
        </div>

        <div className="card">
          <h3>📚 Legal Rights</h3>
          <p>
            Update domestic violence laws and survivor legal resources.
          </p>
          <button>Update Resources</button>
        </div>
      </div>
    </div>
  );
}

export default LegalAdvisor;