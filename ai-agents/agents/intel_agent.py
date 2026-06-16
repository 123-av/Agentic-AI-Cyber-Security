"""
Threat Intelligence Agent: Checks against known malicious IPs and threat feeds
Implements external threat intelligence integration
"""

# Simulated malicious IP database (in production: query OSINT feeds, AbuseIPDB, etc.)
MALICIOUS_IPS = [
    "10.10.10.10",
    "192.168.1.100",
    "172.16.0.50",
    "203.0.113.45"
]

# Simulated list of known malicious attack patterns
KNOWN_ATTACK_PATTERNS = [
    "ransomware",
    "botnet",
    "worm",
    "trojan",
    "spyware"
]

def check_threat_intel(data):
    """
    Check if IP or attack pattern is known malicious
    Returns True if threat intelligence found a match
    """
    source_ip = data.get("sourceIP", "")
    attack_type = data.get("attackType", "").lower()
    
    # Check against malicious IP list
    if source_ip in MALICIOUS_IPS:
        return {
            "is_malicious": True,
            "reason": "IP found in malicious IP database",
            "threat_level": "CRITICAL"
        }
    
    # Check against known attack patterns
    for pattern in KNOWN_ATTACK_PATTERNS:
        if pattern in attack_type:
            return {
                "is_malicious": True,
                "reason": f"Known malicious pattern: {pattern}",
                "threat_level": "HIGH"
            }
    
    # No threat intelligence match
    return {
        "is_malicious": False,
        "reason": "No threat intelligence match",
        "threat_level": "NONE"
    }

def update_malicious_ips(new_ips):
    """
    Update the malicious IP list (e.g., from external feeds)
    In production: call OSINT APIs, AbuseIPDB, AlienVault OTX, etc.
    """
    global MALICIOUS_IPS
    if isinstance(new_ips, list):
        MALICIOUS_IPS.extend(new_ips)
        return f"Updated with {len(new_ips)} new IPs. Total: {len(MALICIOUS_IPS)}"
    return "Invalid input"
