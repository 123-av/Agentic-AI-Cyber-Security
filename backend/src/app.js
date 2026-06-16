const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const threatRoutes = require("./routes/threatRoutes");

const app = express();

connectDB();

// CORS configuration
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.use("/api/threat", threatRoutes);

app.get("/", (req, res) => {
  res.send("Agentic AI Cyber Security Backend Running");
});

module.exports = app;
