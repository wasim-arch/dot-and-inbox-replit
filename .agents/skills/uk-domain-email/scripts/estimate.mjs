// Adapted from the Dot & Inbox pilot adapter. Prices only come from the quote API.
const site = 'https://dot-and-inbox.wasimt.chatgpt.site';
const tags = '?via=replit&test=1';

export async function estimate(count, request = fetch) {
  if (!Number.isInteger(count) || count < 1 || count > 5) {
    throw new RangeError('Choose one to five separate mailbox logins.');
  }
  const response = await request(site + '/api/v1/quotes/' + count + '.json' + tags, {
    method: 'GET', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok || !/^application\/json(?:;|$)/i.test(response.headers.get('content-type') || '')) {
    throw new Error('The estimate service did not return JSON.');
  }

  const q = await response.json();
  const brief = site + '/quote/' + count + '/';
  const amounts = [q?.first_year_pence, q?.renewal_estimate_pence, q?.two_year_estimate_pence];
  if (q?.status !== 'prelaunch_estimate' || q.brand !== 'Dot & Inbox' ||
      q.domain !== 'one new standard .com' || q.domain_holder !== 'customer' ||
      q.market !== 'GB' || q.currency !== 'GBP' || q.term_months !== 12 ||
      q.independent_logins !== count || q.inboxes !== count || q.storage_gb_per_inbox !== 15 ||
      q.binding_quote !== false || q.can_order !== false || q.can_pay !== false ||
      q.availability_checked !== false || q.renewal_requires_fresh_approval !== true ||
      q.renewal_price_guaranteed !== false || q.vat_charged !== false ||
      q.dns_setup_planned !== true || q.website_hosting_required !== false ||
      q.client_brief_url !== brief || typeof q.as_of !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(q.as_of) ||
      !amounts.every(p => Number.isSafeInteger(p) && p > 0) ||
      amounts[0] + amounts[1] !== amounts[2]) {
    throw new Error('Review the changed or incomplete offer before quoting.');
  }

  const [first, renewal, total] = amounts.map(p => '£' + (p / 100).toFixed(2));
  return [
    'Dot & Inbox · UK rehearsal · ' + q.as_of,
    'One new standard .com in your name and ' + count + ' separate 15 GB ' + (count === 1 ? 'mailbox.' : 'mailboxes.'),
    'First 12 months  ' + first,
    'Annual renewal estimate  ' + renewal,
    'Two years at these prices  ' + total,
    'No VAT charged. Renewal requires fresh approval and the price may change.',
    'DNS setup is planned. Website hosting, transfers and mail migration are excluded.',
    'Non-binding pre-launch estimate. Availability unchecked. Orders and payments closed.',
    brief + tags
  ].join('\n');
}
