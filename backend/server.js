const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();

// 1. Helmet security middleware
app.use(helmet());

// 2. CORS configuration
const allowedOrigins = [
  "http://localhost:5173"
];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// 3. JSON middleware
app.use(express.json());

// 4. Home route
app.get("/", (req, res) => {
  res.send("Welcome to SkillBridge Backend!");
});

// 5. Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SkillBridge API is running successfully!"
  });
});

// 6. Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillBridge server running on port ${PORT}`);
});