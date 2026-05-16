const mongoose = require('mongoose');

const AppointmentNotificationSchema = new mongoose.Schema({
  recipientId: { type: String, required: true }, // "P1001"
  type: { type: String, default: "Vaccine Alert" },
  title: { type: String, required: true },
  description: { type: String, required: true },
  relatedAppointmentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Appointment' 
  },
  status: { 
    type: String, 
    enum: ['Unread', 'Read'], 
    default: 'Unread' 
  },
  readStatus: { type: Boolean, default: false }, // Direct boolean for lsogic
  priority: { type: String, default: 'Normal' }
}, { timestamps: true });

module.exports = mongoose.model('notifications', AppointmentNotificationSchema);