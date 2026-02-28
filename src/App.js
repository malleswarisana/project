import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import RoleSelection from "./pages/RoleSelection";

// Main dashboards
import Survivor from "./pages/Survivor";
import Counsellor from "./pages/Counsellor";
import LegalAdvisor from "./pages/LegalAdvisor";
import Admin from "./pages/Admin";

// Inner pages
import FileCase from "./pages/survivor/FileCase";
import MyCases from "./pages/survivor/MyCases";
import HelpRequests from "./pages/counsellor/HelpRequests";
import LegalCases from "./pages/legal/LegalCases";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/roles" element={<RoleSelection />} />

        {/* Dashboards */}
        <Route path="/survivor" element={<Survivor />} />
        <Route path="/counsellor" element={<Counsellor />} />
        <Route path="/legal" element={<LegalAdvisor />} />
        <Route path="/admin" element={<Admin />} />

        {/* Inner pages */}
        <Route path="/file-case" element={<FileCase />} />
        <Route path="/my-cases" element={<MyCases />} />
        <Route path="/help-requests" element={<HelpRequests />} />
        <Route path="/legal-cases" element={<LegalCases />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;