from datetime import datetime

from fastapi import FastAPI

app = FastAPI(title="Personal Productivity Agent API", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "backend", "timestamp": datetime.utcnow().isoformat()}
