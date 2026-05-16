import React, { useState } from "react";
import "../styles/BookAppointment.css";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function BookAppointment() {

  const navigate = useNavigate();

  const [appointmentType, setAppointmentType] = useState("");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  const providers = [
    { name: "Dr. Meera Sharma", role: "Pediatrician" },
    { name: "Dr. Rajesh Kumar", role: "General Physician" },
    { name: "Nurse Anjali Patel", role: "Vaccination Specialist" }
  ];

  const timeSlots = [
    "09:00 AM","09:30 AM","10:00 AM","10:30 AM",
    "11:00 AM","11:30 AM","02:00 PM","02:30 PM",
    "03:00 PM","03:30 PM","04:00 PM","04:30 PM"
  ];
const handleBooking = async () => {

  const parentId = localStorage.getItem("parentId");

  if(!appointmentType || selectedProvider===null || !selectedTime || !date || !reason){
    Swal.fire("Missing Fields","Please fill all fields","warning");
    return;
  }

  const confirm = await Swal.fire({
    title:"Confirm Appointment?",
    icon:"question",
    showCancelButton:true
  });

  if(!confirm.isConfirmed) return;

  try{

    await axios.post("http://localhost:5000/api/appointments",{
      parentId,   // ✅ ADD THIS
      appointmentType,
      provider: providers[selectedProvider].name,
      time: selectedTime,
      date,
      reason
    });

    Swal.fire("Booked!","Appointment created","success");
    navigate("/appointments");

  }catch(err){
    console.log(err.response?.data);  // 🔥 Add this to see real error
    Swal.fire("Error","Server error","error");
  }
};

  return (
    <div className="book-appointment-page">
      <div className="card">

        <h2>Book New Appointment</h2>

        {/* TYPE */}
        <label>Appointment Type *</label>
        <select
          className="input"
          onChange={(e)=>setAppointmentType(e.target.value)}
        >
          <option value="">Select appointment type</option>
          <option>Vaccination</option>
          <option>Growth Checkup</option>
          <option>General Consultation</option>
          <option>Follow-up Visit</option>
        </select>

        {/* PROVIDERS */}
        <label>Select Healthcare Provider *</label>
        <div className="providerGrid">
          {providers.map((p, i) => (
            <div
              key={i}
              className={`providerCard ${selectedProvider===i?"selected":""}`}
              onClick={() => setSelectedProvider(i)}
            >
              <strong>{p.name}</strong>
              <p>{p.role}</p>
            </div>
          ))}
        </div>

        {/* DATE */}
        <label>Select Date *</label>
        <input
          type="date"
          className="input"
          onChange={(e)=>setDate(e.target.value)}
        />

        {/* TIME */}
        <label>Select Time Slot *</label>
        <div className="timeGrid">
          {timeSlots.map((time, i) => (
            <button
              key={i}
              className={`timeBtn ${selectedTime===time?"selectedTime":""}`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>

        {/* REASON */}
        <label>Reason *</label>
        <textarea
          rows="4"
          className="textarea"
          onChange={(e)=>setReason(e.target.value)}
        />

        <button className="confirmBtn" onClick={handleBooking}>
          Confirm Appointment
        </button>

      </div>
    </div>
  );
}
