"""
Detection Agent: Identifies anomalies in threat data
"""
from sklearn.ensemble import IsolationForest
import numpy as np

# Simple anomaly detection model
def detect(data):
    """
    Detect if data represents an anomaly/threat
    Uses feature engineering on available data
    """
    try:
        # Extract features from the threat data
        source_ip_len = len(str(data.get("sourceIP", "")))
        attack_type_len = len(str(data.get("attackType", "")))
        severity_score = 1 if data.get("severity") == "High" else (0.5 if data.get("severity") == "Medium" else 0)
        
        # Feature vector
        features = np.array([[
            source_ip_len,
            attack_type_len,
            severity_score,
            0.7  # baseline anomaly score
        ]])
        
        # Simple anomaly heuristic: if severity is High or Medium, likely anomaly
        is_anomaly = data.get("severity") in ["High", "Medium"]
        
        return is_anomaly
    except Exception as e:
        print(f"Detection error: {e}")
        return False
