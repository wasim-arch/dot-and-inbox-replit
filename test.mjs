import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { estimate } from './.agents/skills/uk-domain-email/scripts/estimate.mjs';

const site = 'https://dot-and-inbox.wasimt.chatgpt.site';
const tag = '?via=replit&test=1';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
assert.match(read('.replit'), /run = \["node", "handover.mjs"\]/);
assert.ok(read('replit.md').includes('uk-domain-email'));
assert.match(read('.agents/skills/uk-domain-email/SKILL.md'), /^---\nname: uk-domain-email\n/);
const folder = '.agents/skills/uk-domain-email/';
const skill = read(folder + 'SKILL.md');
assert.match(skill, /node scripts\/handover\.mjs uk-new-com 2/);
assert.ok(read(folder+'scripts/handover.mjs').includes("from './estimate.mjs'"));
assert.ok(read('handover.mjs').includes(folder + 'scripts/handover.mjs'));
assert.equal(read(folder+'scripts/estimate.mjs').includes(tag), true);

// Fixed test values from the 25 December 2026 site snapshot. Never returned by the starter.
const pence = [[3840,7680],[4839,9678],[5838,11676],[6837,13674],[7836,15672]];
const fixture = n => ({
  brand: 'Dot & Inbox', status: 'prelaunch_estimate', as_of: '2026-12-25',
  domain: 'one new standard .com', domain_holder: 'customer', market: 'GB', currency: 'GBP',
  inboxes: n, independent_logins: n, storage_gb_per_inbox: 15, term_months: 12,
  first_year_pence: pence[n-1][0], renewal_estimate_pence: pence[n-1][0],
  two_year_estimate_pence: pence[n-1][1], can_order: false, can_pay: false,
  binding_quote: false, vat_charged: false, availability_checked: false,
  renewal_requires_fresh_approval: true, renewal_price_guaranteed: false,
  dns_setup_planned: true, website_hosting_required: false, client_brief_url: site + '/quote/' + n + '/'
});
for (let n=1; n<=5; ++n) {
  let calls = 0;
  const output = await estimate(n, async (url, options) => {
    calls++;
    assert.equal(url, site + '/api/v1/quotes/' + n + '.json' + tag);
    assert.equal(options.method, 'GET');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.body, undefined);
    return Response.json(fixture(n));
  });
  assert.equal(calls, 1);
  assert.ok(output.endsWith(fixture(n).client_brief_url + tag));
  assert.ok(output.includes('£' + (pence[n-1][0] / 100).toFixed(2)));
  assert.ok(output.includes('£' + (pence[n-1][1] / 100).toFixed(2)));
}
for (const bad of [0, 6, 1.5, '2', null, {}, [2], true, NaN]) {
  let calls = 0;
  await assert.rejects(estimate(bad, () => { calls++ }), RangeError);
  assert.equal(calls, 0);
}
for (const patch of [
  {status: 'live'}, {can_order: true}, {can_pay: true}, {binding_quote: true},
  {inboxes: 3}, {availability_checked: true}, {domain_holder: 'agency'},
  {renewal_requires_fresh_approval: false}, {two_year_estimate_pence: 1},
  {client_brief_url: site + '/quote/2/?unverified=1'}, {vat_charged: true},
  {first_year_pence: null}, {market: 'US'}, {as_of: 'today'}
]) await assert.rejects(estimate(2, async () => Response.json({...fixture(2), ...patch})));
for (const response of [new Response('html'), Response.json({}, {status: 503})]) {
  await assert.rejects(estimate(2, async () => response));
}
for (const args of [[], ['existing', '2'], ['uk-new-com', '6'], ['uk-new-com', '2', 'extra']]) {
  const run = spawnSync(process.execPath, ['handover.mjs', ...args], {
    cwd: new URL('.', import.meta.url), encoding: 'utf8', timeout: 5000
  });
  assert.equal(run.status, args.length ? 2 : 0);
  assert.match(run.stdout + run.stderr, /No request sent/);
}
console.log('Passed offline checks for all counts, request tags, response guards, console inputs, the portable Agent skill.');
