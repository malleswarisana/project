import { useNavigate } from "react-router-dom";
import { useState } from "react";
import languages from "../languages";
import "./dashboard.css";

function RoleSelection() {
  const navigate = useNavigate();
  const [lang, setLang] = useState("en");
  const t = languages[lang];

  return (
    <div className="dashboard">
      {/* Language Selector */}
      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px" }}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="te">తెలుగు</option>
        </select>
      </div>

      <h2>🌐 {t.selectRole}</h2>

      <div className="card-grid">
        <div className="card">
          <h3>🛡 {t.survivor}</h3>
          <p>{t.survivorDesc}</p>
          <button onClick={() => navigate("/survivor")}>
            {t.enter}
          </button>
        </div>

        <div className="card">
          <h3>🧠 {t.counsellor}</h3>
          <p>{t.counsellorDesc}</p>
          <button onClick={() => navigate("/counsellor")}>
            {t.enter}
          </button>
        </div>

        <div className="card">
          <h3>⚖ {t.legal}</h3>
          <p>{t.legalDesc}</p>
          <button onClick={() => navigate("/legal")}>
            {t.enter}
          </button>
        </div>

        <div className="card">
          <h3>🛠 {t.admin}</h3>
          <p>{t.adminDesc}</p>
          <button onClick={() => navigate("/admin")}>
            {t.enter}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;