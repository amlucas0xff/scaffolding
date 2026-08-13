"""Command-line entry point."""

from __future__ import annotations

import typer

from app import __version__

app = typer.Typer(
    add_completion=False,
    help="A command-line application.",
    no_args_is_help=True,
)


def _version_callback(value: bool) -> None:
    if value:
        typer.echo(__version__)
        raise typer.Exit


@app.callback()
def main(
    _version: bool = typer.Option(
        False,
        "--version",
        callback=_version_callback,
        is_eager=True,
        help="Show the version and exit.",
    ),
) -> None:
    """A command-line application."""


@app.command()
def greet(name: str, loud: bool = False) -> None:
    """Greet NAME."""
    message = f"Hello, {name}!"
    typer.echo(message.upper() if loud else message)


if __name__ == "__main__":
    app()
