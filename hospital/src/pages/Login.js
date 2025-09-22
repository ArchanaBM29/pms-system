import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Call backend login API
      const res = await api.post("/auth/login", { username, password });

      if (res.data.token) {
        // Save token & roles in localStorage
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("roles", JSON.stringify(Array.from(res.data.roles || [])));

        // Redirect based on role
        const roles = Array.from(res.data.roles || []);
        if (roles.includes("ROLE_SUPER_ADMIN")) navigate("/superadmin");
        else if (roles.includes("ROLE_ADMIN")) navigate("/admin");
        else if (roles.includes("ROLE_DOCTOR")) navigate("/doctor");
        else if (roles.includes("ROLE_PATIENT")) navigate("/patient");
        else if (roles.includes("ROLE_RECEPTIONIST")) navigate("/receptionist");
        else navigate("/");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>Login</button>
      </form>
    </div>
  );
}
