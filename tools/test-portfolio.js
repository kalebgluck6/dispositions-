/**
 * Investor database tests: pool built from owner counts, filtered, added in batches each run.
 * Run:  node tools/test-portfolio.js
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
console.log('\nSameDayInvestments — investor database tests\n');
g.setup();
g.saveSettings({ INTAKE_FORM_ON: 'FALSE', INTAKE_GMAIL_ON: 'FALSE', INTAKE_COUNTY_ON: 'FALSE', INTAKE_DM_ON: 'FALSE', INTAKE_WATCH_ON: 'FALSE', INTAKE_PORTFOLIO_PER_RUN: '3', INTAKE_PORTFOLIO_MIN: '3', CATEGORIES: 'Fix & Flip, Buy & Hold, Cash Buyer, Short-Term Rental' });

const hr = {
  '810': [['TIDEWATER RENTALS LLC', '1 BAY DR', 'VIRGINIA BEACH', 'VA', '23451', 12, 260000], ['CITY OF VIRGINIA BEACH', '2401 COURTHOUSE DR', 'VIRGINIA BEACH', 'VA', '23456', 700, 400000],
    ['SMITH JOHN A', '5 OAK LN', 'VIRGINIA BEACH', 'VA', '23452', 4, 300000], ['SMITH JANE', '9 ELM ST', 'NORFOLK', 'VA', '23503', 7, 280000], ['BIG TOWER APARTMENTS LLC', '1 MAIN', 'RICHMOND', 'VA', '23219', 40, 9000000]],
  '740': [['TIDEWATER RENTALS LLC', '1 BAY DR', 'VIRGINIA BEACH', 'VA', '23451', 5, 150000], ['NVR INC', '1 NVR WAY', 'RESTON', 'VA', '20190', 30, 300000]],
  '800': [['VILLAS AT HARBOR HOA INC', '1 HOA', 'SUFFOLK', 'VA', '23434', 20, null], ['SUFFOLK HOLDINGS LLC', '7 MAIN ST', 'SUFFOLK', 'VA', '23434', 3, null]]
};
const calls = [];
const buyers = { norfolk: [], york: [] };
M.fetchHandler = (url) => {
  calls.push(url);
  const u = new URL(url), p = {}; u.searchParams.forEach((v, k) => p[k] = v);
  if (url.includes('geo.hrsd.com') && p.groupByFieldsForStatistics) {
    const fips = (p.where.match(/FIPS='(\d+)'/) || [])[1];
    assert(/HAVING|having/.test(url) || p.having, 'server-side owner counts');
    return { code: 200, body: { features: (hr[fips] || []).map((r, i) => ({ attributes: { OWNERNME1: r[0], MLADDRESS: r[1], MLCITY: r[2], MLSTATE: r[3], MLZIP5: r[4], N: r[5], AVGV: r[6], APN: fips + '-P' + i, ADDR: '000' + (12 + i) + ' OAK ST' } })) } };
  }
  if (url.includes('k3vhq11XkBNeeOfM') && p.groupByFieldsForStatistics) return { code: 200, body: { features: [{ attributes: { OwnerName: 'RVA RENTAL HOMES LLC C/O ACME MGMT', MailAddress: '500 E MAIN ST', MailCity: 'RICHMOND', MailState: 'VA', MailZip: '23219', n: 9, avgv: 210000 } }] } };
  if (url.includes('nconemap.gov') && p.groupByFieldsForStatistics) return { code: 200, body: { features: [{ attributes: { ownname: 'ALBEMARLE RENTALS LLC', mailadd: 'PO BOX 9', mcity: 'ELIZABETH CITY', mstate: 'NC', mzip: '27909', stcntyfips: '37139', n: 6 } }, { attributes: { ownname: 'NATIONAL AUDUBON SOCIETY', mailadd: '1', mcity: 'X', mstate: 'NY', mzip: '1', stcntyfips: '37053', n: 60 } }] } };
  if (url.includes('data.norfolk.gov/api/views/metadata')) return { code: 200, body: [{ id: 'qva7-tzrf', name: 'Property Assessment and Sales - FY27' }] };
  if (url.includes('data.norfolk.gov/resource/') && decodeURIComponent(url).includes('transfer_date >=')) return { code: 200, body: buyers.norfolk };
  if (url.includes('yorkcounty.gov') && p.groupByFieldsForStatistics) return { code: 200, body: { features: buyers.york } };
  if (url.includes('data.norfolk.gov/resource/')) {
    assert(decodeURIComponent(url).includes('$group=owner'));
    return { code: 200, body: [{ owner: 'Baro, LLC', n: '25', avgv: '537208' }, { owner: 'Tidewater Rentals LLC', n: '4', avgv: '200000' }, { owner: 'Norfolk Redevelopment And Housing Authority', n: '200', avgv: '100000' }] };
  }
  if (url.includes('Short_Term_Rental_Business_Licesnse')) {
    if (!/OBJECTID%20%3E%200|OBJECTID\+%3E\+0|OBJECTID > 0/.test(decodeURIComponent(url)) && !decodeURIComponent(url).includes('OBJECTID > 0')) return { code: 200, body: { features: [] } };
    return { code: 200, body: { features: [
      { attributes: { OBJECTID: 1, Owner_Name: 'SANDBRIDGE STAYS LLC', Location_Address: '1 SANDFIDDLER RD  VIRGINIA BEACH VA 23456', Mailing_Address_Street: '2129 GENERAL BOOTH BLVD', Mailing_Address_City_State_Zipcode: 'VIRGINIA BEACH VA  23454-1234' } },
      { attributes: { OBJECTID: 2, Owner_Name: 'SANDBRIDGE STAYS LLC', Location_Address: '1 SANDFIDDLER RD  VIRGINIA BEACH VA 23456', Mailing_Address_Street: '2129 GENERAL BOOTH BLVD', Mailing_Address_City_State_Zipcode: 'VIRGINIA BEACH VA  23454-1234' } },
      { attributes: { OBJECTID: 3, Owner_Name: 'SANDBRIDGE STAYS LLC', Location_Address: '3 SANDFIDDLER RD  VIRGINIA BEACH VA 23456', Mailing_Address_Street: '2129 GENERAL BOOTH BLVD', Mailing_Address_City_State_Zipcode: 'VIRGINIA BEACH VA  23454-1234' } },
      { attributes: { OBJECTID: 4, Owner_Name: 'DOE JANE', Location_Address: '8 OCEAN AVE  VIRGINIA BEACH VA 23451', Mailing_Address_Street: '8 OCEAN AVE', Mailing_Address_City_State_Zipcode: 'VIRGINIA BEACH VA  23451' } }] } };
  }
  return { code: 404, body: '{}' };
};
const pending = () => g.listInvestors().filter(i => i.status === 'Pending Review' && i.source === 'Investor database (public records)');
const nm = i => i.company || (i.firstName + ' ' + i.lastName);

step('first run builds the database and adds the best investors first', () => {
  const r = g.runBuyerIntake().results.portfolio;
  assert.strictEqual(r.status, 'ok', JSON.stringify(r));
  const st = g.getIntakeStatus().portfolio;
  // Tidewater (12+5+4), Baro 25, RVA 9, Albemarle 6, Sandbridge 2 STRs, Smith Jane 7 (individual ≥ 6), Suffolk Holdings 3
  assert.strictEqual(st.size, 7, JSON.stringify(st));
  assert.strictEqual(pending().length, 3, 'batch size respected');
  const names = pending().map(nm);
  assert(names.includes('Baro, LLC') || names.includes('Baro LLC'), names.join(' | '));
  assert(names.some(n => /Tidewater Rentals/.test(n)), names.join(' | '));
  assert.strictEqual(st.remaining, 4);
});

step('buy box, markets and notes come from the records; non-investors never appear', () => {
  const tw = pending().find(i => /Tidewater Rentals/.test(i.company));
  assert(/owns 21 residential properties \(Virginia Beach 12, Portsmouth 5, Norfolk 4\)/.test(tw.criteria), tw.criteria);
  assert.strictEqual(tw.markets, 'Virginia Beach, Portsmouth, Norfolk');
  assert.strictEqual(tw.categories, 'Buy & Hold');
  assert.strictEqual(tw.mailingAddress, '1 Bay Dr, Virginia Beach, VA 23451');
  assert(tw.minPrice > 0 && tw.maxPrice > tw.minPrice);
  assert(/Needs an email/.test(tw.notes));
});

step('next runs add the next batch; nobody is added twice; existing buyers skipped', () => {
  g.saveInvestor({ company: 'Albemarle Rentals LLC', email: 'owner@albemarlerentals.com', status: 'Active' });
  g.runBuyerIntake();
  g.runBuyerIntake();
  const all = pending().map(nm);
  assert.strictEqual(new Set(all).size, all.length, 'no duplicates');
  assert.strictEqual(all.length, 6, all.join(' | '));
  assert(!all.some(n => /Albemarle/.test(n)), 'already in the Investors sheet');
  const sb = pending().find(i => /Sandbridge/.test(i.company));
  assert(/2 short-term rentals/.test(sb.criteria) && /Short-Term Rental/.test(sb.categories), sb.criteria);
  const rva = pending().find(i => /Rva Rental|RVA Rental/i.test(i.company));
  assert(rva && !/C\/o/i.test(rva.company), 'care-of removed from the name');
  const js = pending().find(i => i.lastName === 'Smith' && i.firstName === 'Jane');
  assert(js, 'individual landlord with 7 properties included');
  assert(!pending().some(i => i.lastName === 'Smith' && i.firstName === 'John'), 'individual with 4 properties left out');
  ['Virginia Beach', 'Nvr', 'Hoa', 'Audubon', 'Housing', 'Tower Apartments', 'Doe'].forEach(x => assert(!all.some(n => n.toLowerCase().includes(x.toLowerCase())), x));
  assert.strictEqual(g.getIntakeStatus().portfolio.remaining, 0);
  assert.strictEqual(g.runBuyerIntake().results.portfolio.added, 0, 'pool used up');
});

step('weekly refresh adds only new owners; a slow build resumes on the next run', () => {
  hr['740'].push(['NEW PORTSMOUTH LANDLORD LLC', '2 HIGH ST', 'PORTSMOUTH', 'VA', '23704', 8, 140000]);
  const st = JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE'));
  st.builtAt = Date.now() - 8 * 86400000;
  g.PropertiesService.getScriptProperties().setProperty('PF_STATE', JSON.stringify(st));
  // simulate a run that is almost out of time: the build stops part-way and keeps last week's pool
  g._runStart = Date.now() - 300000;
  g.runBuyerIntake();
  g._runStart = 0;
  assert(JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE')).building, 'build continues next run');
  const r = g.runBuyerIntake().results.portfolio;
  assert.strictEqual(r.added, 1, JSON.stringify(r));
  assert(pending().some(i => /New Portsmouth Landlord/.test(i.company)));
  assert(!JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE')).building);
  assert(!M.isLocked());
});

step('recent company buyers join the database; one-time homebuyers never do', () => {
  buyers.norfolk = [{ owner: 'Flip City LLC', n: '3', last: '2026-10-02T00:00:00.000' }, { owner: 'Jones Mary', n: '1', last: '2026-09-01T00:00:00.000' }, { owner: 'Opendoor Property J LLC', n: '9', last: '2026-11-01T00:00:00.000' }];
  buyers.york = [{ attributes: { ownerName: 'PENINSULA FLIPS LLC', ownerAddress1: '9 HAMPTON HWY', ownerCity: 'YORKTOWN', ownerState: 'VA', ownerZip: '23693', N: 1, LAST: Date.parse('2026-08-15') } }];
  const st = JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE')); st.builtAt = 0;
  g.PropertiesService.getScriptProperties().setProperty('PF_STATE', JSON.stringify(st));
  g.saveSettings({ INTAKE_PORTFOLIO_PER_RUN: '50' });
  g.runBuyerIntake();
  const fc = pending().find(i => /Flip City/.test(i.company));
  assert(fc && /Bought 3 properties in the last 2 years \(latest Oct 2026\)/.test(fc.criteria) && /Fix & Flip/.test(fc.categories), fc && fc.criteria);
  const pf = pending().find(i => /Peninsula Flips/.test(i.company));
  assert(pf && pf.mailingAddress === '9 Hampton Hwy, Yorktown, VA 23693' && pf.markets === 'Yorktown', JSON.stringify(pf));
  assert(!pending().some(i => /Jones|Opendoor/.test(nm(i))), 'homebuyers and iBuyers left out');
});

step('"Pull buyers now" adds a batch on demand, without waiting for a scheduled run', () => {
  hr['700'] = Array.from({ length: 30 }, (_, k) => ['PENINSULA OWNER ' + k + ' LLC', k + ' WARWICK BLVD', 'NEWPORT NEWS', 'VA', '23601', 5, 150000]);
  const st = JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE')); st.builtAt = 0;
  g.PropertiesService.getScriptProperties().setProperty('PF_STATE', JSON.stringify(st));
  g.saveSettings({ INTAKE_PORTFOLIO_ON: 'FALSE' });
  g.runBuyerIntake();   // source off: nothing added by the scheduled run
  const before = pending().length;
  const r = g.pullInvestorsNow(25);
  assert.strictEqual(r.added, 25, JSON.stringify(r.note));
  assert.strictEqual(pending().length, before + 25);
  assert(!r.investors, 'whole list no longer sent back'); assert.strictEqual(r.newInvestors.length, 25); assert(r.status.portfolio.size >= 30);
  assert.strictEqual(g.pullInvestorsNow(1000).added, 5, 'the rest');
  assert.strictEqual(g.pullInvestorsNow(10).added, 0, 'nothing twice');
  assert(!M.isLocked());
});

step('fast approve / reject: only the changed buyers come back; buyers without email stay pending', () => {
  const withEmail = g.saveInvestor({ company: 'Approve Me LLC', email: 'deals@approveme.com', status: 'Pending Review' });
  const noEmail = pending()[0];
  const r = g.reviewBuyers([withEmail.id, noEmail.id], 'Active', 'Tier 1');
  assert.strictEqual(r.updated, 1); assert.strictEqual(r.skippedNoEmail[0], noEmail.id);
  assert.strictEqual(r.changed.length, 1); assert(!r.investors, 'no full list sent back');
  const a = g.listInvestors().find(i => i.id === withEmail.id);
  assert.strictEqual(a.status, 'Active'); assert.strictEqual(a.tier, 'Tier 1');
  assert.strictEqual(g.listInvestors().find(i => i.id === noEmail.id).status, 'Pending Review');
  g.reviewBuyers([noEmail.id], 'Inactive');
  assert.strictEqual(g.listInvestors().find(i => i.id === noEmail.id).status, 'Inactive');
  assert(!M.isLocked());
});

step('every database buyer carries a property they own, so skip tracing can find them', () => {
  const tw = g.listInvestors().find(i => /Tidewater Rentals/.test(i.company));
  assert.strictEqual(tw.lastPurchaseAddress, '12 Oak St, Virginia Beach, VA', tw.lastPurchaseAddress);
  assert(/apn:51810:810-P0/.test(tw.recordRef), tw.recordRef);
  const nfk = g.listInvestors().find(i => /Baro/.test(i.company));
  assert(nfk, 'Norfolk owner present');
});

step('buyers added before this update get an address and are queued to be skip traced again', () => {
  const t = g.readTable_('Investors');
  const tw = t.rows.find(i => /Tidewater Rentals/.test(i.company));
  g.updateObject_('Investors', tw._row, { lastPurchaseAddress: '', recordRef: '', skipTraced: new Date(), skipTraceResult: 'No usable address to skip trace' });
  const st = JSON.parse(g.PropertiesService.getScriptProperties().getProperty('PF_STATE')); st.builtAt = 0;
  g.PropertiesService.getScriptProperties().setProperty('PF_STATE', JSON.stringify(st));
  g.saveSettings({ INTAKE_PORTFOLIO_ON: 'TRUE' });
  g.runBuyerIntake();
  const after = g.listInvestors().find(i => i.id === tw.id);
  assert.strictEqual(after.lastPurchaseAddress, '12 Oak St, Virginia Beach, VA');
  assert(/apn:51810:/.test(after.recordRef));
  assert.strictEqual(after.skipTraceResult, '', 'queued again');
  assert(!after.skipTraced);
  const bd = g.getIntakeStatus().skipTrace.breakdown;
  assert(bd.total > 0 && bd.notYet > 0, JSON.stringify(bd));
});

console.log('\n' + passed + ' passed' + (process.exitCode ? ', SOME FAILED' : '') + '\n');
