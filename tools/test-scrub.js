/**
 * List cleaning tests: bounces → new email → removal after 3; opt-outs removed nightly;
 * removed investors stay on the do-not-contact list.   Run:  node tools/test-scrub.js
 */
const assert = require('assert');
const load = require('./load');
const g = load();
const M = g.__GAS_MOCK__;
let passed = 0;
const step = (name, fn) => {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { console.error('  ✗ ' + name + '\n    ' + (e.stack || e)); process.exitCode = 1; }
};
console.log('\nSameDayInvestments — list cleaning tests\n');
g.setup();
g.saveSettings({ INTAKE_FORM_ON: 'FALSE', INTAKE_GMAIL_ON: 'FALSE', INTAKE_COUNTY_ON: 'FALSE', INTAKE_DM_ON: 'FALSE', INTAKE_WATCH_ON: 'FALSE', INTAKE_PORTFOLIO_ON: 'FALSE' });
M.inbox = M.inbox || [];
let n = 0;
const bounce = (email, hard) => M.inbox.push({
  id: 'bounce-' + (++n), from: 'Mail Delivery Subsystem <mailer-daemon@googlemail.com>', subject: 'Delivery Status Notification (Failure)', date: new Date(),
  raw: 'X-Failed-Recipients: ' + email + '\r\nContent-Type: text/plain\r\n\r\n' + (hard ? '550 5.1.1 The email account that you tried to reach does not exist.' : '452 4.2.2 The recipient\'s inbox is out of storage space (mailbox full). Please try again later.'),
  body: hard ? "Address not found\nYour message wasn't delivered to " + email + ' because the address couldn\'t be found.' : "Message not delivered. The recipient's mailbox is full. We'll retry later."
});
const inv = (re) => g.listInvestors().find(i => re.test(i.company));
const a = g.saveInvestor({ company: 'Bounce Twice LLC', email: 'old@bouncetwice.com', status: 'Active' });
const b = g.saveInvestor({ company: 'Mailbox Full LLC', email: 'full@mailboxfull.com', status: 'Active' });
const c = g.saveInvestor({ company: 'Three Strikes LLC', email: 'one@strikes.com', status: 'Active' });

step('a hard bounce clears the email, remembers it and sends the buyer back for a new one', () => {
  bounce('old@bouncetwice.com', true);
  bounce('full@mailboxfull.com', false);   // temporary problem: ignored
  const r = g.scanInboxForResponses();
  assert.strictEqual(r.bounced, 1, JSON.stringify(r));
  const x = inv(/Bounce Twice/);
  assert.strictEqual(x.email, ''); assert.strictEqual(x.status, 'Pending Review');
  assert.strictEqual(x.badEmails, 'old@bouncetwice.com'); assert.strictEqual(Number(x.bounceCount), 1);
  assert(/bounced/.test(x.skipTraceResult) && !x.skipTraced, 'queued for skip tracing again');
  assert(/try 1 of 3/.test(x.notes), x.notes);
  assert.strictEqual(inv(/Mailbox Full/).email, 'full@mailboxfull.com', 'soft bounce (mailbox full) leaves the email alone');
  assert.strictEqual(g.scanInboxForResponses().bounced, 0, 'each bounce notice handled once');
});

step('a new email re-activates the buyer; the bounced email is never re-used', () => {
  const ctx = g.intakeCtx_();
  g.addLead_(ctx, 'DealMachine (recent sales)', { company: 'Bounce Twice LLC', email: 'old@bouncetwice.com' }, 'x1', '');
  assert.strictEqual(ctx.adds.length, 0, 'bounced email is on the do-not-contact list');
  const u = g.setInvestorContact(a.id, 'new@bouncetwice.com', '');
  assert.strictEqual(u.status, 'Active', 'auto-approved with the new email');
  assert.strictEqual(inv(/Bounce Twice/).email, 'new@bouncetwice.com');
});

step('after 3 bad emails the investor is removed and goes on the do-not-contact list', () => {
  bounce('one@strikes.com', true); g.scanInboxForResponses();
  g.setInvestorContact(c.id, 'two@strikes.com', ''); bounce('two@strikes.com', true); g.scanInboxForResponses();
  assert.strictEqual(Number(inv(/Three Strikes/).bounceCount), 2);
  g.setInvestorContact(c.id, 'three@strikes.com', ''); bounce('three@strikes.com', true);
  const before = g.readTable_('Investors').rows.length;
  const r = g.scanInboxForResponses();
  assert.strictEqual(r.removed, 1, JSON.stringify(r));
  assert(!inv(/Three Strikes/), 'gone from the app');
  assert.strictEqual(g.readTable_('Investors').rows.length, before - 1, 'row deleted from the Investors sheet');
  const rem = g.readTable_('Removed Investors').rows.find(x => x.company === 'Three Strikes LLC');
  assert(rem && /bounced 3 times/.test(rem.reason) && /one@strikes.com/.test(rem.badEmails) && /three@strikes.com/.test(rem.badEmails), JSON.stringify(rem));
  assert.throws(() => g.saveInvestor({ company: 'Three Strikes LLC', email: 'two@strikes.com' }), /do-not-contact/);
});

step('opt-outs: "take me off your list" replies are unsubscribes; removed every night; never re-added', () => {
  assert.strictEqual(g.classifyReply_('Re: New deal SDI-2026-0001', 'Please take me off your list, thanks'), 'Unsubscribe');
  assert.strictEqual(g.classifyReply_('Re: deal', 'Stop emailing me.'), 'Unsubscribe');
  assert.notStrictEqual(g.classifyReply_('Re: deal', 'What is the stop sign situation at the corner?'), 'Unsubscribe');
  const d = g.saveInvestor({ company: 'Opted Out LLC', email: 'bye@optedout.com', status: 'Active' });
  g.updateInvestors([d.id], { optOut: true });
  const r = g.runNightly();
  assert.strictEqual(r.listCleaning.optedOut, 1, JSON.stringify(r.listCleaning));
  assert(!inv(/Opted Out/));
  const rem = g.readTable_('Removed Investors').rows.find(x => x.email === 'bye@optedout.com');
  assert(rem && /Unsubscribed/.test(rem.reason));
  // every way back in is blocked
  assert.throws(() => g.saveInvestor({ company: 'Opted Out LLC', email: 'BYE@optedout.com' }), /do-not-contact/);
  const ctx = g.intakeCtx_();
  assert.strictEqual(g.addLead_(ctx, 'Signup form', { firstName: 'Bye', email: 'bye@optedout.com' }, 'f1', ''), 'skipped');
  assert(/do-not-contact/.test(ctx.logs[0].result));
  assert.strictEqual(g.getScrubStatus().removedOptOuts, 1);
});

step('removal waits while skip tracing is running (rows are only deleted when it is safe)', () => {
  const e = g.saveInvestor({ company: 'Wait Then Delete LLC', email: 'w@waitdelete.com', status: 'Active' });
  g.updateInvestors([e.id], { optOut: true });
  g.PropertiesService.getScriptProperties().setProperty('CONTACTS_RUNNING', String(Date.now()));
  const before = g.readTable_('Investors').rows.length;
  g.cleanListNow();
  assert(!inv(/Wait Then Delete/), 'hidden right away');
  assert.strictEqual(g.readTable_('Investors').rows.length, before, 'row kept while skip tracing writes by row number');
  g.PropertiesService.getScriptProperties().deleteProperty('CONTACTS_RUNNING');
  const r = g.cleanListNow();
  assert.strictEqual(r.result.deleted, 1);
  assert.strictEqual(g.readTable_('Investors').rows.length, before - 1);
  assert(!M.isLocked());
});

console.log('\n' + passed + ' passed' + (process.exitCode ? ', SOME FAILED' : '') + '\n');
