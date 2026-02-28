import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/roles");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2>DV Support Portal</h2>
        <p className="subtitle">
          Gender-Responsive Domestic Violence Support
        </p>

        <form onSubmit={handleSubmit}>

          <label>I am a</label>
          <select required>
            <option value="">Select role</option>
            <option>Victim / Survivor</option>
            <option>Counsellor</option>
            <option>Legal Advisor</option>
            <option>Admin</option>
          </select>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Sign In</button>

        </form>

        <p className="signup-text">
          Don’t have an account? <span>Sign Up</span>
        </p>

      </div>
    </div>
  );
}

export default Login;