// Keeps track of running cron tasks for notifications stored in MongoDB,
// so deleting a notification also stops its scheduled job immediately.
const node_cron = require("node-cron");

const jobs = new Map();

// destroy() stops the task AND removes it from node-cron's internal list
const killTask = (task) => {
  if (!task) return;
  if (typeof task.destroy === "function") task.destroy();
  else task.stop();
};

function registerJob(notificationId, task) {
  if (!notificationId || !task) return;
  const key = String(notificationId);
  const existing = jobs.get(key);
  if (existing && existing !== task) killTask(existing);
  jobs.set(key, task);
}

function stopJob(notificationId) {
  const key = String(notificationId);
  const task = jobs.get(key);
  if (!task) return false;
  killTask(task);
  jobs.delete(key);
  return true;
}

// Stops every cron task in the process (weekly + one-time) and clears the registry.
function stopAllJobs() {
  const tasks = [...node_cron.getTasks().values()];
  tasks.forEach(killTask);
  jobs.clear();
  return tasks.length;
}

module.exports = { registerJob, stopJob, stopAllJobs };
