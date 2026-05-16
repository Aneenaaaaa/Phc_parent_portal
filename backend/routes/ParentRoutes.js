const express = require("express");
const router = express.Router();

const Parent = require("../models/Parent");
const HealthWorker = require("../models/Healthworker");
const Message = require("../models/Messages");
const Appointment = require('../models/Appointment');
const AppointmentNotification = require('../models/Notification');
const upload = require("../middleware/upload");   // 👈 ADD HERE
// LOGIN: Checks status and directs flow
router.post("/login", async (req, res) => {
  try {
    const { parentId, password } = req.body;
    const user = await Parent.findOne({ parentId: parentId.trim() });

    if (!user) {
      return res.json({ success: false, message: "Parent not found" });
    }

    if (user.password !== password) {
      return res.json({ success: false, message: "Incorrect password" });
    }

    // Send status flags so frontend knows where to redirect
    res.json({
      success: true,
      parentId: user.parentId,
      consentAccepted: user.consentAccepted || false,
      profileCompleted: user.profileCompleted || false
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// CONSENT: Updates the consent flag
router.post("/accept-consent", async (req, res) => {
  try {
    const { parentId } = req.body;
    await Parent.updateOne(
      { parentId },
      { $set: { consentAccepted: true } }
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// PROFILE: Saves all details and marks profile as finished
router.post("/save-profile", async (req, res) => {
  try {
    const { parentId, profileData } = req.body;

    // By setting profileData: profileData, we save the entire nested object 
    // including parent1, parent2, baby, and notifications.
    await Parent.updateOne(
      { parentId },
      {
        $set: {
          profileData: profileData,
          profileCompleted: true
        }
      }
    );

    res.json({ success: true, message: "Profile updated with all parent details" });
  } catch (err) {
    console.error("Save Profile Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});



router.get("/health-workers", async (req, res) => {
  try {
    const workers = await HealthWorker.find({});
    console.log("Found workers:", workers.length);
    res.json({ success: true, workers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─────────────────────────────────────────────────────────────
// GET /api/parent/unread-counts/:parentId
//
// Returns how many UNREAD messages each worker has sent to this parent.
// "Worker sent to parent" means:
//   conversationId === parentId  AND  senderId === workerId  AND  read === false
//
// Response shape:
//   { success: true, unreadCounts: { "PHC-001": 3, "PHC-002": 0, ... } }
// ─────────────────────────────────────────────────────────────
router.get("/unread-counts/:parentId", async (req, res) => {
  const { parentId } = req.params;

  try {
    // Aggregate: group unread worker→parent messages by senderId (workerId)
    const results = await Message.aggregate([
      {
        $match: {
          conversationId: parentId, // worker used parent's ID as conversationId
          read: false               // not yet read by the parent
          // We intentionally do NOT filter by senderId here so we catch all workers
        }
      },
      {
        $group: {
          _id: "$senderId",   // group by who sent it (the worker's ID)
          count: { $sum: 1 }
        }
      }
    ]);

    // Convert array to a plain object: { workerId: count }
    const unreadCounts = {};
    results.forEach(r => {
      unreadCounts[r._id] = r.count;
    });

    res.json({ success: true, unreadCounts });
  } catch (err) {
    console.error("Error fetching unread counts:", err);
    res.status(500).json({ success: false, message: "Error fetching unread counts" });
  }
});

// ─────────────────────────────────────────────────────────────
// GET /api/parent/messages/:parentId/:workerId
//
// Fetches the full conversation between a parent and a worker,
// then marks all UNREAD messages sent BY THE WORKER as read = true.
//
// Why? When the parent opens this conversation, they are reading
// the worker's messages, so those get marked as read automatically.
// ─────────────────────────────────────────────────────────────
router.get("/messages/:parentId/:workerId", async (req, res) => {
  const { parentId, workerId } = req.params;

  try {
    // 1. Fetch all messages in this conversation (both directions)
    const messages = await Message.find({
      $or: [
        // Parent sent to worker: conversationId=workerId, senderId=parentId
        { conversationId: workerId, senderId: parentId },

        // Worker sent to parent: conversationId=parentId, senderId=workerId
        { conversationId: parentId, senderId: workerId }
      ]
    }).sort({ timestamp: 1 });

    // 2. Mark all unread WORKER→PARENT messages as read (parent is now viewing them)
    //    We do this as a background operation — we don't wait for it to finish
    //    before sending the response, keeping the API fast.
    Message.updateMany(
      {
        conversationId: parentId, // worker addressed these to the parent
        senderId: workerId,       // sent by the worker
        read: false               // only update those not yet read
      },
      { $set: { read: true } }
    ).catch(err => console.error("Error marking messages as read:", err));

    res.json({ success: true, messages });
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ success: false, message: "Error fetching history" });
  }
});

// ─────────────────────────────────────────────────────────────
// POST /api/parent/send-message
//
// Saves a new message from the parent to a worker.
// read defaults to false (set in the schema).
// ─────────────────────────────────────────────────────────────
router.post("/send-message", async (req, res) => {
  const { conversationId, senderId, text, timestamp } = req.body;

  try {
    const newMessage = new Message({
      conversationId, // Worker's ID (receiver)
      senderId,       // Parent's ID (sender)
      text,
      timestamp: timestamp || new Date()
      // read: false  <-- automatically set by schema default
    });

    await newMessage.save();
    res.status(201).json({ success: true, message: newMessage });
  } catch (err) {
    console.error("Database Error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error: Could not save message"
    });
  }
});




// GET /api/parent/profile/:parentId
router.get("/profile/:parentId", async (req, res) => {
  try {
    const parent = await Parent.findOne({ parentId: req.params.parentId });
    if (!parent) return res.status(404).json({ success: false, message: "Not found" });
    
    res.json({ success: true, parent });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});
router.get("/dashboard/:parentId", async (req, res) => {
  try {
    const parent = await Parent.findOne({ parentId: req.params.parentId });

    if (!parent) {
      return res.status(404).json({ success: false });
    }

    res.json({
      success: true,
      baby: parent.profileData?.baby,
      parent1: parent.profileData?.parent1,
      parent2: parent.profileData?.parent2
    });

  } catch (err) {
    res.status(500).json({ success: false });
  }
});

router.post("/update-profile", async (req, res) => {
  const { parentId, profileData } = req.body;

  try {
    const updatedParent = await Parent.findOneAndUpdate(
      { parentId: parentId },
      { $set: { profileData: profileData } },
      { new: true } // Returns the updated document
    );

    if (!updatedParent) {
      return res.status(404).json({ success: false, message: "Parent not found" });
    }

    res.json({ success: true, message: "Profile updated successfully", parent: updatedParent });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ success: false, message: "Server error during update" });
  }
});


// POST /parent/change-password
router.post("/change-password", async (req, res) => {
  const { parentId, password, newPassword } = req.body;

  try {
    const parent = await Parent.findOne({ parentId });
    
    // Validate current password (Plain text comparison)
    if (parent.password !== password) {
      return res.status(400).json({ success: false, message: "Current password incorrect" });
    }

    // UPDATE: Save exactly what the user typed without hashing
    parent.password = newPassword; 
    await parent.save();

    res.json({ success: true, message: "Password updated exactly as typed!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// GET: /api/parent/approved-notifications/:parentId
// GET: /api/parent/approved-notifications/:parentId
router.get('/approved-notifications/:parentId', async (req, res) => {
  try {
    const { parentId } = req.params;
    // We fetch and sort by createdAt so the newest notifications appear first
    const appointments = await Appointment.find({
      parentId: parentId,
      status: "Approved" 
    }).sort({ createdAt: -1 }); 

    res.status(200).json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH: /api/parent/mark-read/:id
router.patch('/mark-read/:id', async (req, res) => {
  try {
    await Appointment.findByIdAndUpdate(req.params.id, { readStatus: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});



// GET: /api/parent/vaccine-alerts/:parentId
router.get('/vaccine-alerts/:parentId', async (req, res) => {
  try {
    const { parentId } = req.params;
    // Fetch notifications for this parent
    const alerts = await AppointmentNotification.find({ recipientId: parentId })
      .sort({ createdAt: -1 }); // Latest first

    res.status(200).json({ success: true, alerts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH: Mark notification as read
router.patch('/mark-read/:id/:source', async (req, res) => {
  try {
    const { id, source } = req.params;

    if (source === 'reminder') {
      // Update the Vaccine Alert collection
      await AppointmentNotification.findByIdAndUpdate(id, { 
        status: 'Read', 
        readStatus: true 
      });
    } else {
      // Update the Appointment collection
      await Appointment.findByIdAndUpdate(id, { readStatus: true });
    }

    res.status(200).json({ success: true, message: "Marked as read" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET: /api/parent/unread-count/:parentId
router.get('/unread-count/:parentId', async (req, res) => {
  try {
    const { parentId } = req.params;

    // 1. ONLY count Approved appointments that are UNREAD
    const appUnreadCount = await Appointment.countDocuments({
      parentId: parentId,
      status: "Approved",
      readStatus: false // This filters out the "2 Read" notifications
    });

    // 2. ONLY count Vaccine Alerts that are UNREAD
    const alertUnreadCount = await AppointmentNotification.countDocuments({
      recipientId: parentId,
      status: "Unread" // This ensures only new alerts are counted
    });

    // The total should now be 1 based on your image
    const finalUnreadCount = appUnreadCount + alertUnreadCount;

    res.status(200).json({
      success: true,
      count: finalUnreadCount
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});
// PUT: /api/parent/update-baby/:parentId
// Updates baby details including photo
// PUT: /api/parent/update/:parentId
router.put("/update/:parentId", async (req, res) => {
  try {
    const { parentId } = req.params;
    const { profileData } = req.body;

    const updatedParent = await Parent.findOneAndUpdate(
      { parentId: parentId },
      { $set: { profileData: profileData } },
      { returnDocument: "after" }
    );

    if (!updatedParent) {
      return res.status(404).json({
        success: false,
        message: "Parent not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      baby: updatedParent.profileData.baby,
      parent1: updatedParent.profileData.parent1,
      parent2: updatedParent.profileData.parent2
    });

  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during update"
    });
  }
});

router.put(
  "/update-baby/:parentId",
  upload.single("photo"),
  async (req, res) => {
    try {
      const { parentId } = req.params;

      const parent = await Parent.findOne({ parentId });

      if (!parent) {
        return res.status(404).json({ success: false, message: "Parent not found" });
      }

      // Prepare update object
      const updateFields = {};

      // Update text fields if provided
      if (req.body.name) updateFields["profileData.baby.name"] = req.body.name;
      if (req.body.gender) updateFields["profileData.baby.gender"] = req.body.gender;
      if (req.body.birthWeight) updateFields["profileData.baby.birthWeight"] = req.body.birthWeight;
      if (req.body.weight) updateFields["profileData.baby.weight"] = req.body.weight;
      if (req.body.height) updateFields["profileData.baby.height"] = req.body.height;
      if (req.body.headCircumference) updateFields["profileData.baby.headCircumference"] = req.body.headCircumference;
      if (req.body.percentile) updateFields["profileData.baby.percentile"] = req.body.percentile;
      if (req.body.bloodGroup) updateFields["profileData.baby.bloodGroup"] = req.body.bloodGroup;

      // If new photo uploaded
      if (req.file) {
        updateFields["profileData.baby.photo"] = req.file.filename;
      }

      const updatedParent = await Parent.findOneAndUpdate(
        { parentId },
        { $set: updateFields },
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: "Baby profile updated successfully",
        baby: updatedParent.profileData.baby
      });

    } catch (err) {
      console.error("Baby Update Error:", err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);
router.put(
  "/parent/update/:parentId",
  upload.single("photo"),
  async (req, res) => {
    try {
      const { parentId } = req.params;

      if (!req.body.profileData) {
        return res.status(400).json({ message: "Profile data missing" });
      }

      const parsedData = JSON.parse(req.body.profileData);

      const parent = await Parent.findOne({ parentId });

      if (!parent) {
        return res.status(404).json({ message: "Parent not found" });
      }

      // Update fields
      parent.baby = parsedData.baby;
      parent.parent1 = parsedData.parent1;
      parent.parent2 = parsedData.parent2;

      if (req.file) {
        parent.baby.photo = req.file.filename;
      }

      await parent.save();

      res.json({
        message: "Profile updated successfully",
        updatedProfile: parent,
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Server error while updating profile",
        error: error.message,
      });
    }
  }
);

module.exports = router;
// ================= UPDATE PROFILE =================
router.put("/update/:id", upload.single("photo"), async (req, res) => {
  try {
    const profileData = JSON.parse(req.body.profileData);

    if (req.file) {
      profileData.baby.photo = req.file.filename;
    }

    const updatedParent = await Parent.findByIdAndUpdate(
      req.params.id,
      profileData,
      { new: true }
    );

    res.json({
      message: "Updated successfully",
      updatedParent,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;