import json
import logging
from typing import Optional, Dict, Any
import os
from dotenv import load_dotenv
from .credit_monitor import CreditMonitor

# Load environment variables
load_dotenv()

logger = logging.getLogger(__name__)

class AIService:
    """Service for AI-powered document analysis using Sarvam AI"""
    
    def __init__(self):
        self.api_key = os.getenv("SARVAM_API_KEY")  # Updated to match official SDK
        self.api_url = os.getenv("SARVAM_AI_API_URL", "https://api.sarvam.ai")
        self.timeout = 30.0  # 30 seconds timeout
        self.credit_monitor = CreditMonitor()
        
        if not self.api_key:
            logger.warning("SARVAM_API_KEY not found in environment variables")
    
    async def analyze_document(self, text: str, filename: str) -> Optional[str]:
        """
        Analyze document text using Sarvam AI API with credit monitoring
        
        Args:
            text: Extracted text from PDF
            filename: Original filename for context
            
        Returns:
            AI-generated summary or None if failed
        """
        if not self.api_key:
            logger.warning("Sarvam AI API key not configured, skipping AI analysis")
            return None
        
        # Check if we should use fallback instead of AI
        if self.credit_monitor.should_use_fallback(len(text)):
            logger.info(f"Using fallback analysis for {filename} to save credits")
            return None
        
        # Estimate credits needed
        estimated_credits = self.credit_monitor.estimate_credits_for_text(len(text))
        
        # Check if we have enough credits
        if not self.credit_monitor.can_make_request(estimated_credits):
            logger.warning(f"Insufficient credits for {filename}. Need {estimated_credits}, have {self.credit_monitor.usage_data['credits_remaining']}")
            return None
        
        try:
            # Import Sarvam AI SDK
            from sarvamai import SarvamAI
            
            # Initialize client
            client = SarvamAI(api_subscription_key=self.api_key)
            
            # Use Chat Completion API for document analysis
            response = client.chat.completions.create(
                messages=[
                    {
                        "role": "user",
                        "content": f"Please analyze this document and provide a concise summary (max 200 words):\n\n{text[:5000]}"
                    }
                ],
                model="saarika:v2.5",  # Using Sarvam AI's model
                max_tokens=300
            )
            
            # Extract summary from response
            summary = response.choices[0].message.content if response.choices else ""
            
            if summary:
                # Record successful API call
                self.credit_monitor.record_api_call(
                    text_length=len(text),
                    success=True,
                    credits_used=estimated_credits
                )
                
                logger.info(f"Successfully generated AI summary for {filename} using {estimated_credits} credits")
                return summary
            else:
                logger.error(f"Empty response from Sarvam AI for {filename}")
                return None
                    
        except ImportError:
            logger.error("Sarvam AI SDK not installed. Please run: pip install sarvamai")
            return None
        except Exception as e:
            # Record failed API call
            self.credit_monitor.record_api_call(
                text_length=len(text),
                success=False,
                credits_used=estimated_credits
            )
            
            logger.error(f"Error calling Sarvam AI API: {e}")
            return None
    
    def is_available(self) -> bool:
        """Check if AI service is available"""
        return bool(self.api_key)
    
    async def health_check(self) -> Dict[str, Any]:
        """Check the health status of the AI service"""
        if not self.is_available():
            return {
                "status": "unavailable",
                "reason": "API key not configured"
            }
        
        try:
            # Import Sarvam AI SDK
            from sarvamai import SarvamAI
            
            # Initialize client
            client = SarvamAI(api_subscription_key=self.api_key)
            
            # Test the API by making a simple request
            response = client.chat.completions.create(
                messages=[{"role": "user", "content": "Hello"}],
                model="saarika:v2.5",
                max_tokens=10
            )
            
            if response and response.choices:
                return {
                    "status": "healthy",
                    "response_time": 0.1  # Approximate response time
                }
            else:
                return {
                    "status": "unhealthy",
                    "reason": "Empty response from API"
                }
                
        except ImportError:
            return {
                "status": "error",
                "error": "Sarvam AI SDK not installed"
            }
        except Exception as e:
            return {
                "status": "error",
                "error": str(e)
            }
