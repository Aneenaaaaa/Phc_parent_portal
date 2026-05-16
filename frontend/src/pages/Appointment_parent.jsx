import React, { useEffect, useState } from "react";
import "../styles/Appointment_parent.css";
import {
  FaCalendarCheck,
  FaClock,
  FaSyringe,
  FaStethoscope,
  FaChartBar,
  FaThumbtack
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Appointments_parent = () => {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);

  // FETCH FROM DB
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // SPLIT UPCOMING & PAST
  const today = new Date();

  const upcoming = appointments.filter(
    a => new Date(a.date) >= today
  );

  const past = appointments.filter(
    a => new Date(a.date) < today
  );

  // COUNTS
  const approved = appointments.filter(a=>a.status==="Approved").length;
  const pending = appointments.filter(a=>a.status==="Pending").length;
  const completed = appointments.filter(a=>a.status==="Completed").length;

  const nextVisit =
    upcoming.length > 0
      ? upcoming.sort((a,b)=> new Date(a.date) - new Date(b.date))[0].date
      : "No upcoming visits";

  // ICON SELECTOR
  const getIcon = (type) => {
    if(type.includes("Vaccination")) return <FaSyringe className="icon"/>;
    if(type.includes("Growth")) return <FaChartBar className="icon"/>;
    return <FaStethoscope className="icon"/>;
  };

  return (
    <div className="appointments-page">

      {/* Header */}
      <div className="appointments-header">
        <div>
          <h1>Appointments</h1>
          <p>Manage all your healthcare appointments</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate("/book-appointment")}
        >
          + Book New Appointment
        </button>
      </div>

      {/* Summary */}
      <div className="summary-cards">

        <div className="card approved">
          <FaCalendarCheck />
          <h3>Approved</h3>
          <p>{approved} appointments</p>
        </div>

        <div className="card pending">
          <FaClock />
          <h3>Pending</h3>
          <p>{pending} appointments</p>
        </div>

        <div className="card completed">
          <FaCalendarCheck />
          <h3>Completed</h3>
          <p>{completed} appointments</p>
        </div>

        <div className="card next">
          <FaCalendarCheck />
          <h3>Next Visit</h3>
          <p>{nextVisit}</p>
        </div>
      </div>

      {/* UPCOMING */}
      <div className="section">
        <h2>Upcoming Appointments</h2>

        {upcoming.map(appt => (
          <div className="appointment-card" key={appt._id}>
            <div className="left">
              {getIcon(appt.appointmentType)}
              <div>
                <h4>{appt.appointmentType}</h4>
                <p>{appt.provider}</p>
                <p>📅 {appt.date} ⏰ {appt.time}</p>
                <p>Reason: {appt.reason}</p>
              </div>
            </div>

            <div className="right">
              <span className={`status ${appt.status.toLowerCase()}`}>
                {appt.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* PAST */}
      <div className="section">
        <h2>Past Appointments</h2>

        <table className="appointments-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {past.map(appt=>(
              <tr key={appt._id}>
                <td>{appt.appointmentType}</td>
                <td>{appt.provider}</td>
                <td>{appt.date}</td>
                <td>{appt.time}</td>
                <td>{appt.reason}</td>
                <td>
                  <span className={`status ${appt.status.toLowerCase()}`}>
                    {appt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Guidelines */}
      <div className="guidelines">
        <h3><FaThumbtack /> Appointment Guidelines</h3>
        <ul>
          <li>Arrive 10 minutes before your scheduled time</li>
          <li>Bring your baby's health card and vaccination record</li>
          <li>Carry previous prescriptions or test reports</li>
          <li>Inform staff at least 24 hours before rescheduling</li>
          <li>For urgent matters, contact PHC emergency number</li>
        </ul>
      </div>

    </div>
  );
};

export default Appointments_parent;
