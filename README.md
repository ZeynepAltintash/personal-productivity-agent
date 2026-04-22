# Personal Productivity Agent

This repository is split into two independent services:
- `backend/` -> FastAPI service
- `frontend/` -> React + Vite web app

## Run Backend

```powershell
cd "C:\Users\zaspa\New folder\backend"
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
py -m uvicorn main:app --reload --port 8000
```

Health check:
- `http://127.0.0.1:8000/health`

## Run Frontend

```powershell
cd "C:\Users\zaspa\New folder\frontend"
npm install
$env:VITE_API_BASE_URL="http://127.0.0.1:8000"
npm run dev
```

Frontend URL:
- `http://127.0.0.1:5173`

## Planning Document

Execution plan for LLM agents is in:
- `plan.md`
