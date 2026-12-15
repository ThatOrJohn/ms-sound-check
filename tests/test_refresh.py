from datetime import datetime, timedelta, timezone

from scripts.check_refresh import needs_refresh


def test_catch_up_gate():
    now = datetime(2026, 12, 15, 16, tzinfo=timezone.utc)
    for minutes in [-1, 0, 120, 299, 300, 360]:
        stamp = (now - timedelta(minutes=minutes)).isoformat()
        assert needs_refresh({"generated_at": stamp}, now) == (minutes < 0 or minutes >= 300)
    for snapshot in [None, {}, {"generated_at": "broken"}, {"generated_at": "2026-12-15"}]:
        assert needs_refresh(snapshot, now)
