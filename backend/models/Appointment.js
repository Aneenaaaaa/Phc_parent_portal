const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  parentId: { type: String, required: true },
  appointmentType: { type: String, required: true }, // "Growth Checkup" or "Vaccination"
  provider: { type: String },
  date: { type: String },
  time: { type: String },
  reason: { type: String },
  vaccine: { type: String }, 
  status: { type: String, default: 'Pending' }, // Logic filters for "Approved"
  readStatus: { type: Boolean, default: false } // <--- Added for Notification tracking
}, { timestamps: true });

module.exports = mongoose.model('appointments', appointmentSchema);