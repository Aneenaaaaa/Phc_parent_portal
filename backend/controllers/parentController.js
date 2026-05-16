const Parent = require("../models/Parent");

// Get parent dashboard data
exports.getDashboard = async (req, res) => {
  try {
    const { parentId } = req.params;

    const parent = await Parent.findOne({ parentId });

    if (!parent) {
      return res.status(404).json({ message: "Parent not found" });
    }

    res.json(parent.profileData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
