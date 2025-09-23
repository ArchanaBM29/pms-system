import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1>Welcome to Patient Management System</h1>
      <p><strong>Your Roles:</strong> {roles.join(", ") || "No roles"}</p>

      <h3>Choose your dashboard:</h3>
      <ul>
        {roles.includes("ROLE_SUPER_ADMIN") && (
          <li><button onClick={() => navigate("/superadmin")}>Super Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_ADMIN") && (
          <li><button onClick={() => navigate("/admin")}>Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_DOCTOR") && (
          <li><button onClick={() => navigate("/doctor")}>Doctor Dashboard</button></li>
        )}
        {roles.includes("ROLE_PATIENT") && (
          <li><button onClick={() => navigate("/patient")}>Patient Dashboard</button></li>
        )}
        {roles.includes("ROLE_RECEPTIONIST") && (
          <li><button onClick={() => navigate("/receptionist")}>Receptionist Dashboard</button></li>
        )}
      </ul>

      <button onClick={handleLogout} style={{ marginTop: "20px", color: "red" }}>
        Logout
      </button>
    </div>
  );
}
import React from "react";
import { useNavigate } from "react-router-dom";

import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1>Welcome to Patient Management System</h1>
      <p><strong>Your Roles:</strong> {roles.join(", ") || "No roles"}</p>

      <h3>Choose your dashboard:</h3>
      <ul>
        {roles.includes("ROLE_SUPER_ADMIN") && (
          <li><button onClick={() => navigate("/superadmin")}>Super Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_ADMIN") && (
          <li><button onClick={() => navigate("/admin")}>Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_DOCTOR") && (
          <li><button onClick={() => navigate("/doctor")}>Doctor Dashboard</button></li>
        )}
        {roles.includes("ROLE_PATIENT") && (
          <li><button onClick={() => navigate("/patient")}>Patient Dashboard</button></li>
        )}
        {roles.includes("ROLE_RECEPTIONIST") && (
          <li><button onClick={() => navigate("/receptionist")}>Receptionist Dashboard</button></li>
        )}
      </ul>

      <button onClick={handleLogout} style={{ marginTop: "20px", color: "red" }}>
        Logout
      </button>
    </div>
  );
}
export default function Dashboard() {
  const navigate = useNavigate();
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h1>Welcome to Patient Management System</h1>
      <p><strong>Your Roles:</strong> {roles.join(", ") || "No roles"}</p>

      <h3>Choose your dashboard:</h3>
      <ul>
        {roles.includes("ROLE_SUPER_ADMIN") && (
          <li><button onClick={() => navigate("/superadmin")}>Super Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_ADMIN") && (
          <li><button onClick={() => navigate("/admin")}>Admin Dashboard</button></li>
        )}
        {roles.includes("ROLE_DOCTOR") && (
          <li><button onClick={() => navigate("/doctor")}>Doctor Dashboard</button></li>
        )}
        {roles.includes("ROLE_PATIENT") && (
          <li><button onClick={() => navigate("/patient")}>Patient Dashboard</button></li>
        )}
        {roles.includes("ROLE_RECEPTIONIST") && (
          <li><button onClick={() => navigate("/receptionist")}>Receptionist Dashboard</button></li>
        )}
      </ul>

      <button onClick={handleLogout} style={{ marginTop: "20px", color: "red" }}>
        Logout
      </button>
    </div>
  );
}
