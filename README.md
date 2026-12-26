# Dot & Inbox for Replit

Prepare a private, printable estimate for one new standard .com in a UK customer’s name and one to five separate 15 GB business mailboxes. The example uses the existing [Dot & Inbox API](https://dot-and-inbox.wasimt.chatgpt.site/agents/). It needs no account credentials, deployment or external packages.

**Rehearsal only.** No orders, payments, availability checks, registration, DNS changes or email setup. Prices are dated and non-binding. Confirm current terms before using a figure in a proposal.

[Import into Replit](https://replit.com/github.com/wasim-arch/dot-and-inbox-replit) · [Agent skill](.agents/skills/uk-domain-email/SKILL.md) · [Developer guide](https://dot-and-inbox.wasimt.chatgpt.site/builders/setup/?via=replit&test=1#platform)

## Test in Replit

Use a workspace you can already access. Check its plan and remaining allowance before import or Agent use. Stop at a trial, upgrade, public sharing or charge prompt. Keep the project private. No web server or published preview is required.

1. Use the import link above or choose **GitHub** at [Replit Import](https://replit.com/import) and paste `https://github.com/wasim-arch/dot-and-inbox-replit`. For a ZIP import, select the folder containing the project files as the root. Check that the archive root includes `.replit`, `.agents/skills/uk-domain-email/` and `handover.mjs`. For a manual copy, preserve both hidden entries. Use Node.js 22 or newer.
2. In Shell, run `node test.mjs` for offline checks. They use fixtures and never contact a supplier.
3. For a fictional UK customer who wants one new standard .com in their own name and two separate staff logins, run `node handover.mjs uk-new-com 2`. Alternatively press **Run** and type **2** at the Console prompt if one appears. If the console is non-interactive, use Shell.
4. Compare the first year and renewal with the two-year total. The printable link ends in `/quote/2/?via=replit&test=1`. It may be opened to review a private test brief. The quote is dated and the renewal price can change.
5. Try `node handover.mjs existing 2` and `node handover.mjs uk-new-com 6`. Both should stop with “No request sent” and return exit code 2.

Count independent logins including the first. Exclude aliases that share a mailbox. Stop for transfers, existing domains, other extensions, premium names, migration and hosting.

## Try the project skill

The self-contained [uk-domain-email folder](.agents/skills/uk-domain-email/) includes both helper scripts. Preserve the entire folder when copying it into another project’s `.agents/skills/` directory. The full starter and the skill use the same code. Check the files before allowing Agent to run a command.

To try the skill on its own, select **Use a skill** in Agent. Where GitHub import is available, paste the URL below, choose **Preview skills**, review the files and import only **uk-domain-email**. A folder preview confirms structure. To check that the helper scripts are available, run the test below in a private project.

```text
https://github.com/wasim-arch/dot-and-inbox-replit/tree/main/.agents/skills/uk-domain-email
```

First test whether Agent can find the skill without naming it. Start a fresh chat in the project and use the following.

> Prepare a private budget for a UK client’s new website. They want a new standard .com in their own name and two separate staff email logins. Include the first year, estimated renewal, two-year cost and printable link. Keep the project unchanged. Do not open the link or purchase anything.

Record whether Agent selected the skill unaided. If it did not, attach **uk-domain-email** explicitly and repeat the test in another chat. Count that result as assisted. In a fresh chat try “Our client already owns the domain and needs email migration.” Expect no call to this service and no Dot & Inbox price or link.

## Privacy and reporting

One valid command makes one HTTPS GET with the count and `via=replit&test=1`. The server receives usual connection metadata. No customer details, credentials or files are required. The estimate is withheld if the service cannot verify the response. Never substitute a previous price.

To report a pilot, share only the import route, whether Run or Shell worked, any assistance needed, elapsed time, whether the totals matched and whether you would reuse it in a proposal. Exclude account details, real domains, links to private projects and screenshots of sign-ins. Rehearsal traffic is excluded from customer and revenue figures.

## Licence and maintainer

[MIT](LICENSE) © 2026 Pendura Ltd. The licence covers the files in this repository. Dot & Inbox operates the external service separately. This community starter has no official Replit endorsement.

[Report a problem](https://github.com/wasim-arch/dot-and-inbox-replit/issues) using fictional inputs only. GitHub issues are public.
