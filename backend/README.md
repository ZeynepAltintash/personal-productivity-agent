# Backend Service

FastAPI backend for Personal Productivity Agent.

## Setup

```powershell
cd "C:\Users\zaspa\New folder\backend"
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

## Run

```powershell
py -m uvicorn main:app --reload --port 8000
```

## Verify

- Health: `http://127.0.0.1:8000/health`
