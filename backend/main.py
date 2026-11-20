"""Python backend entry point. Health reports process liveness, not DB readiness."""
from fastapi import FastAPI
from schemas import HealthResponse

app = FastAPI(title="Atherva Automations Backend")


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok")
