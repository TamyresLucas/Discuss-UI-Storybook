#!/usr/bin/env python3
"""Email one short notice when a PR is opened for review or merged (.github/workflows/announce-pr.yml).

The only email the repo sends on purpose; everything else stays in GitHub (see the Contributing page, Notifications).
Reads the PR from the event payload (GITHUB_EVENT_PATH) and the mail settings from the environment:
SMTP_SERVER, SMTP_PORT (465 = SSL, otherwise STARTTLS), SMTP_USERNAME, SMTP_PASSWORD, MAIL_FROM, MAIL_TO
(comma-separated). Missing settings: prints a notice and exits 0, so a fork or an unconfigured repo never fails a run.
Locally: GITHUB_EVENT_PATH=event.json python3 scripts/announce-pr.py --dry-run
"""
import json
import os
import smtplib
import ssl
import sys
from email.message import EmailMessage

dry = "--dry-run" in sys.argv
event = json.load(open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8"))
action, pr = event.get("action"), event["pull_request"]
repo = event["repository"]["full_name"]

if action == "closed" and pr.get("merged"):
    kind = "merged"
elif action in ("opened", "ready_for_review", "reopened") and not pr.get("draft"):
    kind = "opened"
else:
    print(f"Nothing to announce ({action}, draft={pr.get('draft')}, merged={pr.get('merged')}).")
    sys.exit(0)

title, number, url = pr["title"], pr["number"], pr["html_url"]
author = pr["user"]["login"]
labels = ", ".join(label["name"] for label in pr.get("labels", [])) or "none"
who = (pr.get("merged_by") or {}).get("login", "unknown") if kind == "merged" else author
summary = (pr.get("body") or "").strip().split("\n\n")[0].strip()
if len(summary) > 600:
    summary = summary[:600].rsplit(" ", 1)[0] + " …"

msg = EmailMessage()
msg["Subject"] = f"[{repo.split('/')[-1]}] {kind.capitalize()}: {title} (#{number})"
msg.set_content(
    "\n".join(
        line
        for line in [
            f"{title} (#{number})",
            f"{kind.capitalize()} by {who}. Author: {author}. Labels: {labels}.",
            "",
            summary,
            "" if summary else None,
            url,
            "",
            "You get this because you're on this repo's PR announcement list. GitHub's own emails are separate:",
            "set the repo's Watch to 'Participating and @mentions' to get only these two notices per PR.",
        ]
        if line is not None
    )
)

if dry:
    print(msg)
    sys.exit(0)

env = {key: os.environ.get(key, "").strip() for key in ("SMTP_SERVER", "SMTP_PORT", "SMTP_USERNAME", "SMTP_PASSWORD", "MAIL_FROM", "MAIL_TO")}
missing = [key for key, value in env.items() if not value]
if missing:
    secret = {"MAIL_TO": "PR_ANNOUNCE_TO"}
    print(f"::notice::PR announcement not sent: missing secrets {', '.join(secret.get(key, key) for key in missing)}.")
    sys.exit(0)

recipients = [address.strip() for address in env["MAIL_TO"].split(",") if address.strip()]
msg["From"] = env["MAIL_FROM"]
msg["To"] = env["MAIL_FROM"]  # recipients go in Bcc (the envelope only), so nobody's address is shown to the others
port = int(env["SMTP_PORT"])
context = ssl.create_default_context()
if port == 465:
    server = smtplib.SMTP_SSL(env["SMTP_SERVER"], port, context=context, timeout=30)
else:
    server = smtplib.SMTP(env["SMTP_SERVER"], port, timeout=30)
    server.starttls(context=context)
with server:
    server.login(env["SMTP_USERNAME"], env["SMTP_PASSWORD"])
    server.send_message(msg, to_addrs=recipients)
print(f"Announced '{kind}' for #{number} to {len(recipients)} recipient(s).")
