const express = require("express");
const router = express.Router();
const Threat = require("../models/ThreatLog");
const detectThreat = require("../services/aiService");
const takeAction = require("../services/responseService");

router.post("/log", async (req, res) => {
  try {
    const aiResult = await detectThreat(req.body);

    const actionResult = await takeAction(aiResult, req.body);

    const threat = await Threat.create({
      ...req.body,
      aiResult,
      actionResult,
      analysisReport: aiResult.analysis_report,
    });

    // 🔥 Real-time alert to SOC dashboard clients
    try {
      if (global.io) global.io.emit("newThreat", threat);
    } catch (e) {
      console.warn('WebSocket emit failed:', e && e.message);
    }

    res.json({ threat, aiResult, actionResult });
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/all", async (req, res) => {
  const threats = await Threat.find();
  res.json(threats);
});

module.exports = router;
