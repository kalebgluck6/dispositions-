/**
 * Investor database: every serious portfolio landlord and short-term rental operator in
 * your markets, built from free public property records, added in batches every run.
 *
 * The pool is built from owner counts that the public servers compute themselves (no bulk
 * downloads), saved privately in Drive, refreshed weekly, and fed into New Buyers N at a time,
 * best investors first. Anyone already in your Investors sheet is skipped.
 *
 *   Norfolk ............ city open data (owners of 3+ residential parcels)
 *   Hampton Roads ...... regional parcels (VB, Portsmouth, Suffolk, Newport News, Isle of Wight,
 *                        Williamsburg, James City, Gloucester, York)
 *   Richmond ........... city parcels
 *   Northeast NC ....... NC OneMap parcels (Pasquotank, Camden, Currituck, Perquimans, Chowan)
 *   Virginia Beach ..... short-term rental business licenses
 */

var PF_STEPS = [
  { key: 'hr810', label: 'Virginia Beach', kind: 'hrgeo', fips: '810' },
  { key: 'hr740', label: 'Portsmouth', kind: 'hrgeo', fips: '740' },
  { key: 'hr800', label: 'Suffolk', kind: 'hrgeo', fips: '800', noValues: true },
  { key: 'hr700', label: 'Newport News', kind: 'hrgeo', fips: '700' },
  { key: 'hr093', label: 'Isle of Wight', kind: 'hrgeo', fips: '093' },
  { key: 'hr830', label: 'Williamsburg', kind: 'hrgeo', fips: '830' },
  { key: 'hr095', label: 'James City County', kind: 'hrgeo', fips: '095' },
  { key: 'hr073', label: 'Gloucester', kind: 'hrgeo', fips: '073' },
  { key: 'hr199', label: 'York County', kind: 'hrgeo', fips: '199' },
  { key: 'norfolk', label: 'Norfolk', kind: 'norfolk' },
  { key: 'richmond', label: 'Richmond', kind: 'richmond' },
  { key: 'nc', label: 'Northeast NC', kind: 'nc' },
  { key: 'vbstr', label: 'Virginia Beach short-term rentals', kind: 'vbstr' },
  { key: 'nfkbuyers', label: 'Norfolk recent buyers', kind: 'nfkbuyers' },
  { key: 'yorkbuyers', label: 'York County recent buyers', kind: 'yorkbuyers' },
  // land buyers and new-construction builders
  { key: 'nfkpermits', label: 'Norfolk new-home permits', kind: 'nfkpermits' },
  { key: 'vbpermits', label: 'Virginia Beach new-home permits', kind: 'vbpermits' },
  { key: 'vbland', label: 'Virginia Beach land buyers', kind: 'vbland' },
  { key: 'nfkland', label: 'Norfolk land', kind: 'nfkland' },
  { key: 'yorkland', label: 'York County land buyers', kind: 'yorkland' },
  { key: 'hrland810', label: 'Virginia Beach', kind: 'hrland', fips: '810' },
  { key: 'hrland740', label: 'Portsmouth', kind: 'hrland', fips: '740' },
  { key: 'hrland700', label: 'Newport News', kind: 'hrland', fips: '700' },
  { key: 'hrland093', label: 'Isle of Wight', kind: 'hrland', fips: '093' },
  { key: 'hrland830', label: 'Williamsburg', kind: 'hrland', fips: '830' },
  { key: 'hrland095', label: 'James City County', kind: 'hrland', fips: '095' },
  { key: 'hrland073', label: 'Gloucester', kind: 'hrland', fips: '073' },
  { key: 'hrland199', label: 'York County', kind: 'hrland', fips: '199' },
  { key: 'hrbuilders', label: 'Hampton Roads builders', kind: 'hrbuilders' },
  { key: 'ncland', label: 'Northeast NC land', kind: 'ncland' }
];
var PF_NFK_PERMITS = 'fahm-yuh4';
var PF_AREA_LABEL = { '810': 'Virginia Beach', '740': 'Portsmouth', '800': 'Suffolk', '700': 'Newport News', '093': 'Isle of Wight', '830': 'Williamsburg', '095': 'James City County', '073': 'Gloucester', '199': 'York County' };
var PF_VB_PERMITS_URL = 'https://services2.arcgis.com/CyVvlIiUfRBmMQuu/arcgis/rest/services/Building_Permits_Applications_view/FeatureServer/0';
var PF_VB_SALES_URL = 'https://services2.arcgis.com/CyVvlIiUfRBmMQuu/arcgis/rest/services/Property_Sales_/FeatureServer/0';
// owner names that mean a home builder / developer
var PF_BUILDER_NAME_SQL = ['HOMES', 'HOME BUILD', 'BUILDER', 'CONSTRUCTION', 'DEVELOPMENT', 'DEVELOPERS', 'COMMUNITIES', 'CONTRACTING', 'NVR', 'HORTON', 'LENNAR', 'PULTE', 'STANLEY MARTIN', 'LOTS', 'LAND CO'];
var PF_BUILDER_NAME_RE = /\b(homes|home builders?|builders?|construction|developments?|developers?|communities|contracting|nvr|horton|lennar|pulte|stanley martin|lots|land co)\b/i;
var PF_BUYER_DAYS = 730;   // recent buyers: purchases in the last 2 years
var PF_PLACES = { '810': 'Virginia Beach', '740': 'Portsmouth', '800': 'Suffolk', '700': 'Newport News', '093': 'Isle of Wight County', '830': 'Williamsburg', '095': 'James City County', '073': 'Gloucester County', '199': 'York County' };
var PF_NC_COUNTY_NAMES = { '37139': 'Pasquotank County', '37029': 'Camden County', '37053': 'Currituck County', '37143': 'Perquimans County', '37041': 'Chowan County' };
var PF_MAX = function (field, as) { return { statisticType: 'max', onStatisticField: field, outStatisticFieldName: as }; };
/** "0123 MAIN ST" → "123 Main St"; parcels without a street number give no address. */
function pfStreet_(x) {
  var t = str_(x).replace(/\s+/g, ' ').replace(/^0+(?=\d)/, '');
  if (!/^[1-9]\d*[A-Z]?\s+\S/i.test(t)) return '';
  // "862 37TH ST" → "862 37th St": title-case words, including street types like ST / RD / AV / BLVD
  return titleCase_(t).replace(/\b(ST|RD|DR|LN|AV|AVE|BLVD|CT|CIR|PL|TER|TERR|HWY|PKWY|WAY|LOOP|TRL|SQ|PT|XING|RUN|ROW)\b/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); })
    .replace(/\b(\d+)(ST|ND|RD|TH)\b/g, function (m, n, x) { return n + x.toLowerCase(); });
}
var PF_NC_COUNTIES = { '37139': 'Elizabeth City', '37029': 'Camden', '37053': 'Currituck', '37143': 'Hertford', '37041': 'Edenton' };
var PF_VB_STR_URL = 'https://services2.arcgis.com/CyVvlIiUfRBmMQuu/arcgis/rest/services/Short_Term_Rental_Business_Licesnse/FeatureServer/0';

// owners that are not investors (on top of INSTITUTION_RE)
var PF_EXCLUDE_RE = /\b(usa|us park|housing|community|authority|school|board|supervisors|unknown|navy|army|government|cartus|sirva|relocation|relo|opendoor|offerpad|hoa|homeowners|owners? assoc\w*|civic|foundation|council|salvation|ymca|ywca|lodge|masonic|american legion|telephone|verizon|wyndham|marriott|hilton|resorts?|timeshare|vacation village|plantation|club|apartments?|townhouses|townhomes|manor|senior|elderly|affordable|preservation|limited partnership|tcb|healthcare|medical|clinic|audubon|nature conservancy|conservancy|park service|wildlife|vbcdc|prha|nrha|hrha|rrha|chrha)\b/i;
var PF_BUILDER_RE = /\b(nvr|ryan homes|d ?r horton|lennar|pulte|stanley martin|toll brothers|kb home|meritage|hhhunt|eagle construction|dragas|kotarides|richmond american|dream finders|smith douglas|centex|beazer|at va rose hill)\b/i;

var PF_LAND_EXCLUDE_RE = /\b(timber|forest products|railway|golf|pottery|shipyard|ship yard|colonial williamsburg|vacations|vacation|cemetery|airport|port of|power|energy|solar|cellular|tower|cooperative|co-op|r\s*&\s*h\s*a|n\s*n\s*r|rha)\b|\b(county|city|town)\s*$|\b(place|house|village|court|towers|gardens|commons|terrace)\s+(lp|l\s*p|limited partnership)\b/i;

function pfExcluded_(name) {
  var n = str_(name);
  if (!n || normKey_(n).length < 3) return true;
  return INSTITUTION_RE.test(n) || PF_EXCLUDE_RE.test(n) || PF_LAND_EXCLUDE_RE.test(n);
}
function pfCleanName_(n) {
  return str_(n).replace(/\s+c\/o\s+.*$/i, '').replace(/\b(etal|et al|et ux|et vir)\b\.?/ig, '').replace(/\s*[&\/,]\s*$/, '').replace(/\s+/g, ' ').trim();
}

function pfState_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('PF_STATE') || '{}'); } catch (e) { return {}; } }
function pfSave_(st) { PropertiesService.getScriptProperties().setProperty('PF_STATE', JSON.stringify(st)); }

/** Group-by-owner query on an ArcGIS layer: owners with at least `min` parcels. */
function pfArcGroups_(url, where, fields, countField, valueField, minCount, extraStats) {
  var stats = [{ statisticType: 'count', onStatisticField: countField, outStatisticFieldName: 'n' }];
  if (valueField) stats.push({ statisticType: 'avg', onStatisticField: valueField, outStatisticFieldName: 'avgv' });
  (extraStats || []).forEach(function (x) { stats.push(x); });
  var nameField = fields[0], out = [], seen = {};
  var run = function (w) {
    var r = arcQuery_(url, { where: w, groupByFieldsForStatistics: fields.join(','), outStatistics: JSON.stringify(stats),
      having: 'COUNT(' + countField + ') >= ' + (minCount || 2), orderByFields: 'n DESC' });
    return r;
  };
  // These servers ignore "next page" on summary queries and stop at their record limit, so a big
  // area is asked for in alphabetical slices of owner names, split further only when still too big.
  var slice = function (lo, hi, depth) {
    var w = where + (lo ? " AND UPPER(" + nameField + ") >= '" + lo + "'" : '') + (hi ? " AND UPPER(" + nameField + ") < '" + hi + "'" : '');
    var r = run(w);
    if (r.exceededTransferLimit && depth < 2) {
      var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      var bounds = depth === 0 ? [''].concat(letters) : letters.map(function (c) { return lo + c; });
      bounds.forEach(function (b, i) { slice(depth === 0 ? b : (i === 0 ? lo : b), i + 1 < bounds.length ? bounds[i + 1] : hi, depth + 1); });
      return;
    }
    (r.features || []).forEach(function (x) {
      var a = x.attributes, o = {};
      Object.keys(a).forEach(function (k) { o[k.toLowerCase()] = a[k]; });
      var key = fields.map(function (f) { return String(o[f.toLowerCase()] || ''); }).join('|');
      if (seen[key]) return;
      seen[key] = true;
      out.push(o);
    });
  };
  slice('', '', 0);
  return out;
}

/** Runs one pool-building step; returns rows { name, mailing, n, avgv, city, str, ex }. */
function pfStep_(step) {
  if (step.kind === 'hrgeo') {
    return pfArcGroups_(HRGEO_URL, "FIPS='" + step.fips + "' AND " + (step.noValues ? 'PSTLADDRESS IS NOT NULL' : 'IMPVALUE > 0'),
      ['OWNERNME1', 'MLADDRESS', 'MLCITY', 'MLSTATE', 'MLZIP5'], 'OBJECTID', step.noValues ? '' : 'TOTVALUE', 2, [PF_MAX('PARCELID', 'apn'), PF_MAX('PSTLADDRESS', 'addr')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownernme1, mailing: mailing_(a.mladdress, a.mlcity, a.mlstate, a.mlzip5), n: Number(a.n) || 0, avgv: Number(a.avgv) || 0, city: step.label,
        addr: st ? st + ', ' + PF_PLACES[step.fips] + ', VA' : '', apn: a.apn ? '51' + step.fips + ':' + String(a.apn).trim() : '' };
    });
  }
  if (step.kind === 'richmond') {
    var rv = WATCH_SOURCES.filter(function (w) { return w.key === 'richmond'; })[0];
    return pfArcGroups_(rv.url, 'DwellingValue > 0', ['OwnerName', 'MailAddress', 'MailCity', 'MailState', 'MailZip'], 'OBJECTID', 'TotalValue', 2, [PF_MAX('PIN', 'apn')]).map(function (a) {
      return { name: a.ownername, mailing: mailing_(a.mailaddress, a.mailcity, a.mailstate, a.mailzip), n: Number(a.n) || 0, avgv: Number(a.avgv) || 0, city: 'Richmond', addr: '', apn: a.apn ? '51760:' + String(a.apn).trim() : '' };
    });
  }
  if (step.kind === 'nc') {
    var codes = Object.keys(PF_NC_COUNTIES).map(function (c) { return "'" + c + "'"; }).join(',');
    return pfArcGroups_(NCONEMAP_URL, 'stcntyfips IN (' + codes + ') AND improvval > 0', ['ownname', 'mailadd', 'mcity', 'mstate', 'mzip', 'stcntyfips'], 'objectid', 'parval', 2, [PF_MAX('siteadd', 'addr'), PF_MAX('parno', 'apn')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownname, mailing: mailing_(a.mailadd, a.mcity, a.mstate, a.mzip), n: Number(a.n) || 0, avgv: Number(a.avgv) || 0, city: PF_NC_COUNTIES[a.stcntyfips] || 'Elizabeth City',
        addr: st ? st + ', ' + (PF_NC_COUNTY_NAMES[a.stcntyfips] || 'Pasquotank County') + ', NC' : '', apn: a.apn ? a.stcntyfips + ':' + String(a.apn).trim() : '' };
    });
  }
  if (step.kind === 'norfolk') {
    var url = 'https://data.norfolk.gov/resource/' + norfolkDataset_() + '.json?' + [
      '$select=' + encodeURIComponent("owner,count(parcel_id) as n,avg(current_total_value) as avgv,max(property_street_number || ' ' || property_street_name || ' ' || property_street_type || '|' || property_zip) as addr"),
      '$where=' + encodeURIComponent("property_use in ('Single Family - Detached','Single Family - Attached','Condominium','Duplex','Triplex','Fourplex','Apartment','Residential')"),
      '$group=owner', '$having=' + encodeURIComponent('count(parcel_id) >= 2'), '$order=' + encodeURIComponent('n DESC'), '$limit=20000'].join('&');
    var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) throw new Error('Norfolk open data unavailable (' + res.getResponseCode() + ').');
    return JSON.parse(res.getContentText()).map(function (a) { return { name: a.owner, mailing: '', n: Number(a.n) || 0, avgv: Number(a.avgv) || 0, city: 'Norfolk', addr: pfNorfolkAddr_(a.addr) }; });
  }
  if (step.kind === 'nfkbuyers') {
    var since = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    var u2 = 'https://data.norfolk.gov/resource/' + norfolkDataset_() + '.json?' + [
      '$select=' + encodeURIComponent("owner,count(parcel_id) as n,max(transfer_date) as last,max(property_street_number || ' ' || property_street_name || ' ' || property_street_type || '|' || property_zip) as addr"),
      '$where=' + encodeURIComponent("transfer_date >= '" + since + "' AND consideration >= 15000"),
      '$group=owner', '$order=' + encodeURIComponent('n DESC'), '$limit=50000'].join('&');
    var r2 = UrlFetchApp.fetch(u2, { muteHttpExceptions: true });
    if (r2.getResponseCode() !== 200) throw new Error('Norfolk open data unavailable (' + r2.getResponseCode() + ').');
    return JSON.parse(r2.getContentText()).map(function (a) { return { name: a.owner, mailing: '', buys: Number(a.n) || 0, last: String(a.last || '').slice(0, 10), city: 'Norfolk', addr: pfNorfolkAddr_(a.addr) }; });
  }
  if (step.kind === 'yorkbuyers') {
    var yk = WATCH_SOURCES.filter(function (w) { return w.key === 'york'; })[0];
    var since2 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    return pfArcGroups_(yk.url, "transferDate >= DATE '" + since2 + "' AND consideration >= 15000", ['ownerName', 'ownerAddress1', 'ownerCity', 'ownerState', 'ownerZip'], 'OBJECTID', '', 1,
      [PF_MAX('transferDate', 'last'), PF_MAX('ADDRESS', 'addr')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownername, mailing: mailing_(a.owneraddress1, a.ownercity, a.ownerstate, a.ownerzip), buys: Number(a.n) || 0, last: a.last ? fmtDate_(new Date(a.last), 'yyyy-MM-dd') : '', city: 'Yorktown',
        addr: st ? st + ', York County, VA' : '' };
    });
  }
  if (step.kind === 'hrland') {
    // owners of 2+ vacant parcels (no building value)
    return pfArcGroups_(HRGEO_URL, "FIPS='" + step.fips + "' AND (IMPVALUE = 0 OR IMPVALUE IS NULL) AND LNDVALUE > 3000",
      ['OWNERNME1', 'MLADDRESS', 'MLCITY', 'MLSTATE', 'MLZIP5'], 'OBJECTID', '', 2, [PF_MAX('PARCELID', 'apn'), PF_MAX('PSTLADDRESS', 'addr')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownernme1, mailing: mailing_(a.mladdress, a.mlcity, a.mlstate, a.mlzip5), land: Number(a.n) || 0, city: step.label,
        addr: st ? st + ', ' + PF_PLACES[step.fips] + ', VA' : '', apn: a.apn ? '51' + step.fips + ':' + String(a.apn).trim() : '' };
    });
  }
  if (step.kind === 'hrbuilders') {
    // builder / developer names holding 2+ parcels anywhere in Hampton Roads (catches Suffolk, which has no values)
    var fipsList = Object.keys(PF_PLACES).map(function (f) { return "'" + f + "'"; }).join(',');
    var like = PF_BUILDER_NAME_SQL.map(function (w) { return "UPPER(OWNERNME1) LIKE '%" + w + "%'"; }).join(' OR ');
    return pfArcGroups_(HRGEO_URL, 'FIPS IN (' + fipsList + ') AND (' + like + ')', ['OWNERNME1', 'MLADDRESS', 'MLCITY', 'MLSTATE', 'MLZIP5', 'FIPS'], 'OBJECTID', '', 2,
      [PF_MAX('PARCELID', 'apn'), PF_MAX('PSTLADDRESS', 'addr')]).map(function (a) {
      var st = pfStreet_(a.addr), f = String(a.fips || '');
      return { name: a.ownernme1, mailing: mailing_(a.mladdress, a.mlcity, a.mlstate, a.mlzip5), lots: Number(a.n) || 0, builder: true, city: PF_AREA_LABEL[f] || 'Hampton Roads',
        addr: st && PF_PLACES[f] ? st + ', ' + PF_PLACES[f] + ', VA' : '', apn: a.apn && f ? '51' + f + ':' + String(a.apn).trim() : '' };
    }).filter(function (r) { return PF_BUILDER_NAME_RE.test(r.name); });
  }
  if (step.kind === 'ncland') {
    var codes2 = Object.keys(PF_NC_COUNTIES).map(function (c) { return "'" + c + "'"; }).join(',');
    return pfArcGroups_(NCONEMAP_URL, 'stcntyfips IN (' + codes2 + ') AND improvval = 0 AND landval > 3000', ['ownname', 'mailadd', 'mcity', 'mstate', 'mzip', 'stcntyfips'], 'objectid', '', 2,
      [PF_MAX('siteadd', 'addr'), PF_MAX('parno', 'apn')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownname, mailing: mailing_(a.mailadd, a.mcity, a.mstate, a.mzip), land: Number(a.n) || 0, city: PF_NC_COUNTIES[a.stcntyfips] || 'Elizabeth City',
        builder: PF_BUILDER_NAME_RE.test(a.ownname || ''),
        addr: st ? st + ', ' + (PF_NC_COUNTY_NAMES[a.stcntyfips] || 'Pasquotank County') + ', NC' : '', apn: a.apn ? a.stcntyfips + ':' + String(a.apn).trim() : '' };
    });
  }
  if (step.kind === 'nfkland') {
    var since3 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    var base = 'https://data.norfolk.gov/resource/' + norfolkDataset_() + '.json?';
    var land = pfSocrata_(base + ['$select=' + encodeURIComponent("owner,count(parcel_id) as n,max(transfer_date) as last," + PF_NFK_ADDR),
      '$where=' + encodeURIComponent("property_use = 'Vacant Land'"), '$group=owner', '$having=' + encodeURIComponent('count(parcel_id) >= 2'), '$limit=20000'].join('&'));
    var bought = pfSocrata_(base + ['$select=' + encodeURIComponent("owner,count(parcel_id) as n,max(transfer_date) as last," + PF_NFK_ADDR),
      '$where=' + encodeURIComponent("property_use = 'Vacant Land' AND transfer_date >= '" + since3 + "' AND consideration >= 5000"), '$group=owner', '$limit=20000'].join('&'));
    return land.map(function (a) { return { name: a.owner, mailing: '', land: Number(a.n) || 0, city: 'Norfolk', addr: pfNorfolkAddr_(a.addr) }; })
      .concat(bought.map(function (a) { return { name: a.owner, mailing: '', landBuys: Number(a.n) || 0, last: String(a.last || '').slice(0, 10), city: 'Norfolk', addr: pfNorfolkAddr_(a.addr) }; }));
  }
  if (step.kind === 'yorkland') {
    var yk2 = WATCH_SOURCES.filter(function (w) { return w.key === 'york'; })[0];
    var since4 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    return pfArcGroups_(yk2.url, "transferDate >= DATE '" + since4 + "' AND consideration >= 5000 AND (UPPER(useDescription) LIKE '%VACANT%' OR currImprovementVal = 0)",
      ['ownerName', 'ownerAddress1', 'ownerCity', 'ownerState', 'ownerZip'], 'OBJECTID', '', 1, [PF_MAX('transferDate', 'last'), PF_MAX('ADDRESS', 'addr')]).map(function (a) {
      var st = pfStreet_(a.addr);
      return { name: a.ownername, mailing: mailing_(a.owneraddress1, a.ownercity, a.ownerstate, a.ownerzip), landBuys: Number(a.n) || 0,
        last: a.last ? fmtDate_(new Date(a.last), 'yyyy-MM-dd') : '', city: 'Yorktown', addr: st ? st + ', York County, VA' : '' };
    });
  }
  if (step.kind === 'nfkpermits') {
    // new-home building permits (last 2 years) → who owns the lot being built on
    var since5 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    var permits = pfSocrata_('https://data.norfolk.gov/resource/' + PF_NFK_PERMITS + '.json?' + ['$select=gpin,address,application_date',
      '$where=' + encodeURIComponent("type='Building' AND use_class='Residential' AND work_type='New' AND application_date >= '" + since5 + "'"), '$limit=10000'].join('&'));
    var gp = {}; permits.forEach(function (x) { if (x.gpin) gp[x.gpin] = x; });
    var ids = Object.keys(gp), owners = {};
    for (var i = 0; i < ids.length; i += 50) {
      var chunk = ids.slice(i, i + 50).filter(function (g) { return /^\d+$/.test(g); });
      if (!chunk.length) continue;
      try {
        pfSocrata_('https://data.norfolk.gov/resource/' + norfolkDataset_() + '.json?' + ['$select=gpin,owner',
          '$where=' + encodeURIComponent('gpin in (' + chunk.map(function (g) { return "'" + g + "'"; }).join(',') + ')'), '$limit=5000'].join('&'))
          .forEach(function (r) { owners[r.gpin] = r.owner; });
      } catch (e) { /* skip a batch the server rejects */ }
    }
    return pfCountBuilders_(permits.map(function (x) { return { owner: owners[x.gpin], addr: x.address, date: x.application_date }; }), 'Norfolk', 'Norfolk, VA');
  }
  if (step.kind === 'vbpermits') {
    var since6 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy/MM/dd');
    var vp = pfArcAll_(PF_VB_PERMITS_URL, "ConstructionType='Residential' AND PermitType='Building' AND WorkType='New' AND ApplicationDate >= '" + since6 + "'", 'OBJECTID,GPIN,StreetAddress,ApplicationDate');
    var vown = pfHrOwners_('810', vp.map(function (x) { return String(x.GPIN || '').trim(); }));
    return pfCountBuilders_(vp.map(function (x) { var o = vown[String(x.GPIN || '').trim()] || {}; return { owner: o.OWNERNME1, mailing: o.mail, addr: x.StreetAddress, apn: o.PARCELID ? '51810:' + o.PARCELID : '', date: String(x.ApplicationDate || '').replace(/\//g, '-') }; }), 'Virginia Beach', 'Virginia Beach, VA');
  }
  if (step.kind === 'vbland') {
    // vacant-land sales (last 2 years) → who owned them at the latest regional update = the land buyer
    var since7 = fmtDate_(new Date(Date.now() - PF_BUYER_DAYS * 86400000), 'yyyy-MM-dd');
    var ls = pfArcAll_(PF_VB_SALES_URL, "Sales_Date >= DATE '" + since7 + "' AND Sale_Price >= 10000 AND Improvement_Value = 0", 'OBJECTID,GPIN,Street_Address,Sales_Date');
    var lown = pfHrOwners_('810', ls.map(function (x) { return String(x.GPIN || '').trim(); }));
    var by = {};
    ls.forEach(function (x) {
      var o = lown[String(x.GPIN || '').trim()];
      if (!o || !o.OWNERNME1) return;
      var g = by[o.OWNERNME1] || (by[o.OWNERNME1] = { name: o.OWNERNME1, mailing: o.mail, landBuys: 0, last: '', city: 'Virginia Beach', addr: '', apn: '' });
      g.landBuys++;
      var d = x.Sales_Date ? fmtDate_(new Date(x.Sales_Date), 'yyyy-MM-dd') : '';
      if (d > g.last) g.last = d;
      if (!g.addr) { var st = pfStreet_(x.Street_Address); if (st) g.addr = st + ', Virginia Beach, VA'; g.apn = '51810:' + o.PARCELID; }
    });
    return Object.keys(by).map(function (k) { return by[k]; });
  }
  if (step.kind === 'vbstr') {
    var rows = [], last = 0;
    for (var guard = 0; guard < 40; guard++) {
      var r = arcQuery_(PF_VB_STR_URL, { where: 'OBJECTID > ' + last, outFields: 'OBJECTID,Owner_Name,Location_Address,Mailing_Address_Street,Mailing_Address_City_State_Zipcode', orderByFields: 'OBJECTID ASC', resultRecordCount: 1000, returnGeometry: 'false' });
      var f = r.features || [];
      f.forEach(function (x) { rows.push(x.attributes); });
      if (!f.length || (f.length < 1000 && !r.exceededTransferLimit)) break;
      last = f[f.length - 1].attributes.OBJECTID;
    }
    var by = {};
    rows.forEach(function (a) {
      var k = normKey_(pfCleanName_(a.Owner_Name));
      if (!k) return;
      var g = by[k] || (by[k] = { name: a.Owner_Name, addrs: {}, ex: [], mailing: '' });
      var loc = str_(a.Location_Address).replace(/\s+VIRGINIA BEACH.*$/i, '');
      var ak = normKey_(loc);
      if (g.addrs[ak]) return;
      g.addrs[ak] = true;
      if (g.ex.length < 3) g.ex.push(titleCase_(loc));
      if (!g.mailing) {
        var m = str_(a.Mailing_Address_City_State_Zipcode).match(/^(.*?)\s+([A-Z]{2})\s+(\d{5})/);
        g.mailing = mailing_(a.Mailing_Address_Street, m ? m[1] : a.Mailing_Address_City_State_Zipcode, m ? m[2] : '', m ? m[3] : '');
      }
    });
    return Object.keys(by).map(function (k) { var g = by[k]; var st = pfStreet_(g.ex[0]); return { name: g.name, mailing: g.mailing, n: 0, str: Object.keys(g.addrs).length, ex: g.ex, city: 'Virginia Beach', addr: st ? st + ', Virginia Beach, VA' : '' }; });
  }
  return [];
}

/** Merges step rows into the pool (by owner). */
var PF_NFK_ADDR = "max(property_street_number || ' ' || property_street_name || ' ' || property_street_type || '|' || property_zip) as addr";

function pfSocrata_(url) {
  var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Norfolk open data unavailable (' + res.getResponseCode() + ').');
  var j = JSON.parse(res.getContentText());
  if (!Array.isArray(j)) throw new Error('Norfolk open data query failed.');
  return j;
}

/** All rows of an ArcGIS layer for a where clause (pages by OBJECTID). */
function pfArcAll_(url, where, fields) {
  var rows = [], last = 0;
  for (var guard = 0; guard < 30; guard++) {
    var r = arcQuery_(url, { where: '(' + where + ') AND OBJECTID > ' + last, outFields: fields, orderByFields: 'OBJECTID ASC', resultRecordCount: 2000, returnGeometry: 'false' });
    var f = r.features || [];
    f.forEach(function (x) { rows.push(x.attributes); });
    if (!f.length || (f.length < 2000 && !r.exceededTransferLimit)) break;
    last = f[f.length - 1].attributes.OBJECTID;
  }
  return rows;
}

/** Current regional owners of the given parcel ids: { PARCELID: { OWNERNME1, PARCELID, mail } }. */
function pfHrOwners_(fips, ids) {
  var uniq = {}, out = {};
  ids.forEach(function (g) { if (/^[0-9A-Za-z]+$/.test(g)) uniq[g] = true; });
  var list = Object.keys(uniq);
  for (var i = 0; i < list.length; i += 150) {
    var chunk = list.slice(i, i + 150).map(function (g) { return "'" + g + "'"; }).join(',');
    var r = arcQuery_(HRGEO_URL, { where: "FIPS='" + fips + "' AND PARCELID IN (" + chunk + ')', outFields: 'PARCELID,OWNERNME1,MLADDRESS,MLCITY,MLSTATE,MLZIP5', returnGeometry: 'false' });
    (r.features || []).forEach(function (x) {
      var a = x.attributes;
      out[a.PARCELID] = { OWNERNME1: a.OWNERNME1, PARCELID: a.PARCELID, mail: mailing_(a.MLADDRESS, a.MLCITY, a.MLSTATE, a.MLZIP5) };
    });
  }
  return out;
}

/** Permits → builders: owners with new-home permits, counted. */
function pfCountBuilders_(items, city, place) {
  var by = {};
  items.forEach(function (x) {
    if (!x.owner) return;
    var g = by[x.owner] || (by[x.owner] = { name: x.owner, mailing: x.mailing || '', newHomes: 0, last: '', city: city, builder: true, addr: '', apn: x.apn || '' });
    g.newHomes++;
    var d = String(x.date || '').slice(0, 10);
    if (d > g.last) g.last = d;
    if (!g.addr) { var st = pfStreet_(x.addr); if (st) g.addr = st + ', ' + place; }
    if (!g.apn && x.apn) g.apn = x.apn;
  });
  return Object.keys(by).map(function (k) { return by[k]; });
}

function pfNorfolkAddr_(x) {
  var parts = str_(x).split('|'), st = pfStreet_(parts[0]), zip = String(parts[1] || '').slice(0, 5);
  return st ? st + ', Norfolk, VA' + (/^\d{5}$/.test(zip) ? ' ' + zip : '') : '';
}

function pfMerge_(pool, rows) {
  rows.forEach(function (r) {
    var name = pfCleanName_(r.name);
    if (pfExcluded_(name)) return;
    if (r.avgv && r.avgv > 1500000) return;   // apartment complexes and commercial owners
    var k = normKey_(name);
    var p = pool[k] || (pool[k] = { name: name, mailing: '', n: 0, str: 0, buys: 0, last: '', cities: {}, ex: [], avgv: 0, vn: 0, addr: '', apn: '',
      land: 0, landBuys: 0, lots: 0, newHomes: 0, builder: false, landCities: {}, buildCities: {} });
    ['land', 'landBuys', 'lots', 'newHomes'].forEach(function (f) { p[f] = p[f] || 0; });
    p.landCities = p.landCities || {}; p.buildCities = p.buildCities || {};
    if (r.builder || PF_BUILDER_RE.test(name)) p.builder = true;
    if (r.land || r.landBuys || r.lots || r.newHomes) {
      if (!p.addr && r.addr) p.addr = r.addr;
      if (!p.apn && r.apn) p.apn = r.apn;
      if (!p.mailing && r.mailing) p.mailing = r.mailing;
      if (r.land) { p.land += r.land; p.landCities[r.city] = (p.landCities[r.city] || 0) + r.land; }
      if (r.landBuys) { p.landBuys += r.landBuys; p.landCities[r.city] = p.landCities[r.city] || 0; }
      if (r.lots) { p.lots = Math.max(p.lots, 0) + r.lots; p.buildCities[r.city] = (p.buildCities[r.city] || 0) + r.lots; }
      if (r.newHomes) { p.newHomes += r.newHomes; p.buildCities[r.city] = (p.buildCities[r.city] || 0) + r.newHomes; }
      if (r.last && r.last > (p.last || '')) p.last = r.last;
      if (!p.cities[r.city]) p.cities[r.city] = 0;
      return;
    }
    // a property this investor owns (for skip tracing): street address and / or parcel number
    if (!p.addr && r.addr) p.addr = r.addr;
    if (!p.apn && r.apn) p.apn = r.apn;
    if (r.buys) {
      // a company buying in the last 2 years is an investor; an individual needs 2+ purchases
      if (!isCompany_(name) && r.buys < 2) { if (!p.n && !p.str && !p.buys) delete pool[k]; return; }
      p.buys = (p.buys || 0) + r.buys; if (!p.cities[r.city]) p.cities[r.city] = 0;
      if (r.last && r.last > (p.last || '')) p.last = r.last;
      if (!p.mailing && r.mailing) p.mailing = r.mailing;
      return;
    }
    if (!p.mailing && r.mailing) p.mailing = r.mailing;
    if (r.n) { p.n += r.n; p.cities[r.city] = (p.cities[r.city] || 0) + r.n; }
    if (r.avgv && r.n) { p.avgv = (p.avgv * p.vn + r.avgv * r.n) / (p.vn + r.n); p.vn += r.n; }
    if (r.str) { p.str += r.str; if (!p.cities[r.city]) p.cities[r.city] = 0; (r.ex || []).forEach(function (e) { if (p.ex.length < 3) p.ex.push(e + ', ' + r.city); }); }
  });
}

/** Builds (or keeps building) the pool. Returns true when it's ready. Resumes across runs. */
function pfEnsurePool_(deadlineMs) {
  var st = pfState_();
  var fresh = st.builtAt && Date.now() - st.builtAt < 7 * 86400000;
  if (fresh && st.poolId && !st.building) return true;
  var work = (st.building && readJsonFile_(st.workId)) || { step: 0, pool: {} };
  if (!st.building) { st.building = true; st.errors = []; }
  while (work.step < PF_STEPS.length) {
    if (Date.now() >= deadlineMs) {
      st.workId = writeJsonFile_(st.workId, 'investor-database-building.json', work);
      pfSave_(st);
      return !!st.poolId;   // keep using last week's pool meanwhile
    }
    var step = PF_STEPS[work.step];
    try { pfMerge_(work.pool, pfStep_(step)); }
    catch (e) { st.errors = (st.errors || []).concat([step.label + ': ' + String(e.message || e)]).slice(-6); }
    work.step++;
  }
  var minCo = Math.max(1, parseInt(getSettings_().INTAKE_PORTFOLIO_MIN, 10) || 2);
  var list = Object.keys(work.pool).map(function (k) { var p = work.pool[k]; p.key = k; p.buys = p.buys || 0; return p; }).filter(function (p) {
    var co = isCompany_(p.name);
    return p.n >= (co ? minCo : Math.max(4, minCo * 2)) || p.str >= (co ? 1 : 2) || p.buys >= (co ? 1 : 2) ||
      p.newHomes >= (co ? 2 : 3) || p.landBuys >= (co ? 1 : 2) || p.land >= (co ? 2 : 6) || (p.builder && p.lots >= 2);
  });
  list.forEach(function (p) {
    p.score = Math.min(p.n, 60) / 3 + p.str * 2 + Math.min(p.buys, 20) * 1.5 + (isCompany_(p.name) ? 2 : 0) +
      Math.min(p.newHomes || 0, 30) * 2 + Math.min(p.landBuys || 0, 20) * 1.5 + Math.min(p.land || 0, 30) / 2 + (p.builder ? 3 : 0);
  });
  list.sort(function (a, b) { return b.score - a.score || (a.name < b.name ? -1 : 1); });
  st.poolId = writeJsonFile_(st.poolId, 'investor-database.json', list);
  st.size = list.length; st.builtAt = Date.now(); st.building = false; st.cursor = 0;
  if (st.workId) { try { DriveApp.getFileById(st.workId).setTrashed(true); } catch (e) { /* ignore */ } st.workId = ''; }
  pfSave_(st);
  return true;
}

function pfLead_(p) {
  var s = getSettings_(), cats = list_(s.CATEGORIES);
  var pick = function (re, dflt) { return cats.filter(function (c) { return re.test(c); })[0] || dflt; };
  var co = isCompany_(p.name), first = '', last = '', company = '';
  if (co) company = titleCase_(p.name).replace(/\bL\.?l\.?c\b\.?/g, 'LLC').replace(/\bL\.?p\b\.?/g, 'LP');
  else if (p.name.indexOf(',') > -1) { last = titleCase_(p.name.split(',')[0]); first = titleCase_(p.name.split(',')[1].trim().split(/\s+/)[0] || ''); }
  else { var w = titleCase_(p.name).split(/\s+/); last = w.shift(); first = w.shift() || ''; }
  var cities = Object.keys(p.cities).sort(function (a, b) { return p.cities[b] - p.cities[a]; });
  var catList = [];
  if (p.n) catList.push(pick(/hold|rental|landlord/i, 'Buy & Hold'));
  if (p.str) catList.push(pick(/short/i, 'Short-Term Rental'));
  if (p.buys && p.n < 3 && !p.str && !p.newHomes && !p.builder) catList.push(pick(/flip/i, 'Fix & Flip'));
  if (p.builder || p.newHomes) catList.push(pick(/builder|construction/i, 'Builder'));
  if (p.land || p.landBuys) catList.push(pick(/develop|land/i, 'Developer'));
  var why = [];
  if (p.n) why.push('Rental portfolio: owns ' + p.n + ' residential properties (' + cities.filter(function (c) { return p.cities[c]; }).map(function (c) { return c + ' ' + p.cities[c]; }).join(', ') + ')');
  if (p.buys) why.push('Bought ' + p.buys + ' propert' + (p.buys === 1 ? 'y' : 'ies') + ' in the last 2 years' + (p.last ? ' (latest ' + fmtDate_(asDate_(p.last) || new Date(p.last), 'MMM yyyy') + ')' : ''));
  var byCity = function (o) { return Object.keys(o).filter(function (c) { return o[c]; }).sort(function (a, b) { return o[b] - o[a]; }).map(function (c) { return c + ' ' + o[c]; }).join(', '); };
  if (p.newHomes) why.push('New-construction builder: ' + p.newHomes + ' new-home permit' + (p.newHomes === 1 ? '' : 's') + ' in the last 2 years' + (byCity(p.buildCities || {}) ? ' (' + byCity(p.buildCities) + ')' : ''));
  else if (p.builder && p.lots) why.push('Builder / developer holding ' + p.lots + ' lots (' + byCity(p.buildCities || {}) + ')');
  if (p.landBuys) why.push('Land buyer: bought ' + p.landBuys + ' vacant lot' + (p.landBuys === 1 ? '' : 's') + ' / land parcel' + (p.landBuys === 1 ? '' : 's') + ' in the last 2 years' + (p.last ? ' (latest ' + fmtDate_(asDate_(p.last) || new Date(p.last), 'MMM yyyy') + ')' : ''));
  if (p.land) why.push('Owns ' + p.land + ' vacant lot' + (p.land === 1 ? '' : 's') + ' / land parcel' + (p.land === 1 ? '' : 's') + ' (' + byCity(p.landCities || {}) + ')');
  if (p.str) why.push(p.str + ' short-term rental' + (p.str === 1 ? '' : 's') + (p.ex.length ? ' (' + p.ex.join('; ') + ')' : ''));
  var avg = Math.round(p.avgv || 0);
  return {
    firstName: first, lastName: last, company: company, email: '', phone: '', mailingAddress: p.mailing || '',
    categories: catList.join(', '), markets: cities.join(', '),
    propertyTypes: (p.land || p.landBuys || p.newHomes || p.builder) ? (p.n || p.newHomes || p.builder ? 'Land, Single Family' : 'Land') : 'Single Family, Multi-Family (2-4)',
    minPrice: avg ? Math.max(25000, Math.floor(avg * 0.4 / 5000) * 5000) : '', maxPrice: avg ? Math.ceil(avg * 1.3 / 5000) * 5000 : '',
    criteria: why.join('. ') + '.', purchases: '', purchaseCount: '',
    lastPurchaseAddress: p.addr || '', recordRef: ['pf:' + p.key, p.apn ? 'apn:' + p.apn : ''].filter(String).join(' | '),
    notes: 'Found in public property records (investor database). Needs an email address before approval (skip trace this owner).'
  };
}

/** Intake source: adds the next batch of investors from the pool. */
function portfolioLeads_(ctx, howMany) {
  var s = getSettings_();
  var perRun = Math.max(1, Math.min(2000, howMany || parseInt(s.INTAKE_PORTFOLIO_PER_RUN, 10) || 500));
  // leave time for skip tracing after this source; a build that doesn't fit continues next run
  var ready = pfEnsurePool_(Date.now() + Math.max(0, Math.min(150000, runTimeLeft_() - 150000)));
  var st = pfState_();
  if (!ready) return 'Building the investor database (' + (st.building ? 'in progress' : 'starting') + '): buyers start arriving on the next run.';
  var pool = readJsonFile_(st.poolId) || [];
  if (st.backfilled !== st.builtAt) { pfBackfill_(pool); st.backfilled = st.builtAt; pfSave_(st); }
  var added = 0, skipped = 0;
  var logsBefore = ctx.logs.length, stoppedForTime = false;
  for (var i = 0; i < pool.length && added < perRun; i++) {
    if (runTimeLeft_() < 90000) { stoppedForTime = true; break; }   // leave time to save; the rest come next pull
    var p = pool[i], ref = 'PF:' + p.key;
    if (ctx.refs[ref] || ctx.pfKeys[p.key] || (ctx.supp && ctx.supp.pf[p.key])) continue;   // already in your list, or removed earlier
    var lead = pfLead_(p);
    var k = ownerKey_(lead);
    if ((k && ctx.byKey[k]) || ctx.byKey['co|' + p.key]) { ctx.refs[ref] = true; skipped++; continue; }   // already in your list
    if (addLead_(ctx, INTAKE_SOURCES.portfolio.label, lead, ref, lead.criteria) === 'added') added++;
  }
  // one summary line in the Buyer Intake Log instead of one row per buyer (keeps the log small and runs fast)
  if (added) {
    ctx.logs.splice(logsBefore, ctx.logs.length - logsBefore);
    ctx.logs.push({ id: shortId_('B-'), received: new Date(), source: INTAKE_SOURCES.portfolio.label, name: added + ' investors', email: '', phone: '',
      result: 'Added ' + added + ' buyers from the investor database', investorId: '', details: 'Batch of ' + added + (stoppedForTime ? ' (stopped early to stay within the time limit)' : ''), ref: '' });
  }
  var left = pool.filter(function (p) { return !ctx.refs['PF:' + p.key] && !ctx.pfKeys[p.key]; }).length;
  st.remaining = left; pfSave_(st);
  return (stoppedForTime ? 'Stopped at ' + added + ' to stay within the time limit (click again for more) · ' : '') + pool.length + ' investors in the database · ' + left + ' not added yet' + (skipped ? ' · ' + skipped + ' already in your list' : '') +
    (st.errors && st.errors.length ? ' · some areas unavailable: ' + st.errors.join('; ') : '');
}

function portfolioStatus_() {
  var st = pfState_();
  return { size: st.size || 0, remaining: st.remaining === undefined ? (st.size || 0) : st.remaining, builtAt: st.builtAt ? new Date(st.builtAt).toISOString() : '', building: !!st.building, errors: st.errors || [] };
}

/** "Rebuild now": refreshes the pool on the next run (new owners since last week). */
function rebuildInvestorDatabase() {
  requireRole_('Owner');
  var st = pfState_();
  st.builtAt = 0; pfSave_(st);
  return getIntakeStatus();
}

/**
 * "Pull buyers now": adds up to `howMany` investors from the database right away, without waiting
 * for the morning / night run. Fast: it only adds buyers (skip tracing happens on the next run).
 */
function pullInvestorsNow(howMany) {
  requireRole_('Rep');
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('A scheduled buyer search is running right now. Try again in a few minutes.');
  _lockDepth = 1; _lock = lock;
  try {
    if (!_runStart) _runStart = Date.now();
    var n = Math.max(1, Math.min(2000, parseInt(howMany, 10) || 500));
    var ctx = intakeCtx_();
    ctx.cur = { added: 0, updated: 0, duplicate: 0, skipped: 0 };
    var note = portfolioLeads_(ctx, n);
    flushIntake_(ctx);
    // only the new buyers go back to the page (sending the whole list made big pulls slow)
    return { added: ctx.adds.length, note: note, status: getIntakeStatus(), newInvestors: ctx.adds.map(cleanInvestorRow_) };
  } finally { _lockDepth = 0; _lock = null; lock.releaseLock(); }
}

/** One-time: the defaults became 500 per run and companies with 2+ properties. */
function portfolioDefaultsUpdate_() {
  portfolioDefaultsUpdate3_();
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('PF_DEFAULTS_2')) return;
  var s = getSettings_();
  if (String(s.INTAKE_PORTFOLIO_PER_RUN) === '200') setSetting_('INTAKE_PORTFOLIO_PER_RUN', '500');
  if (String(s.INTAKE_PORTFOLIO_MIN) === '3') setSetting_('INTAKE_PORTFOLIO_MIN', '2');
  var st = pfState_(); st.builtAt = 0; pfSave_(st);   // rebuild with the bigger database
  props.setProperty('PF_DEFAULTS_2', new Date().toISOString());
}

/**
 * One pass after each database build: buyers added from the database without a property address
 * get one now (so skip tracing can look them up), and those that skip tracing couldn't find
 * because of that are queued to be tried again. Whole columns are written at once.
 */
function pfBackfill_(pool) {
  var byKey = {};
  pool.forEach(function (p) { byKey[p.key] = p; });
  var t = headersOf_(SHEET.INVESTORS), sh = t.sheet, last = sh.getLastRow();
  if (last < 2) return 0;
  var c = function (k) { return t.headers.indexOf(INVESTOR_MAP[k]) + 1; };
  var need = ['source', 'company', 'firstName', 'lastName', 'email', 'lastPurchaseAddress', 'recordRef', 'skipTraced', 'skipTraceResult'];
  if (need.some(function (k) { return c(k) < 1; })) return 0;
  var n = last - 1, col = {};
  need.forEach(function (k) { col[k] = sh.getRange(2, c(k), n, 1).getValues(); });
  var label = INTAKE_SOURCES.portfolio.label, fixed = 0, changed = { lastPurchaseAddress: false, recordRef: false, skipTraced: false, skipTraceResult: false };
  for (var i = 0; i < n; i++) {
    if (String(col.source[i][0]) !== label || str_(col.email[i][0])) continue;
    var co = str_(col.company[i][0]), fn = str_(col.firstName[i][0]), ln = str_(col.lastName[i][0]);
    var p = byKey[normKey_(co)] || byKey[normKey_(ln + ' ' + fn)] || byKey[normKey_(fn + ' ' + ln)];
    if (!p) continue;
    var touched = false;
    if (!str_(col.lastPurchaseAddress[i][0]) && p.addr) { col.lastPurchaseAddress[i][0] = p.addr; changed.lastPurchaseAddress = touched = true; }
    if (!/apn:/.test(str_(col.recordRef[i][0])) && p.apn) { col.recordRef[i][0] = ['pf:' + p.key, 'apn:' + p.apn].join(' | '); changed.recordRef = touched = true; }
    if (touched && /usable address|No match|previous owner/.test(str_(col.skipTraceResult[i][0]))) {
      col.skipTraced[i][0] = ''; col.skipTraceResult[i][0] = ''; changed.skipTraced = changed.skipTraceResult = true;
    }
    if (touched) fixed++;
  }
  Object.keys(changed).forEach(function (k) {
    if (changed[k]) sh.getRange(2, c(k), n, 1).setValues(col[k].map(function (r) { return [cellValue_(r[0])]; }));
  });
  return fixed;
}

/** One-time: skip trace more buyers per run, and rebuild the database with property addresses. */
/** One-time: paid skip tracing (DealMachine credits) is switched off; turn it back on from the Skip Trace card. */
function skipCreditsOffUpdate_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('ST_CREDITS_OFF')) return;
  setSetting_('SKIPTRACE_ON', 'FALSE');
  props.setProperty('ST_CREDITS_OFF', new Date().toISOString());
}

/** One-time: rebuild the database with land buyers and builders. */
function portfolioLandUpdate_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('PF_LAND_1')) return;
  var st = pfState_(); st.builtAt = 0; pfSave_(st);
  props.setProperty('PF_LAND_1', new Date().toISOString());
}

function portfolioDefaultsUpdate3_() {
  portfolioLandUpdate_();
  skipCreditsOffUpdate_();
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('PF_DEFAULTS_3')) return;
  if (String(getSettings_().SKIPTRACE_MAX_PER_RUN) === '100') setSetting_('SKIPTRACE_MAX_PER_RUN', '250');
  var st = pfState_(); st.builtAt = 0; pfSave_(st);
  props.setProperty('PF_DEFAULTS_3', new Date().toISOString());
}
