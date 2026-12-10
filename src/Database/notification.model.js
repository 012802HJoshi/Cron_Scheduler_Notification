const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  projectid: {
    type: String,
    required: true,
  },
  project: {
    type: String,
    required: true,
  },
  timezone: {
    type: String,
    required: true,
  },
  cronString: {             
    type: String,
    required: true,
  },
  message: {
    type: mongoose.Schema.Types.Mixed,   
    required: true,
  },
  // Weekly rotation: one entry per week, in order (each a JSON string like `message`).
  // Week N after rotationStart sends messages[N % messages.length]. Absent = single message.
  messages: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined,
  },
  // "YYYY-MM-DD" in the notification's own timezone: week 1 of the rotation.
  // Nothing is sent before this date.
  rotationStart: {
    type: String,
  },
}, { timestamps: true }); 

module.exports = mongoose.model("Notification", NotificationSchema);
