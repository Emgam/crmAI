@echo off
echo ========================================
echo Setting up CrmAI Local Python Service...
echo ========================================

cd CrmAI.LocalAI

echo.
echo [1/3] Installing dependencies...
pip install -r requirements.txt

echo.
echo [2/3] Downloading spaCy model...
python -m spacy download en_core_web_sm

echo.
echo [3/3] Starting Local AI Service...
echo The service will run on http://127.0.0.1:8000
echo Keep this window open!
echo.
python main.py

pause
