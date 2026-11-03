const Notification = require("../Database/notification.model");
const { stopJob } = require("../Scheduler/jobRegistry");

const getAllNotification = async(req,res)=>{
   const  allNotifications = await Notification.find();
   res.status(200).json({allNotifications});
}

const deleteNotification = async (req, res) => {
  try {
    const { notification_id } = req.body || {};

    if (!notification_id) {
      return res.status(400).json({ error: "notification_id is required" });
    }

    const deleted = await Notification.findByIdAndDelete(notification_id);

    if (!deleted) {
      return res.status(404).json({ error: "Notification not found" });
    }

    // Stop the running cron job so it doesn't keep firing until the next restart
    const jobStopped = stopJob(notification_id);

    return res.status(200).json({ message: "Notification deleted successfully", deleted, jobStopped });
  } catch (error) {
    return res.status(500).json({ error: "Delete failed", details: error.message });
  }
};

module.exports = {
  getAllNotification,
  deleteNotification
};


