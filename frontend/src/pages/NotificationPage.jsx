import React, { useState, useEffect } from 'react';
import { 
  Bell, CheckCircle, AlertCircle, AlertTriangle, Calendar, 
  MessageCircle, Syringe, Clock, Trash2, ArrowLeft, Loader2 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/NotificationPage.css';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const parentId = localStorage.getItem("parentId") || "P1001";

  const formatNotificationDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  useEffect(() => {
    fetchAllData();
  }, [parentId]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const baseUrl = "http://localhost:5000/api/parent";

      const [appRes, alertRes] = await Promise.all([
        fetch(`${baseUrl}/approved-notifications/${parentId}`),
        fetch(`${baseUrl}/vaccine-alerts/${parentId}`)
      ]);

      const appData = await appRes.json();
      const alertData = await alertRes.json();

      let combinedData = [];

      // 1. Process Approved Appointments
      if (appData.success) {
        const mappedApps = appData.appointments.map(app => ({
          id: app._id,
          source: 'appointment', // Source tracker
          type: app.appointmentType === "Vaccination" ? 'vaccination' : 'appointment',
          title: app.appointmentType === "Vaccination" ? 'Vaccination Approved' : 'Checkup Confirmed',
          message: app.appointmentType === "Vaccination" 
            ? `This vaccination (${app.vaccine || 'Scheduled Dose'}) is scheduled for ${app.date}.`
            : `Your ${app.appointmentType} appointment with ${app.provider} is confirmed for ${app.date} at ${app.time}.`,
          time: formatNotificationDate(app.createdAt),
          priority: app.appointmentType === "Vaccination" ? 'high' : 'normal',
          read: app.readStatus || false,
          rawDate: new Date(app.createdAt)
        }));
        combinedData = [...mappedApps];
      }

      // 2. Process Vaccine Alerts (Reminders)
      if (alertData.success) {
        const latestAlerts = new Map();
        alertData.alerts.forEach(alert => {
          if (!latestAlerts.has(alert.relatedAppointmentId)) {
            latestAlerts.set(alert.relatedAppointmentId, {
              id: alert._id,
              source: 'reminder', // Source tracker
              type: 'reminder',
              title: alert.title,
              message: alert.description,
              time: formatNotificationDate(alert.createdAt),
              priority: alert.priority === 'High' ? 'high' : 'normal',
              read: alert.status === "Read" || alert.readStatus === true,
              rawDate: new Date(alert.createdAt)
            });
          }
        });
        combinedData = [...combinedData, ...Array.from(latestAlerts.values())];
      }

      combinedData.sort((a, b) => b.rawDate - a.rawDate);
      setNotifications(combinedData);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id, source) => {
    try {
      // Pass the source to the backend so it knows which collection to update
      const res = await fetch(`http://localhost:5000/api/parent/mark-read/${id}/${source}`, { 
        method: 'PATCH' 
      });
      
      if (res.ok) {
        setNotifications(prev => prev.map(n => 
          n.id === id ? { ...n, read: true } : n
        ));
      }
    } catch (err) { console.error("Update error:", err); }
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Icon Logic
  const getIcon = (type) => {
    const props = { size: 24, strokeWidth: 2 };
    switch (type) {
      case 'vaccination': return <Syringe {...props} />;
      case 'appointment': return <Calendar {...props} />;
      case 'reminder': return <Clock {...props} />;
      default: return <Bell {...props} />;
    }
  };

  const getIconColorClass = (type) => {
    const colors = { vaccination: 'orange', appointment: 'green', reminder: 'yellow' };
    return colors[type] || 'blue';
  };

  const stats = {
    total: notifications.length,
    read: notifications.filter(n => n.read).length,
    unread: notifications.filter(n => !n.read).length,
    high: notifications.filter(n => n.priority === 'high').length
  };

  if (loading) return (
    <div className="loading-state" style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
      <Loader2 className="animate-spin" size={48} color="#3b82f6" />
    </div>
  );

  return (
    <div className="notifications-container">
      <div className="notifications-wrapper">
        <button onClick={() => navigate(-1)} className="back-button"><ArrowLeft size={20} /> Back</button>

        <div className="notifications-header">
          <div className="header-title-section">
            <h1>Notifications</h1>
            <p>Managed alerts for <b>{parentId}</b></p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="summary-grid">
          <div className="summary-card blue">
            <div className="summary-card-header"><Bell size={24} color="#3b82f6" /> <span>Total</span></div>
            <p className="summary-count">{stats.total} </p>
          </div>
          <div className="summary-card green">
            <div className="summary-card-header"><CheckCircle size={24} color="#10b981" /> <span>Read</span></div>
            <p className="summary-count">{stats.read}</p>
          </div>
          <div className="summary-card orange">
            <div className="summary-card-header"><AlertCircle size={24} color="#f97316" /> <span>Unread</span></div>
            <p className="summary-count">{stats.unread} </p>
          </div>
          <div className="summary-card red">
            <div className="summary-card-header"><AlertTriangle size={24} color="#dc2626" /> <span>High Priority</span></div>
            <p className="summary-count">{stats.high} </p>
          </div>
        </div>

        {/* List */}
        <div className="all-notifications-section">
          <h2 className="section-title">Timeline</h2>
          <div className="notifications-list">
            {notifications.map((n) => (
              <div key={n.id} className={`notification-card ${!n.read ? 'unread' : ''}`}>
                <div className="notification-content">
                  <div className={`notification-icon-wrapper ${getIconColorClass(n.type)}`}>
                    {getIcon(n.type)}
                  </div>
                  <div className="notification-body">
                    <div className="notification-header">
                      <div className="notification-title-wrapper">
                        <h3 className="notification-title">{n.title}</h3>
                        {!n.read && <span className="unread-indicator"></span>}
                        {n.priority === 'high' && <span className="priority-badge">High Priority</span>}
                      </div>
                      <span className="notification-time">{n.time}</span>
                    </div>
                    <p className="notification-message">{n.message}</p>
                    <div className="notification-actions">
                      {!n.read && (
                        <button onClick={() => markAsRead(n.id, n.source)} className="action-button primary">
                          Mark as Read
                        </button>
                      )}
                      <button onClick={() => deleteNotification(n.id)} className="action-button danger">
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}