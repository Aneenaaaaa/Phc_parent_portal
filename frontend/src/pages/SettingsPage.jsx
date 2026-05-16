import React, { useState, useEffect } from 'react';
import { User, Lock, Bell, Baby, LogOut, Edit, ChevronRight, Loader2, Save, X, Eye, EyeOff, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/SettingsPage.css';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [parentData, setParentData] = useState(null);
  const [editingSection, setEditingSection] = useState(null); 
  const [tempData, setTempData] = useState({});
  
  const [notificationPreferences, setNotificationPreferences] = useState({
    sms: true, email: false, push: true, health: true, appointments: true, vaccinations: true
  });

  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordData, setPasswordData] = useState({
    password: '', 
    newPassword: '',
    confirmPassword: ''
  });
  const [passVisible, setPassVisible] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const parentId = localStorage.getItem("parentId");

  useEffect(() => {
    if (parentId) {
      fetchProfile();
    } else {
      navigate('/'); 
    }
  }, [parentId, navigate]);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/profile/${parentId}`);
      const data = await res.json();
      if (data.success) {
        setParentData(data.parent);
        if (data.parent.profileData?.notifications) {
          setNotificationPreferences(data.parent.profileData.notifications);
        }
      }
    } catch (err) {
      console.error("Error fetching settings:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- LOGOUT HANDLER ---
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.clear();
      navigate('/');
    }
  };

  // --- PASSWORD LOGIC ---
  const handlePasswordInput = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleChangePasswordSubmit = async () => {
    setPasswordError('');
    if (!passwordData.password || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordError("All fields are required.");
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("Confirm password does not match.");
      return;
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentId,
          password: passwordData.password,
          newPassword: passwordData.newPassword
        })
      });
      const data = await res.json();
      if (data.success) {
        alert("Password updated successfully!");
        setShowPasswordChange(false);
        setPasswordData({ password: '', newPassword: '', confirmPassword: '' });
      } else {
        setPasswordError(data.message || "Error updating password.");
      }
    } catch (err) { 
        setPasswordError("Connection error."); 
    }
  };

  // --- NOTIFICATION LOGIC ---
  const handleToggle = async (preference) => {
    const updatedPrefs = { ...notificationPreferences, [preference]: !notificationPreferences[preference] };
    setNotificationPreferences(updatedPrefs);
    try {
      await fetch(`${process.env.REACT_APP_API_URL}/parent/update-profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          parentId, 
          profileData: { ...parentData.profileData, notifications: updatedPrefs } 
        })
      });
    } catch (err) { console.error("Update error:", err); }
  };

  // --- PROFILE EDIT LOGIC ---
  const startEditing = (section, data) => {
    setEditingSection(section);
    setTempData({ ...data }); 
  };

  const handleInputChange = (field, value) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (section) => {
    try {
      const updatedProfileData = { 
        ...parentData.profileData, 
        [section]: tempData,
        notifications: notificationPreferences
      };
      const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/update-profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parentId, profileData: updatedProfileData })
      });
      const result = await res.json();
      if (result.success) {
        setParentData(prev => ({ ...prev, profileData: updatedProfileData }));
        setEditingSection(null);
        alert("Changes saved successfully!");
      }
    } catch (err) { alert("Save failed."); }
  };

  if (loading) return (
    <div className="loading-state">
      <Loader2 className="spinner" size={48} />
      <p>Syncing your profile...</p>
    </div>
  );

  const { profileData } = parentData;

  return (
    <div className="settings-container">
      <div className="settings-wrapper">
        <div className="settings-header">
          <h1>Account Settings</h1>
          <p>Logged in ID: <strong>{parentId}</strong></p>
        </div>

        {/* --- SECTION 1: PRIMARY PARENT --- */}
        <div className="settings-section">
          <div className="section-header"><User className="section-icon" size={24} /><h2>Primary Contact</h2></div>
          <div className="profile-card primary">
            <div className="card-title-row">
              <h3>Guardian Details</h3>
              <button className="edit-button blue" onClick={() => editingSection === 'parent1' ? handleSave('parent1') : startEditing('parent1', profileData.parent1)}>
                {editingSection === 'parent1' ? <><Save size={16}/> Save</> : <><Edit size={16}/> Edit</>}
              </button>
            </div>
            <div className="profile-details-grid">
              {['fullName', 'relationship', 'phone', 'email', 'address'].map(key => (
                <div key={key} className="detail-item">
                  <label>{key.toUpperCase()}</label>
                  {editingSection === 'parent1' ? 
                    <input className="edit-input" value={tempData[key] || ""} onChange={e => handleInputChange(key, e.target.value)} /> :
                    <p>{profileData?.parent1?.[key] || "Not provided"}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 2: SECONDARY PARENT --- */}
        <div className="settings-section">
          <div className="section-header"><Users className="section-icon" size={24} /><h2>Secondary Contact</h2></div>
          <div className="profile-card secondary">
            <div className="card-title-row">
              <h3>Secondary Guardian</h3>
              <button className="edit-button purple" onClick={() => editingSection === 'parent2' ? handleSave('parent2') : startEditing('parent2', profileData.parent2)}>
                {editingSection === 'parent2' ? <><Save size={16}/> Save</> : <><Edit size={16}/> Edit</>}
              </button>
            </div>
            <div className="profile-details-grid">
              {['fullName', 'relationship', 'phone', 'email'].map(key => (
                <div key={key} className="detail-item">
                  <label>{key.toUpperCase()}</label>
                  {editingSection === 'parent2' ? 
                    <input className="edit-input" value={tempData[key] || ""} onChange={e => handleInputChange(key, e.target.value)} /> :
                    <p>{profileData?.parent2?.[key] || "Not provided"}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 3: BABY PROFILE --- */}
        <div className="settings-section">
          <div className="section-header"><Baby className="section-icon" size={24} /><h2>Baby Profile</h2></div>
          <div className="baby-profile-card">
            <div className="card-title-row">
              <h3>Baby Details</h3>
              <button className="edit-baby-button" onClick={() => editingSection === 'baby' ? handleSave('baby') : startEditing('baby', profileData.baby)}>
                {editingSection === 'baby' ? 'Save Changes' : 'Edit Profile'}
              </button>
            </div>
            <div className="profile-details-grid">
              {['name', 'dob', 'gender', 'bloodGroup', 'birthWeight'].map(key => (
                <div key={key} className="detail-item">
                  <label>{key.toUpperCase()}</label>
                  {editingSection === 'baby' ? 
                    <input type={key==='dob'?'date':'text'} className="edit-input" value={tempData[key] || ""} onChange={e => handleInputChange(key, e.target.value)} /> :
                    <p>{key === 'dob' ? new Date(profileData?.baby?.[key]).toLocaleDateString() : (profileData?.baby?.[key] || "Not set")}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 4: SECURITY --- */}
        <div className="settings-section">
          <div className="section-header"><Lock className="section-icon" size={24} /><h2>Security Settings</h2></div>
          <div className={`security-card ${showPasswordChange ? 'active' : ''}`}>
            <div className="security-main-row" onClick={() => setShowPasswordChange(!showPasswordChange)} style={{cursor: 'pointer'}}>
              <div className="security-content">
                <h3>Change Password</h3>
                <p>Update your login credentials</p>
              </div>
              <ChevronRight className={showPasswordChange ? 'rotate-down' : ''} />
            </div>

            {showPasswordChange && (
              <div className="password-form-container">
                <div className="input-group">
                  <label>Current Password</label>
                  <input type="password" name="password" value={passwordData.password} onChange={handlePasswordInput} className="edit-input" placeholder="Current Password" />
                </div>
                <div className="input-group">
                  <label>New Password</label>
                  <div className="pass-input-wrapper">
                    <input type={passVisible ? "text" : "password"} name="newPassword" value={passwordData.newPassword} onChange={handlePasswordInput} className="edit-input" placeholder="New Password" />
                    <button onClick={() => setPassVisible(!passVisible)} className="eye-toggle">{passVisible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
                  </div>
                </div>
                <div className="input-group">
                  <label>Confirm New Password</label>
                  <input type="password" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordInput} className="edit-input" placeholder="Confirm New Password" />
                </div>
                {passwordError && <p className="error-msg">{passwordError}</p>}
                <button className="update-pass-btn" onClick={handleChangePasswordSubmit}>Update Password</button>
              </div>
            )}
          </div>
        </div>

        {/* --- SECTION 5: NOTIFICATIONS --- */}
        <div className="settings-section">
          <div className="section-header"><Bell className="section-icon" size={24} /><h2>Notification Preferences</h2></div>
          <div className="notification-list">
            {Object.keys(notificationPreferences).map((pref) => (
              <div className="notification-item" key={pref} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                <div className="pref-info">
                  <h3 style={{textTransform: 'capitalize', margin: 0}}>{pref} Alerts</h3>
                  <p style={{margin: 0, fontSize: '0.9rem', color: '#666'}}>Receive updates regarding {pref} activity</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" checked={notificationPreferences[pref]} onChange={() => handleToggle(pref)} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* --- LOGOUT --- */}
        <div className="logout-container" style={{ marginTop: '30px', textAlign: 'center' }}>
           <button className="logout-button" onClick={handleLogout} style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
             <LogOut size={20} /> Logout Account
           </button>
        </div>
      </div>
    </div>
  );
}