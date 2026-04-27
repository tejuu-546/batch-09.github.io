// ===== IMPORTS =====
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ===== CONNECT TO MONGODB =====
mongoose.connect("mongodb://127.0.0.1:27017/studyplanner")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ===== SCHEMA =====
const subjectSchema = new mongoose.Schema({
  name: String,
  examDate: String,
  topics: String,
  createdAt: { type: Date, default: Date.now }
});

const Subject = mongoose.model("Subject", subjectSchema);

// ===== ADD SUBJECT (NO AI) =====
app.post("/add-subject", async (req, res) => {
  console.log("🔥 API HIT");
  console.log("📥 Body:", req.body);

  const { name, examDate } = req.body;

  if (!name || !examDate) {
    return res.status(400).json({ error: "Missing data" });
  }

  // 👉 NORMAL STATIC TOPICS
  const topics = `Topics for ${name}:
• Unit 1
• Unit 2
• Important Questions
• Previous Papers`;

  try {
    const subject = new Subject({ name, examDate, topics });
    await subject.save();

    console.log("✅ Saved:", subject);

    res.json(subject);

  } catch (err) {
    console.log("❌ DB ERROR:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// ===== GET SUBJECTS =====
app.get("/subjects", async (req, res) => {
  const data = await Subject.find().sort({ createdAt: -1 });
  res.json(data);
});

// ===== TEST ROUTE =====
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// ===== START SERVER =====
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
// AUTO INSERT TEST DATA (runs once when server starts)
setTimeout(async () => {
  const Subject = mongoose.model("Subject");

  const test = new Subject({
    name: "Physics",
    examDate: "2026-01-01",
    topics: "Unit 1, Unit 2, Important Questions"
  });

  await test.save();
  console.log("🔥 Test data inserted");
}, 3000);
