const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, "queues.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "..")));

app.get("/", (req,res) => {
  res.sendFile(path.join(__dirname, "..", "..", "index.html"));
});

function readQueues() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
  }
  const data = fs.readFileSync(DB_FILE, "utf8");
  return JSON.parse(data || "[]");
}

function writeQueues(queues) {
  fs.writeFileSync(DB_FILE, JSON.stringify(queues, null, 2));
}

app.get("/api/queues", (req, res) => {
  res.json(readQueues());
});

app.post("/api/queues", (req, res) => {
  const { fullName, phone, doctor, date, timeSlot } = req.body;

  if (!fullName || !phone || !doctor || !date || !timeSlot) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring!" });
  }

  const queues = readQueues();
  const nextNumber =
    queues.length > 0 ? Math.max(...queues.map((q) => q.queueNumber)) + 1 : 1;

  const newQueue = {
    id: Date.now(),
    queueNumber: nextNumber,
    fullName: fullname,
    phone: phone,
    doctor: doctor,
    date: date,
    timeSlot: timeSlot
  };

  queues.push(newQueue);
  writeQueues(queues);
  res.status(201).json(newQueue);
});

app.listen(PORT, () => {
  console.log("Server http://localhost:"+ PORT + " da ishlamoqda...");
});