import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminDashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/api/patients")
      .then(res => setPatients(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <ul>
        {patients.map(p => (
          <li key={p.id}>{p.name} ({p.age})</li>
        ))}
      </ul>
    </div>
  );
}
