import React, { useEffect, useState } from "react";
import "../styles/BabyProfile_parent.css";
import babyImg from "../assets/baby.jpg";
import { useNavigate } from "react-router-dom";
import API from "../services/api";


const BabyProfile = () => {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const parentId = localStorage.getItem("parentId");
    if (!parentId) return;

    const fetchProfile = async () => {
      try {
        const res = await API.get(`/parent/dashboard/${parentId}`);
        setData(res.data);
        setFormData(res.data); // editable copy
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

const handleSave = async () => {
  try {
    const parentId = localStorage.getItem("parentId");
    if (!parentId) {
      alert("Parent ID missing");
      return;
    }

    const form = new FormData();

    // IMPORTANT: Always stringify object
    form.append("profileData", JSON.stringify(formData));

    if (photo) {
      form.append("photo", photo);
    }

    const res = await API.put(
      `/parent/update/${parentId}`,
      form,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // ✅ Use backend response instead of local formData
    setData(res.data.updatedProfile);
    setFormData(res.data.updatedProfile);

    setIsEditing(false);
    alert("Profile updated successfully!");

  } catch (err) {
    console.error("Update error:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Error updating profile");
  }
};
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

  const formatDOB = (dob) => {
    if (!dob) return "";
    const date = new Date(dob);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!data || !formData) return <h2>Loading profile...</h2>;

  const baby = data.baby;
  const parent1 = data.parent1;
  const parent2 = data.parent2;

  return (
    <div className="baby-profile-page">
      {/* Header */}
      <div className="profile-header">
        <div>
          <h1>Baby Profile</h1>
          <p>Complete health information</p>
        </div>
        <button
          className="edit-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "✏️ Edit Profile"}
        </button>
      </div>

      {/* Main Card */}
      <div className="profile-card">
        <div className="profile-top">
     <div className="photo-section">
  <img
    src={
      photo
        ? URL.createObjectURL(photo)
        : data.baby.photo
        ? `http://localhost:5000/uploads/${data.baby.photo}`
        : babyImg
    }
    alt="Baby"
  />

  <input
    type="file"
    accept="image/*"
    style={{ display: "none" }}
    id="photoUpload"
    onChange={(e) => setPhoto(e.target.files[0])}
  />

  <button
    className="change-photo"
    onClick={() => document.getElementById("photoUpload").click()}
  >
    Change Photo
  </button>
</div>

          <div className="info-section">
            {isEditing ? (
              <input
                type="text"
                value={formData.baby.name}
                onChange={(e) =>
                  handleChange("baby", "name", e.target.value)
                }
              />
            ) : (
              <h2>{baby.name}</h2>
            )}

            <div className="info-grid">
              <div className="info-box blue">
                <strong>Date of Birth</strong>
                {isEditing ? (
                  <input
                    type="date"
                    value={formData.baby.dob?.substring(0, 10)}
                    onChange={(e) =>
                      handleChange("baby", "dob", e.target.value)
                    }
                  />
                ) : (
                  <>
                    <p>{formatDOB(baby.dob)}</p>
                    <small>{calculateAge(baby.dob)}</small>
                  </>
                )}
              </div>

              <div className="info-box purple">
                <strong>Gender</strong>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.baby.gender}
                    onChange={(e) =>
                      handleChange("baby", "gender", e.target.value)
                    }
                  />
                ) : (
                  <p>{baby.gender}</p>
                )}
              </div>

              <div className="info-box pink">
                <strong>Birth Weight</strong>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.baby.birthWeight}
                    onChange={(e) =>
                      handleChange("baby", "birthWeight", e.target.value)
                    }
                  />
                ) : (
                  <p>{baby.birthWeight} kg</p>
                )}
              </div>

              <div className="info-box green">
                <strong>Blood Group</strong>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.baby.bloodGroup}
                    onChange={(e) =>
                      handleChange("baby", "bloodGroup", e.target.value)
                    }
                  />
                ) : (
                  <p>{baby.bloodGroup}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Measurements */}
        <div className="measurements">
          <h3>Current Measurements</h3>
          <div className="measure-grid">
            <div>
              <strong>Weight</strong>
              {isEditing ? (
                <input
                  type="number"
                  value={formData.baby.weight || ""}
                  onChange={(e) =>
                    handleChange("baby", "weight", e.target.value)
                  }
                />
              ) : (
                <p>{baby.weight || baby.birthWeight || "--"} kg</p>
              )}
            </div>

            <div>
              <strong>Height</strong>
              {isEditing ? (
                <input
                  type="number"
                  value={formData.baby.height || ""}
                  onChange={(e) =>
                    handleChange("baby", "height", e.target.value)
                  }
                />
              ) : (
                <p>{baby.height || "--"} cm</p>
              )}
            </div>

            <div>
              <strong>Head Circumference</strong>
              {isEditing ? (
                <input
                  type="number"
                  value={formData.baby.headCircumference || ""}
                  onChange={(e) =>
                    handleChange(
                      "baby",
                      "headCircumference",
                      e.target.value
                    )
                  }
                />
              ) : (
                <p>{baby.headCircumference || "--"} cm</p>
              )}
            </div>

            <div>
              <strong>Growth Percentile</strong>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.baby.percentile || ""}
                  onChange={(e) =>
                    handleChange("baby", "percentile", e.target.value)
                  }
                />
              ) : (
                <p>{baby.percentile || "--"}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Parent Information */}
      <div className="profile-card">
        <h3>Parent Information</h3>

        <div className="parent-grid">
          <div className="parent-box blue">
            <strong>Primary Contact ({parent1.relationship})</strong>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={formData.parent1.fullName}
                  onChange={(e) =>
                    handleChange("parent1", "fullName", e.target.value)
                  }
                />
                <input
                  type="text"
                  value={formData.parent1.phone}
                  onChange={(e) =>
                    handleChange("parent1", "phone", e.target.value)
                  }
                />
                <input
                  type="email"
                  value={formData.parent1.email}
                  onChange={(e) =>
                    handleChange("parent1", "email", e.target.value)
                  }
                />
              </>
            ) : (
              <>
                <p>Name: {parent1.fullName}</p>
                <p>Phone: +91 {parent1.phone}</p>
                <p>Email: {parent1.email}</p>
              </>
            )}
          </div>

          <div className="parent-box purple">
            <strong>Secondary Contact ({parent2.relationship})</strong>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={formData.parent2.fullName}
                  onChange={(e) =>
                    handleChange("parent2", "fullName", e.target.value)
                  }
                />
                <input
                  type="text"
                  value={formData.parent2.phone}
                  onChange={(e) =>
                    handleChange("parent2", "phone", e.target.value)
                  }
                />
                <input
                  type="email"
                  value={formData.parent2.email}
                  onChange={(e) =>
                    handleChange("parent2", "email", e.target.value)
                  }
                />
              </>
            ) : (
              <>
                <p>Name: {parent2.fullName}</p>
                <p>Phone: +91 {parent2.phone}</p>
                <p>Email: {parent2.email}</p>
              </>
            )}
          </div>
        </div>

        <div className="address-box">
          <strong>Address</strong>
          {isEditing ? (
            <input
              type="text"
              value={formData.parent1.address || ""}
              onChange={(e) =>
                handleChange("parent1", "address", e.target.value)
              }
            />
          ) : (
            <p>{parent1.address || "No address available"}</p>
          )}
        </div>

        {isEditing && (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button className="save-btn" onClick={handleSave}>
              💾 Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className="tab active">Overview</button>
        <button className="tab" onClick={() => navigate("/growth")}>
          Growth Chart
        </button>
        <button className="tab" onClick={() => navigate("/vaccinations")}>
          Vaccine Timeline
        </button>
        <button className="tab" onClick={() => navigate("/nutrition")}>
          Nutrition
        </button>
      </div>

      {/* Health Status */}
      <div className="health-status">
        <h3>Health Status</h3>
        <ul>
          <li>✅ All vaccinations up to date</li>
          <li>✅ Growth on track</li>
          <li>✅ No known allergies</li>
        </ul>
      </div>
    </div>
  );
};

export default BabyProfile;