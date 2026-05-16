import React, { useEffect, useState } from "react";
import "../styles/GrowthTracking.css";
import API from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { IoMdTrendingUp } from "react-icons/io";
import { FaRulerVertical } from "react-icons/fa";
import { MdBarChart } from "react-icons/md";
import { GiBabyBottle } from "react-icons/gi";

const GrowthTracking = () => {
  const parentId = "P1005";
  const babyName = "Sreya";

  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [activeChart, setActiveChart] = useState("weight");

  const [form, setForm] = useState({
    date: "",
    weight: "",
    height: "",
    headCircumference: "",
  });

  // Fetch data
  const fetchGrowth = async () => {
    const res = await API.get(`/growth/${parentId}/${babyName}`);
    setData(res.data);
  };

  useEffect(() => {
    fetchGrowth();
  }, []);

  // Add measurement
  const handleAdd = async () => {
    await API.post("/growth/add", {
      parentId,
      babyName,
      ...form,
    });

    setShowModal(false);
    setForm({ date: "", weight: "", height: "", headCircumference: "" });
    fetchGrowth();
  };

  const latest = data[data.length - 1] || {};

  return (
    <div className="growth-container">

      {/* HEADER */}
      <div className="growth-header">
        <div>
          <h2>Growth Tracking</h2>
          <p>Monitor your baby's growth progress</p>
        </div>

        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Measurement
        </button>
      </div>

      {/* STATS */}
      <div className="growth-stats">
        <div className="g-card blue">
          <IoMdTrendingUp />
          <p>Current Weight</p>
          <h3>{latest.weight || "--"} kg</h3>
        </div>

        <div className="g-card purple">
          <FaRulerVertical />
          <p>Current Height</p>
          <h3>{latest.height || "--"} cm</h3>
        </div>

        <div className="g-card pink">
          <MdBarChart />
          <p>Growth Percentile</p>
          <h3>{latest.percentile || "--"}</h3>
        </div>

        <div className="g-card green">
          <GiBabyBottle />
          <p>Head Circumference</p>
          <h3>{latest.headCircumference || "--"} cm</h3>
        </div>
      </div>

      {/* CHART */}
      <div className="chart-box">
        <div className="chart-tabs">
          <button
            className={activeChart === "weight" ? "tab active" : "tab"}
            onClick={() => setActiveChart("weight")}
          >
            Weight Chart
          </button>

          <button
            className={activeChart === "height" ? "tab active" : "tab"}
            onClick={() => setActiveChart("height")}
          >
            Height Chart
          </button>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="4 4" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey={activeChart}
              stroke="#7c4dff"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* TABLE — Dynamic */}
      <div className="table-box">
        <h3>Measurement History</h3>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Weight</th>
              <th>Height</th>
              <th>Head</th>
              <th>Percentile</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr key={i}>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td>{item.weight}</td>
                <td>{item.height}</td>
                <td>{item.headCircumference}</td>
                <td><span className="badge">{item.percentile}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Measurement</h3>

            <label>Date</label>
            <input
              type="date"
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <label>Weight</label>
            <input
              type="number"
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
            />

            <label>Height</label>
            <input
              type="number"
              onChange={(e) => setForm({ ...form, height: e.target.value })}
            />

            <label>Head Circumference</label>
            <input
              type="number"
              onChange={(e) =>
                setForm({ ...form, headCircumference: e.target.value })
              }
            />

            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button className="submit-btn" onClick={handleAdd}>
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GrowthTracking;
