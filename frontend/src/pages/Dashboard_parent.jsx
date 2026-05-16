import React, { useEffect, useState } from "react";
import "../styles/Dashboard_parent.css";
import { FaSyringe, FaCalendarAlt, FaAppleAlt } from "react-icons/fa";
import { MdChat } from "react-icons/md";
import { IoMdTrendingUp } from "react-icons/io";
import { Link } from "react-router-dom";
import API from "../services/api";

const Dashboard = () => {
  const [baby, setBaby] = useState(null);

useEffect(() => {
  const parentId = localStorage.getItem("parentId");

  if (!parentId) return;

  const fetchData = async () => {
    try {
      const res = await API.get(`/parent/dashboard/${parentId}`);
      setBaby(res.data.baby);
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();
}, []);

  // 🧮 Calculate Baby Age
  const calculateAge = (dob) => {
    if (!dob) return "";

    const birth = new Date(dob);
    const today = new Date();

    let months =
      (today.getFullYear() - birth.getFullYear()) * 12 +
      (today.getMonth() - birth.getMonth());

    let days = today.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      days += 30;
    }

    return `${months} months, ${days} days old`;
  };

  if (!baby) return <h2 className="loading">Loading Dashboard...</h2>;

  return (
    <div className="dashboard-container">

      {/* 🔷 Welcome Banner */}
      <div className="welcome-banner">
        <h2>Welcome Back!</h2>
        <p>Here's an overview of your baby's health journey</p>
      </div>

      {/* 👶 Baby Profile */}
      <div className="baby-profile-card">
        <h3>Baby Profile</h3>

        <div className="baby-profile-content">
          <div className="baby-details">
            <h2>Baby {baby.name}</h2>
            <p className="baby-age">{calculateAge(baby.dob)}</p>

            <div className="stats-row">
              <div className="stat-box blue-bg">
                <p>Gender</p>
                <h4>{baby.gender}</h4>
              </div>

              <div className="stat-box purple-bg">
                <p>Weight</p>
                <h4>{baby.weight || baby.birthWeight || "--"} kg</h4>
              </div>

              <div className="stat-box pink-bg">
                <p>Height</p>
                <h4>{baby.height || "--"} cm</h4>
              </div>

              <div className="stat-box green-bg">
                <p>Blood</p>
                <h4>{baby.bloodGroup || "--"}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      

      {/* 🔷 Feature Grid */}
      <div className="feature-grid">

        <Link to="/appointments" className="feature-card blue-shadow">
          <FaCalendarAlt className="feature-icon blue" />
          <h3>Book Appointment</h3>
          <p>Schedule a checkup or consultation</p>
        </Link>

        <Link to="/chat" className="feature-card purple-shadow">
          <MdChat className="feature-icon purple" />
          <h3>Chat with Doctor</h3>
          <p>Get instant medical advice</p>
        </Link>

        <Link to="/vaccinations" className="feature-card pink-shadow">
          <FaSyringe className="feature-icon pink" />
          <h3>View Vaccinations</h3>
          <p>Check vaccine schedule & history</p>
        </Link>

        <Link to="/growth" className="feature-card green-shadow">
          <IoMdTrendingUp className="feature-icon green" />
          <h3>Growth Tracking</h3>
          <p>Monitor weight & height progress</p>
        </Link>

        <Link to="/nutrition" className="feature-card yellow-shadow">
          <FaAppleAlt className="feature-icon yellow" />
          <h3>Nutrition Plan</h3>
          <p>Age-appropriate feeding guide</p>
        </Link>

        <Link to="/baby-profile" className="feature-card yellow-shadow">
          <FaAppleAlt className="feature-icon yellow" />
          <h3>Baby Profile</h3>
          <p>View complete health details</p>
        </Link>

      </div>

      {/* 🔔 Notifications */}
      <div className="notifications-section">
        <div className="notif-header">
          <h3>Recent Notifications</h3>

          <Link to="/notifications" className="view-all">
            View All
          </Link>
        </div>

        <div className="notif-card orange-border">
          <h4>Vaccination Reminder</h4>
          <p>DPT 2nd Dose scheduled soon</p>
          <span className="time-ago">2 hours ago</span>
        </div>

        <div className="notif-card green-border">
          <h4>Appointment Confirmed</h4>
          <p>Routine checkup booked successfully</p>
          <span className="time-ago">5 hours ago</span>
        </div>
      </div>

      {/* 🧾 Footer */}
     

    </div>
  );
};

export default Dashboard;
