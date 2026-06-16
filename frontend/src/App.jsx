import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from "react-leaflet";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import L from "leaflet";

const socket = io("http://localhost:5000");

// Custom threat marker icon
const createThreatIcon = (severity) => {
  const colors = {
    High: "#d32f2f",      // Red
    Medium: "#f57c00",    // Orange
    Low: "#388e3c",       // Green
    Critical: "#ff0000"   // Bright Red
  };
  
  const color = colors[severity] || "#0099ff";
  
  return L.divIcon({
    html: `
      <div style="
        position: relative;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 40px;
          height: 40px;
          background: ${color};
          border: 3px solid #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          font-size: 18px;
          box-shadow: 0 0 15px ${color};
          animation: pulse-threat 2s infinite;
        ">
          🎯
        </div>
      </div>
      <style>
        @keyframes pulse-threat {
          0%, 100% { box-shadow: 0 0 15px ${color}; }
          50% { box-shadow: 0 0 30px ${color}; }
        }
      </style>
    `,
    className: "threat-marker",
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
};

function App() {
  const [threats, setThreats] = useState([]);
  const [locations, setLocations] = useState([]);
  const [mapKey, setMapKey] = useState(0);

  // Function to create a test threat
  const createTestThreat = async () => {
    try {
      const threatTypes = ["DDoS", "SQL Injection", "Port Scan", "Brute Force", "Malware", "Ransomware", "APT Attack"];
      const severities = ["Critical", "High", "Medium"];
      const attackCountries = ["China", "Russia", "Iran", "North Korea", "Ukraine", "Cuba", "Vietnam"];
      
      const testData = {
        sourceIP: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
        attackType: threatTypes[Math.floor(Math.random() * threatTypes.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        location: attackCountries[Math.floor(Math.random() * attackCountries.length)],
        timestamp: new Date().toISOString()
      };
      console.log("📤 Sending threat to backend:", testData);
      const response = await axios.post("http://localhost:5000/api/threat/log", testData, {
        headers: { "Content-Type": "application/json" }
      });
      console.log("✅ Threat created successfully:", response.data);
      alert(`✅ THREAT DETECTED!\n\n${testData.attackType}\nFrom: ${testData.location}\nSeverity: ${testData.severity}\n\n📍 Check the map for location!`);
    } catch (err) {
      console.error("❌ Failed to create threat:", err.message);
      console.error("Response:", err.response?.data);
      alert(`❌ Error: ${err.message}`);
    }
  };

  // Country to coordinates mapping
  const countryCoordinates = {
    "China": [35.86, 104.20],
    "Russia": [61.52, 105.32],
    "Iran": [32.43, 53.69],
    "North Korea": [40.34, 127.10],
    "United States": [37.09, -95.71],
    "Ukraine": [48.38, 31.17],
    "Cuba": [21.52, -77.29],
    "Vietnam": [14.06, 108.28],
    "India": [20.59, 78.96],
    "Romania": [45.94, 24.97],
    "Netherlands": [52.13, 5.29],
    "Germany": [51.17, 10.45],
    "France": [46.23, 2.21],
    "Bulgaria": [42.73, 25.49],
  };

  useEffect(() => {
    axios.get("http://localhost:5000/api/threat/all")
      .then(res => setThreats(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    socket.on("newThreat", async (data) => {
      console.log("🚨 New threat received via socket:", data);
      setThreats(prev => [data, ...prev]);

      // Get location coordinates
      const country = data.location || "United States";
      const coords = countryCoordinates[country] || [20, 0];
      
      // Add some random variance to coordinates for multiple threats from same country
      const variance = (Math.random() - 0.5) * 10;
      
      const newLocation = {
        lat: coords[0] + variance,
        lon: coords[1] + variance,
        ip: data.sourceIP,
        attack: data.attackType,
        country: country,
        severity: data.severity || "Medium",
        timestamp: data.timestamp,
        threatId: data.threatId || `THR-${Date.now()}`
      };
      
      setLocations(prev => [newLocation, ...prev]);
      
      // Force map re-render to show new marker
      setMapKey(prev => prev + 1);
      
      console.log("📍 Location added:", newLocation);
    });

    return () => socket.off("newThreat");
  }, []);

  // Severity stats
  const severityCount = threats.reduce((acc, t) => {
    acc[t.severity] = (acc[t.severity] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(severityCount).map(key => ({
    name: key,
    count: severityCount[key],
  }));

  return (
    <div style={{ 
      background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)", 
      minHeight: "100vh", 
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#e0e0e0"
    }}>
      {/* Header Section */}
      <div style={{
        marginBottom: 40,
        paddingBottom: 30,
        borderBottom: "2px solid #00d4ff",
        textAlign: "center"
      }}>
        <h1 style={{ 
          margin: "0 0 10px 0",
          fontSize: "48px",
          fontWeight: "700",
          background: "linear-gradient(90deg, #00d4ff, #0099ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          textShadow: "0 0 30px rgba(0, 212, 255, 0.3)"
        }}>
          🛡️ Agentic AI Cyber SOC Dashboard
        </h1>
        <p style={{ 
          margin: "0",
          fontSize: "16px",
          color: "#00d4ff",
          fontWeight: "500"
        }}>
          Real-Time Threat Detection & AI-Powered Response
        </p>
        <button 
          onClick={createTestThreat}
          style={{
            marginTop: 20,
            padding: "10px 20px",
            background: "linear-gradient(90deg, #00d4ff, #0099ff)",
            color: "#000",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "14px",
            transition: "transform 0.2s",
            boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)"
          }}
          onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.target.style.transform = "scale(1)"}
        >
          + Simulate Threat
        </button>
      </div>

      {/* Map Section */}
      <div style={{ 
        marginBottom: 40, 
        background: "rgba(30, 30, 46, 0.8)", 
        padding: 20, 
        borderRadius: 12, 
        boxShadow: "0 0 30px rgba(0, 212, 255, 0.2)",
        border: "1px solid rgba(0, 212, 255, 0.3)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
          <h2 style={{ 
            marginTop: 0,
            fontSize: "24px",
            color: "#00d4ff",
            fontWeight: "600"
          }}>
            🗺️ Real-Time Global Threat Map
          </h2>
          <div style={{
            background: "rgba(0, 212, 255, 0.1)",
            padding: "8px 16px",
            borderRadius: "20px",
            color: "#00d4ff",
            fontWeight: "bold",
            border: "1px solid rgba(0, 212, 255, 0.3)"
          }}>
            🎯 Active Threats: {locations.length}
          </div>
        </div>
        
        <MapContainer
          key={mapKey}
          center={[20, 0]}
          zoom={2}
          style={{ 
            height: "500px", 
            width: "100%", 
            borderRadius: 10,
            border: "2px solid rgba(0, 212, 255, 0.2)"
          }}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; OpenStreetMap contributors'
            maxZoom={19}
          />

          {/* Threat Markers with Live Updates */}
          {locations.map((loc, i) => (
            <div key={`${loc.threatId}-${i}`}>
              {/* Main threat marker */}
              <Marker 
                position={[loc.lat, loc.lon]}
                icon={createThreatIcon(loc.severity)}
              >
                <Popup>
                  <div style={{ 
                    fontFamily: "Arial, sans-serif",
                    minWidth: "250px",
                    color: "#000"
                  }}>
                    <div style={{ marginBottom: 10, borderBottom: "2px solid #ddd", paddingBottom: 10 }}>
                      <b style={{ 
                        fontSize: "16px",
                        color: loc.severity === "Critical" ? "#d32f2f" : loc.severity === "High" ? "#f57c00" : "#388e3c"
                      }}>
                        ⚠️ {loc.severity} Threat
                      </b>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <b>🎯 IP Address:</b><br />
                      <span style={{ fontFamily: "monospace", color: "#0099ff", fontWeight: "bold" }}>{loc.ip}</span>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <b>📍 Location:</b> {loc.country}
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <b>⚔️ Attack Type:</b> {loc.attack}
                    </div>
                    <div style={{ marginBottom: 8, fontSize: "12px" }}>
                      <b>🕐 Time:</b> {new Date(loc.timestamp).toLocaleTimeString()}
                    </div>
                    <div style={{ 
                      marginTop: 10,
                      padding: 8,
                      background: "#f0f0f0",
                      borderRadius: 4,
                      fontSize: "12px"
                    }}>
                      <b style={{ color: "#d32f2f" }}>🚨 Status: DETECTED & ANALYZED</b>
                    </div>
                  </div>
                </Popup>
              </Marker>

              {/* Ripple effect for new threats */}
              {i < 3 && (
                <CircleMarker
                  center={[loc.lat, loc.lon]}
                  radius={20 - (i * 5)}
                  color={loc.severity === "Critical" ? "#ff0000" : loc.severity === "High" ? "#d32f2f" : "#f57c00"}
                  weight={2}
                  opacity={0.5 - (i * 0.15)}
                  fillOpacity={0}
                />
              )}
            </div>
          ))}
        </MapContainer>

        {/* Map Legend */}
        <div style={{
          marginTop: 15,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10
        }}>
          <div style={{ padding: 10, background: "rgba(211, 47, 47, 0.1)", borderRadius: 6, border: "1px solid #d32f2f" }}>
            <span style={{ color: "#d32f2f", fontWeight: "bold" }}>🔴 Critical/High</span>
          </div>
          <div style={{ padding: 10, background: "rgba(245, 124, 0, 0.1)", borderRadius: 6, border: "1px solid #f57c00" }}>
            <span style={{ color: "#f57c00", fontWeight: "bold" }}>🟠 Medium</span>
          </div>
          <div style={{ padding: 10, background: "rgba(56, 142, 60, 0.1)", borderRadius: 6, border: "1px solid #388e3c" }}>
            <span style={{ color: "#388e3c", fontWeight: "bold" }}>🟢 Low</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ 
        marginBottom: 40, 
        background: "rgba(30, 30, 46, 0.8)", 
        padding: 20, 
        borderRadius: 12, 
        boxShadow: "0 0 30px rgba(0, 212, 255, 0.2)",
        border: "1px solid rgba(0, 212, 255, 0.3)"
      }}>
        <h2 style={{ 
          marginTop: 0,
          fontSize: "24px",
          color: "#00d4ff",
          marginBottom: 15,
          fontWeight: "600"
        }}>
          📊 Threat Severity Distribution
        </h2>
        {chartData.length > 0 ? (
          <BarChart width={600} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.2)" />
            <XAxis dataKey="name" stroke="#00d4ff" />
            <YAxis stroke="#00d4ff" />
            <Tooltip contentStyle={{ background: "#1e1e2e", border: "1px solid #00d4ff", color: "#e0e0e0" }} />
            <Bar dataKey="count" fill="#00d4ff" />
          </BarChart>
        ) : (
          <div style={{ 
            padding: "40px",
            textAlign: "center",
            color: "#888"
          }}>
            <p style={{ fontSize: "18px" }}>No threats detected yet. Click "Simulate Threat" to test the system.</p>
          </div>
        )}
      </div>

      {/* Live Threats Section */}
      <div style={{
        marginBottom: 20
      }}>
        <h2 style={{ 
          margin: 0,
          fontSize: "24px",
          color: "#00d4ff",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          ⚡ Live Threats <span style={{
            background: "linear-gradient(90deg, #d32f2f, #f57c00)",
            color: "#fff",
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "16px",
            fontWeight: "bold"
          }}>
            {threats.length}
          </span>
        </h2>
      </div>

      {/* Threat Cards */}
      {threats.length === 0 ? (
        <div style={{
          background: "rgba(30, 30, 46, 0.8)",
          padding: 40,
          borderRadius: 12,
          textAlign: "center",
          border: "1px solid rgba(0, 212, 255, 0.3)",
          color: "#888"
        }}>
          <p style={{ fontSize: "18px" }}>No active threats. System is secure. 🔒</p>
        </div>
      ) : (
        threats.map((t, index) => (
          <div key={index} style={{
            background: "rgba(30, 30, 46, 0.8)",
            border: t.severity === "High" ? "2px solid #d32f2f" : t.severity === "Medium" ? "2px solid #f57c00" : "2px solid #388e3c",
            padding: 20,
            marginBottom: 15,
            borderRadius: 10,
            boxShadow: t.severity === "High" ? "0 0 20px rgba(211, 47, 47, 0.3)" : "0 0 15px rgba(245, 124, 0, 0.2)",
            borderLeft: t.severity === "High" ? "6px solid #d32f2f" : t.severity === "Medium" ? "6px solid #f57c00" : "6px solid #388e3c",
            transition: "transform 0.2s"
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = "translateX(5px)"}
          onMouseOut={(e) => e.currentTarget.style.transform = "translateX(0)"}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 15 }}>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Source IP
                </p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: "bold", color: "#00d4ff", fontFamily: "monospace" }}>
                  {t.sourceIP}
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Location
                </p>
                <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold", color: "#0099ff" }}>
                  {locations.find(l => l.ip === t.sourceIP)?.country || "🌍 Resolving..."}
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 15 }}>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Attack Type
                </p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: "bold", color: "#0099ff" }}>
                  {t.attackType}
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Timestamp
                </p>
                <p style={{ margin: 0, fontSize: "14px", color: "#888", fontFamily: "monospace" }}>
                  {t.timestamp ? new Date(t.timestamp).toLocaleTimeString() : "N/A"}
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 15 }}>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Severity
                </p>
                <p style={{ 
                  margin: 0, 
                  fontSize: "18px", 
                  fontWeight: "bold",
                  color: t.severity === "High" ? "#d32f2f" : t.severity === "Medium" ? "#f57c00" : "#388e3c"
                }}>
                  {t.severity === "High" ? "🔴" : t.severity === "Medium" ? "🟠" : "🟢"} {t.severity}
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  AI Decision
                </p>
                <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold", color: "#00d4ff" }}>
                  {t.aiResult?.action || "ANALYZING"}
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Status
                </p>
                <p style={{ 
                  margin: 0, 
                  fontSize: "16px", 
                  fontWeight: "bold",
                  color: t.actionResult?.status === "IP_BLOCKED" ? "#d32f2f" : "#1976d2"
                }}>
                  {t.actionResult?.status === "IP_BLOCKED" ? "🛑 BLOCKED" : "👁️ MONITORING"}
                </p>
              </div>
            </div>

            {/* Risk Score */}
            {t.aiResult?.risk_score !== undefined && (
              <div style={{ marginBottom: 15, padding: "10px", background: "rgba(0, 212, 255, 0.1)", borderRadius: 6 }}>
                <p style={{ margin: "0 0 8px 0", color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Risk Score
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    height: "6px",
                    width: "200px",
                    background: "rgba(0, 212, 255, 0.2)",
                    borderRadius: "3px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${(t.aiResult.risk_score || 0) * 100}%`,
                      background: (t.aiResult.risk_score || 0) > 0.7 ? "#d32f2f" : (t.aiResult.risk_score || 0) > 0.4 ? "#f57c00" : "#388e3c",
                      transition: "width 0.3s"
                    }} />
                  </div>
                  <span style={{ color: "#00d4ff", fontWeight: "bold", minWidth: "50px" }}>
                    {Math.round((t.aiResult.risk_score || 0) * 100)}%
                  </span>
                </div>
              </div>
            )}

            {/* AI Analysis Report */}
            <details style={{ marginTop: 15, padding: 0 }}>
              <summary style={{ 
                cursor: "pointer", 
                fontWeight: "bold", 
                color: "#00d4ff",
                padding: "12px",
                background: "rgba(0, 212, 255, 0.1)",
                borderRadius: "6px",
                marginBottom: 10,
                userSelect: "none",
                border: "1px solid rgba(0, 212, 255, 0.2)"
              }}>
                📋 View AI Analysis Report
              </summary>
              <div style={{
                background: "#0a0a0a",
                color: "#00ff00",
                padding: 15,
                borderRadius: 8,
                marginTop: 10,
                border: "1px solid rgba(0, 255, 0, 0.2)",
                fontFamily: "'Courier New', monospace",
                fontSize: "12px",
                lineHeight: "1.8"
              }}>
                <div style={{ marginBottom: 10, paddingBottom: 10, borderBottom: "1px solid rgba(0, 255, 0, 0.2)" }}>
                  <span style={{ color: "#00ff00", fontWeight: "bold" }}>═══════════════════════════════════</span><br/>
                  <span style={{ color: "#00ff00", fontWeight: "bold" }}>🤖 AGENTIC AI ANALYSIS REPORT</span><br/>
                  <span style={{ color: "#00ff00", fontWeight: "bold" }}>═══════════════════════════════════</span>
                </div>
                
                <div style={{ marginBottom: 10 }}>
                  <span style={{ color: "#ffff00" }}>📌 THREAT DETAILS:</span><br/>
                  <span>  • IP Address: {t.sourceIP}</span><br/>
                  <span>  • Attack Type: {t.attackType}</span><br/>
                  <span>  • Severity: {t.severity}</span><br/>
                  <span>  • Location: {locations.find(l => l.ip === t.sourceIP)?.country || t.location || "Geolocation Pending"}</span><br/>
                  <span>  • Timestamp: {t.timestamp ? new Date(t.timestamp).toLocaleString() : "N/A"}</span>
                </div>

                <div style={{ marginBottom: 10, color: "#ffff00" }}>
                  <span>📊 AI AGENTS ANALYSIS:</span><br/>
                  {t.analysisReport ? (
                    <pre style={{ margin: "5px 0", color: "#00ff00", whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
{`${t.analysisReport}

✅ Multi-Agent Processing Complete
   Detection: CONFIRMED
   Intelligence: CORRELATED
   Risk: CALCULATED
   Response: RECOMMENDED
   Analysis: COMPLETE
   Learning: UPDATED`}
                    </pre>
                  ) : (
                    <span>  • Processing threat through ML pipeline...</span>
                  )}
                </div>

                <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(0, 255, 0, 0.2)", color: "#00ff00" }}>
                  <span style={{ fontWeight: "bold" }}>✅ Status: THREAT ANALYZED & CATALOGED</span>
                </div>
              </div>
            </details>
          </div>
        ))
      )}

      {/* Footer */}
      <div style={{
        marginTop: 60,
        paddingTop: 30,
        borderTop: "1px solid rgba(0, 212, 255, 0.2)",
        textAlign: "center",
        color: "#666",
        fontSize: "12px"
      }}>
        <p style={{ margin: 0 }}>
          🔒 Agentic AI Cyber Security Platform | Version 1.0 | Real-Time Threat Detection & Response
        </p>
      </div>
    </div>
  );
}

export default App;
