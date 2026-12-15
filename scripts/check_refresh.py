"""Check the published snapshot before spending a full run on a catch-up."""
import json
import sys
from datetime import datetime, timedelta, timezone
from urllib.request import urlopen


def needs_refresh(snapshot, now):
    try:
        age = now - datetime.fromisoformat(snapshot["generated_at"])
    except (KeyError, TypeError, ValueError, OverflowError):
        return True
    return not timedelta(0) <= age < timedelta(hours=5)


if __name__ == "__main__":
    url = "https://thatorjohn.github.io/ms-sound-check/data/ms/latest.json"
    try:
        with urlopen(url, timeout=15) as response:
            snapshot = json.load(response)
    except (OSError, ValueError) as exc:
        print(f"Could not read deployed snapshot ({exc}). Requesting an update.", file=sys.stderr)
        snapshot = None
    due = needs_refresh(snapshot, datetime.now(timezone.utc))
    print(f"due={str(due).lower()}")
