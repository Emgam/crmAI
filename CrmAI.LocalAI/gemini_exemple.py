import os
import requests

# 1) Load API key (set this in environment or replace below)
API_KEY = os.environ.get("GOOGLE_GEMINI_API_KEY")
if not API_KEY:
    raise RuntimeError("Set the GOOGLE_GEMINI_API_KEY environment variable.")

# 2) Choose a model – e.g., Gemini Flash
MODEL = "gemini-2.5-flash"

# 3) Build the API endpoint
url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"

# 4) Your prompt
prompt_text = """
Explain in simple terms what generative AI is and how it can help enhance a CRM application.
"""

# 5) Build the POST payload
payload = {
    "contents": [
        {
            "parts": [
                {"text": prompt_text}
            ]
        }
    ],
    # Optional: tuning parameters like max output tokens
    "maxOutputTokens": 250
}

# 6) Make the request
response = requests.post(url, json=payload)

# 7) Check for HTTP success
if response.status_code != 200:
    print("Error:", response.status_code, response.text)
else:
    data = response.json()
    # The generated text is inside candidates → content → parts
    parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    text_output = ""
    for part in parts:
        if "text" in part:
            text_output += part["text"]
    print("=== Gemini Response ===")
    print(text_output)
