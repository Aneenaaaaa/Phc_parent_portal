const express = require("express");
const router = express.Router();
const Growth = require("../models/Growth");


// ➤ Add Measurement
router.post("/add", async (req, res) => {
  try {
    const growth = new Growth(req.body);
    await growth.save();
    res.json({ success: true, message: "Measurement added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ➤ Get All Measurements of Baby
router.get("/:parentId/:babyName", async (req, res) => {
  try {
    const data = await Growth.find({
      parentId: req.params.parentId,
      babyName: req.params.babyName,
    }).sort({ date: 1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
