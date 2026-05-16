import React, { useState, useEffect } from "react";
import "../styles/Navbar_parent.css";
import { FaHome, FaBaby, FaBell, FaComments, FaCog, FaSyringe, FaCalendarAlt } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar_parent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);         // existing — notifications bell
  const [chatUnreadCount, setChatUnreadCount] = useState(0); // NEW — chat messages badge
  const parentId = localStorage.getItem("parentId") || "P1001";

  // ── existing fetch (notifications bell) — NOT touched ──────
  const fetchCount = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/parent/unread-count/${parentId}`);
      const data = await res.json();
      if (data.success) setUnreadCount(data.count);
    } catch (err) {
      console.error("Count fetch failed", err);
    }
  };

  // ── NEW: fetch total unread chat messages for this parent ───
  const fetchChatUnreadCount = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/parent/unread-counts/${parentId}`);
      const data = await res.json();
      if (data.success) {
        // Sum all per-worker unread counts into one total
        const total = Object.values(data.unreadCounts).reduce((sum, n) => sum + n, 0);
        setChatUnreadCount(total);
      }
    } catch (err) {
      console.error("Chat unread count fetch failed", err);
    }
  };

  useEffect(() => {
    fetchCount();
    const interval = setInterval(fetchCount, 30000); // existing — 30s poll
    return () => clearInterval(interval);
  }, [parentId]);

  // NEW: poll chat unread count every 30s (same interval as notifications)
  useEffect(() => {
    fetchChatUnreadCount();
    const interval = setInterval(fetchChatUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [parentId]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="parent-navbar">
      <div className="nav-left">
        <div className="logo-box">
          <span className="logo-icon">❤️</span>
        </div>
        <div className="title-box">
          <h2>PHC Health Tracker</h2>
          <p>Parent Portal</p>
        </div>
      </div>

      <div className="nav-links">
        <div className={`nav-item ${isActive("/dashboard") ? "active" : ""}`} onClick={() => navigate("/dashboard")}>
          <FaHome className="nav-icon" />
          <span>Dashboard</span>
        </div>

        <div className={`nav-item ${isActive("/baby-profile") ? "active" : ""}`} onClick={() => navigate("/baby-profile")}>
          <FaBaby className="nav-icon" />
          <span>Baby Profile</span>
        </div>

        <div className={`nav-item ${isActive("/vaccinations") ? "active" : ""}`} onClick={() => navigate("/vaccinations")}>
          <FaSyringe className="nav-icon" />
          <span>Vaccinations</span>
        </div>

        <div className={`nav-item ${isActive("/appointments") ? "active" : ""}`} onClick={() => navigate("/appointments")}>
          <FaCalendarAlt className="nav-icon" />
          <span>Appointments</span>
        </div>

        {/* Chat item — NEW: shows chatUnreadCount badge */}
        <div className={`nav-item ${isActive("/chat") ? "active" : ""}`} onClick={() => navigate("/chat")}>
          <div className="bell-badge-wrapper">
            <FaComments className="nav-icon" />
            {chatUnreadCount > 0 && (
              <span className="unread-dot">
                {chatUnreadCount > 99 ? "99+" : chatUnreadCount}
              </span>
            )}
          </div>
          <span>Chat</span>
        </div>

        {/* NOTIFICATION ITEM — unchanged */}
        <div className={`nav-item ${isActive("/notifications") ? "active" : ""}`} onClick={() => navigate("/notifications")}>
          <div className="bell-badge-wrapper">
            <FaBell className="nav-icon" />
            {unreadCount > 0 && (
              <span className="unread-dot">{unreadCount}</span>
            )}
          </div>
          <span>Notifications</span>
        </div>

        <div className={`nav-item ${isActive("/settings") ? "active" : ""}`} onClick={() => navigate("/settings")}>
          <FaCog className="nav-icon" />
          <span>Settings</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar_parent;