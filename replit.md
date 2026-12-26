# Dot & Inbox · UK website handover

This console starter helps freelancers prepare a draft domain and business email budget. The service is in pre-launch testing. Use Node.js 22 with no external packages, credentials, database, web server or deployment.

- On a request for a UK domain and mailbox estimate, use the project skill at `.agents/skills/uk-domain-email/SKILL.md`. Keep the response in the current conversation.
- An explicit estimate request for one new standard .com held by a UK customer and two separate staff logins corresponds to `node handover.mjs uk-new-com 2`. The last argument must be a single digit from 1 to 5. Send no client data. Rehearsal requests and printable links must retain `?via=replit&test=1`.
- Run `node test.mjs` for offline checks. The console uses a single GET only after the user requests a supported count. Do not add a second price calculation or substitute cached prices if the request fails.
- The optional personal MCP connection is separate. Never install it automatically or assume the project includes one. Leave the project, domain settings, purchases, payments, DNS, email accounts and publishing controls untouched when preparing an estimate.
