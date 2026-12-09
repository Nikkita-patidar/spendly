# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Spendly — a Flask + SQLite expense tracker built as a step-by-step teaching project. Much of the app is intentionally unimplemented scaffolding: placeholder routes in `app.py` return strings like `"... coming in Step N"`, and `database/db.py` is only a comment describing what to build. When implementing a feature, match the step it belongs to rather than building ahead.

## Commands

A Windows virtualenv lives in `venv/` (gitignored).

```powershell
venv\Scripts\Activate.ps1          # activate (PowerShell)
pip install -r requirements.txt    # flask, werkzeug, pytest, pytest-flask
python app.py                      # dev server with debug on http://localhost:5001 (not 5000)
pytest                             # run tests (none exist yet)
pytest path/to/test_file.py::test_name   # single test
```

There is no linter or build step configured.

## Architecture

- `app.py` — the single Flask app object and all routes. No blueprints or app factory. Real routes so far: `/`, `/register`, `/login`, `/terms`, `/privacy` (GET-only, render templates). Placeholders: `/logout` (Step 3), `/profile` (Step 4), `/expenses/add` (Step 7), `/expenses/<id>/edit` (Step 8), `/expenses/<id>/delete` (Step 9).
- `database/db.py` — to be written in Step 1. Expected API: `get_db()` (SQLite connection with `row_factory` set and foreign keys enabled), `init_db()` (`CREATE TABLE IF NOT EXISTS` for all tables), `seed_db()` (sample dev data). The DB file `expense_tracker.db` is gitignored.
- `templates/` — Jinja2; every page extends `base.html`, which provides the navbar, footer, and the blocks `title`, `head` (page-specific CSS), `content`, and `scripts` (page-specific JS). `login.html`/`register.html` already contain POST forms and an `{% if error %}` slot that the backend doesn't yet handle.
- `static/css/style.css` — global styles and design tokens as CSS custom properties in `:root` (`--ink*`, `--paper*`, `--accent*`, `--danger`, radii, `--font-display` DM Serif Display / `--font-body` DM Sans). Reuse these variables instead of hard-coding colors. Page-specific CSS goes in its own file (e.g. `landing.css` with `lp-` prefixed classes) loaded via the `head` block.
- `static/js/` — vanilla JS, no framework or bundler. `main.js` is loaded on every page; page-specific scripts (e.g. `landing.js`, the YouTube modal) are self-contained IIFEs that bail out early if their elements aren't present.

## Conventions

- Currency/copy is India-focused ("Track every rupee") — use ₹ for amounts.
- Commit messages follow `<area>: <short description>` (e.g. `landing: add privacy policy page and route`).
