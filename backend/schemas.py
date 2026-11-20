"""Pydantic request and response schemas for future Python API routes."""
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
