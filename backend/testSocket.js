const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.on("connect", () => console.log("Connected to SOC socket:", socket.id));

socket.on("newThreat", (data) => {
  console.log("Live Threat Alert:", data);
});

socket.on("disconnect", () => console.log("Socket disconnected"));
