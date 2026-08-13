"""Application entry point."""

from __future__ import annotations

from fastapi import FastAPI
from pydantic import BaseModel

from api import __version__
from api.config import settings

app = FastAPI(title=settings.app_name, version=__version__, debug=settings.debug)


class Health(BaseModel):
    """Health check response."""

    status: str
    version: str


@app.get("/health")
async def health() -> Health:
    """Report that the service is up."""
    return Health(status="ok", version=__version__)
