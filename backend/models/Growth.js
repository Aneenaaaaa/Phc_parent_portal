const mongoose = require("mongoose");

const growthSchema = new mongoose.Schema({
  parentId: { type: String, required: true },
  babyName: { type: String, required: true },

  date: { type: Date, required: true },

  weight: { type: Number },
  height: { type: Number },
  headCircumference: { type: Number },

  percentile: { type: String, default: "Normal" },
});

module.exports = mongoose.model("Growth", growthSchema);
