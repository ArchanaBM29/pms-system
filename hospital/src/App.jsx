import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";

function PrivateRoute({ children, roles }) {
  const token = localStorage.getItem("token");
  const userRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  if (!token) return <Navigate to="/login" />;
  if (roles && !roles.some(r => userRoles.includes(r))) return <div>Access Denied</div>;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/superadmin" element={<PrivateRoute roles={["ROLE_SUPER_ADMIN"]}><SuperAdminDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute roles={["ROLE_ADMIN","ROLE_SUPER_ADMIN"]}><AdminDashboard /></PrivateRoute>} />
        <Route path="/doctor" element={<PrivateRoute roles={["ROLE_DOCTOR"]}><DoctorDashboard /></PrivateRoute>} />
        <Route path="/patient" element={<PrivateRoute roles={["ROLE_PATIENT"]}><PatientDashboard /></PrivateRoute>} />
        <Route path="/receptionist" element={<PrivateRoute roles={["ROLE_RECEPTIONIST"]}><ReceptionistDashboard /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";

function PrivateRoute({ children, roles }) {
  const token = localStorage.getItem("token");
  const userRoles = JSON.parse(localStorage.getItem("roles") || "[]");
  if (!token) return <Navigate to="/login" />;
  if (roles && !roles.some(r => userRoles.includes(r))) return <div>Access Denied</div>;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/superadmin" element={<PrivateRoute roles={["ROLE_SUPER_ADMIN"]}><SuperAdminDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute roles={["ROLE_ADMIN","ROLE_SUPER_ADMIN"]}><AdminDashboard /></PrivateRoute>} />
        <Route path="/doctor" element={<PrivateRoute roles={["ROLE_DOCTOR"]}><DoctorDashboard /></PrivateRoute>} />
        <Route path="/patient" element={<PrivateRoute roles={["ROLE_PATIENT"]}><PatientDashboard /></PrivateRoute>} />
        <Route path="/receptionist" element={<PrivateRoute roles={["ROLE_RECEPTIONIST"]}><ReceptionistDashboard /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
