# Personal Productivity Agent - Execution Plan (Backend + Frontend)

## Task Schema Template
```json
{
  "id": "TASK-XXX",
  "title": "",
  "service": "backend | frontend | shared",
  "status": "pending | done | blocked",
  "priority": "high | medium | low",
  "depends_on": [],
  "objective": "",
  "outputs": [],
  "steps": [],
  "verification": [],
  "acceptance_criteria": "",
  "verification_notes": ""
}
```

## Shared Tasks
```json
[
  {
    "id": "TASK-001",
    "title": "Initialize repository structure",
    "service": "shared",
    "status": "pending",
    "priority": "high",
    "depends_on": [],
    "objective": "Create isolated backend and frontend services",
    "outputs": [
      "backend/",
      "frontend/",
      "README.md (root)"
    ],
    "steps": [
      "Create backend directory",
      "Create frontend directory",
      "Add placeholder README in backend and frontend",
      "Add root README explaining two-service architecture"
    ],
    "verification": [
      "dir"
    ],
    "acceptance_criteria": "Both services exist and are separated",
    "verification_notes": ""
  },
  {
    "id": "TASK-010",
    "title": "Production readiness and documentation",
    "service": "shared",
    "status": "pending",
    "priority": "medium",
    "depends_on": ["TASK-009"],
    "objective": "Make project clone-and-run ready",
    "outputs": [
      "README.md",
      "backend/README.md",
      "frontend/README.md"
    ],
    "steps": [
      "Write full setup guide",
      "Add run commands for both services",
      "Document common troubleshooting",
      "Verify fresh clone execution"
    ],
    "verification": [
      "Fresh terminal: backend setup and run",
      "Fresh terminal: frontend setup and run"
    ],
    "acceptance_criteria": "New user can run project in under 15 minutes",
    "verification_notes": ""
  }
]
```

## Backend Tasks
```json
[
  {
    "id": "TASK-002",
    "title": "Initialize FastAPI backend",
    "service": "backend",
    "status": "pending",
    "priority": "high",
    "depends_on": ["TASK-001"],
    "objective": "Create runnable backend with health endpoint",
    "outputs": [
      "backend/app/main.py",
      "backend/requirements.txt"
    ],
    "steps": [
      "Install fastapi, uvicorn, apscheduler",
      "Create FastAPI app instance",
      "Implement GET /health returning {\"status\":\"ok\"}",
      "Add uvicorn run command in backend README"
    ],
    "verification": [
      "cd backend && py -m uvicorn app.main:app --reload",
      "curl http://127.0.0.1:8000/health"
    ],
    "acceptance_criteria": "Health endpoint returns HTTP 200 and JSON status ok",
    "verification_notes": ""
  },
  {
    "id": "TASK-004",
    "title": "SQLite schema and persistence layer",
    "service": "backend",
    "status": "pending",
    "priority": "high",
    "depends_on": ["TASK-002"],
    "objective": "Persist tasks in SQLite",
    "outputs": [
      "backend/app/db.py",
      "backend/app/models.py"
    ],
    "steps": [
      "Initialize SQLite connection",
      "Create task table on startup if not exists",
      "Implement CRUD helper functions"
    ],
    "verification": [
      "Insert test task via script",
      "Restart backend and verify persistence"
    ],
    "acceptance_criteria": "Data persists across restarts",
    "verification_notes": ""
  },
  {
    "id": "TASK-005",
    "title": "REST API for task management",
    "service": "backend",
    "status": "pending",
    "priority": "high",
    "depends_on": ["TASK-004"],
    "objective": "Expose full CRUD over HTTP",
    "outputs": [
      "POST /tasks",
      "GET /tasks?scope=all|today|pending|completed",
      "PATCH /tasks/{id}/complete",
      "DELETE /tasks/{id}"
    ],
    "steps": [
      "Define request and response schemas",
      "Implement CRUD routes",
      "Implement scope filtering logic",
      "Return consistent JSON responses"
    ],
    "verification": [
      "curl POST /tasks",
      "curl GET /tasks",
      "curl PATCH /tasks/{id}/complete",
      "curl DELETE /tasks/{id}"
    ],
    "acceptance_criteria": "All CRUD operations work correctly",
    "verification_notes": ""
  },
  {
    "id": "TASK-007",
    "title": "Reminder API",
    "service": "backend",
    "status": "pending",
    "priority": "medium",
    "depends_on": ["TASK-005"],
    "objective": "Return near-due pending tasks",
    "outputs": [
      "GET /reminders?minutes_ahead=60"
    ],
    "steps": [
      "Filter pending tasks by due_at",
      "Return tasks within time window"
    ],
    "verification": [
      "Create task due soon",
      "Call reminders endpoint and verify output"
    ],
    "acceptance_criteria": "Only near-due pending tasks are returned",
    "verification_notes": ""
  },
  {
    "id": "TASK-008",
    "title": "Daily summary endpoint",
    "service": "backend",
    "status": "pending",
    "priority": "medium",
    "depends_on": ["TASK-005"],
    "objective": "Aggregate daily task stats",
    "outputs": [
      "GET /summary/today"
    ],
    "steps": [
      "Query tasks scoped to today",
      "Aggregate total, completed, pending counts",
      "Return JSON response"
    ],
    "verification": [
      "Seed tasks for today",
      "Call summary endpoint and compare with DB state"
    ],
    "acceptance_criteria": "Daily stats are accurate",
    "verification_notes": ""
  }
]
```

## Frontend Tasks
```json
[
  {
    "id": "TASK-003",
    "title": "Initialize React frontend with Vite",
    "service": "frontend",
    "status": "pending",
    "priority": "high",
    "depends_on": ["TASK-001"],
    "objective": "Create running frontend dashboard shell",
    "outputs": [
      "frontend/src/",
      "frontend/package.json",
      "frontend/.env.example"
    ],
    "steps": [
      "Initialize Vite React project",
      "Add VITE_API_BASE_URL environment variable",
      "Create dashboard layout shell",
      "Ensure app runs without API dependency"
    ],
    "verification": [
      "cd frontend && npm install",
      "cd frontend && npm run dev"
    ],
    "acceptance_criteria": "Frontend loads with no runtime errors",
    "verification_notes": ""
  },
  {
    "id": "TASK-006",
    "title": "Connect frontend to backend API",
    "service": "frontend",
    "status": "pending",
    "priority": "high",
    "depends_on": ["TASK-003", "TASK-005"],
    "objective": "Enable full task lifecycle from UI",
    "outputs": [
      "Task list UI",
      "Create task form",
      "Complete and delete buttons"
    ],
    "steps": [
      "Create API client module",
      "Fetch and render tasks",
      "Implement create task form submit",
      "Implement complete and delete actions"
    ],
    "verification": [
      "Manual browser testing with backend running"
    ],
    "acceptance_criteria": "User can fully manage tasks in UI",
    "verification_notes": ""
  },
  {
    "id": "TASK-009",
    "title": "Frontend reminders and summary UI",
    "service": "frontend",
    "status": "pending",
    "priority": "medium",
    "depends_on": ["TASK-006", "TASK-007", "TASK-008"],
    "objective": "Display reminders and daily summary in dashboard",
    "outputs": [
      "Reminder panel",
      "Daily summary panel"
    ],
    "steps": [
      "Fetch reminders endpoint",
      "Fetch daily summary endpoint",
      "Render dashboard panels",
      "Refresh data after task actions"
    ],
    "verification": [
      "Manual browser testing for data sync"
    ],
    "acceptance_criteria": "UI stays synchronized with backend",
    "verification_notes": ""
  }
]
```

## Suggested Execution Order
```text
TASK-001
TASK-002 + TASK-003
TASK-004
TASK-005
TASK-006
TASK-007 + TASK-008
TASK-009
TASK-010
```
