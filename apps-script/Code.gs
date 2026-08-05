/**
 * Gacks Consulting — Contact form → Google Sheet ("Leads")
 *
 * Deploy: Extensions → Apps Script → paste this file → Deploy → New deployment
 *         Type: Web app | Execute as: Me | Who has access: Anyone
 * Then run setup() once from the editor to create the sheet + headers.
 *
 * Endpoint accepts POST as JSON (Content-Type: text/plain to skip CORS preflight)
 * or as classic form-encoded data.
 */

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

var SHEET_NAME = 'Leads';

/** Set in Project Settings → Script Properties (key: SHARED_SECRET). Leave unset to disable auth. */
var SECRET_PROP = 'SHARED_SECRET';

/** Who gets notified on every new lead. Override without editing code by setting
 *  a NOTIFY_EMAIL script property (comma-separate for multiple recipients). */
var NOTIFY_EMAIL = 'info@gacksconsulting.com';
var NOTIFY_PROP = 'NOTIFY_EMAIL';

/** Column definitions — order here IS the column order in the sheet. */
var COLUMNS = [
  { key: 'timestamp',   header: 'Timestamp',    width: 150 },
  { key: 'leadId',      header: 'Lead ID',      width: 130 },
  { key: 'fullName',    header: 'Full Name',    width: 180 },
  { key: 'email',       header: 'Email',        width: 220 },
  { key: 'countryCode', header: 'Country Code', width: 100 },
  { key: 'phone',       header: 'Phone',        width: 130 },
  { key: 'fullPhone',   header: 'Full Phone',   width: 150 },
  { key: 'service',     header: 'Service',      width: 150 },
  { key: 'billingPreference', header: 'Billing Preference', width: 170 },
  { key: 'budget',      header: 'Budget',       width: 140 },
  { key: 'timeframe',   header: 'Timeframe',    width: 160 },
  { key: 'message',     header: 'Message',      width: 420 },
  { key: 'status',      header: 'Status',       width: 120 },
  { key: 'owner',       header: 'Owner',        width: 140 },
  { key: 'notes',       header: 'Notes',        width: 300 },
  { key: 'source',      header: 'Source',       width: 120 },
  { key: 'pageUrl',     header: 'Page URL',     width: 240 },
  { key: 'referrer',    header: 'Referrer',     width: 200 },
  { key: 'userAgent',   header: 'User Agent',   width: 260 },
];

/** Values offered in the Status dropdown. First one is the default for new rows. */
var STATUS_OPTIONS = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost', 'Spam'];

// ---------------------------------------------------------------------------
// Web app entry points
// ---------------------------------------------------------------------------

function doPost(e) {
  try {
    var payload = parsePayload(e);

    // Honeypot: a hidden field real users never fill. Silently accept, don't store.
    if (String(payload.company || payload._gotcha || '').trim() !== '') {
      return json({ ok: true, id: null });
    }

    var secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROP);
    if (secret && String(payload.token || '') !== secret) {
      return json({ ok: false, error: 'unauthorized' });
    }

    var lead = normalize(payload);
    var errors = validate(lead);
    if (errors.length) {
      return json({ ok: false, error: 'validation_failed', fields: errors });
    }

    appendLead(lead);

    // The row is safe at this point — a mail quota/transport failure must not
    // turn a captured lead into an error response.
    try {
      notify(lead);
    } catch (mailErr) {
      console.error('Notification email failed for ' + lead.leadId, mailErr);
    }

    return json({ ok: true, id: lead.leadId });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server_error' });
  }
}

/** Health check — visit the /exec URL in a browser to confirm the deployment is live. */
function doGet() {
  return json({ ok: true, service: 'gacks-leads', sheet: SHEET_NAME });
}

// ---------------------------------------------------------------------------
// Payload handling
// ---------------------------------------------------------------------------

function parsePayload(e) {
  if (!e) return {};

  // JSON body (sent as text/plain so the browser skips the CORS preflight).
  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents) || {};
    } catch (ignored) {
      // Fall through to form-encoded parameters.
    }
  }

  var out = {};
  var params = (e.parameter) || {};
  for (var key in params) out[key] = params[key];
  return out;
}

function normalize(p) {
  var countryCode = str(p.countryCode);
  var phone = str(p.phone);

  return {
    timestamp: new Date(),
    leadId: makeLeadId(),
    fullName: str(p.fullName || p.name),
    email: str(p.email).toLowerCase(),
    countryCode: countryCode,
    phone: phone,
    fullPhone: phone ? (countryCode + ' ' + phone).trim() : '',
    service: str(p.service),
    billingPreference: str(p.billingPreference),
    budget: str(p.budget),
    timeframe: str(p.timeframe),
    message: str(p.message),
    status: STATUS_OPTIONS[0],
    owner: '',
    notes: '',
    source: str(p.source) || 'website-contact',
    pageUrl: str(p.pageUrl),
    referrer: str(p.referrer),
    userAgent: str(p.userAgent),
  };
}

function validate(lead) {
  var errors = [];
  if (!lead.fullName) errors.push('fullName');
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.push('email');
  if (!lead.email && !lead.phone) errors.push('contact');
  return errors;
}

function str(v) {
  return v == null ? '' : String(v).trim().slice(0, 5000);
}

function makeLeadId() {
  var stamp = Utilities.formatDate(new Date(), 'GMT', 'yyyyMMdd-HHmmss');
  return 'GK-' + stamp + '-' + Math.floor(Math.random() * 900 + 100);
}

// ---------------------------------------------------------------------------
// Sheet I/O
// ---------------------------------------------------------------------------

function appendLead(lead) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = getSheet();
    var row = COLUMNS.map(function (col) { return lead[col.key]; });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    formatSheet(sheet);
  }
  return sheet;
}

function formatSheet(sheet) {
  var headers = COLUMNS.map(function (col) { return col.header; });

  sheet.getRange(1, 1, 1, headers.length)
    .setValues([headers])
    .setFontWeight('bold')
    .setBackground('#111111')
    .setFontColor('#ffffff')
    .setVerticalAlignment('middle');

  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 34);

  COLUMNS.forEach(function (col, i) {
    sheet.setColumnWidth(i + 1, col.width);
  });

  var maxRows = sheet.getMaxRows();
  var body = maxRows - 1;

  if (body > 0) {
    colRange(sheet, 'timestamp', 2, body).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    colRange(sheet, 'message', 2, body).setWrap(true).setVerticalAlignment('top');
    colRange(sheet, 'notes', 2, body).setWrap(true).setVerticalAlignment('top');
    colRange(sheet, 'phone', 2, body).setNumberFormat('@');       // keep leading zeros
    colRange(sheet, 'fullPhone', 2, body).setNumberFormat('@');
    colRange(sheet, 'countryCode', 2, body).setNumberFormat('@'); // "+230" stays text

    var statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUS_OPTIONS, true)
      .setAllowInvalid(false)
      .build();
    colRange(sheet, 'status', 2, body).setDataValidation(statusRule);
  }

  // Trim unused columns so the sheet reads cleanly.
  var extra = sheet.getMaxColumns() - COLUMNS.length;
  if (extra > 0) sheet.deleteColumns(COLUMNS.length + 1, extra);
}

function colRange(sheet, key, startRow, numRows) {
  var index = 0;
  for (var i = 0; i < COLUMNS.length; i++) {
    if (COLUMNS[i].key === key) { index = i + 1; break; }
  }
  return sheet.getRange(startRow, index, numRows, 1);
}

function notify(lead) {
  var to = PropertiesService.getScriptProperties().getProperty(NOTIFY_PROP) || NOTIFY_EMAIL;
  if (!to) return;

  var sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  var phone = lead.fullPhone || '—';

  var body = [
    'New lead from the Gacks website.',
    '',
    'Name:    ' + lead.fullName,
    'Email:   ' + lead.email,
    'Phone:   ' + phone,
    'Service: ' + lead.service,
    'Billing: ' + lead.billingPreference,
    'Budget:  ' + lead.budget,
    'Timing:  ' + lead.timeframe,
    'Page:    ' + (lead.pageUrl || '—'),
    '',
    'Message:',
    lead.message,
    '',
    'Lead ID: ' + lead.leadId,
    sheetUrl,
  ].join('\n');

  var html = [
    '<div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:14px;color:#111;line-height:1.55">',
    '<p style="margin:0 0 16px;font-weight:600">New lead from the Gacks website.</p>',
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:16px">',
    row('Name', escapeHtml(lead.fullName)),
    row('Email', '<a href="mailto:' + escapeHtml(lead.email) + '" style="color:#111">' + escapeHtml(lead.email) + '</a>'),
    row('Phone', phone === '—' ? '—' : '<a href="tel:' + escapeHtml(lead.fullPhone.replace(/\s/g, '')) + '" style="color:#111">' + escapeHtml(phone) + '</a>'),
    row('Service', escapeHtml(lead.service)),
    row('Billing', escapeHtml(lead.billingPreference)),
    row('Budget', escapeHtml(lead.budget)),
    row('Timeframe', escapeHtml(lead.timeframe)),
    row('Page', escapeHtml(lead.pageUrl || '—')),
    row('Lead ID', escapeHtml(lead.leadId)),
    '</table>',
    '<p style="margin:0 0 6px;color:#5e6366;font-size:12px;text-transform:uppercase;letter-spacing:.04em">Message</p>',
    '<div style="white-space:pre-wrap;border-left:3px solid #dde2e5;padding:2px 0 2px 12px;margin-bottom:20px">',
    escapeHtml(lead.message),
    '</div>',
    '<a href="' + sheetUrl + '" style="display:inline-block;background:#111;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Open the Leads sheet</a>',
    '</div>',
  ].join('');

  MailApp.sendEmail({
    to: to,
    subject: 'New lead — ' + lead.fullName,
    body: body,
    htmlBody: html,
    replyTo: lead.email,
    name: 'Gacks Website',
  });
}

function row(label, value) {
  return '<tr>' +
    '<td style="padding:3px 16px 3px 0;color:#5e6366;white-space:nowrap">' + label + '</td>' +
    '<td style="padding:3px 0">' + value + '</td>' +
    '</tr>';
}

function escapeHtml(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------------------
// One-time setup / maintenance — run these from the Apps Script editor
// ---------------------------------------------------------------------------

/** Run once after pasting the script: creates the Leads sheet with headers + formatting. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  formatSheet(sheet);
  SpreadsheetApp.flush();
}

/** Generates a shared secret and stores it. Copy the logged value into the site's env. */
function generateSecret() {
  var secret = Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty(SECRET_PROP, secret);
  console.log('SHARED_SECRET = ' + secret);
  return secret;
}

/** Overrides the notification recipient without editing NOTIFY_EMAIL above.
 *  Edit the address, run once, then revert the edit. Comma-separate for several. */
function setNotifyEmail() {
  PropertiesService.getScriptProperties().setProperty(NOTIFY_PROP, 'info@gacksconsulting.com');
}

/** Sends a sample notification to confirm the email side works, without touching the sheet. */
function testNotify() {
  notify({
    fullName: 'Test Lead',
    email: 'test@example.com',
    fullPhone: '+230 58018214',
    message: 'This is a test notification.',
    pageUrl: 'https://gacksconsulting.com/contact',
    leadId: 'GK-TEST-000',
  });
}

/** Writes a fake lead so you can confirm the sheet and formatting work end to end. */
function testInsert() {
  var res = doPost({
    postData: {
      contents: JSON.stringify({
        token: PropertiesService.getScriptProperties().getProperty(SECRET_PROP) || undefined,
        fullName: 'Test Lead',
        email: 'test@example.com',
        countryCode: '+230',
        phone: '58018214',
        service: 'software',
        billingPreference: 'Monthly partnership',
        budget: 'MUR 20,000',
        timeframe: '1-month',
        message: 'This is a test submission.',
        source: 'manual-test',
        pageUrl: 'https://gacksconsulting.com/contact',
      }),
    },
  });
  console.log(res.getContent());
}
