const takeAction = async (aiResult, data) => {
  if (aiResult && aiResult.threat) {
    // Example automated responses
    if (aiResult.action === "BLOCK_IP") {
      console.log("Blocking IP:", data.sourceIP);

      // Future: firewall, cloud security, zero trust
      return {
        status: "IP_BLOCKED",
        ip: data.sourceIP,
      };
    }
  }

  return {
    status: "MONITORING",
  };
};

module.exports = takeAction;
