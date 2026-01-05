import os
import json
from google import genai
from google.genai import types
from typing import Dict, List

class GeminiEngine:
    """
    AI Engine powered by Google Gemini API for client analysis.
    Analyzes client text to extract priority, summary, and keywords.
    """
    
    def __init__(self, api_key: str = None, model_name: str = "gemini-2.5-flash"):
        """
        Initialize the Gemini AI engine.
        
        Args:
            api_key: Google Gemini API key (if None, loads from GOOGLE_GEMINI_API_KEY env var)
            model_name: Gemini model to use (default: gemini-2.5-flash)
        """
        # Load API key from parameter or environment
        self.api_key = api_key or os.environ.get("GOOGLE_GEMINI_API_KEY")
        if not self.api_key:
            raise ValueError(
                "Gemini API key not found. Set GOOGLE_GEMINI_API_KEY environment variable "
                "or pass api_key parameter."
            )
        
        # Configure Gemini client
        self.client = genai.Client(api_key=self.api_key)
        self.model_name = model_name
        
        print(f"[OK] Gemini AI Engine initialized with model: {model_name}")
    
    def analyze(self, text: str) -> Dict:
        """
        Analyze client text using Gemini API.
        
        Args:
            text: Client inquiry or description text
            
        Returns:
            Dictionary with priority, confidence, summary, and keywords
        """
        if not text or not text.strip():
            return {
                "priority": "Low",
                "confidence": 0.5,
                "summary": "No data provided.",
                "keywords": []
            }
        
        try:
            # Construct the analysis prompt
            prompt = self._build_analysis_prompt(text)
            
            # Call Gemini API
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            
            # Parse the response
            result = self._parse_response(response.text, text)
            return result
            
        except Exception as e:
            print(f"Gemini API error: {e}")
            # Return safe defaults on error
            return {
                "priority": "Medium",
                "confidence": 0.5,
                "summary": text[:100] + "..." if len(text) > 100 else text,
                "keywords": []
            }
    
    def _build_analysis_prompt(self, text: str) -> str:
        """Build structured prompt for Gemini API."""
        return f"""You are an AI assistant for a CRM system. Analyze the following client inquiry or description and provide:

1. **Priority Level**: Classify as "High", "Medium", or "Low" based on:
   - High: Urgent needs, approved budget, ready to buy, decision-maker involvement, enterprise deals
   - Medium: Interested but needs approval, evaluating options, no clear timeline
   - Low: Just browsing, no purchase intention, spam, general inquiries

2. **Confidence Score**: Your confidence in the priority classification (0.0 to 1.0)

3. **Summary**: A concise 1-2 sentence summary of the client's needs

4. **Keywords**: Extract 3-5 key terms (nouns, proper nouns, important concepts)

**Client Text:**
{text}

**IMPORTANT**: Respond ONLY with valid JSON in this exact format:
{{
    "priority": "High|Medium|Low",
    "confidence": 0.85,
    "summary": "Brief summary here",
    "keywords": ["keyword1", "keyword2", "keyword3"]
}}"""
    
    def _parse_response(self, response_text: str, original_text: str) -> Dict:
        """
        Parse Gemini API response to extract structured data.
        
        Args:
            response_text: Raw text response from Gemini
            original_text: Original client text (for fallback)
            
        Returns:
            Structured dictionary with analysis results
        """
        try:
            # Try to extract JSON from response
            # Sometimes Gemini wraps JSON in markdown code blocks
            json_text = response_text.strip()
            
            # Remove markdown code blocks if present
            if json_text.startswith("```json"):
                json_text = json_text[7:]
            elif json_text.startswith("```"):
                json_text = json_text[3:]
            
            if json_text.endswith("```"):
                json_text = json_text[:-3]
            
            json_text = json_text.strip()
            
            # Parse JSON
            result = json.loads(json_text)
            
            # Validate and normalize the response
            priority = result.get("priority", "Medium")
            if priority not in ["High", "Medium", "Low"]:
                priority = "Medium"
            
            confidence = float(result.get("confidence", 0.7))
            confidence = max(0.0, min(1.0, confidence))  # Clamp between 0 and 1
            
            summary = result.get("summary", "")
            if not summary:
                summary = original_text[:100] + "..." if len(original_text) > 100 else original_text
            
            keywords = result.get("keywords", [])
            if not isinstance(keywords, list):
                keywords = []
            
            return {
                "priority": priority,
                "confidence": round(confidence, 2),
                "summary": summary,
                "keywords": keywords[:5]  # Limit to 5 keywords
            }
            
        except json.JSONDecodeError as e:
            print(f"JSON parsing error: {e}")
            print(f"Response text: {response_text}")
            # Fallback to basic analysis
            return {
                "priority": "Medium",
                "confidence": 0.5,
                "summary": original_text[:100] + "..." if len(original_text) > 100 else original_text,
                "keywords": []
            }
        except Exception as e:
            print(f"Response parsing error: {e}")
            return {
                "priority": "Medium",
                "confidence": 0.5,
                "summary": original_text[:100] + "..." if len(original_text) > 100 else original_text,
                "keywords": []
            }


# Example usage
if __name__ == "__main__":
    # Test the engine
    engine = GeminiEngine()
    
    test_cases = [
        "CEO of Fortune 500 company wants immediate demo. Budget approved for $100k enterprise rollout.",
        "Small business owner exploring CRM options for next quarter. No budget yet.",
        "Just browsing, student doing research for school project."
    ]
    
    for i, test_text in enumerate(test_cases, 1):
        print(f"\n{'='*60}")
        print(f"Test Case {i}:")
        print(f"Input: {test_text}")
        result = engine.analyze(test_text)
        print(f"Result: {json.dumps(result, indent=2)}")
