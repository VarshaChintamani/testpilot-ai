# TestPilot AI

TestPilot AI is an AI-powered software testing assistant designed to simplify software testing. The goal is to help developers understand requirements, generate test cases, create automation scripts, and analyze test results in one place.

## Tech Stack

**Frontend**
- React
- TypeScript
- Material UI

**Backend**
- Python
- FastAPI

## Current Features

- Dark-themed testing dashboard
- Backend health check
- Create and view testing projects
- Add and view project requirements
- Manage requirement priority and status

## Planned Features

- AI-powered requirement analysis
- Automatic test case generation
- Playwright automation script generation
- Automated test execution
- Test failure analysis
- Bug report generation

## Project Structure

```text
testpilot-ai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── App.css
│   └── package.json
│
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/VarshaChintamani/testpilot-ai.git
cd testpilot-ai
```

### 2. Start the backend

```bash
cd backend

python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend API documentation:

http://127.0.0.1:8000/docs

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal, usually:

http://localhost:5173

## Current Development Status

TestPilot AI is under active development. The frontend and backend are connected, and project and requirement management APIs are available.

Project and requirement data currently use in-memory storage, so the data resets when the backend restarts. Database persistence and AI-powered testing workflows are planned for upcoming development.

## Author

**Varsha Chintamani**

[GitHub Repository](https://github.com/VarshaChintamani/testpilot-ai)
