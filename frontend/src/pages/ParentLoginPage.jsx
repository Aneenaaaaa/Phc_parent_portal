import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ParentLoginPage.css";

const ParentLoginPage = () => {
  const navigate = useNavigate();

  const [parentId, setParentId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleParentLogin = async () => {
    setError("");

    // validations
    if (!parentId || !password) {
      setError("All fields must be filled");
      return;
    }

    try {
      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/parent/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ parentId: parentId.trim(), password })

        }
      );

      const data = await res.json();

      if (!data.success) {
  setError(data.message);
} else {
  localStorage.setItem("parentId", data.parentId);

  if (!data.consentAccepted) {
    navigate("/parent-consent");
  } 
  else if (!data.profileCompleted) {
    navigate("/parent-profile");
  } 
  else {
    navigate("/dashboard"); // or chat/home
  }
}

    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title-main">Primary Health Centre</h2>
        <h3 className="title-sub">Parent Health Portal</h3>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="input-group">
          <label>Parent ID</label>
          <input
            type="text"
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={handleParentLogin}>
          Login
        </button>


         <div className="forgot">
          <a href="#">Forgot Password?</a>
        </div>

        {/* Login button
        <button className="login-btn" onClick={handleParentLogin}>
          Login
        </button> */}

        <p className="info-text">
          New user? <span>Contact your Primary Health Centre</span>
        </p>

        {/* Navigate to staff login */}
        <p className="staff-login">
          Healthcare Staff?{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => navigate("/staff-login")}
          >
            Login here →
          </span>
        </p>

      </div>
    </div>
  );
};

export default ParentLoginPage;