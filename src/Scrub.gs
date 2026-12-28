/**
 * List cleaning.
 *
 *  1. Bounces: after every send, Gmail's "Delivery Status Notification (Failure)" messages are read
 *     (every inbox scan, and nightly). For a permanent failure (address not found, unknown user,
 *     domain doesn't exist) the bad email is removed from the buyer and remembered, and the buyer
 *     goes back to skip tracing / web search for a different email (auto-approve re-activates them
 *     when one is found). After SCRUB_MAX_BOUNCES bad emails the investor is removed.
 *  2. Opt-outs: every night, investors who unsubscribed or asked to be removed are removed.
 *
 * "Removed" means the row leaves the Investors sheet and a record goes to the Removed Investors
 * sheet, which works as a do-not-contact list: no source, import or pull ever re-adds them, and
 * they are never emailed again. Rows are only deleted while holding the spreadsheet lock and when
 * no skip trace is running (those write by row number); otherwise they are hidden as "Removed"
 * and deleted on the next safe pass.
 */

var REMOVED_STATUS = 'Removed';
var HARD_BOUNCE_RE = /(address not found|user unknown|unknown user|no such user|does not exist|doesn'?t exist|recipient address rejected|mailbox unavailable|invalid recipient|recipient not found|account (has been )?disabled|domain (name )?not found|couldn'?t be found|dns error|unrouteable|undeliverable address|\b5\.1\.[0-3]\b|\b5\.4\.[14]\b|\b550[ -]5\.1|\b553\b)/i;
var SOFT_BOUNCE_RE = /(mailbox (is )?full|over quota|quota exceeded|temporar|try again later|\b4\.\d\.\d\b|deferred|rate limit)/i;

/** The do-not-contact list: { emails: {email: reason}, keys: {ownerKey: reason}, pf: {pfKey: reason} }. */
function suppressionList_() {
  var out = { emails: {}, keys: {}, pf: {} };
  readCols_(SHEET.REMOVED, ['email', 'badEmails', 'ownerKey', 'recordRef', 'reason']).rows.forEach(function (r) {
    var why = str_(r.reason) || 'removed';
    [r.email].concat(list_(r.badEmails)).forEach(function (e) { e = lc_(e); if (isEmail_(e)) out.emails[e] = why; });
    if (str_(r.ownerKey)) out.keys[str_(r.ownerKey)] = why;
    var m = str_(r.recordRef).match(/pf:([^\s|]+)/);
    if (m) out.pf[m[1]] = why;
  });
  return out;
}

/** Records investors on the do-not-contact list (Removed Investors sheet). */
function suppress_(rows, reason) {
  if (!rows.length) return;
  appendObjects_(SHEET.REMOVED, rows.map(function (inv) {
    return {
      removedOn: new Date(), reason: reason(inv), investorId: inv.id, name: investorName_(inv), company: str_(inv.company),
      email: lc_(inv.email), badEmails: str_(inv.badEmails), phone: str_(inv.phone), mailingAddress: str_(inv.mailingAddress),
      ownerKey: ownerKey_(inv) || '', recordRef: str_(inv.recordRef), source: str_(inv.source)
    };
  }));
}

function contactsRunning_() {
  var started = Number(PropertiesService.getScriptProperties().getProperty('CONTACTS_RUNNING') || 0);
  return started && Date.now() - started < 7 * 60000;
}

/** Deletes rows marked Removed, bottom-up, when it is safe. Caller holds the lock. */
function purgeRemoved_() {
  if (contactsRunning_()) return 0;   // skip tracing writes by row number: wait for it to finish
  var t = readCols_(SHEET.INVESTORS, ['id', 'status']);
  var rows = t.rows.filter(function (r) { return str_(r.status) === REMOVED_STATUS; }).map(function (r) { return r._row; }).sort(function (a, b) { return b - a; });
  // delete contiguous blocks in one call each
  var i = 0, n = 0;
  while (i < rows.length) {
    var end = rows[i], start = end;
    while (i + 1 < rows.length && rows[i + 1] === start - 1) { i++; start = rows[i]; }
    t.sheet.deleteRows(start, end - start + 1);
    n += end - start + 1;
    i++;
  }
  return n;
}

/** Marks investors Removed (hidden right away, deleted by purgeRemoved_) and puts them on the do-not-contact list. */
function removeInvestors_(invs, reason) {
  if (!invs.length) return 0;
  suppress_(invs, reason);
  writeFields_(SHEET.INVESTORS, invs.map(function (inv) {
    return { row: inv._row, fields: { status: REMOVED_STATUS, optOut: true, updated: new Date(), notes: (str_(inv.notes) + ' [Removed ' + fmtDate_(new Date()) + ': ' + reason(inv) + ']').trim().slice(0, 1500) } };
  }));
  return invs.length;
}

/** Failed recipients in recent bounce messages that were not handled yet: [{ email, messageId, reason }]. */
function readBounces_() {
  var s = getSettings_();
  var days = Math.max(1, parseInt(s.RESPONSE_LOOKBACK_DAYS, 10) || 14);
  var props = PropertiesService.getScriptProperties();
  var done = {};
  try { (JSON.parse(props.getProperty('BOUNCES_DONE') || '[]')).forEach(function (id) { done[id] = true; }); } catch (e) { done = {}; }
  var threads = GmailApp.search('newer_than:' + days + 'd from:(mailer-daemon OR postmaster) (subject:"delivery status notification" OR subject:undeliverable OR subject:"returned mail" OR subject:"failure notice" OR subject:"delivery failure")', 0, 200);
  var out = [];
  threads.forEach(function (th) {
    th.getMessages().forEach(function (m) {
      var id = m.getId();
      if (done[id]) return;
      if (!/mailer-daemon|postmaster/i.test(m.getFrom())) return;
      var raw = '';
      try { raw = m.getRawContent ? m.getRawContent() : ''; } catch (e) { raw = ''; }
      var text = (raw || '') + '\n' + m.getPlainBody();
      var emails = [];
      (text.match(/X-Failed-Recipients:\s*([^\r\n]+)/ig) || []).forEach(function (h) { h.replace(/^X-Failed-Recipients:\s*/i, '').split(/[,\s]+/).forEach(function (e) { if (isEmail_(lc_(e))) emails.push(lc_(e)); }); });
      if (!emails.length) {
        var m1 = text.match(/(?:wasn'?t delivered to|delivery to the following recipients? failed[^\n]*\n\s*|final-recipient:\s*rfc822;\s*|could not be delivered to:?\s*)<?([A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,})>?/i);
        if (m1) emails.push(lc_(m1[1]));
      }
      var hard = HARD_BOUNCE_RE.test(text) && !(SOFT_BOUNCE_RE.test(text) && !/\b5\.\d\.\d\b|\b55\d\b/.test(text));
      done[id] = true;
      if (!hard) return;
      var why = (text.match(HARD_BOUNCE_RE) || [''])[0];
      emails.filter(function (e, i, a) { return a.indexOf(e) === i; }).forEach(function (e) { out.push({ email: e, messageId: id, reason: why }); });
    });
  });
  var ids = Object.keys(done);
  props.setProperty('BOUNCES_DONE', JSON.stringify(ids.slice(-1500)));
  return out;
}

/**
 * Handles bounced emails: the bad email is cleared and remembered, the buyer goes back to skip
 * tracing for a new one; after SCRUB_MAX_BOUNCES bad emails the investor is removed.
 * Caller holds the lock.
 */
function scrubBounces_() {
  var s = getSettings_();
  var out = { bounced: 0, retrying: 0, removed: 0 };
  if (!bool_(s.SCRUB_BOUNCES_ON)) return out;
  var bounces = readBounces_();
  if (!bounces.length) return out;
  var max = Math.max(1, parseInt(s.SCRUB_MAX_BOUNCES, 10) || 3);
  var t = readCols_(SHEET.INVESTORS, ['id', 'email', 'status', 'notes', 'company', 'firstName', 'lastName', 'mailingAddress', 'phone', 'recordRef', 'source', 'badEmails', 'bounceCount']);
  var byEmail = {};
  t.rows.forEach(function (r) { if (str_(r.email)) byEmail[lc_(r.email)] = r; });
  var updates = [], toRemove = [], today = fmtDate_(new Date());
  bounces.forEach(function (b) {
    var inv = byEmail[b.email];
    if (!inv || str_(inv.status) === REMOVED_STATUS) return;
    delete byEmail[b.email];
    out.bounced++;
    var bad = list_(inv.badEmails);
    if (bad.indexOf(b.email) === -1) bad.push(b.email);
    var count = (Number(inv.bounceCount) || 0) + 1;
    inv.badEmails = bad.join(', ');
    inv.bounceCount = count;
    if (count >= max) { toRemove.push(inv); return; }
    out.retrying++;
    updates.push({ row: inv._row, fields: {
      email: '', badEmails: inv.badEmails, bounceCount: count, status: PENDING_REVIEW, skipTraced: '', webSearched: '',
      skipTraceResult: 'Email bounced (' + b.email + ') — looking for a new one', updated: new Date(),
      notes: (str_(inv.notes) + ' [' + today + ': ' + b.email + ' bounced (' + (b.reason || 'undeliverable') + '); looking for a new email, try ' + count + ' of ' + max + ']').trim().slice(0, 1500)
    } });
  });
  writeFields_(SHEET.INVESTORS, updates);
  out.removed = removeInvestors_(toRemove, function (inv) { return 'Email bounced ' + (Number(inv.bounceCount) || max) + ' times (' + inv.badEmails + ')'; });
  if (out.removed) purgeRemoved_();
  return out;
}

/** Removes investors who unsubscribed / asked to stop getting emails. Caller holds the lock. */
function scrubOptOuts_() {
  if (!bool_(getSettings_().SCRUB_REMOVE_OPTOUTS)) return 0;
  var t = readCols_(SHEET.INVESTORS, ['id', 'email', 'status', 'optOut', 'notes', 'company', 'firstName', 'lastName', 'mailingAddress', 'phone', 'recordRef', 'source', 'badEmails']);
  var out = t.rows.filter(function (r) { return bool_(r.optOut) && str_(r.status) !== REMOVED_STATUS; });
  return removeInvestors_(out, function () { return 'Unsubscribed / asked to stop receiving emails'; });
}

/** Everything at once (nightly, and the "Clean list now" button). Caller holds the lock. */
function cleanList_() {
  var r = scrubBounces_();
  r.optedOut = scrubOptOuts_();
  r.deleted = purgeRemoved_();
  r.at = new Date().toISOString();
  setSetting_('LAST_SCRUB', JSON.stringify(r));
  return r;
}

function scrubStatus_() {
  var s = getSettings_(), last = {};
  try { last = JSON.parse(s.LAST_SCRUB || '{}'); } catch (e) { last = {}; }
  var removed = readCols_(SHEET.REMOVED, ['reason', 'removedOn']).rows;
  var retrying = readCols_(SHEET.INVESTORS, ['status', 'bounceCount', 'email']).rows.filter(function (r) { return Number(r.bounceCount) > 0 && !str_(r.email) && str_(r.status) !== REMOVED_STATUS; }).length;
  return {
    on: bool_(s.SCRUB_BOUNCES_ON), max: parseInt(s.SCRUB_MAX_BOUNCES, 10) || 3, optOuts: bool_(s.SCRUB_REMOVE_OPTOUTS),
    removedTotal: removed.length, removedBounces: removed.filter(function (r) { return /bounced/i.test(r.reason); }).length,
    removedOptOuts: removed.filter(function (r) { return /unsubscrib/i.test(r.reason); }).length, retrying: retrying, last: last
  };
}

// ---------- client API ----------

function cleanListNow() {
  requireRole_('Rep');
  return withLock_(function () { var r = cleanList_(); return { result: r, status: scrubStatus_() }; });
}

function getScrubStatus() {
  requireRole_('Viewer');
  return scrubStatus_();
}
