#!/usr/bin/env python3
"""Pull Garmin Connect activities and update public/fitness.json.

Uses the free Garmin Connect Personal API:
  1. Exchange GARMIN_API_KEY for a 24-hour bearer token.
  2. Read all activities with the search endpoint (100 per page).
  3. Build the Fitness and Runner card text and write public/fitness.json.
  4. If the numbers did not change, leave the file alone (no empty commits).

Run locally:  GARMIN_API_KEY=... python3 scripts/sync_garmin.py [--dry-run]
"""

from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

TOKEN_URL = (
    "https://personal.connectapi.garmin.com"
    "/personalapitoken-service/personal-api/personal-api-key/token"
)
ACTIVITIES_URL = (
    "https://personal.connectapi.garmin.com"
    "/activitylist-service/activities/search/activities"
)
PAGE_SIZE = 100
MAX_PAGES = 60
OUTPUT = Path(__file__).resolve().parent.parent / "public" / "fitness.json"

# Best road efforts, recorded in Strava from the same Garmin activities.
# Change this line when you set a new personal best.
BEST_EFFORTS = "Best efforts: 5K in 24:15, 10K in 49:19 and a half marathon in 1:46:21."


def _request(url: str, headers: dict[str, str], method: str = "GET") -> str:
    req = urllib.request.Request(url, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.read().decode("utf-8")
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", errors="replace")
        if err.code == 429:
            wait = 60
            try:
                wait = int(json.loads(body).get("retryInSeconds", 60))
            except Exception:
                pass
            raise RateLimited(min(wait, 120)) from err
        raise RuntimeError(f"{method} {url} failed with HTTP {err.code}: {body[:200]}") from err


class RateLimited(Exception):
    pass


def obtain_token(api_key: str) -> str:
    """Exchange the Personal API key for a bearer token valid for 24 hours."""
    text = _request(TOKEN_URL, {"Authorization": f"ApiKey {api_key}", "Accept": "*/*"}, "POST")
    token = text.strip()
    if token.count(".") != 2:
        raise RuntimeError("Garmin did not return a JWT access token")
    return token


def fetch_activities(token: str) -> list[dict]:
    """Return every activity in the account, newest first."""
    headers = {"Authorization": f"Bearer {token}", "Accept": "*/*"}
    activities: list[dict] = []
    for page in range(MAX_PAGES):
        query = urllib.parse.urlencode({"start": page * PAGE_SIZE, "limit": PAGE_SIZE})
        text = _request(f"{ACTIVITIES_URL}?{query}", headers)
        rows = json.loads(text) if text.strip() else []
        if not rows:
            break
        activities.extend(rows)
        if len(rows) < PAGE_SIZE:
            break
    return activities


def type_key(activity: dict) -> str:
    """Garmin returns activityType as {"typeId": 1, "typeKey": "running"}."""
    value = activity.get("activityType")
    if isinstance(value, dict):
        return str(value.get("typeKey") or "").lower()
    return str(value or "").lower()


def kind(key: str) -> str:
    if key == "running" or key.endswith("_running") or key in {"track_running", "trail_running"}:
        return "run"
    if "cycling" in key or "biking" in key:
        return "ride"
    if key in {"strength_training", "weight_training"}:
        return "strength"
    return "other"


def fmt_km(metres: float) -> str:
    return f"{metres / 1000:.1f}"


def fmt_duration(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int(round((seconds % 3600) / 60))
    if minutes == 60:
        hours += 1
        minutes = 0
    return f"{hours}h {minutes}m"


def build_cards(activities: list[dict], year: int) -> dict[str, str]:
    runs, rides, strength = [], [], []
    for activity in activities:
        group = kind(type_key(activity))
        if group == "run":
            runs.append(activity)
        elif group == "ride":
            rides.append(activity)
        elif group == "strength":
            strength.append(activity)

    def started_in(activity: dict, wanted: int) -> bool:
        start = str(activity.get("startTimeLocal") or "")
        return start.startswith(f"{wanted}-")

    def distance(rows: list[dict]) -> float:
        return sum(float(r.get("distance") or 0) for r in rows)

    def duration(rows: list[dict]) -> float:
        return sum(float(r.get("duration") or 0) for r in rows)

    runs_this_year = [r for r in runs if started_in(r, year)]
    strength_this_year = [s for s in strength if started_in(s, year)]

    fitness = (
        f"{len(strength_this_year)} weight-training sessions in {year}, "
        f"{fmt_duration(duration(strength_this_year))} in total. "
        f"On the bike: {len(rides)} rides and {fmt_km(distance(rides))} km all time."
    )
    runner = (
        f"{len(runs)} runs and {fmt_km(distance(runs))} km on Garmin all time, "
        f"{fmt_km(distance(runs_this_year))} km of it in {year}. {BEST_EFFORTS}"
    )
    return {"fitness": fitness, "runner": runner}


def main() -> int:
    dry_run = "--dry-run" in sys.argv[1:]
    api_key = os.environ.get("GARMIN_API_KEY", "").strip()
    if not api_key:
        print("GARMIN_API_KEY is not set. Create a Personal API key in Garmin Connect and add it as a repository secret.", file=sys.stderr)
        return 1

    for attempt in range(4):
        try:
            token = obtain_token(api_key)
            activities = fetch_activities(token)
            break
        except RateLimited as wait:
            if attempt == 3:
                raise
            time.sleep(float(wait))

    year = datetime.now(timezone.utc).year
    cards = build_cards(activities, year)

    existing = {}
    if OUTPUT.exists():
        try:
            existing = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except Exception:
            existing = {}

    print(f"Garmin activities: {len(activities)}")
    for key, text in cards.items():
        print(f"  {key}: {text}")

    if existing.get("cards") == cards and existing.get("source") == "garmin":
        print("No change. fitness.json stays as it is.")
        return 0

    payload = {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "garmin",
        "cards": cards,
    }
    rendered = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"
    if dry_run:
        print(rendered)
        return 0
    OUTPUT.write_text(rendered, encoding="utf-8")
    print(f"Wrote {OUTPUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
