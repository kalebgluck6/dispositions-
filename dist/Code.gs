/**
 * SameDayInvestments — Deal Distribution System (single-file bundle)
 * Paste this whole file into Code.gs in the Apps Script editor.
 */

// ================= Config.gs =================
/**
 * SameDayInvestments — Investor Deal Distribution System
 * Config.gs — sheet names, column schemas and default settings.
 *
 * Each entity is described by a FIELD MAP: { clientKey: 'Sheet Column Header' }.
 * The order of the map is the column order used when a sheet is first created.
 * Columns are always looked up by header name, so you can reorder columns
 * in the spreadsheet or add your own extra columns without breaking anything.
 */

var APP_NAME = 'SameDayInvestments';
var APP_VERSION = '1.0.0';

var SHEET = {
  SETTINGS: 'Settings',
  INVESTORS: 'Investors',
  DEALS: 'Deals',
  JOBS: 'Distribution Jobs',
  LOG: 'Distribution Log',
  RESPONSES: 'Responses',
  INTAKE: 'Buyer Intake Log',
  OFFERS: 'Offers',
  FOLLOWUPS: 'Follow-Ups',
  LEDGER: 'Purchase Ledger',
  REMOVED: 'Removed Investors'
};

var INVESTOR_MAP = {
  id: 'Investor ID',
  firstName: 'First Name',
  lastName: 'Last Name',
  company: 'Company',
  email: 'Email',
  phone: 'Phone',
  tier: 'Tier',
  categories: 'Categories',
  markets: 'Preferred Markets',
  propertyTypes: 'Property Types',
  minPrice: 'Min Price',
  maxPrice: 'Max Price',
  criteria: 'Buying Criteria',
  status: 'Status',
  optOut: 'Email Opt-Out',
  source: 'Source',
  dateAdded: 'Date Added',
  updated: 'Last Updated',
  lastSent: 'Last Deal Sent',
  dealsReceived: 'Deals Received',
  notes: 'Notes',
  mailingAddress: 'Mailing Address',
  purchases: 'Recent Purchases',
  purchaseCount: 'Purchase Count',
  lastPurchase: 'Last Purchase Date',
  // ---- buy box profile ----
  zips: 'Preferred Zip Codes',
  minAcres: 'Min Acreage',
  maxAcres: 'Max Acreage',
  condition: 'Rehab Preference',
  funding: 'Funding',
  minRoi: 'Preferred ROI %',
  closeDays: 'Typical Close (days)',
  lastDealBought: 'Last Deal Bought (SDI)',
  // ---- verification ----
  pofAmount: 'POF Amount',
  pofExpires: 'POF Expires',
  pofFileUrl: 'POF File',
  pofVerifiedOn: 'POF Verified On',
  dealsClosed: 'Deals Closed With Us',
  defaults: 'Contract Defaults',
  reliability: 'Reliability Rating',
  heat: 'Heat Score',
  tierChanged: 'Tier Changed On',
  lastPurchaseAddress: 'Last Purchase Address',
  skipTraced: 'Skip Traced On',
  skipTraceResult: 'Skip Trace Result',
  webSearched: 'Web Searched On',
  recordRef: 'Record Ref',
  badEmails: 'Bounced Emails',
  bounceCount: 'Bounce Count'
};

var DEAL_MAP = {
  id: 'Deal ID',
  status: 'Status',
  address: 'Address',
  city: 'City',
  state: 'State',
  zip: 'Zip',
  market: 'Market',
  propertyType: 'Property Type',
  askingPrice: 'Asking Price',
  assignmentPrice: 'Assignment Price',
  showAssignment: 'Show Assignment Price',
  arv: 'ARV',
  repairs: 'Estimated Repairs',
  sqft: 'Square Feet',
  beds: 'Bedrooms',
  baths: 'Bathrooms',
  lotSize: 'Lot Size',
  yearBuilt: 'Year Built',
  description: 'Description',
  closingDate: 'Closing Date',
  access: 'Access Instructions',
  showAccess: 'Show Access Instructions',
  photoIds: 'Photo IDs',
  folderId: 'Photo Folder ID',
  videoUrl: 'Video URL',
  videoFileId: 'Video File ID',
  created: 'Created',
  updated: 'Updated',
  lastDistributed: 'Last Distributed',
  timesDistributed: 'Times Distributed',
  totalRecipients: 'Total Recipients',
  responses: 'Responses',
  interested: 'Interested',
  buyer: 'Buyer',
  soldPrice: 'Sold Price',
  soldDate: 'Sold Date',
  internalNotes: 'Internal Notes',
  // ---- pipeline & land ----
  stage: 'Pipeline Stage',
  stageUpdated: 'Stage Updated',
  rep: 'Disposition Rep',
  contractPrice: 'Contract Price (Seller)',
  offerDeadline: 'Offer Deadline',
  acres: 'Acreage',
  parcelId: 'Parcel ID',
  zoning: 'Zoning',
  buyerInvestorId: 'Buyer Investor ID',
  emdAmount: 'EMD Amount',
  emdReceived: 'EMD Received On',
  assignmentSigned: 'Assignment Signed On',
  buyerSelectedOn: 'Buyer Selected On',
  firstDistributed: 'First Distributed',
  previousPrice: 'Previous Price',
  priceReducedOn: 'Price Reduced On',
  // ---- land intelligence ----
  roadFrontage: 'Road Frontage (ft)',
  utilities: 'Utilities',
  floodZone: 'Flood Zone',
  wetlands: 'Wetlands',
  soilSeptic: 'Soil / Septic',
  roadAccess: 'Road Access',
  potentialLots: 'Potential Lots',
  density: 'Density',
  zoningNotes: 'Zoning Restrictions'
};

var JOB_MAP = {
  id: 'Job ID',
  dealId: 'Deal ID',
  property: 'Property',
  mode: 'Mode',
  audience: 'Audience',
  created: 'Created',
  createdBy: 'Created By',
  total: 'Total',
  sent: 'Sent',
  failed: 'Failed',
  simulated: 'Simulated',
  status: 'Status',
  completed: 'Completed',
  notes: 'Notes',
  kind: 'Kind'
};

// NOTE: Status → Error must stay contiguous (the queue writes them as one block).
var LOG_MAP = {
  id: 'Log ID',
  jobId: 'Job ID',
  dealId: 'Deal ID',
  investorId: 'Investor ID',
  investorName: 'Investor Name',
  investorEmail: 'Investor Email',
  tier: 'Tier',
  mode: 'Mode',
  status: 'Status',
  queuedAt: 'Queued At',
  sentAt: 'Sent At',
  deliveredTo: 'Delivered To',
  error: 'Error',
  wave: 'Wave',
  sendAfter: 'Send After',
  matchScore: 'Match Score'
};

var RESPONSE_MAP = {
  id: 'Response ID',
  dealId: 'Deal ID',
  property: 'Property',
  investorId: 'Investor ID',
  investorName: 'Investor Name',
  investorEmail: 'Investor Email',
  received: 'Received',
  type: 'Type',
  offerAmount: 'Offer Amount',
  message: 'Message',
  source: 'Source',
  followUp: 'Follow-Up Status',
  notes: 'Notes',
  messageId: 'Message ID',
  passReason: 'Pass Reason'
};

var SCHEMAS = {};
SCHEMAS[SHEET.INVESTORS] = INVESTOR_MAP;
SCHEMAS[SHEET.DEALS] = DEAL_MAP;
SCHEMAS[SHEET.JOBS] = JOB_MAP;
SCHEMAS[SHEET.LOG] = LOG_MAP;
var INTAKE_MAP = {
  id: 'Intake ID',
  received: 'Received',
  source: 'Source',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  result: 'Result',
  investorId: 'Investor ID',
  details: 'Details',
  ref: 'Reference'
};

SCHEMAS[SHEET.RESPONSES] = RESPONSE_MAP;
SCHEMAS[SHEET.INTAKE] = INTAKE_MAP;

var OFFER_MAP = {
  id: 'Offer ID',
  dealId: 'Deal ID',
  property: 'Property',
  investorId: 'Investor ID',
  investorName: 'Investor Name',
  investorEmail: 'Investor Email',
  received: 'Received',
  amount: 'Offer Amount',
  assignmentFee: 'Assignment Fee',
  emd: 'EMD Amount',
  inspectionDays: 'Inspection Period (days)',
  closingDate: 'Proposed Closing Date',
  financing: 'Financing',
  pof: 'Proof of Funds',
  status: 'Contract Status',
  counter: 'Counter Amount',
  source: 'Source',
  notes: 'Notes',
  updated: 'Updated',
  responseId: 'Response ID'
};
SCHEMAS[SHEET.OFFERS] = OFFER_MAP;

var FOLLOWUP_MAP = {
  id: 'Follow-Up ID',
  key: 'Rule Key',
  type: 'Type',
  dealId: 'Deal ID',
  property: 'Property',
  investorId: 'Investor ID',
  investorName: 'Investor Name',
  to: 'Sent To',
  channel: 'Channel',
  subject: 'Subject',
  sentAt: 'Sent At',
  status: 'Status',
  mode: 'Mode'
};
SCHEMAS[SHEET.FOLLOWUPS] = FOLLOWUP_MAP;

var LEDGER_MAP = {
  id: 'Ledger ID',
  ownerKey: 'Owner Key',
  owner: 'Buyer',
  mailing: 'Mailing Address',
  addr: 'Property',
  city: 'City',
  state: 'State',
  date: 'Purchase Date',
  periodDays: 'Window (days)',
  price: 'Price',
  type: 'Property Type',
  source: 'Source',
  ref: 'Reference',
  promoted: 'Added To Buyers',
  added: 'Logged'
};
SCHEMAS[SHEET.LEDGER] = LEDGER_MAP;
var REMOVED_MAP = {
  removedOn: 'Removed On', reason: 'Reason', investorId: 'Investor ID', name: 'Name', company: 'Company', email: 'Email',
  badEmails: 'Bounced Emails', phone: 'Phone', mailingAddress: 'Mailing Address', ownerKey: 'Owner Key', recordRef: 'Record Ref', source: 'Source'
};
SCHEMAS[SHEET.REMOVED] = REMOVED_MAP;

/** Columns that must be stored as plain text (zip codes, phones, IDs, dates-as-text). */
var TEXT_COLUMNS = {};
TEXT_COLUMNS[SHEET.INVESTORS] = ['Investor ID', 'Phone', 'POF Expires', 'Preferred Zip Codes', 'Record Ref', 'Last Purchase Address'];
TEXT_COLUMNS[SHEET.DEALS] = ['Deal ID', 'Zip', 'Closing Date', 'Photo IDs', 'Lot Size', 'Offer Deadline', 'Parcel ID', 'Pipeline Stage'];
TEXT_COLUMNS[SHEET.LOG] = ['Log ID', 'Job ID', 'Deal ID', 'Investor ID'];
TEXT_COLUMNS[SHEET.RESPONSES] = ['Response ID', 'Deal ID', 'Investor ID', 'Message ID'];
TEXT_COLUMNS[SHEET.JOBS] = ['Job ID', 'Deal ID'];
TEXT_COLUMNS[SHEET.INTAKE] = ['Intake ID', 'Investor ID', 'Reference', 'Phone'];
TEXT_COLUMNS[SHEET.OFFERS] = ['Offer ID', 'Deal ID', 'Investor ID', 'Proposed Closing Date', 'Response ID'];
TEXT_COLUMNS[SHEET.FOLLOWUPS] = ['Follow-Up ID', 'Rule Key', 'Deal ID', 'Investor ID'];
TEXT_COLUMNS[SHEET.LEDGER] = ['Ledger ID', 'Owner Key', 'Reference'];
TEXT_COLUMNS[SHEET.REMOVED] = ['Investor ID', 'Phone', 'Owner Key', 'Record Ref'];

var DEAL_STATUSES = ['Available', 'Pending', 'Sold', 'Dead'];

/** Disposition pipeline. Each stage implies a deal status (Available / Pending / Sold / Dead). */
var PIPELINE = [
  { stage: 'Ready for Disposition', status: 'Available' },
  { stage: 'Distributed', status: 'Available' },
  { stage: 'Buyer Interested', status: 'Available' },
  { stage: 'Offer Received', status: 'Available' },
  { stage: 'Negotiating', status: 'Available' },
  { stage: 'Buyer Selected', status: 'Pending' },
  { stage: 'Assignment Signed', status: 'Pending' },
  { stage: 'EMD Received', status: 'Pending' },
  { stage: 'Closing Scheduled', status: 'Pending' },
  { stage: 'Closed', status: 'Sold' },
  { stage: 'Dead Deal', status: 'Dead' }
];
var PIPELINE_STAGES = PIPELINE.map(function (p) { return p.stage; });
var OFFER_STATUSES = ['Received', 'Countered', 'Accepted', 'Backup', 'Under Contract', 'Closed', 'Rejected', 'Withdrawn', 'Fell Through'];
var PASS_REASONS = ['Price', 'Location', 'Condition', 'Numbers', 'Timing', 'Other'];
var ROLES = ['Owner', 'Rep', 'Viewer'];
var CONDITION_PREFS = ['Rehab', 'Turnkey', 'Either'];
var FUNDING_TYPES = ['Cash', 'Hard money', 'Private lender', 'Conventional', 'Other'];
var PENDING_REVIEW = 'Pending Review';
var INVESTOR_STATUSES = ['Active', 'Inactive', PENDING_REVIEW];
var RESPONSE_TYPES = ['Interested', 'Offer', 'Question', 'Not Interested', 'Unsubscribe', 'Reply'];
var FOLLOW_UP_STATUSES = ['New', 'Contacted', 'Showing Scheduled', 'Offer Received', 'Under Contract', 'Closed', 'Dead'];

/** Max milliseconds a single execution spends sending before handing off to a trigger. */
var QUEUE_TIME_BUDGET_MS = 4.5 * 60 * 1000;

/**
 * Default settings: [key, default value, description].
 * These are written to the Settings sheet on setup and are editable there or in the app.
 */
var DEFAULT_SETTINGS = [
  ['COMPANY_NAME', 'SameDayInvestments', 'Company name shown in emails and the app.'],
  ['CONTACT_NAME', '', 'Dispositions contact shown in emails.'],
  ['CONTACT_PHONE', '', 'Phone number shown in emails.'],
  ['CONTACT_EMAIL', '', 'Contact email shown in emails (defaults to Reply-To).'],
  ['WEBSITE', '', 'Website URL shown in emails (optional).'],
  ['COMPANY_ADDRESS', '', 'Physical mailing address — required in commercial email footers (CAN-SPAM).'],
  ['SENDER_NAME', 'SameDayInvestments Dispositions', 'The "From" display name on distribution emails.'],
  ['REPLY_TO', '', 'Where investor replies go. Defaults to the account running the script.'],
  ['FROM_ALIAS', '', 'Optional Gmail "Send mail as" alias to send from (must already be configured in Gmail).'],
  ['LOGO_URL', '', 'Optional public https URL of your logo image for the email header.'],
  ['TEST_MODE', 'TRUE', 'TRUE = every email is redirected to TEST_EMAIL. Set FALSE (Go Live) to email investors.'],
  ['TEST_EMAIL', '', 'Address that receives all emails while TEST_MODE is TRUE.'],
  ['TEST_MODE_MAX_EMAILS', '3', 'In test mode, only this many emails are actually delivered per distribution; the rest are simulated.'],
  ['SUBJECT_TEMPLATE', 'Off-Market Opportunity | {{ADDRESS}}, {{CITY}} {{STATE}} | {{PRICE}} [{{DEAL_ID}}]', 'Email subject. Tokens: {{ADDRESS}} {{CITY}} {{STATE}} {{PRICE}} {{ARV}} {{PROPERTY_TYPE}} {{DEAL_ID}}. Keep {{DEAL_ID}} so replies are auto-tracked.'],
  ['EMAIL_PHOTO_COUNT', '4', 'How many photos to embed in the email (cover photo + gallery).'],
  ['SHARE_MEDIA_LINKS', 'TRUE', 'TRUE = make the deal photo folder / uploaded video viewable by link so investors can open the full gallery.'],
  ['SHOW_ASSIGNMENT_DEFAULT', 'FALSE', 'Default for new deals: show the assignment price in investor emails.'],
  ['DISCLAIMER', 'All information is deemed reliable but not guaranteed. Buyers must perform their own due diligence. Figures for ARV and repairs are estimates only. We are assigning our contract interest in this property; this is not an offer to sell real estate.', 'Legal disclaimer shown at the bottom of every email.'],
  ['TIERS', 'Platinum, Gold, Silver, Bronze', 'Investor tiers (comma separated, highest first).'],
  ['CATEGORIES', 'Fix & Flip, Buy & Hold, Cash Buyer, BRRRR, Wholesaler, Hedge Fund / Institutional, Developer, Private Lender', 'Investor categories (comma separated).'],
  ['PROPERTY_TYPES', 'Single Family, Multi-Family (2-4), Multi-Family (5+), Condo / Townhouse, Mobile Home, Land, Commercial, Mixed Use', 'Property types (comma separated).'],
  ['MARKETS', '', 'Markets you operate in (comma separated, e.g. "Atlanta Metro, Dallas-Fort Worth"). Do not use commas inside a market name.'],
  ['RESPONSE_LOOKBACK_DAYS', '14', 'How many days back the inbox scanner looks for investor replies.'],
  ['DRIVE_FOLDER_ID', '', 'Managed automatically — root Drive folder for deal photos and videos.'],
  // ---- New buyer intake (daily) ----
  ['INTAKE_FORM_ON', 'TRUE', 'Add buyers who fill in your VIP buyer signup form.'],
  ['INTAKE_SHEET_ON', 'FALSE', 'Add new buyers from a Google Sheet you or a VA keep updated.'],
  ['INTAKE_SHEET_URL', '', 'Link to the Google Sheet of new buyers.'],
  ['INTAKE_SHEET_TAB', '', 'Tab name in that sheet (blank = first tab).'],
  ['INTAKE_CASH_ON', 'FALSE', 'Add cash buyers from a public-records export sheet (PropStream, BatchLeads, PropertyRadar, etc.).'],
  ['INTAKE_CASH_URL', '', 'Link to the Google Sheet holding your cash-buyer / recent-sales export.'],
  ['INTAKE_CASH_TAB', '', 'Tab name in that sheet (blank = first tab).'],
  ['INTAKE_CASH_LOOKBACK_DAYS', '365', 'Only count purchases made within this many days.'],
  ['INTAKE_CASH_MIN_PURCHASES', '1', 'Minimum purchases in the lookback window to be added as a buyer.'],
  ['INTAKE_GMAIL_ON', 'TRUE', 'Add people who email you asking to join your buyers list.'],
  ['INTAKE_GMAIL_DAYS', '3', 'How many days back the Gmail scan looks for buyer inquiries.'],
  ['INTAKE_GMAIL_KEYWORDS', 'buyers list, buyer list, cash buyer, buy box, buybox, add me to your list, looking for deals, send me deals, off market deals, off-market deals', 'Phrases that mark an email as a buyer inquiry (comma separated).'],
  ['INTAKE_SUMMARY_EMAIL', 'TRUE', 'Email me a summary each day new buyers are waiting for review.'],
  ['INTAKE_HOUR', '6', 'Morning hour (0–23, script time zone) the buyer intake runs.'],
  ['INTAKE_HOUR_PM', '19', 'Night hour (0–23, script time zone) the buyer intake runs.'],
  ['INTAKE_DM_ON', 'FALSE', 'Find recent cash / hard-money / land buyers through DealMachine (needs an API key).'],
  ['INTAKE_DM_COUNTIES', '51810, 51710, 51550, 51740, 51800, 51650, 51700, 51735, 51199, 51830, 51095, 51093, 51073, 51760, 51087, 51041, 51085, 37139, 37029, 37053, 37143, 37041', 'County FIPS codes DealMachine searches (Hampton Roads, Richmond, Elizabeth City areas).'],
  ['INTAKE_DM_DAYS', '14', 'Only sales recorded within this many days.'],
  ['INTAKE_DM_HARD_MONEY', 'TRUE', 'Also include investors who bought with a private / hard-money lender.'],
  ['INTAKE_DM_LAND', 'TRUE', 'Also include new-construction buyers: cash purchases of residential land / lots.'],
  ['INTAKE_DM_LAND_MIN_OWNED', '2', 'Land buyers must own at least this many properties (filters out one-time lot buyers).'],
  ['INTAKE_DM_LAND_MIN_PRICE', '5000', 'Ignore land sales below this price.'],
  ['INTAKE_DM_ABSENTEE', 'TRUE', 'Only buyers who do not live in the property (investors, not homeowners).'],
  ['INTAKE_DM_MIN_PRICE', '20000', 'Ignore house sales below this price (filters out $0 / $10 deed transfers).'],
  ['INTAKE_DM_CONTACTS', 'TRUE', 'Get the owner phone + email from DealMachine (uses people credits).'],
  ['INTAKE_DM_MAX_PER_RUN', '100', 'Most properties to pull per run (controls credit use).'],
  ['INTAKE_DM_MONTHLY_CAP', '1500', 'Stop pulling once this many DealMachine credits are used this month (0 = no cap).'],
  ['INTAKE_COUNTY_ON', 'TRUE', 'Find buyers in free City of Norfolk recorded-sales data.'],
  ['INTAKE_COUNTY_DAYS', '90', 'Only county sales recorded within this many days.'],
  ['INTAKE_COUNTY_MIN_PRICE', '20000', 'Ignore county sales below this price.'],
  ['INTAKE_ACTIVE_MIN_BUYS', '2', 'Serious investors only: a public-records buyer is added once they have bought at least this many properties…'],
  ['INTAKE_ACTIVE_DAYS', '90', '…within this many days.'],
  ['SKIPTRACE_ON', 'FALSE', 'Automatically skip trace buyers missing an email with DealMachine or BatchData (uses paid credits). Off by default.'],
  ['SKIPTRACE_MAX_PER_RUN', '250', 'Most buyers skip traced in one run.'],
  ['SKIPTRACE_MONTHLY_CAP', '500', 'Stop skip tracing after this many paid matches in a month (0 = no limit).'],
  ['SCRUB_BOUNCES_ON', 'TRUE', 'After every send, read bounce notices: a buyer whose email failed loses that email and is skip traced for a new one.'],
  ['SCRUB_MAX_BOUNCES', '3', 'Remove an investor after this many bad emails.'],
  ['SCRUB_REMOVE_OPTOUTS', 'TRUE', 'Every night, remove investors who unsubscribed or asked to stop getting emails (they stay on the do-not-contact list).'],
  ['INTAKE_AUTO_APPROVE', 'TRUE', 'Approve new buyers automatically as soon as they have an email (from skip tracing, web search, signup or typed in).'],
  ['INTAKE_AUTO_TIER', '', 'Tier given to automatically approved buyers that have none (blank = leave empty).'],
  ['INTAKE_PORTFOLIO_ON', 'TRUE', 'Investor database: add portfolio landlords and short-term rental operators from public records every run.'],
  ['INTAKE_PORTFOLIO_PER_RUN', '500', 'How many investors from the database are added each run.'],
  ['INTAKE_PORTFOLIO_MIN', '2', 'Companies must own at least this many residential properties (individuals twice as many, at least 4). Companies that bought in the last 2 years are always included.'],
  ['SKIPTRACE_WEB_ON', 'TRUE', 'Search the web (Perplexity) for buyers still missing an email after skip tracing (needs a Perplexity API key).'],
  ['SKIPTRACE_WEB_MONTHLY_CAP', '1000', 'Most Perplexity web searches per month (about $5 per 1,000). 0 = no limit.'],
  ['SKIPTRACE_ACTIVE_TOO', 'TRUE', 'Also skip trace approved (Active) buyers that are missing an email, not just new buyers.'],
  ['INTAKE_WATCH_ON', 'TRUE', 'Find investor buyers in free public records for Hampton Roads, Richmond and Elizabeth City / Camden.'],
  ['INTAKE_WATCH_AREAS', '', 'Which public-records areas to watch (blank = all).'],
  ['INTAKE_WATCH_DAYS', '90', 'Live sales feeds (York County): only sales recorded within this many days.'],
  ['INTAKE_WATCH_MIN_PRICE', '10000', 'Live sales feeds: ignore sales below this price ($0 family / trust transfers).'],
  ['INTAKE_WATCH_INDIVIDUALS', 'TRUE', 'Also include individual buyers who don\'t live at the property (absentee = investor). Companies / LLCs / trusts are always included.'],
  ['INTAKE_COUNTY_ENTITIES_ONLY', 'TRUE', 'Only company / LLC / trust buyers (free records cannot show cash vs. financed).'],
  // ---- matching ----
  ['MATCH_MIN_SCORE', '50', 'Smart matching: minimum match score (0–100) for a buyer to count as a match.'],
  ['WAVE2_DELAY_HOURS', '24', 'Priority waves: hours after Wave 1 (top-tier matches) before other matched buyers receive the deal.'],
  ['WAVE3_DELAY_HOURS', '48', 'Priority waves: hours after Wave 1 before non-matching active buyers receive it (if included).'],
  // ---- follow-ups ----
  ['FU_ON', 'TRUE', 'Run automatic buyer follow-ups.'],
  ['FU_NORESP_HOURS', '48', 'Follow up once with matched buyers who received a deal but haven\'t responded after this many hours.'],
  ['FU_OFFER_HOURS', '24', 'Remind interested buyers to submit an offer after this many hours.'],
  ['FU_POF_HOURS', '24', 'Ask for proof of funds this many hours after an offer arrives without verified POF.'],
  ['FU_QUIET_DAYS', '3', 'Alert the rep when an interested buyer has gone quiet this many days.'],
  ['FU_CLOSING_DAYS', '3', 'Remind the selected buyer and the rep this many days before closing.'],
  ['FU_STUCK_DAYS', '7', 'Flag deals with no stage change in this many days.'],
  ['REPS', '', 'Disposition reps (comma separated "Name <email>").'],
  ['POF_VALID_DAYS', '90', 'Proof of funds is treated as expired after this many days.'],
  // ---- buyer tiers (automatic upgrades) ----
  ['AUTO_TIER_ON', 'TRUE', 'Automatically promote / demote buyer tiers every night from verified purchases, reliability and activity.'],
  ['TIER_TOP_MIN_CLOSED', '2', 'Top tier: at least this many deals closed with you…'],
  ['TIER_TOP_MIN_HEAT', '60', '…and at least this heat score.'],
  ['TIER_SECOND_MIN_CLOSED', '1', 'Second tier: at least this many deals closed with you, or…'],
  ['TIER_SECOND_MIN_HEAT', '45', '…this heat score with verified proof of funds.'],
  ['TIER_DOWN_DEFAULTS', '2', 'Move a buyer down one tier after this many failed closings.'],
  // ---- recovery & reactivation ----
  ['RECOVERY_DAYS', '5', 'Dead-deal recovery: a deal with no acceptable offer this many days after distribution is flagged for recovery.'],
  ['MIN_ACCEPTABLE_FEE', '5000', 'An offer is "acceptable" when your assignment fee is at least this (or the offer is ≥ 95% of asking).'],
  ['RECOVERY_AUTO', 'FALSE', 'TRUE = automatically re-send stalled deals to the next ring of matched buyers (still respects test mode).'],
  ['REACTIVATE_DAYS', '90', 'Investor reactivation: buyers who received deals but haven\'t responded in this many days.'],
  // ---- team ----
  ['TEAM_MEMBERS', '', 'Team access (one per line, "email: Role"). Roles: Owner, Rep, Viewer. Leave blank for single-user mode.'],
  ['BUYER_FORM_ID', '', 'Managed automatically — your VIP buyer signup form.'],
  ['BUYER_FORM_URL', '', 'Managed automatically — public link to your VIP buyer signup form.']
];


// ================= Data.gs =================
/**
 * Data.gs — thin data-access layer over Google Sheets.
 * Rows are converted to plain objects using the FIELD MAPs in Config.gs.
 */

var _ss = null;
var _headerChecked = {};

/** Returns the database spreadsheet (container-bound, or the one linked during setup). */
function ss_() {
  if (_ss) return _ss;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SPREADSHEET_ID');
  if (id) {
    _ss = SpreadsheetApp.openById(id);
    return _ss;
  }
  var active = null;
  try { active = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { active = null; }
  if (active) {
    props.setProperty('SPREADSHEET_ID', active.getId());
    _ss = active;
    return _ss;
  }
  throw new Error('No database spreadsheet is linked. Open the Google Sheet, go to Extensions → Apps Script and run setup().');
}

/** Gets a sheet by name, creating it (with headers) if needed. */
function getSheet_(name) {
  var ss = ss_();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (SCHEMAS[name]) ensureHeaders_(sh, name);
  return sh;
}

function ensureHeaders_(sh, name) {
  if (_headerChecked[name]) return;
  var wanted = values_(SCHEMAS[name]);
  var lastCol = sh.getLastColumn();
  var existing = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  var hasAny = existing.some(function (h) { return h !== ''; });
  if (!hasAny) {
    sh.getRange(1, 1, 1, wanted.length).setValues([wanted]);
    formatSheet_(sh, name, wanted);
  } else {
    var missing = wanted.filter(function (h) { return existing.indexOf(h) === -1; });
    if (missing.length) {
      sh.getRange(1, existing.length + 1, 1, missing.length).setValues([missing]);
      formatSheet_(sh, name, existing.concat(missing));
    }
  }
  _headerChecked[name] = true;
}

function formatSheet_(sh, name, headers) {
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setFontColor('#E8F2EC')
    .setBackground('#0B2E21');
  var textCols = TEXT_COLUMNS[name] || [];
  textCols.forEach(function (h) {
    var idx = headers.indexOf(h);
    if (idx > -1) sh.getRange(2, idx + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat('@');
  });
}

function values_(obj) {
  return Object.keys(obj).map(function (k) { return obj[k]; });
}

function headersOf_(name) {
  var sh = getSheet_(name);
  var lastCol = sh.getLastColumn();
  return { sheet: sh, headers: sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) };
}

/**
 * Reads a whole sheet. Returns { sheet, headers, rows } where every row is an
 * object keyed by the entity's client keys, plus _row (1-based sheet row).
 */
function readTable_(name) {
  var t = headersOf_(name);
  var map = SCHEMAS[name];
  var lastRow = t.sheet.getLastRow();
  var rows = [];
  if (lastRow >= 2) {
    var data = t.sheet.getRange(2, 1, lastRow - 1, t.headers.length).getValues();
    var idx = {};
    Object.keys(map).forEach(function (k) { idx[k] = t.headers.indexOf(map[k]); });
    for (var r = 0; r < data.length; r++) {
      var row = data[r];
      if (row.every(function (c) { return c === '' || c === null; })) continue;
      var o = { _row: r + 2 };
      Object.keys(map).forEach(function (k) { o[k] = idx[k] > -1 ? row[idx[k]] : ''; });
      rows.push(o);
    }
  }
  return { sheet: t.sheet, headers: t.headers, rows: rows, raw: null };
}

/** Converts an object with client keys to a row array in sheet header order. */
function toRowArray_(name, headers, obj, baseRow) {
  var map = SCHEMAS[name];
  var reverse = {};
  Object.keys(map).forEach(function (k) { reverse[map[k]] = k; });
  return headers.map(function (h, i) {
    var key = reverse[h];
    if (key && Object.prototype.hasOwnProperty.call(obj, key)) return cellValue_(obj[key]);
    return baseRow ? cellValue_(baseRow[i]) : '';
  });
}

function appendObjects_(name, objs) {
  if (!objs || !objs.length) return;
  var t = headersOf_(name);
  var data = objs.map(function (o) { return toRowArray_(name, t.headers, o, null); });
  var start = t.sheet.getLastRow() + 1;
  t.sheet.getRange(start, 1, data.length, t.headers.length).setValues(data);
  return start;
}

function updateObject_(name, rowNum, fields) {
  var t = headersOf_(name);
  var range = t.sheet.getRange(rowNum, 1, 1, t.headers.length);
  var current = range.getValues()[0];
  range.setValues([toRowArray_(name, t.headers, fields, current)]);
}

/** Writes one column (by client key) for a contiguous block of rows. */
function writeColumn_(name, key, startRow, values) {
  if (!values.length) return;
  var t = headersOf_(name);
  var col = t.headers.indexOf(SCHEMAS[name][key]);
  if (col < 0) return;
  t.sheet.getRange(startRow, col + 1, values.length, 1)
    .setValues(values.map(function (v) { return [cellValue_(v)]; }));
}

function findBy_(name, key, value) {
  var rows = readTable_(name).rows;
  var want = String(value).trim().toLowerCase();
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][key]).trim().toLowerCase() === want) return rows[i];
  }
  return null;
}

/** Sanitizes a value before writing it to a cell (prevents formula injection, keeps leading zeros). */
function cellValue_(v) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date || typeof v === 'number' || typeof v === 'boolean') return v;
  var s = String(v);
  if (/^[=+\-@]/.test(s) || /^0\d+$/.test(s)) return "'" + s;
  return s;
}

/** Converts values to something google.script.run can return (no Date objects). */
function toClient_(o) {
  if (o === null || o === undefined) return o;
  if (o instanceof Date) return isNaN(o.getTime()) ? '' : o.toISOString();
  if (Array.isArray(o)) return o.map(toClient_);
  if (typeof o === 'object') {
    var out = {};
    Object.keys(o).forEach(function (k) { out[k] = toClient_(o[k]); });
    return out;
  }
  return o;
}

// ---------- small utilities ----------

function num_(v) {
  if (v === null || v === undefined || v === '') return '';
  if (typeof v === 'number') return v;
  var s = String(v).replace(/[$,\s]/g, '');
  var m = s.match(/^(-?\d*\.?\d+)([kKmM]?)$/);
  if (!m) return '';
  var n = parseFloat(m[1]);
  if (/k/i.test(m[2])) n *= 1000;
  if (/m/i.test(m[2])) n *= 1000000;
  return n;
}

/** Date (with time) from a Date or date string; null if empty/invalid. */
function asDate_(v) {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  var d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

function bool_(v) {
  if (typeof v === 'boolean') return v;
  return /^(true|yes|y|1|x|on)$/i.test(String(v).trim());
}

function list_(v) {
  if (Array.isArray(v)) return v.map(function (s) { return String(s).trim(); }).filter(String);
  return String(v || '').split(/[,;|\n]/).map(function (s) { return s.trim(); }).filter(String);
}

function joinList_(v) {
  return list_(v).join(', ');
}

function isEmail_(e) {
  return /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/.test(String(e || '').trim());
}

function str_(v) {
  return v === null || v === undefined ? '' : String(v).trim();
}

function pad_(n, width) {
  var s = String(n);
  while (s.length < width) s = '0' + s;
  return s;
}

function tz_() {
  return Session.getScriptTimeZone() || 'America/New_York';
}

function fmtDate_(d, pattern) {
  if (!d) return '';
  var date = d instanceof Date ? d : new Date(d);
  if (isNaN(date.getTime())) return String(d);
  return Utilities.formatDate(date, tz_(), pattern || 'yyyy-MM-dd');
}

/**
 * Sequential, human-friendly IDs (INV-00001, SDI-2026-0001).
 * Callers must already hold the script lock (see withLock_).
 */
function nextId_(counterKey, prefix, width) {
  var props = PropertiesService.getScriptProperties();
  var n = parseInt(props.getProperty(counterKey) || '0', 10) + 1;
  props.setProperty(counterKey, String(n));
  return prefix + pad_(n, width);
}

function shortId_(prefix) {
  return prefix + Utilities.getUuid().replace(/-/g, '').slice(0, 10).toUpperCase();
}

function currentUser_() {
  var e = '';
  try { e = Session.getActiveUser().getEmail(); } catch (err) { e = ''; }
  if (!e) { try { e = Session.getEffectiveUser().getEmail(); } catch (err2) { e = ''; } }
  return e;
}

var _lockDepth = 0;
var _lock = null;

/** Runs fn while holding the script lock. Re-entrant within one execution. */
function withLock_(fn) {
  if (_lockDepth > 0) {
    _lockDepth++;
    try { return fn(); } finally { _lockDepth--; }
  }
  _lock = LockService.getScriptLock();
  if (!_lock.tryLock(60000)) {
    _lock = null;
    throw new Error('The app is busy saving the latest buyer search. Please try again in a minute.');
  }
  _lockDepth = 1;
  try { return fn(); } finally { _lockDepth = 0; _lock.releaseLock(); }
}

/**
 * Reads only the given columns of a sheet (much faster than readTable_ on big sheets).
 * Returns { sheet, headers, rows } with each row holding just those keys plus _row.
 */
function readCols_(name, keys) {
  var t = headersOf_(name), map = SCHEMAS[name], last = t.sheet.getLastRow(), rows = [];
  if (last < 2) return { sheet: t.sheet, headers: t.headers, rows: rows };
  var n = last - 1, cols = {};
  keys.forEach(function (k) {
    var c = t.headers.indexOf(map[k]);
    cols[k] = c > -1 ? t.sheet.getRange(2, c + 1, n, 1).getValues() : null;
  });
  for (var i = 0; i < n; i++) {
    var o = { _row: i + 2 }, any = false;
    keys.forEach(function (k) { var v = cols[k] ? cols[k][i][0] : ''; o[k] = v; if (v !== '' && v !== null) any = true; });
    if (any) rows.push(o);
  }
  return { sheet: t.sheet, headers: t.headers, rows: rows };
}

/**
 * Writes many rows' fields at once: one read + one write per column touched, instead of two
 * calls per row. updates: [{ row: <sheet row>, fields: { key: value } }].
 */
function writeFields_(name, updates) {
  if (!updates || !updates.length) return;
  var t = headersOf_(name), map = SCHEMAS[name], sh = t.sheet, last = sh.getLastRow();
  if (last < 2) return;
  var n = last - 1, byKey = {};
  updates.forEach(function (u) { Object.keys(u.fields).forEach(function (k) { (byKey[k] = byKey[k] || []).push(u); }); });
  Object.keys(byKey).forEach(function (k) {
    var c = t.headers.indexOf(map[k]);
    if (c < 0) return;
    var range = sh.getRange(2, c + 1, n, 1), vals = range.getValues();
    byKey[k].forEach(function (u) { if (u.row >= 2 && u.row <= last) vals[u.row - 2][0] = cellValue_(u.fields[k]); });
    range.setValues(vals);
  });
}


// ================= Settings.gs =================
/**
 * Settings.gs — key/value settings stored in the "Settings" sheet.
 */

var _settings = null;

function settingsSheet_() {
  var ss = ss_();
  var sh = ss.getSheetByName(SHEET.SETTINGS);
  if (!sh) {
    sh = ss.insertSheet(SHEET.SETTINGS);
    sh.getRange(1, 1, 1, 3).setValues([['Setting', 'Value', 'Description']]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 3).setFontWeight('bold').setFontColor('#E8F2EC').setBackground('#0B2E21');
    sh.getRange(2, 2, 200, 1).setNumberFormat('@');
  }
  return sh;
}

/** Ensures every default setting exists (never overwrites existing values). */
function ensureSettings_() {
  var sh = settingsSheet_();
  var lastRow = sh.getLastRow();
  var existing = lastRow >= 2 ? sh.getRange(2, 1, lastRow - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
  var toAdd = DEFAULT_SETTINGS.filter(function (d) { return existing.indexOf(d[0]) === -1; });
  if (toAdd.length) {
    var me = currentUser_();
    toAdd = toAdd.map(function (d) {
      if ((d[0] === 'TEST_EMAIL' || d[0] === 'REPLY_TO') && !d[1]) return [d[0], me, d[2]];
      return d;
    });
    sh.getRange(sh.getLastRow() + 1, 1, toAdd.length, 3).setValues(toAdd);
  }
  _settings = null;
}

/** Returns all settings as a { KEY: 'value' } map (cached per execution). */
function getSettings_() {
  if (_settings) return _settings;
  var sh = settingsSheet_();
  var out = {};
  DEFAULT_SETTINGS.forEach(function (d) { out[d[0]] = d[1]; });
  var lastRow = sh.getLastRow();
  if (lastRow >= 2) {
    sh.getRange(2, 1, lastRow - 1, 2).getValues().forEach(function (r) {
      if (r[0] !== '') out[String(r[0]).trim()] = r[1] === null ? '' : String(r[1]);
    });
  }
  _settings = out;
  return out;
}

function setSetting_(key, value) {
  var sh = settingsSheet_();
  var lastRow = sh.getLastRow();
  var keys = lastRow >= 2 ? sh.getRange(2, 1, lastRow - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
  var idx = keys.indexOf(key);
  var desc = '';
  DEFAULT_SETTINGS.forEach(function (d) { if (d[0] === key) desc = d[2]; });
  if (idx === -1) sh.getRange(sh.getLastRow() + 1, 1, 1, 3).setValues([[key, cellValue_(value), desc]]);
  else sh.getRange(idx + 2, 2).setValue(cellValue_(value));
  _settings = null;
}

function isTestMode_() {
  // Fail safe: anything other than an explicit FALSE keeps test mode on.
  return !/^(false|no|0|off)$/i.test(String(getSettings_().TEST_MODE).trim());
}

function replyTo_() {
  var s = getSettings_();
  return str_(s.REPLY_TO) || currentUser_();
}

function contactEmail_() {
  var s = getSettings_();
  return str_(s.CONTACT_EMAIL) || replyTo_();
}

function remainingQuota_() {
  try { return MailApp.getRemainingDailyQuota(); } catch (e) { return -1; }
}

// ---------- client API ----------

/** Settings + option lists for the web app. */
function getSettings() {
  requireRole_('Viewer');
  var s = getSettings_();
  return {
    values: s,
    descriptions: DEFAULT_SETTINGS.reduce(function (m, d) { m[d[0]] = d[2]; return m; }, {}),
    testMode: isTestMode_(),
    lists: {
      tiers: list_(s.TIERS),
      categories: list_(s.CATEGORIES),
      propertyTypes: list_(s.PROPERTY_TYPES),
      markets: list_(s.MARKETS),
      dealStatuses: DEAL_STATUSES,
      investorStatuses: INVESTOR_STATUSES,
      responseTypes: RESPONSE_TYPES,
      followUpStatuses: FOLLOW_UP_STATUSES
    },
    quota: remainingQuota_(),
    user: currentUser_(),
    autoTracking: hasTrigger_('scanInboxForResponses'),
    spreadsheetUrl: ss_().getUrl(),
    version: APP_VERSION
  };
}

/** Saves editable settings. TEST_MODE can only be changed via setTestMode(). */
function saveSettings(values) {
  requireRole_('Owner');
  return withLock_(function () {
    var allowed = DEFAULT_SETTINGS.map(function (d) { return d[0]; })
      .filter(function (k) { return ['TEST_MODE', 'DRIVE_FOLDER_ID', 'BUYER_FORM_ID', 'BUYER_FORM_URL'].indexOf(k) === -1; });
    if (values.INTAKE_WATCH_AREAS !== undefined) values.INTAKE_WATCH_AREAS = list_(values.INTAKE_WATCH_AREAS).filter(function (k) { return WATCH_SOURCES.some(function (w) { return w.key === k; }); }).join(', ');
    if (values.INTAKE_DM_COUNTIES !== undefined) values.INTAKE_DM_COUNTIES = list_(values.INTAKE_DM_COUNTIES).filter(function (f) { return /^\d{5}$/.test(f); }).join(', ');
    if (values.TEST_EMAIL && !isEmail_(values.TEST_EMAIL)) throw new Error('Test email address is not valid.');
    if (values.REPLY_TO && !isEmail_(values.REPLY_TO)) throw new Error('Reply-To address is not valid.');
    Object.keys(values || {}).forEach(function (k) {
      if (allowed.indexOf(k) > -1) setSetting_(k, str_(values[k]));
    });
    return getSettings();
  });
}

/**
 * Switches between TEST and LIVE mode. Going live requires typing GO LIVE.
 */
function setTestMode(enabled, confirmation) {
  requireRole_('Owner');
  return withLock_(function () {
    if (!enabled) {
      if (String(confirmation || '').trim().toUpperCase() !== 'GO LIVE') {
        throw new Error('Type GO LIVE to switch to live mode.');
      }
      var s = getSettings_();
      if (!str_(s.COMPANY_ADDRESS)) {
        throw new Error('Add your company mailing address in Settings before going live (required in commercial email footers).');
      }
    }
    setSetting_('TEST_MODE', enabled ? 'TRUE' : 'FALSE');
    return getSettings();
  });
}


// ================= Investors.gs =================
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


// ================= Import.gs =================
/**
 * Import.gs — import an existing investor list from any Google Sheet.
 * Columns are auto-mapped by common header names and can be adjusted in the app.
 */

var IMPORT_SYNONYMS = {
  fullName: ['name', 'full name', 'investor', 'investor name', 'contact', 'contact name', 'buyer', 'buyer name'],
  firstName: ['first name', 'first', 'fname', 'given name'],
  lastName: ['last name', 'last', 'lname', 'surname', 'family name'],
  company: ['company', 'company name', 'business', 'llc', 'entity', 'organization', 'firm'],
  email: ['email', 'e-mail', 'email address', 'e-mail address', 'mail'],
  phone: ['phone', 'phone number', 'cell', 'mobile', 'cell phone', 'telephone', 'tel', 'phone #'],
  tier: ['tier', 'level', 'rank', 'priority', 'grade', 'vip'],
  categories: ['category', 'categories', 'type', 'investor type', 'buyer type', 'strategy', 'tags', 'group'],
  markets: ['market', 'markets', 'preferred markets', 'area', 'areas', 'city', 'cities', 'county', 'counties', 'location', 'locations', 'zip codes', 'target markets'],
  propertyTypes: ['property type', 'property types', 'asset type', 'asset class', 'product type'],
  minPrice: ['min price', 'minimum price', 'min', 'price min', 'budget min', 'min budget'],
  maxPrice: ['max price', 'maximum price', 'max', 'price max', 'budget', 'max budget', 'budget max'],
  criteria: ['criteria', 'buying criteria', 'buy box', 'buybox', 'requirements', 'looking for', 'wants'],
  status: ['status', 'active'],
  notes: ['notes', 'note', 'comments', 'comment', 'remarks']
};

var IMPORT_FIELDS = ['fullName', 'firstName', 'lastName', 'company', 'email', 'phone', 'tier', 'categories',
  'markets', 'propertyTypes', 'minPrice', 'maxPrice', 'criteria', 'status', 'notes'];

function parseSpreadsheetId_(urlOrId) {
  var s = str_(urlOrId);
  if (!s) return '';
  var m = s.match(/\/d\/([a-zA-Z0-9-_]+)/);
  return m ? m[1] : s;
}

function openImportSource_(urlOrId, tabName) {
  var id = parseSpreadsheetId_(urlOrId);
  var src;
  try {
    src = id ? SpreadsheetApp.openById(id) : ss_();
  } catch (e) {
    throw new Error('Could not open that spreadsheet. Check the link and make sure this Google account can view it.');
  }
  var sheets = src.getSheets();
  var sh = tabName ? src.getSheetByName(tabName) : sheets[0];
  if (!sh) throw new Error('Tab "' + tabName + '" not found. Available tabs: ' + sheets.map(function (x) { return x.getName(); }).join(', '));
  if (!id && [SHEET.INVESTORS, SHEET.DEALS, SHEET.LOG, SHEET.JOBS, SHEET.RESPONSES, SHEET.SETTINGS, SHEET.INTAKE].indexOf(sh.getName()) > -1) {
    throw new Error('Choose the tab that holds your existing list, not a system tab.');
  }
  return { spreadsheet: src, sheet: sh, tabs: sheets.map(function (x) { return x.getName(); }) };
}

/** Finds the header row (first row with an email-like header within the first 10 rows). */
function findHeaderRow_(values) {
  for (var i = 0; i < Math.min(values.length, 10); i++) {
    var joined = values[i].map(function (c) { return String(c).toLowerCase(); }).join('|');
    if (/e-?mail/.test(joined)) return i;
  }
  return 0;
}

function autoMap_(headers) {
  var map = {};
  var used = {};
  var norm = headers.map(function (h) { return String(h).toLowerCase().replace(/[_*#:]/g, ' ').replace(/\s+/g, ' ').trim(); });
  // exact matches first, then "contains" matches
  [true, false].forEach(function (exact) {
    IMPORT_FIELDS.forEach(function (f) {
      if (map[f] !== undefined) return;
      for (var i = 0; i < norm.length; i++) {
        if (used[i] || !norm[i]) continue;
        var hit = IMPORT_SYNONYMS[f].some(function (syn) {
          return exact ? norm[i] === syn : (syn.length > 3 && norm[i].indexOf(syn) > -1);
        });
        if (hit) { map[f] = i; used[i] = true; break; }
      }
    });
  });
  if (map.firstName !== undefined && map.fullName !== undefined) delete map.fullName;
  return map;
}

// ---------- client API ----------

/** Reads the source sheet and proposes a column mapping. */
function previewImport(urlOrId, tabName) {
  requireRole_('Rep');
  var src = openImportSource_(urlOrId, tabName);
  var values = src.sheet.getDataRange().getDisplayValues();
  if (!values.length) throw new Error('That tab is empty.');
  var h = findHeaderRow_(values);
  var headers = values[h].map(String);
  var rows = values.slice(h + 1).filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
  return {
    spreadsheetName: src.spreadsheet.getName(),
    tab: src.sheet.getName(),
    tabs: src.tabs,
    headerRow: h + 1,
    headers: headers,
    mapping: autoMap_(headers),
    sample: rows.slice(0, 8),
    totalRows: rows.length,
    fields: IMPORT_FIELDS
  };
}

/**
 * Imports investors.
 * mapping: { field: columnIndex }  options: { defaultTier, defaultCategory, updateExisting, defaultStatus }
 */
function runImport(urlOrId, tabName, mapping, options) {
  requireRole_('Rep');
  options = options || {};
  var src = openImportSource_(urlOrId, tabName);
  var values = src.sheet.getDataRange().getDisplayValues();
  var h = findHeaderRow_(values);
  var rows = values.slice(h + 1);
  var sourceLabel = 'Import: ' + src.spreadsheet.getName() + ' / ' + src.sheet.getName();

  return withLock_(function () {
    var table = readTable_(SHEET.INVESTORS);
    var byEmail = {};
    table.rows.forEach(function (r) { byEmail[String(r.email).toLowerCase()] = r; });
    var result = { added: 0, updated: 0, skipped: 0, invalid: [], duplicatesInFile: 0 };
    var toAppend = [];
    var seen = {};
    var supp = suppressionList_();
    var get = function (row, f) { return mapping[f] === undefined || mapping[f] === null || mapping[f] === '' ? '' : str_(row[Number(mapping[f])]); };

    rows.forEach(function (row, i) {
      if (!row.some(function (c) { return String(c).trim() !== ''; })) return;
      var email = get(row, 'email').toLowerCase().replace(/^mailto:/, '');
      if (email.indexOf(',') > -1 || email.indexOf(';') > -1) email = email.split(/[,;]/)[0].trim();
      if (!isEmail_(email)) {
        result.invalid.push({ row: h + 2 + i, value: get(row, 'email') || '(blank)' });
        return;
      }
      if (seen[email]) { result.duplicatesInFile++; return; }
      if (supp.emails[email]) { result.skipped++; return; }   // on the do-not-contact list (unsubscribed / bounced)
      seen[email] = true;

      var first = get(row, 'firstName'), last = get(row, 'lastName');
      if (!first && !last && get(row, 'fullName')) {
        var parts = get(row, 'fullName').split(/\s+/);
        first = parts.shift();
        last = parts.join(' ');
      }
      var statusRaw = get(row, 'status');
      var status = statusRaw ? (/^(inactive|no|n|false|0|dead|do not.*|unsubscribed|opted out)$/i.test(statusRaw.trim()) ? 'Inactive' : 'Active') : (options.defaultStatus || 'Active');
      var cats = list_(get(row, 'categories'));
      if (options.defaultCategory && cats.indexOf(options.defaultCategory) === -1) cats.push(options.defaultCategory);
      var rec = {
        firstName: first, lastName: last, company: get(row, 'company'), email: email,
        phone: get(row, 'phone'), tier: get(row, 'tier') || options.defaultTier || '',
        categories: cats.join(', '), markets: joinList_(get(row, 'markets')),
        propertyTypes: joinList_(get(row, 'propertyTypes')),
        minPrice: num_(get(row, 'minPrice')), maxPrice: num_(get(row, 'maxPrice')),
        criteria: get(row, 'criteria'), status: status, notes: get(row, 'notes'),
        updated: new Date()
      };
      var existing = byEmail[email];
      if (existing) {
        if (!options.updateExisting) { result.skipped++; return; }
        // only overwrite with non-empty values
        var f = { updated: rec.updated };
        Object.keys(rec).forEach(function (k) { if (rec[k] !== '' && k !== 'status') f[k] = rec[k]; });
        updateObject_(SHEET.INVESTORS, existing._row, f);
        result.updated++;
      } else {
        rec.id = nextId_('INVESTOR_SEQ', 'INV-', 5);
        rec.source = sourceLabel;
        rec.dateAdded = new Date();
        rec.optOut = false;
        rec.dealsReceived = 0;
        toAppend.push(rec);
        result.added++;
      }
    });
    appendObjects_(SHEET.INVESTORS, toAppend);
    result.invalid = result.invalid.slice(0, 50);
    return result;
  });
}


// ================= Deals.gs =================
/**
 * Deals.gs — deal submission, media (photos / video) and status management.
 */

var MAX_PHOTOS = 30;

function dealTitle_(d) {
  var parts = [str_(d.address), str_(d.city)].filter(String);
  var s = parts.join(', ');
  if (str_(d.state)) s += (s ? ', ' : '') + str_(d.state);
  return s || str_(d.id);
}

function photoIds_(d) {
  return list_(d.photoIds);
}

function dealMetrics_(d) {
  var price = Number(d.askingPrice) || 0;
  var arv = Number(d.arv) || 0;
  var repairs = Number(d.repairs) || 0;
  var sqft = Number(d.sqft) || 0;
  var allIn = price + repairs;
  return {
    allIn: price ? allIn : '',
    spread: arv && price ? arv - allIn : '',
    allInPctArv: arv && price ? Math.round((allIn / arv) * 1000) / 10 : '',
    pricePerSqft: price && sqft ? Math.round(price / sqft) : '',
    arvPerSqft: arv && sqft ? Math.round(arv / sqft) : ''
  };
}

function cleanDealRow_(r) {
  var o = toClient_(r);
  o.photoIds = photoIds_(r);
  o.showAssignment = bool_(r.showAssignment);
  o.showAccess = r.showAccess === '' ? true : bool_(r.showAccess);
  o.status = str_(r.status) || 'Available';
  o.timesDistributed = Number(r.timesDistributed) || 0;
  o.totalRecipients = Number(r.totalRecipients) || 0;
  o.responses = Number(r.responses) || 0;
  o.interested = Number(r.interested) || 0;
  o.title = dealTitle_(r);
  o.metrics = dealMetrics_(r);
  o.closingDate = r.closingDate instanceof Date ? fmtDate_(r.closingDate) : str_(r.closingDate);
  o.offerDeadline = r.offerDeadline instanceof Date ? fmtDate_(r.offerDeadline, "yyyy-MM-dd'T'HH:mm") : str_(r.offerDeadline);
  o.stage = stageOf_(r);
  o.stageIndex = PIPELINE_STAGES.indexOf(o.stage);
  var since = parseDateLoose_(r.stageUpdated) || parseDateLoose_(r.updated) || parseDateLoose_(r.created);
  o.daysInStage = since ? Math.floor((Date.now() - since.getTime()) / 86400000) : 0;
  o.stuck = ['Closed', 'Dead Deal'].indexOf(o.stage) === -1 && o.daysInStage >= (parseInt(getSettings_().FU_STUCK_DAYS, 10) || 7);
  o.acresNum = dealAcres_(r);
  o.priceReduced = !!(Number(r.previousPrice) && Number(r.previousPrice) > Number(r.askingPrice));
  o.isLand = isLandDeal_(r);
  return o;
}

/** The deal's pipeline stage (derived for deals created before the pipeline existed). */
function stageOf_(d) {
  var st = str_(d.stage);
  if (PIPELINE_STAGES.indexOf(st) > -1) return st;
  var status = str_(d.status);
  if (status === 'Sold') return 'Closed';
  if (status === 'Dead') return 'Dead Deal';
  if (status === 'Pending') return 'Buyer Selected';
  return Number(d.timesDistributed) > 0 ? 'Distributed' : 'Ready for Disposition';
}

function statusForStage_(stage) {
  var p = PIPELINE.filter(function (x) { return x.stage === stage; })[0];
  return p ? p.status : 'Available';
}

/** Moves a deal forward to `stage` only if it's currently at an earlier (active) stage. Caller holds the lock. */
function advanceStage_(dealId, stage) {
  var d = findBy_(SHEET.DEALS, 'id', dealId);
  if (!d) return;
  var cur = stageOf_(d);
  if (['Closed', 'Dead Deal'].indexOf(cur) > -1) return;
  if (PIPELINE_STAGES.indexOf(stage) <= PIPELINE_STAGES.indexOf(cur)) return;
  updateObject_(SHEET.DEALS, d._row, { stage: stage, stageUpdated: new Date(), status: statusForStage_(stage), updated: new Date() });
}

function getDealRow_(dealId) {
  var d = findBy_(SHEET.DEALS, 'id', dealId);
  if (!d) throw new Error('Deal ' + dealId + ' not found.');
  return d;
}

function normalizeDeal_(deal) {
  var closing = str_(deal.closingDate);
  if (closing && !/^\d{4}-\d{2}-\d{2}$/.test(closing)) throw new Error('Closing date must be a valid date.');
  var video = str_(deal.videoUrl);
  if (video && !/^https?:\/\//i.test(video)) throw new Error('Video link must start with http:// or https://');
  return {
    address: str_(deal.address),
    city: str_(deal.city),
    state: str_(deal.state).toUpperCase(),
    zip: str_(deal.zip),
    market: str_(deal.market),
    propertyType: str_(deal.propertyType),
    askingPrice: num_(deal.askingPrice),
    assignmentPrice: num_(deal.assignmentPrice),
    showAssignment: bool_(deal.showAssignment),
    arv: num_(deal.arv),
    repairs: num_(deal.repairs),
    sqft: num_(deal.sqft),
    beds: num_(deal.beds),
    baths: num_(deal.baths),
    lotSize: str_(deal.lotSize),
    yearBuilt: num_(deal.yearBuilt),
    description: str_(deal.description),
    closingDate: closing,
    access: str_(deal.access),
    showAccess: deal.showAccess === undefined ? true : bool_(deal.showAccess),
    videoUrl: str_(deal.videoUrl),
    internalNotes: str_(deal.internalNotes),
    acres: num_(deal.acres),
    parcelId: str_(deal.parcelId),
    zoning: str_(deal.zoning),
    contractPrice: num_(deal.contractPrice),
    offerDeadline: str_(deal.offerDeadline).replace('T', ' '),
    rep: str_(deal.rep),
    roadFrontage: num_(deal.roadFrontage),
    utilities: str_(deal.utilities),
    floodZone: str_(deal.floodZone),
    wetlands: str_(deal.wetlands),
    soilSeptic: str_(deal.soilSeptic),
    roadAccess: str_(deal.roadAccess),
    potentialLots: num_(deal.potentialLots),
    density: str_(deal.density),
    zoningNotes: str_(deal.zoningNotes)
  };
}

// ---------- Drive media ----------

function rootFolder_() {
  var s = getSettings_();
  if (s.DRIVE_FOLDER_ID) {
    try { return DriveApp.getFolderById(s.DRIVE_FOLDER_ID); } catch (e) { /* recreate below */ }
  }
  var folder = DriveApp.createFolder(APP_NAME + ' — Deal Media');
  setSetting_('DRIVE_FOLDER_ID', folder.getId());
  return folder;
}

function dealFolder_(deal) {
  if (deal.folderId) {
    try { return DriveApp.getFolderById(deal.folderId); } catch (e) { /* recreate */ }
  }
  var folder = rootFolder_().createFolder(deal.id + ' — ' + dealTitle_(deal));
  if (bool_(getSettings_().SHARE_MEDIA_LINKS)) shareByLink_(folder);
  updateObject_(SHEET.DEALS, deal._row, { folderId: folder.getId() });
  deal.folderId = folder.getId();
  return folder;
}

function shareByLink_(item) {
  try {
    item.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return true;
  } catch (e) {
    // Some Google Workspace domains block link sharing; the email still embeds photos.
    return false;
  }
}

function blobFromBase64_(base64, mimeType, fileName) {
  var data = String(base64 || '');
  var comma = data.indexOf(',');
  if (data.indexOf('data:') === 0 && comma > -1) data = data.slice(comma + 1);
  return Utilities.newBlob(Utilities.base64Decode(data), mimeType || 'application/octet-stream', fileName || 'file');
}

// ---------- client API ----------

function listDeals() {
  requireRole_('Viewer');
  return readTable_(SHEET.DEALS).rows.map(cleanDealRow_).reverse();
}

function getDeal(dealId) {
  requireRole_('Viewer');
  return cleanDealRow_(getDealRow_(dealId));
}

/** Creates or updates a deal. Returns the saved deal. */
function saveDeal(deal) {
  requireRole_('Rep');
  return withLock_(function () {
    deal = deal || {};
    var data = normalizeDeal_(deal);
    if (!data.address) throw new Error('Property address is required.');
    if (!data.askingPrice) throw new Error('Asking / purchase price is required.');
    data.updated = new Date();
    if (deal.id) {
      var existing = getDealRow_(deal.id);
      // price reduction → remember the old price so buyers can be alerted
      if (Number(existing.askingPrice) && Number(data.askingPrice) && Number(data.askingPrice) < Number(existing.askingPrice)) {
        data.previousPrice = Number(existing.askingPrice);
        data.priceReducedOn = new Date();
      }
      updateObject_(SHEET.DEALS, existing._row, data);
      data.id = deal.id;
    } else {
      data.id = nextId_('DEAL_SEQ_' + new Date().getFullYear(), 'SDI-' + new Date().getFullYear() + '-', 4);
      data.status = 'Available';
      data.stage = 'Ready for Disposition';
      data.stageUpdated = new Date();
      data.created = new Date();
      data.timesDistributed = 0;
      data.totalRecipients = 0;
      data.responses = 0;
      data.interested = 0;
      data.photoIds = '';
      appendObjects_(SHEET.DEALS, [data]);
    }
    return getDeal(data.id);
  });
}

/** Marks a deal Available / Pending / Sold. extra: { buyer, soldPrice } */
function setDealStatus(dealId, status, extra) {
  requireRole_('Rep');
  if (DEAL_STATUSES.indexOf(status) === -1) throw new Error('Unknown status ' + status);
  return withLock_(function () {
    var d = getDealRow_(dealId);
    var f = { status: status, updated: new Date() };
    extra = extra || {};
    if (status === 'Sold') {
      f.soldDate = new Date();
      if (extra.buyer !== undefined) f.buyer = str_(extra.buyer);
      if (extra.soldPrice !== undefined) f.soldPrice = num_(extra.soldPrice);
    } else if (status === 'Pending') {
      if (extra.buyer !== undefined) f.buyer = str_(extra.buyer);
    } else {
      f.soldDate = '';
    }
    var cur = stageOf_(d);
    var target = { Sold: 'Closed', Dead: 'Dead Deal', Pending: PIPELINE_STAGES.indexOf(cur) >= 5 && PIPELINE_STAGES.indexOf(cur) <= 8 ? cur : 'Buyer Selected' }[status];
    if (status === 'Available') target = PIPELINE_STAGES.indexOf(cur) <= 4 ? cur : (Number(d.timesDistributed) > 0 ? 'Negotiating' : 'Ready for Disposition');
    if (target !== cur) { f.stage = target; f.stageUpdated = new Date(); }
    updateObject_(SHEET.DEALS, d._row, f);
    return getDeal(dealId);
  });
}

/**
 * Sets the pipeline stage. extra: { buyerInvestorId, buyer, soldPrice, emdAmount, closingDate }
 * Closed records a completed transaction for the buyer; Dead Deal stops distribution.
 */
function setDealStage(dealId, stage, extra) {
  requireRole_('Rep');
  if (PIPELINE_STAGES.indexOf(stage) === -1) throw new Error('Unknown stage ' + stage);
  extra = extra || {};
  return withLock_(function () {
    var d = getDealRow_(dealId);
    var f = { stage: stage, stageUpdated: new Date(), status: statusForStage_(stage), updated: new Date() };
    if (extra.buyerInvestorId !== undefined) {
      f.buyerInvestorId = str_(extra.buyerInvestorId);
      var inv = f.buyerInvestorId ? findBy_(SHEET.INVESTORS, 'id', f.buyerInvestorId) : null;
      if (inv) f.buyer = investorName_(inv) + (inv.company && investorName_(inv) !== inv.company ? ' (' + inv.company + ')' : '');
    }
    if (extra.buyer !== undefined && !f.buyer) f.buyer = str_(extra.buyer);
    if (extra.emdAmount !== undefined) f.emdAmount = num_(extra.emdAmount);
    if (extra.closingDate) f.closingDate = str_(extra.closingDate);
    if (stage === 'Assignment Signed' && !d.assignmentSigned) f.assignmentSigned = new Date();
    if (PIPELINE_STAGES.indexOf(stage) >= 5 && PIPELINE_STAGES.indexOf(stage) <= 9 && !d.buyerSelectedOn) f.buyerSelectedOn = new Date();
    if (stage === 'EMD Received' && !d.emdReceived) f.emdReceived = new Date();
    if (stage === 'Closed') {
      f.soldDate = new Date();
      if (extra.soldPrice !== undefined) f.soldPrice = num_(extra.soldPrice);
      var buyerId = f.buyerInvestorId || str_(d.buyerInvestorId);
      if (buyerId && stageOf_(d) !== 'Closed') {
        recordBuyerOutcome_(buyerId, 'closed', dealId);
        readTable_(SHEET.OFFERS).rows.forEach(function (o) {
          if (o.dealId === dealId && o.investorId === buyerId && ['Accepted', 'Under Contract'].indexOf(o.status) > -1) {
            updateObject_(SHEET.OFFERS, o._row, { status: 'Closed', updated: new Date() });
            if (!f.soldPrice && !d.soldPrice) f.soldPrice = num_(o.amount);
          }
        });
      }
    }
    updateObject_(SHEET.DEALS, d._row, f);
    return getDeal(dealId);
  });
}

/** Board data: every deal with stage, days in stage, offers and the selected buyer. */
function getPipeline() {
  requireRole_('Viewer');
  var offers = {};
  readTable_(SHEET.OFFERS).rows.forEach(function (o) {
    var x = offers[o.dealId] || (offers[o.dealId] = { count: 0, best: 0, active: 0 });
    x.count++;
    if (['Rejected', 'Withdrawn', 'Fell Through'].indexOf(o.status) === -1) { x.active++; x.best = Math.max(x.best, Number(o.amount) || 0); }
  });
  return {
    stages: PIPELINE,
    deals: listDeals().map(function (d) { d.offers = offers[d.id] || { count: 0, best: 0, active: 0 }; return d; })
  };
}

/** Uploads one photo (base64, already resized in the browser). */
function uploadDealPhoto(dealId, fileName, mimeType, base64) {
  requireRole_('Rep');
  if (!/^image\//.test(mimeType || '')) throw new Error('Only image files can be uploaded as photos.');
  var deal = getDealRow_(dealId);
  var ids = photoIds_(deal);
  if (ids.length >= MAX_PHOTOS) throw new Error('A deal can have at most ' + MAX_PHOTOS + ' photos.');
  var folder = dealFolder_(deal);
  var file = folder.createFile(blobFromBase64_(base64, mimeType, fileName));
  if (bool_(getSettings_().SHARE_MEDIA_LINKS)) shareByLink_(file);
  return withLock_(function () {
    var fresh = getDealRow_(dealId);
    var list = photoIds_(fresh);
    list.push(file.getId());
    updateObject_(SHEET.DEALS, fresh._row, { photoIds: list.join(','), updated: new Date() });
    return { id: file.getId(), photoIds: list };
  });
}

function removeDealPhoto(dealId, fileId) {
  requireRole_('Rep');
  return withLock_(function () {
    var d = getDealRow_(dealId);
    var list = photoIds_(d).filter(function (id) { return id !== fileId; });
    updateObject_(SHEET.DEALS, d._row, { photoIds: list.join(','), updated: new Date() });
    try { DriveApp.getFileById(fileId).setTrashed(true); } catch (e) { /* already gone */ }
    return list;
  });
}

/** Moves a photo to the front so it becomes the cover image. */
function setCoverPhoto(dealId, fileId) {
  requireRole_('Rep');
  return withLock_(function () {
    var d = getDealRow_(dealId);
    var list = photoIds_(d).filter(function (id) { return id !== fileId; });
    list.unshift(fileId);
    updateObject_(SHEET.DEALS, d._row, { photoIds: list.join(','), updated: new Date() });
    return list;
  });
}

/** Small previews of a deal's photos for the web app. */
function getDealPhotoPreviews(dealId) {
  requireRole_('Viewer');
  var d = getDealRow_(dealId);
  return photoIds_(d).map(function (id) {
    try {
      var f = DriveApp.getFileById(id);
      var blob = null;
      try { blob = f.getThumbnail(); } catch (e) { blob = null; }
      if (!blob && f.getSize() < 2.5 * 1024 * 1024) blob = f.getBlob();
      return {
        id: id,
        name: f.getName(),
        url: f.getUrl(),
        dataUrl: blob ? 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes()) : ''
      };
    } catch (err) {
      return { id: id, name: '(missing file)', url: '', dataUrl: '' };
    }
  });
}

/** Uploads a walkthrough video file to Drive and links it to the deal. */
function uploadDealVideo(dealId, fileName, mimeType, base64) {
  requireRole_('Rep');
  if (!/^video\//.test(mimeType || '')) throw new Error('Please choose a video file.');
  var deal = getDealRow_(dealId);
  var folder = dealFolder_(deal);
  var file = folder.createFile(blobFromBase64_(base64, mimeType, fileName));
  shareByLink_(file);
  return withLock_(function () {
    var fresh = getDealRow_(dealId);
    updateObject_(SHEET.DEALS, fresh._row, { videoFileId: file.getId(), videoUrl: file.getUrl(), updated: new Date() });
    return getDeal(dealId);
  });
}

/** Full tracking picture for a deal: recipients, jobs, responses. */
function getDealTracking(dealId) {
  requireRole_('Viewer');
  var deal = getDeal(dealId);
  var log = readTable_(SHEET.LOG).rows.filter(function (l) { return l.dealId === dealId; });
  var jobs = readTable_(SHEET.JOBS).rows.filter(function (j) { return j.dealId === dealId; });
  var responses = readTable_(SHEET.RESPONSES).rows.filter(function (r) { return r.dealId === dealId; });
  return toClient_({
    deal: deal,
    recipients: log.reverse(),
    jobs: jobs.reverse(),
    responses: responses.reverse()
  });
}


// ================= Email.gs =================
/**
 * Email.gs — builds the branded investment-opportunity email.
 * Table-based, inline-styled HTML for compatibility with Gmail, Outlook and Apple Mail.
 * Photos are embedded inline (cid:) so they display without any public hosting.
 */

var BRAND = {
  black: '#0A0A0A',
  ink: '#111412',
  green: '#0B2E21',
  greenMid: '#14472F',
  accent: '#2E9A63',
  accentSoft: '#7BC8A0',
  paper: '#F4F6F4',
  line: '#DDE5E0',
  text: '#1B1F1D',
  muted: '#5F6B65',
  serif: "Georgia,'Times New Roman',serif",
  sans: "'Helvetica Neue',Helvetica,Arial,sans-serif"
};

function esc_(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function money_(n) {
  if (n === '' || n === null || n === undefined || isNaN(Number(n))) return '';
  var v = Math.round(Number(n));
  var s = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (v < 0 ? '-$' : '$') + s;
}

function numFmt_(n) {
  if (n === '' || n === null || n === undefined || isNaN(Number(n))) return '';
  return String(Number(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function paragraphs_(text) {
  return esc_(text).split(/\n{2,}/).map(function (p) {
    return '<p style="margin:0 0 14px 0;">' + p.replace(/\n/g, '<br>') + '</p>';
  }).join('');
}

function fillTokens_(template, deal) {
  var map = {
    ADDRESS: str_(deal.address), CITY: str_(deal.city), STATE: str_(deal.state), ZIP: str_(deal.zip),
    PRICE: money_(deal.askingPrice), ARV: money_(deal.arv), PROPERTY_TYPE: str_(deal.propertyType),
    DEAL_ID: str_(deal.id), MARKET: str_(deal.market)
  };
  return String(template).replace(/\{\{\s*([A-Z_]+)\s*\}\}/g, function (m, k) {
    return map[k] !== undefined ? map[k] : m;
  }).replace(/\s+\|\s+\|/g, ' |').replace(/\s{2,}/g, ' ').trim();
}

function dealSubject_(deal, settings) {
  var subj = fillTokens_(settings.SUBJECT_TEMPLATE || 'New Deal: {{ADDRESS}} [{{DEAL_ID}}]', deal);
  if (subj.indexOf(deal.id) === -1) subj += ' [' + deal.id + ']'; // always keep the ID so replies can be tracked
  return subj;
}

function videoLink_(deal) {
  return str_(deal.videoUrl);
}

function mailto_(to, subject, body) {
  return 'mailto:' + encodeURIComponent(to).replace(/%40/g, '@') +
    '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

/**
 * Builds the email. Placeholders replaced per recipient by personalize_():
 *   {{FIRST_NAME}}  {{INVESTOR_REF}}  {{TEST_BANNER}}
 * opts.imageSrc(i) returns the src for photo i (cid:photoN for sending, data: URLs for preview).
 * opts.photoCount = number of photos available.
 */
function buildDealEmail_(deal, settings, opts) {
  opts = opts || {};
  var B = BRAND;
  var m = dealMetrics_(deal);
  var company = str_(settings.COMPANY_NAME) || APP_NAME;
  var reply = replyTo_();
  var contactEmail = contactEmail_();
  var subject = dealSubject_(deal, settings);
  var reduced = Number(deal.previousPrice) > Number(deal.askingPrice);
  if (opts.kind === 'price_drop') subject = 'PRICE REDUCED ' + money_(deal.previousPrice) + ' → ' + money_(deal.askingPrice) + ' | ' + subject;
  var deadline = asDate_(deal.offerDeadline);
  if (deadline && deadline.getTime() < Date.now()) deadline = null;
  var title = dealTitle_(deal);
  var cityLine = [str_(deal.city), [str_(deal.state), str_(deal.zip)].filter(String).join(' ')].filter(String).join(', ');
  var photoCount = opts.photoCount || 0;
  var src = opts.imageSrc || function (i) { return 'cid:photo' + i; };
  var ref = 'Deal: ' + deal.id + ' | Investor ref: {{INVESTOR_REF}}';

  var interestedLink = mailto_(reply, 'INTERESTED - ' + deal.id + ' - ' + str_(deal.address),
    "Hi, I'm interested in " + title + '. Please send me next steps.\n\nBest number to reach me: \n\n' + ref);
  var offerLink = mailto_(reply, 'OFFER - ' + deal.id + ' - ' + str_(deal.address),
    'My offer for ' + title + ' is: $\n\nProof of funds attached: Yes / No\nClosing timeline: \n\n' + ref);
  var passLink = mailto_(reply, 'PASS - ' + deal.id + ' - ' + str_(deal.address),
    'Not for me this time. Main reason (keep one): Price / Location / Condition / Numbers / Timing / Other\n\nAnything that would change your mind?\n\n' + ref);
  var unsubLink = mailto_(reply, 'UNSUBSCRIBE', 'Please remove me from the ' + company + ' investor list.\n\nInvestor ref: {{INVESTOR_REF}}');

  var galleryUrl = '';
  if (deal.folderId && bool_(settings.SHARE_MEDIA_LINKS)) galleryUrl = 'https://drive.google.com/drive/folders/' + deal.folderId;
  var video = videoLink_(deal);

  var h = [];
  h.push('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="color-scheme" content="light only"><title>', esc_(subject), '</title></head>',
    '<body style="margin:0;padding:0;background:#E9EDEA;">',
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;">',
    esc_(str_(deal.propertyType) + ' · ' + money_(deal.askingPrice) + (deal.arv ? ' · ARV ' + money_(deal.arv) : '') + ' · ' + cityLine),
    '</div>',
    '{{TEST_BANNER}}',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E9EDEA;"><tr><td align="center" style="padding:24px 12px;">',
    '<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:#FFFFFF;border-collapse:collapse;">');

  // Header
  h.push('<tr><td style="background:', B.black, ';padding:26px 32px 22px 32px;border-bottom:3px solid ', B.accent, ';">');
  if (str_(settings.LOGO_URL)) {
    h.push('<img src="', esc_(settings.LOGO_URL), '" alt="', esc_(company), '" height="44" style="display:block;height:44px;border:0;">');
  } else {
    h.push('<div style="font-family:', B.serif, ';font-size:26px;letter-spacing:1px;color:#FFFFFF;line-height:1;">SameDay<span style="color:', B.accentSoft, ';">Investments</span></div>');
  }
  h.push('<div style="font-family:', B.sans, ';font-size:11px;letter-spacing:3px;text-transform:uppercase;color:', B.accentSoft, ';padding-top:10px;">Exclusive Off-Market Opportunity</div>',
    '</td></tr>');

  // Hero image
  if (photoCount > 0) {
    h.push('<tr><td style="padding:0;background:', B.black, ';"><img src="', src(0), '" width="640" alt="', esc_(title),
      '" style="display:block;width:100%;max-width:640px;height:auto;border:0;"></td></tr>');
  }

  // Price-reduction / deadline banners
  if (reduced && (opts.kind === 'price_drop' || (deal.priceReducedOn && Date.now() - asDate_(deal.priceReducedOn).getTime() < 14 * 86400000))) {
    h.push('<tr><td style="background:#F6C343;padding:12px 32px;font-family:', B.sans, ';font-size:14px;color:#1B1F1D;"><b>PRICE REDUCED</b> from <s>', esc_(money_(deal.previousPrice)), '</s> to <b>', esc_(money_(deal.askingPrice)), '</b></td></tr>');
  }
  if (deadline) {
    h.push('<tr><td style="background:', B.ink, ';padding:10px 32px;font-family:', B.sans, ';font-size:13px;color:', B.accentSoft, ';letter-spacing:.5px;">⏱ Offers due by <b style="color:#fff;">', esc_(fmtDate_(deadline, "EEEE, MMM d 'at' h:mm a")), '</b></td></tr>');
  }

  // Title block
  h.push('<tr><td style="background:', B.green, ';padding:26px 32px;">',
    '<div style="font-family:', B.sans, ';font-size:11px;letter-spacing:2px;text-transform:uppercase;color:', B.accentSoft, ';">',
    esc_(deal.id), (deal.propertyType ? ' &nbsp;·&nbsp; ' + esc_(deal.propertyType) : ''), (deal.market ? ' &nbsp;·&nbsp; ' + esc_(deal.market) : ''), '</div>',
    '<div style="font-family:', B.serif, ';font-size:28px;line-height:1.25;color:#FFFFFF;padding-top:8px;">', esc_(deal.address), '</div>',
    '<div style="font-family:', B.sans, ';font-size:15px;color:#CFE3D7;padding-top:4px;">', esc_(cityLine), '</div>',
    '</td></tr>');

  // Key numbers
  var keyNums = [['Price', money_(deal.askingPrice)], ['ARV', money_(deal.arv)], ['Est. Repairs', money_(deal.repairs)], ['Potential Spread', money_(m.spread)]]
    .filter(function (k) { return k[1]; });
  if (keyNums.length) {
    var w = Math.floor(100 / keyNums.length);
    h.push('<tr><td style="padding:0;background:', B.ink, ';"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>');
    keyNums.forEach(function (k, i) {
      h.push('<td width="', w, '%" align="center" style="padding:20px 6px;', i ? 'border-left:1px solid #26302B;' : '', '">',
        '<div style="font-family:', B.sans, ';font-size:10px;letter-spacing:2px;text-transform:uppercase;color:', B.accentSoft, ';">', esc_(k[0]), '</div>',
        '<div style="font-family:', B.serif, ';font-size:22px;color:#FFFFFF;padding-top:6px;">', esc_(k[1]), '</div></td>');
    });
    h.push('</tr></table></td></tr>');
  }

  // Greeting + description
  h.push('<tr><td style="padding:28px 32px 6px 32px;font-family:', B.sans, ';font-size:15px;line-height:1.65;color:', B.text, ';">',
    '<p style="margin:0 0 14px 0;">Hi {{FIRST_NAME}},</p>',
    '<p style="margin:0 0 14px 0;">We just locked up a new property and you are among the first in our investor network to see it. Details are below — these move quickly.</p>');
  if (str_(deal.description)) h.push(paragraphs_(deal.description));
  h.push('</td></tr>');

  // Property details
  var details = [];
  if (deal.beds !== '' || deal.baths !== '') details.push(['Bedrooms / Baths', (deal.beds !== '' ? deal.beds : '–') + ' bd / ' + (deal.baths !== '' ? deal.baths : '–') + ' ba']);
  if (deal.sqft) details.push(['Living Area', numFmt_(deal.sqft) + ' sq ft']);
  if (str_(deal.lotSize)) details.push(['Lot Size', str_(deal.lotSize)]);
  if (deal.yearBuilt) details.push(['Year Built', String(deal.yearBuilt)]);
  if (deal.propertyType) details.push(['Property Type', str_(deal.propertyType)]);
  details.push(['Asking Price', money_(deal.askingPrice)]);
  if (bool_(deal.showAssignment) && deal.assignmentPrice !== '') details.push(['Assignment Price', money_(deal.assignmentPrice)]);
  if (deal.arv) details.push(['After Repair Value', money_(deal.arv)]);
  if (deal.repairs !== '') details.push(['Estimated Repairs', money_(deal.repairs)]);
  if (m.allIn) details.push(['All-In (Price + Repairs)', money_(m.allIn) + (m.allInPctArv ? ' &nbsp;(' + m.allInPctArv + '% of ARV)' : '')]);
  if (m.pricePerSqft) details.push(['Price / Sq Ft', '$' + m.pricePerSqft]);
  if (isLandDeal_(deal)) {
    if (dealAcres_(deal)) details.push(['Acreage', (Math.round(dealAcres_(deal) * 100) / 100) + ' acres']);
    [['Parcel ID', deal.parcelId], ['Zoning', deal.zoning], ['Zoning Restrictions', deal.zoningNotes], ['Potential Lots', deal.potentialLots], ['Density', deal.density],
      ['Road Frontage', deal.roadFrontage ? numFmt_(deal.roadFrontage) + ' ft' : ''], ['Road Access', deal.roadAccess], ['Utilities', deal.utilities],
      ['Flood Zone', deal.floodZone], ['Wetlands', deal.wetlands], ['Soil / Septic', deal.soilSeptic]]
      .forEach(function (x) { if (str_(x[1])) details.push([x[0], str_(x[1])]); });
  }
  var closing = deal.closingDate instanceof Date ? fmtDate_(deal.closingDate, 'MMMM d, yyyy') : prettyDate_(deal.closingDate);
  if (closing) details.push(['Closing Date', closing]);

  h.push('<tr><td style="padding:10px 32px 8px 32px;">',
    '<div style="font-family:', B.sans, ';font-size:11px;letter-spacing:2px;text-transform:uppercase;color:', B.accent, ';padding-bottom:10px;border-bottom:1px solid ', B.line, ';">Property &amp; Deal Numbers</div>',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:', B.sans, ';font-size:14px;color:', B.text, ';">');
  details.forEach(function (d, i) {
    // values that contain our own &nbsp; markup are pre-escaped
    var val = d[1].indexOf('&nbsp;') > -1 ? d[1].replace(/[<>"]/g, '') : esc_(d[1]);
    h.push('<tr style="background:', i % 2 ? '#FFFFFF' : B.paper, ';"><td style="padding:10px 12px;color:', B.muted, ';width:48%;">', esc_(d[0]),
      '</td><td style="padding:10px 12px;font-weight:bold;text-align:right;">', val, '</td></tr>');
  });
  h.push('</table></td></tr>');

  // Gallery
  if (photoCount > 1) {
    h.push('<tr><td style="padding:22px 32px 4px 32px;"><div style="font-family:', B.sans, ';font-size:11px;letter-spacing:2px;text-transform:uppercase;color:', B.accent, ';padding-bottom:10px;border-bottom:1px solid ', B.line, ';">Photos</div></td></tr>',
      '<tr><td style="padding:10px 26px 0 26px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">');
    for (var i = 1; i < photoCount; i += 2) {
      h.push('<tr>');
      for (var j = i; j < i + 2; j++) {
        h.push('<td width="50%" style="padding:6px;" valign="top">');
        if (j < photoCount) h.push('<img src="', src(j), '" width="282" alt="Photo ', j + 1, '" style="display:block;width:100%;height:auto;border:0;">');
        h.push('</td>');
      }
      h.push('</tr>');
    }
    h.push('</table></td></tr>');
  }

  // Media links
  if (video || galleryUrl) {
    h.push('<tr><td style="padding:16px 32px 0 32px;font-family:', B.sans, ';font-size:14px;">');
    if (video) h.push(button_(video, '▶&nbsp; Watch Video Walkthrough', B.black, '#FFFFFF', B.black), '&nbsp; ');
    if (galleryUrl) h.push(button_(galleryUrl, 'View Full Photo Gallery', '#FFFFFF', B.green, B.green));
    h.push('</td></tr>');
  }

  // Access instructions
  var showAccess = deal.showAccess === '' || deal.showAccess === undefined ? true : bool_(deal.showAccess);
  if (str_(deal.access) && showAccess) {
    h.push('<tr><td style="padding:24px 32px 0 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>',
      '<td style="border-left:3px solid ', B.accent, ';background:', B.paper, ';padding:14px 16px;font-family:', B.sans, ';font-size:14px;line-height:1.6;color:', B.text, ';">',
      '<div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:', B.accent, ';padding-bottom:6px;">Access &amp; Showings</div>',
      esc_(deal.access).replace(/\n/g, '<br>'), '</td></tr></table></td></tr>');
  }

  // CTA
  h.push('<tr><td align="center" style="padding:30px 32px 10px 32px;">',
    '<div style="font-family:', B.serif, ';font-size:20px;color:', B.text, ';padding-bottom:14px;">Want this one?</div>',
    button_(interestedLink, "I'M INTERESTED", B.accent, '#FFFFFF', B.accent, true), '&nbsp; ',
    button_(offerLink, 'MAKE AN OFFER', '#FFFFFF', B.green, B.green, true),
    '<div style="font-family:', B.sans, ';font-size:12px;color:', B.muted, ';padding-top:12px;">Or simply reply to this email. First come, first served — proof of funds required. ',
    '<a href="', passLink, '" style="color:', B.muted, ';">Not for me</a></div>',
    '</td></tr>');

  // Contact card
  var contactBits = [];
  if (str_(settings.CONTACT_NAME)) contactBits.push('<div style="font-family:' + B.serif + ';font-size:18px;color:#FFFFFF;">' + esc_(settings.CONTACT_NAME) + '</div>');
  contactBits.push('<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:' + B.accentSoft + ';padding:4px 0 10px 0;">' + esc_(company) + ' · Dispositions</div>');
  if (str_(settings.CONTACT_PHONE)) contactBits.push('<div style="padding:2px 0;"><a href="tel:' + esc_(String(settings.CONTACT_PHONE).replace(/[^\d+]/g, '')) + '" style="color:#FFFFFF;text-decoration:none;">' + esc_(settings.CONTACT_PHONE) + '</a></div>');
  if (contactEmail) contactBits.push('<div style="padding:2px 0;"><a href="mailto:' + esc_(contactEmail) + '" style="color:#FFFFFF;text-decoration:none;">' + esc_(contactEmail) + '</a></div>');
  if (str_(settings.WEBSITE)) contactBits.push('<div style="padding:2px 0;"><a href="' + esc_(websiteUrl_(settings.WEBSITE)) + '" style="color:' + B.accentSoft + ';text-decoration:none;">' + esc_(String(settings.WEBSITE).replace(/^https?:\/\//, '')) + '</a></div>');
  h.push('<tr><td style="padding:26px 32px 32px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>',
    '<td style="background:', B.green, ';padding:20px 22px;font-family:', B.sans, ';font-size:14px;line-height:1.5;color:#FFFFFF;">',
    contactBits.join(''), '</td></tr></table></td></tr>');

  // Footer
  h.push('<tr><td style="background:', B.black, ';padding:22px 32px;font-family:', B.sans, ';font-size:11px;line-height:1.6;color:#8E9A94;">');
  if (str_(settings.DISCLAIMER)) h.push('<p style="margin:0 0 10px 0;">', esc_(settings.DISCLAIMER), '</p>');
  h.push('<p style="margin:0 0 10px 0;">You are receiving this because you are a member of the ', esc_(company),
    ' investor network. Each email is sent individually — your address is never shared with other investors.</p>');
  if (str_(settings.COMPANY_ADDRESS)) h.push('<p style="margin:0 0 10px 0;">', esc_(company), ' · ', esc_(settings.COMPANY_ADDRESS), '</p>');
  h.push('<p style="margin:0;"><a href="', unsubLink, '" style="color:', B.accentSoft, ';">Unsubscribe</a> &nbsp;·&nbsp; Ref ', esc_(deal.id), '</p>',
    '</td></tr>');

  h.push('</table></td></tr></table></body></html>');

  // Plain-text alternative
  var t = [];
  t.push(company.toUpperCase() + ' — EXCLUSIVE OFF-MARKET OPPORTUNITY', '', 'Hi {{FIRST_NAME}},', '',
    title + (deal.zip ? ' ' + deal.zip : ''), deal.id + (deal.propertyType ? ' · ' + deal.propertyType : ''), '');
  details.forEach(function (d) { t.push(d[0] + ': ' + String(d[1]).replace(/&nbsp;/g, ' ')); });
  if (m.spread) t.push('Potential Spread: ' + money_(m.spread));
  if (str_(deal.description)) t.push('', deal.description);
  if (str_(deal.access) && showAccess) t.push('', 'ACCESS & SHOWINGS', deal.access);
  if (video) t.push('', 'Video walkthrough: ' + video);
  if (galleryUrl) t.push('Photo gallery: ' + galleryUrl);
  t.push('', 'Interested? Reply to this email with "INTERESTED" or your offer. Reference ' + deal.id + '.', '');
  if (str_(settings.CONTACT_NAME)) t.push(settings.CONTACT_NAME);
  if (str_(settings.CONTACT_PHONE)) t.push(settings.CONTACT_PHONE);
  if (contactEmail) t.push(contactEmail);
  t.push('', str_(settings.DISCLAIMER), str_(settings.COMPANY_ADDRESS), 'To unsubscribe, reply with UNSUBSCRIBE.');

  return { subject: subject, html: h.join(''), text: t.join('\n') };
}

function websiteUrl_(w) {
  w = str_(w);
  return /^https?:\/\//i.test(w) ? w : 'https://' + w;
}

function prettyDate_(ymd) {
  var m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return str_(ymd);
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return months[Number(m[2]) - 1] + ' ' + Number(m[3]) + ', ' + m[1];
}

function button_(href, label, bg, color, border, bold) {
  return '<a href="' + esc_(href) + '" style="display:inline-block;margin:4px 0;padding:13px 22px;background:' + bg +
    ';color:' + color + ';border:2px solid ' + border + ';font-family:' + BRAND.sans + ';font-size:13px;letter-spacing:1.5px;' +
    (bold ? 'font-weight:bold;' : '') + 'text-decoration:none;">' + label + '</a>';
}

/** Fills per-recipient placeholders. */
function personalize_(content, investor, testBannerHtml, isHtml) {
  var first = str_(investor && investor.firstName) || 'there';
  return content
    .replace(/\{\{FIRST_NAME\}\}/g, isHtml ? esc_(first) : first)
    .replace(/\{\{INVESTOR_REF\}\}/g, encodeURIComponent(str_(investor && investor.id) || 'N/A'))
    .replace(/\{\{TEST_BANNER\}\}/g, testBannerHtml || '');
}

function testBanner_(investor, isHtml) {
  var who = investor ? investorName_(investor) + ' <' + str_(investor.email) + '>' : 'a sample investor';
  if (!isHtml) return '*** TEST MODE — in live mode this email would go to: ' + who + ' ***\n\n';
  return '<div style="background:#F6C343;color:#1B1F1D;font-family:Arial,sans-serif;font-size:13px;padding:12px;text-align:center;">' +
    '<b>TEST MODE</b> — in live mode this email would be delivered to: ' + esc_(who) + '</div>';
}

/** Loads up to n photo blobs for inline embedding. */
function loadInlineImages_(deal, n) {
  var blobs = {};
  var count = 0;
  photoIds_(deal).slice(0, n).forEach(function (id) {
    try {
      var f = DriveApp.getFileById(id);
      var blob = f.getBlob();
      if (f.getSize() > 3 * 1024 * 1024) {
        var thumb = f.getThumbnail();
        if (thumb) blob = thumb;
      }
      blob.setName('photo' + count + '.' + (/png/.test(blob.getContentType()) ? 'png' : 'jpg'));
      blobs['photo' + count] = blob;
      count++;
    } catch (e) {
      // missing/unreadable file — skip it
    }
  });
  return { count: count, blobs: blobs };
}

// ---------- client API ----------

/** HTML preview of the email exactly as an investor will see it. */
function getEmailPreview(dealId) {
  requireRole_('Viewer');
  var deal = getDealRow_(dealId);
  var settings = getSettings_();
  var imgs = loadInlineImages_(deal, Number(settings.EMAIL_PHOTO_COUNT) || 4);
  var dataUrls = [];
  for (var i = 0; i < imgs.count; i++) {
    var b = imgs.blobs['photo' + i];
    dataUrls.push('data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()));
  }
  var email = buildDealEmail_(deal, settings, { photoCount: imgs.count, imageSrc: function (k) { return dataUrls[k]; } });
  var sample = { firstName: 'Alex', id: 'INV-PREVIEW' };
  return { subject: email.subject, html: personalize_(email.html, sample, '', true) };
}


// ================= Distribution.gs =================
/**
 * Distribution.gs — the SEND TO INVESTOR NETWORK engine.
 *
 * Flow:
 *   1. previewAudience(dealId, audience)     → who will receive it (live counts in the UI)
 *   2. prepareDistribution(dealId, audience) → locks the recipient list, returns a one-time token
 *   3. confirmDistribution(token, typed)     → LIVE mode requires typing SEND; queues + sends
 *   4. runQueuedDistributions()              → trigger that continues large sends
 *                                              (6-min execution limit, daily Gmail quota)
 *
 * Every investor gets their OWN email (one recipient in the To field, no CC/BCC),
 * so investor addresses are never exposed to each other.
 *
 * audience = {
 *   mode: 'all' | 'segments' | 'selected',
 *   tiers: [], categories: [], markets: [],   // used when mode = 'segments' (OR within a group, AND across groups)
 *   investorIds: [],                          // used when mode = 'selected'
 *   matchCriteria: bool,                      // only investors whose buy box fits the deal
 *   excludeAlreadySent: bool                  // skip investors who already received this deal live
 * }
 */

function lc_(s) { return str_(s).toLowerCase(); }

function overlap_(a, b) {
  var bl = b.map(lc_);
  return a.some(function (x) { return bl.indexOf(lc_(x)) > -1; });
}

/** Does the investor's buy box fit this deal? Empty criteria = no restriction. */
function matchesCriteria_(inv, deal) {
  var types = list_(inv.propertyTypes);
  if (types.length && str_(deal.propertyType) && !overlap_(types, [deal.propertyType])) return false;
  var price = Number(deal.askingPrice) || 0;
  if (price) {
    if (Number(inv.minPrice) && price < Number(inv.minPrice)) return false;
    if (Number(inv.maxPrice) && price > Number(inv.maxPrice)) return false;
  }
  var markets = list_(inv.markets);
  if (markets.length) {
    var dealPlaces = [deal.market, deal.city, deal.state, deal.zip].map(lc_).filter(String);
    if (dealPlaces.length) {
      var hit = markets.some(function (mk) {
        var x = lc_(mk);
        return dealPlaces.some(function (p) { return p === x || (p.length > 2 && x.indexOf(p) > -1) || (x.length > 2 && p.indexOf(x) > -1); });
      });
      if (!hit) return false;
    }
  }
  return true;
}

function resolveOne_(deal, audience, investors, logRows) {
  audience = audience || { mode: 'all' };
  var mode = audience.mode || 'all';
  var tiers = list_(audience.tiers), cats = list_(audience.categories), mkts = list_(audience.markets);
  var picked = audience.investorIds || [];
  var already = {};
  var priorRecipients = {};
  logRows.forEach(function (l) { if (l.dealId === deal.id && l.mode === 'LIVE' && l.status === 'Sent') priorRecipients[l.investorId] = true; });
  if (mode === 'priceDrop') {
    // everyone who already received it + current matches (smart scoring)
    audience = Object.assign({}, audience, { mode: 'smart', includeOthers: false, waves: false, excludeAlreadySent: false, _priceDrop: true });
    mode = 'smart';
  }
  if (mode === 'recovery') {
    // the next ring of buyers: weaker matches who haven't received it yet
    audience = Object.assign({}, audience, { mode: 'smart', waves: false, includeOthers: false, excludeAlreadySent: true,
      minScore: Math.max(20, (parseInt(getSettings_().MATCH_MIN_SCORE, 10) || 50) - 20) });
    mode = 'smart';
  }
  if (audience.excludeAlreadySent) {
    logRows.forEach(function (l) {
      if (l.dealId === deal.id && l.mode === 'LIVE' && l.status === 'Sent') already[l.investorId] = true;
    });
  }
  var ex = { inactive: 0, optedOut: 0, invalidEmail: 0, duplicate: 0, notInSegment: 0, criteria: 0, alreadySent: 0, notMatched: 0 };
  var smart = null;
  if (mode === 'smart') {
    smart = {};
    var minScore = Number(audience.minScore) || parseInt(getSettings_().MATCH_MIN_SCORE, 10) || 50;
    var ctxM = matchContext_(deal.id);
    investors.forEach(function (inv) {
      var m = matchInvestor_(inv, deal, ctxM);
      m.matched = !m.blockers.length && m.score >= minScore;
      smart[inv.id] = m;
    });
    var topRank = 99;
    investors.forEach(function (inv) { if (smart[inv.id].matched && smart[inv.id].tierRank < topRank) topRank = smart[inv.id].tierRank; });
  }
  var seen = {};
  var included = [];
  var reasons = {};
  investors.forEach(function (inv) {
    if (mode === 'selected' && picked.indexOf(inv.id) === -1) return; // not part of the hand-picked list at all
    if ((str_(inv.status) || 'Active') !== 'Active') { ex.inactive++; reasons[inv.id] = 'inactive'; return; }
    if (bool_(inv.optOut)) { ex.optedOut++; reasons[inv.id] = 'optedOut'; return; }
    var email = lc_(inv.email);
    if (!isEmail_(email)) { ex.invalidEmail++; reasons[inv.id] = 'invalidEmail'; return; }
    if (seen[email]) { ex.duplicate++; reasons[inv.id] = 'duplicate'; return; }
    if (mode === 'segments') {
      if (tiers.length && !overlap_([inv.tier], tiers)) { ex.notInSegment++; reasons[inv.id] = 'notInSegment'; return; }
      if (cats.length && !overlap_(list_(inv.categories), cats)) { ex.notInSegment++; reasons[inv.id] = 'notInSegment'; return; }
      if (mkts.length && !overlap_(list_(inv.markets), mkts)) { ex.notInSegment++; reasons[inv.id] = 'notInSegment'; return; }
    }
    if (audience.matchCriteria && !matchesCriteria_(inv, deal)) { ex.criteria++; reasons[inv.id] = 'criteria'; return; }
    var wave = 1, score = '';
    if (smart) {
      var m = smart[inv.id];
      score = m.score;
      if (!m.matched && !(audience._priceDrop && priorRecipients[inv.id])) {
        if (!audience.includeOthers) { ex.notMatched++; reasons[inv.id] = 'notMatched'; return; }
        wave = 3;
      } else wave = audience.waves === false || m.tierRank === topRank ? 1 : 2;
    }
    if (already[inv.id]) { ex.alreadySent++; reasons[inv.id] = 'alreadySent'; return; }
    seen[email] = true;
    inv._wave = wave; inv._score = score;
    included.push(inv);
  });
  // highest priority first: wave, then match score, then tier
  included.sort(function (a, b) { return (a._wave - b._wave) || ((Number(b._score) || 0) - (Number(a._score) || 0)) || (tierRank_(a.tier) - tierRank_(b.tier)); });
  return { included: included, excluded: ex, reasons: reasons };
}

var AUDIENCE_MODES = ['smart', 'all', 'segments', 'selected'];

/** Audience options picked together (any of smart / all / segments / selected). */
function audienceModes_(audience) {
  var m = (audience && audience.modes || []).filter(function (x, i, arr) { return AUDIENCE_MODES.indexOf(x) > -1 && arr.indexOf(x) === i; });
  return m;
}

/**
 * Resolves who receives a deal. Several audience options can be combined: everyone covered by any
 * of them receives it, once. Smart-match buyers keep their priority waves; buyers added only by
 * the other options go out with the first wave, or last (wave 3) when priority waves are on.
 */
function resolveAudience_(deal, audience, investors, logRows) {
  audience = audience || { mode: 'all' };
  var modes = audienceModes_(audience);
  if (modes.length <= 1 || audience.mode === 'priceDrop' || audience.mode === 'recovery') {
    var single = modes.length === 1 && audience.mode !== 'priceDrop' && audience.mode !== 'recovery' ? Object.assign({}, audience, { mode: modes[0] }) : audience;
    var r1 = resolveOne_(deal, single, investors, logRows);
    return { included: r1.included, excluded: r1.excluded };
  }
  var smartWaves = modes.indexOf('smart') > -1 && audience.waves !== false;
  var best = {}, reasons = {};
  modes.forEach(function (m) {
    var a = Object.assign({}, audience, { mode: m });
    delete a.modes;
    var r = resolveOne_(deal, a, investors, logRows);
    r.included.forEach(function (inv) {
      var w = m === 'smart' ? inv._wave : m === 'selected' ? 1 : (smartWaves ? 3 : 1);
      var b = best[inv.id];
      if (!b) best[inv.id] = { inv: inv, wave: w, score: inv._score };
      else {
        b.wave = Math.min(b.wave, w);
        if (b.score === '' || b.score === undefined) b.score = inv._score;
      }
    });
    Object.keys(r.reasons).forEach(function (id) { if (!(id in reasons)) reasons[id] = r.reasons[id]; });
  });
  var included = Object.keys(best).map(function (id) { var b = best[id]; b.inv._wave = b.wave; b.inv._score = b.score; return b.inv; });
  included.sort(function (a, b) { return (a._wave - b._wave) || ((Number(b._score) || 0) - (Number(a._score) || 0)) || (tierRank_(a.tier) - tierRank_(b.tier)); });
  var ex = { inactive: 0, optedOut: 0, invalidEmail: 0, duplicate: 0, notInSegment: 0, criteria: 0, alreadySent: 0, notMatched: 0 };
  var seen = {}, out = [];
  included.forEach(function (inv) {
    var e = lc_(inv.email);
    if (seen[e]) { ex.duplicate++; return; }
    seen[e] = true; out.push(inv);
  });
  Object.keys(reasons).forEach(function (id) { if (!best[id]) ex[reasons[id]]++; });
  return { included: out, excluded: ex };
}

function describeAudience_(a) {
  a = a || {};
  var modes = audienceModes_(a);
  if (modes.length > 1 && a.mode !== 'priceDrop' && a.mode !== 'recovery') {
    var extra = [];
    if (a.matchCriteria) extra.push('buy-box match');
    if (a.excludeAlreadySent) extra.push('excluding previous recipients');
    return modes.map(function (m) {
      var one = Object.assign({}, a, { mode: m, matchCriteria: false, excludeAlreadySent: false });
      delete one.modes;
      return describeAudience_(one);
    }).join(' + ') + (extra.length ? '; ' + extra.join('; ') : '');
  }
  if (modes.length === 1 && a.mode !== 'priceDrop' && a.mode !== 'recovery') a = Object.assign({}, a, { mode: modes[0] });
  var parts = [];
  if (a.mode === 'priceDrop') parts.push('Price-reduction alert: previous recipients + matched buyers');
  else if (a.mode === 'recovery') parts.push('Dead-deal recovery: next ring of matched buyers');
  else if (a.mode === 'smart') parts.push('Smart match ≥ ' + (Number(a.minScore) || parseInt(getSettings_().MATCH_MIN_SCORE, 10) || 50) + (a.waves === false ? '' : ', priority waves') + (a.includeOthers ? ' + all other active buyers last' : ''));
  else if (a.mode === 'selected') parts.push('Hand-picked (' + (a.investorIds || []).length + ')');
  else if (a.mode === 'segments') {
    if (list_(a.tiers).length) parts.push('Tiers: ' + list_(a.tiers).join('/'));
    if (list_(a.categories).length) parts.push('Categories: ' + list_(a.categories).join('/'));
    if (list_(a.markets).length) parts.push('Markets: ' + list_(a.markets).join('/'));
    if (!parts.length) parts.push('All active investors');
  } else parts.push('All active investors');
  if (a.matchCriteria) parts.push('buy-box match');
  if (a.excludeAlreadySent) parts.push('excluding previous recipients');
  return parts.join('; ');
}

function maskEmail_(e) {
  var p = String(e).split('@');
  if (p.length !== 2) return e;
  return p[0].slice(0, 2) + '•••@' + p[1];
}

// ---------- client API ----------

function previewAudience(dealId, audience) {
  requireRole_('Viewer');
  var deal = getDealRow_(dealId);
  var res = resolveAudience_(deal, audience, readTable_(SHEET.INVESTORS).rows, readTable_(SHEET.LOG).rows);
  return {
    count: res.included.length,
    excluded: res.excluded,
    recipients: res.included.map(function (i) {
      return { id: i.id, name: investorName_(i), email: str_(i.email), tier: str_(i.tier), categories: str_(i.categories), wave: i._wave, score: i._score };
    }),
    waves: [1, 2, 3].map(function (w) { return res.included.filter(function (i) { return i._wave === w; }).length; }),
    testMode: isTestMode_(),
    quota: remainingQuota_()
  };
}

/** Sends a single preview of the deal email to one address (defaults to TEST_EMAIL). */
function sendTestEmail(dealId, toEmail) {
  requireRole_('Rep');
  var settings = getSettings_();
  var to = str_(toEmail) || str_(settings.TEST_EMAIL) || currentUser_();
  if (!isEmail_(to)) throw new Error('Enter a valid email address for the test.');
  var deal = getDealRow_(dealId);
  var imgs = loadInlineImages_(deal, Number(settings.EMAIL_PHOTO_COUNT) || 4);
  var email = buildDealEmail_(deal, settings, { photoCount: imgs.count });
  var sample = { firstName: 'there', id: 'TEST' };
  sendOne_(to, '[TEST] ' + email.subject,
    personalize_(email.text, sample, testBanner_(null, false), false),
    personalize_(email.html, sample, testBanner_(null, true), true),
    imgs.blobs, settings);
  return { sentTo: to, quota: remainingQuota_() };
}

/**
 * Locks in the recipient list and returns a one-time confirmation token (valid 15 minutes).
 */
function prepareDistribution(dealId, audience) {
  requireRole_('Rep');
  var deal = getDealRow_(dealId);
  if (str_(deal.status) === 'Sold') throw new Error('This deal is marked SOLD. Change its status before distributing.');
  if (str_(deal.status) === 'Dead') throw new Error('This deal is marked DEAD. Change its status before distributing.');
  var settings = getSettings_();
  var res = resolveAudience_(deal, audience, readTable_(SHEET.INVESTORS).rows, readTable_(SHEET.LOG).rows);
  if (!res.included.length) throw new Error('No investors match this audience.');
  var testMode = isTestMode_();
  var token = Utilities.getUuid();
  var payload = {
    kind: audience && audience.mode === 'priceDrop' ? 'price_drop' : audience && audience.mode === 'recovery' ? 'recovery' : '',
    dealId: dealId,
    audience: audience || { mode: 'all' },
    ids: res.included.map(function (i) { return i.id; }),
    waves: res.included.map(function (i) { return i._wave || 1; }),
    scores: res.included.map(function (i) { return i._score === undefined ? '' : i._score; }),
    mode: testMode ? 'TEST' : 'LIVE',
    user: currentUser_()
  };
  CacheService.getScriptCache().put('dist_' + token, JSON.stringify(payload), 900);
  var testMax = Math.max(0, parseInt(settings.TEST_MODE_MAX_EMAILS, 10) || 0);
  return {
    token: token,
    mode: payload.mode,
    dealId: dealId,
    dealTitle: dealTitle_(deal),
    dealStatus: str_(deal.status) || 'Available',
    recipientCount: res.included.length,
    excluded: res.excluded,
    audienceLabel: describeAudience_(audience),
    testEmail: str_(settings.TEST_EMAIL),
    testDeliveries: testMode ? Math.min(testMax, res.included.length) : 0,
    quota: remainingQuota_(),
    previouslySent: Number(deal.timesDistributed) || 0,
    waves: [1, 2, 3].map(function (w) { return res.included.filter(function (i) { return (i._wave || 1) === w; }).length; }),
    waveDelays: [0, Number(getSettings_().WAVE2_DELAY_HOURS) || 24, Number(getSettings_().WAVE3_DELAY_HOURS) || 48]
  };
}

/**
 * Executes a prepared distribution. In LIVE mode `typed` must be exactly "SEND".
 */
function confirmDistribution(token, typed) {
  requireRole_('Rep');
  return confirmDistribution_(token, typed, false);
}

/** internal = queued by the system itself (automatic recovery), not from the screen. */
function confirmDistribution_(token, typed, internal) {
  var raw = CacheService.getScriptCache().get('dist_' + token);
  if (!raw) throw new Error('This confirmation has expired. Please review the distribution again.');
  var p = JSON.parse(raw);
  var nowMode = isTestMode_() ? 'TEST' : 'LIVE';
  if (nowMode !== p.mode) throw new Error('Test/Live mode changed since this was prepared. Please review again.');
  if (p.mode === 'LIVE' && String(typed || '').trim().toUpperCase() !== 'SEND') {
    throw new Error('Type SEND to confirm a live distribution.');
  }
  CacheService.getScriptCache().remove('dist_' + token); // one-time use

  var jobId = withLock_(function () {
    var deal = getDealRow_(p.dealId);
    if (str_(deal.status) === 'Sold') throw new Error('This deal is marked SOLD.');
    var settings = getSettings_();
    var investors = readTable_(SHEET.INVESTORS).rows;
    var byId = {};
    investors.forEach(function (i) { byId[i.id] = i; });
    var testMax = Math.max(0, parseInt(settings.TEST_MODE_MAX_EMAILS, 10) || 0);
    var id = 'JOB-' + fmtDate_(new Date(), 'yyyyMMdd-HHmmss') + '-' + Utilities.getUuid().slice(0, 4).toUpperCase();
    var now = new Date();
    var rows = [];
    var delays = [0, Number(settings.WAVE2_DELAY_HOURS) || 24, Number(settings.WAVE3_DELAY_HOURS) || 48];
    p.ids.forEach(function (invId, n) {
      var inv = byId[invId];
      if (!inv) return;
      var status = 'Queued';
      if (p.mode === 'TEST' && n >= testMax) status = 'Simulated';
      var wave = (p.waves && p.waves[n]) || 1;
      var after = wave > 1 && p.mode === 'LIVE' ? new Date(now.getTime() + delays[wave - 1] * 3600000) : '';
      rows.push({
        wave: wave, sendAfter: after, matchScore: p.scores ? p.scores[n] : '',
        id: shortId_('L-'), jobId: id, dealId: p.dealId, investorId: inv.id, investorName: investorName_(inv),
        investorEmail: lc_(inv.email), tier: str_(inv.tier), mode: p.mode, status: status, queuedAt: now,
        sentAt: '', deliveredTo: '', error: ''
      });
    });
    appendObjects_(SHEET.JOBS, [{
      id: id, dealId: p.dealId, property: dealTitle_(deal), mode: p.mode, audience: describeAudience_(p.audience),
      created: now, createdBy: p.user || currentUser_(), total: rows.length, sent: 0, failed: 0,
      simulated: rows.filter(function (r) { return r.status === 'Simulated'; }).length,
      status: 'Sending', completed: '', notes: '', kind: p.kind || ''
    }]);
    appendObjects_(SHEET.LOG, rows);
    return id;
  });

  processQueueSafely_(jobId);
  return getJobStatus(jobId);
}

function getJobStatus(jobId) {
  requireRole_('Viewer');
  var job = findBy_(SHEET.JOBS, 'id', jobId);
  if (!job) throw new Error('Job ' + jobId + ' not found.');
  var queued = readTable_(SHEET.LOG).rows.filter(function (l) { return l.jobId === jobId && l.status === 'Queued'; }).length;
  var o = toClient_(job);
  o.queued = queued;
  o.quota = remainingQuota_();
  return o;
}

function listJobs() {
  requireRole_('Viewer');
  return toClient_(readTable_(SHEET.JOBS).rows.reverse());
}

/** Cancels the not-yet-sent part of a job. */
function cancelJob(jobId) {
  requireRole_('Rep');
  return withLock_(function () {
    var t = readTable_(SHEET.LOG);
    t.rows.forEach(function (l) {
      if (l.jobId === jobId && l.status === 'Queued') updateObject_(SHEET.LOG, l._row, { status: 'Cancelled' });
    });
    refreshJob_(jobId);
    return getJobStatus(jobId);
  });
}

/** Trigger entry point — continues any queued sends. Safe to run any time. */
function runQueuedDistributions() {
  deleteTriggers_('runQueuedDistributions');
  processQueueSafely_(null);
}

// ---------- queue internals ----------

function processQueueSafely_(jobId) {
  if (_lockDepth > 0) { // already inside a locked operation (e.g. nightly automation)
    var r0 = processQueue_(jobId, QUEUE_TIME_BUDGET_MS);
    if (r0 && r0.remaining > 0) scheduleQueue_(r0.dueRemaining ? 60 * 1000 : Math.max(60 * 1000, Math.min(r0.nextDueMs || 0, 6 * 3600 * 1000)));
    return;
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) { scheduleQueue_(60 * 1000); return; }
  var res;
  try {
    _lockDepth = 1; _lock = lock;
    res = processQueue_(jobId, QUEUE_TIME_BUDGET_MS);
  } finally {
    _lockDepth = 0;
    lock.releaseLock();
  }
  if (res && res.remaining > 0) {
    var wait = res.quotaExhausted ? 60 * 60 * 1000 : res.dueRemaining ? 60 * 1000 : Math.max(60 * 1000, Math.min(res.nextDueMs || 0, 6 * 3600 * 1000));
    scheduleQueue_(wait);
  }
}

function scheduleQueue_(ms) {
  if (hasTrigger_('runQueuedDistributions')) return;
  ScriptApp.newTrigger('runQueuedDistributions').timeBased().after(ms).create();
}

/**
 * Sends queued emails until done, out of time, or out of daily quota.
 * Caller must hold the script lock.
 */
function processQueue_(onlyJobId, budgetMs) {
  var started = Date.now();
  var settings = getSettings_();
  var log = readTable_(SHEET.LOG);
  var nowMs = Date.now();
  var allQueued = log.rows.filter(function (l) { return l.status === 'Queued' && (!onlyJobId || l.jobId === onlyJobId); });
  var future = allQueued.filter(function (l) { var t = asDate_(l.sendAfter); return t && t.getTime() > nowMs; });
  var queued = allQueued.filter(function (l) { return future.indexOf(l) === -1; });
  var nextDue = future.reduce(function (m, l) { var t = asDate_(l.sendAfter).getTime(); return Math.min(m, t); }, Infinity);
  if (!queued.length) {
    if (onlyJobId) refreshJob_(onlyJobId);
    return { remaining: future.length, sent: 0, nextDueMs: future.length ? nextDue - nowMs : 0 };
  }
  var quota = remainingQuota_();
  if (quota < 0) quota = 1e9; // quota unavailable — let Gmail enforce it
  var cache = {};       // dealId+mode+kind → { email, imgs }
  var jobKind = {};
  readTable_(SHEET.JOBS).rows.forEach(function (j) { jobKind[j.id] = str_(j.kind); });
  var investorsById = {};
  readTable_(SHEET.INVESTORS).rows.forEach(function (i) { investorsById[i.id] = i; });
  var sentLive = [];    // investor ids sent live in this run
  var touched = {};     // row numbers changed
  var quotaExhausted = false;
  var processed = 0;
  var testTo = str_(settings.TEST_EMAIL) || currentUser_();

  for (var i = 0; i < queued.length; i++) {
    if (Date.now() - started > budgetMs) break;
    if (quota <= 0) { quotaExhausted = true; break; }
    var row = queued[i];
    var kind = jobKind[row.jobId] || '';
    var key = row.dealId + '|' + row.mode + '|' + kind;
    try {
      if (!cache[key]) {
        var deal = getDealRow_(row.dealId);
        var imgs = loadInlineImages_(deal, Number(settings.EMAIL_PHOTO_COUNT) || 4);
        cache[key] = { email: buildDealEmail_(deal, settings, { photoCount: imgs.count, kind: kind }), imgs: imgs };
      }
      var c = cache[key];
      var inv = investorsById[row.investorId] || { id: row.investorId, firstName: String(row.investorName).split(' ')[0], email: row.investorEmail };
      var isTest = row.mode !== 'LIVE';
      // Re-check opt-out at send time (they may have unsubscribed after queueing)
      if (!isTest && (bool_(inv.optOut) || (str_(inv.status) || 'Active') !== 'Active')) {
        row.status = 'Skipped'; row.error = 'Opted out or deactivated before send';
      } else {
        var to = isTest ? testTo : lc_(row.investorEmail);
        sendOne_(to,
          (isTest ? '[TEST] ' : '') + c.email.subject,
          personalize_(c.email.text, inv, isTest ? testBanner_(inv, false) : '', false),
          personalize_(c.email.html, inv, isTest ? testBanner_(inv, true) : '', true),
          c.imgs.blobs, settings);
        row.status = 'Sent'; row.sentAt = new Date(); row.deliveredTo = to; row.error = '';
        quota--;
        if (!isTest) sentLive.push(row);
      }
    } catch (err) {
      var msg = String(err && err.message || err);
      if (/limit|quota|too many/i.test(msg)) { quotaExhausted = true; break; }
      row.status = 'Failed'; row.error = msg.slice(0, 300);
    }
    touched[row._row] = row;
    processed++;
    if (processed % 25 === 0) flushLog_(log, touched);
  }
  flushLog_(log, touched);
  if (sentLive.length) recordInvestorSends_(sentLive);

  var jobIds = {};
  queued.forEach(function (q) { jobIds[q.jobId] = true; });
  Object.keys(jobIds).forEach(function (j) { refreshJob_(j, quotaExhausted); });

  var remaining = queued.filter(function (q) { return q.status === 'Queued'; }).length;
  return { remaining: remaining + future.length, dueRemaining: remaining, sent: processed, quotaExhausted: quotaExhausted, nextDueMs: future.length ? nextDue - nowMs : 0 };
}

function flushLog_(log, touched) {
  var rowsNums = Object.keys(touched).map(Number).sort(function (a, b) { return a - b; });
  if (!rowsNums.length) return;
  var headers = log.headers;
  var sc = headers.indexOf(LOG_MAP.status);
  var ec = headers.indexOf(LOG_MAP.error);
  var keys = ['status', 'queuedAt', 'sentAt', 'deliveredTo', 'error'];
  var contiguous = ec - sc === 4 && keys.every(function (k, i) { return headers.indexOf(LOG_MAP[k]) === sc + i; });
  // group consecutive rows into blocks for fewer writes
  var blocks = [];
  rowsNums.forEach(function (n) {
    var last = blocks[blocks.length - 1];
    if (last && n === last.end + 1) last.end = n; else blocks.push({ start: n, end: n });
  });
  blocks.forEach(function (b) {
    if (contiguous) {
      var vals = [];
      for (var n = b.start; n <= b.end; n++) {
        var r = touched[n];
        vals.push(keys.map(function (k) { return cellValue_(r[k]); }));
      }
      log.sheet.getRange(b.start, sc + 1, vals.length, 5).setValues(vals);
    } else {
      for (var m = b.start; m <= b.end; m++) {
        var t = touched[m];
        updateObject_(SHEET.LOG, m, { status: t.status, sentAt: t.sentAt, deliveredTo: t.deliveredTo, error: t.error });
      }
    }
  });
  Object.keys(touched).forEach(function (k) { delete touched[k]; });
}

/** Updates "Last Deal Sent" and "Deals Received" for investors who just received a live deal. */
function recordInvestorSends_(rows) {
  var t = readTable_(SHEET.INVESTORS);
  if (!t.rows.length) return;
  var counts = {};
  rows.forEach(function (r) { counts[r.investorId] = (counts[r.investorId] || 0) + 1; });
  var first = t.rows[0]._row, last = t.rows[t.rows.length - 1]._row;
  var lastSent = [], received = [];
  var byRow = {};
  t.rows.forEach(function (r) { byRow[r._row] = r; });
  var sh = t.sheet;
  var lsCol = t.headers.indexOf(INVESTOR_MAP.lastSent) + 1;
  var drCol = t.headers.indexOf(INVESTOR_MAP.dealsReceived) + 1;
  var curLs = sh.getRange(first, lsCol, last - first + 1, 1).getValues();
  var curDr = sh.getRange(first, drCol, last - first + 1, 1).getValues();
  for (var n = first; n <= last; n++) {
    var r = byRow[n];
    var idx = n - first;
    if (r && counts[r.id]) {
      lastSent.push([new Date()]);
      received.push([(Number(curDr[idx][0]) || 0) + counts[r.id]]);
    } else {
      lastSent.push([curLs[idx][0]]);
      received.push([curDr[idx][0]]);
    }
  }
  sh.getRange(first, lsCol, lastSent.length, 1).setValues(lastSent);
  sh.getRange(first, drCol, received.length, 1).setValues(received);
}

/** Recomputes a job's counters/status and, for live jobs, the deal's distribution stats. */
function refreshJob_(jobId, quotaExhausted) {
  var job = findBy_(SHEET.JOBS, 'id', jobId);
  if (!job) return;
  var log = readTable_(SHEET.LOG).rows;
  var rows = log.filter(function (l) { return l.jobId === jobId; });
  var c = { Sent: 0, Failed: 0, Simulated: 0, Queued: 0, Skipped: 0, Cancelled: 0 };
  rows.forEach(function (r) { c[r.status] = (c[r.status] || 0) + 1; });
  var status;
  var waiting = rows.filter(function (r) { var t = asDate_(r.sendAfter); return r.status === 'Queued' && t && t.getTime() > Date.now(); });
  if (c.Queued > 0 && waiting.length === c.Queued) {
    var nxt = waiting.reduce(function (m, r) { return Math.min(m, asDate_(r.sendAfter).getTime()); }, Infinity);
    status = 'Wave ' + waiting[0].wave + ' scheduled — ' + waiting.length + ' buyers at ' + fmtDate_(new Date(nxt), 'MMM d h:mm a');
  } else if (c.Queued > 0) status = quotaExhausted ? 'Paused — daily email limit (resumes automatically)' : 'Sending';
  else if (c.Cancelled > 0) status = 'Cancelled';
  else if (c.Failed > 0) status = 'Completed with errors';
  else status = 'Completed';
  var wasDone = /^Completed|^Cancelled/.test(str_(job.status));
  var f = { sent: c.Sent, failed: c.Failed, simulated: c.Simulated, status: status };
  if (c.Queued === 0 && !job.completed) f.completed = new Date();
  if (c.Skipped) f.notes = c.Skipped + ' skipped (opted out / deactivated before send)';
  updateObject_(SHEET.JOBS, job._row, f);

  if (job.mode === 'LIVE') {
    var deal = findBy_(SHEET.DEALS, 'id', job.dealId);
    if (deal) {
      var uniq = {};
      log.forEach(function (l) { if (l.dealId === job.dealId && l.mode === 'LIVE' && l.status === 'Sent') uniq[l.investorId] = true; });
      var df = { totalRecipients: Object.keys(uniq).length };
      if (c.Sent > 0) df.lastDistributed = new Date();
      if (c.Queued === 0 && !wasDone && c.Sent > 0) df.timesDistributed = (Number(deal.timesDistributed) || 0) + 1;
      updateObject_(SHEET.DEALS, deal._row, df);
      if (c.Sent > 0) advanceStage_(job.dealId, 'Distributed');
      if (c.Sent > 0 && !deal.firstDistributed) updateObject_(SHEET.DEALS, deal._row, { firstDistributed: new Date() });
    }
  }
}

/** Sends exactly one email to exactly one recipient. */
function sendOne_(to, subject, text, html, inlineImages, settings) {
  var opts = {
    htmlBody: html,
    name: str_(settings.SENDER_NAME) || APP_NAME,
    replyTo: replyTo_()
  };
  if (inlineImages && Object.keys(inlineImages).length) opts.inlineImages = inlineImages;
  if (str_(settings.FROM_ALIAS)) opts.from = str_(settings.FROM_ALIAS);
  GmailApp.sendEmail(to, subject, text, opts);
}

// ---------- trigger helpers ----------

function hasTrigger_(fn) {
  return ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === fn; });
}

function deleteTriggers_(fn) {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === fn) ScriptApp.deleteTrigger(t);
  });
}


// ================= Responses.gs =================
/**
 * Responses.gs — tracks interested buyers and replies.
 *
 * Responses are captured two ways:
 *   1. Automatically: scanInboxForResponses() reads replies in this Gmail inbox whose
 *      subject/body contains a deal ID (e.g. SDI-2026-0001). The email buttons
 *      (I'M INTERESTED / MAKE AN OFFER / Not for me / Unsubscribe) pre-fill subjects
 *      so replies are classified automatically. Runs every 15 min once enabled.
 *   2. Manually: logResponse() from the app (phone calls, texts, etc.).
 */

var DEAL_ID_RE = /SDI-\d{4}-\d{4}/i;
var INVESTOR_REF_RE = /INV-\d{5}/i;

function parseFrom_(from) {
  var s = String(from || '');
  var m = s.match(/<([^>]+)>/);
  var email = (m ? m[1] : s).trim().toLowerCase();
  var name = m ? s.slice(0, s.indexOf('<')).replace(/"/g, '').trim() : '';
  return { email: email, name: name };
}

function stripQuoted_(body) {
  var lines = String(body || '').split(/\r?\n/);
  var out = [];
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i];
    if (/^\s*>/.test(l)) break;
    if (/^On .+wrote:\s*$/i.test(l) || /^-{2,}\s*Original Message/i.test(l) || /^From: /i.test(l)) break;
    out.push(l);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 1500);
}

function parseOffer_(text) {
  var m = String(text || '').match(/\$\s?(\d[\d,]*(?:\.\d+)?)\s*(k|m)?\b/i);
  if (!m) return '';
  var n = parseFloat(m[1].replace(/,/g, ''));
  if (m[2] && /k/i.test(m[2])) n *= 1000;
  if (m[2] && /m/i.test(m[2])) n *= 1000000;
  return n > 0 ? n : '';
}

/** Why a buyer passed: Price / Location / Condition / Numbers / Timing / Other. */
function passReasonOf_(text) {
  var t = lc_(text);
  var line = (t.match(/main reason[^\n]*:\s*([^\n]+)/) || [])[1];
  if (line && !/price \/ location/.test(line)) t = line + ' ' + t;
  if (/\bprice\b|too high|overpriced|expensive|asking/.test(t)) return 'Price';
  if (/\bnumbers?\b|\barv\b|comps?|margin|spread|roi|doesn.t pencil|math/.test(t)) return 'Numbers';
  if (/location|area|neighbou?rhood|school|crime|too far|market/.test(t)) return 'Location';
  if (/condition|repairs?|rehab|foundation|roof|too much work|structural/.test(t)) return 'Condition';
  if (/timing|busy|capital|funds|tied up|bandwidth|not buying right now/.test(t)) return 'Timing';
  return 'Other';
}

var OPT_OUT_RE = /\b(unsubscribe|remove me|take me off|remove (me|my email|my name)? ?from (your|the) (list|mailing|emails?)|stop (emailing|sending|contacting|texting)( me)?|opt (me )?out|do not (email|contact|send)|don'?t (email|contact|send) me|no more emails|not interested in (receiving|getting) (these|your|emails))\b/i;

function classifyReply_(subject, body) {
  var s = String(subject || '').replace(/^(re|fw|fwd)\s*:\s*/ig, '').trim();
  var b = String(body || '').toLowerCase();
  if (/^unsubscribe\b/i.test(s) || /^\s*(unsubscribe|remove me|stop)\b/.test(b) || OPT_OUT_RE.test(b.slice(0, 400))) return 'Unsubscribe';
  if (/^offer\b/i.test(s)) return 'Offer';
  if (/^pass\b/i.test(s)) return 'Not Interested';
  if (/^interested\b/i.test(s)) return 'Interested';
  if (/not interested|pass on (this|it)|no thanks|not for me|i'?ll pass/.test(b)) return 'Not Interested';
  if (/\boffer\b/.test(b) && parseOffer_(body)) return 'Offer';
  if (/interested|i'?ll take it|i want it|send (me )?(the )?(contract|address|info|details)|lock it up|still available|can i see it|schedule a (showing|walk)/.test(b)) return 'Interested';
  if (/\?/.test(b)) return 'Question';
  return 'Reply';
}

/** Recounts the deal's Responses / Interested columns. */
function recountDeal_(dealId) {
  if (!dealId) return;
  var deal = findBy_(SHEET.DEALS, 'id', dealId);
  if (!deal) return;
  var rs = readTable_(SHEET.RESPONSES).rows.filter(function (r) { return r.dealId === dealId; });
  var interested = {};
  rs.forEach(function (r) {
    if (r.type === 'Interested' || r.type === 'Offer') interested[lc_(r.investorEmail) || r.id] = true;
  });
  updateObject_(SHEET.DEALS, deal._row, { responses: rs.length, interested: Object.keys(interested).length });
}

function myAddresses_() {
  var s = getSettings_();
  var mine = [currentUser_(), s.REPLY_TO, s.FROM_ALIAS, s.CONTACT_EMAIL].map(lc_).filter(String);
  try { GmailApp.getAliases().forEach(function (a) { mine.push(lc_(a)); }); } catch (e) { /* ignore */ }
  return mine;
}

// ---------- client API ----------

/** Scans Gmail for investor replies and logs them. Safe to run repeatedly (dedupes by message ID). */
function scanInboxForResponses() {
  return withLock_(function () {
    var settings = getSettings_();
    var days = Math.max(1, parseInt(settings.RESPONSE_LOOKBACK_DAYS, 10) || 14);
    var dealIds = readTable_(SHEET.JOBS).rows.map(function (j) { return j.dealId; })
      .filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    var deals = {};
    readTable_(SHEET.DEALS).rows.forEach(function (d) { deals[String(d.id).toUpperCase()] = d; });
    var investorsTable = readTable_(SHEET.INVESTORS);
    var byEmail = {}, byId = {};
    investorsTable.rows.forEach(function (i) { byEmail[lc_(i.email)] = i; byId[String(i.id).toUpperCase()] = i; });
    var seen = {};
    readTable_(SHEET.RESPONSES).rows.forEach(function (r) { if (r.messageId) seen[r.messageId] = true; });
    var mine = myAddresses_();

    var queries = [];
    for (var i = 0; i < dealIds.length; i += 15) {
      var chunk = dealIds.slice(i, i + 15).map(function (d) { return 'subject:"' + d + '"'; });
      queries.push('newer_than:' + days + 'd -from:me (' + chunk.join(' OR ') + ')');
    }
    queries.push('newer_than:' + days + 'd -from:me subject:unsubscribe');

    var newRows = [], touchedDeals = {}, optOuts = [];
    queries.forEach(function (q) {
      GmailApp.search(q, 0, 100).forEach(function (thread) {
        thread.getMessages().forEach(function (msg) {
          var mid = msg.getId();
          if (seen[mid]) return;
          var from = parseFrom_(msg.getFrom());
          if (!from.email || mine.indexOf(from.email) > -1) return;
          var subject = msg.getSubject();
          var body = stripQuoted_(msg.getPlainBody());
          var full = subject + '\n' + msg.getPlainBody();
          var dm = full.match(DEAL_ID_RE);
          var dealId = dm ? dm[0].toUpperCase() : '';
          var type = classifyReply_(subject, body);
          if (!dealId && type !== 'Unsubscribe') return;
          var inv = byEmail[from.email];
          if (!inv) {
            var rm = full.match(INVESTOR_REF_RE);
            if (rm) inv = byId[rm[0].toUpperCase()];
          }
          seen[mid] = true;
          var deal = deals[dealId] || null;
          newRows.push({
            id: shortId_('R-'), dealId: dealId, property: deal ? dealTitle_(deal) : '',
            investorId: inv ? inv.id : '', investorName: inv ? investorName_(inv) : (from.name || from.email),
            investorEmail: from.email, received: msg.getDate(), type: type,
            offerAmount: type === 'Offer' ? parseOffer_(body) : '', message: body,
            source: 'Email (auto)', followUp: type === 'Unsubscribe' || type === 'Not Interested' ? 'Closed' : 'New',
            passReason: type === 'Not Interested' ? passReasonOf_(body) : '',
            notes: inv ? '' : 'Sender not in investor database', messageId: mid
          });
          if (dealId) touchedDeals[dealId] = true;
          if (type === 'Unsubscribe' && inv) optOuts.push(inv);
        });
      });
    });

    appendObjects_(SHEET.RESPONSES, newRows);
    var offersCreated = 0;
    newRows.forEach(function (r) {
      if (!r.dealId) return;
      if (r.type === 'Offer' && createOfferFromResponse_(r)) offersCreated++;
      if (r.type === 'Interested' || r.type === 'Offer') advanceStage_(r.dealId, 'Buyer Interested');
    });
    optOuts.forEach(function (inv) {
      updateObject_(SHEET.INVESTORS, inv._row, { optOut: true, updated: new Date(), notes: (str_(inv.notes) + ' [Unsubscribed by email ' + fmtDate_(new Date()) + ']').trim() });
    });
    Object.keys(touchedDeals).forEach(recountDeal_);
    setSetting_('LAST_INBOX_SCAN', new Date().toISOString());
    var bounces = { bounced: 0 };
    try { bounces = scrubBounces_(); } catch (e) { bounces = { bounced: 0, error: String(e.message || e) }; }
    return { found: newRows.length, unsubscribed: optOuts.length, offers: offersCreated, bounced: bounces.bounced || 0, removed: bounces.removed || 0, scannedAt: new Date().toISOString() };
  });
}

function listResponses() {
  requireRole_('Viewer');
  return toClient_(readTable_(SHEET.RESPONSES).rows.reverse());
}

/** Manually log a response (phone call, text, in-person). */
function logResponse(r) {
  requireRole_('Rep');
  return withLock_(function () {
    r = r || {};
    if (!r.dealId) throw new Error('Choose a deal.');
    var deal = getDealRow_(r.dealId);
    var inv = r.investorId ? findBy_(SHEET.INVESTORS, 'id', r.investorId) : null;
    if (!inv && !str_(r.investorName) && !str_(r.investorEmail)) throw new Error('Choose an investor or enter a name.');
    var type = RESPONSE_TYPES.indexOf(r.type) > -1 ? r.type : 'Interested';
    var row = {
      id: shortId_('R-'), dealId: deal.id, property: dealTitle_(deal),
      investorId: inv ? inv.id : '', investorName: inv ? investorName_(inv) : str_(r.investorName),
      investorEmail: inv ? lc_(inv.email) : lc_(r.investorEmail), received: new Date(), type: type,
      offerAmount: num_(r.offerAmount), message: str_(r.message), source: 'Manual',
      followUp: FOLLOW_UP_STATUSES.indexOf(r.followUp) > -1 ? r.followUp : 'New', notes: str_(r.notes), messageId: '',
      passReason: type === 'Not Interested' ? (PASS_REASONS.indexOf(r.passReason) > -1 ? r.passReason : passReasonOf_(r.message)) : ''
    };
    appendObjects_(SHEET.RESPONSES, [row]);
    if (type === 'Unsubscribe' && inv) updateObject_(SHEET.INVESTORS, inv._row, { optOut: true, updated: new Date() });
    if (type === 'Interested' || type === 'Offer') advanceStage_(deal.id, 'Buyer Interested');
    if (type === 'Offer') createOfferFromResponse_(row);
    recountDeal_(deal.id);
    return toClient_(row);
  });
}

function updateResponse(id, fields) {
  requireRole_('Rep');
  return withLock_(function () {
    var r = findBy_(SHEET.RESPONSES, 'id', id);
    if (!r) throw new Error('Response not found.');
    var f = {};
    if (fields.followUp !== undefined) f.followUp = str_(fields.followUp);
    if (fields.notes !== undefined) f.notes = str_(fields.notes);
    if (fields.type !== undefined && RESPONSE_TYPES.indexOf(fields.type) > -1) f.type = fields.type;
    if (fields.offerAmount !== undefined) f.offerAmount = num_(fields.offerAmount);
    updateObject_(SHEET.RESPONSES, r._row, f);
    recountDeal_(r.dealId);
    return toClient_(findBy_(SHEET.RESPONSES, 'id', id));
  });
}

function enableAutoTracking() {
  requireRole_('Owner');
  if (!hasTrigger_('scanInboxForResponses')) {
    ScriptApp.newTrigger('scanInboxForResponses').timeBased().everyMinutes(15).create();
  }
  return getSettings();
}

function disableAutoTracking() {
  requireRole_('Owner');
  deleteTriggers_('scanInboxForResponses');
  return getSettings();
}


// ================= Code.gs =================
/**
 * Code.gs — web app entry point, spreadsheet menu, setup and dashboard.
 */

/** Serves the web app. */
function doGet() {
  ensureSettings_();
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('SameDay Dispo')   // the name shown under the app icon when installed
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .addMetaTag('mobile-web-app-capable', 'yes')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/** Used by templates: <?!= include('Styles') ?> */
function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

/** Adds the SameDayInvestments menu to the spreadsheet. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('SameDayInvestments')
    .addItem('Open Deal Distribution App', 'showAppLink')
    .addSeparator()
    .addItem('Run / repair setup', 'setup')
    .addItem('Scan inbox for investor replies now', 'scanInboxForResponses')
    .addItem('Resume queued distributions', 'runQueuedDistributions')
    .addItem('Find new buyers now', 'runBuyerIntake')
    .addItem('Run buyer follow-ups now', 'runFollowUpsNow')
    .addItem('Run nightly analytics now (heat scores, tiers)', 'runNightly')
    .addToUi();
}

function showAppLink() {
  var url = '';
  try { url = ScriptApp.getService().getUrl(); } catch (e) { url = ''; }
  var html = url
    ? '<div style="font-family:Arial;padding:8px"><p>Open the SameDayInvestments Deal Distribution app:</p><p><a href="' + url + '" target="_blank" style="background:#0B2E21;color:#fff;padding:10px 16px;text-decoration:none;display:inline-block">Open App</a></p></div>'
    : '<div style="font-family:Arial;padding:8px"><p>The web app is not deployed yet.</p><p>In the Apps Script editor choose <b>Deploy → New deployment → Web app</b> (Execute as: <i>Me</i>, Who has access: <i>Only myself</i>), then use this menu again.</p></div>';
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(380).setHeight(170), 'SameDayInvestments');
}

/**
 * One-time setup. Run from the Apps Script editor (or the sheet menu).
 * Creates all tabs, headers and default settings, and authorizes the script.
 * Safe to run again — it never deletes data.
 */
function setup() {
  var ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  var props = PropertiesService.getScriptProperties();
  if (!ss && !props.getProperty('SPREADSHEET_ID')) {
    ss = SpreadsheetApp.create('SameDayInvestments — Deal Distribution Database');
  }
  if (ss) props.setProperty('SPREADSHEET_ID', ss.getId());
  _ss = null;
  ensureSettings_();
  ledgerMinBuysUpdate_();
  portfolioDefaultsUpdate_();
  [SHEET.INVESTORS, SHEET.DEALS, SHEET.JOBS, SHEET.LOG, SHEET.RESPONSES, SHEET.INTAKE, SHEET.OFFERS, SHEET.FOLLOWUPS, SHEET.LEDGER, SHEET.REMOVED].forEach(function (n) { getSheet_(n); });
  var book = ss_();
  var blank = book.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && book.getSheets().length > 1) book.deleteSheet(blank);
  rootFolder_();
  Logger.log('SameDayInvestments setup complete. Database: ' + book.getUrl());
  return book.getUrl();
}

/** Everything the app needs on first load, in one round-trip. */
function getBootstrap() {
  requireRole_('Viewer');
  ensureSettings_();
  return {
    settings: getSettings(),
    me: whoAmI(),
    investors: listInvestors(),
    deals: listDeals(),
    dashboard: getDashboard()
  };
}

function getDashboard() {
  requireRole_('Viewer');
  var investors = readTable_(SHEET.INVESTORS).rows;
  var deals = readTable_(SHEET.DEALS).rows;
  var jobs = readTable_(SHEET.JOBS).rows;
  var log = readTable_(SHEET.LOG).rows;
  var responses = readTable_(SHEET.RESPONSES).rows;
  var since = Date.now() - 30 * 24 * 3600 * 1000;
  var t = function (d) { var x = d instanceof Date ? d : new Date(d); return isNaN(x.getTime()) ? 0 : x.getTime(); };
  var dealCounts = { Available: 0, Pending: 0, Sold: 0 };
  deals.forEach(function (d) { var s = str_(d.status) || 'Available'; dealCounts[s] = (dealCounts[s] || 0) + 1; });
  var activity = [];
  jobs.slice(-8).forEach(function (j) {
    activity.push({ when: j.created, kind: 'distribution', text: (j.mode === 'TEST' ? 'Test distribution' : 'Distributed') + ' ' + j.property + ' → ' + j.total + ' investors', status: j.status });
  });
  responses.slice(-10).forEach(function (r) {
    activity.push({ when: r.received, kind: 'response', text: r.investorName + ' — ' + r.type + (r.property ? ' on ' + r.property : ''), status: r.followUp });
  });
  activity.sort(function (a, b) { return t(b.when) - t(a.when); });
  return toClient_({
    investors: {
      total: investors.length,
      active: investors.filter(function (i) { return (str_(i.status) || 'Active') === 'Active' && !bool_(i.optOut); }).length,
      optedOut: investors.filter(function (i) { return bool_(i.optOut); }).length,
      pending: investors.filter(function (i) { return str_(i.status) === PENDING_REVIEW; }).length
    },
    deals: dealCounts,
    emails30d: log.filter(function (l) { return l.mode === 'LIVE' && l.status === 'Sent' && t(l.sentAt) > since; }).length,
    responses30d: responses.filter(function (r) { return t(r.received) > since; }).length,
    interested30d: responses.filter(function (r) { return (r.type === 'Interested' || r.type === 'Offer') && t(r.received) > since; }).length,
    queued: log.filter(function (l) { return l.status === 'Queued'; }).length,
    activity: activity.slice(0, 12),
    testMode: isTestMode_(),
    quota: remainingQuota_(),
    lastScan: getSettings_().LAST_INBOX_SCAN || ''
  });
}


// ================= Analytics.gs =================
/**
 * Analytics.gs — buyer intelligence, performance reporting and automation.
 *
 *  Buyer Heat Score (0–100): responsiveness 35 · interest 15 · offers 20 · closings + public purchases 30 ·
 *    recent activity 10 · minus 15 per failed closing.
 *  Closing Performance: interested deals → offers → accepted → closed / fell through.
 *  CEO dashboard, Distribution analytics, Pass-reason feedback, Market report, Land buyers & builder activity.
 *  Automatic tier upgrades, Dead-deal recovery and Investor reactivation (nightly + on demand).
 */

function loadAll_() {
  return {
    invs: readTable_(SHEET.INVESTORS).rows,
    deals: readTable_(SHEET.DEALS).rows,
    log: readTable_(SHEET.LOG).rows,
    jobs: readTable_(SHEET.JOBS).rows,
    resp: readTable_(SHEET.RESPONSES).rows,
    offers: readTable_(SHEET.OFFERS).rows,
    fus: readTable_(SHEET.FOLLOWUPS).rows
  };
}

function tms_(v) { var d = asDate_(v) || parseDateLoose_(v); return d ? d.getTime() : 0; }
function pct_(a, b) { return b ? Math.round((a / b) * 1000) / 10 : 0; }
function avg_(arr) { return arr.length ? arr.reduce(function (t, x) { return t + x; }, 0) / arr.length : 0; }

/** Your realized assignment fee on a closed deal. */
function dealFee_(d) {
  var sold = Number(d.soldPrice) || 0, cp = Number(d.contractPrice) || 0;
  if (sold && cp) return sold - cp;
  return Number(d.assignmentPrice) || 0;
}

/** Per-investor behavior: heat score + closing performance. */
function buyerStats_(A) {
  var st = {};
  var get = function (id) {
    return st[id] || (st[id] = { received: 0, dealsReceived: {}, responded: {}, interested: {}, passes: 0, offers: 0, accepted: 0, fellThrough: 0, last: 0 });
  };
  A.log.forEach(function (l) {
    if (l.mode !== 'LIVE' || l.status !== 'Sent' || !l.investorId) return;
    var s = get(l.investorId); s.received++; s.dealsReceived[l.dealId] = true;
  });
  A.resp.forEach(function (r) {
    if (!r.investorId) return;
    var s = get(r.investorId), t = tms_(r.received);
    if (r.dealId) s.responded[r.dealId] = true;
    if ((r.type === 'Interested' || r.type === 'Offer') && r.dealId) s.interested[r.dealId] = true;
    if (r.type === 'Not Interested') s.passes++;
    if (r.type !== 'Unsubscribe') s.last = Math.max(s.last, t);
  });
  A.offers.forEach(function (o) {
    if (!o.investorId) return;
    var s = get(o.investorId);
    s.offers++; s.interested[o.dealId] = true; s.responded[o.dealId] = true;
    if (['Accepted', 'Under Contract', 'Closed'].indexOf(o.status) > -1) s.accepted++;
    if (o.status === 'Fell Through') s.fellThrough++;
    s.last = Math.max(s.last, tms_(o.received), tms_(o.updated));
  });
  var out = {};
  A.invs.forEach(function (inv) {
    var s = get(inv.id);
    var dealsRecv = Object.keys(s.dealsReceived).length, respondedN = Object.keys(s.responded).length, interestedN = Object.keys(s.interested).length;
    var closed = Number(inv.dealsClosed) || 0, defaults = Number(inv.defaults) || 0, publicBuys = Number(inv.purchaseCount) || 0;
    var heat = 0;
    if (dealsRecv) heat += 35 * Math.min(1, respondedN / dealsRecv);
    heat += Math.min(15, interestedN * 5);
    heat += Math.min(20, s.offers * 7);
    heat += Math.min(20, closed * 10) + Math.min(10, publicBuys * 2);
    var days = s.last ? (Date.now() - s.last) / 86400000 : Infinity;
    heat += days <= 30 ? 10 : days <= 90 ? 5 : 0;
    heat -= defaults * 15;
    out[inv.id] = {
      heat: Math.max(0, Math.min(100, Math.round(heat))),
      dealsReceived: dealsRecv, responded: respondedN, responseRate: pct_(respondedN, dealsRecv),
      interested: interestedN, offers: s.offers, accepted: s.accepted, closed: closed, fellThrough: s.fellThrough || defaults,
      passes: s.passes, closeRate: Math.min(100, pct_(closed, Math.max(interestedN, closed))), lastActivity: s.last ? new Date(s.last) : ''
    };
  });
  return out;
}

/** Distinct buyers actively competing for each deal (interested or open offer). */
function competitionMap_(A) {
  var m = {};
  A.resp.forEach(function (r) { if (r.dealId && (r.type === 'Interested' || r.type === 'Offer')) (m[r.dealId] = m[r.dealId] || {})[r.investorId || r.investorEmail] = true; });
  A.offers.forEach(function (o) { if (ACTIVE_OFFER.indexOf(o.status) > -1) (m[o.dealId] = m[o.dealId] || {})[o.investorId || o.investorEmail] = true; });
  var out = {};
  Object.keys(m).forEach(function (k) { out[k] = Object.keys(m[k]).length; });
  return out;
}

function dealLastActivity_(d, A) {
  var t = Math.max(tms_(d.stageUpdated), tms_(d.lastDistributed), tms_(d.created));
  A.resp.forEach(function (r) { if (r.dealId === d.id) t = Math.max(t, tms_(r.received)); });
  A.offers.forEach(function (o) { if (o.dealId === d.id) t = Math.max(t, tms_(o.updated), tms_(o.received)); });
  return t;
}

function marketOf_(d) { return titleCase_(str_(d.market) || str_(d.city) || 'Unassigned'); }

// ---------- automatic tiers ----------

function tierPlan_(A, stats) {
  var s = getSettings_(), tiers = list_(s.TIERS);
  if (tiers.length < 2) return [];
  var n = function (k, d) { var v = Number(s[k]); return isNaN(v) || s[k] === '' ? d : v; };
  var plan = [];
  A.invs.forEach(function (inv) {
    if ((str_(inv.status) || 'Active') !== 'Active') return;
    var cur = tiers.map(lc_).indexOf(lc_(inv.tier));
    var st = stats[inv.id] || { heat: 0 }, closed = Number(inv.dealsClosed) || 0, defaults = Number(inv.defaults) || 0;
    var rel = reliabilityOf_(inv), pof = pofStatus_(inv);
    var target = cur, reason = '';
    var recentlyChanged = tms_(inv.tierChanged) > Date.now() - 90 * 86400000;
    if (defaults >= n('TIER_DOWN_DEFAULTS', 2)) {
      // demote once per 90 days, never promote a buyer with repeated failed closings
      if (!recentlyChanged && cur > -1 && cur < tiers.length - 1) { target = cur + 1; reason = defaults + ' failed closings'; }
    }
    else if (closed >= n('TIER_TOP_MIN_CLOSED', 2) && st.heat >= n('TIER_TOP_MIN_HEAT', 60) && (rel === '' || rel >= 4) && (cur === -1 || cur > 0)) { target = 0; reason = closed + ' closed, heat ' + st.heat; }
    else if ((closed >= n('TIER_SECOND_MIN_CLOSED', 1) || (st.heat >= n('TIER_SECOND_MIN_HEAT', 45) && (pof === 'Verified' || pof === 'Expiring'))) && (cur === -1 || cur > 1)) {
      target = 1; reason = closed ? closed + ' closed with us' : 'heat ' + st.heat + ' + verified funds';
    }
    if (target !== cur && target > -1) plan.push({ id: inv.id, name: investorName_(inv), from: str_(inv.tier) || '—', to: tiers[target], reason: reason, up: cur === -1 || target < cur, _row: inv._row, notes: inv.notes });
  });
  return plan;
}

function applyTierPlan_(plan) {
  plan.forEach(function (p) {
    updateObject_(SHEET.INVESTORS, p._row, {
      tier: p.to, tierChanged: new Date(), updated: new Date(),
      notes: (str_(p.notes) + ' [Tier ' + p.from + ' → ' + p.to + ' ' + fmtDate_(new Date()) + ': ' + p.reason + ']').trim()
    });
  });
  return plan.length;
}

function writeHeatColumn_(A, stats) {
  if (!A.invs.length) return;
  var last = A.invs[A.invs.length - 1]._row;
  var vals = [];
  var byRow = {};
  A.invs.forEach(function (i) { byRow[i._row] = i; });
  for (var r = 2; r <= last; r++) vals.push(byRow[r] && stats[byRow[r].id] ? stats[byRow[r].id].heat : '');
  writeColumn_(SHEET.INVESTORS, 'heat', 2, vals);
}

// ---------- dead-deal recovery ----------

function acceptableOffer_(o, d) {
  if (ACTIVE_OFFER.indexOf(o.status) === -1) return false;
  var fee = offerFee_(o, d), min = Number(getSettings_().MIN_ACCEPTABLE_FEE) || 0;
  if (fee !== '' && Number(fee) >= min) return true;
  return Number(o.amount) >= (Number(d.askingPrice) || Infinity) * 0.95;
}

function recoveryCandidates_(A) {
  var days = Number(getSettings_().RECOVERY_DAYS) || 5;
  var out = [];
  A.deals.forEach(function (d) {
    var c = cleanDealRow_(d);
    if (c.status !== 'Available' || c.stageIndex < 1 || c.stageIndex > 4) return;
    var since = tms_(d.lastDistributed) || tms_(d.firstDistributed);
    if (!since || Date.now() - since < days * 86400000) return;
    var offers = A.offers.filter(function (o) { return o.dealId === d.id; });
    if (offers.some(function (o) { return acceptableOffer_(o, d); })) return;
    var recent = A.jobs.some(function (j) { return j.dealId === d.id && str_(j.kind) === 'recovery' && Date.now() - tms_(j.created) < days * 86400000; });
    if (recent) return;
    out.push({ dealId: d.id, title: dealTitle_(d), days: Math.floor((Date.now() - since) / 86400000), offers: offers.length,
      bestOffer: Math.max.apply(null, offers.map(function (o) { return Number(o.amount) || 0; }).concat([0])), askingPrice: Number(d.askingPrice) || 0, rep: str_(d.rep) });
  });
  return out;
}

/** Queues a distribution without the interactive confirmation (used by automatic recovery). */
function autoDistribute_(dealId, audience, kind, who) {
  var deal = getDealRow_(dealId);
  var res = resolveAudience_(deal, audience, readTable_(SHEET.INVESTORS).rows, readTable_(SHEET.LOG).rows);
  if (!res.included.length) return null;
  var token = Utilities.getUuid();
  CacheService.getScriptCache().put('dist_' + token, JSON.stringify({
    kind: kind, dealId: dealId, audience: audience, ids: res.included.map(function (i) { return i.id; }),
    waves: res.included.map(function (i) { return i._wave || 1; }), scores: res.included.map(function (i) { return i._score === undefined ? '' : i._score; }),
    mode: isTestMode_() ? 'TEST' : 'LIVE', user: who
  }), 900);
  return confirmDistribution_(token, 'SEND', true);
}

// ---------- investor reactivation ----------

function reactivationCandidates_(A, stats) {
  var days = Number(getSettings_().REACTIVATE_DAYS) || 90;
  var contacted = {};
  A.fus.forEach(function (f) { if (str_(f.key).indexOf('reactivate|') === 0 && Date.now() - tms_(f.sentAt) < days * 86400000) contacted[f.investorId] = true; });
  return A.invs.filter(function (inv) {
    if ((str_(inv.status) || 'Active') !== 'Active' || bool_(inv.optOut) || !isEmail_(inv.email) || contacted[inv.id]) return false;
    var s = stats[inv.id] || {};
    if ((s.dealsReceived || 0) < 2) return false;
    if (Date.now() - tms_(inv.dateAdded) < 30 * 86400000) return false;
    return !s.lastActivity || Date.now() - tms_(s.lastActivity) > days * 86400000;
  }).map(function (inv) {
    var s = stats[inv.id];
    return { id: inv.id, name: investorName_(inv), email: lc_(inv.email), tier: str_(inv.tier), dealsReceived: s.dealsReceived, lastActivity: s.lastActivity || '', markets: str_(inv.markets) };
  });
}

function reactivationEmail_(inv, settings) {
  var B = BRAND, company = str_(settings.COMPANY_NAME) || APP_NAME, reply = replyTo_();
  var mk = list_(inv.markets).slice(0, 3).join(', ');
  var form = str_(settings.BUYER_FORM_URL);
  var yes = mailto_(reply, 'STILL BUYING - ' + (inv.id || ''), 'Yes, keep sending me deals.\n\nMy current buy box (areas, property types, price range):\n\n');
  var pause = mailto_(reply, 'UNSUBSCRIBE', 'Please pause my deal emails. Investor ref: ' + (inv.id || ''));
  var subject = 'Still buying' + (mk ? ' in ' + mk : '') + '? Update your buy box';
  var html = '<!DOCTYPE html><html><body style="margin:0;background:#E9EDEA;">{{TEST_BANNER}}<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fff;">' +
    '<tr><td style="background:' + B.black + ';padding:20px 28px;border-bottom:3px solid ' + B.accent + ';font-family:' + B.serif + ';font-size:22px;color:#fff;">SameDay<span style="color:' + B.accentSoft + ';">Investments</span></td></tr>' +
    '<tr><td style="padding:26px 28px;font-family:' + B.sans + ';font-size:15px;line-height:1.65;color:' + B.text + ';"><p style="margin:0 0 14px;">Hi {{FIRST_NAME}},</p>' +
    '<p style="margin:0 0 14px;">We\'ve been sending you off-market deals and want to make sure they\'re the right ones. Are you still buying' + (mk ? ' in ' + esc_(mk) : '') + '?</p>' +
    '<p style="margin:0 0 18px;">Update your buy box and we\'ll only send properties that fit — and you\'ll see them before our wider list.</p>' +
    '<p style="margin:0 0 8px;">' + (form ? button_(form, 'UPDATE MY BUY BOX', B.accent, '#FFFFFF', B.accent, true) + '&nbsp; ' : '') + button_(yes, "YES, I'M STILL BUYING", form ? '#FFFFFF' : B.accent, form ? B.green : '#FFFFFF', form ? B.green : B.accent, true) + '</p>' +
    '<p style="margin:14px 0 0;font-size:13px;color:' + B.muted + ';">Not buying right now? <a href="' + pause + '" style="color:' + B.muted + ';">Pause my deal emails</a>.</p></td></tr>' +
    '<tr><td style="background:' + B.black + ';padding:16px 28px;font-family:' + B.sans + ';font-size:11px;color:#8E9A94;">' + esc_(company) + (settings.COMPANY_ADDRESS ? ' · ' + esc_(settings.COMPANY_ADDRESS) : '') + '</td></tr></table></td></tr></table></body></html>';
  var text = 'Hi {{FIRST_NAME}},\n\nAre you still buying' + (mk ? ' in ' + mk : '') + '? Reply with your current buy box (areas, property types, price range)' + (form ? ' or update it here: ' + form : '') + '.\n\nNot buying right now? Reply UNSUBSCRIBE.\n\n' + company + (settings.COMPANY_ADDRESS ? '\n' + settings.COMPANY_ADDRESS : '');
  return { subject: subject, html: html, text: text };
}

// ---------- nightly automation ----------

/** Trigger entry (2 AM): heat scores, automatic tier changes, automatic dead-deal recovery. */
function runNightly() {
  return withLock_(function () {
    var s = getSettings_(), A = loadAll_(), stats = buyerStats_(A), out = { tiers: 0, recovered: 0 };
    writeHeatColumn_(A, stats);
    if (bool_(s.AUTO_TIER_ON)) out.tiers = applyTierPlan_(tierPlan_(A, stats));
    if (bool_(s.RECOVERY_AUTO)) {
      recoveryCandidates_(A).forEach(function (c) {
        try { if (autoDistribute_(c.dealId, { mode: 'recovery' }, 'recovery', 'Automatic recovery')) out.recovered++; } catch (e) { /* skip deal */ }
      });
    }
    try { out.listCleaning = cleanList_(); } catch (e) { out.listCleaning = { error: String(e.message || e) }; }
    setSetting_('LAST_NIGHTLY_RUN', new Date().toISOString());
    return out;
  });
}

// ---------- client API ----------

function getCeoDashboard(days) {
  requireRole_('Viewer');
  days = Number(days) || 90;
  var A = loadAll_(), since = Date.now() - days * 86400000, stats = buyerStats_(A);
  var deals = A.deals.map(function (d) { var c = cleanDealRow_(d); c._raw = d; return c; });
  var inRange = function (v) { return tms_(v) >= since; };
  var distributed = deals.filter(function (d) { return inRange(d._raw.firstDistributed || d._raw.lastDistributed); });
  var closed = deals.filter(function (d) { return d.stage === 'Closed' && inRange(d._raw.soldDate); });
  var contracted = distributed.filter(function (d) { return d.stageIndex >= 5 && d.stage !== 'Dead Deal'; });
  var distIds = {}; distributed.forEach(function (d) { distIds[d.id] = true; });
  var offersOnDist = A.offers.filter(function (o) { return distIds[o.dealId]; });
  var daysToBuyer = deals.filter(function (d) { return d._raw.buyerSelectedOn && inRange(d._raw.buyerSelectedOn); }).map(function (d) {
    return (tms_(d._raw.buyerSelectedOn) - (tms_(d._raw.firstDistributed) || tms_(d._raw.created))) / 86400000;
  }).filter(function (x) { return x >= 0; });
  var fees = closed.map(function (d) { return dealFee_(d._raw); }).filter(function (x) { return x > 0; });
  var sentPairs = {}, respPairs = {}, interestPairs = {};
  A.log.forEach(function (l) { if (l.mode === 'LIVE' && l.status === 'Sent' && inRange(l.sentAt)) sentPairs[l.dealId + '|' + l.investorId] = true; });
  A.resp.forEach(function (r) {
    var k = r.dealId + '|' + r.investorId;
    if (sentPairs[k]) respPairs[k] = true;
    if ((r.type === 'Interested' || r.type === 'Offer') && inRange(r.received)) interestPairs[k] = true;
  });
  A.offers.forEach(function (o) { if (inRange(o.received)) interestPairs[o.dealId + '|' + o.investorId] = true; });
  var byKey = function (fn) {
    var m = {};
    closed.forEach(function (d) { var k = fn(d) || 'Unassigned'; m[k] = m[k] || { name: k, deals: 0, revenue: 0 }; m[k].deals++; m[k].revenue += dealFee_(d._raw); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.revenue - a.revenue; });
  };
  var months = [];
  for (var i = 5; i >= 0; i--) {
    var dt = new Date(); dt.setDate(1); dt.setMonth(dt.getMonth() - i);
    var key = fmtDate_(dt, 'yyyy-MM');
    var md = deals.filter(function (d) { return d.stage === 'Closed' && fmtDate_(asDate_(d._raw.soldDate) || new Date(0), 'yyyy-MM') === key; });
    months.push({ name: fmtDate_(dt, 'MMM yyyy'), deals: md.length, revenue: md.reduce(function (t, d) { return t + dealFee_(d._raw); }, 0) });
  }
  var stuckDays = Number(getSettings_().FU_STUCK_DAYS) || 7;
  var stale = deals.filter(function (d) { return ['Closed', 'Dead Deal'].indexOf(d.stage) === -1; }).map(function (d) {
    return { id: d.id, title: d.title, stage: d.stage, rep: d.rep, days: Math.floor((Date.now() - dealLastActivity_(d._raw, A)) / 86400000) };
  }).filter(function (x) { return x.days >= stuckDays; }).sort(function (a, b) { return b.days - a.days; });
  var top = A.invs.map(function (inv) { var s = stats[inv.id]; return { id: inv.id, name: investorName_(inv), tier: str_(inv.tier), heat: s.heat, closed: s.closed, offers: s.offers, responseRate: s.responseRate, closeRate: s.closeRate }; })
    .filter(function (x) { return x.heat > 0 || x.closed > 0; }).sort(function (a, b) { return b.closed - a.closed || b.heat - a.heat; }).slice(0, 10);
  var stages = {};
  deals.forEach(function (d) { stages[d.stage] = (stages[d.stage] || 0) + 1; });
  return toClient_({
    days: days,
    kpi: {
      dealsDistributed: distributed.length,
      avgOffersPerDeal: distributed.length ? Math.round((offersOnDist.length / distributed.length) * 10) / 10 : 0,
      avgDaysToBuyer: daysToBuyer.length ? Math.round(avg_(daysToBuyer) * 10) / 10 : null,
      avgFee: fees.length ? Math.round(avg_(fees)) : null,
      revenue: fees.reduce(function (t, x) { return t + x; }, 0),
      closedDeals: closed.length,
      distToContract: pct_(contracted.length, distributed.length),
      responseRate: pct_(Object.keys(respPairs).length, Object.keys(sentPairs).length),
      buyerToClosing: pct_(closed.length, Object.keys(interestPairs).length),
      activeDeals: deals.filter(function (d) { return d.status === 'Available'; }).length,
      underContract: deals.filter(function (d) { return d.stageIndex >= 5 && d.stageIndex <= 8; }).length
    },
    byMarket: byKey(function (d) { return marketOf_(d._raw); }),
    byRep: byKey(function (d) { return str_(d.rep).replace(/\s*<[^>]+>/, ''); }),
    months: months,
    topInvestors: top,
    stale: stale.slice(0, 15),
    stages: PIPELINE_STAGES.map(function (st) { return { stage: st, count: stages[st] || 0 }; })
  });
}

function getDistributionAnalytics() {
  requireRole_('Viewer');
  var A = loadAll_(), comp = competitionMap_(A);
  var rows = A.deals.filter(function (d) { return tms_(d.firstDistributed) || Number(d.timesDistributed); }).map(function (d) {
    var sent = A.log.filter(function (l) { return l.dealId === d.id && l.mode === 'LIVE' && l.status === 'Sent'; });
    var recv = {}, firstSent = Infinity;
    sent.forEach(function (l) { recv[l.investorId] = true; firstSent = Math.min(firstSent, tms_(l.sentAt) || Infinity); });
    var rs = A.resp.filter(function (r) { return r.dealId === d.id; });
    var responded = {}, interested = {}, passes = {}, firstResp = Infinity;
    rs.forEach(function (r) {
      responded[r.investorId || r.investorEmail] = true;
      firstResp = Math.min(firstResp, tms_(r.received) || Infinity);
      if (r.type === 'Interested' || r.type === 'Offer') interested[r.investorId || r.investorEmail] = true;
      if (r.type === 'Not Interested') { var why = str_(r.passReason) || 'Other'; passes[why] = (passes[why] || 0) + 1; }
    });
    var offers = A.offers.filter(function (o) { return o.dealId === d.id; });
    var waves = {};
    sent.forEach(function (l) { var w = Number(l.wave) || 1; waves[w] = (waves[w] || 0) + 1; });
    var c = cleanDealRow_(d);
    return {
      id: d.id, title: dealTitle_(d), stage: c.stage, market: marketOf_(d), received: Object.keys(recv).length, responded: Object.keys(responded).length,
      responseRate: pct_(Object.keys(responded).length, Object.keys(recv).length), interested: Object.keys(interested).length, offers: offers.length,
      bestOffer: Math.max.apply(null, offers.map(function (o) { return Number(o.amount) || 0; }).concat([0])), competition: comp[d.id] || 0,
      passes: passes, passTotal: Object.keys(passes).reduce(function (t, k) { return t + passes[k]; }, 0),
      hoursToFirstResponse: firstSent < Infinity && firstResp < Infinity && firstResp >= firstSent ? Math.round((firstResp - firstSent) / 3600000) : null,
      waves: waves, lastDistributed: d.lastDistributed
    };
  }).sort(function (a, b) { return tms_(b.lastDistributed) - tms_(a.lastDistributed); });
  var reasons = {};
  A.resp.forEach(function (r) { if (r.type === 'Not Interested') { var k = str_(r.passReason) || 'Other'; reasons[k] = (reasons[k] || 0) + 1; } });
  var tot = function (k) { return rows.reduce(function (t, r) { return t + r[k]; }, 0); };
  return toClient_({
    deals: rows,
    totals: { received: tot('received'), responded: tot('responded'), interested: tot('interested'), offers: tot('offers'), passes: tot('passTotal'), responseRate: pct_(tot('responded'), tot('received')) },
    passReasons: PASS_REASONS.map(function (k) { return { reason: k, count: reasons[k] || 0 }; }),
    note: 'Opens and clicks are not tracked: the app is private to your Google account, so it cannot host the public tracking link those require. Received, responded, interested, offers and passes are exact.'
  });
}

/** One buyer's full picture: heat, closing performance and every deal sent + how they responded. */
function getInvestorProfile(investorId) {
  requireRole_('Viewer');
  var A = loadAll_(), stats = buyerStats_(A);
  var inv = A.invs.filter(function (i) { return i.id === investorId; })[0];
  if (!inv) throw new Error('Buyer not found.');
  var deals = {};
  A.deals.forEach(function (d) { deals[d.id] = d; });
  var hist = {};
  var row = function (id) { return hist[id] || (hist[id] = { dealId: id, property: deals[id] ? dealTitle_(deals[id]) : id, sentAt: '', responses: [], offers: [], outcome: '' }); };
  A.log.forEach(function (l) { if (l.investorId === investorId && l.mode === 'LIVE' && l.status === 'Sent') row(l.dealId).sentAt = l.sentAt; });
  A.resp.forEach(function (r) { if (r.investorId === investorId && r.dealId) row(r.dealId).responses.push({ type: r.type, received: r.received, passReason: r.passReason, offerAmount: r.offerAmount }); });
  A.offers.forEach(function (o) { if (o.investorId === investorId) row(o.dealId).offers.push({ amount: o.amount, status: o.status, received: o.received }); });
  Object.keys(hist).forEach(function (id) {
    var d = deals[id], h = hist[id];
    if (d && str_(d.buyerInvestorId) === investorId) h.outcome = cleanDealRow_(d).stage === 'Closed' ? 'Bought it' : 'Selected buyer';
    else if (h.offers.length) h.outcome = 'Made offer';
    else if (h.responses.some(function (r) { return r.type === 'Not Interested'; })) h.outcome = 'Passed';
    else if (h.responses.length) h.outcome = 'Responded';
    else h.outcome = 'No response';
  });
  return toClient_({ investor: cleanInvestorRow_(inv), stats: stats[investorId], history: Object.keys(hist).map(function (k) { return hist[k]; }).sort(function (a, b) { return tms_(b.sentAt) - tms_(a.sentAt); }) });
}

function getTierCenter() {
  requireRole_('Viewer');
  var A = loadAll_(), stats = buyerStats_(A), s = getSettings_(), tiers = list_(s.TIERS);
  var active = A.invs.filter(function (i) { return (str_(i.status) || 'Active') === 'Active'; });
  var byTier = tiers.concat(['Unassigned']).map(function (t) {
    var members = active.filter(function (i) { return t === 'Unassigned' ? tiers.map(lc_).indexOf(lc_(i.tier)) === -1 : lc_(i.tier) === lc_(t); });
    return { tier: t, count: members.length, avgHeat: Math.round(avg_(members.map(function (i) { return stats[i.id].heat; }))),
      buyers: members.map(function (i) { return { id: i.id, name: investorName_(i), heat: stats[i.id].heat, closed: stats[i.id].closed, pof: pofStatus_(i), responseRate: stats[i.id].responseRate }; }).sort(function (a, b) { return b.heat - a.heat; }) };
  });
  var recent = A.invs.filter(function (i) { return tms_(i.tierChanged) > Date.now() - 60 * 86400000; }).map(function (i) { return { id: i.id, name: investorName_(i), tier: str_(i.tier), changed: i.tierChanged }; });
  var plan = tierPlan_(A, stats).map(function (p) { return { id: p.id, name: p.name, from: p.from, to: p.to, reason: p.reason, up: p.up }; });
  return toClient_({ tiers: byTier, plan: plan, recent: recent, auto: bool_(s.AUTO_TIER_ON), nightly: hasTrigger_('runNightly'), lastNightly: s.LAST_NIGHTLY_RUN || '',
    reactivation: reactivationCandidates_(A, stats), recovery: recoveryCandidates_(A) });
}

function runTierUpgradesNow() {
  requireRole_('Rep');
  return withLock_(function () {
    var A = loadAll_(), stats = buyerStats_(A);
    writeHeatColumn_(A, stats);
    var n = applyTierPlan_(tierPlan_(A, stats));
    var c = getTierCenter(); c.applied = n;
    return c;
  });
}

/** Sends the re-engagement email to selected inactive buyers (LIVE needs typed SEND). */
function launchReactivation(ids, typed) {
  requireRole_('Rep');
  var test = isTestMode_();
  if (!test && String(typed || '').trim().toUpperCase() !== 'SEND') throw new Error('Type SEND to email these buyers.');
  return withLock_(function () {
    var s = getSettings_(), testTo = str_(s.TEST_EMAIL) || currentUser_(), maxTest = parseInt(s.TEST_MODE_MAX_EMAILS, 10) || 3;
    var A = loadAll_(), stats = buyerStats_(A);
    var allowed = {};
    reactivationCandidates_(A, stats).forEach(function (c) { allowed[c.id] = true; });
    var log = [], sent = 0, quota = remainingQuota_(); if (quota < 0) quota = 1e9;
    A.invs.forEach(function (inv) {
      if (ids.indexOf(inv.id) === -1 || !allowed[inv.id] || quota <= 0) return;
      var e = reactivationEmail_(inv, s);
      var to = test ? testTo : lc_(inv.email);
      var row = { id: shortId_('F-'), key: 'reactivate|' + inv.id + '|' + fmtDate_(new Date(), 'yyyyMMdd'), type: 'Reactivation', dealId: '', property: '', investorId: inv.id, investorName: investorName_(inv), to: to, channel: 'Email to buyer', subject: e.subject, sentAt: new Date(), status: test ? 'Test' : 'Sent', mode: test ? 'TEST' : 'LIVE' };
      if (test && sent >= maxTest) { row.status = 'Simulated'; log.push(row); return; }
      try {
        sendOne_(to, (test ? '[TEST] ' : '') + e.subject, personalize_(e.text, inv, test ? testBanner_(inv, false) : '', false), personalize_(e.html, inv, test ? testBanner_(inv, true) : '', true), null, s);
        sent++; quota--;
      } catch (err) { row.status = 'Failed: ' + String(err.message || err).slice(0, 120); }
      log.push(row);
    });
    appendObjects_(SHEET.FOLLOWUPS, log);
    var c = getTierCenter(); c.reactivated = log.length; c.sent = sent;
    return c;
  });
}

function getMarketReport() {
  requireRole_('Viewer');
  var A = loadAll_(), stats = buyerStats_(A), s = getSettings_();
  var names = list_(s.MARKETS);
  A.deals.forEach(function (d) { var m = marketOf_(d); if (m !== 'Unassigned' && names.map(lc_).indexOf(lc_(m)) === -1) names.push(m); });
  var active = A.invs.filter(function (i) { return (str_(i.status) || 'Active') === 'Active' && !bool_(i.optOut); });
  var rows = names.map(function (m) {
    var lm = lc_(m);
    var buyers = active.filter(function (i) { return list_(i.markets).some(function (x) { return lc_(x) === lm || lc_(x).indexOf(lm) > -1 || lm.indexOf(lc_(x)) > -1; }) || lc_(i.purchases).indexOf(lm) > -1; });
    var deals = A.deals.filter(function (d) { return lc_(marketOf_(d)) === lm || lc_(d.city) === lm; }).map(function (d) { var c = cleanDealRow_(d); c._raw = d; return c; });
    var closed = deals.filter(function (d) { return d.stage === 'Closed'; });
    var fees = closed.map(function (d) { return dealFee_(d._raw); }).filter(function (x) { return x > 0; });
    var land = buyers.filter(function (i) { return /develop|builder/i.test(i.categories) || /land|lot/i.test(i.propertyTypes); });
    return {
      market: m, buyers: buyers.length, landBuyers: land.length, verified: buyers.filter(function (i) { return pofStatus_(i) === 'Verified'; }).length,
      activeDeals: deals.filter(function (d) { return d.status === 'Available'; }).length, underContract: deals.filter(function (d) { return d.stageIndex >= 5 && d.stageIndex <= 8; }).length,
      closed: closed.length, revenue: fees.reduce(function (t, x) { return t + x; }, 0), avgFee: fees.length ? Math.round(avg_(fees)) : null,
      topBuyers: buyers.map(function (i) { return { id: i.id, name: investorName_(i), heat: stats[i.id].heat }; }).sort(function (a, b) { return b.heat - a.heat; }).slice(0, 5)
    };
  });
  return toClient_({ markets: rows });
}

/** Builders, developers and land buyers, ranked by land purchases — and who's buying where. */
function getLandBuyers() {
  requireRole_('Viewer');
  var A = loadAll_(), stats = buyerStats_(A);
  var landClosed = {};
  A.deals.forEach(function (d) { if (isLandDeal_(d) && cleanDealRow_(d).stage === 'Closed' && d.buyerInvestorId) landClosed[d.buyerInvestorId] = (landClosed[d.buyerInvestorId] || 0) + 1; });
  var activity = {};
  var buyers = A.invs.filter(function (i) { return str_(i.status) !== 'Inactive'; }).map(function (inv) {
    var entries = String(inv.purchases || '').split(/;\s*/).filter(function (x) { return /\blots?\b|\bland\b|acre|vacant|parcel|· land/i.test(x); });
    var cities = {};
    entries.forEach(function (e) { var m = e.match(/,\s*([^,—]+?)\s*—/); var c = m ? titleCase_(m[1]) : ''; if (c) { cities[c] = (cities[c] || 0) + 1; (activity[c] = activity[c] || {})[inv.id] = ((activity[c] || {})[inv.id] || 0) + 1; } });
    var isDev = /develop|builder|construction/i.test(inv.categories) || /land|lot/i.test(inv.propertyTypes);
    var landBuys = entries.length + (landClosed[inv.id] || 0);
    return { id: inv.id, name: investorName_(inv), company: str_(inv.company), email: str_(inv.email), status: str_(inv.status), tier: str_(inv.tier), categories: str_(inv.categories),
      markets: str_(inv.markets), acres: (inv.minAcres || inv.maxAcres) ? (Number(inv.minAcres) || 0) + '–' + (Number(inv.maxAcres) || 'any') + ' ac' : '', landBuys: landBuys,
      boughtFromUs: landClosed[inv.id] || 0, cities: cities, heat: stats[inv.id].heat, isDev: isDev };
  }).filter(function (b) { return b.isDev || b.landBuys > 0; }).sort(function (a, b) { return b.landBuys - a.landBuys || b.heat - a.heat; });
  var byId = {};
  buyers.forEach(function (b) { byId[b.id] = b; });
  var builderActivity = Object.keys(activity).map(function (city) {
    var list = Object.keys(activity[city]).map(function (id) { return { id: id, name: byId[id] ? byId[id].name : id, lots: activity[city][id] }; }).sort(function (a, b) { return b.lots - a.lots; });
    return { market: city, lots: list.reduce(function (t, x) { return t + x.lots; }, 0), builders: list };
  }).sort(function (a, b) { return b.lots - a.lots; });
  return toClient_({ buyers: buyers, builderActivity: builderActivity });
}

function enableNightly() {
  requireRole_('Owner');
  deleteTriggers_('runNightly');
  ScriptApp.newTrigger('runNightly').timeBased().everyDays(1).atHour(2).create();
  return getTierCenter();
}

function disableNightly() {
  requireRole_('Owner');
  deleteTriggers_('runNightly');
  return getTierCenter();
}


// ================= Auth.gs =================
/**
 * Auth.gs — team permission controls.
 *
 * Roles
 *   Owner  — everything, including Settings, going live, the DealMachine key, schedules, deleting buyers
 *   Rep    — day-to-day work: deals, buyers, distributions, offers, verification, follow-ups
 *   Viewer — read-only (dashboards, reports, pipeline)
 *
 * Single-user mode (TEAM_MEMBERS blank): the account that deployed the app is the Owner.
 * Team mode: list members in Settings → Team ("email: Role"). The deploying account is always Owner.
 * People must be identifiable: deploy the web app with "Who has access: Anyone within <your
 * Google Workspace domain>" (Google only reveals a visitor's email to apps in the same Workspace).
 * Background jobs (triggers) are not affected by roles.
 */

var ROLE_RANK = { Viewer: 1, Rep: 2, Owner: 3 };

function teamMembers_() {
  var out = {};
  String(getSettings_().TEAM_MEMBERS || '').split(/[\n;]+/).forEach(function (line) {
    var m = line.match(/([^\s:,<>]+@[^\s:,<>]+)\s*[:,\-]?\s*(owner|rep|viewer)?/i);
    if (!m) return;
    var role = m[2] ? m[2].charAt(0).toUpperCase() + m[2].slice(1).toLowerCase() : 'Rep';
    out[m[1].toLowerCase()] = role;
  });
  return out;
}

function ownerEmail_() {
  try { return lc_(Session.getEffectiveUser().getEmail()); } catch (e) { return ''; }
}

/** The signed-in person's role, or '' if they aren't allowed in. */
function role_() {
  var team = teamMembers_();
  var me = '';
  try { me = lc_(Session.getActiveUser().getEmail()); } catch (e) { me = ''; }
  if (!Object.keys(team).length) return 'Owner'; // single-user mode
  if (me && me === ownerEmail_()) return 'Owner';
  if (!me) return '';
  return team[me] || '';
}

function requireRole_(min) {
  var r = role_();
  if (!r) throw new Error('Your Google account isn\'t on the SameDayInvestments team. Ask the owner to add you in Settings → Team.');
  if (ROLE_RANK[r] < ROLE_RANK[min]) throw new Error('Your role (' + r + ') can\'t do this — it needs ' + min + ' access.');
  return r;
}

/** Who am I? (shown in the sidebar) */
function whoAmI() {
  var me = '';
  try { me = lc_(Session.getActiveUser().getEmail()); } catch (e) { me = ''; }
  return { email: me || currentUser_(), role: role_(), teamMode: Object.keys(teamMembers_()).length > 0 };
}


// ================= FollowUps.gs =================
/**
 * FollowUps.gs — Automatic Buyer Follow-Ups.
 *
 * Runs every 2 hours during business hours (8 AM–8 PM). Each rule fires once per buyer/deal
 * (tracked in the "Follow-Ups" sheet) so nobody gets spammed:
 *   Buyer emails
 *     noresp   — matched buyer received the deal, no response after FU_NORESP_HOURS
 *     offer    — buyer said Interested, no offer after FU_OFFER_HOURS
 *     pof      — offer without verified proof of funds (up to 3 reminders, 48h apart)
 *     deadline — offer deadline within 24h, interested buyers without an offer
 *     emd      — buyer selected 2+ days ago, EMD not received
 *     closing  — closing within FU_CLOSING_DAYS
 *   Rep alerts (one digest email per rep)
 *     quiet    — interested buyer / selected buyer silent FU_QUIET_DAYS
 *     stuck    — deal unchanged in its stage FU_STUCK_DAYS
 *     closing / emd — heads-up for the rep
 * Opted-out buyers are never emailed. In TEST mode buyer emails go to TEST_EMAIL.
 */

var FU_TYPES = {
  noresp: 'No response',
  offer: 'Offer reminder',
  pof: 'Proof of funds',
  deadline: 'Offer deadline',
  emd: 'EMD reminder',
  closing: 'Closing reminder',
  quiet: 'Buyer went quiet',
  stuck: 'Deal stuck',
  deadlinepassed: 'Offer deadline passed',
  recovery: 'Needs recovery'
};

function hoursSince_(v) { var d = asDate_(v); return d ? (Date.now() - d.getTime()) / 3600000 : Infinity; }

function repEmail_(deal) {
  var r = str_(deal && deal.rep);
  var m = r.match(/<([^>]+)>/);
  var e = m ? m[1] : r;
  if (isEmail_(e)) return lc_(e);
  var reps = list_(getSettings_().REPS);
  var hit = reps.filter(function (x) { return lc_(x).indexOf(lc_(r)) === 0 && r; })[0];
  if (hit) { var mm = hit.match(/<([^>]+)>/); if (mm && isEmail_(mm[1])) return lc_(mm[1]); }
  return replyTo_();
}

/** Works out every follow-up that is due right now (nothing is sent here). */
function planFollowUps_() {
  var s = getSettings_();
  var H = function (k, d) { var n = Number(s[k]); return isNaN(n) || s[k] === '' ? d : n; };
  var sent = {};
  readTable_(SHEET.FOLLOWUPS).rows.forEach(function (f) {
    if (f.status === 'Sent' || f.status === 'Test') sent[f.key] = f;
  });
  var invById = {};
  readTable_(SHEET.INVESTORS).rows.forEach(function (i) { invById[i.id] = i; });
  var deals = readTable_(SHEET.DEALS).rows.map(function (d) { var c = cleanDealRow_(d); c._raw = d; return c; });
  var respBy = {}, offerBy = {}, sentBy = {};
  readTable_(SHEET.RESPONSES).rows.forEach(function (r) { if (r.dealId && r.investorId) (respBy[r.dealId + '|' + r.investorId] = respBy[r.dealId + '|' + r.investorId] || []).push(r); });
  var offers = readTable_(SHEET.OFFERS).rows;
  offers.forEach(function (o) { if (o.investorId) (offerBy[o.dealId + '|' + o.investorId] = offerBy[o.dealId + '|' + o.investorId] || []).push(o); });
  readTable_(SHEET.LOG).rows.forEach(function (l) { if (l.mode === 'LIVE' && l.status === 'Sent') sentBy[l.dealId + '|' + l.investorId] = l; });
  var minScore = parseInt(s.MATCH_MIN_SCORE, 10) || 50;
  var plan = [];
  var canEmail = function (inv) { return inv && (str_(inv.status) || 'Active') === 'Active' && !bool_(inv.optOut) && isEmail_(inv.email); };
  var add = function (key, type, deal, inv, kind, detail) {
    if (sent[key]) return;
    plan.push({ key: key, type: type, kind: kind, dealId: deal.id, property: deal.title, investorId: inv ? inv.id : '', investorName: inv ? investorName_(inv) : '', to: kind === 'buyer' ? lc_(inv.email) : repEmail_(deal), detail: detail || '' });
  };

  deals.forEach(function (d) {
    if (['Closed', 'Dead Deal'].indexOf(d.stage) > -1) return;
    var idx = d.stageIndex;
    var ctxM = null;

    // noresp — matched buyers who got it but never responded
    if (d.status === 'Available' && idx >= 1 && idx <= 4) {
      Object.keys(sentBy).forEach(function (k) {
        if (k.indexOf(d.id + '|') !== 0) return;
        var l = sentBy[k], inv = invById[l.investorId];
        if (!canEmail(inv) || respBy[k] || offerBy[k]) return;
        if (hoursSince_(l.sentAt) < H('FU_NORESP_HOURS', 48)) return;
        ctxM = ctxM || matchContext_(d.id);
        var m = matchInvestor_(inv, d._raw, ctxM);
        if (m.blockers.length || m.score < minScore) return;
        add('noresp|' + d.id + '|' + inv.id, 'noresp', d, inv, 'buyer', 'Match ' + m.score + ' · sent ' + fmtDate_(asDate_(l.sentAt), 'MMM d'));
      });
    }

    // offer reminders + offer deadline
    var deadline = asDate_(d.offerDeadline);
    Object.keys(respBy).forEach(function (k) {
      if (k.indexOf(d.id + '|') !== 0 || d.status !== 'Available') return;
      var inv = invById[k.split('|')[1]];
      var interested = respBy[k].filter(function (r) { return r.type === 'Interested'; });
      if (!interested.length || offerBy[k] || !canEmail(inv)) return;
      if (hoursSince_(interested[interested.length - 1].received) >= H('FU_OFFER_HOURS', 24)) add('offer|' + d.id + '|' + inv.id, 'offer', d, inv, 'buyer', 'Interested ' + fmtDate_(asDate_(interested[0].received), 'MMM d'));
      if (deadline && deadline.getTime() > Date.now() && deadline.getTime() - Date.now() <= 24 * 3600000) add('deadline|' + d.id + '|' + inv.id, 'deadline', d, inv, 'buyer', 'Deadline ' + fmtDate_(deadline, 'MMM d h:mm a'));
    });

    // quiet buyers → rep alert
    var engaged = {};
    Object.keys(respBy).forEach(function (k) { if (k.indexOf(d.id + '|') === 0 && respBy[k].some(function (r) { return r.type === 'Interested' || r.type === 'Offer'; })) engaged[k] = true; });
    Object.keys(offerBy).forEach(function (k) { if (k.indexOf(d.id + '|') === 0 && offerBy[k].some(function (o) { return ACTIVE_OFFER.indexOf(o.status) > -1; })) engaged[k] = true; });
    if (d.buyerInvestorId) engaged[d.id + '|' + d.buyerInvestorId] = true;
    Object.keys(engaged).forEach(function (k) {
      var inv = invById[k.split('|')[1]];
      if (!inv) return;
      var last = 0;
      (respBy[k] || []).forEach(function (r) { var t = asDate_(r.received); if (t) last = Math.max(last, t.getTime()); });
      (offerBy[k] || []).forEach(function (o) { [o.received, o.updated].forEach(function (v) { var t = asDate_(v); if (t) last = Math.max(last, t.getTime()); }); });
      if (!last) return;
      var days = (Date.now() - last) / 86400000;
      if (days >= H('FU_QUIET_DAYS', 3)) add('quiet|' + d.id + '|' + inv.id + '|' + fmtDate_(new Date(last)), 'quiet', d, inv, 'rep', investorName_(inv) + ' silent ' + Math.floor(days) + ' days');
    });

    // EMD + closing
    if (idx >= 5 && idx <= 8) {
      var buyer = invById[str_(d.buyerInvestorId)];
      if (idx <= 6 && !d.emdReceived && hoursSince_(d._raw.stageUpdated) >= 48) {
        if (canEmail(buyer)) add('emd|' + d.id, 'emd', d, buyer, 'buyer', 'EMD ' + (d.emdAmount ? money_(d.emdAmount) : '') + ' not received');
        add('emdrep|' + d.id, 'emd', d, buyer, 'rep', 'EMD not received from ' + (buyer ? investorName_(buyer) : d.buyer || 'buyer'));
      }
      var close = parseDateLoose_(d.closingDate);
      if (close) {
        var daysTo = (close.getTime() - Date.now()) / 86400000;
        if (daysTo >= -1 && daysTo <= H('FU_CLOSING_DAYS', 3)) {
          if (canEmail(buyer)) add('closing|' + d.id + '|' + d.closingDate, 'closing', d, buyer, 'buyer', 'Closing ' + prettyDate_(d.closingDate));
          add('closingrep|' + d.id + '|' + d.closingDate, 'closing', d, buyer, 'rep', 'Closing ' + prettyDate_(d.closingDate) + (buyer ? ' with ' + investorName_(buyer) : ''));
        }
      }
    }

    // offer deadline passed → rep reviews offers
    if (deadline && deadline.getTime() <= Date.now() && Date.now() - deadline.getTime() < 7 * 86400000 && d.status === 'Available') {
      var nOff = offers.filter(function (o) { return o.dealId === d.id && ACTIVE_OFFER.indexOf(o.status) > -1; }).length;
      add('deadlinepassed|' + d.id + '|' + fmtDate_(deadline, 'yyyyMMddHHmm'), 'deadlinepassed', d, null, 'rep', nOff + ' offer' + (nOff === 1 ? '' : 's') + ' to review');
    }

    // stuck deals → rep
    if (d.stuck) add('stuck|' + d.id + '|' + fmtDate_(asDate_(d._raw.stageUpdated) || asDate_(d._raw.updated) || new Date()), 'stuck', d, null, 'rep', d.stage + ' for ' + d.daysInStage + ' days');
  });

  // dead-deal recovery suggestions → rep (automatic re-send happens nightly only if RECOVERY_AUTO)
  try {
    recoveryCandidates_({ deals: readTable_(SHEET.DEALS).rows, offers: offers, jobs: readTable_(SHEET.JOBS).rows }).forEach(function (c) {
      var d = deals.filter(function (x) { return x.id === c.dealId; })[0];
      if (d) add('recovery|' + c.dealId + '|' + fmtDate_(new Date(), 'yyyyMMdd').slice(0, 6) + Math.floor(new Date().getDate() / 7), 'recovery', d, null, 'rep', c.days + ' days, ' + (c.offers ? 'best offer ' + money_(c.bestOffer) : 'no offers') + ' — re-send to the next ring of buyers');
    });
  } catch (e) { /* optional */ }

  // proof of funds (per offer, up to 3 reminders 48h apart)
  offers.forEach(function (o) {
    if (['Received', 'Countered', 'Accepted', 'Under Contract'].indexOf(o.status) === -1) return;
    var inv = invById[o.investorId];
    if (!canEmail(inv)) return;
    var pof = pofStatus_(inv);
    if (pof === 'Verified' || pof === 'Expiring') return;
    if (hoursSince_(o.received) < H('FU_POF_HOURS', 24)) return;
    var prior = Object.keys(sent).filter(function (k) { return k.indexOf('pof|' + o.id + '|') === 0; }).map(function (k) { return sent[k]; });
    if (prior.length >= 3) return;
    if (prior.some(function (p) { return hoursSince_(p.sentAt) < 48; })) return;
    var d = deals.filter(function (x) { return x.id === o.dealId; })[0];
    if (!d || ['Closed', 'Dead Deal'].indexOf(d.stage) > -1) return;
    add('pof|' + o.id + '|' + (prior.length + 1), 'pof', d, inv, 'buyer', 'Offer ' + money_(o.amount) + ' · POF ' + pof);
  });
  return plan;
}

function fuEmail_(type, deal, inv, settings) {
  var B = BRAND, company = str_(settings.COMPANY_NAME) || APP_NAME, reply = replyTo_();
  var first = str_(inv && inv.firstName) || 'there';
  var title = deal.title || dealTitle_(deal);
  var price = money_(deal.askingPrice);
  var deadline = asDate_(deal.offerDeadline);
  var compN = Number(deal._competition) || 0;
  var compLine = compN >= 2 ? ' ' + compN + ' buyers are actively reviewing this one.' : '';
  var copy = {
    noresp: ['Still available: ' + title, 'Checking in on ' + title + ' (' + price + (deal.arv ? ', ARV ' + money_(deal.arv) : '') + '). It fits what you buy and it\'s still available.' + compLine + ' Want to take a look or make an offer?'],
    offer: ['Ready to make an offer on ' + title + '?', 'Thanks for your interest in ' + title + '. If it works for you, send your offer and we\'ll lock it up.' + compLine + (deadline ? ' Offers are due ' + fmtDate_(deadline, 'EEEE, MMM d \'at\' h:mm a') + '.' : '')],
    deadline: ['Offer deadline approaching: ' + title, 'Offers on ' + title + ' are due ' + (deadline ? fmtDate_(deadline, 'EEEE, MMM d \'at\' h:mm a') : 'soon') + '. If you want it, get your offer in now.'],
    pof: ['Proof of funds needed: ' + title, 'We received your offer on ' + title + ' — thank you. To keep it in consideration, please reply with proof of funds (bank statement or lender letter dated within the last 30 days).'],
    emd: ['EMD reminder: ' + title, 'Quick reminder to submit your earnest money deposit' + (deal.emdAmount ? ' of ' + money_(deal.emdAmount) : '') + ' for ' + title + ' so we can keep closing on track.'],
    closing: ['Closing reminder: ' + title + ' — ' + prettyDate_(deal.closingDate), 'Your closing on ' + title + ' is scheduled for ' + prettyDate_(deal.closingDate) + '. Please confirm funds and reach out with any questions.']
  }[type];
  var subject = copy[0] + ' [' + deal.id + ']';
  var ref = 'Deal: ' + deal.id + ' | Investor ref: ' + (inv ? inv.id : '');
  var offerLink = mailto_(reply, 'OFFER - ' + deal.id + ' - ' + str_(deal.address), 'My offer for ' + title + ' is: $\n\nProof of funds attached: Yes / No\n\n' + ref);
  var replyLink = mailto_(reply, 'Re: ' + deal.id + ' - ' + str_(deal.address), '\n\n' + ref);
  var cta = (type === 'noresp' || type === 'offer' || type === 'deadline') ? button_(offerLink, 'MAKE AN OFFER', B.accent, '#FFFFFF', B.accent, true) + '&nbsp; ' + button_(replyLink, 'REPLY', '#FFFFFF', B.green, B.green, true)
    : button_(replyLink, 'REPLY', B.accent, '#FFFFFF', B.accent, true);
  var html = '<!DOCTYPE html><html><body style="margin:0;background:#E9EDEA;">{{TEST_BANNER}}<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fff;">' +
    '<tr><td style="background:' + B.black + ';padding:20px 28px;border-bottom:3px solid ' + B.accent + ';font-family:' + B.serif + ';font-size:22px;color:#fff;">SameDay<span style="color:' + B.accentSoft + ';">Investments</span></td></tr>' +
    '<tr><td style="padding:26px 28px;font-family:' + B.sans + ';font-size:15px;line-height:1.65;color:' + B.text + ';">' +
    '<p style="margin:0 0 14px;">Hi ' + esc_(first) + ',</p><p style="margin:0 0 18px;">' + esc_(copy[1]) + '</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + B.paper + ';border-left:3px solid ' + B.accent + ';"><tr><td style="padding:14px 16px;font-size:14px;">' +
    '<b>' + esc_(title) + '</b><br><span style="color:' + B.muted + ';">' + esc_(deal.id) + (deal.propertyType ? ' · ' + esc_(deal.propertyType) : '') + ' · ' + esc_(price) + (deal.arv ? ' · ARV ' + esc_(money_(deal.arv)) : '') + '</span></td></tr></table>' +
    '<p style="margin:22px 0 6px;">' + cta + '</p>' +
    '<p style="margin:18px 0 0;color:' + B.muted + ';font-size:13px;">' + esc_(str_(settings.CONTACT_NAME) || company) + (settings.CONTACT_PHONE ? ' · ' + esc_(settings.CONTACT_PHONE) : '') + '</p></td></tr>' +
    '<tr><td style="background:' + B.black + ';padding:16px 28px;font-family:' + B.sans + ';font-size:11px;color:#8E9A94;">' + esc_(company) + (settings.COMPANY_ADDRESS ? ' · ' + esc_(settings.COMPANY_ADDRESS) : '') +
    ' &nbsp;·&nbsp; <a href="' + mailto_(reply, 'UNSUBSCRIBE', 'Please remove me. Investor ref: ' + (inv ? inv.id : '')) + '" style="color:' + B.accentSoft + ';">Unsubscribe</a></td></tr></table></td></tr></table></body></html>';
  var text = 'Hi ' + first + ',\n\n' + copy[1] + '\n\n' + title + ' — ' + deal.id + ' — ' + price + '\n\nReply to this email to respond.\n\n' + company + (settings.COMPANY_ADDRESS ? '\n' + settings.COMPANY_ADDRESS : '') + '\nTo unsubscribe, reply UNSUBSCRIBE.';
  return { subject: subject, html: html, text: text };
}

function sendRepDigest_(to, items, settings) {
  var url = '';
  try { url = ScriptApp.getService().getUrl(); } catch (e) { url = ''; }
  var rows = items.map(function (i) {
    return '<tr><td style="padding:8px 10px;border-bottom:1px solid #DDE5E0;"><b>' + esc_(FU_TYPES[i.type]) + '</b></td><td style="padding:8px 10px;border-bottom:1px solid #DDE5E0;">' + esc_(i.property) + ' <span style="color:#5F6B65">' + esc_(i.dealId) + '</span></td><td style="padding:8px 10px;border-bottom:1px solid #DDE5E0;">' + esc_(i.detail) + '</td></tr>';
  }).join('');
  var html = '<div style="font-family:Arial,sans-serif;max-width:680px"><div style="background:#0A0A0A;color:#fff;padding:16px 20px;font-family:Georgia,serif;font-size:19px">SameDay<span style="color:#7BC8A0">Investments</span> · Follow-up alerts</div>' +
    '<div style="padding:16px 20px;background:#fff"><p><b>' + items.length + ' item' + (items.length === 1 ? '' : 's') + '</b> need attention so no buyer slips through the cracks:</p><table style="width:100%;border-collapse:collapse;font-size:13px">' + rows + '</table>' +
    (url ? '<p style="margin-top:16px"><a href="' + esc_(url) + '" style="background:#0B2E21;color:#fff;padding:10px 16px;text-decoration:none;display:inline-block">Open Follow-Up Center</a></p>' : '') + '</div></div>';
  GmailApp.sendEmail(to, 'Follow-up alerts: ' + items.length + ' item' + (items.length === 1 ? '' : 's') + ' need attention', items.map(function (i) { return FU_TYPES[i.type] + ' — ' + i.property + ' — ' + i.detail; }).join('\n'),
    { htmlBody: html, name: str_(settings.SENDER_NAME) || APP_NAME });
}

/** Sends everything that's due. Caller holds the lock. */
function runFollowUps_(force) {
  var s = getSettings_();
  if (!bool_(s.FU_ON) && !force) return { sent: 0, alerts: 0, skipped: 'Follow-ups are turned off.' };
  var hour = Number(fmtDate_(new Date(), 'H'));
  if (!force && (hour < 8 || hour >= 20)) return { sent: 0, alerts: 0, skipped: 'Outside business hours.' };
  var plan = planFollowUps_();
  var test = isTestMode_(), testTo = str_(s.TEST_EMAIL) || currentUser_();
  var invById = {}, dealById = {};
  readTable_(SHEET.INVESTORS).rows.forEach(function (i) { invById[i.id] = i; });
  var comp = competitionMap_({ resp: readTable_(SHEET.RESPONSES).rows, offers: readTable_(SHEET.OFFERS).rows });
  readTable_(SHEET.DEALS).rows.forEach(function (d) { var c = cleanDealRow_(d); c._competition = comp[c.id] || 0; dealById[c.id] = c; });
  var log = [], sentCount = 0, quota = remainingQuota_();
  if (quota < 0) quota = 1e9;
  var digests = {};
  plan.forEach(function (p) {
    if (p.kind === 'rep') { (digests[p.to] = digests[p.to] || []).push(p); return; }
    if (sentCount >= 40 || quota <= 1) return; // keep the rest for the next run
    var inv = invById[p.investorId], deal = dealById[p.dealId];
    var e = fuEmail_(p.type, deal, inv, s);
    var to = test ? testTo : p.to;
    var row = { id: shortId_('F-'), key: p.key, type: FU_TYPES[p.type], dealId: p.dealId, property: p.property, investorId: p.investorId, investorName: p.investorName, to: to, channel: 'Email to buyer', subject: e.subject, sentAt: new Date(), status: test ? 'Test' : 'Sent', mode: test ? 'TEST' : 'LIVE' };
    try {
      sendOne_(to, (test ? '[TEST] ' : '') + e.subject, personalize_(e.text, inv, test ? testBanner_(inv, false) : '', false), personalize_(e.html, inv, test ? testBanner_(inv, true) : '', true), null, s);
      sentCount++; quota--;
    } catch (err) { row.status = 'Failed: ' + String(err.message || err).slice(0, 120); }
    log.push(row);
  });
  var alerts = 0;
  Object.keys(digests).forEach(function (to) {
    var items = digests[to];
    var status = 'Sent';
    try { if (quota > 0) { sendRepDigest_(to, items, s); quota--; } else status = 'Failed: quota'; } catch (err) { status = 'Failed: ' + String(err.message || err).slice(0, 120); }
    items.forEach(function (p) {
      log.push({ id: shortId_('F-'), key: p.key, type: FU_TYPES[p.type], dealId: p.dealId, property: p.property, investorId: p.investorId, investorName: p.investorName, to: to, channel: 'Alert to rep', subject: p.detail, sentAt: new Date(), status: status, mode: test ? 'TEST' : 'LIVE' });
      alerts++;
    });
  });
  appendObjects_(SHEET.FOLLOWUPS, log);
  setSetting_('LAST_FOLLOWUP_RUN', new Date().toISOString());
  return { sent: sentCount, alerts: alerts, due: plan.length };
}

/** Trigger entry point (every 2 hours). */
function runFollowUps() {
  return withLock_(function () { return runFollowUps_(false); });
}

// ---------- client API ----------

function runFollowUpsNow() {
  requireRole_('Rep');
  var r = withLock_(function () { return runFollowUps_(true); });
  var c = getFollowUpCenter();
  c.run = r;
  return c;
}

function getFollowUpCenter() {
  requireRole_('Viewer');
  var s = getSettings_();
  var plan = planFollowUps_();
  var deals = listDeals();
  return toClient_({
    due: plan.map(function (p) { p.typeLabel = FU_TYPES[p.type]; return p; }),
    history: readTable_(SHEET.FOLLOWUPS).rows.slice(-150).reverse(),
    stuck: deals.filter(function (d) { return d.stuck; }),
    on: bool_(s.FU_ON),
    scheduled: hasTrigger_('runFollowUps'),
    lastRun: s.LAST_FOLLOWUP_RUN || ''
  });
}

function enableFollowUps() {
  requireRole_('Owner');
  deleteTriggers_('runFollowUps');
  ScriptApp.newTrigger('runFollowUps').timeBased().everyHours(2).create();
  setSetting_('FU_ON', 'TRUE');
  return getFollowUpCenter();
}

function disableFollowUps() {
  requireRole_('Owner');
  deleteTriggers_('runFollowUps');
  setSetting_('FU_ON', 'FALSE');
  return getFollowUpCenter();
}


// ================= Intake.gs =================
/**
 * Intake.gs — finds new buyers every day and queues them for review.
 *
 * Sources (each can be switched on/off in the app → New Buyers):
 *   1. Signup form   — your branded "VIP Buyers List" Google Form (instant + daily sweep)
 *   2. Sheet sync    — any Google Sheet you or a VA keep adding buyers to
 *   3. Cash buyers   — a public-records export (PropStream, BatchLeads, PropertyRadar, …)
 *                      grouped by owner; the buy box is built from what they actually bought
 *   4. Gmail         — people who email you asking to join your buyers list
 *
 * Every new buyer is added with Status = "Pending Review". Pending buyers never receive
 * deals until you approve them (which requires a valid email address).
 * Everything that happens is recorded in the "Buyer Intake Log" sheet.
 */

var INTAKE_SOURCES = {
  form: { label: 'Signup form', setting: 'INTAKE_FORM_ON' },
  sheet: { label: 'Google Sheet sync', setting: 'INTAKE_SHEET_ON' },
  cash: { label: 'Cash buyer (public records)', setting: 'INTAKE_CASH_ON' },
  gmail: { label: 'Gmail inquiry', setting: 'INTAKE_GMAIL_ON' },
  dealmachine: { label: 'DealMachine (recent sales)', setting: 'INTAKE_DM_ON' },
  county: { label: 'County records (Norfolk)', setting: 'INTAKE_COUNTY_ON' },
  watch: { label: 'Public records (Hampton Roads, Richmond, NC)', setting: 'INTAKE_WATCH_ON' },
  portfolio: { label: 'Investor database (public records)', setting: 'INTAKE_PORTFOLIO_ON' }
};

/** Apps Script stops a run after 6 minutes: everything budgets against one run clock. */
var _runStart = 0;
function runTimeLeft_() { return 330000 - (Date.now() - (_runStart || Date.now())); }

var BUYER_FORM_Q = {
  first: 'First name',
  last: 'Last name',
  company: 'Company / LLC',
  email: 'Email',
  phone: 'Mobile phone',
  markets: 'Markets you buy in',
  types: 'Property types',
  strategy: 'How do you invest?',
  min: 'Minimum purchase price',
  max: 'Maximum purchase price',
  buybox: 'Describe your buy box',
  funding: 'How do you fund purchases?',
  consent: 'Deal alerts'
};

// ---------- shared helpers ----------

function normKey_(s) { return lc_(s).replace(/[^a-z0-9]/g, ''); }

/** Identity for buyers without an email (public-records owners): name + mailing street. */
function ownerKey_(inv) {
  // Companies / LLCs are identified by name alone (public records often lack their mailing address)
  if (str_(inv.company) && ENTITY_RE.test(inv.company)) return 'co|' + normKey_(inv.company);
  var name = normKey_(str_(inv.company) || (str_(inv.firstName) + ' ' + str_(inv.lastName)));
  var addr = normKey_(String(inv.mailingAddress || '').split(',')[0]);
  return name && addr ? name + '|' + addr : '';
}

function titleCase_(s) {
  s = str_(s);
  if (s !== s.toUpperCase()) return s;
  return s.toLowerCase().replace(/\b([a-z])/g, function (m) { return m.toUpperCase(); })
    .replace(/\b(Llc|Lp|Llp|Ii|Iii|Iv)\b/g, function (m) { return m.toUpperCase(); });
}

function parseDateLoose_(v) {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  var s = str_(v), m;
  if ((m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/))) {
    var y = Number(m[3]); if (y < 100) y += 2000;
    return new Date(y, Number(m[1]) - 1, Number(m[2]));
  }
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  var d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

/** Maps any property-type wording to one of your configured property types. */
function normalizePropType_(raw) {
  var t = lc_(raw);
  if (!t) return '';
  var types = list_(getSettings_().PROPERTY_TYPES);
  var pick = function (re) { return types.filter(function (x) { return re.test(lc_(x)); })[0]; };
  var hit = null;
  if (/condo|town ?h|townhome|townhouse/.test(t)) hit = pick(/condo|town/);
  else if (/mobile|manufactured/.test(t)) hit = pick(/mobile|manufactured/);
  else if (/duplex|triplex|fourplex|quadplex|quad|2-4|2 ?- ?4 units|multi.{0,12}(2|3|4)\b/.test(t)) hit = pick(/2-4|\(2/);
  else if (/apartment|5\+|multi/.test(t)) hit = pick(/5\+|multi/);
  else if (/land|lot|vacant|acre/.test(t)) hit = pick(/land|lot/);
  else if (/mixed/.test(t)) hit = pick(/mixed/);
  else if (/commercial|retail|office|industrial|warehouse/.test(t)) hit = pick(/commercial/);
  else if (/sfr|single|residential|house|home|detached/.test(t)) hit = pick(/single/);
  return hit || titleCase_(raw);
}

/** Pulls a price range out of free text like "under $250k", "$100k-$300k", "up to 1.2M". */
function parsePriceRange_(text) {
  var t = String(text || '');
  var re = /\$\s?(\d[\d,]*(?:\.\d+)?)\s*([km])?\b|\b(\d+(?:\.\d+)?)\s*([km])\b/gi;
  var found = [], m;
  while ((m = re.exec(t))) {
    var n = parseFloat(String(m[1] || m[3]).replace(/,/g, ''));
    var suf = lc_(m[2] || m[4]);
    if (suf === 'k') n *= 1000;
    if (suf === 'm') n *= 1000000;
    if (n >= 10000 && n < 100000000) found.push({ n: n, at: m.index });
  }
  if (!found.length) return { min: '', max: '' };
  if (found.length > 1) {
    var ns = found.map(function (f) { return f.n; });
    return { min: Math.min.apply(null, ns), max: Math.max.apply(null, ns) };
  }
  var before = lc_(t.slice(Math.max(0, found[0].at - 25), found[0].at));
  if (/(over|above|min|at least|starting|from)\s*\$?\s*$/.test(before)) return { min: found[0].n, max: '' };
  return { min: '', max: found[0].n };
}

var STRATEGY_WORDS = [
  [/\bflip|rehab|fix (and|&|n) flip/i, 'Fix & Flip'],
  [/\brental|buy (and|&|n) hold|long[- ]term hold|cash ?flow/i, 'Buy & Hold'],
  [/\bbrrrr?\b/i, 'BRRRR'],
  [/\bcash buyer|all cash|pay cash|cash purchase/i, 'Cash Buyer'],
  [/\bwholesal/i, 'Wholesaler'],
  [/\bdevelop|new construction|build/i, 'Developer'],
  [/\blend(er|ing)\b|private money|hard money lender/i, 'Private Lender'],
  [/\bfund\b|institutional|portfolio/i, 'Hedge Fund / Institutional']
];
var TYPE_WORDS = /\b(sfrs?|single[- ]famil(y|ies)|condos?|townhouses?|townhomes?|(duplex|triplex|fourplex|quadplex)(es)?|multi[- ]?famil(y|ies)|apartments?|mobile homes?|manufactured|land|lots?|commercial|mixed[- ]use)\b/gi;

/** Picks categories mentioned in text, using your own category names where they exist. */
function strategiesIn_(text) {
  var mine = list_(getSettings_().CATEGORIES);
  var out = [];
  STRATEGY_WORDS.forEach(function (w) {
    if (!w[0].test(text)) return;
    var own = mine.filter(function (c) { return lc_(c) === lc_(w[1]); })[0];
    var name = own || w[1];
    if (out.indexOf(name) === -1) out.push(name);
  });
  return out;
}

function typesIn_(text) {
  var out = [];
  (String(text).match(TYPE_WORDS) || []).forEach(function (w) {
    var t = normalizePropType_(w);
    if (t && out.indexOf(t) === -1) out.push(t);
  });
  return out;
}

function marketsIn_(text) {
  var t = lc_(text);
  return list_(getSettings_().MARKETS).filter(function (m) { return t.indexOf(lc_(m)) > -1; });
}

// ---------- intake context ----------

var INTAKE_CTX_KEYS = ['id', 'email', 'phone', 'company', 'firstName', 'lastName', 'mailingAddress', 'status', 'notes', 'source',
  'purchases', 'purchaseCount', 'lastPurchase', 'lastPurchaseAddress', 'recordRef', 'badEmails'];

function intakeCtx_() {
  // Only the columns intake needs (reading whole big sheets is what made runs slow).
  var table = readCols_(SHEET.INVESTORS, INTAKE_CTX_KEYS);
  var ctx = { byEmail: {}, byKey: {}, refs: {}, pfKeys: {}, logs: [], adds: [], updates: {}, cur: null, supp: suppressionList_() };
  table.rows.forEach(function (r) {
    if (str_(r.email)) ctx.byEmail[lc_(r.email)] = r;
    var k = ownerKey_(r);
    if (k) ctx.byKey[k] = r;
    var m = str_(r.recordRef).match(/pf:([^\s|]+)/);
    if (m) ctx.pfKeys[m[1]] = true;   // investor database buyers already in the sheet
  });
  readCols_(SHEET.INTAKE, ['ref']).rows.forEach(function (l) {
    if (!l.ref) return;
    ctx.refs[l.ref] = true;
    String(l.ref).split(';').forEach(function (r) { if (r) ctx.refs[r] = true; }); // one buyer can cover several sales
  });
  return ctx;
}

/**
 * Adds one buyer (or records why not). Returns 'added' | 'updated' | 'duplicate' | 'skipped' | 'seen'.
 * ref: a stable reference for this record (form response id, message id, …) so nothing is processed twice.
 */
function addLead_(ctx, sourceLabel, lead, ref, details) {
  if (ref && ctx.refs[ref]) return 'seen';
  if (ref) ctx.refs[ref] = true;
  var cur = ctx.cur || (ctx.cur = { added: 0, updated: 0, duplicate: 0, skipped: 0 });
  var email = lc_(lead.email).replace(/^mailto:/, '');
  if (email && !isEmail_(email)) email = '';
  lead.email = email;
  var log = {
    id: shortId_('B-'), received: new Date(), source: sourceLabel, name: investorName_(lead) || '(no name)',
    email: email, phone: str_(lead.phone), result: '', investorId: '', details: str_(details).slice(0, 500), ref: ref || ''
  };
  var key = ownerKey_(lead);
  // the do-not-contact list: unsubscribed / bounced emails, and investors removed from public-records sources
  if ((email && ctx.supp && ctx.supp.emails[email]) || (!email && key && ctx.supp && ctx.supp.keys[key])) {
    log.result = 'Skipped — on the do-not-contact list (' + (ctx.supp.emails[email] || ctx.supp.keys[key]) + ')';
    ctx.logs.push(log); cur.skipped++;
    return 'skipped';
  }
  if (!email && !key) {
    log.result = 'Skipped — no email or mailing address';
    ctx.logs.push(log); cur.skipped++;
    return 'skipped';
  }
  if (!investorName_(lead) || investorName_(lead) === email) {
    if (!str_(lead.firstName) && !str_(lead.company) && email) lead.firstName = titleCase_(email.split('@')[0].split(/[._\-+]/)[0]);
  }
  var existing = (email && ctx.byEmail[email]) || (key && ctx.byKey[key]);
  if (existing) {
    log.investorId = existing.id;
    var f = {};
    if (lead.purchaseCount && Number(lead.purchaseCount) > (Number(existing.purchaseCount) || 0)) {
      f.purchases = lead.purchases; f.purchaseCount = lead.purchaseCount; f.lastPurchase = lead.lastPurchase;
      if (lead.lastPurchaseAddress) f.lastPurchaseAddress = lead.lastPurchaseAddress;
    }
    if (email && !str_(existing.email) && list_(existing.badEmails).indexOf(email) === -1) f.email = email;
    if (str_(lead.phone) && !str_(existing.phone)) f.phone = str_(lead.phone);
    if (Object.keys(f).length) {
      f.updated = new Date();
      if (existing._row) {
        var pending = ctx.updates[existing.id] || (ctx.updates[existing.id] = { row: existing._row, fields: {} });
        Object.keys(f).forEach(function (k) { pending.fields[k] = f[k]; });
      }
      // records created earlier in this same run are still in ctx.adds: just update them in place
      Object.keys(f).forEach(function (k) { existing[k] = f[k]; });
      if (f.email) ctx.byEmail[f.email] = existing;
      log.result = 'Updated existing buyer (' + Object.keys(f).filter(function (k) { return k !== 'updated'; }).join(', ') + ')';
      cur.updated++;
      ctx.logs.push(log);
      return 'updated';
    }
    log.result = 'Already in database';
    cur.duplicate++;
    ctx.logs.push(log);
    return 'duplicate';
  }
  var rec = normalizeInvestor_(lead);
  rec.status = PENDING_REVIEW;
  rec.id = nextId_('INVESTOR_SEQ', 'INV-', 5);
  rec.source = sourceLabel;
  rec.dateAdded = new Date();
  rec.updated = new Date();
  rec.dealsReceived = 0;
  rec.optOut = false;
  rec.mailingAddress = str_(lead.mailingAddress);
  rec.purchases = str_(lead.purchases);
  rec.purchaseCount = lead.purchaseCount || '';
  rec.lastPurchase = lead.lastPurchase || '';
  rec.lastPurchaseAddress = str_(lead.lastPurchaseAddress);
  rec.recordRef = str_(lead.recordRef);
  ctx.adds.push(rec);
  if (email) ctx.byEmail[email] = rec;
  if (key) ctx.byKey[key] = rec;
  log.investorId = rec.id;
  log.result = 'Added — pending review';
  cur.added++;
  ctx.logs.push(log);
  return 'added';
}

function flushIntake_(ctx) {
  appendObjects_(SHEET.INVESTORS, ctx.adds);
  Object.keys(ctx.updates).forEach(function (id) {
    updateObject_(SHEET.INVESTORS, ctx.updates[id].row, ctx.updates[id].fields);
  });
  appendObjects_(SHEET.INTAKE, ctx.logs);
}

// ---------- Source 1: signup form ----------

function buyerForm_() {
  var id = str_(getSettings_().BUYER_FORM_ID);
  if (!id) return null;
  try { return FormApp.openById(id); } catch (e) { return null; }
}

function formLeads_(ctx) {
  var form = buyerForm_();
  if (!form) return 'No signup form yet — create one in New Buyers.';
  var Q = BUYER_FORM_Q;
  form.getResponses().forEach(function (resp) {
    var ref = 'FORM:' + resp.getId();
    if (ctx.refs[ref]) return;
    var a = {};
    resp.getItemResponses().forEach(function (ir) {
      var v = ir.getResponse();
      a[ir.getItem().getTitle()] = Array.isArray(v) ? v.join(', ') : str_(v);
    });
    var notes = ['Signed up via VIP buyer form ' + fmtDate_(resp.getTimestamp()) + ' (consented to deal emails).'];
    if (a[Q.funding]) notes.push('Funding: ' + a[Q.funding] + '.');
    addLead_(ctx, INTAKE_SOURCES.form.label, {
      firstName: titleCase_(a[Q.first]), lastName: titleCase_(a[Q.last]), company: a[Q.company], email: a[Q.email],
      phone: a[Q.phone], markets: a[Q.markets], propertyTypes: a[Q.types], categories: a[Q.strategy],
      minPrice: num_(a[Q.min]), maxPrice: num_(a[Q.max]), criteria: a[Q.buybox], notes: notes.join(' ')
    }, ref, 'Form response ' + fmtDate_(resp.getTimestamp(), 'MMM d, yyyy h:mm a'));
  });
  return '';
}

/** Installable trigger: adds a buyer the moment they submit the form. */
function onBuyerFormSubmit() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return; // the daily run will pick it up
  try {
    _lockDepth = 1; _lock = lock;
    runIntakeSources_(['form'], false);
  } finally {
    _lockDepth = 0;
    lock.releaseLock();
  }
}

function ensureFormTrigger_(form) {
  if (!hasTrigger_('onBuyerFormSubmit')) {
    ScriptApp.newTrigger('onBuyerFormSubmit').forForm(form).onFormSubmit().create();
  }
}

// ---------- Source 2: Google Sheet sync ----------

function leadFromRow_(row, mapping) {
  var get = function (f) { return mapping[f] === undefined || mapping[f] === null || mapping[f] === '' ? '' : str_(row[Number(mapping[f])]); };
  var email = get('email').toLowerCase().replace(/^mailto:/, '');
  if (/[,;]/.test(email)) email = email.split(/[,;]/)[0].trim();
  var first = get('firstName'), last = get('lastName');
  if (!first && !last && get('fullName')) {
    var parts = get('fullName').split(/\s+/);
    first = parts.shift();
    last = parts.join(' ');
  }
  return {
    firstName: titleCase_(first), lastName: titleCase_(last), company: get('company'), email: email, phone: get('phone'),
    tier: get('tier'), categories: get('categories'), markets: get('markets'), propertyTypes: get('propertyTypes'),
    minPrice: num_(get('minPrice')), maxPrice: num_(get('maxPrice')), criteria: get('criteria'), notes: get('notes')
  };
}

function sheetLeads_(ctx) {
  var s = getSettings_();
  if (!str_(s.INTAKE_SHEET_URL)) return 'No buyer sheet linked yet.';
  var src = openImportSource_(s.INTAKE_SHEET_URL, str_(s.INTAKE_SHEET_TAB));
  var values = src.sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return 'The buyer sheet is empty.';
  var h = findHeaderRow_(values);
  var mapping = autoMap_(values[h]);
  if (mapping.email === undefined) throw new Error('No Email column found in "' + src.sheet.getName() + '".');
  values.slice(h + 1).forEach(function (row, i) {
    if (!row.some(function (c) { return str_(c) !== ''; })) return;
    var lead = leadFromRow_(row, mapping);
    var ref = 'SHEET:' + (lead.email || normKey_(investorName_(lead) + lead.phone) || ('row' + (h + 2 + i)));
    addLead_(ctx, INTAKE_SOURCES.sheet.label, lead, ref, src.sheet.getName() + ' row ' + (h + 2 + i));
  });
  return '';
}

// ---------- Source 3: cash buyers from a public-records export ----------

var CASH_FIELDS = [
  ['ownerFirst', ['owner 1 first name', 'owner first name', 'owner first', 'first name']],
  ['ownerLast', ['owner 1 last name', 'owner last name', 'owner last', 'last name']],
  ['ownerName', ['owner 1 full name', 'owner full name', 'owner name', 'owner names', 'owner(s)', 'owner 1 name', 'owner', 'buyer name', 'grantee name', 'grantee', 'full name', 'name']],
  ['email', ['email', 'email 1', 'email1', 'email address', 'owner email', 'primary email', 'email address 1']],
  ['phone', ['mobile', 'mobile 1', 'mobile phone', 'wireless 1', 'cell', 'cell phone', 'phone', 'phone 1', 'phone1', 'phone number', 'owner phone', 'primary phone']],
  ['mailAddr', ['mailing address', 'mail address', 'mailing street', 'mailing street address', 'owner mailing address', 'mail street address', 'owner address']],
  ['mailCity', ['mailing city', 'mail city']],
  ['mailState', ['mailing state', 'mail state']],
  ['mailZip', ['mailing zip', 'mailing zip code', 'mail zip', 'mail zip code']],
  ['propAddr', ['property address', 'address', 'street address', 'site address', 'situs address', 'property street']],
  ['propCity', ['property city', 'city', 'site city', 'situs city']],
  ['propState', ['property state', 'state', 'site state']],
  ['propZip', ['property zip', 'zip', 'zip code', 'site zip', 'postal code']],
  ['saleDate', ['last sale date', 'last sale recording date', 'sale date', 'recording date', 'purchase date', 'sold date', 'last sold date', 'transfer date']],
  ['salePrice', ['last sale amount', 'last sale price', 'sale price', 'sale amount', 'purchase price', 'sold price', 'last sold price', 'transfer amount']],
  ['propType', ['property type', 'land use', 'property use', 'use code', 'property class', 'type']],
  ['cashFlag', ['cash buyer', 'cash purchase', 'cash sale', 'purchase method', 'financing', 'last sale type', 'loan type', 'buyer type']],
  ['mortgage', ['open mortgage balance', 'est. mortgage balance', 'estimated mortgage balance', 'mortgage balance', 'total open loans', 'mortgage amount', 'first mortgage amount', 'loan amount', 'est. open loans']]
];

function cashMap_(headers) {
  var norm = headers.map(function (x) { return lc_(x).replace(/[_*#:]/g, ' ').replace(/\s+/g, ' ').trim(); });
  var map = {}, used = {};
  [true, false].forEach(function (exact) {
    CASH_FIELDS.forEach(function (fd) {
      if (map[fd[0]] !== undefined) return;
      for (var i = 0; i < norm.length; i++) {
        if (used[i] || !norm[i]) continue;
        var hit = fd[1].some(function (syn) { return exact ? norm[i] === syn : (syn.length > 5 && norm[i].indexOf(syn) > -1); });
        if (hit) { map[fd[0]] = i; used[i] = true; break; }
      }
    });
  });
  return map;
}

var ENTITY_RE = /\b(llc|l\.l\.c\.?|inc\.?|corp\.?|corporation|company|trust|trustee|holdings?|properties|investments?|capital|partners|lp|llp|ltd|group|ventures|realty|homes|estates?|fund|reit|enterprises?|solutions|series|builders?|construction|developments?|developers?|land)\b/i;

/** Turns export rows into buyer leads (one per owner), with buy boxes built from their purchases. */
function cashLeadsFrom_(values, settings) {
  if (values.length < 2) return { leads: [], mapping: {}, headers: [], rows: 0, considered: 0 };
  var h = 0;
  for (var r = 0; r < Math.min(values.length, 10); r++) {
    if (/owner|grantee|sale|address/i.test(values[r].join('|'))) { h = r; break; }
  }
  var headers = values[h].map(String);
  var mp = cashMap_(headers);
  var get = function (row, f) { return mp[f] === undefined ? '' : str_(row[mp[f]]); };
  var days = Math.max(1, parseInt(settings.INTAKE_CASH_LOOKBACK_DAYS, 10) || 365);
  var cutoff = Date.now() - days * 86400000;
  var minBuys = Math.max(1, parseInt(settings.INTAKE_CASH_MIN_PURCHASES, 10) || 1);
  var groups = {}, order = [], considered = 0;

  values.slice(h + 1).forEach(function (row) {
    if (!row.some(function (c) { return str_(c) !== ''; })) return;
    var name = get(row, 'ownerName') || (get(row, 'ownerFirst') + ' ' + get(row, 'ownerLast')).trim();
    if (!name) return;
    var date = parseDateLoose_(get(row, 'saleDate'));
    if (date && date.getTime() < cutoff) return;
    var flag = lc_(get(row, 'cashFlag'));
    if (flag) {
      var isCash = /cash|^(y|yes|true|1|x)$/.test(flag);
      if (!isCash && /mortgage|loan|conv|fha|\bva\b|financ|^(n|no|false|0)$/.test(flag)) return;
    }
    if (mp.mortgage !== undefined && Number(num_(get(row, 'mortgage'))) > 0) return;
    considered++;
    var email = lc_(get(row, 'email'));
    if (/[,;]/.test(email)) email = email.split(/[,;]/)[0].trim();
    if (!isEmail_(email)) email = '';
    var mailing = [titleCase_(get(row, 'mailAddr')), titleCase_(get(row, 'mailCity')), [get(row, 'mailState').toUpperCase(), get(row, 'mailZip')].join(' ').trim()].filter(String).join(', ');
    var key = email || (normKey_(name) + '|' + normKey_(get(row, 'mailAddr') || get(row, 'propAddr')));
    if (!groups[key]) {
      groups[key] = { name: name, email: email, phone: get(row, 'phone'), mailing: mailing || [titleCase_(get(row, 'propAddr')), titleCase_(get(row, 'propCity')), get(row, 'propState').toUpperCase()].filter(String).join(', '), buys: [] };
      order.push(key);
    }
    var g = groups[key];
    if (!g.phone) g.phone = get(row, 'phone');
    g.buys.push({
      addr: titleCase_(get(row, 'propAddr')), city: titleCase_(get(row, 'propCity')), state: get(row, 'propState').toUpperCase(),
      date: date, price: num_(get(row, 'salePrice')), type: get(row, 'propType')
    });
  });

  var leads = order.map(function (k) { return groups[k]; }).filter(function (g) { return g.buys.length >= minBuys; }).map(function (g) {
    g.buys.sort(function (a, b) { return (b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0); });
    var prices = g.buys.map(function (b) { return Number(b.price) || 0; }).filter(function (p) { return p >= 1000; });
    var cities = [], types = [];
    g.buys.forEach(function (b) {
      if (b.city && cities.indexOf(b.city) === -1) cities.push(b.city);
      var t = normalizePropType_(b.type);
      if (t && types.indexOf(t) === -1) types.push(t);
    });
    var lo = prices.length ? Math.floor(Math.min.apply(null, prices) * 0.8 / 5000) * 5000 : '';
    var hi = prices.length ? Math.ceil(Math.max.apply(null, prices) * 1.2 / 5000) * 5000 : '';
    var entity = ENTITY_RE.test(g.name);
    var first = '', last = '', company = '';
    if (entity) company = titleCase_(g.name);
    else if (g.name.indexOf(',') > -1) { last = titleCase_(g.name.split(',')[0]); first = titleCase_(g.name.split(',')[1].trim().split(/\s+/)[0]); }
    else { var p = titleCase_(g.name).split(/\s+/); first = p.shift(); last = p.join(' '); }
    var summary = g.buys.slice(0, 5).map(function (b) {
      return [b.addr, b.city].filter(String).join(', ') + (b.price ? ' — ' + money_(b.price) : '') + (b.date ? ' (' + fmtDate_(b.date, 'MMM d, yyyy') + ')' : '');
    }).join('; ') + (g.buys.length > 5 ? '; +' + (g.buys.length - 5) + ' more' : '');
    var latest = g.buys[0].date;
    return {
      firstName: first, lastName: last, company: company, email: g.email, phone: g.phone, mailingAddress: g.mailing,
      categories: 'Cash Buyer', markets: cities.join(', '), propertyTypes: types.join(', '), minPrice: lo, maxPrice: hi,
      criteria: 'Bought ' + g.buys.length + ' propert' + (g.buys.length === 1 ? 'y' : 'ies') + ' with cash in the last ' + days + ' days' +
        (prices.length ? ', ' + money_(Math.min.apply(null, prices)) + (prices.length > 1 ? '–' + money_(Math.max.apply(null, prices)) : '') : '') + '.',
      purchases: summary, purchaseCount: g.buys.length, lastPurchase: latest ? fmtDate_(latest) : '',
      notes: g.email ? '' : 'Needs an email address before approval (skip trace this owner).',
      _key: (g.email || normKey_(g.name)) + ':' + g.buys.length + ':' + (latest ? fmtDate_(latest) : '')
    };
  });
  return { leads: leads, mapping: mp, headers: headers, rows: values.length - h - 1, considered: considered };
}

function cashLeads_(ctx) {
  var s = getSettings_();
  if (!str_(s.INTAKE_CASH_URL)) return 'No cash-buyer export sheet linked yet.';
  var src = openImportSource_(s.INTAKE_CASH_URL, str_(s.INTAKE_CASH_TAB));
  var res = cashLeadsFrom_(src.sheet.getDataRange().getDisplayValues(), s);
  if (res.mapping.ownerName === undefined && res.mapping.ownerFirst === undefined) throw new Error('No owner/buyer name column found in the cash-buyer sheet.');
  res.leads.forEach(function (lead) {
    var ref = 'CASH:' + lead._key;
    delete lead._key;
    addLead_(ctx, INTAKE_SOURCES.cash.label, lead, ref, lead.purchases);
  });
  return res.leads.length + ' cash buyers found in ' + res.considered + ' qualifying sales.';
}

// ---------- Source 4: Gmail buyer inquiries ----------

function gmailLeads_(ctx) {
  var s = getSettings_();
  var kws = list_(s.INTAKE_GMAIL_KEYWORDS).map(function (k) { return '"' + k.replace(/"/g, '') + '"'; });
  if (!kws.length) return 'No keywords set.';
  var days = Math.max(1, parseInt(s.INTAKE_GMAIL_DAYS, 10) || 3);
  var q = 'in:inbox newer_than:' + days + 'd -from:me (' + kws.join(' OR ') + ')';
  var mine = myAddresses_();
  GmailApp.search(q, 0, 100).forEach(function (thread) {
    thread.getMessages().forEach(function (msg) {
      var ref = 'GMAIL:' + msg.getId();
      if (ctx.refs[ref]) return;
      var from = parseFrom_(msg.getFrom());
      var subject = str_(msg.getSubject());
      if (!from.email || mine.indexOf(from.email) > -1) return;
      if (DEAL_ID_RE.test(subject) || /^\s*(re:\s*)?unsubscribe/i.test(subject)) return; // deal replies are tracked as Responses
      var body = stripQuoted_(msg.getPlainBody());
      var text = subject + '\n' + body;
      var phone = (body.match(/(\+?1[\s.\-]?)?\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}/) || [''])[0];
      var price = parsePriceRange_(text);
      var nameParts = from.name ? from.name.replace(/[<>"]/g, '').split(/\s+/) : [];
      addLead_(ctx, INTAKE_SOURCES.gmail.label, {
        firstName: titleCase_(nameParts.shift() || ''), lastName: titleCase_(nameParts.join(' ')), email: from.email, phone: phone,
        markets: marketsIn_(text).join(', '), propertyTypes: typesIn_(text).join(', '), categories: strategiesIn_(text).join(', '),
        minPrice: price.min, maxPrice: price.max, criteria: body.replace(/\s+/g, ' ').slice(0, 400),
        notes: 'Emailed asking to join the buyers list: "' + subject.slice(0, 120) + '" (' + fmtDate_(msg.getDate()) + ').'
      }, ref, 'Email: ' + subject);
    });
  });
  return '';
}

// ---------- orchestration ----------

/** Resolved at run time so file order in the Apps Script project doesn't matter. */
function intakeRunner_(k) {
  return { form: formLeads_, sheet: sheetLeads_, cash: cashLeads_, gmail: gmailLeads_, dealmachine: dmLeads_, county: countyLeads_, watch: watchLeads_, portfolio: portfolioLeads_ }[k];
}

/** Caller must hold the lock (or use runBuyerIntake). */
function runIntakeSources_(sources, sendSummary) {
  if (!_runStart) _runStart = Date.now();
  try { portfolioDefaultsUpdate_(); } catch (e) { /* settings update is best-effort */ }
  var s = getSettings_();
  var ctx = intakeCtx_();
  var results = {};
  sources.forEach(function (k) {
    var src = INTAKE_SOURCES[k];
    if (!bool_(s[src.setting])) { results[k] = { status: 'off' }; return; }
    ctx.cur = { added: 0, updated: 0, duplicate: 0, skipped: 0 };
    try {
      var note = intakeRunner_(k)(ctx);
      results[k] = { status: 'ok', note: note || '', added: ctx.cur.added, updated: ctx.cur.updated, duplicate: ctx.cur.duplicate, skipped: ctx.cur.skipped };
    } catch (e) {
      results[k] = { status: 'error', note: String(e && e.message || e), added: ctx.cur.added, updated: ctx.cur.updated };
    }
  });
  if (sources.indexOf('county') > -1 || sources.indexOf('watch') > -1) {
    try {
      ledgerMinBuysUpdate_();
      var archived = ledgerCleanupLegacy_();
      ctx.cur = { added: 0, updated: 0, duplicate: 0, skipped: 0 };
      var lp = ledgerPromote_(ctx);
      results.active = { status: 'ok', note: lp.buyers + ' active investors (' + lp.minBuys + '+ purchases in ' + lp.windowDays + ' days)' + (ctx.reopened ? ' · ' + ctx.reopened + ' archived buyers reopened' : '') + (archived ? ' · ' + archived + ' one-off buyers archived' : ''), added: ctx.cur.added + (ctx.reopened || 0), updated: ctx.cur.updated - (ctx.reopened || 0), logged: ctx.ledgerLogged || 0 };
    } catch (e) { results.active = { status: 'error', note: String(e.message || e) }; }
  }
  flushIntake_(ctx);
  if (!_deferContacts) contactPhase_(results);
  var added = ctx.adds.length + (ctx.reopened || 0);
  var stamp = new Date().toISOString();
  setSetting_('LAST_INTAKE_RUN', stamp);
  setSetting_('LAST_INTAKE_RESULT', JSON.stringify(results));
  if (sendSummary && added > 0 && bool_(s.INTAKE_SUMMARY_EMAIL)) {
    try { sendIntakeSummary_(ctx.adds); } catch (e) { /* summary is best-effort */ }
  }
  return { results: results, added: added, ranAt: stamp };
}

/** Daily trigger entry point (also "Run now" in the app). */
function runBuyerIntake() {
  // Finding buyers holds the spreadsheet lock (short); skip tracing and web search run after it is
  // released, so approving, editing and saving never wait behind them.
  _deferContacts = true;
  if (!_runStart) _runStart = Date.now();
  // Building the investor database only touches Drive: do it before taking the spreadsheet lock.
  try { if (bool_(getSettings_().INTAKE_PORTFOLIO_ON)) pfEnsurePool_(Date.now() + Math.max(0, Math.min(150000, runTimeLeft_() - 150000))); } catch (e) { /* the source reports it */ }
  var r;
  try { r = withLock_(function () { return runIntakeSources_(Object.keys(INTAKE_SOURCES), true); }); }
  finally { _deferContacts = false; }
  contactPhase_(r.results);
  setSetting_('LAST_INTAKE_RESULT', JSON.stringify(r.results));
  return r;
}

var _deferContacts = false;

/**
 * Skip trace + web search + auto-approve. Runs without the spreadsheet lock (it only updates the
 * contact columns of existing buyers); a separate "already running" flag stops two at once.
 */
function contactPhase_(results) {
  var props = PropertiesService.getScriptProperties();
  var started = Number(props.getProperty('CONTACTS_RUNNING') || 0);
  if (started && Date.now() - started < 7 * 60000) {
    results.skiptrace = { status: 'ok', note: 'Skip tracing is already running from another run; it continues there.' };
    return false;
  }
  props.setProperty('CONTACTS_RUNNING', String(Date.now()));
  try {
    try { results.skiptrace = skipTraceRun_(); } catch (e) { results.skiptrace = { status: 'error', note: String(e.message || e) }; }
    try { results.websearch = webTraceRun_(); } catch (e) { results.websearch = { status: 'error', note: String(e.message || e) }; }
    try { var ap = autoApproveSweep_(); results.autoApprove = { status: 'ok', added: ap, note: ap + ' buyers with an email approved automatically' }; } catch (e) { results.autoApprove = { status: 'error', note: String(e.message || e) }; }
  } finally { props.deleteProperty('CONTACTS_RUNNING'); }
  return true;
}

function sendIntakeSummary_(adds) {
  var s = getSettings_();
  var to = replyTo_();
  if (!isEmail_(to)) return;
  var url = '';
  try { url = ScriptApp.getService().getUrl(); } catch (e) { url = ''; }
  var rows = adds.slice(0, 40).map(function (a) {
    var box = [a.markets, a.propertyTypes, (a.minPrice || a.maxPrice) ? money_(a.minPrice || 0) + '–' + (a.maxPrice ? money_(a.maxPrice) : 'any') : ''].filter(String).join(' · ');
    return '<tr><td style="padding:8px 10px;border-bottom:1px solid #DDE5E0"><b>' + esc_(investorName_(a)) + '</b><br><span style="color:#5F6B65">' + esc_(a.email || 'no email yet') + '</span></td>' +
      '<td style="padding:8px 10px;border-bottom:1px solid #DDE5E0;color:#5F6B65">' + esc_(a.source) + '</td><td style="padding:8px 10px;border-bottom:1px solid #DDE5E0">' + esc_(box) + '</td></tr>';
  }).join('');
  var html = '<div style="font-family:Arial,sans-serif;max-width:640px"><div style="background:#0A0A0A;color:#fff;padding:18px 22px;font-family:Georgia,serif;font-size:20px">SameDay<span style="color:#7BC8A0">Investments</span></div>' +
    '<div style="padding:18px 22px;background:#fff"><p style="font-size:16px"><b>' + adds.length + ' new buyer' + (adds.length === 1 ? '' : 's') + '</b> found today and waiting for your review.</p>' +
    '<table style="width:100%;border-collapse:collapse;font-size:13px">' + rows + '</table>' +
    (adds.length > 40 ? '<p>…and ' + (adds.length - 40) + ' more.</p>' : '') +
    (url ? '<p style="margin-top:18px"><a href="' + esc_(url) + '" style="background:#0B2E21;color:#fff;padding:11px 18px;text-decoration:none;display:inline-block">Review new buyers</a></p>' : '') +
    '<p style="color:#5F6B65;font-size:12px">New buyers never receive deals until you approve them.</p></div></div>';
  GmailApp.sendEmail(to, adds.length + ' new buyer' + (adds.length === 1 ? '' : 's') + ' to review — ' + (str_(s.COMPANY_NAME) || APP_NAME),
    adds.length + ' new buyers are waiting for your review in the Deal Distribution app.' + (url ? '\n\n' + url : ''),
    { htmlBody: html, name: str_(s.SENDER_NAME) || APP_NAME });
}

// ---------- client API ----------

/** The newest rows of the Buyer Intake Log, without reading the whole sheet. */
function intakeLogTail_(n) {
  var t = headersOf_(SHEET.INTAKE), sh = t.sheet, last = sh.getLastRow(), map = SCHEMAS[SHEET.INTAKE];
  if (last < 2) return [];
  var from = Math.max(2, last - n + 1), data = sh.getRange(from, 1, last - from + 1, t.headers.length).getValues(), out = [];
  for (var i = data.length - 1; i >= 0; i--) {
    var o = {};
    Object.keys(map).forEach(function (k) { var c = t.headers.indexOf(map[k]); o[k] = c > -1 ? data[i][c] : ''; });
    if (o.id || o.name) out.push(o);
  }
  return out;
}

function getIntakeStatus() {
  requireRole_('Viewer');
  var s = getSettings_();
  var form = buyerForm_();
  var formInfo = null;
  if (form) {
    formInfo = { id: form.getId(), url: str_(s.BUYER_FORM_URL) || form.getPublishedUrl(), editUrl: '', responses: 0 };
    try { formInfo.editUrl = form.getEditUrl(); formInfo.responses = form.getResponses().length; } catch (e) { /* ignore */ }
  }
  var last = null;
  try { last = s.LAST_INTAKE_RESULT ? JSON.parse(s.LAST_INTAKE_RESULT) : null; } catch (e) { last = null; }
  var log = intakeLogTail_(80);
  var pending = readCols_(SHEET.INVESTORS, ['status']).rows.filter(function (r) { return str_(r.status) === PENDING_REVIEW; }).length;
  return toClient_({
    form: formInfo,
    daily: hasTrigger_('runBuyerIntake'),
    formTrigger: hasTrigger_('onBuyerFormSubmit'),
    lastRun: s.LAST_INTAKE_RUN || '',
    lastResult: last,
    pending: pending,
    log: log,
    sources: Object.keys(INTAKE_SOURCES).map(function (k) { return { key: k, label: INTAKE_SOURCES[k].label, on: bool_(s[INTAKE_SOURCES[k].setting]) }; }),
    skipTrace: skipTraceStatus_(),
    portfolio: portfolioStatus_(),
    dm: { hasKey: !!dmKey_(), keyHint: dmKey_() ? '…' + dmKey_().slice(-4) : '', creditsThisMonth: dmCreditsUsed_(), cap: parseInt(s.INTAKE_DM_MONTHLY_CAP, 10) || 0 },
    areas: DM_AREAS,
    watch: watchStatus_(),
    ledger: ledgerStatus_()
  });
}

/** Creates (or re-links) the branded VIP buyer signup Google Form. */
function createBuyerSignupForm() {
  requireRole_('Rep');
  return withLock_(function () {
    var existing = buyerForm_();
    if (existing) { ensureFormTrigger_(existing); return getIntakeStatus(); }
    var s = getSettings_();
    var company = str_(s.COMPANY_NAME) || APP_NAME;
    var Q = BUYER_FORM_Q;
    var form = FormApp.create(company + ' — VIP Buyers List');
    form.setDescription('Get our off-market deals before anyone else. Tell us exactly what you buy and we will only send properties that fit your buy box.' +
      (str_(s.CONTACT_PHONE) ? '\n\nQuestions? Call or text ' + s.CONTACT_PHONE + '.' : ''))
      .setConfirmationMessage("You're on the " + company + ' VIP buyers list. Watch your inbox for our next off-market deal.')
      .setAllowResponseEdits(false)
      .setProgressBar(false);
    try { form.setRequireLogin(false); } catch (e) { /* Workspace-only setting */ }
    form.addTextItem().setTitle(Q.first).setRequired(true);
    form.addTextItem().setTitle(Q.last);
    form.addTextItem().setTitle(Q.company);
    form.addTextItem().setTitle(Q.email).setRequired(true)
      .setValidation(FormApp.createTextValidation().setHelpText('Please enter a valid email address.').requireTextIsEmail().build());
    form.addTextItem().setTitle(Q.phone);
    var markets = list_(s.MARKETS);
    if (markets.length) form.addCheckboxItem().setTitle(Q.markets).setChoiceValues(markets).showOtherOption(true);
    else form.addTextItem().setTitle(Q.markets).setHelpText('Cities, counties or zip codes');
    var types = list_(s.PROPERTY_TYPES);
    if (types.length) form.addCheckboxItem().setTitle(Q.types).setChoiceValues(types).showOtherOption(true);
    var cats = list_(s.CATEGORIES);
    if (cats.length) form.addCheckboxItem().setTitle(Q.strategy).setChoiceValues(cats).showOtherOption(true);
    form.addTextItem().setTitle(Q.min).setHelpText('e.g. 75000');
    form.addTextItem().setTitle(Q.max).setHelpText('e.g. 300000');
    form.addParagraphTextItem().setTitle(Q.buybox).setHelpText('Beds/baths, condition, rehab budget, neighborhoods, anything that makes a deal a fit for you.');
    form.addMultipleChoiceItem().setTitle(Q.funding).setChoiceValues(['Cash', 'Hard money / private lender', 'Conventional financing', 'Other']);
    form.addCheckboxItem().setTitle(Q.consent).setRequired(true)
      .setChoiceValues(['Yes, email me off-market deals from ' + company + '. I can unsubscribe at any time.']);
    try { DriveApp.getFileById(form.getId()).moveTo(rootFolder_()); } catch (e) { /* stays in My Drive */ }
    setSetting_('BUYER_FORM_ID', form.getId());
    setSetting_('BUYER_FORM_URL', form.getPublishedUrl());
    setSetting_('INTAKE_FORM_ON', 'TRUE');
    ensureFormTrigger_(form);
    return getIntakeStatus();
  });
}

/** Turns on the automatic intake: every morning and every night at the chosen hours. */
function enableDailyIntake(hourAm, hourPm) {
  requireRole_('Owner');
  return withLock_(function () {
    var s = getSettings_();
    var valid = function (h) { h = parseInt(h, 10); return isNaN(h) || h < 0 || h > 23 ? null : h; };
    var am = valid(hourAm); if (am === null) am = valid(s.INTAKE_HOUR); if (am === null) am = 6;
    var pm = valid(hourPm); if (pm === null) pm = valid(s.INTAKE_HOUR_PM); if (pm === null) pm = 19;
    setSetting_('INTAKE_HOUR', String(am));
    setSetting_('INTAKE_HOUR_PM', String(pm));
    deleteTriggers_('runBuyerIntake');
    ScriptApp.newTrigger('runBuyerIntake').timeBased().everyDays(1).atHour(am).create();
    if (pm !== am) ScriptApp.newTrigger('runBuyerIntake').timeBased().everyDays(1).atHour(pm).create();
    var form = buyerForm_();
    if (form) ensureFormTrigger_(form);
    return getIntakeStatus();
  });
}

function disableDailyIntake() {
  requireRole_('Owner');
  deleteTriggers_('runBuyerIntake');
  return getIntakeStatus();
}

/** Runs all enabled sources now. */
function runBuyerIntakeNow() {
  requireRole_('Rep');
  var r = runBuyerIntake();
  var st = getIntakeStatus();
  st.run = r;
  return st;
}

/** Shows what the system will read from a linked sheet, without adding anyone. */
function previewBuyerSource(kind, urlOrId, tabName) {
  requireRole_('Rep');
  var src = openImportSource_(urlOrId, tabName);
  var values = src.sheet.getDataRange().getDisplayValues();
  if (kind === 'cash') {
    var res = cashLeadsFrom_(values, getSettings_());
    var labels = {};
    Object.keys(res.mapping).forEach(function (f) { labels[f] = res.headers[res.mapping[f]]; });
    return toClient_({
      sheet: src.spreadsheet.getName() + ' / ' + src.sheet.getName(), rows: res.rows, considered: res.considered, columns: labels,
      buyers: res.leads.length, sample: res.leads.slice(0, 6).map(function (l) {
        return { name: investorName_(l), email: l.email, purchases: l.purchaseCount, markets: l.markets, price: (l.minPrice ? money_(l.minPrice) : '') + (l.maxPrice ? '–' + money_(l.maxPrice) : ''), types: l.propertyTypes };
      })
    });
  }
  var p = previewImport(urlOrId, tabName);
  var cols = {};
  Object.keys(p.mapping).forEach(function (f) { cols[f] = p.headers[p.mapping[f]]; });
  return { sheet: p.spreadsheetName + ' / ' + p.tab, rows: p.totalRows, columns: cols, hasEmail: p.mapping.email !== undefined };
}


// ================= Ledger.gs =================
/**
 * Ledger.gs — "serious investors only".
 *
 * Every investor purchase found in public records (Norfolk, York, owner-change watch areas) is logged in
 * the "Purchase Ledger" sheet first. A buyer only graduates to New Buyers once they have bought at least
 * INTAKE_ACTIVE_MIN_BUYS properties within INTAKE_ACTIVE_DAYS (default: 2 in 90 days — more than 1–2
 * properties every couple of months). Their later purchases keep extending their history.
 *
 * Owner-change watch areas only know that ownership changed between two data refreshes (often months
 * apart), so for those the bar is scaled to the refresh period (e.g. 6 purchases over a 6-month refresh).
 */

// LEDGER_MAP / SHEET.LEDGER are defined in Config.gs

function ledgerKey_(name, mailing) {
  return isCompany_(name) ? 'co|' + normKey_(name) : normKey_(name) + '|' + streetKey_(String(mailing || '').split(',')[0]);
}

/** Basic investor screen before logging: no institutions / exempt types; individuals must not live there. */
function ledgerCandidate_(s, allowIndividuals) {
  if (!str_(s.name) || INSTITUTION_RE.test(s.name)) return false;
  if (/government|institution|exempt|non-taxable|ground lease|church|cemetery|utility|right of way|common area/i.test(String(s.type))) return false;
  if (isCompany_(s.name)) return true;
  if (!allowIndividuals) return false;
  if (/land/i.test(String(s.type))) return true;
  var a = streetKey_(s.addr), m = streetKey_(s.mailStreet || s.mailing);
  return !!(a && m && a !== m);
}

/** Logs purchases (each recorded once). Caller holds the lock. */
function ledgerAdd_(ctx, sales, sourceLabel) {
  var allowInd = bool_(getSettings_().INTAKE_WATCH_INDIVIDUALS);
  if (!ctx.ledgerRefs) {
    ctx.ledgerRefs = {};
    readTable_(SHEET.LEDGER).rows.forEach(function (r) { ctx.ledgerRefs[r.ref] = true; });
  }
  var rows = [];
  sales.forEach(function (s) {
    if (!s.saleRef || ctx.ledgerRefs[s.saleRef] || !ledgerCandidate_(s, allowInd)) return;
    ctx.ledgerRefs[s.saleRef] = true;
    rows.push({
      id: shortId_('P-'), ownerKey: ledgerKey_(s.name, s.mailing), owner: titleCase_(s.name), mailing: s.mailing || '', addr: titleCase_(s.addr || ''),
      city: titleCase_(s.city || ''), state: s.state || '', date: s.date || new Date(), periodDays: s.periodDays || '', price: s.price || '',
      type: s.type || '', source: sourceLabel, ref: s.saleRef, promoted: '', added: new Date()
    });
  });
  appendObjects_(SHEET.LEDGER, rows);
  ctx.ledgerLogged = (ctx.ledgerLogged || 0) + rows.length;
  return rows.length;
}

/** Promotes owners who meet the active-investor bar into New Buyers. Caller holds the lock. */
function ledgerPromote_(ctx) {
  var s = getSettings_();
  var minBuys = Math.max(1, parseInt(s.INTAKE_ACTIVE_MIN_BUYS, 10) || 3);
  var windowDays = Math.max(7, parseInt(s.INTAKE_ACTIVE_DAYS, 10) || 90);
  var t = readTable_(SHEET.LEDGER);
  var groups = {};
  t.rows.forEach(function (r) { (groups[r.ownerKey] = groups[r.ownerKey] || []).push(r); });
  var promoted = 0, buyers = 0;
  Object.keys(groups).forEach(function (k) {
    var g = groups[k];
    var fresh = g.filter(function (r) { return !bool_(r.promoted); });
    if (!fresh.length) return;
    var everPromoted = g.length !== fresh.length;
    var qualifies = everPromoted;
    if (!qualifies) {
      // dated purchases: any window of `windowDays` containing ≥ minBuys
      var dated = g.filter(function (r) { return !Number(r.periodDays); }).map(function (r) { return tms_(r.date); }).filter(Boolean).sort();
      for (var i = 0; i + minBuys - 1 < dated.length && !qualifies; i++) {
        if (dated[i + minBuys - 1] - dated[i] <= windowDays * 86400000) qualifies = true;
      }
      // owner-change watch batches: scale the bar to the refresh period
      var batches = {};
      g.forEach(function (r) { if (Number(r.periodDays)) { var bk = r.source + '|' + fmtDate_(asDate_(r.date) || new Date()); (batches[bk] = batches[bk] || []).push(r); } });
      Object.keys(batches).forEach(function (bk) {
        var b = batches[bk], period = Number(b[0].periodDays) || windowDays;
        if (b.length >= Math.max(minBuys, Math.ceil(minBuys * period / windowDays))) qualifies = true;
      });
    }
    if (!qualifies) return;
    var sales = fresh.map(function (r) {
      return { name: r.owner, email: '', phone: '', mailing: r.mailing, addr: r.addr, city: r.city, state: r.state,
        date: Number(r.periodDays) ? null : asDate_(r.date), price: r.price, type: r.type, financing: '', saleRef: 'LEDGER:' + r.ref };
    });
    var lead = groupSales_(sales, windowDays, 'Active investor: ' + g.length + ' purchases found in public records (' + fresh[0].source + ').')[0];
    if (!lead) return;
    lead.criteria = 'Active investor — ' + g.length + ' purchase' + (g.length === 1 ? '' : 's') + ' logged in public records. ' + lead.criteria.replace(/^New-construction \/ land buyer\. /, '');
    if (/land/i.test(lead.propertyTypes)) lead.criteria = 'New-construction / land buyer. ' + lead.criteria;
    lead._total = g.length;
    lead._addrs = fresh.map(function (r) { return r.addr; });
    // a buyer archived earlier for having too few purchases comes back for review once they qualify
    var prior = ctx.byKey[ownerKey_(lead)];
    if (prior && str_(prior.status) === 'Inactive' && /not an active investor yet\]/.test(str_(prior.notes)) && prior._row) {
      var note = str_(prior.notes).replace(/\s*\[Archived [^\]]*not an active investor yet\]/g, '').trim();
      var up = ctx.updates[prior.id] || (ctx.updates[prior.id] = { row: prior._row, fields: {} });
      up.fields.status = PENDING_REVIEW; up.fields.notes = note; up.fields.updated = new Date();
      ['categories', 'propertyTypes', 'markets', 'criteria', 'minPrice', 'maxPrice', 'mailingAddress'].forEach(function (k) {
        if (str_(lead[k]) !== '') { up.fields[k] = lead[k]; prior[k] = lead[k]; }
      });
      prior.status = PENDING_REVIEW; prior.notes = note;
      ctx.reopened = (ctx.reopened || 0) + 1;
    }
    addRecordLeads_(ctx, fresh[0].source, [lead]);
    fresh.forEach(function (r) { r.promoted = true; });
    promoted += fresh.length; buyers++;
  });
  // write the promoted flags back (one column write)
  if (promoted && t.rows.length) {
    var byRow = {};
    t.rows.forEach(function (r) { byRow[r._row] = r; });
    var last = t.rows[t.rows.length - 1]._row, vals = [];
    for (var n = 2; n <= last; n++) vals.push(byRow[n] ? (bool_(byRow[n].promoted) ? 'TRUE' : '') : '');
    writeColumn_(SHEET.LEDGER, 'promoted', 2, vals);
  }
  return { buyers: buyers, purchases: promoted, minBuys: minBuys, windowDays: windowDays };
}

/**
 * One-time cleanup after switching to "serious investors only": buyers that came from public records
 * under the old rules, are still Pending Review, and don't meet the bar are set to Inactive (kept, never deleted).
 */
/** One-time: the default became 2 purchases in 90 days; spreadsheets still on the old default of 3 move to 2. */
function ledgerMinBuysUpdate_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('ACTIVE_MIN_2')) return;
  if (String(getSettings_().INTAKE_ACTIVE_MIN_BUYS) === '3') setSetting_('INTAKE_ACTIVE_MIN_BUYS', '2');
  props.setProperty('ACTIVE_MIN_2', new Date().toISOString());
}

function ledgerCleanupLegacy_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('LEDGER_MIGRATED')) return 0;
  var s = getSettings_();
  var minBuys = Math.max(1, parseInt(s.INTAKE_ACTIVE_MIN_BUYS, 10) || 3);
  var sources = [INTAKE_SOURCES.county.label, INTAKE_SOURCES.watch.label];
  var n = 0;
  readTable_(SHEET.INVESTORS).rows.forEach(function (i) {
    if (str_(i.status) !== PENDING_REVIEW || sources.indexOf(str_(i.source)) === -1) return;
    if ((Number(i.purchaseCount) || 0) >= minBuys) return;
    updateObject_(SHEET.INVESTORS, i._row, { status: 'Inactive', updated: new Date(), notes: (str_(i.notes) + ' [Archived ' + fmtDate_(new Date()) + ': fewer than ' + minBuys + ' purchases — not an active investor yet]').trim() });
    n++;
  });
  // longer lookbacks so the first ledger run sees a full window
  if (String(s.INTAKE_COUNTY_DAYS) === '30') setSetting_('INTAKE_COUNTY_DAYS', '90');
  if (String(s.INTAKE_WATCH_DAYS) === '45') setSetting_('INTAKE_WATCH_DAYS', '90');
  props.setProperty('LEDGER_MIGRATED', new Date().toISOString());
  return n;
}

function ledgerStatus_() {
  var t = readTable_(SHEET.LEDGER).rows;
  var s = getSettings_();
  var owners = {};
  t.forEach(function (r) { owners[r.ownerKey] = (owners[r.ownerKey] || 0) + 1; });
  var minBuys = Math.max(1, parseInt(s.INTAKE_ACTIVE_MIN_BUYS, 10) || 3);
  return {
    purchases: t.length, owners: Object.keys(owners).length,
    almost: Object.keys(owners).filter(function (k) { return owners[k] === minBuys - 1; }).length,
    minBuys: minBuys, days: Math.max(7, parseInt(s.INTAKE_ACTIVE_DAYS, 10) || 90)
  };
}


// ================= Matching.gs =================
/**
 * Matching.gs — Smart Buyer Matching.
 *
 * Scores every buyer 0–100 against a deal using their buy box and real behavior:
 *   location (zip 30 / city-market 25 / has bought there 20) · property type 20 · price 15 ·
 *   acreage 10 (land) · rehab vs turnkey 5 · ROI 5 · tier 10 · engagement 5 · verified funds 3 ·
 *   closed deals with us (+) · contract defaults (−)
 * Hard "blockers" (deal is outside what they told you they buy) exclude a buyer entirely.
 * Fit: strong ≥ 70 · good ≥ MATCH_MIN_SCORE · weak below · no = blocked.
 */

function isLandDeal_(d) {
  return /land|lot|acre|parcel/i.test(str_(d.propertyType)) || (dealAcres_(d) > 0 && !Number(d.sqft) && !Number(d.beds));
}

function dealAcres_(d) {
  if (Number(d.acres) > 0) return Number(d.acres);
  var t = lc_(d.lotSize), m;
  if ((m = t.match(/([\d.]+)\s*(ac|acre)/))) return parseFloat(m[1]);
  if ((m = t.match(/([\d,]+)\s*(sq|sf)/))) return parseFloat(m[1].replace(/,/g, '')) / 43560;
  return 0;
}

function tierRank_(tier) {
  var tiers = list_(getSettings_().TIERS).map(lc_);
  var i = tiers.indexOf(lc_(tier));
  return i < 0 ? 99 : i; // 0 = top tier
}

function isRehabDeal_(d) {
  var price = Number(d.askingPrice) || 0, rep = Number(d.repairs) || 0;
  return rep >= 15000 || (price && rep / price >= 0.1);
}

function dealRoi_(d) {
  var m = dealMetrics_(d);
  return m.allIn && m.spread !== '' ? Math.round((m.spread / m.allIn) * 1000) / 10 : '';
}

/** Behavior lookups for many investors at once. */
function matchContext_(dealId) {
  var resp = {}, offers = {};
  readTable_(SHEET.RESPONSES).rows.forEach(function (r) {
    if (!r.investorId) return;
    var k = r.investorId;
    resp[k] = resp[k] || { interested: 0, total: 0 };
    resp[k].total++;
    if (r.type === 'Interested' || r.type === 'Offer') resp[k].interested++;
  });
  readTable_(SHEET.OFFERS).rows.forEach(function (o) { if (o.investorId) offers[o.investorId] = (offers[o.investorId] || 0) + 1; });
  return { resp: resp, offers: offers, dealId: dealId };
}

function matchInvestor_(inv, deal, ctx) {
  var reasons = [], blockers = [], score = 0;
  var city = lc_(deal.city), market = lc_(deal.market), zip = str_(deal.zip).slice(0, 5);
  var land = isLandDeal_(deal);

  // Location (30)
  var zips = list_(inv.zips).map(function (z) { return z.slice(0, 5); });
  var mkts = list_(inv.markets).map(lc_);
  var boughtHere = city && lc_(inv.purchases).indexOf(city) > -1;
  var mktHit = mkts.some(function (m) { return (market && (m === market || m.indexOf(market) > -1 || market.indexOf(m) > -1)) || (city && (m === city || m.indexOf(city) > -1)); });
  if (zip && zips.indexOf(zip) > -1) { score += 30; reasons.push('Buys in ' + zip); }
  else if (mktHit) { score += 25; reasons.push('Buys in ' + (deal.market || deal.city)); }
  else if (boughtHere) { score += 20; reasons.push('Has bought in ' + titleCase_(deal.city)); }
  else if (!zips.length && !mkts.length) { score += 10; }
  else blockers.push('Outside their areas');
  if (boughtHere && (mktHit || zips.indexOf(zip) > -1)) { score += 5; reasons.push('Recent purchases nearby'); }

  // Property type (20)
  var types = list_(inv.propertyTypes).map(lc_);
  var dType = lc_(normalizePropType_(deal.propertyType));
  var dev = /develop|builder|construction/i.test(inv.categories);
  if (land) {
    if (types.some(function (t) { return /land|lot/.test(t); }) || dev) { score += 20; reasons.push(dev ? 'Builder / developer' : 'Buys land'); }
    else if (!types.length) score += 4;
    else blockers.push('Doesn\'t buy land');
  } else if (!types.length) score += 8;
  else if (dType && types.some(function (t) { return t === dType || t.indexOf(dType) > -1 || dType.indexOf(t) > -1; })) { score += 20; reasons.push('Buys ' + normalizePropType_(deal.propertyType)); }
  else if (dType) blockers.push('Doesn\'t buy ' + normalizePropType_(deal.propertyType));

  // Price (15)
  var price = Number(deal.askingPrice) || 0, max = Number(inv.maxPrice) || 0, min = Number(inv.minPrice) || 0;
  if (price && max && price > max * 1.05) blockers.push('Above their max ' + money_(max));
  else if (price && (max || min)) {
    if (min && price < min * 0.8) { score += 5; reasons.push('Below their usual range'); }
    else { score += 15; reasons.push('Within budget'); }
  } else score += 6;

  // Acreage (10, land)
  var acres = dealAcres_(deal);
  var minA = Number(inv.minAcres) || 0, maxA = Number(inv.maxAcres) || 0;
  if (acres && (minA || maxA)) {
    if ((minA && acres < minA) || (maxA && acres > maxA)) blockers.push('Acreage outside ' + (minA || 0) + '–' + (maxA || 'any') + ' ac');
    else { score += 10; reasons.push(acres + ' ac fits'); }
  } else if (land) score += 4;

  // Rehab vs turnkey (5)
  var cond = lc_(inv.condition);
  if (!land && cond) {
    var rehab = isRehabDeal_(deal);
    if (cond === 'either') score += 3;
    else if ((cond === 'rehab') === rehab) { score += 5; reasons.push(rehab ? 'Wants rehabs' : 'Wants turnkey'); }
    else { score -= 5; reasons.push('Prefers ' + (rehab ? 'turnkey' : 'rehab')); }
  }

  // ROI (5)
  var roi = dealRoi_(deal), minRoi = Number(inv.minRoi) || 0;
  if (!land && minRoi && roi !== '') {
    if (roi >= minRoi) { score += 5; reasons.push('ROI ' + roi + '% ≥ their ' + minRoi + '%'); }
    else { score -= 5; reasons.push('ROI ' + roi + '% below their ' + minRoi + '%'); }
  }

  // Tier (10)
  var rank = tierRank_(inv.tier);
  score += rank === 0 ? 10 : rank === 1 ? 6 : rank === 2 ? 3 : 0;
  if (rank === 0) reasons.push(inv.tier + ' buyer');

  // Behavior
  var r = (ctx && ctx.resp[inv.id]) || { interested: 0 };
  if (r.interested) { score += Math.min(5, r.interested * 2); reasons.push('Responsive (' + r.interested + ' interested)'); }
  if (pofStatus_(inv) === 'Verified') { score += 3; reasons.push('POF verified'); }
  var closed = Number(inv.dealsClosed) || 0, defaults = Number(inv.defaults) || 0;
  if (closed) { score += Math.min(8, closed * 2); reasons.push(closed + ' closed with us'); }
  if (defaults) { score -= defaults * 10; reasons.push(defaults + ' contract default' + (defaults > 1 ? 's' : '')); }

  score = Math.max(0, Math.min(100, Math.round(score)));
  var minScore = parseInt(getSettings_().MATCH_MIN_SCORE, 10) || 50;
  var fit = blockers.length ? 'no' : score >= 70 ? 'strong' : score >= minScore ? 'good' : 'weak';
  return { score: blockers.length ? 0 : score, rawScore: score, fit: fit, reasons: reasons, blockers: blockers, tierRank: rank };
}

/** Ranks every active buyer for a deal. */
function rankBuyers_(deal, investors) {
  var ctx = matchContext_(deal.id);
  return investors.map(function (inv) {
    var m = matchInvestor_(inv, deal, ctx);
    m.investor = inv;
    return m;
  }).sort(function (a, b) { return (b.score - a.score) || (a.tierRank - b.tierRank); });
}

// ---------- client API ----------

function matchBuyers(dealId) {
  requireRole_('Viewer');
  var deal = getDealRow_(dealId);
  var all = readTable_(SHEET.INVESTORS).rows;
  var active = all.filter(function (i) { return (str_(i.status) || 'Active') === 'Active' && !bool_(i.optOut) && isEmail_(i.email); });
  var ranked = rankBuyers_(deal, active);
  var stats = buyerStats_(loadAll_());
  var counts = { strong: 0, good: 0, weak: 0, no: 0 };
  ranked.forEach(function (m) { counts[m.fit]++; });
  return toClient_({
    deal: cleanDealRow_(deal),
    land: isLandDeal_(deal),
    acres: dealAcres_(deal),
    counts: counts,
    pendingReview: all.filter(function (i) { return str_(i.status) === PENDING_REVIEW; }).length,
    matches: ranked.map(function (m) {
      var i = m.investor;
      return {
        id: i.id, name: investorName_(i), company: str_(i.company), email: str_(i.email), tier: str_(i.tier),
        score: m.score, fit: m.fit, reasons: m.reasons, blockers: m.blockers, pofStatus: pofStatus_(i),
        reliability: reliabilityOf_(i), markets: str_(i.markets), maxPrice: i.maxPrice, dealsReceived: Number(i.dealsReceived) || 0,
        heat: stats[i.id] ? stats[i.id].heat : 0,
        // Best Buyer Predictor: fit (60%) blended with real behavior (heat, 40%)
        likelihood: m.fit === 'no' ? 0 : Math.round(0.6 * m.score + 0.4 * (stats[i.id] ? stats[i.id].heat : 0))
      };
    })
  });
}


// ================= Offers.gs =================
/**
 * Offers.gs — Offer Management & Comparison.
 *
 * Offers arrive automatically (an investor replies "OFFER - SDI-…" or the inbox scanner reads an
 * offer amount) or are entered by the team. Each offer tracks amount, assignment fee, EMD,
 * inspection period, closing date, financing, proof of funds and contract status.
 *
 * Strength score (0–100) for side-by-side comparison:
 *   your assignment fee / offer price 40 · EMD 15 · proof of funds 15 · reliability 10 ·
 *   closing speed 10 · inspection period 10
 */

var ACTIVE_OFFER = ['Received', 'Countered', 'Accepted', 'Backup', 'Under Contract'];

function offerFee_(o, deal) {
  if (o.assignmentFee !== '' && o.assignmentFee !== null && o.assignmentFee !== undefined && !isNaN(Number(o.assignmentFee))) return Number(o.assignmentFee);
  var cp = Number(deal && deal.contractPrice) || 0;
  return cp && Number(o.amount) ? Number(o.amount) - cp : '';
}

function offerPofLabel_(o, inv) {
  var st = inv ? pofStatus_(inv) : 'None';
  if (st === 'Verified' || st === 'Expiring') return 'Verified';
  if (st === 'Expired') return 'Expired';
  return str_(o.pof) || (st === 'Pending' ? 'Provided' : 'Missing');
}

/** Adds strength score + highlights to a set of offers for one deal. */
function scoreOffers_(offers, deal, invById) {
  var act = offers.filter(function (o) { return ACTIVE_OFFER.indexOf(o.status) > -1; });
  var vals = function (fn) { return act.map(fn).filter(function (v) { return v !== '' && !isNaN(v); }); };
  var fees = vals(function (o) { return Number(offerFee_(o, deal) === '' ? o.amount : offerFee_(o, deal)); });
  var emds = vals(function (o) { return Number(o.emd) || 0; });
  var maxFee = Math.max.apply(null, fees.concat([1])), minFee = Math.min.apply(null, fees.concat([maxFee]));
  var maxEmd = Math.max.apply(null, emds.concat([1]));
  var best = {};
  offers.forEach(function (o) {
    var inv = invById[o.investorId];
    var fee = offerFee_(o, deal);
    var feeVal = fee === '' ? Number(o.amount) || 0 : fee;
    var s = 0;
    s += maxFee === minFee ? 40 : 40 * (feeVal - minFee) / (maxFee - minFee);
    s += 15 * Math.min(1, (Number(o.emd) || 0) / maxEmd);
    var pof = offerPofLabel_(o, inv);
    s += pof === 'Verified' ? 15 : pof === 'Provided' ? 8 : 0;
    var rel = inv ? reliabilityOf_(inv) : '';
    s += rel === '' ? 5 : rel * 2;
    if (inv && Number(inv.defaults) > 0) s -= 10;
    var close = parseDateLoose_(o.closingDate);
    var daysToClose = close ? Math.max(0, Math.round((close.getTime() - Date.now()) / 86400000)) : '';
    s += daysToClose === '' ? 4 : daysToClose <= 14 ? 10 : daysToClose <= 30 ? 7 : 3;
    var insp = o.inspectionDays === '' ? '' : Number(o.inspectionDays);
    s += insp === '' ? 4 : insp <= 3 ? 10 : insp <= 7 ? 7 : insp <= 14 ? 4 : 1;
    o.strength = ACTIVE_OFFER.indexOf(o.status) > -1 ? Math.max(0, Math.min(100, Math.round(s))) : 0;
    o.fee = fee;
    o.pofLabel = pof;
    o.reliability = rel;
    o.buyerDefaults = inv ? Number(inv.defaults) || 0 : 0;
    o.daysToClose = daysToClose;
    o.tier = inv ? str_(inv.tier) : '';
    if (ACTIVE_OFFER.indexOf(o.status) > -1) {
      if (!best.amount || Number(o.amount) > Number(best.amount.amount)) best.amount = o;
      if (Number(o.emd) && (!best.emd || Number(o.emd) > Number(best.emd.emd))) best.emd = o;
      if (daysToClose !== '' && (!best.close || daysToClose < best.close.daysToClose)) best.close = o;
      if (insp !== '' && (!best.insp || insp < Number(best.insp.inspectionDays))) best.insp = o;
      if (!best.strength || o.strength > best.strength.strength) best.strength = o;
    }
  });
  offers.forEach(function (o) {
    o.best = Object.keys(best).filter(function (k) { return best[k] === o; });
  });
  return offers.sort(function (a, b) { return b.strength - a.strength || Number(b.amount) - Number(a.amount); });
}

/** Creates an offer from an inbox / manual response of type Offer. Caller holds the lock. */
function createOfferFromResponse_(resp) {
  if (!resp.dealId || !resp.offerAmount) return null;
  var exists = readTable_(SHEET.OFFERS).rows.some(function (o) { return o.responseId === resp.id; });
  if (exists) return null;
  var deal = findBy_(SHEET.DEALS, 'id', resp.dealId);
  if (!deal) return null;
  var inv = resp.investorId ? findBy_(SHEET.INVESTORS, 'id', resp.investorId) : null;
  var text = str_(resp.message);
  var emd = (text.match(/\bemd\b[^$\d]{0,20}\$?\s?([\d,]+(?:\.\d+)?\s*k?)/i) || [])[1];
  var insp = (text.match(/(\d{1,2})[\s-]*day[s]?\s*(inspection|due diligence|dd)/i) || [])[1];
  var close = (text.match(/clos\w*\s*(in|within)\s*(\d{1,3})\s*days/i) || [])[2];
  var row = {
    id: shortId_('O-'), dealId: deal.id, property: dealTitle_(deal), investorId: inv ? inv.id : '',
    investorName: inv ? investorName_(inv) : str_(resp.investorName), investorEmail: lc_(resp.investorEmail),
    received: new Date(), amount: num_(resp.offerAmount), assignmentFee: '', emd: emd ? num_(emd.replace(/\s/g, '')) : '',
    inspectionDays: insp ? Number(insp) : '', closingDate: close ? fmtDate_(new Date(Date.now() + Number(close) * 86400000)) : '',
    financing: /cash/i.test(text) ? 'Cash' : /hard money|private lend/i.test(text) ? 'Hard money' : '',
    pof: /proof of funds|pof/i.test(text) && !/no pof|without pof/i.test(text) ? 'Provided' : '',
    status: 'Received', counter: '', source: 'Email (auto)', notes: text.slice(0, 300), updated: new Date(), responseId: resp.id
  };
  var fee = offerFee_(row, deal);
  if (fee !== '') row.assignmentFee = fee;
  appendObjects_(SHEET.OFFERS, [row]);
  advanceStage_(deal.id, 'Offer Received');
  return row;
}

// ---------- client API ----------

function listOffers(dealId) {
  requireRole_('Viewer');
  var invById = {};
  readTable_(SHEET.INVESTORS).rows.forEach(function (i) { invById[i.id] = i; });
  var deals = {};
  readTable_(SHEET.DEALS).rows.forEach(function (d) { deals[d.id] = d; });
  var rows = readTable_(SHEET.OFFERS).rows.filter(function (o) { return !dealId || o.dealId === dealId; });
  var byDeal = {};
  rows.forEach(function (o) { (byDeal[o.dealId] = byDeal[o.dealId] || []).push(o); });
  var out = [];
  Object.keys(byDeal).forEach(function (id) { out = out.concat(scoreOffers_(byDeal[id], deals[id] || {}, invById)); });
  return toClient_(out);
}

/** Side-by-side comparison for one deal. */
function compareOffers(dealId) {
  requireRole_('Viewer');
  var deal = getDeal(dealId);
  return { deal: deal, offers: listOffers(dealId) };
}

/** Create or update an offer. */
function saveOffer(o) {
  requireRole_('Rep');
  return withLock_(function () {
    o = o || {};
    var deal = getDealRow_(o.dealId);
    if (!num_(o.amount)) throw new Error('Enter the offer amount.');
    var inv = o.investorId ? findBy_(SHEET.INVESTORS, 'id', o.investorId) : null;
    if (!inv && !str_(o.investorName)) throw new Error('Choose the buyer or enter a name.');
    if (o.closingDate && !/^\d{4}-\d{2}-\d{2}$/.test(o.closingDate)) throw new Error('Closing date must be a date.');
    var f = {
      dealId: deal.id, property: dealTitle_(deal), investorId: inv ? inv.id : '',
      investorName: inv ? investorName_(inv) : str_(o.investorName), investorEmail: inv ? lc_(inv.email) : lc_(o.investorEmail),
      amount: num_(o.amount), emd: num_(o.emd), inspectionDays: num_(o.inspectionDays), closingDate: str_(o.closingDate),
      financing: str_(o.financing), pof: str_(o.pof), notes: str_(o.notes), updated: new Date()
    };
    f.assignmentFee = o.assignmentFee !== undefined && o.assignmentFee !== '' ? num_(o.assignmentFee) : offerFee_({ amount: f.amount }, deal);
    if (o.id) {
      var ex = findBy_(SHEET.OFFERS, 'id', o.id);
      if (!ex) throw new Error('Offer not found.');
      updateObject_(SHEET.OFFERS, ex._row, f);
      f.id = o.id;
    } else {
      f.id = shortId_('O-');
      f.received = new Date();
      f.status = 'Received';
      f.source = 'Manual';
      appendObjects_(SHEET.OFFERS, [f]);
      advanceStage_(deal.id, 'Offer Received');
    }
    return listOffers(deal.id).filter(function (x) { return x.id === f.id; })[0];
  });
}

/**
 * Changes an offer's contract status.
 *   Accepted → deal moves to Buyer Selected with this buyer; other open offers become Backup.
 *   Under Contract → deal moves to Assignment Signed.
 *   Countered → stores counter amount; deal moves to Negotiating.
 *   Fell Through → records a failed closing for the buyer; deal goes back to Negotiating.
 */
function setOfferStatus(offerId, status, extra) {
  requireRole_('Rep');
  if (OFFER_STATUSES.indexOf(status) === -1) throw new Error('Unknown offer status.');
  extra = extra || {};
  return withLock_(function () {
    var o = findBy_(SHEET.OFFERS, 'id', offerId);
    if (!o) throw new Error('Offer not found.');
    var f = { status: status, updated: new Date() };
    if (status === 'Countered') { f.counter = num_(extra.counter); advanceStage_(o.dealId, 'Negotiating'); }
    updateObject_(SHEET.OFFERS, o._row, f);
    var deal = getDealRow_(o.dealId);
    if (status === 'Accepted') {
      readTable_(SHEET.OFFERS).rows.forEach(function (x) {
        if (x.dealId === o.dealId && x.id !== o.id && ['Received', 'Countered', 'Accepted'].indexOf(x.status) > -1) updateObject_(SHEET.OFFERS, x._row, { status: 'Backup', updated: new Date() });
      });
      var df = { stage: 'Buyer Selected', stageUpdated: new Date(), status: 'Pending', buyerInvestorId: o.investorId || '', buyer: o.investorName, updated: new Date() };
      if (!deal.buyerSelectedOn) df.buyerSelectedOn = new Date();
      if (o.emd !== '') df.emdAmount = o.emd;
      if (str_(o.closingDate)) df.closingDate = str_(o.closingDate);
      updateObject_(SHEET.DEALS, deal._row, df);
    } else if (status === 'Under Contract') {
      updateObject_(SHEET.DEALS, deal._row, { stage: 'Assignment Signed', stageUpdated: new Date(), status: 'Pending', assignmentSigned: new Date(), buyerInvestorId: o.investorId || '', buyer: o.investorName, updated: new Date() });
    } else if (status === 'Fell Through') {
      if (o.investorId) recordBuyerOutcome_(o.investorId, 'default', o.dealId, str_(extra.note));
      if (str_(deal.buyerInvestorId) === str_(o.investorId)) {
        updateObject_(SHEET.DEALS, deal._row, { stage: 'Negotiating', stageUpdated: new Date(), status: 'Available', buyerInvestorId: '', buyer: '', updated: new Date() });
      }
    }
    return compareOffers(o.dealId);
  });
}


// ================= OwnerWatch.gs =================
/**
 * OwnerWatch.gs — free public-records buyer finder for Hampton Roads, Richmond and NE North Carolina.
 *
 * Two kinds of sources:
 *  • "sales"  — live recorded-sale feeds with the buyer, date and price (York County / Yorktown).
 *  • "owners" — public parcel layers with the CURRENT owner but no sale date. We keep a private
 *               snapshot of every parcel's owner; when the locality refreshes its data, every parcel
 *               whose owner changed is a purchase, and the new owner is the buyer.
 *               (Richmond ≈ weekly · Hampton Roads regional parcels ≈ twice a year · NC OneMap ≈ periodically)
 *
 * Investor filter (every source): companies / LLCs / trusts, or individuals whose mailing address is
 * not the property (absentee = investor). Homeowners, governments, banks, churches and HOAs are skipped.
 * Purchases are tagged Residential / Commercial / Land; repeat buyers are grouped and ranked.
 * Free records never show whether a purchase was cash or financed.
 */

var HRGEO_URL = 'https://geo.hrsd.com/hrgeo/rest/services/regionalgis/HRGeo_Parcels_Public/MapServer/0';
var NCONEMAP_URL = 'https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/FeatureServer/1';
var OW_PAGE = 2000;

var WATCH_SOURCES = [
  { key: 'york', label: 'York County (Yorktown)', kind: 'sales', url: 'https://maps.yorkcounty.gov/arcgis/rest/services/AGOservices/Landrecords_Service/FeatureServer/7', market: 'Yorktown' },
  { key: 'richmond', label: 'Richmond', kind: 'owners', provider: 'richmond', url: 'https://services1.arcgis.com/k3vhq11XkBNeeOfM/ArcGIS/rest/services/Parcels/FeatureServer/0', market: 'Richmond', cadence: 'about weekly' },
  { key: 'hr810', label: 'Virginia Beach', kind: 'owners', provider: 'hrgeo', fips: '810', market: 'Virginia Beach', cadence: 'about twice a year' },
  { key: 'hr740', label: 'Portsmouth', kind: 'owners', provider: 'hrgeo', fips: '740', market: 'Portsmouth', cadence: 'about twice a year' },
  { key: 'hr800', label: 'Suffolk', kind: 'owners', provider: 'hrgeo', fips: '800', market: 'Suffolk', cadence: 'about twice a year' },
  { key: 'hr700', label: 'Newport News', kind: 'owners', provider: 'hrgeo', fips: '700', market: 'Newport News', cadence: 'about twice a year' },
  { key: 'hr093', label: 'Isle of Wight (Smithfield)', kind: 'owners', provider: 'hrgeo', fips: '093', market: 'Smithfield', cadence: 'about twice a year' },
  { key: 'hr830', label: 'Williamsburg', kind: 'owners', provider: 'hrgeo', fips: '830', market: 'Williamsburg', cadence: 'about twice a year' },
  { key: 'hr095', label: 'James City County', kind: 'owners', provider: 'hrgeo', fips: '095', market: 'James City County', cadence: 'about twice a year' },
  { key: 'hr073', label: 'Gloucester County', kind: 'owners', provider: 'hrgeo', fips: '073', market: 'Gloucester', cadence: 'about twice a year' },
  { key: 'nc37139', label: 'Elizabeth City (Pasquotank Co.)', kind: 'owners', provider: 'nc', fips: '37139', market: 'Elizabeth City', cadence: 'when the state refreshes' },
  { key: 'nc37029', label: 'Camden County, NC', kind: 'owners', provider: 'nc', fips: '37029', market: 'Camden', cadence: 'when the state refreshes' },
  { key: 'nc37053', label: 'Currituck County (Moyock)', kind: 'owners', provider: 'nc', fips: '37053', market: 'Moyock', cadence: 'when the state refreshes' },
  { key: 'nc37143', label: 'Perquimans County, NC', kind: 'owners', provider: 'nc', fips: '37143', market: 'Hertford', cadence: 'when the state refreshes' },
  { key: 'nc37041', label: 'Chowan County, NC', kind: 'owners', provider: 'nc', fips: '37041', market: 'Edenton', cadence: 'when the state refreshes' }
];
var WATCH_NOT_AVAILABLE = 'Not available from free public feeds: Chesapeake, Hampton and Poquoson (owner names withheld), Henrico, Chesterfield and Hanover (no public owner/sales feed). Cover those with a cash-buyer export sheet (PropStream, BatchLeads, county records) or DealMachine.';

// ---------- shared helpers ----------

var INSTITUTION_RE = /\b(city of|county of|town of|commonwealth|united states|state of|housing authority|redevelopment|association|assn|church|ministr\w*|baptist|methodist|school board|bank|mortgage|federal national|federal home|fannie|freddie|secretary of|hud|veterans|dept of|department of|electric|dominion|railroad|utilit\w*|habitat for humanity|cemetery|condominium|iglesia|mission|temple|mosque|synagogue|tabernacle|fellowship|diocese|university|college|hospital|land trust|community land)\b/i;

function streetKey_(s) { return lc_(s).replace(/\b(street|st|avenue|ave|road|rd|drive|dr|lane|ln|court|ct|boulevard|blvd|circle|cir|way|place|pl)\b/g, '').replace(/[^a-z0-9]/g, '').slice(0, 14); }

/** A real company (LLC, Inc, partners…) — family / living trusts don't count on their own. */
function isCompany_(name) {
  return ENTITY_RE.test(String(name || '').replace(/\b(trusts?|trustees?|revocable|irrevocable|living|family|estate of|life estate)\b/gi, ' '));
}

/**
 * Keeps only investor buyers.
 *   Companies / LLCs: always (unless government, bank, church, HOA…).
 *   Individuals and family trusts (if allowed): not living at the property AND at least one strong signal —
 *     2+ purchases, land / commercial / multi-family, or an out-of-state mailing address.
 *   (A new homeowner's mailing address often still shows their previous home, so "absentee" alone isn't enough.)
 */
function investorFilter_(sales, allowIndividuals, homeState) {
  var groups = {};
  sales.forEach(function (s) {
    if (!str_(s.name) || INSTITUTION_RE.test(s.name)) return;
    if (/government|institution|exempt|non-taxable|ground lease|church|cemetery|utility|right of way|common area/i.test(String(s.type))) return;
    var k = normKey_(s.name);
    (groups[k] = groups[k] || []).push(s);
  });
  var keep = [];
  Object.keys(groups).forEach(function (k) {
    var g = groups[k], name = g[0].name;
    if (isCompany_(name)) { keep = keep.concat(g); return; }
    if (!allowIndividuals) return;
    var absentee = g.every(function (s) {
      if (/land/i.test(String(s.type))) return true; // nobody lives on a vacant lot
      var a = streetKey_(s.addr), m = streetKey_(s.mailStreet || s.mailing);
      return a && m && a !== m;
    });
    if (!absentee) return;
    var mailState = (String(g[0].mailing || '').toUpperCase().match(/,\s*([A-Z]{2})\s*[\d-]*\s*$/) || [])[1];
    var strong = g.length >= 2 || g.some(function (s) { return /land|commercial|multi|apartment|duplex|triplex/i.test(String(s.type)); }) ||
      (mailState && homeState && mailState !== homeState);
    if (strong) keep = keep.concat(g);
  });
  return keep;
}

/** Residential / Commercial / Land from use, zoning and improvement value. */
function propKind_(use, zoning, impValue) {
  var u = lc_(use), z = str_(zoning).toUpperCase();
  if (/vacant|land|\blots?\b|unimproved|acreage|agric|farm|timber/.test(u) || impValue === 0) return 'Vacant Land';
  if (/commerc|business|office|retail|industr|warehouse|apartment|hotel|motel|mixed|shopping|restaurant/.test(u) || /^(B|C|M|I|O|LI|HI|GC|CBD)[-\d]/.test(z)) return 'Commercial';
  return use ? titleCase_(use) : 'Residential';
}

function arcQuery_(url, params) {
  var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
  var res = UrlFetchApp.fetch(url + '/query?' + q + '&f=json', { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Public records server unavailable (' + res.getResponseCode() + ').');
  var j = JSON.parse(res.getContentText());
  if (j.error) throw new Error('Public records query failed: ' + (j.error.message || JSON.stringify(j.error)));
  return j;
}

function mailing_(street, city, state, zip) {
  return [titleCase_(str_(street)), titleCase_(str_(city)), [str_(state).toUpperCase(), str_(zip)].filter(String).join(' ')].filter(String).join(', ');
}

function hash_(s) {
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

// ---------- snapshot storage (private Drive folder) ----------

function owFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('OW_FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recreate */ } }
  var f = rootFolder_().createFolder('Owner snapshots (private)');
  props.setProperty('OW_FOLDER_ID', f.getId());
  return f;
}
function owState_(key) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('OW_' + key) || '{}'); } catch (e) { return {}; } }
function owSave_(key, st) { PropertiesService.getScriptProperties().setProperty('OW_' + key, JSON.stringify(st)); }
function readJsonFile_(id) { if (!id) return null; try { return JSON.parse(DriveApp.getFileById(id).getBlob().getDataAsString()); } catch (e) { return null; } }
function writeJsonFile_(id, name, obj) {
  var s = JSON.stringify(obj);
  if (id) { try { DriveApp.getFileById(id).setContent(s); return id; } catch (e) { /* recreate */ } }
  return owFolder_().createFile(name, s, 'application/json').getId();
}

// ---------- provider adapters ----------

var _hrVersions = null;
function owVersion_(src) {
  if (src.provider === 'hrgeo') {
    if (!_hrVersions) {
      _hrVersions = {};
      arcQuery_(HRGEO_URL, { where: '1=1', groupByFieldsForStatistics: 'FIPS', outStatistics: JSON.stringify([{ statisticType: 'max', onStatisticField: 'LASTUPDATE', outStatisticFieldName: 'v' }]) })
        .features.forEach(function (f) { var a = {}; Object.keys(f.attributes).forEach(function (k) { a[k.toLowerCase()] = f.attributes[k]; }); _hrVersions[a.fips] = a.v; });
    }
    return _hrVersions[src.fips] || null;
  }
  if (src.provider === 'nc') {
    var r = arcQuery_(NCONEMAP_URL, { where: "stcntyfips='" + src.fips + "'", outStatistics: JSON.stringify([{ statisticType: 'max', onStatisticField: 'transfdate', outStatisticFieldName: 'v' }]) });
    return r.features && r.features[0] ? r.features[0].attributes.v : null;
  }
  if (src.provider === 'richmond') {
    var res = UrlFetchApp.fetch(src.url + '?f=json', { muteHttpExceptions: true });
    var j = JSON.parse(res.getContentText() || '{}');
    return j.editingInfo ? (j.editingInfo.dataLastEditDate || j.editingInfo.lastEditDate) : null;
  }
  return null;
}

/** One page of parcels after `lastOid`, normalized. */
function owPage_(src, lastOid) {
  var url, where, oid, fields, map;
  if (src.provider === 'hrgeo') {
    url = HRGEO_URL; oid = 'OBJECTID'; where = "FIPS='" + src.fips + "'";
    fields = 'OBJECTID,PARCELID,OWNERNME1,PSTLADDRESS,PSTLCITY,MLADDRESS,MLCITY,MLSTATE,MLZIP5,ZONING,IMPVALUE,TOTVALUE,CALCAREA';
    map = function (a) { return { id: a.PARCELID || a.OBJECTID, owner: a.OWNERNME1, addr: a.PSTLADDRESS, city: a.PSTLCITY || src.market, mail: mailing_(a.MLADDRESS, a.MLCITY, a.MLSTATE, a.MLZIP5), mailStreet: a.MLADDRESS, use: '', zoning: a.ZONING, imp: a.IMPVALUE, value: a.TOTVALUE, acres: a.CALCAREA }; };
  } else if (src.provider === 'nc') {
    url = NCONEMAP_URL; oid = 'objectid'; where = "stcntyfips='" + src.fips + "'";
    fields = 'objectid,parno,ownname,siteadd,scity,mailadd,mcity,mstate,mzip,parusedesc,improvval,parval,gisacres';
    map = function (a) { return { id: a.parno || a.objectid, owner: a.ownname, addr: a.siteadd, city: a.scity || src.market, mail: mailing_(a.mailadd, a.mcity, a.mstate, a.mzip), mailStreet: a.mailadd, use: a.parusedesc, zoning: '', imp: a.improvval, value: a.parval, acres: a.gisacres }; };
  } else {
    url = src.url; oid = 'OBJECTID'; where = '1=1';
    fields = 'OBJECTID,ParcelID,OwnerName,AsrLocationBldgNo,MailAddress,MailCity,MailState,MailZip,PropertyClass,LandUse,LandSqFt,DwellingValue,TotalValue';
    map = function (a) { return { id: a.ParcelID || a.OBJECTID, owner: a.OwnerName, addr: a.AsrLocationBldgNo, city: 'Richmond', mail: mailing_(a.MailAddress, a.MailCity, a.MailState, a.MailZip), mailStreet: a.MailAddress, use: a.LandUse || a.PropertyClass, zoning: '', imp: a.DwellingValue, value: a.TotalValue, acres: a.LandSqFt ? a.LandSqFt / 43560 : '' }; };
  }
  var r = arcQuery_(url, { where: where + ' AND ' + oid + ' > ' + Number(lastOid || 0), outFields: fields, orderByFields: oid + ' ASC', resultRecordCount: OW_PAGE, returnGeometry: 'false' });
  var feats = r.features || [];
  return {
    rows: feats.map(function (f) {
      var x = map(f.attributes);
      x.oid = f.attributes[oid];
      x.owner = str_(x.owner).replace(/\s*[\/&]\s*$/, '').replace(/\s+\/\s*/g, ' & ').trim();
      x.addr = str_(x.addr).replace(/^0+\s+/, '').replace(/^0+(\d)/, '$1');
      if (!/[a-z]/i.test(x.addr)) x.addr = '';
      if (!/[a-z]/i.test(str_(x.city))) x.city = src.market;
      return x;
    }),
    more: feats.length >= OW_PAGE || !!r.exceededTransferLimit,
    lastOid: feats.length ? feats[feats.length - 1].attributes[oid] : lastOid
  };
}

// ---------- sources ----------

/** York County live sales: buyer, mailing address, date, price, use, acreage. */
function yorkSales_(src, ctx, s) {
  var days = Math.max(1, parseInt(s.INTAKE_WATCH_DAYS, 10) || 45);
  var minPrice = Number(num_(s.INTAKE_WATCH_MIN_PRICE)) || 0;
  var since = fmtDate_(new Date(Date.now() - days * 86400000), 'yyyy-MM-dd');
  var r = arcQuery_(src.url, {
    where: "transferDate >= DATE '" + since + "' AND consideration >= " + minPrice,
    outFields: 'PID,GPIN,ownerName,ownerAddress1,ownerCity,ownerState,ownerZip,ADDRESS,transferDate,consideration,useDescription,classType,tablzone_DESC,currImprovementVal,legalAcres,GISacres',
    orderByFields: 'transferDate DESC', resultRecordCount: 2000, returnGeometry: 'false'
  });
  var allowInd = bool_(s.INTAKE_WATCH_INDIVIDUALS), sales = [], seen = 0;
  // Bulk deeds repeat the TOTAL price on every parcel: split it evenly across the parcels in that deed.
  var bulk = {};
  (r.features || []).forEach(function (f) { var a = f.attributes; var k = normKey_(a.ownerName) + '|' + a.transferDate + '|' + a.consideration; bulk[k] = (bulk[k] || 0) + 1; });
  (r.features || []).forEach(function (f) {
    var a = f.attributes;
    seen++;
    var nParcels = bulk[normKey_(a.ownerName) + '|' + a.transferDate + '|' + a.consideration] || 1;
    var d = a.transferDate ? new Date(a.transferDate) : null;
    var ref = 'YRK:' + (a.PID || a.GPIN) + ':' + (d ? fmtDate_(d) : '');
    // each purchase is logged once by the Purchase Ledger (ledgerAdd_ skips refs it already has)
    sales.push({
      name: a.ownerName, email: '', phone: '', mailing: mailing_(a.ownerAddress1, a.ownerCity, a.ownerState, a.ownerZip),
      addr: a.ADDRESS, mailStreet: a.ownerAddress1, city: src.market, state: 'VA', date: d, price: Number(a.consideration) ? Math.round(Number(a.consideration) / nParcels) : '',
      type: propKind_(a.useDescription || a.classType, a.tablzone_DESC, a.currImprovementVal), financing: '', saleRef: ref
    });
  });
  var logged = ledgerAdd_(ctx, sales, INTAKE_SOURCES.watch.label);
  return { note: seen + ' recorded sales in ' + days + ' days · ' + logged + ' new investor purchases logged', done: true };
}

/** Owner-change watch for one locality (resumable across runs). */
function ownerWatchStep_(src, ctx, s, deadline) {
  var st = owState_(src.key);
  var v = owVersion_(src);
  if (!v) return { note: 'no data version available', done: true };
  if (!st.scan) {
    if (st.version === v) return { note: 'up to date (data from ' + fmtDate_(new Date(v), 'MMM d, yyyy') + ')', done: true };
    st.scan = { version: v, lastOid: 0, tmp: '', found: 0 };
  }
  var old = st.snap ? readJsonFile_(st.snap) : null; // null → first time: build a baseline only
  var next = st.scan.tmp ? (readJsonFile_(st.scan.tmp) || {}) : {};
  var allowInd = bool_(s.INTAKE_WATCH_INDIVIDUALS), sales = [];
  var more = true, pages = 0;
  while (more && (pages === 0 || Date.now() < deadline)) {
    var pg = owPage_(src, st.scan.lastOid);
    pages++;
    pg.rows.forEach(function (row) {
      var key = row.owner ? hash_(normKey_(row.owner)) : '';
      var prev = old ? old[row.id] : undefined;
      next[row.id] = key;
      if (!old || prev === undefined || !key || prev === key) return;
      var ref = 'OW:' + src.key + ':' + row.id + ':' + st.scan.version;
      // each purchase is logged once by the Purchase Ledger (ledgerAdd_ skips refs it already has)
      sales.push({
        name: row.owner, email: '', phone: '', mailing: row.mail, mailStreet: row.mailStreet, addr: row.addr, city: row.city, state: src.provider === 'nc' ? 'NC' : 'VA',
        date: null, price: '', type: propKind_(row.use, row.zoning, row.imp), financing: '', saleRef: ref,
        acres: row.acres, value: row.value
      });
    });
    st.scan.lastOid = pg.lastOid;
    more = pg.more;
  }
  var periodDays = st.version ? Math.max(1, Math.round((Number(st.scan.version) - Number(st.version)) / 86400000)) : 0;
  if (sales.length) {
    sales.forEach(function (x) { x.periodDays = periodDays; x.date = new Date(Number(st.scan.version)); });
    st.scan.found += ledgerAdd_(ctx, sales, INTAKE_SOURCES.watch.label);
  }
  if (more) {
    st.scan.tmp = writeJsonFile_(st.scan.tmp, 'scan-' + src.key + '.json', next);
    owSave_(src.key, st);
    return { note: 'scanning… (' + Object.keys(next).length.toLocaleString() + ' parcels so far)', done: false };
  }
  var baseline = !old;
  st.snap = writeJsonFile_(st.snap, 'snapshot-' + src.key + '.json', next);
  if (st.scan.tmp) { try { DriveApp.getFileById(st.scan.tmp).setTrashed(true); } catch (e) { /* ignore */ } }
  st.lastChanges = baseline ? 0 : st.scan.found;
  st.version = st.scan.version;
  st.parcels = Object.keys(next).length;
  st.lastScan = new Date().toISOString();
  if (baseline) st.baselineAt = st.lastScan;
  st.scan = null;
  owSave_(src.key, st);
  return { note: baseline ? 'baseline saved (' + st.parcels.toLocaleString() + ' parcels) — buyers appear when the data next updates' : st.lastChanges + ' investor purchases logged (data ' + fmtDate_(new Date(Number(st.version)), 'MMM d, yyyy') + ')', done: true };
}

function watchAreas_() {
  var chosen = list_(getSettings_().INTAKE_WATCH_AREAS);
  return WATCH_SOURCES.filter(function (w) { return !chosen.length || chosen.indexOf(w.key) > -1; });
}

/** Intake runner: works through every chosen area within a time budget; continues later if needed. */
function watchLeads_(ctx, budgetMs) {
  var s = getSettings_(), deadline = Date.now() + (budgetMs || 90000), notes = [], pending = false;
  _hrVersions = null;
  watchAreas_().forEach(function (src) {
    if (Date.now() > deadline) { pending = true; return; }
    try {
      var r = src.kind === 'sales' ? yorkSales_(src, ctx, s) : ownerWatchStep_(src, ctx, s, deadline);
      if (!r.done) pending = true;
      notes.push(src.label + ': ' + r.note);
      var st = owState_(src.key); st.lastNote = r.note; st.lastChecked = new Date().toISOString(); owSave_(src.key, st);
    } catch (e) {
      notes.push(src.label + ': ' + String(e.message || e));
      var st2 = owState_(src.key); st2.lastNote = 'error — ' + String(e.message || e).slice(0, 140); st2.lastChecked = new Date().toISOString(); owSave_(src.key, st2);
    }
  });
  if (pending) scheduleOwnerWatch_();
  return notes.join(' · ');
}

function scheduleOwnerWatch_() {
  if (!hasTrigger_('runOwnerWatch')) ScriptApp.newTrigger('runOwnerWatch').timeBased().after(60 * 1000).create();
}

/** Trigger: continues long first-time scans (large cities take a few runs). */
function runOwnerWatch() {
  deleteTriggers_('runOwnerWatch');
  if (!_runStart) _runStart = Date.now();
  var out = withLock_(function () {
    var ctx = intakeCtx_();
    ctx.cur = { added: 0, updated: 0, duplicate: 0, skipped: 0 };
    var note = watchLeads_(ctx, 90000);   // short turns: the scan continues in the next one
    ledgerMinBuysUpdate_();
    ledgerPromote_(ctx);
    flushIntake_(ctx);
    return { note: note, added: ctx.adds.length };
  });
  if (out && out.added) contactPhase_({});
  return out;
}

function watchStatus_() {
  var chosen = list_(getSettings_().INTAKE_WATCH_AREAS);
  return {
    areas: WATCH_SOURCES.map(function (w) {
      var st = owState_(w.key);
      return {
        key: w.key, label: w.label, kind: w.kind, cadence: w.cadence || 'daily', on: !chosen.length || chosen.indexOf(w.key) > -1,
        dataDate: st.version ? fmtDate_(new Date(Number(st.version)), 'MMM d, yyyy') : '', baselineAt: st.baselineAt || '', scanning: !!st.scan,
        lastNote: st.lastNote || '', lastChecked: st.lastChecked || '', parcels: st.parcels || 0
      };
    }),
    notAvailable: WATCH_NOT_AVAILABLE
  };
}


// ================= Portfolio.gs =================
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


// ================= PublicRecords.gs =================
/**
 * PublicRecords.gs — finds ACTIVE investor buyers from recent recorded sales, automatically.
 *
 *  • DealMachine (paid, all your areas): properties that SOLD in the last N days where the buyer
 *    used no mortgage (cash) — and optionally a private / hard-money lender — and the new owner
 *    doesn't live there. Returns the owner's name, mailing address and (optionally) phone + email.
 *    API: https://api.docs.dealmachine.com  (key from dealmachine.com/settings/developer)
 *
 *    Also finds NEW-CONSTRUCTION / LAND buyers: owners paying cash for residential vacant land or
 *    development lots who own several properties (builders and developers, not one-time lot buyers).
 *
 *  • County records (free): City of Norfolk "Property Assessment and Sales" open data —
 *    every recorded transfer with buyer (grantee), date and price. Free data has no mortgage info,
 *    so by default only company / LLC / trust buyers are kept (the likely investors).
 *
 * Each sale is processed once (tracked in the Buyer Intake Log). Sales by the same owner are grouped
 * into one buyer whose buy box is built from what they bought. Everyone lands in New Buyers as
 * Pending Review — nobody receives deals until you approve them.
 */

var DM_BASE = 'https://api.v2.dealmachine.com/v1';

/** Your markets as county FIPS codes (Virginia independent cities are their own "county"). */
var DM_AREAS = [
  { fips: '51810', name: 'Virginia Beach', region: 'Hampton Roads' },
  { fips: '51710', name: 'Norfolk', region: 'Hampton Roads' },
  { fips: '51550', name: 'Chesapeake', region: 'Hampton Roads' },
  { fips: '51740', name: 'Portsmouth', region: 'Hampton Roads' },
  { fips: '51800', name: 'Suffolk', region: 'Hampton Roads' },
  { fips: '51650', name: 'Hampton', region: 'Hampton Roads' },
  { fips: '51700', name: 'Newport News', region: 'Hampton Roads' },
  { fips: '51735', name: 'Poquoson', region: 'Hampton Roads' },
  { fips: '51199', name: 'York County', region: 'Hampton Roads' },
  { fips: '51830', name: 'Williamsburg', region: 'Hampton Roads' },
  { fips: '51095', name: 'James City County', region: 'Hampton Roads' },
  { fips: '51093', name: 'Isle of Wight County', region: 'Hampton Roads' },
  { fips: '51073', name: 'Gloucester County', region: 'Hampton Roads' },
  { fips: '51760', name: 'Richmond City', region: 'Richmond' },
  { fips: '51087', name: 'Henrico County', region: 'Richmond' },
  { fips: '51041', name: 'Chesterfield County', region: 'Richmond' },
  { fips: '51085', name: 'Hanover County', region: 'Richmond' },
  { fips: '37139', name: 'Pasquotank County (Elizabeth City)', region: 'Elizabeth City, NC' },
  { fips: '37029', name: 'Camden County', region: 'Elizabeth City, NC' },
  { fips: '37053', name: 'Currituck County', region: 'Elizabeth City, NC' },
  { fips: '37143', name: 'Perquimans County', region: 'Elizabeth City, NC' },
  { fips: '37041', name: 'Chowan County', region: 'Elizabeth City, NC' }
];

// ---------- shared: turn individual sales into grouped buyer leads ----------

/**
 * sales: [{ name, contactFirst, contactLast, email, phone, phoneNote, mailing, addr, city, state,
 *           date (Date), price, type, financing ('cash'|'hard money'|''), saleRef }]
 */
function groupSales_(sales, days, sourceNote) {
  var groups = {}, order = [];
  sales.forEach(function (s) {
    if (!str_(s.name)) return;
    var entity = ENTITY_RE.test(s.name);
    // companies group by name (their sales often carry different contacts); people by email or name + address
    var key = entity ? 'co|' + normKey_(s.name) : (s.email || normKey_(s.name) + '|' + normKey_(String(s.mailing || s.addr).split(',')[0]));
    if (!groups[key]) { groups[key] = { s: s, buys: [] }; order.push(key); }
    var g = groups[key];
    if (!g.s.email && s.email) g.s.email = s.email;
    if (!g.s.phone && s.phone) g.s.phone = s.phone;
    if (!g.s.contactFirst && s.contactFirst) { g.s.contactFirst = s.contactFirst; g.s.contactLast = s.contactLast; }
    g.buys.push(s);
  });
  return order.map(function (k) {
    var g = groups[k], s = g.s;
    g.buys.sort(function (a, b) { return (b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0); });
    var prices = g.buys.map(function (b) { return Number(b.price) || 0; }).filter(function (p) { return p >= 1000; });
    var cities = [], types = [], fin = [];
    g.buys.forEach(function (b) {
      var c = titleCase_(b.city);
      if (c && cities.indexOf(c) === -1) cities.push(c);
      var t = normalizePropType_(b.type);
      if (t && types.indexOf(t) === -1) types.push(t);
      if (b.financing && fin.indexOf(b.financing) === -1) fin.push(b.financing);
    });
    var entity = ENTITY_RE.test(s.name);
    var first = '', last = '', company = '';
    if (entity) { company = titleCase_(s.name); first = titleCase_(s.contactFirst || ''); last = titleCase_(s.contactLast || ''); }
    else if (s.contactFirst) { first = titleCase_(s.contactFirst); last = titleCase_(s.contactLast || ''); }
    else if (s.name.indexOf(',') > -1) { last = titleCase_(s.name.split(',')[0]); first = titleCase_(s.name.split(',')[1].trim().split(/\s+/)[0]); }
    else { var p = titleCase_(s.name).split(/\s+/); first = p.shift(); last = p.join(' '); }
    var summary = g.buys.slice(0, 5).map(function (b) {
      return [titleCase_(b.addr), titleCase_(b.city)].filter(String).join(', ') + (b.price ? ' — ' + money_(b.price) : '') +
        (b.financing ? ', ' + b.financing : '') + (/land|lot|development|acre/i.test(String(b.type)) ? ' · land' : '') + (b.date ? ' (' + fmtDate_(b.date, 'MMM d, yyyy') + ')' : '');
    }).join('; ') + (g.buys.length > 5 ? '; +' + (g.buys.length - 5) + ' more' : '');
    var how = fin.length === 1 ? ' with ' + fin[0] : fin.length ? ' (cash / hard money)' : '';
    var landBuys = g.buys.filter(function (b) { return /land|lot|development|acre/i.test(String(b.type)); }).length;
    var cats = [];
    if (fin.indexOf('cash') > -1) cats.push('Cash Buyer');
    if (g.buys.some(function (b) { return /commercial/i.test(String(b.type)); })) {
      cats.push(list_(getSettings_().CATEGORIES).filter(function (c) { return /commercial/i.test(c); })[0] || 'Commercial Buyer');
    }
    if (landBuys) {
      var dev = list_(getSettings_().CATEGORIES).filter(function (c) { return /develop|builder|construction/i.test(c); })[0] || 'Developer';
      cats.push(dev);
    }
    var notes = [];
    if (sourceNote) notes.push(sourceNote);
    if (s.phoneNote) notes.push(s.phoneNote);
    if (!s.email) notes.push('Needs an email address before approval (skip trace this owner).');
    return {
      firstName: first, lastName: last, company: company, email: s.email || '', phone: s.phone || '',
      mailingAddress: s.mailing || '', categories: cats.join(', '),
      markets: cities.join(', '), propertyTypes: types.join(', '),
      minPrice: prices.length ? Math.floor(Math.min.apply(null, prices) * 0.8 / 5000) * 5000 : '',
      maxPrice: prices.length ? Math.ceil(Math.max.apply(null, prices) * 1.2 / 5000) * 5000 : '',
      criteria: (landBuys ? 'New-construction / land buyer. ' : '') + 'Bought ' + g.buys.length + ' propert' + (g.buys.length === 1 ? 'y' : 'ies') +
        (landBuys ? ' (' + landBuys + ' land/lot' + (landBuys === 1 ? '' : 's') + ')' : '') + how + ' in the last ' + days + ' days' +
        (prices.length ? ', ' + money_(Math.min.apply(null, prices)) + (prices.length > 1 ? '–' + money_(Math.max.apply(null, prices)) : '') : '') + '.',
      purchases: summary, purchaseCount: g.buys.length, lastPurchase: g.buys[0].date ? fmtDate_(g.buys[0].date) : '',
      lastPurchaseAddress: [titleCase_(g.buys[0].addr), titleCase_(g.buys[0].city), String(g.buys[0].state || '').toUpperCase() + (g.buys[0].zip ? ' ' + g.buys[0].zip : '')].filter(function (x) { return str_(x); }).join(', '),
      notes: notes.join(' '),
      _refs: g.buys.map(function (b) { return b.saleRef; })
    };
  });
}

/** Adds grouped leads; if the buyer already exists, their purchase history is extended. */
function addRecordLeads_(ctx, sourceLabel, leads) {
  leads.forEach(function (lead) {
    var refs = lead._refs; delete lead._refs;
    var existing = (lead.email && ctx.byEmail[lc_(lead.email)]) || ctx.byKey[ownerKey_(lead)];
    var total = lead._total; delete lead._total;
    if (existing) {
      if (total) {
        // ledger promotions know the buyer's full purchase count; older history may repeat the same sales
        var had = normKey_(existing.purchases);
        var newOnes = (lead._addrs || []).filter(function (a) { return a && had.indexOf(normKey_(a)) === -1; }).length;
        lead.purchaseCount = Math.max(total, (Number(existing.purchaseCount) || 0) + newOnes);
        var seenAddr = {};
        lead.purchases = (lead.purchases + '; ' + str_(existing.purchases)).split(/;\s*/).filter(function (p) {
          var k = normKey_(p.split(' — ')[0]);
          if (!p || /^\+\d+ more$/.test(p) || seenAddr[k]) return false;
          seenAddr[k] = true; return true;
        }).join('; ').slice(0, 900);
      } else {
        lead.purchaseCount = (Number(existing.purchaseCount) || 0) + lead.purchaseCount;
        if (str_(existing.purchases)) lead.purchases = (lead.purchases + '; ' + existing.purchases).slice(0, 900);
      }
    }
    delete lead._addrs;
    addLead_(ctx, sourceLabel, lead, refs.join(';'), lead.purchases);
    refs.forEach(function (r) { ctx.refs[r] = true; });
  });
}

// ---------- DealMachine ----------

function dmKey_() {
  return PropertiesService.getScriptProperties().getProperty('DM_API_KEY') || '';
}

function dmMonthKey_() { return 'DM_CREDITS_' + fmtDate_(new Date(), 'yyyyMM'); }
function dmCreditsUsed_() { return parseInt(PropertiesService.getScriptProperties().getProperty(dmMonthKey_()) || '0', 10) || 0; }
function dmAddCredits_(n) {
  if (!n) return;
  PropertiesService.getScriptProperties().setProperty(dmMonthKey_(), String(dmCreditsUsed_() + Number(n)));
}

/** Calls the DealMachine API. Retries once on rate limit / temporary outage. */
function dmFetch_(method, path, body) {
  var key = dmKey_();
  if (!key) throw new Error('Add your DealMachine API key first (New Buyers → DealMachine).');
  for (var attempt = 0; attempt < 2; attempt++) {
    var opts = { method: method, muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + key } };
    if (body) { opts.contentType = 'application/json'; opts.payload = JSON.stringify(body); }
    var res = UrlFetchApp.fetch(DM_BASE + path, opts);
    var code = res.getResponseCode();
    var json = {};
    try { json = JSON.parse(res.getContentText() || '{}'); } catch (e) { json = {}; }
    if (code >= 200 && code < 300) return json;
    var err = json.error || {};
    if ((code === 429 || code === 503) && attempt === 0) {
      var wait = Number((err.details && err.details.retry_after) || res.getHeaders()['Retry-After'] || 5);
      if (code === 429 && err.details && err.details.limit_type === 'day') break;
      Utilities.sleep(Math.min(Math.max(wait, 1), 25) * 1000);
      continue;
    }
    var msg = {
      401: 'DealMachine rejected the API key (invalid or revoked). Create a new key at dealmachine.com/settings/developer.',
      402: 'Your DealMachine account is out of data credits for this month.',
      403: err.code === 'subscription_required' ? 'Your DealMachine plan does not include API data access. Upgrade your DealMachine plan to use this source.' : 'DealMachine refused this request (permissions).',
      429: 'DealMachine daily request limit reached — it will continue on the next run.'
    }[code] || ('DealMachine error ' + code + ': ' + (err.message || res.getContentText().slice(0, 200)));
    throw new Error(msg);
  }
  throw new Error('DealMachine is busy right now — it will try again on the next run.');
}

function dmAreas_() {
  var chosen = list_(getSettings_().INTAKE_DM_COUNTIES);
  return DM_AREAS.filter(function (a) { return !chosen.length || chosen.indexOf(a.fips) > -1; });
}

/** One search body. kind: 'cash' (no mortgage) or 'hard money' (private-lender first mortgage). */
function dmQuery_(kind, fipsList, s, landIds) {
  var days = Math.max(1, parseInt(s.INTAKE_DM_DAYS, 10) || 14);
  var filters = [
    { filter_id: 'last_sale_date', operator: 'relative_time', value: { value: days, unit: 'days', direction: 'ago', comparison: 'less_than' } },
    { filter_id: 'is_bank_owned', value: false },
    { filter_id: 'is_intra_family_transfer', value: false }
  ];
  if (kind === 'land') {
    // Builders / developers: cash purchases of residential land or lots by owners with several properties
    filters.push({ filter_id: 'num_mortgages', operator: 'equals', value: 0 });
    if (landIds && landIds.additional.length) filters.push({ filter_id: 'additional_property_types', operator: 'contains_any', value: landIds.additional });
    else filters.push({ filter_id: 'property_type', operator: 'contains_any', value: landIds ? landIds.primary : [] });
    var minOwned = Math.max(1, parseInt(s.INTAKE_DM_LAND_MIN_OWNED, 10) || 2);
    filters.push({ filter_id: 'ppm_num_properties_owned_by_owner', operator: 'greater_than_or_equal', value: minOwned });
  } else {
    if (kind === 'cash') filters.push({ filter_id: 'num_mortgages', operator: 'equals', value: 0 });
    else filters.push({ filter_id: 'is_mortgage_1_private_lender', value: true });
    if (bool_(s.INTAKE_DM_ABSENTEE)) filters.push({ filter_id: 'has_absentee_owners', value: true });
  }
  var minPrice = Number(num_(kind === 'land' ? s.INTAKE_DM_LAND_MIN_PRICE : s.INTAKE_DM_MIN_PRICE)) || 0;
  if (minPrice > 0) filters.push({ filter_id: 'last_sale_price', operator: 'greater_than_or_equal', value: minPrice });
  return {
    locations: fipsList.map(function (f) { return { type: 'county', code: f }; }),
    anchor: 'properties',
    contact_audience: bool_(s.INTAKE_DM_CONTACTS) ? 'owners' : 'none',
    filters: filters,
    fields: ['owner_1_full_name', 'owner_mailing_address_full', 'last_sale_date', 'last_sale_price', 'property_type'],
    sort: [{ field_id: 'last_sale_date', direction: 'desc' }]
  };
}

/** Option-ID → label map for property_type (cached; free endpoint). */
function dmTypeLabels_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('dm_type_labels');
  if (hit) { try { return JSON.parse(hit); } catch (e) { /* refetch */ } }
  var map = {};
  try {
    var res = dmFetch_('get', '/filters?source_type=properties&search=' + encodeURIComponent('Property Type') + '&per_page=50');
    (res.data || []).forEach(function (f) {
      if (f.filter_id === 'property_type') (f.options || []).forEach(function (o) { map[String(o.option_id)] = o.label; });
    });
    cache.put('dm_type_labels', JSON.stringify(map), 21600);
  } catch (e) { /* labels are optional */ }
  return map;
}

/**
 * Option IDs for residential land: property_type "Vacant Land" / "Development Site", and the granular
 * additional_property_types whose label is residential land or lots (looked up live; cached).
 */
function dmLandTypeIds_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('dm_land_ids');
  if (hit) { try { return JSON.parse(hit); } catch (e) { /* refetch */ } }
  var out = { primary: [], additional: [] };
  var page = 1;
  while (page <= 4) {
    var res = dmFetch_('get', '/filters?source_type=properties&search=' + encodeURIComponent('Property Type') + '&per_page=50&page=' + page);
    (res.data || []).forEach(function (f) {
      (f.options || []).forEach(function (o) {
        var l = String(o.label || '');
        if (f.filter_id === 'property_type' && /vacant land|development site/i.test(l)) out.primary.push(o.option_id);
        if (f.filter_id === 'additional_property_types' && /resid|single|sfr|subdivi|townhouse|duplex|multi/i.test(l) && /vacant|land|lot|acre/i.test(l)) out.additional.push(o.option_id);
      });
    });
    if (!res.pagination || !res.pagination.has_next_page) break;
    page++;
  }
  cache.put('dm_land_ids', JSON.stringify(out), 21600);
  return out;
}

/** Picks the best contact: likely owner, mobile not on Do-Not-Call, deliverable email. */
function dmBestContact_(contacts) {
  var cs = (contacts || []).slice().sort(function (a, b) { return (b.is_likely_owner ? 1 : 0) - (a.is_likely_owner ? 1 : 0); });
  var out = { first: '', last: '', email: '', phone: '', phoneNote: '' };
  cs.some(function (c) {
    if (!out.first && (c.first_name || c.last_name)) { out.first = c.first_name || ''; out.last = c.last_name || ''; }
    if (!out.email) {
      var em = (c.emails || []).filter(function (e) { return e && e.address && !/undeliverable|invalid/i.test(e.verification_status || ''); })[0];
      if (em) out.email = lc_(em.address);
    }
    if (!out.phone) {
      var ph = (c.phones || []).filter(function (p) { return p && p.number; });
      var ok = ph.filter(function (p) { return !p.do_not_call; });
      var best = ok.filter(function (p) { return /wireless|mobile/i.test(p.type || ''); })[0] || ok[0];
      if (best) out.phone = formatPhone_(best.number);
      else if (ph.length && !out.phoneNote) out.phoneNote = 'Phone ' + formatPhone_(ph[0].number) + ' is on the Do-Not-Call list.';
    }
    return out.email && out.phone;
  });
  return out;
}

function formatPhone_(n) {
  var d = String(n || '').replace(/\D/g, '');
  if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
  return d.length === 10 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : String(n || '');
}

function dmLeads_(ctx) {
  var s = getSettings_();
  if (!dmKey_()) return 'Add your DealMachine API key to turn this on.';
  var areas = dmAreas_();
  if (!areas.length) return 'Pick at least one county.';
  var sales = [], fetched = 0, creditsUsed = 0, notes = [];
  var maxRun = Math.max(1, parseInt(s.INTAKE_DM_MAX_PER_RUN, 10) || 100);
  var cap = Math.max(0, parseInt(s.INTAKE_DM_MONTHLY_CAP, 10) || 0);
  var kinds = ['cash'];
  if (bool_(s.INTAKE_DM_HARD_MONEY)) kinds.push('hard money');
  var landIds = null;
  if (bool_(s.INTAKE_DM_LAND)) {
    landIds = dmLandTypeIds_();
    if (landIds.primary.length || landIds.additional.length) kinds.push('land');
    else notes.push('Land search skipped: DealMachine did not return land property types.');
  }
  var labels = dmTypeLabels_();

  var chunks = [];
  for (var i = 0; i < areas.length; i += 15) chunks.push(areas.slice(i, i + 15).map(function (a) { return a.fips; }));

  var perKind = Math.ceil(maxRun / kinds.length); // share the per-run limit fairly between searches
  var counts = { cash: 0, 'hard money': 0, land: 0 };
  outer:
  for (var k = 0; k < kinds.length; k++) {
    var kindFetched = 0;
    for (var c = 0; c < chunks.length; c++) {
      var page = 1;
      while (true) {
        var room = Math.min(perKind - kindFetched, maxRun - fetched);
        if (cap) room = Math.min(room, cap - dmCreditsUsed_());
        if (cap && dmCreditsUsed_() >= cap) { notes.push('Monthly credit limit reached (' + cap + ').'); break outer; }
        if (room <= 0) { if (fetched >= maxRun) { notes.push('Per-run limit reached (' + maxRun + ').'); break outer; } break; }
        var body = dmQuery_(kinds[k], chunks[c], s, landIds);
        body.page = page;
        body.per_page = Math.min(100, room);
        var res = dmFetch_('post', '/properties/search', body);
        var used = (res.credits && Number(res.credits.used)) || 0;
        creditsUsed += used; dmAddCredits_(used);
        (res.data || []).forEach(function (p) {
          fetched++; kindFetched++; counts[kinds[k]]++;
          var ref = 'DM:' + p.dm_property_id + ':' + (p.last_sale_date || '');
          if (ctx.refs[ref]) return;
          var who = dmBestContact_(p.contacts);
          var type = Array.isArray(p.property_type) ? p.property_type.map(function (id) { return labels[String(id)] || ''; }).filter(String)[0] : p.property_type;
          sales.push({
            name: str_(p.owner_1_full_name) || (who.first + ' ' + who.last).trim(), contactFirst: who.first, contactLast: who.last,
            email: who.email, phone: who.phone, phoneNote: who.phoneNote, mailing: titleCase_(p.owner_mailing_address_full || ''),
            addr: p.address, city: p.city, state: p.state, date: parseDateLoose_(p.last_sale_date), price: p.last_sale_price,
            type: type || (kinds[k] === 'land' ? 'Vacant Land' : ''), financing: kinds[k] === 'land' ? 'cash' : kinds[k], saleRef: ref
          });
        });
        var pg = res.pagination || {};
        if (!pg.has_next_page || !(res.data || []).length) break;
        page++;
      }
    }
  }
  var days = Math.max(1, parseInt(s.INTAKE_DM_DAYS, 10) || 14);
  addRecordLeads_(ctx, INTAKE_SOURCES.dealmachine.label, groupSales_(sales, days, 'Found by DealMachine from recorded sales.'));
  return fetched + ' recent sales checked (' + kinds.map(function (x) { return counts[x] + ' ' + x; }).join(', ') + ') · ' + creditsUsed + ' credits used (' + dmCreditsUsed_() + (cap ? ' of ' + cap : '') + ' this month).' + (notes.length ? ' ' + notes.join(' ') : '');
}

// ---------- Free county records: Norfolk open data ----------

var NORFOLK_HOST = 'https://data.norfolk.gov';

/** Finds the newest "Property Assessment and Sales - FYxx" dataset (it rolls over every July). */
function norfolkDataset_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('norfolk_sales_ds');
  if (hit) return hit;
  var res = UrlFetchApp.fetch(NORFOLK_HOST + '/api/views/metadata/v1?limit=500', { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Norfolk open data is unavailable right now (' + res.getResponseCode() + ').');
  var best = null;
  JSON.parse(res.getContentText()).forEach(function (d) {
    var m = String(d.name || '').match(/^Property Assessment and Sales - FY\s?(\d+)$/i);
    if (m && (!best || Number(m[1]) > best.fy)) best = { fy: Number(m[1]), id: d.id };
  });
  if (!best) throw new Error('Could not find Norfolk\'s property sales dataset.');
  cache.put('norfolk_sales_ds', best.id, 43200);
  return best.id;
}

function countyLeads_(ctx) {
  var s = getSettings_();
  var days = Math.max(1, parseInt(s.INTAKE_COUNTY_DAYS, 10) || 30);
  var minPrice = Number(num_(s.INTAKE_COUNTY_MIN_PRICE)) || 0;
  var since = fmtDate_(new Date(Date.now() - days * 86400000), "yyyy-MM-dd'T'00:00:00");
  var ds = norfolkDataset_();
  var url = NORFOLK_HOST + '/resource/' + ds + '.json?' + [
    '$where=' + encodeURIComponent("transfer_date >= '" + since + "' AND consideration >= " + minPrice),
    '$order=' + encodeURIComponent('transfer_date DESC'),
    '$limit=5000',
    '$select=' + encodeURIComponent('parcel_id,owner,grantee,transfer_date,consideration,property_street_number,property_street_direction,property_street_name,property_street_type,unit_number,property_city,property_zip,property_use')
  ].join('&');
  var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Norfolk open data query failed (' + res.getResponseCode() + ').');
  var rows = JSON.parse(res.getContentText());
  var entitiesOnly = bool_(s.INTAKE_COUNTY_ENTITIES_ONLY);
  var sales = [], kept = 0;
  rows.forEach(function (r) {
    var buyer = str_(r.grantee) || str_(r.owner);
    if (!buyer) return;
    if (entitiesOnly && !ENTITY_RE.test(buyer)) return;
    if (INSTITUTION_RE.test(buyer)) return;
    var ref = 'NFK:' + r.parcel_id + ':' + String(r.transfer_date || '').slice(0, 10);
    kept++;
    // each purchase is logged once by the Purchase Ledger (ledgerAdd_ skips refs it already has)
    var addr = [r.property_street_number, r.property_street_direction, r.property_street_name, r.property_street_type].filter(Boolean).join(' ') + (r.unit_number ? ' #' + r.unit_number : '');
    sales.push({
      name: buyer, email: '', phone: '', mailing: '', addr: addr, city: r.property_city || 'Norfolk', state: 'VA',
      date: parseDateLoose_(String(r.transfer_date || '').slice(0, 10)), price: Number(r.consideration) || '', type: propKind_(r.property_use, '', undefined),
      financing: '', saleRef: ref
    });
  });
  var logged = ledgerAdd_(ctx, sales, INTAKE_SOURCES.county.label);
  return rows.length + ' Norfolk sales in the last ' + days + ' days, ' + kept + (entitiesOnly ? ' to companies / LLCs' : ' kept') + ' · ' + logged + ' new investor purchases logged.';
}

// ---------- client API ----------

/** Saves (and tests) the DealMachine API key. The key is stored privately, never in the sheet. */
function saveDealMachineKey(key) {
  requireRole_('Owner');
  key = str_(key);
  var props = PropertiesService.getScriptProperties();
  if (!key) { props.deleteProperty('DM_API_KEY'); return getIntakeStatus(); }
  if (!/^dm_[a-z]{2}_live_[A-Za-z0-9_\-]{8,}$/.test(key)) throw new Error('That doesn\'t look like a DealMachine API key (it starts with dm_sk_live_).');
  var old = props.getProperty('DM_API_KEY');
  props.setProperty('DM_API_KEY', key);
  try {
    dmFetch_('get', '/account');
  } catch (e) {
    if (old) props.setProperty('DM_API_KEY', old); else props.deleteProperty('DM_API_KEY');
    throw e;
  }
  // connecting DealMachine turns on its buyer search and automatic skip tracing of buyers missing an email
  if (!old) setSetting_('INTAKE_DM_ON', 'TRUE');   // paid skip tracing stays off until you turn it on
  return getIntakeStatus();
}

/** Free preview: how many recent cash / hard-money sales match right now (count endpoints cost no credits). */
function previewDealMachine() {
  requireRole_('Rep');
  var s = getSettings_();
  var fips = dmAreas_().map(function (a) { return a.fips; });
  var out = {};
  var landIds = dmLandTypeIds_();
  ['cash', 'hard money', 'land'].forEach(function (kind) {
    var total = 0;
    if (kind === 'land' && !landIds.primary.length && !landIds.additional.length) { out[kind] = 0; return; }
    for (var i = 0; i < fips.length; i += 15) {
      var res = dmFetch_('post', '/properties/search/count', dmQuery_(kind, fips.slice(i, i + 15), s, landIds));
      total += Number(res.total_properties) || 0;
    }
    out[kind] = total;
  });
  return { cash: out.cash, hardMoney: out['hard money'], land: out.land, days: parseInt(s.INTAKE_DM_DAYS, 10) || 14, counties: fips.length };
}


// ================= Scrub.gs =================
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


// ================= SkipTrace.gs =================
/**
 * Automatic skip tracing (BatchData API, v3 Property Skip Trace).
 *
 * Buyers found in public records usually have no email. After every intake run,
 * buyers missing an email are skip traced automatically: the best email, the best
 * phone and the contact person (for LLCs) are filled in, and the rest are kept in
 * the notes. BatchData only bills for properties it matches, and the app keeps a
 * monthly match limit. The API key is stored privately in script properties.
 *
 * Docs: https://developer.batchdata.com/docs/batchdata/batchdata-v3/operations/create-a-property-skip-trace
 */

var BD_SKIPTRACE_URL = 'https://api.batchdata.com/api/v3/property/skip-trace';
var BD_BATCH = 25;   // properties per request (API allows 100; smaller keeps each call well under the timeout)

function bdKey_() { return PropertiesService.getScriptProperties().getProperty('BD_API_KEY') || ''; }
function bdMonthKey_() { return 'BD_MATCHES_' + fmtDate_(new Date(), 'yyyyMM'); }
function bdMatchesUsed_() { return parseInt(PropertiesService.getScriptProperties().getProperty(bdMonthKey_()) || '0', 10) || 0; }
function bdAddMatches_(n) {
  if (!n) return;
  PropertiesService.getScriptProperties().setProperty(bdMonthKey_(), String(bdMatchesUsed_() + Number(n)));
}

/** POSTs to BatchData. Retries once on rate limit / temporary outage. */
function bdFetch_(body, key) {
  key = key || bdKey_();
  if (!key) throw new Error('Add your BatchData API key first (New Buyers → Automatic Skip Trace).');
  for (var attempt = 0; attempt < 2; attempt++) {
    var res = UrlFetchApp.fetch(BD_SKIPTRACE_URL, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true, followRedirects: false,
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' }, payload: JSON.stringify(body)
    });
    var code = res.getResponseCode();
    var json = {};
    try { json = JSON.parse(res.getContentText() || '{}'); } catch (e) { json = {}; }
    if (code >= 200 && code < 300) return json;
    if ((code === 429 || code >= 502) && attempt === 0) { Utilities.sleep(8000); continue; }
    var msg = (json.status && (json.status.message || json.status.text)) || res.getContentText().slice(0, 200);
    throw new Error({
      401: 'BatchData rejected the API key (' + msg + '). Copy the key again from app.batchdata.com → Settings → API Tokens.',
      403: 'Your BatchData account can\'t use skip trace (' + msg + '). Check the token\'s permissions or your plan.',
      402: 'Your BatchData account is out of funds. Add funds at app.batchdata.com.',
      429: 'BatchData rate limit reached — it will continue on the next run.'
    }[code] || ('BatchData error ' + code + ': ' + msg));
  }
  throw new Error('BatchData is busy right now — it will try again on the next run.');
}

/** "123 Main St, Norfolk, VA 23510" → { street, city, state, zip } (county names go to `county`). */
function parseAddress_(s) {
  var parts = String(s || '').split(',').map(function (x) { return x.trim(); }).filter(String);
  if (!parts.length || !/\d/.test(parts[0])) return null;
  var out = { street: parts[0] };
  var last = parts.length > 1 ? parts[parts.length - 1] : '';
  var m = last.match(/^([A-Za-z]{2})(?:\s+(\d{5})(?:-\d{4})?)?$/);
  var city = parts.slice(1, m ? -1 : undefined).join(', ');
  if (/\bcounty\b/i.test(city)) out.county = city.replace(/\s*county\b.*$/i, '').trim();
  else if (city) out.city = city;
  if (m) { out.state = m[1].toUpperCase(); if (m[2] && m[2] !== '00000') out.zip = m[2]; }
  return out;
}

/** Buyers that still need contact info, new buyers first. */
/** Columns skip tracing reads (reading only these keeps big sheets fast). */
var SKIP_KEYS = ['id', 'status', 'email', 'phone', 'optOut', 'tier', 'company', 'firstName', 'lastName', 'mailingAddress', 'lastPurchaseAddress',
  'purchases', 'markets', 'recordRef', 'notes', 'skipTraced', 'skipTraceResult', 'webSearched', 'badEmails'];
function skipRows_() { return readCols_(SHEET.INVESTORS, SKIP_KEYS).rows; }

function skipTraceCandidates_(ids) {
  var s = getSettings_();
  var activeToo = bool_(s.SKIPTRACE_ACTIVE_TOO);
  var t = { rows: skipRows_() };
  var want = ids ? ids.reduce(function (m, id) { m[id] = true; return m; }, {}) : null;
  var fixed = !!PropertiesService.getScriptProperties().getProperty('ST_OWNER_FIX');
  return t.rows.filter(function (r) {
    if (str_(r.email) || bool_(r.optOut)) return false;
    if (want) return !!want[r.id];
    if (str_(r.skipTraced)) {
      // each buyer is traced automatically once; "previous owner" results retry every 14 days
      // (and once after the owner-name fix), since DealMachine catches up on new sales
      if (!/previous owner/.test(str_(r.skipTraceResult))) return false;
      var when = asDate_(r.skipTraced);
      if (fixed && when && Date.now() - when.getTime() < 14 * 86400000) return false;
    }
    var st = str_(r.status);
    return st === PENDING_REVIEW || (activeToo && st === 'Active');
  }).sort(function (a, b) {
    return (str_(a.status) === PENDING_REVIEW ? 0 : 1) - (str_(b.status) === PENDING_REVIEW ? 0 : 1);
  });
}

/** Property address of the buyer's latest purchase (older rows: read from the purchase history). */
function purchaseAddress_(inv) {
  if (str_(inv.lastPurchaseAddress)) return str_(inv.lastPurchaseAddress);
  var first = str_(inv.purchases).split(';')[0].split(' — ')[0].replace(/\s*\(.*$/, '').trim();
  if (!first || !/\d/.test(first)) return '';
  if (/,\s*[A-Z]{2}(\s+\d{5})?$/.test(first)) return first;
  var nc = /elizabeth city|pasquotank|camden|currituck|moyock|perquimans|hertford|chowan|edenton/i.test(first + ' ' + str_(inv.markets));
  return first + ', ' + (nc ? 'NC' : 'VA');
}

function skipTraceRequest_(inv, useMailingAsProperty) {
  var prop = parseAddress_(purchaseAddress_(inv)), mail = parseAddress_(inv.mailingAddress);
  if (useMailingAsProperty || !prop) { prop = mail; mail = null; }
  if (!prop || (!prop.zip && !prop.city && !prop.county)) return null;
  var req = { requestId: String(inv.id), propertyAddress: prop };
  if (prop.county && !prop.state) prop.state = 'VA';
  if (prop.county) { req.county = prop.county; req.state = prop.state; delete prop.county; }
  if (mail && mail.street) { delete mail.county; req.mailingAddress = mail; }
  var company = str_(inv.company) && ENTITY_RE.test(inv.company);
  if (!company && str_(inv.lastName)) req.name = { first: str_(inv.firstName), last: str_(inv.lastName) };
  return req;
}

/** Parcel number this buyer owns, from public records: { fips, apn } or null. */
function apnOf_(inv) {
  var m = str_(inv.recordRef).match(/apn:(\d{5}):([^|]+)/);
  return m ? { fips: m[1], apn: m[2].trim() } : null;
}

/** Picks the best email / phone / contact from a v3 result item. */
function skipTracePick_(item) {
  var persons = (item && item.persons || []).filter(function (p) { return p && p.deceased !== true; });
  persons.sort(function (a, b) { return (b.propertyOwner === true ? 1 : 0) - (a.propertyOwner === true ? 1 : 0); });
  var emails = [], phones = [], contact = null, litigator = false;
  persons.forEach(function (p) {
    if (p.litigator) litigator = true;
    var es = (p.emails || []).slice().sort(function (a, b) { return (b.tested ? 1 : 0) - (a.tested ? 1 : 0) || (a.rank || 99) - (b.rank || 99); });
    es.forEach(function (e) { var v = lc_(e.email); if (isEmail_(v) && emails.indexOf(v) === -1) emails.push(v); });
    var ps = (p.phones || []).filter(function (x) { return x.tcpa !== true; }).sort(function (a, b) {
      var sa = (/mobile/i.test(a.type) ? 0 : 1) + (a.dnc ? 2 : 0) + (a.reachable ? 0 : 1);
      var sb = (/mobile/i.test(b.type) ? 0 : 1) + (b.dnc ? 2 : 0) + (b.reachable ? 0 : 1);
      return sa - sb || (a.rank || 99) - (b.rank || 99);
    });
    ps.forEach(function (x) {
      var n = formatPhone_(x.number);
      if (n && !phones.some(function (q) { return q.n === n; })) phones.push({ n: n, dnc: !!x.dnc, type: x.type || '' });
    });
    if (!contact && p.name && (es.length || ps.length)) contact = p.name;
  });
  return { emails: emails, phones: phones, contact: contact, litigator: litigator };
}

/**
 * Skip traces buyers missing an email and writes what it finds. Caller holds the lock.
 * ids (optional) limits it to specific buyers (manual "Skip trace" buttons).
 */
/** Which service skip traces: DealMachine when connected (you already pay for it), else BatchData. */
function skipProvider_() { return dmKey_() ? 'dealmachine' : bdKey_() ? 'batchdata' : ''; }

/** Picks the best email / phone / contact from DealMachine contacts (Enrich by Address). */
function dmSkipPick_(contacts, inv, requireName) {
  var cs = (contacts || []).filter(function (c) { return c && c.is_likely_renter !== true; });
  var company = str_(inv.company) && ENTITY_RE.test(inv.company);
  if (requireName && !company) {
    var last = lc_(inv.lastName);
    cs = cs.filter(function (c) { return last && lc_(c.last_name) === last; });
  }
  cs.sort(function (a, b) { return (b.is_likely_owner ? 1 : 0) - (a.is_likely_owner ? 1 : 0); });
  var rank = { very_likely_deliverable: 0, likely_deliverable: 1, deliverable: 1, unknown: 2 };
  var emails = [], phones = [], contact = null;
  cs.forEach(function (c) {
    var es = (c.emails || []).filter(function (e) { return e && e.address && !/undeliverable|invalid/i.test(e.verification_status || ''); })
      .sort(function (a, b) { return ((rank[a.verification_status] === undefined ? 2 : rank[a.verification_status]) - (rank[b.verification_status] === undefined ? 2 : rank[b.verification_status])) || ((b.match_confidence || 0) - (a.match_confidence || 0)); });
    es.forEach(function (e) { var v = lc_(e.address); if (isEmail_(v) && emails.indexOf(v) === -1) emails.push(v); });
    var ps = (c.phones || []).filter(function (x) { return x && x.number; }).sort(function (a, b) {
      return ((/wireless|mobile/i.test(a.type || '') ? 0 : 1) + (a.do_not_call ? 2 : 0)) - ((/wireless|mobile/i.test(b.type || '') ? 0 : 1) + (b.do_not_call ? 2 : 0));
    });
    ps.forEach(function (x) { var n = formatPhone_(x.number); if (n && !phones.some(function (q) { return q.n === n; })) phones.push({ n: n, dnc: !!x.do_not_call, type: x.type || '' }); });
    if (!contact && (es.length || ps.length)) contact = { first: c.first_name || '', last: c.last_name || '', full: c.full_name || ((c.first_name || '') + ' ' + (c.last_name || '')).trim() };
  });
  return { emails: emails, phones: phones, contact: contact, litigator: false };
}

/** True when DealMachine's owner of record is this buyer (not the seller, if its data isn't updated yet). */
function sameOwner_(dmOwner, inv) {
  if (!str_(dmOwner)) return true;
  var stop = /^(llc|inc|corp|co|company|the|of|and|lp|llp|ltd|trust|trustee|holdings?|properties|property|group|investments?|homes?|i|ii|iii)$/;
  var words = function (x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(function (w) { return w.length > 1 && !stop.test(w); }); };
  var mine = words(str_(inv.company) || (str_(inv.firstName) + ' ' + str_(inv.lastName)));
  var theirs = words(dmOwner);
  if (!mine.length) return true;
  return mine.some(function (w) { return theirs.indexOf(w) > -1; });
}

/** DealMachine Enrich by Address item for a skip-trace request. */
function dmAddressItem_(req) {
  var a = req && req.propertyAddress;
  if (!a || !a.street) return null;
  if (a.city && a.state) { var o = { street: a.street, city: a.city, state: a.state }; if (a.zip) o.zip = a.zip; return o; }
  var place = req.county ? req.county + ' County' : a.zip || '';
  return place ? { full_address: [a.street, place, ((req.state || a.state || '') + ' ' + (a.zip || '')).trim()].filter(String).join(', ') } : null;
}

function skipTraceRun_(ids) {
  var s = getSettings_();
  var out = { status: 'ok', traced: 0, found: 0, emails: 0, phones: 0, noMatch: 0, skipped: 0, note: '' };
  var provider = skipProvider_();
  out.provider = provider;
  if (!provider) { out.status = 'off'; out.note = 'Connect DealMachine (or BatchData) to skip trace automatically.'; return out; }
  if (!ids && !bool_(s.SKIPTRACE_ON)) { out.status = 'off'; return out; }
  var cap = parseInt(s.SKIPTRACE_MONTHLY_CAP, 10) || 0;
  var room = cap ? cap - bdMatchesUsed_() : Infinity;
  if (provider === 'dealmachine') {
    var dmCap = Math.max(0, parseInt(s.INTAKE_DM_MONTHLY_CAP, 10) || 0);
    if (dmCap && dmCreditsUsed_() >= dmCap) { out.status = 'capped'; out.note = 'DealMachine monthly credit limit reached (' + dmCap + '). Raise it on the DealMachine card.'; return out; }
  }
  if (room <= 0) { out.status = 'capped'; out.note = 'Monthly skip-trace limit reached (' + cap + ' matches). Raise it on the Skip Trace card.'; return out; }
  var max = Math.max(1, parseInt(s.SKIPTRACE_MAX_PER_RUN, 10) || 100);
  var cands = skipTraceCandidates_(ids).slice(0, Math.min(max, room));
  if (!cands.length) { out.note = 'No buyers missing an email.'; return out; }
  var t = { rows: skipRows_() };
  var rowOf = {};
  t.rows.forEach(function (r) { rowOf[r.id] = r._row; });
  var byId = {}, results = {};
  cands.forEach(function (c) { byId[c.id] = c; });

  PropertiesService.getScriptProperties().setProperty('ST_OWNER_FIX', '1');
  var stale = {}, tried = {};
  var passDm = function (list, mailingAsProperty) {
    var items = [];
    list.forEach(function (inv) {
      var it = dmAddressItem_(skipTraceRequest_(inv, mailingAsProperty));
      if (it) items.push({ id: inv.id, item: it });
    });
    for (var i = 0; i < items.length; i += 50) {
      if (runTimeLeft_() < 45000) break;   // finish before Apps Script's time limit; the rest continue next run
      var chunk = items.slice(i, i + 50);
      chunk.forEach(function (c) { tried[c.id] = true; });
      var json = dmFetch_('post', '/enrichment/address', { data: chunk.map(function (c) { return c.item; }), anchor: 'people', contact_audience: 'owners', fields: ['owner_1_full_name'] });
      dmAddCredits_((json.credits && Number(json.credits.used)) || 0);
      var found = 0;
      (json.data || []).forEach(function (item, k) {
        var id = chunk[k] && chunk[k].id;
        if (!id || !byId[id] || !item || !item.matched) return;
        // right after a sale DealMachine may still list the seller: skip when its owner isn't this buyer
        if (!mailingAsProperty && !sameOwner_(item.owner_1_full_name, byId[id])) { stale[id] = true; return; }
        // a person must carry the buyer's own last name
        var pick = dmSkipPick_(item.contacts, byId[id], true);
        if (pick.emails.length || pick.phones.length) { results[id] = pick; found++; }
      });
      bdAddMatches_(found);
    }
    return items.length;
  };

  var pass = function (list, mailingAsProperty) {
    if (provider === 'dealmachine') return passDm(list, mailingAsProperty);
    var reqs = [];
    list.forEach(function (inv) { var r = skipTraceRequest_(inv, mailingAsProperty); if (r) reqs.push(r); });
    for (var i = 0; i < reqs.length; i += BD_BATCH) {
      if (runTimeLeft_() < 45000) break;
      var chunk = reqs.slice(i, i + BD_BATCH);
      chunk.forEach(function (c) { tried[c.requestId] = true; });
      var json = bdFetch_({ requests: chunk, options: { includeTCPABlacklistedPhones: false, prioritizeMobilePhones: true } });
      var data = (json.result && json.result.data) || [];
      var meta = (json.result && json.result.meta && json.result.meta.results) || {};
      bdAddMatches_(Number(meta.matchCount) || 0);
      data.forEach(function (item, k) {
        var id = (item.input && item.input.requestId) || (chunk[k] && chunk[k].requestId);
        if (!id || !byId[id]) return;
        var pick = skipTracePick_(item);
        if (pick.emails.length || pick.phones.length) results[id] = pick;
      });
    }
    return reqs.length;
  };

  // DealMachine by parcel number (same answers as by address; one request per county)
  var passApn = function (list) {
    var byFips = {};
    list.forEach(function (inv) { var a = apnOf_(inv); if (a) (byFips[a.fips] = byFips[a.fips] || []).push({ id: inv.id, apn: a.apn }); });
    Object.keys(byFips).forEach(function (fips) {
      var items = byFips[fips];
      for (var i = 0; i < items.length; i += 50) {
        if (runTimeLeft_() < 45000) return;
        var chunk = items.slice(i, i + 50);
        chunk.forEach(function (c) { tried[c.id] = true; });
        var json = dmFetch_('post', '/enrichment/apn', { data: chunk.map(function (c) { return { apn: c.apn }; }), location: { type: 'county', code: fips },
          anchor: 'people', contact_audience: 'owners', fields: ['owner_1_full_name'] });
        dmAddCredits_((json.credits && Number(json.credits.used)) || 0);
        var found = 0;
        (json.data || []).forEach(function (item, k) {
          var id = chunk[k] && chunk[k].id;
          if (!id || !byId[id] || !item || !item.matched || results[id]) return;
          if (!sameOwner_(item.owner_1_full_name, byId[id])) { stale[id] = true; return; }
          var pick = dmSkipPick_(item.contacts, byId[id], true);
          if (pick.emails.length || pick.phones.length) { results[id] = pick; found++; delete stale[id]; }
        });
        bdAddMatches_(found);
      }
    });
  };

  var sent = pass(cands, false);
  // second chance: an LLC's mailing address is often its principal's home or office
  var retry = cands.filter(function (c) {
    if (results[c.id] || !parseAddress_(c.mailingAddress) || !parseAddress_(purchaseAddress_(c))) return false;
    // DealMachine returns the owner of the building at that address: only useful for people, not company offices
    return provider !== 'dealmachine' || !(str_(c.company) && ENTITY_RE.test(c.company));
  });
  if (retry.length) pass(retry, true);
  if (provider === 'dealmachine') passApn(cands.filter(function (c) { return !results[c.id]; }));

  var today = fmtDate_(new Date(), 'MMM d, yyyy');
  var via = provider === 'dealmachine' ? ' (DealMachine)' : ' (BatchData)';
  var notReached = 0, batch = [];
  cands.forEach(function (inv) {
    var r = results[inv.id], f = { skipTraced: new Date(), updated: new Date() };
    var lookable = skipTraceRequest_(inv, false) || (provider === 'dealmachine' && apnOf_(inv));
    if (lookable && !tried[inv.id] && !r) { notReached++; return; }   // ran out of time: tried next run
    if (!lookable) {
      out.skipped++;
      f.skipTraceResult = 'No usable address to skip trace';
    } else if (!r) {
      out.noMatch++;
      f.skipTraceResult = stale[inv.id] ? 'No match yet (DealMachine still shows the previous owner)' : 'No match';
    } else {
      out.found++;
      var bad = list_(inv.badEmails);
      r.emails = r.emails.filter(function (e) { return bad.indexOf(e) === -1; });   // never re-use an email that bounced
      if (r.emails.length) { f.email = r.emails[0]; out.emails++; }
      if (r.phones.length && !str_(inv.phone)) { f.phone = r.phones[0].n; out.phones++; }
      if (r.contact && str_(inv.company) && !str_(inv.firstName) && !str_(inv.lastName)) {
        f.firstName = titleCase_(r.contact.first || ''); f.lastName = titleCase_(r.contact.last || '');
      }
      f.skipTraceResult = (r.emails.length ? 'Email' : 'No email') + (r.phones.length ? ' + phone' : '') + ' found';
      var extra = [];
      if (r.contact && r.contact.full) extra.push('contact ' + titleCase_(r.contact.full));
      if (r.emails.length > 1) extra.push('other emails ' + r.emails.slice(1, 4).join(', '));
      if (r.phones.length) extra.push('phones ' + r.phones.slice(0, 4).map(function (p) { return p.n + (p.type ? ' (' + p.type.toLowerCase() + ')' : '') + (p.dnc ? ' DNC' : ''); }).join(', '));
      if (r.litigator) extra.push('⚠ known TCPA litigator: do not call or text');
      var notes = str_(inv.notes).replace(/\s*Needs an email address before approval \(skip trace this owner\)\.?/, '');
      if (f.email) notes = notes.replace(/\s*Skip traced[^.]*\./g, '');
      f.notes = (notes + ' Skip traced' + via + ' ' + today + ': ' + extra.join('; ') + '.').trim().slice(0, 1500);
    }
    if (rowOf[inv.id]) batch.push({ row: rowOf[inv.id], fields: f });
    out.traced++;
  });
  writeFields_(SHEET.INVESTORS, batch);   // one write per column for the whole batch
  out.note = out.traced + ' skip traced' + via + ': ' + out.emails + ' emails, ' + out.phones + ' phones found' + (out.noMatch ? ', ' + out.noMatch + ' no match' : '') +
    (sent < cands.length ? ', ' + (cands.length - sent) + ' without an address' : '') + (notReached ? ', ' + notReached + ' continue next run' : '');
  setSetting_('LAST_SKIPTRACE', JSON.stringify({ at: new Date().toISOString(), note: out.note }));
  return out;
}

/** Buyers missing an email that a connected service hasn't tried yet. */
function skipTraceWaiting_() {
  var s = getSettings_(), activeToo = bool_(s.SKIPTRACE_ACTIVE_TOO), prov = !!skipProvider_(), px = !!pxKey_();
  return skipRows_().filter(function (r) {
    if (str_(r.email) || bool_(r.optOut)) return false;
    var st = str_(r.status);
    if (!(st === PENDING_REVIEW || (activeToo && st === 'Active'))) return false;
    return (prov && !str_(r.skipTraced)) || (px && !str_(r.webSearched));
  }).length;
}

/** Why buyers waiting for review still have no email (shown on the Skip Trace card). */
function skipTraceBreakdown_() {
  var out = { total: 0, notYet: 0, noAddress: 0, noMatch: 0, previousOwner: 0, phoneOnly: 0, web: 0 };
  skipRows_().forEach(function (r) {
    if (str_(r.status) !== PENDING_REVIEW || str_(r.email)) return;
    out.total++;
    var t = str_(r.skipTraceResult);
    if (!str_(r.skipTraced)) out.notYet++;
    else if (/usable address/.test(t)) out.noAddress++;
    else if (/previous owner/.test(t)) out.previousOwner++;
    else if (/No email \+ phone/.test(t)) out.phoneOnly++;
    else out.noMatch++;
    if (/no email on the web/.test(t)) out.web++;
  });
  return out;
}

function skipTraceStatus_() {
  var s = getSettings_();
  var last = {};
  try { last = JSON.parse(s.LAST_SKIPTRACE || '{}'); } catch (e) { last = {}; }
  var key = bdKey_();
  return {
    hasKey: !!skipProvider_(), provider: skipProvider_(), bdKey: !!key, keyHint: key ? '…' + key.slice(-4) : '', on: bool_(s.SKIPTRACE_ON),
    matchesThisMonth: bdMatchesUsed_(), cap: parseInt(s.SKIPTRACE_MONTHLY_CAP, 10) || 0,
    waiting: skipTraceWaiting_(), last: last, breakdown: skipTraceBreakdown_(),
    web: { hasKey: !!pxKey_(), keyHint: pxKey_() ? '…' + pxKey_().slice(-4) : '', on: bool_(s.SKIPTRACE_WEB_ON), used: pxUsed_(), cap: parseInt(s.SKIPTRACE_WEB_MONTHLY_CAP, 10) || 0 }
  };
}

// ---------- client API ----------

/** Saves and tests the BatchData API key (stored privately, never in the sheet). */
function saveSkipTraceKey(key) {
  requireRole_('Owner');
  key = str_(key).replace(/^Bearer\s+/i, '');
  var props = PropertiesService.getScriptProperties();
  if (!key) { props.deleteProperty('BD_API_KEY'); return getIntakeStatus(); }
  if (!/^[A-Za-z0-9_\-]{20,}$/.test(key)) throw new Error('That doesn\'t look like a BatchData API token (a long string of letters and numbers).');
  // An empty request is free: a bad key answers 401, a good key answers 400 (no properties).
  try { bdFetch_({ requests: [] }, key); } catch (e) {
    if (/rejected the API key|can't use skip trace|out of funds/.test(e.message)) throw e;
  }
  props.setProperty('BD_API_KEY', key);
  return getIntakeStatus();
}

/** "Skip trace now": all buyers missing an email, or just the given ids. */
function skipTraceNow(ids) {
  requireRole_('Rep');
  // A button click is its own run: start the run clock so the batch stops safely before
  // Google's 6-minute limit (anything not reached continues next click / next scheduled run).
  _runStart = Date.now() - 60000;   // leave a minute of headroom for the page to get its answer
  var props = PropertiesService.getScriptProperties();
  var running = Number(props.getProperty('CONTACTS_RUNNING') || 0);
  if (running && Date.now() - running < 7 * 60000) throw new Error('Skip tracing is already running (from the scheduled run or an earlier click). It finishes within a few minutes; emails appear as they are found.');
  props.setProperty('CONTACTS_RUNNING', String(Date.now()));
  try {
    var list = ids && ids.length ? ids : null;
    if (!skipProvider_() && !pxKey_()) throw new Error('Connect DealMachine, BatchData or Perplexity first (Skip Trace card).');
    if (!list && !bool_(getSettings_().SKIPTRACE_ON) && !pxKey_()) throw new Error('DealMachine skip tracing is off, so no credits are used, and Perplexity is not connected. Turn one of them on in the Skip Trace card, or add emails with + Add email.');
    var r = { status: 'off', traced: 0, emails: 0, phones: 0, note: '' };
    if (skipProvider_()) {
      try { r = skipTraceRun_(list); }
      catch (e) { r = { status: 'error', traced: 0, emails: 0, phones: 0, note: 'Skip trace stopped: ' + String(e.message || e) }; }
    }
    if (r.status === 'capped' && !pxKey_()) throw new Error(r.note);
    var w = { status: 'off', searched: 0, emails: 0, note: '' };
    if (pxKey_() && runTimeLeft_() > 40000) {
      try { w = webTraceRun_(list); }
      catch (e) { w = { status: 'error', searched: 0, emails: 0, note: 'Web search stopped: ' + String(e.message || e) }; }
    }
    if (r.status === 'error' && (w.status === 'error' || w.status === 'off')) throw new Error(r.note + (w.status === 'error' ? ' ' + w.note : ''));
    if (r.status === 'capped' && w.status === 'capped') throw new Error(r.note + ' ' + w.note);
    r.webEmails = w.emails || 0;
    r.emails = (r.emails || 0) + r.webEmails;
    r.note = [r.note, w.note].filter(String).join(' · ');
    r.autoApproved = autoApproveSweep_();
    if (r.autoApproved) r.note += ' · ' + r.autoApproved + ' approved automatically';
    r.left = skipTraceWaiting_();
    if (r.left) r.note += ' · ' + r.left + ' still to go (click again, or the next morning / night run continues)';
    return { result: r, status: getIntakeStatus() };
  } finally { props.deleteProperty('CONTACTS_RUNNING'); }
}

/** Saves an email / phone found by hand (free people-search lookup). */
function setInvestorContact(id, email, phone) {
  requireRole_('Rep');
  email = lc_(email).replace(/^mailto:/, '');
  phone = str_(phone);
  if (email && !isEmail_(email)) throw new Error('That email address doesn\'t look right.');
  if (!email && !phone) throw new Error('Enter an email or a phone number.');
  return withLock_(function () {
    var t = { rows: skipRows_() };
    var inv = t.rows.filter(function (r) { return r.id === id; })[0];
    if (!inv) throw new Error('Buyer not found.');
    if (email) {
      var dup = t.rows.filter(function (r) { return r.id !== id && lc_(r.email) === email; })[0];
      if (dup) throw new Error('That email already belongs to ' + investorName_(dup) + ' (' + dup.id + ').');
    }
    var f = { updated: new Date(), skipTraced: new Date(), skipTraceResult: 'Looked up by hand' };
    if (email) f.email = email;
    if (phone) f.phone = formatPhone_(phone) || phone;
    if (email) f.notes = str_(inv.notes).replace(/\s*Needs an email address before approval \(skip trace this owner\)\.?/, '').trim();
    if (email && str_(inv.status) === PENDING_REVIEW && bool_(getSettings_().INTAKE_AUTO_APPROVE) && !bool_(inv.optOut)) {
      f.status = 'Active';
      if (!str_(inv.tier) && str_(getSettings_().INTAKE_AUTO_TIER)) f.tier = str_(getSettings_().INTAKE_AUTO_TIER);
    }
    updateObject_(SHEET.INVESTORS, inv._row, f);
    Object.keys(f).forEach(function (k) { inv[k] = f[k]; });
    delete inv._row;
    return toClient_(inv);
  });
}


/**
 * "Test 5 buyers": sends a few buyers missing an email to DealMachine and reports, for each one,
 * what came back (match, owner of record, contacts, emails, phones) without changing anything.
 * Costs at most a few DealMachine people credits.
 */
function skipTraceDiagnose(howMany) {
  requireRole_('Rep');
  var n = Math.max(1, Math.min(10, parseInt(howMany, 10) || 5));
  var out = { provider: skipProvider_(), perplexity: !!pxKey_(), rows: [], errors: [] };
  var cands = skipRows_().filter(function (r) {
    return !str_(r.email) && !bool_(r.optOut) && str_(r.status) === PENDING_REVIEW && (skipTraceRequest_(r, false) || apnOf_(r));
  }).slice(0, n);
  out.candidates = cands.length;
  if (out.provider !== 'dealmachine') { out.errors.push(out.provider ? 'This test checks DealMachine; your skip-trace service is ' + out.provider + '.' : 'DealMachine is not connected (New Buyers → DealMachine card).'); return out; }
  cands.forEach(function (inv) {
    var row = { name: investorName_(inv), address: '', byAddress: '', byApn: '', ownerOnRecord: '', sameOwner: '', contacts: 0, emails: 0, phones: 0, verdict: '' };
    var item = dmAddressItem_(skipTraceRequest_(inv, false));
    var res = null;
    try {
      if (item) {
        row.address = item.full_address || [item.street, item.city, item.state, item.zip].filter(Boolean).join(', ');
        var j = dmFetch_('post', '/enrichment/address', { data: [item], anchor: 'people', contact_audience: 'owners', fields: ['owner_1_full_name'] });
        dmAddCredits_((j.credits && Number(j.credits.used)) || 0);
        res = (j.data || [])[0] || {};
        row.byAddress = res.matched ? 'matched' : 'no match' + (res.match_failure ? ' (' + (res.match_failure.code || '') + ')' : '');
      }
      var a = apnOf_(inv);
      if ((!res || !res.matched || !(res.contacts || []).length) && a) {
        var j2 = dmFetch_('post', '/enrichment/apn', { data: [{ apn: a.apn }], location: { type: 'county', code: a.fips }, anchor: 'people', contact_audience: 'owners', fields: ['owner_1_full_name'] });
        dmAddCredits_((j2.credits && Number(j2.credits.used)) || 0);
        var r2 = (j2.data || [])[0] || {};
        row.byApn = (r2.matched ? 'matched' : 'no match') + ' (parcel ' + a.apn + ')';
        if (r2.matched) res = r2;
      }
    } catch (e) { row.verdict = 'DealMachine error: ' + String(e.message || e); out.rows.push(row); return; }
    if (res && res.matched) {
      row.ownerOnRecord = str_(res.owner_1_full_name) || '(not given)';
      row.sameOwner = sameOwner_(res.owner_1_full_name, inv) ? 'yes' : 'no';
      var cs = res.contacts || [];
      row.contacts = cs.length;
      cs.forEach(function (c) { row.emails += (c.emails || []).length; row.phones += (c.phones || []).length; });
      var pick = dmSkipPick_(cs, inv, true);
      row.verdict = row.sameOwner === 'no' ? 'Rejected: DealMachine lists a different owner' :
        !cs.length ? 'Matched, but DealMachine returned no contacts' :
        pick.emails.length ? 'Would save ' + pick.emails[0] :
        row.emails ? 'Emails returned but rejected (contact name does not match the buyer, or undeliverable)' :
        'Contacts returned, but none has an email' + (row.phones ? ' (phones only)' : '');
    } else row.verdict = item || apnOf_(inv) ? 'DealMachine could not find this property' : 'No address or parcel number to look up';
    out.rows.push(row);
  });
  return out;
}


// ================= Verification.gs =================
/**
 * Verification.gs — Buyer Verification Center.
 * Proof of funds (stored privately in Drive), entity, purchase history, completed transactions,
 * contract defaults and an automatic reliability rating. Flags expired / expiring POF and
 * buyers with failed closings.
 */

/** None | Pending (uploaded, not verified) | Verified | Expiring (≤14 days) | Expired */
function pofStatus_(inv) {
  var file = str_(inv.pofFileUrl), verified = inv.pofVerifiedOn;
  if (!file && !verified) return 'None';
  if (!verified) return 'Pending';
  var exp = parseDateLoose_(inv.pofExpires);
  if (exp) {
    var left = exp.getTime() - Date.now();
    if (left < 0) return 'Expired';
    if (left < 14 * 86400000) return 'Expiring';
  }
  return 'Verified';
}

/** 1–5 stars from closings vs defaults; '' when there's no history yet. Manual rating wins if set. */
function reliabilityOf_(inv) {
  var manual = Number(inv.reliability);
  if (manual >= 1 && manual <= 5) return manual;
  var closed = Number(inv.dealsClosed) || 0, defaults = Number(inv.defaults) || 0;
  if (!closed && !defaults) return '';
  return Math.max(1, Math.min(5, Math.round(3 + Math.min(closed, 4) * 0.5 - defaults * 1.5)));
}

function buyerFlags_(inv) {
  var f = [], pof = pofStatus_(inv);
  if (pof === 'Expired') f.push('POF expired');
  if (pof === 'Expiring') f.push('POF expiring soon');
  if (pof === 'Pending') f.push('POF needs verification');
  if (Number(inv.defaults) > 0) f.push(inv.defaults + ' failed closing' + (Number(inv.defaults) > 1 ? 's' : ''));
  return f;
}

function pofFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('POF_FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recreate */ } }
  var folder = rootFolder_().createFolder('Proof of Funds (private)'); // never shared by link
  props.setProperty('POF_FOLDER_ID', folder.getId());
  return folder;
}

// ---------- client API ----------

/** Upload a proof-of-funds document for a buyer (status becomes Pending until verified). */
function uploadPof(investorId, fileName, mimeType, base64, amount, expires) {
  requireRole_('Rep');
  var inv = findBy_(SHEET.INVESTORS, 'id', investorId);
  if (!inv) throw new Error('Buyer not found.');
  var file = pofFolder_().createFile(blobFromBase64_(base64, mimeType, investorId + ' — POF — ' + (fileName || 'document')));
  return withLock_(function () {
    var fresh = findBy_(SHEET.INVESTORS, 'id', investorId);
    var f = { pofFileUrl: file.getUrl(), pofVerifiedOn: '', updated: new Date() };
    if (amount !== undefined && amount !== '') f.pofAmount = num_(amount);
    if (expires) f.pofExpires = str_(expires);
    updateObject_(SHEET.INVESTORS, fresh._row, f);
    return cleanInvestorRow_(findBy_(SHEET.INVESTORS, 'id', investorId));
  });
}

/** Mark POF verified (sets amount / expiry; default expiry = today + POF_VALID_DAYS). */
function verifyPof(investorId, amount, expires) {
  requireRole_('Rep');
  return withLock_(function () {
    var inv = findBy_(SHEET.INVESTORS, 'id', investorId);
    if (!inv) throw new Error('Buyer not found.');
    var days = parseInt(getSettings_().POF_VALID_DAYS, 10) || 90;
    var exp = str_(expires) || fmtDate_(new Date(Date.now() + days * 86400000));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(exp)) throw new Error('Expiry must be a date.');
    var f = { pofVerifiedOn: new Date(), pofExpires: exp, updated: new Date() };
    if (amount !== undefined && amount !== '') f.pofAmount = num_(amount);
    updateObject_(SHEET.INVESTORS, inv._row, f);
    return cleanInvestorRow_(findBy_(SHEET.INVESTORS, 'id', investorId));
  });
}

/** outcome: 'closed' | 'default'. Updates counts, reliability and last deal bought. */
function recordBuyerOutcome(investorId, outcome, dealId, note) {
  requireRole_('Rep');
  return withLock_(function () { return recordBuyerOutcome_(investorId, outcome, dealId, note); });
}

function recordBuyerOutcome_(investorId, outcome, dealId, note) {
  var inv = findBy_(SHEET.INVESTORS, 'id', investorId);
  if (!inv) throw new Error('Buyer not found.');
  var f = { updated: new Date() };
  var deal = dealId ? findBy_(SHEET.DEALS, 'id', dealId) : null;
  if (outcome === 'closed') {
    f.dealsClosed = (Number(inv.dealsClosed) || 0) + 1;
    if (deal) f.lastDealBought = deal.id + ' — ' + dealTitle_(deal) + ' (' + fmtDate_(new Date(), 'MMM d, yyyy') + ')';
  } else if (outcome === 'default') {
    f.defaults = (Number(inv.defaults) || 0) + 1;
    f.notes = (str_(inv.notes) + ' [Failed closing' + (deal ? ' on ' + deal.id : '') + ' ' + fmtDate_(new Date()) + (note ? ': ' + note : '') + ']').trim();
  } else throw new Error('Unknown outcome.');
  updateObject_(SHEET.INVESTORS, inv._row, f);
  return cleanInvestorRow_(findBy_(SHEET.INVESTORS, 'id', investorId));
}

function setBuyerRating(investorId, rating) {
  requireRole_('Rep');
  return withLock_(function () {
    var inv = findBy_(SHEET.INVESTORS, 'id', investorId);
    if (!inv) throw new Error('Buyer not found.');
    var r = Number(rating);
    updateObject_(SHEET.INVESTORS, inv._row, { reliability: r >= 1 && r <= 5 ? r : '', updated: new Date() });
    return cleanInvestorRow_(findBy_(SHEET.INVESTORS, 'id', investorId));
  });
}

/** Everything the Verification Center screen needs. */
function getVerificationCenter() {
  requireRole_('Viewer');
  var invs = readTable_(SHEET.INVESTORS).rows.filter(function (i) { return str_(i.status) !== 'Inactive'; });
  var activeOffers = {};
  readTable_(SHEET.OFFERS).rows.forEach(function (o) {
    if (['Received', 'Countered', 'Accepted', 'Backup', 'Under Contract'].indexOf(o.status) > -1) activeOffers[o.investorId] = (activeOffers[o.investorId] || 0) + 1;
  });
  var rows = invs.map(function (i) {
    var c = cleanInvestorRow_(i);
    c.activeOffers = activeOffers[i.id] || 0;
    if (c.activeOffers && c.pofStatus !== 'Verified' && c.pofStatus !== 'Expiring') c.flags.push('Active offer without verified POF');
    return c;
  });
  var count = function (fn) { return rows.filter(fn).length; };
  return {
    buyers: rows,
    summary: {
      verified: count(function (r) { return r.pofStatus === 'Verified'; }),
      expiring: count(function (r) { return r.pofStatus === 'Expiring'; }),
      expired: count(function (r) { return r.pofStatus === 'Expired'; }),
      pending: count(function (r) { return r.pofStatus === 'Pending'; }),
      defaults: count(function (r) { return Number(r.defaults) > 0; }),
      offersNoPof: count(function (r) { return r.activeOffers && ['Verified', 'Expiring'].indexOf(r.pofStatus) === -1; })
    }
  };
}


// ================= WebTrace.gs =================
/**
 * Web search for buyers still missing an email (Perplexity Search API).
 *
 * Uses Perplexity's Search API, which returns real web pages with their text (no AI-written
 * answer), so an email is only used when it is printed on a real page that also names the buyer:
 * the company's website, a business directory, an investor profile. Nothing is guessed.
 * Cost: one request per buyer (up to 3 queries in it), $5 per 1,000 requests.
 *
 * Docs: https://docs.perplexity.ai/api-reference/search-post
 */

var PX_SEARCH_URL = 'https://api.perplexity.ai/search';

function pxKey_() { return PropertiesService.getScriptProperties().getProperty('PX_API_KEY') || ''; }
function pxMonthKey_() { return 'PX_REQ_' + fmtDate_(new Date(), 'yyyyMM'); }
function pxUsed_() { return parseInt(PropertiesService.getScriptProperties().getProperty(pxMonthKey_()) || '0', 10) || 0; }
function pxAddUsed_(n) { PropertiesService.getScriptProperties().setProperty(pxMonthKey_(), String(pxUsed_() + n)); }

function pxFetch_(body, key) {
  key = key || pxKey_();
  if (!key) throw new Error('Add your Perplexity API key first (New Buyers → Skip Trace).');
  for (var attempt = 0; attempt < 2; attempt++) {
    var res = UrlFetchApp.fetch(PX_SEARCH_URL, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' }, payload: JSON.stringify(body)
    });
    var code = res.getResponseCode(), json = {};
    try { json = JSON.parse(res.getContentText() || '{}'); } catch (e) { json = {}; }
    if (code >= 200 && code < 300) return json;
    if ((code === 429 || code >= 500) && attempt === 0) { Utilities.sleep(5000); continue; }
    var msg = (json.error && (json.error.message || json.error.type)) || res.getContentText().slice(0, 200);
    throw new Error({
      401: 'Perplexity rejected the API key (' + msg + '). Create a key at console.perplexity.ai → API Keys.',
      402: 'Your Perplexity API account is out of credits. Add credits at console.perplexity.ai → Billing.',
      403: 'Perplexity refused this request (' + msg + '). Check that the key is an API key with Search access.',
      429: 'Perplexity rate limit reached — it will continue on the next run.'
    }[code] || ('Perplexity error ' + code + ': ' + msg));
  }
  throw new Error('Perplexity is busy right now — it will try again on the next run.');
}

/** Lower-case words separated by single spaces. */
function wordsOf_(x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

var WEB_SKIP_DOMAINS = /(^|\.)(example\.com|sentry\.io|wixpress\.com|zillow\.com|realtor\.com|redfin\.com|trulia\.com|homes\.com|loopnet\.com|bizapedia\.com|opencorporates\.com|corporationwiki\.com|buzzfile\.com|dnb\.com|bbb\.org|yelp\.com|facebook\.com|linkedin\.com|truepeoplesearch\.com|cyberbackgroundchecks\.com|fastpeoplesearch\.com|whitepages\.com|spokeo\.com|beenverified\.com|godaddy\.com|domainsbyproxy\.com|squarespace\.com|wordpress\.com|[a-z0-9-]+\.gov|[a-z0-9-]+\.va\.us|[a-z0-9-]+\.nc\.us)$/i;
var WEB_SKIP_LOCAL = /^(no-?reply|donotreply|privacy|abuse|support|webmaster|postmaster|dmca|legal|press|media|careers|jobs|hr|billing|unsubscribe|example|email|name|user|you|your)$/i;

/** Words that identify the buyer on a page (company core words, or first + last name). */
function buyerWords_(inv) {
  var stop = /^(llc|inc|corp|co|company|the|of|and|lp|llp|ltd|trust|trustee|holdings?|properties|property|group|investments?|homes?|real|estate|realty|capital|ventures|enterprises?|solutions|services|i|ii|iii|iv|va|nc)$/;
  var isCo = str_(inv.company) && ENTITY_RE.test(inv.company);
  var src = isCo ? inv.company : (str_(inv.firstName) + ' ' + str_(inv.lastName));
  var w = wordsOf_(src).split(' ').filter(function (x) { return x.length > 1 && !stop.test(x); });
  return { words: w, all: !isCo, isCo: isCo };
}

/** Does this text name the buyer? Companies: every core word; people: first and last name. */
function namesBuyer_(text, bw) {
  if (!bw.words.length) return false;
  var t = ' ' + wordsOf_(text) + ' ';
  return bw.words.every(function (w) { return t.indexOf(' ' + w + ' ') > -1; });
}

/**
 * Picks an email printed on a page that names the buyer. The email must sit near the buyer's name
 * on that page, or use a domain built from the company name, or match the page's own website.
 */
function webPickEmail_(results, inv) {
  var bw = buyerWords_(inv);
  var cands = {};
  (results || []).forEach(function (r) {
    var text = String(r.title || '') + '\n' + String(r.snippet || '');
    if (!namesBuyer_(text, bw)) return;
    var host = String(r.url || '').replace(/^https?:\/\//i, '').split(/[\/?#]/)[0].replace(/^www\./i, '').toLowerCase();
    var re = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/gi, m;
    while ((m = re.exec(text))) {
      var email = lc_(m[0]).replace(/[.\-]+$/, '');
      var parts = email.split('@'), dom = parts[1] || '';
      if (!isEmail_(email) || WEB_SKIP_LOCAL.test(parts[0]) || WEB_SKIP_DOMAINS.test(dom) || /\.(png|jpe?g|gif|webp|svg)$/.test(dom)) continue;
      var domWords = dom.split('.')[0].replace(/[^a-z0-9]/g, '');
      var domainMatch = bw.words.length && bw.words.every(function (w) { return domWords.indexOf(w) > -1; });
      var siteMatch = host && (dom === host || host.slice(-dom.length - 1) === '.' + dom);
      // within ~250 characters of the buyer's name on the page
      var at = text.toLowerCase().indexOf(email), near = false;
      if (at > -1) {
        var win = text.slice(Math.max(0, at - 250), at + email.length + 250);
        near = namesBuyer_(win, bw);
      }
      if (!(domainMatch || siteMatch || near)) continue;
      var score = (domainMatch ? 3 : 0) + (siteMatch ? 2 : 0) + (near ? 1 : 0);
      var c = cands[email] || (cands[email] = { email: email, score: 0, urls: [] });
      c.score += score;
      if (c.urls.indexOf(r.url) === -1) c.urls.push(r.url);
    }
  });
  var list = Object.keys(cands).map(function (k) { return cands[k]; }).sort(function (a, b) { return b.score - a.score || b.urls.length - a.urls.length; });
  return list;
}

function webQueries_(inv) {
  var isCo = str_(inv.company) && ENTITY_RE.test(inv.company);
  var name = isCo ? str_(inv.company) : (str_(inv.firstName) + ' ' + str_(inv.lastName)).trim();
  var mail = parseAddress_(inv.mailingAddress) || {};
  var place = [mail.city || str_(inv.markets).split(',')[0], mail.state || (/elizabeth city|camden|currituck|perquimans|chowan/i.test(str_(inv.markets)) ? 'NC' : 'VA')].filter(String).join(' ');
  var q = ['"' + name + '" ' + place + ' email', '"' + name + '" contact'];
  if (isCo && (str_(inv.firstName) || str_(inv.lastName))) q.push('"' + (str_(inv.firstName) + ' ' + str_(inv.lastName)).trim() + '" "' + name + '"');
  else if (!isCo) q.push('"' + name + '" real estate investor ' + place);
  return q.slice(0, 3);
}

/** Web-searches buyers still missing an email. Caller holds the lock. ids limits it to specific buyers. */
function webTraceRun_(ids) {
  var s = getSettings_();
  var out = { status: 'ok', searched: 0, emails: 0, note: '' };
  if (!pxKey_()) { out.status = 'off'; return out; }
  if (!ids && !bool_(s.SKIPTRACE_WEB_ON)) { out.status = 'off'; return out; }
  var cap = parseInt(s.SKIPTRACE_WEB_MONTHLY_CAP, 10) || 0;
  var room = cap ? cap - pxUsed_() : Infinity;
  if (room <= 0) { out.status = 'capped'; out.note = 'Monthly web-search limit reached (' + cap + ').'; return out; }
  var max = Math.max(1, parseInt(s.SKIPTRACE_MAX_PER_RUN, 10) || 100);
  var activeToo = bool_(s.SKIPTRACE_ACTIVE_TOO);
  var want = ids ? ids.reduce(function (m, id) { m[id] = true; return m; }, {}) : null;
  var t = { rows: skipRows_() };
  var cands = t.rows.filter(function (r) {
    if (str_(r.email) || bool_(r.optOut)) return false;
    if (want) return !!want[r.id];
    if (str_(r.webSearched)) return false;
    var st = str_(r.status);
    return st === PENDING_REVIEW || (activeToo && st === 'Active');
  }).slice(0, Math.min(max, room));
  var today = fmtDate_(new Date(), 'MMM d, yyyy');
  var started = Date.now();
  for (var i = 0; i < cands.length; i++) {
    if (Date.now() - started > 240000 || runTimeLeft_() < 30000) { out.note = 'Time limit — the rest continue on the next run. '; break; }
    var inv = cands[i];
    var json = pxFetch_({ query: webQueries_(inv), max_results: 10, country: 'US' });
    pxAddUsed_(1);
    out.searched++;
    var found = webPickEmail_(json.results, inv).filter(function (x) { return list_(inv.badEmails).indexOf(x.email) === -1; });
    var f = { webSearched: new Date(), updated: new Date() };
    if (found.length) {
      var dup = t.rows.filter(function (r) { return r.id !== inv.id && lc_(r.email) === found[0].email; })[0];
      if (!dup) {
        f.email = found[0].email;
        out.emails++;
        f.skipTraceResult = 'Email found on the web';
        var notes = str_(inv.notes).replace(/\s*Needs an email address before approval \(skip trace this owner\)\.?/, '');
        f.notes = (notes + ' Web search ' + today + ': ' + found[0].email + ' listed on ' + found[0].urls.slice(0, 2).join(', ') +
          (found.length > 1 ? '; other emails seen: ' + found.slice(1, 3).map(function (x) { return x.email; }).join(', ') : '') + '.').trim().slice(0, 1500);
      }
    } else if (!str_(inv.skipTraceResult) || /^No /.test(str_(inv.skipTraceResult))) {
      f.skipTraceResult = (str_(inv.skipTraceResult) ? str_(inv.skipTraceResult) + '; ' : '') + 'no email on the web';
    }
    updateObject_(SHEET.INVESTORS, inv._row, f);
  }
  out.note += out.searched + ' searched on the web: ' + out.emails + ' emails found';
  return out;
}

// ---------- client API ----------

/** Saves and tests the Perplexity API key (stored privately, never in the sheet). */
function savePerplexityKey(key) {
  requireRole_('Owner');
  key = str_(key).replace(/^Bearer\s+/i, '');
  var props = PropertiesService.getScriptProperties();
  if (!key) { props.deleteProperty('PX_API_KEY'); return getIntakeStatus(); }
  if (!/^[A-Za-z0-9_\-]{20,}$/.test(key)) throw new Error('That doesn\'t look like a Perplexity API key (it starts with pplx-).');
  // An empty query list is rejected as invalid (400, not billed) when the key is good, 401 when it isn't.
  try { pxFetch_({ query: [] }, key); } catch (e) {
    if (/rejected the API key|refused this request|out of credits/.test(e.message)) throw e;
  }
  props.setProperty('PX_API_KEY', key);
  return getIntakeStatus();
}
