import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Counsellor() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2>🧠 Counsellor Care Dashboard</h2>
      <p className="subtitle">
        Support survivors emotionally and monitor their recovery progress
      </p>

      <div className="stats">
        <div className="stat-card">
          <h3>12</h3>
          <p>Active Requests</p>
        </div>
        <div className="stat-card">
          <h3>30+</h3>
          <p>Sessions Completed</p>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>📥 Help Requests</h3>
          <p>
            View and respond to survivor counselling requests confidentially.
          </p>
          <button onClick={() => navigate("/help-requests")}>
            View Requests
          </button>
        </div>

        <div className="card">
          <h3>📝 Session Records</h3>
          <p>
            Document counselling sessions and track survivor wellbeing.
          </p>
          <button>Manage Sessions</button>
        </div>
      </div>
    </div>
  );
}

export default Counsellor;