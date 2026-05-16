const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  // Stores the Parent's ID when parent sends, or Parent's ID (receiver) when worker sends
  conversationId: {
    type: String,
    required: true,
    index: true
  },
  // ID of whoever sent the message (Parent ID or PHC Worker ID)
  senderId: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  // Supports audio/video call requirement
  messageType: {
    type: String,
    enum: ['text', 'audio_call', 'video_call'],
    default: 'text'
  },
  // NEW: Read status — false by default for ALL messages (both parent and worker)
  // - When a PARENT sends: read = false (worker hasn't read it yet)
  // - When a WORKER sends: read = false (parent hasn't read it yet)
  // - When the PARENT opens the chat with the worker: all messages with
  //   senderId === workerId get marked read = true
  read: {
    type: Boolean,
    default: false,
    index: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Compound index to quickly fetch messages between a specific parent and worker
messageSchema.index({ conversationId: 1, timestamp: 1 });
messageSchema.index({ conversationId: 1, read: 1 }); // NEW: for fast unread count queries

module.exports = mongoose.model('messages', messageSchema);