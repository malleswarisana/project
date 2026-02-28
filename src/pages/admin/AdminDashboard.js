import { useState } from "react";
import "./admin.css";

function AdminDashboard() {

  const [showReports, setShowReports] = useState(false);

  // Case data (analysis source)
  const caseRecords = [
    { id: "DV001", status: "Open" },
    { id: "DV002", status: "In Progress" },
    { id: "DV003", status: "Resolved" },
    { id: "DV004", status: "Open" }
  ];

  // Analysis
  const totalCases = caseRecords.length;
  const openCases = caseRecords.filter(c => c.status === "Open").length;
  const resolvedCases = caseRecords.filter(c => c.status === "Resolved").length;

  return (
    <div className="admin-page">

      {/* Header */}
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Secure system administration panel</p>
      </div>

      {/* Navigation */}
      <div className="admin-nav">
        <button onClick={() => setShowReports(false)}>Overview</button>
        <button onClick={() => setShowReports(true)}>System Reports</button>
      </div>

      {/* Overview */}
      {!showReports && (
        <div className="overview-box">
          <h2>Welcome Admin</h2>
          <p>Use the navigation to monitor reports and manage the system.</p>
        </div>
      )}

      {/* SYSTEM REPORTS */}
      {showReports && (
        <div className="reports-section">

          <h2>System Reports</h2>

          <div className="report-card">
            <h3>Total Cases</h3>
            <p>{totalCases}</p>
          </div>

          <div className="report-card">
            <h3>Open Cases</h3>
            <p>{openCases}</p>
          </div>

          <div className="report-card">
            <h3>Resolved Cases</h3>
            <p>{resolvedCases}</p>
          </div>

        </div>
      )}

    </div>
  );
}

export default AdminDashboard;