const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("./config/db");

const appointmentRoutes = require("./routes/appointmentRoutes");
const parentRoutes = require("./routes/ParentRoutes");
const growthRoutes = require("./routes/growthRoutes");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/parent", parentRoutes);
app.use("/api/growth", growthRoutes);
app.use("/uploads", express.static("uploads"));

// =============================
// Get all workers (Sidebar)
// =============================
app.get("/api/healthworkers", async (req, res) => {
  try {
    const HealthWorker = mongoose.model("healthworker_login");
    const workers = await HealthWorker.find({}, "fullName id_no role");
    res.json({ success: true, workers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// =============================
// Get Messages by Parent & Worker
// =============================
app.get("/api/messages/:parentId/:workerId", async (req, res) => {
  const { parentId, workerId } = req.params;

  try {
    const Message = mongoose.model("messages");

    const messages = await Message.find({
      conversationId: parentId,
      $or: [
        { senderId: parentId },
        { senderId: workerId }
      ]
    }).sort({ timestamp: 1 });

    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
app.use("/uploads", express.static("uploads"));
// Test Route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});