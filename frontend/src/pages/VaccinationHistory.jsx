import React, { useEffect, useState } from "react";
import "../styles/VaccinationHistory.css";

const VaccinationHistory = () => {

  const [vaccines, setVaccines] = useState([]);

  // 🔥 Fetch from backend (works when DB is connected)
  useEffect(() => {
    fetch("http://localhost:5000/api/vaccinations")
      .then(res => res.json())
      .then(data => setVaccines(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="vaccine-container">

      {/* HEADER */}
      <div className="vaccine-header">
        <div>
          <h2>Vaccination History</h2>
          <p>Complete record of administered vaccines</p>
        </div>

        <div className="header-buttons">
          <button className="print-btn">Print</button>
          <button className="download-btn">Download Certificate</button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="summary-card">
        <div>
          <h3>Vaccination Summary</h3>
          <p>Baby Aarav Kumar</p>
          <p>Date of Birth: June 18, 2025</p>
        </div>

        <div className="completed">
          <h1>✔</h1>
          <p>11 Vaccines Completed</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <h3>Administered Vaccines</h3>

        <table>
          <thead>
            <tr>
              <th>Vaccine Name</th>
              <th>Date</th>
              <th>Batch Number</th>
              <th>Administered By</th>
              <th>Notes</th>
            </tr>
          </thead>

          <tbody>

            {vaccines.map((vaccine, index) => (
              <tr key={index}>
                <td>✔ {vaccine.name}</td>
                <td>{vaccine.date}</td>
                <td>
                  <span className="batch">
                    {vaccine.batch}
                  </span>
                </td>
                <td>{vaccine.doctor}</td>
                <td>{vaccine.notes}</td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>

      {/* CERTIFICATE */}
      <div className="certificate">

        <h2>Vaccination Certificate</h2>
        <p>Official record issued by Primary Health Centre</p>

        <div className="cert-box">

          <h3>This certifies that</h3>
          <h2>Baby Aarav Kumar</h2>
          <p>Born on: June 18, 2025</p>

          <div className="cert-list">
            <span>✓ BCG</span>
            <span>✓ Hepatitis B</span>
            <span>✓ OPV</span>
            <span>✓ DPT</span>
            <span>✓ Rotavirus</span>
          </div>

          <hr />

          <p>Issued by</p>
          <strong>Gandhi Nagar Primary Health Centre</strong>
          <p>Maharashtra State</p>
          <p>Date: November 29, 2025</p>

        </div>

        <button className="download-big">
          Download Official Certificate
        </button>

      </div>

    </div>
  );
};

export default VaccinationHistory;
