"""
Response Agent: Decides and recommends autonomous actions
"""

def decide_action(risk_score):
    """
    Decide response action based on risk score
    """
    if risk_score >= 0.8:
        return "BLOCK_IP"
    elif risk_score >= 0.6:
        return "QUARANTINE"
    elif risk_score >= 0.4:
        return "ALERT_SOC"
    else:
        return "MONITOR"
