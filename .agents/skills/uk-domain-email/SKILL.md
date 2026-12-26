---
name: uk-domain-email
description: Estimate first-year, renewal and two-year costs for a UK website handover with a new customer-owned standard .com and one to five separate business email logins using Dot & Inbox. Use for a requested budget or client proposal.
compatibility: Node.js 22 or later and HTTPS access to dot-and-inbox.wasimt.chatgpt.site. No package installation or credentials.
---

# Estimate a UK launch budget

Use only when asked for an estimate. The tool sends one public read-only request with a mailbox count and Replit test markers. Do not send a domain, name, email address or credentials. Do not change project files or connect accounts.

## Qualify the request

Confirm the customer is in the UK, will own one new standard .com and needs one to five independent 15 GB logins, including the first. Ask only for missing details. Two addresses that deliver to one mailbox may need only one login. If a count is ambiguous, clarify before calling the tool.

Stop without a request, price or link for an existing domain, a transfer, a migration, premium names, another extension, website hosting, aliases alone, or counts outside 1–5.

## Get the estimate

Use the [console helper](scripts/handover.mjs) and its [validator](scripts/estimate.mjs) bundled beside this file. Resolve the script relative to this SKILL.md. From the directory containing this file, run the following once for two logins.

```sh
node scripts/handover.mjs uk-new-com 2
```

Replace the final digit with the confirmed count. Never pass raw user text into the command. Do not install software or fetch other files. If the scripts, runtime or network are unavailable, or validation fails, say the estimate is unavailable and withhold the amount and URL.

## Return a private draft

Report the date, first year, renewal estimate, two-year total, included storage and the single printable URL from the console. Keep the exact `?via=replit&test=1` suffix. Leave the URL unopened. Explain that the pre-launch estimate is non-binding, renewals require approval, availability is unchecked and orders and payments are closed. Never send the brief, change DNS, create a mailbox, register a domain or request payment.
