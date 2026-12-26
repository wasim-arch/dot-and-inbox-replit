import { createInterface } from 'node:readline/promises';
import { estimate } from './estimate.mjs';

const args = process.argv.slice(2);
let answer;
if (!args.length) {
  console.log([
    'Dot & Inbox · UK launch rehearsal',
    '',
    'Use only for one new standard .com held by a UK client.',
    'Exclude premium names, existing domains, transfers, migrations and hosting requests.',
    'Count separate 15 GB staff logins, including the first. Do not count aliases.',
    'Enter only a number. Leave out names, domains and contact details.',
    '',
    'In Shell, use  node handover.mjs uk-new-com 2  for two logins.',
    'Use  node test.mjs  for offline checks.'
  ].join('\n'));
  if (process.stdin.isTTY) {
    const io = createInterface({ input: process.stdin, output: process.stdout });
    try {
      answer = await io.question('\nIf the project qualifies, enter 1–5 for a test estimate. Press Enter to skip. ');
    } finally {
      io.close();
    }
  }
} else if (args.length === 2 && args[0] === 'uk-new-com') {
  answer = args[1];
}

if (!args.length && !answer) {
  console.log('No request sent.');
} else if (typeof answer !== 'string' || !/^[1-5]$/.test(answer)) {
  console.error('No request sent. Confirm a new standard .com for a UK client and choose 1–5 logins.');
  process.exitCode = 2;
} else {
  try {
    console.log('\n' + await estimate(Number(answer)));
  } catch {
    console.error('Could not verify the estimate. Leave the price and link out of the brief.');
    process.exitCode = 1;
  }
}
