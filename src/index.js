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
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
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

async function Scheduler(cronString, project, projectid, message, timezone, isTokenOverride) {
  const isToken = isTokenOverride !== undefined ? Boolean(isTokenOverride) : isTokenRequest(message);
  const tag = isToken ? "[test]:" : "[Server]:";
  const url = `https://fcm.googleapis.com/v1/projects/${projectid}/messages:send`;
  return node_cron.schedule(
    cronString,
    async () => {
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
            `${tag} ✅ Notification sent successfully for *${project}* at ${new Date().toLocaleString("en-IN", { timeZone: timezone })}`
          );
        }
      } catch (error) {
        console.error("❌ Scheduler execution error:", error);

        await sendSlackMessage(
          "C092NBGSRLY",
          `${tag} ❌ Error sending scheduled notification for *${project}*: ${error.message}`
        );
      }
    },
    {
      scheduled: true,
      timezone: timezone,
    }
  );
}


app.get('/', (req, res) => {
  res.status(200).send('TimeZone Notification Server developed and CI/CDed by Harshit Joshi !!! V0.1');
});

app.post("/notification-Scheduler", async (req, res) => {
  const { projectid, scheduler, timezone, project, week } = req.body;

  let message;
  let topics;
  try {
    ({ message, topics } = applyTopicsToMessage(req.body.message, req.body.topics));
  } catch (error) {
    return res.status(400).json({ error: error.message, message: error.message });
  }

  const cronString = `0 ${scheduler?.minute ?? '*'} ${scheduler?.hour ?? '*'} ${scheduler?.day ?? '*'} ${scheduler?.month ?? '*'} ${scheduler?.week ?? '*'}`;


  if (!projects[project]) {
    return res.status(400).json({ error: "Invalid project name." });
  }

  try {
    await getAccessToken(projects[project]);
  } catch (error) {
    return res.status(400).json({ error: "FCM Token fetch failed.", details: error });
  }

  // Store in DB if week = true
  let savedNotification = null;
  if (week === true || week === "true") {
    try {
      savedNotification = await new Notification({
        projectid,
        project,
        timezone,
        cronString,
        message: JSON.stringify(message),
      }).save();
    } catch (error) {
      return res.status(500).json({ error: "DB Save Failed", details: error });
    }
  }

  const isToken = isTokenRequest(message, req.body);
  const tag = isToken ? "[test]:" : "[Server]:";

  // 🔥 Start scheduler immediately
  const task = await Scheduler(cronString, project, projectid, message, timezone, isToken);
  if (savedNotification) registerJob(savedNotification._id, task);

  await sendSlackMessage(
    "C092NBGSRLY",
    `${tag}  Scheduled *${project}*${topics.length ? ` for topic(s): ${topics.join(", ")}` : ""}`
  );

  res.status(200).json({
    status: 200,
    message: "Scheduler started",
    data: { cronString, project, timezone, topics, condition: message?.condition },
  });
});


app.listen(port, async () => {
  db_connection(mongourl);
  console.log(`⚡️ \x1b[43m [server]: Server is Fired Up at http://localhost:${port} \x1b[0m`);
});

// Schedules every weekly notification stored in MongoDB. Returns how many were loaded.
async function loadWeeklyJobsFromDb() {
  const all = await Notification.find();

  for (const n of all) {
    let parsedMessage = n.message;

    if (typeof parsedMessage === "string") {
      try {
        parsedMessage = JSON.parse(parsedMessage);
      } catch (e) {
        console.error(`❌ Failed to parse message JSON from DB for ${n._id}`);
      }
    }

    const task = await Scheduler(
      n.cronString,
      n.project,
      n.projectid,
      parsedMessage,
      n.timezone
    );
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
