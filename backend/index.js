const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");
const { body, validationResult } = require("express-validator");
const shortid = require("shortid");

const app = express();

app.use(cors());
app.use(express.json());

// --- Paths & utils ---------------------------------------------------

const DATA_DIR = path.join(__dirname, "data");
const HOUSES_FILE = path.join(DATA_DIR, "houses.json");
const ROOMS_FILE = path.join(DATA_DIR, "rooms.json");
const REQUESTS_FILE = path.join(DATA_DIR, "requests.json");

async function readJSON(filePath) {
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

async function ensureRequestsFile() {
  try {
    await fs.access(REQUESTS_FILE);
  } catch (err) {
    await fs.writeFile(REQUESTS_FILE, "[]", "utf-8");
  }
}

async function appendViewingRequest(requestObj) {
  await ensureRequestsFile();
  const raw = await fs.readFile(REQUESTS_FILE, "utf-8");
  let requests = [];
  if (raw && raw.trim().length > 0) {
    requests = JSON.parse(raw);
  }
  requests.push(requestObj);
  await fs.writeFile(REQUESTS_FILE, JSON.stringify(requests, null, 2), "utf-8");
}

// --- Simple logging middleware ---------------------------------------

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/images", express.static(path.join(__dirname, "assets")));

// List houses
app.get("/api/houses", async (req, res, next) => {
  try {
    const houses = await readJSON(HOUSES_FILE);
    res.json(houses);
  } catch (err) {
    next(err);
  }
});

// Get single house
app.get("/api/houses/:id", async (req, res, next) => {
  try {
    const houses = await readJSON(HOUSES_FILE);
    const house = houses.find((h) => h.id === req.params.id);
    if (!house) return res.status(404).json({ error: "House not found" });
    res.json(house);
  } catch (err) {
    next(err);
  }
});

// Rooms for a house
app.get("/api/houses/:id/rooms", async (req, res, next) => {
  try {
    const rooms = await readJSON(ROOMS_FILE);
    res.json(rooms.filter((r) => r.houseId === req.params.id));
  } catch (err) {
    next(err);
  }
});

// Single room
app.get("/api/houses/:houseId/rooms/:roomId", async (req, res, next) => {
  try {
    const rooms = await readJSON(ROOMS_FILE);
    const room = rooms.find(
      (r) => r.houseId === req.params.houseId && r.id === req.params.roomId
    );
    if (!room) return res.status(404).json({ error: "Room not found" });
    res.json(room);
  } catch (err) {
    next(err);
  }
});

// --- Viewing request endpoint ----------------------------------------

// POST /api/viewing-request
// body: { name, email, phone?, preferredDate?, roomId?, message? }
app.post(
  "/api/viewing-request",
  body("name").isLength({ min: 2 }).withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone")
    .optional({ nullable: true, checkFalsy: true })
    .isMobilePhone("any")
    .withMessage("Phone must be a valid phone number"),
  body("preferredDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("Preferred date must be in ISO format (YYYY-MM-DD)"),
  body("roomId")
    .optional({ nullable: true, checkFalsy: true })
    .isString()
    .withMessage("roomId must be a string"),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          ok: false,
          errors: errors.array(),
        });
      }

      const { name, email, phone, preferredDate, roomId, message } = req.body;

      const requestObj = {
        id: shortid.generate(),
        name,
        email,
        phone: phone || null,
        preferredDate: preferredDate || null,
        roomId: roomId || null,
        message: message || null,
        createdAt: new Date().toISOString(),
      };

      await appendViewingRequest(requestObj);

      return res.status(201).json({
        ok: true,
        request: requestObj,
      });
    } catch (err) {
      next(err);
    }
  }
);

// list viewing requests
app.get("/api/requests", async (req, res, next) => {
  try {
    await ensureRequestsFile();
    const raw = await fs.readFile(REQUESTS_FILE, "utf-8");
    const requests = raw && raw.trim().length > 0 ? JSON.parse(raw) : [];
    res.json(requests);
  } catch (err) {
    next(err);
  }
});

// --- Error handling --------------------------------------------------

app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({
    error: "Internal server error",
  });
});

// --- Start server ----------------------------------------------------

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend API listening on http://localhost:${PORT}`);
});
