import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import '../styles/ConsentPage.css';

export default function ConsentPage() {
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const handleAccept = async () => {
  if (!isChecked) return;

  const parentId = localStorage.getItem("parentId");

  await fetch(`${process.env.REACT_APP_API_URL}/parent/accept-consent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ parentId })
  });

  navigate("/parent-profile");
};


  return (
    <div className="terms-container">
      <div className="terms-card">
        <div className="terms-header">
          <h1>Terms & Consent</h1>
          <p className="terms-subtitle">Please review and accept to continue</p>
        </div>

        <div className="terms-content">
          <h2 className="main-title">Terms of Service & Teleconsultation Consent</h2>

          <section className="terms-section">
            <h3>1. Introduction</h3>
            <p>
              Welcome to the Primary Health Centre Parent & Newborn Health Tracking System. 
              This platform helps parents track vaccination schedules, health records, and 
              maintain communication with healthcare providers.
            </p>
          </section>

          <section className="terms-section">
            <h3>2. Data Privacy & Protection</h3>
            <p>
              All health information including vaccination records, growth metrics, and 
              appointment details are stored securely and used solely for healthcare purposes. 
              We comply with all healthcare privacy regulations and data protection laws.
            </p>
          </section>

          <section className="terms-section">
            <h3>3. Teleconsultation Consent</h3>
            <p>By using this platform, you consent to teleconsultation services including:</p>
            <ul>
              <li>Remote consultation via chat or video with healthcare providers</li>
              <li>Digital sharing of medical records and health information</li>
              <li>Receiving health advice and prescription recommendations remotely</li>
              <li>Understanding that emergency situations require in-person visits</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>4. Vaccination Records & Reminders</h3>
            <p>
              The system maintains vaccination records and sends reminders. Parents are 
              responsible for ensuring children receive vaccinations as scheduled. This 
              system is a reminder tool and does not replace professional medical advice.
            </p>
          </section>

          <section className="terms-section">
            <h3>5. Notifications</h3>
            <p>You will receive notifications regarding:</p>
            <ul>
              <li>Upcoming vaccination appointments</li>
              <li>Health checkup reminders</li>
              <li>Important health announcements from PHC</li>
              <li>Responses to queries and consultation requests</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>6. Parental Responsibilities</h3>
            <p>Parents/guardians are responsible for:</p>
            <ul>
              <li>Providing accurate information about the child</li>
              <li>Keeping login credentials secure</li>
              <li>Attending scheduled appointments</li>
              <li>Informing healthcare providers of health concerns promptly</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>7. Emergency Situations</h3>
            <p>
              In case of medical emergencies, contact emergency services or visit the 
              nearest healthcare facility immediately. This platform is not designed for 
              emergency medical situations.
            </p>
          </section>

          <section className="terms-section">
            <h3>8. Account Security</h3>
            <p>
              You are responsible for maintaining confidentiality of account credentials. 
              Notify the PHC immediately if you suspect unauthorized access.
            </p>
          </section>
        </div>

        <div className="terms-footer">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
            />
            <span className="checkbox-label">
              I have read and agree to the Terms of Service, Privacy Policy, and consent 
              to teleconsultation services provided by the Primary Health Centre
            </span>
          </label>

          <button
            className={`accept-button ${isChecked ? 'active' : ''}`}
            onClick={handleAccept}
            disabled={!isChecked}
          >
            Please Accept to Continue
          </button>
        </div>
      </div>
    </div>
  );
}