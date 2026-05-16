const mongoose = require("mongoose");

const healthWorkerSchema = new mongoose.Schema({
  fullName: { type: String },
  username: { type: String },
  password: { type: String },
  id_no: { type: String }, // e.g., "PHC-001"
  role: { type: String },
  lastLogin: { type: Date }
});

// The third argument "healthworker_login" is CRITICAL to match your DB
module.exports = mongoose.model("HealthWorker", healthWorkerSchema, "healthworker_login");