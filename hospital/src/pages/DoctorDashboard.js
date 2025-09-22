import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/api/appointments")
      .then(res => setAppointments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Doctor Dashboard</h2>
      <ul>
        {appointments.map(a => (
          <li key={a.id}>Appointment #{a.id} with Patient {a.patientId}</li>
        ))}
      </ul>
    </div>
  );
}
