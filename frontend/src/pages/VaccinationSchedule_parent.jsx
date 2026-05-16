import React from "react";
import "../styles/VaccinationSchedule_parent.css";
import { useNavigate } from "react-router-dom";

import {
  FaSyringe,
  FaCheckCircle,
  FaClock,
  FaCalendarAlt,
  FaExclamationCircle,
} from "react-icons/fa";

const VaccinationSchedule = () => {
  const navigate = useNavigate();

  // ✅ Vaccine Data
  const vaccines = [
    {
      name: "BCG",
      description: "Bacillus Calmette-Guérin",
      schedule: "Administered at birth",
      dueDate: "2025-06-18",
      status: "completed",
    },
    {
      name: "OPV 0",
      description: "Oral Polio Vaccine",
      schedule: "At birth",
      dueDate: "2025-06-18",
      status: "completed",
    },
    {
      name: "DPT 1st Dose",
      description: "Diphtheria, Pertussis, Tetanus",
      schedule: "At 6 weeks",
      dueDate: "2025-08-18",
      status: "completed",
    },
    {
      name: "Rotavirus 3rd Dose",
      description: "Rotavirus vaccine",
      schedule: "At 14 weeks",
      dueDate: "2025-12-18",
      status: "due-soon",
    },
    {
      name: "Hepatitis B 2nd Dose",
      description: "Hepatitis B vaccine",
      schedule: "At 10 weeks",
      dueDate: "2025-11-15",
      status: "due-soon",
    },
    {
      name: "Pentavalent 2nd Dose",
      description: "DPT + Hep B + Hib",
      schedule: "At 10 weeks",
      dueDate: "2025-11-20",
      status: "due-soon",
    },
    {
      name: "IPV 1st Dose",
      description: "Inactivated Polio Vaccine",
      schedule: "At 14 weeks",
      dueDate: "2025-12-10",
      status: "due-soon",
    },
    {
      name: "Measles 1st Dose",
      description: "Measles vaccine",
      schedule: "At 9 months",
      dueDate: "2026-03-18",
      status: "upcoming",
    },
    {
      name: "MMR",
      description: "Measles, Mumps, Rubella",
      schedule: "At 12 months",
      dueDate: "2026-06-18",
      status: "upcoming",
    },
  ];

  // ✅ Calculations
  const totalVaccines = 17;
  const completedVaccines = vaccines.filter(v => v.status === "completed").length;
  const dueSoon = vaccines.filter(v => v.status === "due-soon").length;
  const upcoming = vaccines.filter(v => v.status === "upcoming").length;

  const percentage = Math.round((completedVaccines / totalVaccines) * 100);

  return (
    <div className="vaccination-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Vaccination Schedule</h1>
          <p>Track all vaccinations for Baby Aarav</p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="progress-card">
        <div className="progress-header">
          <h3>Vaccination Progress</h3>
          <FaSyringe className="syringe-icon" />
        </div>

        <p>{completedVaccines} of {totalVaccines} vaccines completed</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <span className="progress-text">{percentage}% Complete</span>
      </div>

      {/* Status Summary */}
      <div className="summary-grid">
        <div className="summary-card completed">
          <FaCheckCircle />
          <h4>Completed</h4>
          <p>{completedVaccines} vaccines</p>
        </div>

        <div className="summary-card due-soon">
          <FaClock />
          <h4>Due Soon</h4>
          <p>{dueSoon} vaccines</p>
        </div>

        <div className="summary-card upcoming">
          <FaSyringe />
          <h4>Upcoming</h4>
          <p>{upcoming} vaccines</p>
        </div>

        <div className="summary-card next-due">
          <FaCalendarAlt />
          <h4>Next Due</h4>
          <p>Dec 18, 2025</p>
        </div>
      </div>

      {/* Vaccination List */}
      <div className="schedule-section">
        <h3>Complete Vaccination Schedule</h3>

        {vaccines.map((vaccine, index) => (
          <div key={index} className={`vaccine-card ${vaccine.status}`}>
            <div>
              <h4>{vaccine.name}</h4>
              <p>{vaccine.description}</p>
              <small>{vaccine.schedule}</small>
            </div>

            <div className="status">
              <span>Due: {vaccine.dueDate}</span>

              {vaccine.status === "completed" && (
                <>
                  <FaCheckCircle /> Completed
                </>
              )}

              {vaccine.status === "due-soon" && (
                <>
                  <FaClock /> Due Soon
                </>
              )}

              {vaccine.status === "upcoming" && (
                <>
                  <FaCalendarAlt /> Upcoming
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Important Reminders */}
      <div className="reminder-box">
        <h3>
          <FaExclamationCircle /> Important Reminders
        </h3>
        <ul>
          <li>Bring the vaccination card to every appointment</li>
          <li>Inform healthcare provider about allergies</li>
          <li>Mild fever or soreness is normal</li>
          <li>Keep baby hydrated after vaccination</li>
          <li>Contact PHC for severe reactions</li>
        </ul>
      </div>

    </div>
  );
};

export default VaccinationSchedule;