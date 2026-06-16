import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function App() {
  const [threats, setThreats] = useState([]);

  // Load past threats
  useEffect(() => {
    axios.get("http://localhost:5000/api/threat/all").then((res) => setThreats(res.data)).catch(() => {});
  }, []);

  // Real-time updates
  useEffect(() => {
    socket.on("newThreat", (data) => {
      setThreats((prev) => [data, ...prev]);
    });

    return () => socket.off("newThreat");
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Agentic AI Cyber SOC Dashboard</h1>

      {threats.map((t, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
            borderRadius: 6,
            background: "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <p>
            <b>IP:</b> {t.sourceIP}
          </p>
          <p>
            <b>Attack:</b> {t.attackType}
          </p>
          <p>
            <b>Severity:</b> {t.severity}
          </p>
          <p>
            <b>AI Decision:</b> {t.aiResult?.action}
          </p>
          <p>
            <b>Status:</b> {t.actionResult?.status}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
