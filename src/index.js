const bodyParser = require('body-parser');
const express = require('express');
const axios = require('axios');
const { JWT } = require('google-auth-library');
const node_cron = require("node-cron");
const dotenv = require("dotenv");
const cors = require('cors');
const mongoose = require('mongoose');
const { WebClient, LogLevel } = require("@slack/web-api");

const Notification = require("./Database/notification.model");
const { getAllNotification, deleteNotification } = require("./Controller/notification.controller");
const { emailPusher } = require("./Controller/email.controller");
const { registerJob, stopAllJobs } = require("./Scheduler/jobRegistry");

const port = 2025;
const app = express();
dotenv.config();
app.use(bodyParser.json());


app.use(cors({
  origin: ['https://dashboardnotification.web.app', "http://localhost:5173"],
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
}));

app.get("/all-notification", getAllNotification);
app.post("/email", emailPusher);
app.delete("/delete-notification", deleteNotification);

const token = process.env.BOT_TOKEN;
const mongourl = process.env.MONGOURL;


const gallaree = {
  type: "service_account",
  project_id: process.env.GALLAREE_PROJECT_ID,
  private_key_id: process.env.GALLAREE_PRIVATE_KEY_ID,
  private_key: process.env.GALLAREE_PRIVATE_KEY,
  client_email: process.env.GALLAREE_CLIENT_EMAIL,
  client_id: process.env.GALLAREE_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.GALLAREE_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const gps = {
  type: "service_account",
  project_id: process.env.GPS_PROJECT_ID,
  private_key_id: process.env.GPS_PRIVATE_KEY_ID,
  private_key: process.env.GPS_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.GPS_CLIENT_EMAIL,
  client_id: process.env.GPS_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.GPS_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const filemanager = {
  type: "service_account",
  project_id: process.env.FILE_MANAGER_PROJECT_ID,
  private_key_id: process.env.FILE_MANAGER_PRIVATE_KEY_ID,
  private_key: process.env.FILE_MANAGER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.FILE_MANAGER_CLIENT_EMAIL,
  client_id: process.env.FILE_MANAGER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.FILE_MANAGER_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const videoplayer = {
  type: "service_account",
  project_id: process.env.VIDEO_PLAYER_PROJECT_ID,
  private_key_id: process.env.VIDEO_PLAYER_PRIVATE_KEY_ID,
  private_key: process.env.VIDEO_PLAYER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.VIDEO_PLAYER_CLIENT_EMAIL,
  client_id: process.env.VIDEO_PLAYER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.VIDEO_PLAYER_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const ZxFileManager = {
  type: "service_account",
  project_id: process.env.ZX_FILE_MANAGER_PROJECT_ID,
  private_key_id: process.env.ZX_FILE_MANAGER_PRIVATE_KEY_ID,
  private_key: process.env.ZX_FILE_MANAGER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.ZX_FILE_MANAGER_CLIENT_EMAIL,
  client_id: process.env.ZX_FILE_MANAGER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.ZX_FILE_MANAGER_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const LightVideoPlayer = {
  type: "service_account",
  project_id: process.env.LIGHT_VIDEO_PLAYER_PROJECT_ID,
  private_key_id: process.env.LIGHT_VIDEO_PLAYER_PRIVATE_KEY_ID,
  private_key: process.env.LIGHT_VIDEO_PLAYER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.LIGHT_VIDEO_PLAYER_CLIENT_EMAIL,
  client_id: process.env.LIGHT_VIDEO_PLAYER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.LIGHT_VIDEO_PLAYER_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const MusicPlayer = {
  type: "service_account",
  project_id: process.env.MUSIC_PLAYER_PROJECT_ID,
  private_key_id: process.env.MUSIC_PLAYER_PRIVATE_KEY_ID,
  private_key: process.env.MUSIC_PLAYER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.MUSIC_PLAYER_CLIENT_EMAIL,
  client_id: process.env.MUSIC_PLAYER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.MUSIC_PLAYER_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const vpn = {
  type: "service_account",
  project_id: process.env.VPN_PROJECT_ID,
  private_key_id: process.env.VPN_PRIVATE_KEY_ID,
  private_key: process.env.VPN_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.VPN_CLIENT_EMAIL,
  client_id: process.env.VPN_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.VPN_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const collagemaker = {
  type: "service_account",
  project_id: process.env.PHOTO_EDITOR_PROJECT_ID,
  private_key_id: process.env.PHOTO_EDITOR_PRIVATE_KEY_ID,
  private_key: process.env.PHOTO_EDITOR_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.PHOTO_EDITOR_CLIENT_EMAIL,
  client_id: process.env.PHOTO_EDITOR_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.PHOTO_EDITOR_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const hdx = {
  type: "service_account",
  project_id: process.env.HDX_PROJECT_ID,
  private_key_id: process.env.HDX_PRIVATE_KEY_ID,
  private_key: process.env.HDX_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.HDX_CLIENT_EMAIL,
  client_id: process.env.HDX_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.HDX_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const cast = {
  type: "service_account",
  project_id: process.env.CAST_PROJECT_ID,
  private_key_id: process.env.CAST_PRIVATE_KEY_ID,
  private_key: process.env.CAST_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.CAST_CLIENT_EMAIL,
  client_id: process.env.CAST_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.HDX_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const mp3 = {
  type: "service_account",
  project_id: process.env.MP3_PROJECT_ID,
  private_key_id: process.env.MP3_PRIVATE_KEY_ID,
  private_key: process.env.MP3_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.MP3_CLIENT_EMAIL,
  client_id: process.env.MP3_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.HDX_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const hd_downloader = {
  type: "service_account",
  project_id: process.env.HD_DOWNLOADER_PROJECT_ID,
  private_key_id: process.env.HD_DOWNLOADER_PRIVATE_KEY_ID,
  private_key: process.env.HD_DOWNLOADER_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.HD_DOWNLOADER_CLIENT_EMAIL,
  client_id: process.env.HD_DOWNLOADER_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.HDX_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const gallery = {
  type: "service_account",
  project_id: process.env.GALLERY_PROJECT_ID,
  private_key_id: process.env.GALLERY_PRIVATE_KEY_ID,
  private_key: process.env.GALLERY_PRIVATE_KEY, // Fix new line issue
  client_email: process.env.GALLERY_CLIENT_EMAIL,
  client_id: process.env.GALLERY_CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.HDX_CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
}

const projects = {
  filemanager,
  videoplayer,
  ZxFileManager,
  LightVideoPlayer,
  MusicPlayer,
  vpn,
  collagemaker,
  hdx,
  cast,
  mp3,
  hd_downloader,
  gallery,
  gallaree,
  gps
};


async function db_connection(mongourl) {
  mongoose.connect(mongourl)
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.log(err))
}

function normalizeServiceAccount(project) {
  if (!project || !project.client_email || !project.private_key) {
    throw new Error("Missing Firebase service account credentials.");
  }

  return {
    client_email: project.client_email.trim(),
    private_key: project.private_key.replace(/\\n/g, "\n").trim(),
  };
}

async function getAccessToken(project) {
  try {
    const { client_email, private_key } = normalizeServiceAccount(project);
    const client = new JWT({
      email: client_email,
      key: private_key,
      scopes: ["https://www.googleapis.com/auth/firebase.messaging"],
    });
    const { token } = await client.getAccessToken();

    if (!token) {
      throw new Error("Google auth did not return an access token.");
    }

    return token;
  } catch (error) {
    console.error('🚫 \x1b[32m Error getting token: \x1b[0m', error);
    throw error;
  }
}

const slackClient = new WebClient(token, {
  logLevel: LogLevel.DEBUG
});

async function sendSlackMessage(channel, text) {
  try {
    await slackClient.chat.postMessage({
      channel,
      text,
    });
  } catch (err) {
    console.error("⚠️ Failed to send Slack message:", err);
  }
}

function isTokenRequest(message, body) {
  if (body && typeof body.token === "string" && body.token.trim().length > 0) return true;
  if (!message) return false;
  if (typeof message === "object" && message !== null) {
    if (typeof message.token === "string" && message.token.trim().length > 0) return true;
    if (message.token && typeof message.token !== "string") return true;
  }
  if (typeof message === "string") {
    try {
      const parsed = JSON.parse(message);
      if (parsed && typeof parsed === "object") {
        if (typeof parsed.token === "string" && parsed.token.trim().length > 0) return true;
        if (parsed.token && typeof parsed.token !== "string") return true;
      }
    } catch (e) {
      // not JSON string
    }
  }
  return false;
}

// ---- Multi-topic support ----
// FCM v1 accepts a single `topic`, or a `condition` combining up to 5 topics.
const MAX_TOPICS_PER_CONDITION = 5;
const TOPIC_NAME_REGEX = /^[a-zA-Z0-9\-_.~%]+$/;

function normalizeTopics(rawTopics) {
  if (rawTopics === undefined || rawTopics === null || rawTopics === "") return [];
  const list = Array.isArray(rawTopics) ? rawTopics : String(rawTopics).split(",");
  const cleaned = list
    .map((t) => String(t).trim().replace(/^\/topics\//, ""))
    .filter((t) => t.length > 0);
  return [...new Set(cleaned)];
}

// Turns `topics` (from the body or message) into `message.topic` or `message.condition`.
// Returns { message, topics } or throws an Error with a user-facing message.
function applyTopicsToMessage(message, bodyTopics) {
  if (!message || typeof message !== "object") return { message, topics: [] };

  const msg = { ...message };
  const raw = bodyTopics !== undefined ? bodyTopics : msg.topics;
  delete msg.topics;

  const topics = normalizeTopics(raw);
  if (topics.length === 0) {
    return { message: msg, topics: msg.topic ? [msg.topic] : [] };
  }

  const invalid = topics.filter((t) => !TOPIC_NAME_REGEX.test(t));
  if (invalid.length > 0) {
    throw new Error(`Invalid topic name(s): ${invalid.join(", ")}`);
  }
  if (topics.length > MAX_TOPICS_PER_CONDITION) {
    throw new Error(`You can select at most ${MAX_TOPICS_PER_CONDITION} topics per notification.`);
  }
  if (msg.token) {
    throw new Error("Send either a token or topics, not both.");
  }

  delete msg.topic;
  delete msg.condition;
  if (topics.length === 1) {
    msg.topic = topics[0];
  } else {
    // OR: every device subscribed to at least one topic gets it once.
    msg.condition = topics.map((t) => `'${t}' in topics`).join(" || ");
  }
  return { message: msg, topics };
}

// ======================================================================
// Shared by date and weekly notifications
// ======================================================================

const tagFor = (isToken) => (isToken ? "[test]:" : "[Server]:");

// "sec min hour day month weekday" from the dashboard's scheduler object.
const buildCronString = (scheduler) =>
  `0 ${scheduler?.minute ?? '*'} ${scheduler?.hour ?? '*'} ${scheduler?.day ?? '*'} ${scheduler?.month ?? '*'} ${scheduler?.week ?? '*'}`;

// Sends one FCM message and reports the result to Slack. `label` is appended to
// the success message (e.g. " (content 2/4)" for a weekly rotation).
async function sendFcm({ project, projectid, message, timezone, tag, label = "" }) {
  const url = `https://fcm.googleapis.com/v1/projects/${projectid}/messages:send`;
  try {
    const accessToken = await getAccessToken(projects[project]);

    const response = await axios.post(
      url,
      { message },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 200) {
      console.log("✅ Notification sent");
      await sendSlackMessage(
        "C092NBGSRLY",
        `${tag} ✅ Notification sent successfully for *${project}*${label} at ${new Date().toLocaleString("en-IN", { timeZone: timezone })}`
      );
    }
  } catch (error) {
    console.error("❌ Scheduler execution error:", error);

    await sendSlackMessage(
      "C092NBGSRLY",
      `${tag} ❌ Error sending scheduled notification for *${project}*: ${error.message}`
    );
  }
}

const badRequest = (res, msg, extra = {}) => res.status(400).json({ error: msg, message: msg, ...extra });

// ======================================================================
// Date notifications (week = false): one cron job, one message, not saved
// ======================================================================

function scheduleDateJob({ cronString, project, projectid, message, timezone, isToken }) {
  const tag = tagFor(isToken);
  return node_cron.schedule(
    cronString,
    () => sendFcm({ project, projectid, message, timezone, tag }),
    { scheduled: true, timezone }
  );
}

async function handleDateNotification(req, res) {
  const { projectid, scheduler, timezone, project } = req.body;

  let message;
  let topics;
  try {
    ({ message, topics } = applyTopicsToMessage(req.body.message, req.body.topics));
  } catch (error) {
    return badRequest(res, error.message);
  }

  const cronString = buildCronString(scheduler);

  if (!projects[project]) {
    return res.status(400).json({ error: "Invalid project name." });
  }

  try {
    await getAccessToken(projects[project]);
  } catch (error) {
    return res.status(400).json({ error: "FCM Token fetch failed.", details: error });
  }

  const isToken = isTokenRequest(message, req.body);
  const tag = tagFor(isToken);

  scheduleDateJob({ cronString, project, projectid, message, timezone, isToken });

  await sendSlackMessage(
    "C092NBGSRLY",
    `${tag}  Scheduled *${project}*${topics.length ? ` for topic(s): ${topics.join(", ")}` : ""}`
  );

  res.status(200).json({
    status: 200,
    message: "Scheduler started",
    data: { cronString, project, timezone, topics, condition: message?.condition },
  });
}

// ======================================================================
// Weekly notifications (week = true): saved to MongoDB, restored on restart,
// and can rotate through several contents (`messages`), one per week.
// Week 1 starts on `rotationStart` (YYYY-MM-DD in the notification's timezone);
// each later week sends the next content, and after the last one it starts over.
// ======================================================================

const ROTATION_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_ROTATION_MESSAGES = 52;

function isValidRotationDate(value) {
  if (typeof value !== "string" || !ROTATION_DATE_REGEX.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

// Today's calendar date in `timezone`, as YYYY-MM-DD.
function todayInZone(timezone, now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function daysBetween(fromYmd, toYmd) {
  const toUtc = (ymd) => {
    const [y, m, d] = ymd.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(toYmd) - toUtc(fromYmd)) / 86400000);
}

// Picks what to send right now. Returns { skip, reason } or { message, index, total }.
function pickRotationMessage(fallbackMessage, rotation, timezone, now = new Date()) {
  const messages = Array.isArray(rotation?.messages) ? rotation.messages : null;
  const start = rotation?.start;

  if (start) {
    const days = daysBetween(start, todayInZone(timezone, now));
    if (days < 0) return { skip: true, reason: `rotation starts on ${start}` };
    if (messages && messages.length > 1) {
      const index = Math.floor(days / 7) % messages.length;
      return { message: messages[index], index, total: messages.length };
    }
  }
  return { message: fallbackMessage, index: 0, total: 1 };
}

const parseStoredMessage = (value, id) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch (e) {
    console.error(`❌ Failed to parse message JSON from DB for ${id}`);
    return value;
  }
};

function scheduleWeeklyJob({ cronString, project, projectid, message, messages, rotationStart, timezone, isToken }) {
  const tag = tagFor(isToken);
  const rotation = { messages, start: rotationStart };
  return node_cron.schedule(
    cronString,
    async () => {
      const pick = pickRotationMessage(message, rotation, timezone);
      if (pick.skip) {
        console.log(`⏭️ Skipped ${project}: ${pick.reason}`);
        return;
      }
      const label = pick.total > 1 ? ` (content ${pick.index + 1}/${pick.total})` : "";
      await sendFcm({ project, projectid, message: pick.message, timezone, tag, label });
    },
    { scheduled: true, timezone }
  );
}

async function handleWeeklyNotification(req, res) {
  const { projectid, scheduler, timezone, project } = req.body;

  // Optional rotation: `messages` (one per week, in order) + `rotation_start` (YYYY-MM-DD).
  const rawMessages = req.body.messages;
  const rotationStart = req.body.rotation_start ? String(req.body.rotation_start).trim() : null;
  if (rawMessages !== undefined) {
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return badRequest(res, "messages must be a non-empty array.");
    }
    if (rawMessages.length > MAX_ROTATION_MESSAGES) {
      return badRequest(res, `At most ${MAX_ROTATION_MESSAGES} rotating contents are allowed.`);
    }
    if (rawMessages.length > 1 && !rotationStart) {
      return badRequest(res, "rotation_start (YYYY-MM-DD) is required when there is more than one content.");
    }
  }
  if (rotationStart && !isValidRotationDate(rotationStart)) {
    return badRequest(res, `rotation_start "${rotationStart}" must be a real date in YYYY-MM-DD format.`);
  }

  let message;
  let topics;
  let messages = null;
  try {
    if (Array.isArray(rawMessages)) {
      messages = rawMessages.map((m) => applyTopicsToMessage(m, req.body.topics).message);
      ({ topics } = applyTopicsToMessage(rawMessages[0], req.body.topics));
      message = messages[0];
    } else {
      ({ message, topics } = applyTopicsToMessage(req.body.message, req.body.topics));
    }
  } catch (error) {
    return badRequest(res, error.message);
  }

  const cronString = buildCronString(scheduler);

  if (!projects[project]) {
    return res.status(400).json({ error: "Invalid project name." });
  }

  try {
    await getAccessToken(projects[project]);
  } catch (error) {
    return res.status(400).json({ error: "FCM Token fetch failed.", details: error });
  }

  let savedNotification;
  try {
    savedNotification = await new Notification({
      projectid,
      project,
      timezone,
      cronString,
      message: JSON.stringify(message),
      ...(messages && messages.length > 1 ? { messages: messages.map((m) => JSON.stringify(m)) } : {}),
      ...(rotationStart ? { rotationStart } : {}),
    }).save();
  } catch (error) {
    return res.status(500).json({ error: "DB Save Failed", details: error });
  }

  const isToken = isTokenRequest(message, req.body);
  const tag = tagFor(isToken);

  const task = scheduleWeeklyJob({ cronString, project, projectid, message, messages, rotationStart, timezone, isToken });
  registerJob(savedNotification._id, task);

  await sendSlackMessage(
    "C092NBGSRLY",
    `${tag}  Scheduled weekly *${project}*${topics.length ? ` for topic(s): ${topics.join(", ")}` : ""}${messages && messages.length > 1 ? ` — rotating ${messages.length} contents from ${rotationStart}` : ""
    }`
  );

  res.status(200).json({
    status: 200,
    message: "Scheduler started",
    data: {
      cronString,
      project,
      timezone,
      topics,
      condition: message?.condition,
      contents: messages ? messages.length : 1,
      rotationStart,
    },
  });
}

app.get('/', (req, res) => {
  res.status(200).send('TimeZone Notification Server developed and CI/CDed by Harshit Joshi !!! V0.1');
});

// One URL for both kinds; `week` decides which handler runs.
app.post("/notification-Scheduler", (req, res) => {
  const isWeekly = req.body?.week === true || req.body?.week === "true";
  if (!isWeekly && req.body?.messages !== undefined) {
    return badRequest(res, "Rotating contents (messages) only work for weekly notifications.");
  }
  return isWeekly ? handleWeeklyNotification(req, res) : handleDateNotification(req, res);
});

// ======================================================================
// Update a weekly notification: PATCH /update-notification
// Everything in MongoDB is weekly, so this is weekly-only by design.
//
// Body (notification_id + at least one change):
//   messages:        [ {...}, {...} ]  replace ALL contents (new rotation list, in week order)
//   content_number:  3, message: {...} replace ONE content (1-based)
//   message:         {...}             replace the content of a single-content notification
//   rotation_start:  "YYYY-MM-DD"      move week 1 ("" / null removes it; only for 1 content)
//   scheduler:       { minute, hour, week }  any of them; day/month stay "*"
//   timezone:        "Asia/Kolkata"
//   topics:          ["a", "b"]        re-target every content
//
// The change is saved to MongoDB first and the running job is then replaced from
// the saved values, so a server restart / reset loads exactly the updated version.
// Rotation position is never stored, only rotationStart, so nothing resets.
// ======================================================================

const TARGET_KEYS = ["topic", "condition", "token"];

// Keeps who-receives-it (topic / condition / token) from the old content on new content.
function copyTargeting(from, to) {
  const out = { ...(to || {}) };
  TARGET_KEYS.forEach((k) => delete out[k]);
  TARGET_KEYS.forEach((k) => {
    if (from && from[k] !== undefined) out[k] = from[k];
  });
  return out;
}

const isValidTimezone = (tz) => {
  if (typeof tz !== "string" || !tz.trim()) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};

async function handleWeeklyUpdate(req, res) {
  const body = req.body || {};
  const { notification_id } = body;
  if (!notification_id) return badRequest(res, "notification_id is required");

  let doc;
  try {
    doc = await Notification.findById(notification_id);
  } catch (error) {
    return badRequest(res, `Invalid notification_id: ${error.message}`);
  }
  if (!doc) return res.status(404).json({ error: "Notification not found", message: "Notification not found" });

  // Current state from the DB.
  let contents =
    Array.isArray(doc.messages) && doc.messages.length > 0
      ? doc.messages.map((m) => parseStoredMessage(m, doc._id))
      : [parseStoredMessage(doc.message, doc._id)];
  let rotationStart = doc.rotationStart || null;
  let cronString = doc.cronString;
  let timezone = doc.timezone;
  const changed = [];

  // ---- contents ----
  if (body.messages !== undefined && body.content_number !== undefined) {
    return badRequest(res, "Send either messages (replace all) or content_number + message (replace one), not both.");
  }
  if (body.messages !== undefined) {
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return badRequest(res, "messages must be a non-empty array.");
    }
    if (body.messages.length > MAX_ROTATION_MESSAGES) {
      return badRequest(res, `At most ${MAX_ROTATION_MESSAGES} rotating contents are allowed.`);
    }
    if (body.messages.some((m) => !m || typeof m !== "object")) {
      return badRequest(res, "Every item in messages must be an object like { data: { data: \"...\" } }.");
    }
    const targeting = contents[0];
    contents = body.messages.map((m) => copyTargeting(targeting, m));
    changed.push(`messages (${contents.length})`);
  } else if (body.content_number !== undefined) {
    const n = Number(body.content_number);
    if (!Number.isInteger(n) || n < 1 || n > contents.length) {
      return badRequest(res, `content_number must be between 1 and ${contents.length}.`);
    }
    if (!body.message || typeof body.message !== "object") {
      return badRequest(res, "message (an object) is required with content_number.");
    }
    contents[n - 1] = copyTargeting(contents[n - 1], body.message);
    changed.push(`content ${n}`);
  } else if (body.message !== undefined) {
    if (contents.length > 1) {
      return badRequest(res, `This notification rotates ${contents.length} contents — send content_number with message, or messages to replace all.`);
    }
    if (!body.message || typeof body.message !== "object") return badRequest(res, "message must be an object.");
    contents[0] = copyTargeting(contents[0], body.message);
    changed.push("content 1");
  }

  // ---- topics (applies to every content) ----
  if (body.topics !== undefined) {
    if (normalizeTopics(body.topics).length === 0) return badRequest(res, "topics can't be empty.");
    try {
      contents = contents.map((m) => {
        const stripped = { ...m };
        TARGET_KEYS.forEach((k) => delete stripped[k]);
        return applyTopicsToMessage(stripped, body.topics).message;
      });
    } catch (error) {
      return badRequest(res, error.message);
    }
    changed.push("topics");
  }

  // ---- schedule (merged with the current one, so { hour: "21" } only changes the hour) ----
  if (body.scheduler !== undefined) {
    const s = body.scheduler || {};
    if ((s.day !== undefined && s.day !== "*") || (s.month !== undefined && s.month !== "*")) {
      return badRequest(res, "A weekly notification keeps day and month as \"*\" — set the weekday in scheduler.week.");
    }
    const [, curMinute, curHour, , , curWeek] = cronString.trim().split(/\s+/);
    const minute = String(s.minute ?? curMinute);
    const hour = String(s.hour ?? curHour);
    const week = String(s.week ?? curWeek);
    if (!/^\d{1,2}$/.test(minute) || Number(minute) > 59) return badRequest(res, `scheduler.minute "${minute}" must be 0–59.`);
    if (!/^\d{1,2}$/.test(hour) || Number(hour) > 23) return badRequest(res, `scheduler.hour "${hour}" must be 0–23.`);
    if (!/^[0-6](,[0-6])*$/.test(week)) return badRequest(res, `scheduler.week "${week}" must be 0–6 (0 = Sunday), e.g. "1" or "1,4".`);
    const next = buildCronString({ minute, hour, day: "*", month: "*", week });
    if (!node_cron.validate(next)) return badRequest(res, `Invalid schedule: ${next}`);
    cronString = next;
    changed.push("scheduler");
  }

  if (body.timezone !== undefined) {
    if (!isValidTimezone(body.timezone)) return badRequest(res, `Unknown timezone "${body.timezone}".`);
    timezone = body.timezone.trim();
    changed.push("timezone");
  }

  if (body.rotation_start !== undefined) {
    if (body.rotation_start === null || body.rotation_start === "") {
      rotationStart = null;
    } else {
      const v = String(body.rotation_start).trim();
      if (!isValidRotationDate(v)) return badRequest(res, `rotation_start "${v}" must be a real date in YYYY-MM-DD format.`);
      rotationStart = v;
    }
    changed.push("rotation_start");
  }

  if (changed.length === 0) {
    return badRequest(res, "Nothing to update — send messages, content_number + message, message, rotation_start, scheduler, timezone or topics.");
  }
  if (contents.length > 1 && !rotationStart) {
    return badRequest(res, "rotation_start (YYYY-MM-DD) is required when there is more than one content.");
  }

  // 1) Save. MongoDB is the source of truth: startup and /restart-notifications load from it.
  const update = { $set: { message: JSON.stringify(contents[0]), cronString, timezone }, $unset: {} };
  if (contents.length > 1) update.$set.messages = contents.map((m) => JSON.stringify(m));
  else update.$unset.messages = 1;
  if (rotationStart) update.$set.rotationStart = rotationStart;
  else update.$unset.rotationStart = 1;
  if (Object.keys(update.$unset).length === 0) delete update.$unset;

  let saved;
  try {
    saved = await Notification.findByIdAndUpdate(notification_id, update, { new: true });
  } catch (error) {
    return res.status(500).json({ error: "DB Update Failed", details: error.message });
  }
  if (!saved) return res.status(404).json({ error: "Notification not found", message: "Notification not found" });

  // 2) Replace the running job with one built from the saved values (registerJob stops the old one).
  const rotationMessages = contents.length > 1 ? contents : null;
  const task = scheduleWeeklyJob({
    cronString,
    project: doc.project,
    projectid: doc.projectid,
    message: contents[0],
    messages: rotationMessages,
    rotationStart,
    timezone,
    isToken: isTokenRequest(contents[0]),
  });
  registerJob(doc._id, task);

  const thisWeek = pickRotationMessage(contents[0], { messages: rotationMessages, start: rotationStart }, timezone);
  const thisWeekLabel = thisWeek.skip ? `not started yet (starts ${rotationStart})` : `content ${thisWeek.index + 1}/${thisWeek.total}`;

  await sendSlackMessage(
    "C092NBGSRLY",
    `[Server]: ✏️ Updated weekly *${doc.project}* (${changed.join(", ")}) — this week: ${thisWeekLabel}`
  );

  return res.status(200).json({
    message: "Notification updated",
    changed,
    data: {
      notification_id: String(doc._id),
      cronString,
      timezone,
      contents: contents.length,
      rotationStart,
      thisWeek: thisWeekLabel,
    },
  });
}

app.patch("/update-notification", handleWeeklyUpdate);


app.listen(port, async () => {
  db_connection(mongourl);
  console.log(`⚡️ \x1b[43m [server]: Server is Fired Up at http://localhost:${port} \x1b[0m`);
});

// Schedules every weekly notification stored in MongoDB. Returns how many were loaded.
async function loadWeeklyJobsFromDb() {
  const all = await Notification.find();

  for (const n of all) {
    const parsedMessage = parseStoredMessage(n.message, n._id);
    const storedMessages = Array.isArray(n.messages) && n.messages.length > 0
      ? n.messages.map((m) => parseStoredMessage(m, n._id))
      : null;

    const task = scheduleWeeklyJob({
      cronString: n.cronString,
      project: n.project,
      projectid: n.projectid,
      message: parsedMessage,
      messages: storedMessages,
      rotationStart: n.rotationStart || null,
      timezone: n.timezone,
      isToken: isTokenRequest(parsedMessage),
    });
    registerJob(n._id, task);
  }

  return all.length;
}

// Soft reset: stop every running cron job (weekly + one-time) and reload weekly ones from MongoDB.
let isResetting = false;
app.post("/restart-notifications", async (req, res) => {
  if (isResetting) {
    return res.status(409).json({ error: "A reset is already in progress. Try again in a moment." });
  }
  isResetting = true;

  try {
    const stopped = stopAllJobs();
    console.log(`🔄 Reset: stopped ${stopped} cron jobs`);

    const restored = await loadWeeklyJobsFromDb();
    console.log(`📌 Reset: restored ${restored} weekly cron jobs`);

    await sendSlackMessage(
      "C092NBGSRLY",
      `[Server]: 🔄 Notifications reset — stopped ${stopped} job(s), restored ${restored} weekly job(s) from DB`
    );

    return res.status(200).json({
      message: "Notifications reset successfully",
      stopped,
      restored,
    });
  } catch (error) {
    console.error("❌ Reset failed:", error);
    await sendSlackMessage("C092NBGSRLY", `[Server]: ❌ Notification reset failed: ${error.message}`);
    return res.status(500).json({ error: "Reset failed", details: error.message });
  } finally {
    isResetting = false;
  }
});

(async function init() {
  console.log("🚀 Restoring saved cron jobs...");
  const startedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  try {
    const restored = await loadWeeklyJobsFromDb();
    console.log(`📌 Restored ${restored} cron jobs`);

    await sendSlackMessage(
      "C092NBGSRLY",
      `[Server]: 🚀 Notification server restarted at ${startedAt} IST — restored ${restored} weekly job(s) from DB`
    );
  } catch (error) {
    console.error("❌ Failed to restore cron jobs on startup:", error);
    await sendSlackMessage(
      "C092NBGSRLY",
      `[Server]: ⚠️ Notification server restarted at ${startedAt} IST but failed to restore weekly jobs: ${error.message}`
    );
  }
})();
