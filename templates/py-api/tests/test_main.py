"""Tests for the HTTP surface."""

from __future__ import annotations

from fastapi.testclient import TestClient

from api import __version__
from api.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "version": __version__}


def test_unknown_route_is_404() -> None:
    assert client.get("/nope").status_code == 404
