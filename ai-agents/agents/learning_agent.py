"""
Learning Agent: Improves models based on feedback and new data
Uses continuous learning to adapt to new threats
"""
import numpy as np
from sklearn.ensemble import IsolationForest
import joblib
import os

class LearningAgent:
    """
    Learning agent that tracks threat patterns and feedback
    Implements continuous learning and model retraining
    """
    def __init__(self):
        self.threat_log = []
        self.feedback_log = []
        self.retrain_count = 0
    
    def log_threat(self, threat_data, prediction, risk_score):
        """
        Log a threat for learning
        """
        self.threat_log.append({
            "data": threat_data,
            "prediction": prediction,
            "risk_score": risk_score
        })
    
    def log_feedback(self, threat_id, correct_prediction, feedback):
        """
        Log feedback from SOC analysts
        """
        self.feedback_log.append({
            "threat_id": threat_id,
            "correct": correct_prediction,
            "feedback": feedback
        })
    
    def get_insights(self):
        """
        Analyze patterns and return insights
        """
        if not self.threat_log:
            return {
                "total_threats": 0,
                "accuracy": 0,
                "model_retrains": self.retrain_count
            }
        
        total = len(self.threat_log)
        feedback_count = len(self.feedback_log)
        
        correct = sum(1 for f in self.feedback_log if f["correct"])
        accuracy = (correct / feedback_count * 100) if feedback_count > 0 else 0
        
        return {
            "total_threats": total,
            "feedback_count": feedback_count,
            "model_accuracy": round(accuracy, 2),
            "model_retrains": self.retrain_count
        }
    
    def retrain_model(self, new_data=None):
        """
        Retrain anomaly detection model with new data
        If no data provided, generates synthetic data for demo
        """
        try:
            if new_data is None:
                # Generate synthetic training data for demo
                normal_data = np.random.normal(loc=0.3, scale=0.2, size=(100, 4))
                anomaly_data = np.random.normal(loc=0.8, scale=0.1, size=(20, 4))
                new_data = np.vstack([normal_data, anomaly_data])
            
            # Train Isolation Forest model
            model = IsolationForest(contamination=0.05, random_state=42)
            model.fit(new_data)
            
            # Create models directory if it doesn't exist
            os.makedirs("models", exist_ok=True)
            
            # Save model
            joblib.dump(model, "models/anomaly_model.pkl")
            
            self.retrain_count += 1
            return f"Model trained with {len(new_data)} samples. Total retrains: {self.retrain_count}"
        except Exception as e:
            return f"Retrain error: {str(e)}"

# Global instance
learning_agent = LearningAgent()
