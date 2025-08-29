import json
import os
from datetime import datetime, timedelta
from typing import Dict, Optional
import logging

logger = logging.getLogger(__name__)

class CreditMonitor:
    def __init__(self, credits_file: str = "credits_usage.json"):
        self.credits_file = credits_file
        self.max_credits = 1000
        self.usage_data = self._load_usage()
    
    def _load_usage(self) -> Dict:
        """Load usage data from file"""
        if os.path.exists(self.credits_file):
            try:
                with open(self.credits_file, 'r') as f:
                    return json.load(f)
            except Exception as e:
                logger.error(f"Error loading credits file: {e}")
        
        # Initialize with default structure
        return {
            "total_credits_used": 0,
            "credits_remaining": self.max_credits,
            "daily_usage": {},
            "api_calls": [],
            "last_reset": datetime.now().isoformat()
        }
    
    def _save_usage(self):
        """Save usage data to file"""
        try:
            with open(self.credits_file, 'w') as f:
                json.dump(self.usage_data, f, indent=2)
        except Exception as e:
            logger.error(f"Error saving credits file: {e}")
    
    def estimate_credits_for_text(self, text_length: int) -> int:
        """Estimate credits needed for text analysis"""
        # Rough estimation: 1 credit per 1000 characters
        estimated_credits = max(1, text_length // 1000)
        return min(estimated_credits, 10)  # Cap at 10 credits per request
    
    def can_make_request(self, estimated_credits: int = 1) -> bool:
        """Check if we have enough credits for a request"""
        return self.usage_data["credits_remaining"] >= estimated_credits
    
    def record_api_call(self, text_length: int, success: bool, credits_used: int = 1):
        """Record an API call and update credit usage"""
        today = datetime.now().strftime("%Y-%m-%d")
        
        # Update daily usage
        if today not in self.usage_data["daily_usage"]:
            self.usage_data["daily_usage"][today] = {
                "calls": 0,
                "credits_used": 0,
                "successful": 0,
                "failed": 0
            }
        
        self.usage_data["daily_usage"][today]["calls"] += 1
        self.usage_data["daily_usage"][today]["credits_used"] += credits_used
        
        if success:
            self.usage_data["daily_usage"][today]["successful"] += 1
        else:
            self.usage_data["daily_usage"][today]["failed"] += 1
        
        # Update total usage
        self.usage_data["total_credits_used"] += credits_used
        self.usage_data["credits_remaining"] = max(0, self.usage_data["credits_remaining"] - credits_used)
        
        # Record API call details
        self.usage_data["api_calls"].append({
            "timestamp": datetime.now().isoformat(),
            "text_length": text_length,
            "credits_used": credits_used,
            "success": success
        })
        
        # Keep only last 100 API calls to prevent file bloat
        if len(self.usage_data["api_calls"]) > 100:
            self.usage_data["api_calls"] = self.usage_data["api_calls"][-100:]
        
        self._save_usage()
        
        # Log warning if credits are low
        if self.usage_data["credits_remaining"] < 100:
            logger.warning(f"LOW CREDITS WARNING: Only {self.usage_data['credits_remaining']} credits remaining!")
    
    def get_usage_summary(self) -> Dict:
        """Get current usage summary"""
        return {
            "credits_remaining": self.usage_data["credits_remaining"],
            "total_credits_used": self.usage_data["total_credits_used"],
            "usage_percentage": (self.usage_data["total_credits_used"] / self.max_credits) * 100,
            "daily_usage": self.usage_data["daily_usage"],
            "last_reset": self.usage_data["last_reset"]
        }
    
    def should_use_fallback(self, text_length: int) -> bool:
        """Determine if we should use fallback instead of AI"""
        estimated_credits = self.estimate_credits_for_text(text_length)
        
        # Use fallback if:
        # 1. Not enough credits
        # 2. Text is very long (expensive)
        # 3. Credits are running low (< 200)
        
        if not self.can_make_request(estimated_credits):
            return True
        
        if text_length > 50000:  # Very long documents
            return True
        
        if self.usage_data["credits_remaining"] < 200:
            return True
        
        return False
    
    def get_credit_status(self) -> str:
        """Get human-readable credit status"""
        remaining = self.usage_data["credits_remaining"]
        used = self.usage_data["total_credits_used"]
        percentage = (used / self.max_credits) * 100
        
        if remaining > 800:
            return f"🟢 Excellent! {remaining} credits remaining ({percentage:.1f}% used)"
        elif remaining > 500:
            return f"🟡 Good! {remaining} credits remaining ({percentage:.1f}% used)"
        elif remaining > 200:
            return f"🟠 Moderate! {remaining} credits remaining ({percentage:.1f}% used)"
        elif remaining > 50:
            return f"🔴 Low! {remaining} credits remaining ({percentage:.1f}% used)"
        else:
            return f"🚨 Critical! Only {remaining} credits remaining ({percentage:.1f}% used)"

