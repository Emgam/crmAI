# CrmAI.net

![.NET](https://img.shields.io/badge/.NET-8.0-blue) ![React](https://img.shields.io/badge/React-18-blueviolet) ![Python](https://img.shields.io/badge/Python-3.10+-yellowgreen) ![MongoDB](https://img.shields.io/badge/MongoDB-Local-green) ![License](https://img.shields.io/badge/License-MIT-lightgrey)

**CrmAI.net** is an AI-powered Client Relationship Management (CRM) system that automatically analyzes client data to determine priority, generate summaries, and extract keywords using Google’s Gemini AI.

---

## Project Structure

CrmAI.net/
│
├─ CrmAI/ # Backend (.NET Core 8)
│ ├─ CrmAI.API/ # Web API project
│ ├─ CrmAI.Application/ # Business logic
│ ├─ CrmAI.Domain/ # Domain models
│ └─ CrmAI.Infrastructure/# DB & external services
│
├─ crmai-frontend/ # Frontend (React 18 + TypeScript + Vite)
│ ├─ src/
│ ├─ public/
│ └─ package.json
│
└─ CrmAI.LocalAI/ # AI Service (Python FastAPI)
├─ main.py
├─ requirements.txt
└─ .env
Backend: Visit http://localhost:5000/swagger to see the API documentation.

---

### Backend (`/CrmAI`)
- **Technology:** ASP.NET Core 8.0 Web API  
- **Architecture:** Clean Architecture (API, Application, Domain, Infrastructure)  
- **Database:** MongoDB (Local)  
- **Key Features:**  
  - JWT Authentication  
  - Client Management  
  - Integration with a local AI service  
- **Endpoints:** Interactive Swagger UI available at [http://localhost:5000/swagger](http://localhost:5000/swagger)  

### Frontend (`/crmai-frontend`)
- **Technology:** React 18, TypeScript, Vite  
- **Styling:** Glassmorphism design with Vanilla CSS  
- **State Management:** React Hooks and Axios for API calls  
- **Icons:** Lucide-react  

### AI Service (`/CrmAI.LocalAI`)
- **Technology:** Python FastAPI  
- **AI Engine:** Google Gemini (via `google-genai` library)  
- **Role:** Processes raw client text and returns structured analysis (Priority, Summary, Keywords)  

---

## Prerequisites

Before running the project, ensure you have:

- .NET 8 SDK  
- Node.js (LTS)  
- Python 3.10+  
- MongoDB Community Server (running on default port 27017)  
- Google Gemini API Key (obtain from [Google AI Studio](https://ai.google))  

---

## How to Run the Project

### Step 1: Start the AI Service (Python)
1. Open a terminal in `CrmAI.LocalAI`.
2. (Optional) Create a virtual environment:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate   # Windows
   source venv/bin/activate  # Mac/Linux
Install dependencies:

pip install -r requirements.txt


Create a .env file in CrmAI.LocalAI/ and add your API key:

GOOGLE_GEMINI_API_KEY=your_actual_key_here


Run the AI service:

python main.py


The AI service will run on http://localhost:8000
.

Step 2: Start the Backend (.NET)

Open a terminal in CrmAI.

Navigate to the API project:

cd CrmAI.API


Ensure MongoDB is running on your machine.

(Optional) Update appsettings.json if your MongoDB or JWT settings differ.

Run the backend:

dotnet run


The backend will run on http://localhost:5000
.

Step 3: Start the Frontend (React)

Open a terminal in crmai-frontend.

Install dependencies:

npm install


Start the development server:

npm run dev


The frontend will be available at http://localhost:5173
.

Verification

AI Service: Visit http://localhost:8000/health
 to confirm the AI engine is loaded.

Backend: Open Swagger UI at http://localhost:5000/swagger
 to test endpoints.

Frontend: Access http://localhost:5173
 and interact with the UI.

Contributing

Contributions are welcome! Please follow these steps:

Fork the repository.

Create a feature branch: git checkout -b feature/YourFeatureName.

Commit your changes: git commit -m "Add new feature".

Push to the branch: git push origin feature/YourFeatureName.

Open a Pull Request.

Please ensure code follows the project structure and is properly tested before submitting.

Future Features

Integration with other AI models for enhanced analysis.

Multi-user authentication with role-based permissions.

Real-time notifications for client activity.

Advanced dashboard analytics for sales insights.

Mobile-friendly frontend version.

License

This project is licensed under the MIT License.


---


Frontend: Login or Register, then try adding a client. The AI should automatically analyze the description after you save.
