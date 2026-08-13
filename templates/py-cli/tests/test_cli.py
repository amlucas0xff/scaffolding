"""Tests for the command-line interface."""

from __future__ import annotations

from typer.testing import CliRunner

from app import __version__
from app.cli import app

runner = CliRunner()


def test_version() -> None:
    result = runner.invoke(app, ["--version"])
    assert result.exit_code == 0
    assert __version__ in result.stdout


def test_greet() -> None:
    result = runner.invoke(app, ["greet", "world"])
    assert result.exit_code == 0
    assert "Hello, world!" in result.stdout


def test_greet_loud() -> None:
    result = runner.invoke(app, ["greet", "world", "--loud"])
    assert result.exit_code == 0
    assert "HELLO, WORLD!" in result.stdout


def test_no_args_shows_help() -> None:
    result = runner.invoke(app, [])
    assert result.exit_code != 0
