const mongoose = require("mongoose");

const parentSchema = new mongoose.Schema({
  parentId: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  consentAccepted: { type: Boolean, default: false },
  profileCompleted: { type: Boolean, default: false },

  profileData: {
    parent1: {
      fullName: { type: String },
      relationship: { type: String },
      phone: { type: String },
      email: { type: String },
      address: { type: String }
    },

    parent2: {
      fullName: { type: String },
      relationship: { type: String },
      phone: { type: String },
      email: { type: String }
    },

    baby: {
      name: { type: String },
      dob: { type: Date }, // Better as Date instead of String
      gender: { type: String },

      birthWeight: { type: Number },
      weight: { type: Number },              // ✅ current weight
      height: { type: Number },              // ✅ height
      headCircumference: { type: Number },   // ✅ circumference
      percentile: { type: String },          // ✅ growth percentile
      bloodGroup: { type: String },

      photo: { type: String }                // ✅ baby photo filename
    },

    notifications: {
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: false },
      email: { type: Boolean, default: false },
      health: { type: Boolean, default: false }
    }
  }

}, { collection: "Parent", timestamps: true });

module.exports = mongoose.model("Parent", parentSchema);