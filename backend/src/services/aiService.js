const axios = require("axios");

const detectThreat = async (data) => {
  // Inside Docker, use service name 'ai' instead of localhost
  const aiServiceUrl = process.env.AI_SERVICE_URL || "http://ai:8000/detect";
  const res = await axios.post(aiServiceUrl, data);
  return res.data;
};

module.exports = detectThreat;
