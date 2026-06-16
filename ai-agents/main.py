from fastapi import FastAPI
from agents.detection_agent import detect
from agents.risk_agent import calculate_risk
from agents.response_agent import decide_action
from agents.learning_agent import learning_agent
from agents.intel_agent import check_threat_intel, update_malicious_ips
from agents.analyst_agent import generate_analysis
import numpy as np

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Agentic AI Threat Detection Running with Continuous Learning"}

@app.post("/detect")
def detect_threat(data: dict):
    """
    Multi-agent threat detection pipeline:
    1. Threat Intelligence Agent: Check against known malicious IPs/patterns
    2. Detection Agent: Detect anomalies
    3. Risk Agent: Calculate risk score
    4. Response Agent: Decide action
    5. Analyst Agent: Generate human-readable analysis
    6. Learning Agent: Log and learn
    """
    # Step 0: Threat Intelligence Agent
    intel_result = check_threat_intel(data)
    
    # Step 1: Detection Agent
    is_anomaly = detect(data)
    
    # Step 2: Risk Scoring Agent
    risk_score = calculate_risk(data, is_anomaly)
    
    # Boost risk if threat intelligence flagged it
    if intel_result["is_malicious"]:
        risk_score = min(risk_score + 0.3, 1.0)  # Cap at 1.0
    
    # Step 3: Response Agent
    action = decide_action(risk_score)
    
    # Step 4: Analyst Agent - Generate human-readable report
    analysis_report = generate_analysis(
        data=data,
        risk_score=risk_score,
        action=action,
        intel_info=intel_result
    )
    
    # Step 5: Learning Agent
    learning_agent.log_threat(data, is_anomaly or intel_result["is_malicious"], risk_score)
    
    return {
        "threat": is_anomaly or intel_result["is_malicious"],
        "risk_score": risk_score,
        "action": action,
        "intel_match": intel_result["is_malicious"],
        "intel_reason": intel_result["reason"],
        "threat_level": intel_result["threat_level"],
        "analysis_report": analysis_report
    }

@app.post("/learn")
def continuous_learning():
    """
    Continuous learning endpoint: retrain model with new data
    """
    # Generate synthetic training data for demo
    new_data = np.random.rand(200, 4)
    msg = learning_agent.retrain_model(new_data)
    return {"status": msg}

@app.get("/insights")
def get_insights():
    """
    Get learning and performance insights from the learning agent
    """
    insights = learning_agent.get_insights()
    return insights

@app.post("/intel/update-ips")
def update_intel(ips: dict):
    """
    Update threat intelligence database with new malicious IPs
    Example: {"ips": ["10.0.0.1", "10.0.0.2"]}
    """
    new_ips = ips.get("ips", [])
    msg = update_malicious_ips(new_ips)
    return {"status": msg}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=False,
        log_level="info"
    )


