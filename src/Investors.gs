/**
 * Investors.gs — investor database: add, edit, deactivate, categorize, history.
 */

function normalizeInvestor_(inv) {
  var out = {
    firstName: str_(inv.firstName),
    lastName: str_(inv.lastName),
    company: str_(inv.company),
    email: str_(inv.email).toLowerCase(),
    phone: str_(inv.phone),
    tier: str_(inv.tier),
    categories: joinList_(inv.categories),
    markets: joinList_(inv.markets),
    propertyTypes: joinList_(inv.propertyTypes),
    minPrice: num_(inv.minPrice),
    maxPrice: num_(inv.maxPrice),
    criteria: str_(inv.criteria),
    status: INVESTOR_STATUSES.indexOf(str_(inv.status)) > -1 ? str_(inv.status) : 'Active',
    optOut: bool_(inv.optOut),
    notes: str_(inv.notes)
  };
  // Only touch these when the caller sends them (the edit form doesn't send purchase history)
  if (inv.mailingAddress !== undefined) out.mailingAddress = str_(inv.mailingAddress);
  // buy box profile (only when sent)
  if (inv.zips !== undefined) out.zips = list_(inv.zips).map(function (z) { return z.replace(/[^\d-]/g, ''); }).filter(String).join(', ');
  if (inv.minAcres !== undefined) out.minAcres = num_(inv.minAcres);
  if (inv.maxAcres !== undefined) out.maxAcres = num_(inv.maxAcres);
  if (inv.condition !== undefined) out.condition = CONDITION_PREFS.indexOf(str_(inv.condition)) > -1 ? str_(inv.condition) : '';
  if (inv.funding !== undefined) out.funding = str_(inv.funding);
  if (inv.minRoi !== undefined) out.minRoi = num_(inv.minRoi);
  if (inv.closeDays !== undefined) out.closeDays = num_(inv.closeDays);
  return out;
}

function investorName_(inv) {
  var n = (str_(inv.firstName) + ' ' + str_(inv.lastName)).trim();
  return n || str_(inv.company) || str_(inv.email);
}

function cleanInvestorRow_(r) {
  var o = toClient_(r);
  o.optOut = bool_(r.optOut);
  o.dealsReceived = Number(r.dealsReceived) || 0;
  o.status = str_(r.status) || 'Active';
  o.pofStatus = pofStatus_(r);
  o.flags = buyerFlags_(r);
  o.reliabilityScore = reliabilityOf_(r);
  o.dealsClosed = Number(r.dealsClosed) || 0;
  o.defaults = Number(r.defaults) || 0;
  o.pofExpires = r.pofExpires instanceof Date ? fmtDate_(r.pofExpires) : str_(r.pofExpires);
  return o;
}

// ---------- client API ----------

function listInvestors() {
  requireRole_('Viewer');
  return readTable_(SHEET.INVESTORS).rows.filter(function (r) { return str_(r.status) !== REMOVED_STATUS; }).map(cleanInvestorRow_);
}

/** Creates or updates an investor. Emails are unique (case-insensitive). */
function saveInvestor(inv) {
  requireRole_('Rep');
  return withLock_(function () {
    var data = normalizeInvestor_(inv || {});
    if (data.email ? !isEmail_(data.email) : data.status !== PENDING_REVIEW) {
      throw new Error(data.email ? 'Enter a valid email address.' : 'An email address is required (only buyers pending review may be saved without one).');
    }
    if (!data.firstName && !data.lastName && !data.company) throw new Error('Enter a name or company.');
    if (data.email) {
      var why = suppressionList_().emails[data.email];
      if (why) throw new Error(data.email + ' is on the do-not-contact list (' + why + '). It can\'t be added again.');
    }
    var table = readTable_(SHEET.INVESTORS);
    var dup = data.email && table.rows.filter(function (r) {
      return String(r.email).toLowerCase() === data.email && r.id !== inv.id;
    })[0];
    if (dup) throw new Error('Another investor (' + investorName_(dup) + ', ' + dup.id + ') already uses ' + data.email + '.');
    data.updated = new Date();
    if (inv.id) {
      var existing = table.rows.filter(function (r) { return r.id === inv.id; })[0];
      if (!existing) throw new Error('Investor ' + inv.id + ' not found.');
      updateObject_(SHEET.INVESTORS, existing._row, data);
      data.id = inv.id;
    } else {
      data.id = nextId_('INVESTOR_SEQ', 'INV-', 5);
      data.source = str_(inv.source) || 'Manual';
      data.dateAdded = new Date();
      data.dealsReceived = 0;
      appendObjects_(SHEET.INVESTORS, [data]);
    }
    return cleanInvestorRow_(findBy_(SHEET.INVESTORS, 'id', data.id));
  });
}

/**
 * Bulk update. changes may include:
 *   status ('Active'|'Inactive'), tier, addCategory, removeCategory, optOut (bool)
 */
function updateInvestors(ids, changes) {
  requireRole_('Rep');
  return withLock_(function () {
    ids = ids || [];
    changes = changes || {};
    var table = readTable_(SHEET.INVESTORS);
    var count = 0, noEmail = [];
    table.rows.forEach(function (r) {
      if (ids.indexOf(r.id) === -1) return;
      // Approving a buyer (→ Active) requires a real email address
      if (changes.status === 'Active' && !isEmail_(r.email)) { noEmail.push(investorName_(r)); return; }
      var f = { updated: new Date() };
      if (changes.status && INVESTOR_STATUSES.indexOf(changes.status) > -1) f.status = changes.status;
      if (changes.tier !== undefined && changes.tier !== null) f.tier = str_(changes.tier);
      if (changes.optOut !== undefined) f.optOut = !!changes.optOut;
      var cats = list_(r.categories);
      if (changes.addCategory && cats.indexOf(changes.addCategory) === -1) cats.push(changes.addCategory);
      if (changes.removeCategory) cats = cats.filter(function (c) { return c !== changes.removeCategory; });
      if (changes.addCategory || changes.removeCategory) f.categories = cats.join(', ');
      updateObject_(SHEET.INVESTORS, r._row, f);
      count++;
    });
    return { updated: count, skippedNoEmail: noEmail, investors: listInvestors() };
  });
}

/** Permanently deletes investors (distribution history is kept in the log). */
function deleteInvestors(ids, confirmation) {
  requireRole_('Owner');
  if (String(confirmation || '').trim().toUpperCase() !== 'DELETE') {
    throw new Error('Type DELETE to permanently remove investors. (Tip: deactivate instead to keep their history.)');
  }
  return withLock_(function () {
    var table = readTable_(SHEET.INVESTORS);
    var rows = table.rows.filter(function (r) { return ids.indexOf(r.id) > -1; })
      .map(function (r) { return r._row; })
      .sort(function (a, b) { return b - a; });
    rows.forEach(function (n) { table.sheet.deleteRow(n); });
    return { deleted: rows.length, investors: listInvestors() };
  });
}

/** Every deal sent to an investor plus their responses. */
function getInvestorHistory(investorId) {
  requireRole_('Viewer');
  var deals = {};
  readTable_(SHEET.DEALS).rows.forEach(function (d) { deals[d.id] = dealTitle_(d); });
  var sends = readTable_(SHEET.LOG).rows
    .filter(function (l) { return l.investorId === investorId && l.mode === 'LIVE' && l.status === 'Sent'; })
    .map(function (l) { return { dealId: l.dealId, property: deals[l.dealId] || l.dealId, sentAt: l.sentAt }; });
  var responses = readTable_(SHEET.RESPONSES).rows
    .filter(function (r) { return r.investorId === investorId; });
  return toClient_({ sends: sends.reverse(), responses: responses.reverse() });
}

/**
 * Fast approve / reject for New Buyers. Reads and writes only the ID, Email, Status, Tier and
 * Updated columns (one read and one write per column, any number of buyers) and returns just
 * what changed, so the page never reloads the whole investor list. If a scheduled run holds the
 * lock it waits a few seconds at most: these column writes don't collide with what a run changes.
 */
function reviewBuyers(ids, status, tier) {
  requireRole_('Rep');
  if (['Active', 'Inactive', PENDING_REVIEW].indexOf(status) === -1) throw new Error('Unknown status.');
  var lock = LockService.getScriptLock(), locked = false;
  try { locked = lock.tryLock(8000) || lock.tryLock(20000); } catch (e) { locked = false; }
  if (!locked) throw new Error('The app is busy saving the latest buyer search. Please try again in a minute.');
  try {
    var t = headersOf_(SHEET.INVESTORS), sh = t.sheet, last = sh.getLastRow();
    var col = function (k) { return t.headers.indexOf(INVESTOR_MAP[k]) + 1; };
    var cId = col('id'), cEmail = col('email'), cStatus = col('status'), cTier = col('tier'), cUpd = col('updated');
    if (last < 2 || cId < 1 || cStatus < 1) return { updated: 0, skippedNoEmail: [], changed: [] };
    var n = last - 1;
    var idv = sh.getRange(2, cId, n, 1).getValues(), em = sh.getRange(2, cEmail, n, 1).getValues();
    var st = sh.getRange(2, cStatus, n, 1).getValues();
    var tr = cTier > 0 && tier ? sh.getRange(2, cTier, n, 1).getValues() : null;
    var up = cUpd > 0 ? sh.getRange(2, cUpd, n, 1).getValues() : null;
    var want = {}; (ids || []).forEach(function (id) { want[id] = true; });
    var changed = [], noEmail = [], now = new Date();
    for (var i = 0; i < n; i++) {
      var id = String(idv[i][0]);
      if (!want[id]) continue;
      if (status === 'Active' && !isEmail_(em[i][0])) { noEmail.push(id); continue; }
      st[i][0] = status;
      if (tr) tr[i][0] = tier;
      if (up) up[i][0] = now;
      changed.push({ id: id, status: status, tier: tr ? tier : undefined });
    }
    if (changed.length) {
      sh.getRange(2, cStatus, n, 1).setValues(st);
      if (tr) sh.getRange(2, cTier, n, 1).setValues(tr);
      if (up) sh.getRange(2, cUpd, n, 1).setValues(up);
    }
    return { updated: changed.length, skippedNoEmail: noEmail, changed: changed };
  } finally { if (locked) lock.releaseLock(); }
}

/**
 * Auto-approve: every buyer waiting for review who has a valid email (found by skip tracing, web
 * search, a source that came with one, or typed in) becomes Active. On by default; switch off with
 * INTAKE_AUTO_APPROVE. Opted-out buyers are never approved. Whole columns are read and written once.
 */
function autoApproveSweep_() {
  var s = getSettings_();
  if (!bool_(s.INTAKE_AUTO_APPROVE)) return 0;
  var tier = str_(s.INTAKE_AUTO_TIER);
  var t = headersOf_(SHEET.INVESTORS), sh = t.sheet, last = sh.getLastRow();
  if (last < 2) return 0;
  var c = function (k) { return t.headers.indexOf(INVESTOR_MAP[k]) + 1; };
  if (c('status') < 1 || c('email') < 1) return 0;
  var n = last - 1;
  var st = sh.getRange(2, c('status'), n, 1).getValues(), em = sh.getRange(2, c('email'), n, 1).getValues();
  var oo = c('optOut') > 0 ? sh.getRange(2, c('optOut'), n, 1).getValues() : null;
  var tr = c('tier') > 0 && tier ? sh.getRange(2, c('tier'), n, 1).getValues() : null;
  var up = c('updated') > 0 ? sh.getRange(2, c('updated'), n, 1).getValues() : null;
  var count = 0, now = new Date();
  for (var i = 0; i < n; i++) {
    if (String(st[i][0]) !== PENDING_REVIEW || !isEmail_(em[i][0]) || (oo && bool_(oo[i][0]))) continue;
    st[i][0] = 'Active';
    if (tr && !str_(tr[i][0])) tr[i][0] = tier;
    if (up) up[i][0] = now;
    count++;
  }
  if (count) {
    sh.getRange(2, c('status'), n, 1).setValues(st);
    if (tr) sh.getRange(2, c('tier'), n, 1).setValues(tr);
    if (up) sh.getRange(2, c('updated'), n, 1).setValues(up);
  }
  return count;
}
