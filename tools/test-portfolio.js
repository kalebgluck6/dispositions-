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
g.saveSettings({ INTAKE_FORM_ON: 'FALSE', INTAKE_GMAIL_ON: 'FALSE', INTAKE_COUNTY_ON: 'FALSE', INTAKE_DM_ON: 'FALSE', INTAKE_WATCH_ON: 'FALSE', INTAKE_PORTFOLIO_PER_RUN: '3', CATEGORIES: 'Fix & Flip, Buy & Hold, Cash Buyer, Short-Term Rental' });

const hr = {
  '810': [['TIDEWATER RENTALS LLC', '1 BAY DR', 'VIRGINIA BEACH', 'VA', '23451', 12, 260000], ['CITY OF VIRGINIA BEACH', '2401 COURTHOUSE DR', 'VIRGINIA BEACH', 'VA', '23456', 700, 400000],
    ['SMITH JOHN A', '5 OAK LN', 'VIRGINIA BEACH', 'VA', '23452', 4, 300000], ['SMITH JANE', '9 ELM ST', 'NORFOLK', 'VA', '23503', 7, 280000], ['BIG TOWER APARTMENTS LLC', '1 MAIN', 'RICHMOND', 'VA', '23219', 40, 9000000]],
  '740': [['TIDEWATER RENTALS LLC', '1 BAY DR', 'VIRGINIA BEACH', 'VA', '23451', 5, 150000], ['NVR INC', '1 NVR WAY', 'RESTON', 'VA', '20190', 30, 300000]],
  '800': [['VILLAS AT HARBOR HOA INC', '1 HOA', 'SUFFOLK', 'VA', '23434', 20, null], ['SUFFOLK HOLDINGS LLC', '7 MAIN ST', 'SUFFOLK', 'VA', '23434', 3, null]]
};
const calls = [];
M.fetchHandler = (url) => {
  calls.push(url);
  const u = new URL(url), p = {}; u.searchParams.forEach((v, k) => p[k] = v);
  if (url.includes('geo.hrsd.com') && p.groupByFieldsForStatistics) {
    const fips = (p.where.match(/FIPS='(\d+)'/) || [])[1];
    assert(/HAVING|having/.test(url) || p.having, 'server-side owner counts');
    return { code: 200, body: { features: (hr[fips] || []).map(r => ({ attributes: { OWNERNME1: r[0], MLADDRESS: r[1], MLCITY: r[2], MLSTATE: r[3], MLZIP5: r[4], N: r[5], AVGV: r[6] } })) } };
  }
  if (url.includes('k3vhq11XkBNeeOfM') && p.groupByFieldsForStatistics) return { code: 200, body: { features: [{ attributes: { OwnerName: 'RVA RENTAL HOMES LLC C/O ACME MGMT', MailAddress: '500 E MAIN ST', MailCity: 'RICHMOND', MailState: 'VA', MailZip: '23219', n: 9, avgv: 210000 } }] } };
  if (url.includes('nconemap.gov') && p.groupByFieldsForStatistics) return { code: 200, body: { features: [{ attributes: { ownname: 'ALBEMARLE RENTALS LLC', mailadd: 'PO BOX 9', mcity: 'ELIZABETH CITY', mstate: 'NC', mzip: '27909', stcntyfips: '37139', n: 6 } }, { attributes: { ownname: 'NATIONAL AUDUBON SOCIETY', mailadd: '1', mcity: 'X', mstate: 'NY', mzip: '1', stcntyfips: '37053', n: 60 } }] } };
  if (url.includes('data.norfolk.gov/api/views/metadata')) return { code: 200, body: [{ id: 'qva7-tzrf', name: 'Property Assessment and Sales - FY27' }] };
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

console.log('\n' + passed + ' passed' + (process.exitCode ? ', SOME FAILED' : '') + '\n');
