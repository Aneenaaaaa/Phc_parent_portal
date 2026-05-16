import { useState } from 'react';
import { User, Users, Baby, Bell, Save } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import '../styles/ParentProfile.css';

export default function ParentProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    parent1: { fullName: '', relationship: '', phone: '', email: '', address: '' },
    parent2: { fullName: '', relationship: '', phone: '', email: '' },
    baby: { name: '', dob: '', gender: '', birthWeight: '', bloodGroup: '' },
    notifications: { sms: true, push: true, email: false, health: true }
  });

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleSaveProfile = async () => {
    const parentId = localStorage.getItem("parentId");
    
    // Validation: Parent 1 and Baby are required
    if (!formData.parent1.fullName || !formData.baby.name || !formData.parent1.phone) {
      alert("Please fill in all required (*) fields for Parent 1 and Baby.");
      return;
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/save-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          parentId: parentId,
          profileData: formData // This now includes both parent1 and parent2
        })
      });

      const data = await res.json();
      if (data.success) {
        navigate("/dashboard");
      } else {
        alert("Failed to save profile.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server connection error.");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="header-content">
          <h1>Complete Your Profile</h1>
          <button className="notification-bell-button" onClick={() => navigate("/chat")}>
            <Bell size={24} />
            <span className="notification-badge">3</span>
          </button>
        </div>
      </div>

      <div className="profile-content">
        {/* Parent 1 Details */}
        <div className="form-card">
          <div className="card-header">
            <div className="icon-wrapper blue"><User size={24} /></div>
            <h2>Parent 1 Details (Primary)</h2>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name <span className="required">*</span></label>
              <input type="text" value={formData.parent1.fullName} onChange={(e) => handleInputChange('parent1', 'fullName', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Relationship <span className="required">*</span></label>
              <select value={formData.parent1.relationship} onChange={(e) => handleInputChange('parent1', 'relationship', e.target.value)}>
                <option value="">Select</option>
                <option value="mother">Mother</option>
                <option value="father">Father</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone <span className="required">*</span></label>
              <input type="tel" value={formData.parent1.phone} onChange={(e) => handleInputChange('parent1', 'phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={formData.parent1.email} onChange={(e) => handleInputChange('parent1', 'email', e.target.value)} />
            </div>
            <div className="form-group full-width">
              <label>Address <span className="required">*</span></label>
              <textarea value={formData.parent1.address} onChange={(e) => handleInputChange('parent1', 'address', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Parent 2 Details - FIXED MAPPING */}
        <div className="form-card">
          <div className="card-header">
            <div className="icon-wrapper blue"><Users size={24} /></div>
            <h2>Parent 2 Details (Optional)</h2>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={formData.parent2.fullName} onChange={(e) => handleInputChange('parent2', 'fullName', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Relationship</label>
              <select value={formData.parent2.relationship} onChange={(e) => handleInputChange('parent2', 'relationship', e.target.value)}>
                <option value="">Select</option>
                <option value="mother">Mother</option>
                <option value="father">Father</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" value={formData.parent2.phone} onChange={(e) => handleInputChange('parent2', 'phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={formData.parent2.email} onChange={(e) => handleInputChange('parent2', 'email', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Baby Details */}
        <div className="form-card">
          <div className="card-header">
            <div className="icon-wrapper pink"><Baby size={24} /></div>
            <h2>Baby Details</h2>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Baby's Name <span className="required">*</span></label>
              <input type="text" value={formData.baby.name} onChange={(e) => handleInputChange('baby', 'name', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Date of Birth <span className="required">*</span></label>
              <input type="date" value={formData.baby.dob} onChange={(e) => handleInputChange('baby', 'dob', e.target.value)} />
            </div>

            <div className="form-group">
              <label>Gender <span className="required">*</span></label>
              <select value={formData.baby.gender} onChange={(e) => handleInputChange('baby', 'gender', e.target.value)}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>




            <div className="form-group">
              <label>Birth Weight (kg) <span className="required">*</span></label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g., 3.2"
                value={formData.baby.birthWeight}
                onChange={(e) => handleInputChange('baby', 'birthWeight', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Blood Group <span className="required">*</span></label>
              <select
                value={formData.baby.bloodGroup}
                onChange={(e) => handleInputChange('baby', 'bloodGroup', e.target.value)}
              >
                <option value="">Select blood group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>






          </div>
        </div>

        <button className="submit-button" onClick={handleSaveProfile}>
          <Save size={20} /> Save & Continue
        </button>
      </div>
    </div>
  );
}