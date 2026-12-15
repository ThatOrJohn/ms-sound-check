# 0048. Catch up after missed updates and date the briefing

- **Status** Accepted
- **Date** 2026-12-15

## Why

GitHub can delay or miss scheduled runs. The health job only checks data when a run starts.
A successful push to the data branch can also precede a failed Pages deploy.

## Decision

Keep the usual four-hour schedule at 00:18, 04:18 and so on in UTC. At 02:31, 06:31 and every
four hours thereafter, a small read-only job checks the published `data/ms/latest.json`.
Use its UTC `generated_at` because it describes the snapshot readers actually received.
If the previous regular run was missed, the snapshot should be roughly six hours old.
Five hours allows some scheduling drift. A missing, unreadable, future or malformed timestamp
also requests the normal update. Only a fresh snapshot skips the update, deployment and health jobs.
Manual runs, PRs and the monthly rebuild bypass the age check. A recovery run does not repeat
missed monthly training. If the Pages address changes, update `scripts/check_refresh.py`.

Both schedules depend on GitHub. A prolonged outage still needs intervention or an independent
scheduler. No external service, credentials or new repository permissions are required.

## What readers see

The snapshot time stays visible in Central time even without JavaScript. With JavaScript, the
browser checks the displayed snapshot every minute and on tab visibility changes. At six hours
it warns that conditions and advisories may have changed and links to the agencies. This gives
a routine run two hours of leeway. An open tab can show the warning even after a successful
deployment. Reload to get the latest page. The separate reading-age warning uses Gulf Coast
calendar dates. Source-specific checks at build time still apply.

On narrow screens the headline and shortcuts precede the readings. Desktop keeps the readings
above the map. Explicit links take precedence over a remembered activity. Beach reports distinguish
when we checked MDEQ from when a sample was collected.
