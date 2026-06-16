const mongoose = require("mongoose");

const threatSchema = new mongoose.Schema({
  sourceIP: String,
  attackType: String,
  severity: String,
  aiResult: { type: mongoose.Schema.Types.Mixed },
  actionResult: { type: mongoose.Schema.Types.Mixed },
  analysisReport: { type: String },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ThreatLog", threatSchema);
