"""
Risk Scoring Agent: Calculates threat severity and risk level
"""

def calculate_risk(data, anomaly):
    """
    Calculate risk score based on data and anomaly detection result
    Returns a score between 0 and 1
    """
    base_risk = 0.0
    
    # Anomaly detection score
    if anomaly:
        base_risk += 0.5
    
    # Severity-based scoring
    severity = data.get("severity", "").lower()
    if severity == "high":
        base_risk += 0.4
    elif severity == "medium":
        base_risk += 0.2
    elif severity == "low":
        base_risk += 0.05
    
    # Attack type scoring (some attacks more dangerous)
    attack_type = data.get("attackType", "").lower()
    dangerous_attacks = ["brute force", "ddos", "sql injection", "ransomware", "malware"]
    if any(d in attack_type for d in dangerous_attacks):
        base_risk += 0.1
    
    # Cap at 1.0
    risk_score = min(base_risk, 1.0)
    
    return round(risk_score, 2)
