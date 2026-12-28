/**
 * In-memory mock of the Google Apps Script services used by this project.
 * Works in Node (tests) and in the browser (preview/index.html).
 * It is NOT shipped to Apps Script — it only exists for local testing and demos.
 */
(function (root) {
  'use strict';

  const MOCK = root.__GAS_MOCK__ = {
    user: 'dispo@samedayinvestments.com',
    quota: 100,
    sent: [],
    inbox: [],          // [{ id, from, subject, body, date }]
    triggers: [],
    props: {},
    cache: {},
    spreadsheets: {},
    files: {},
    folders: {}
  };

  let seq = 0;
  const id = (p) => (p || 'id') + '_' + (++seq).toString(36) + Math.random().toString(36).slice(2, 8);

  // ---------- Range / Sheet / Spreadsheet ----------
  function chainable(target) {
    const p = new Proxy(target, {
      get(t, prop) {
        if (prop in t) return t[prop];
        if (typeof prop === 'symbol') return undefined;
        return function () { return p; };
      }
    });
    return p;
  }

  function makeRange(sheet, r, c, nr, nc) {
    nr = nr || 1; nc = nc || 1;
    const t = {
      getValues() {
        const out = [];
        for (let i = 0; i < nr; i++) {
          const row = [];
          for (let j = 0; j < nc; j++) {
            const v = (sheet.data[r - 1 + i] || [])[c - 1 + j];
            row.push(v === undefined || v === null ? '' : v);
          }
          out.push(row);
        }
        return out;
      },
      getDisplayValues() {
        return t.getValues().map(row => row.map(v => v instanceof Date ? v.toLocaleDateString('en-US') : String(v)));
      },
      setValues(vals) {
        if (vals.length !== nr || vals.some(row => row.length !== nc)) {
          throw new Error('The number of rows/columns in the data does not match the range. Expected ' + nr + 'x' + nc + ', got ' + vals.length + 'x' + (vals[0] || []).length);
        }
        for (let i = 0; i < nr; i++) {
          const ri = r - 1 + i;
          while (sheet.data.length <= ri) sheet.data.push([]);
          for (let j = 0; j < nc; j++) {
            let v = vals[i][j];
            if (typeof v === 'string' && v.charAt(0) === "'") v = v.slice(1);
            else if (typeof v === 'string' && /^=/.test(v)) throw new Error('Formula written to sheet: ' + v);
            sheet.data[ri][c - 1 + j] = v;
          }
        }
        return proxy;
      },
      setValue(v) { return t.setValues([[v]]); },
      getValue() { return t.getValues()[0][0]; }
    };
    const proxy = new Proxy(t, {
      get(target, prop) {
        if (prop in target) return target[prop];
        if (typeof prop === 'symbol') return undefined;
        return function () { return proxy; };
      }
    });
    return proxy;
  }

  function Sheet(name) {
    this.name = name;
    this.data = [];
  }
  Sheet.prototype = {
    getName() { return this.name; },
    getLastRow() {
      for (let i = this.data.length - 1; i >= 0; i--) {
        if ((this.data[i] || []).some(v => v !== '' && v !== undefined && v !== null)) return i + 1;
      }
      return 0;
    },
    getLastColumn() {
      let m = 0;
      this.data.forEach(row => { for (let j = (row || []).length - 1; j >= 0; j--) { if (row[j] !== '' && row[j] !== undefined && row[j] !== null) { m = Math.max(m, j + 1); break; } } });
      return m;
    },
    getMaxRows() { return Math.max(1000, this.data.length); },
    getRange(r, c, nr, nc) {
      if (typeof r === 'string') throw new Error('A1 notation not supported in mock');
      return makeRange(this, r, c, nr, nc);
    },
    getDataRange() { return makeRange(this, 1, 1, Math.max(this.getLastRow(), 1), Math.max(this.getLastColumn(), 1)); },
    setFrozenRows() { return this; },
    deleteRow(n) { this.data.splice(n - 1, 1); return this; },
    deleteRows(n, k) { this.data.splice(n - 1, k); return this; },
    autoResizeColumns() { return this; }
  };

  function Spreadsheet(name) {
    this._id = id('ss');
    this._name = name;
    this._sheets = [new Sheet('Sheet1')];
    MOCK.spreadsheets[this._id] = this;
  }
  Spreadsheet.prototype = {
    getId() { return this._id; },
    getName() { return this._name; },
    getUrl() { return 'https://docs.google.com/spreadsheets/d/' + this._id + '/edit'; },
    getSheets() { return this._sheets.slice(); },
    getSheetByName(n) { return this._sheets.find(s => s.name === n) || null; },
    insertSheet(n) { const s = new Sheet(n); this._sheets.push(s); return s; },
    deleteSheet(s) { this._sheets = this._sheets.filter(x => x !== s); }
  };

  const active = new Spreadsheet('SameDayInvestments — Deal Distribution Database');
  MOCK.activeSpreadsheet = active;

  root.SpreadsheetApp = {
    getActiveSpreadsheet: () => MOCK.activeSpreadsheet,
    openById: (sid) => { const s = MOCK.spreadsheets[sid]; if (!s) throw new Error('Spreadsheet not found'); return s; },
    create: (n) => new Spreadsheet(n),
    getUi: () => chainable({})
  };
  MOCK.Spreadsheet = Spreadsheet;

  // ---------- Properties / Cache / Lock / Session ----------
  root.PropertiesService = {
    getScriptProperties: () => ({
      getProperty: k => (k in MOCK.props ? MOCK.props[k] : null),
      setProperty: (k, v) => { MOCK.props[k] = String(v); },
      deleteProperty: k => { delete MOCK.props[k]; }
    })
  };
  root.CacheService = {
    getScriptCache: () => ({
      get: k => (k in MOCK.cache ? MOCK.cache[k] : null),
      put: (k, v) => { if (String(v).length > 100000) throw new Error('Cache value too large'); MOCK.cache[k] = String(v); },
      remove: k => { delete MOCK.cache[k]; }
    })
  };
  let lockHeld = false;
  root.LockService = {
    getScriptLock: () => {
      let mine = false;
      return {
        waitLock: () => { if (lockHeld) throw new Error('Lock timeout (mock: lock already held — nested lock?)'); lockHeld = true; mine = true; },
        tryLock: () => { if (lockHeld) return false; lockHeld = true; mine = true; return true; },
        releaseLock: () => { if (mine) { lockHeld = false; mine = false; } },
        hasLock: () => mine
      };
    }
  };
  MOCK.isLocked = () => lockHeld;
  root.Session = {
    getActiveUser: () => ({ getEmail: () => (MOCK.activeUser !== undefined ? MOCK.activeUser : MOCK.user) }),
    getEffectiveUser: () => ({ getEmail: () => MOCK.user }),
    getScriptTimeZone: () => 'America/New_York'
  };

  // ---------- Utilities / Blob ----------
  const b64enc = (bytes) => {
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i] & 255); return btoa(s);
  };
  const b64dec = (str) => {
    if (typeof Buffer !== 'undefined') return Array.from(Buffer.from(str, 'base64'));
    const s = atob(str); const out = new Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out;
  };
  function Blob(bytes, mime, name) { this._b = bytes || []; this._m = mime || 'application/octet-stream'; this._n = name || 'blob'; }
  Blob.prototype = {
    getBytes() { return this._b; }, getContentType() { return this._m; }, getName() { return this._n; },
    setName(n) { this._n = n; return this; }, copyBlob() { const b = new Blob(this._b.slice(), this._m, this._n); b._s = this._s; return b; },
    getDataAsString() { return this._s !== undefined ? this._s : String.fromCharCode.apply(null, this._b); }
  };
  const pad = (n, w) => String(n).padStart(w || 2, '0');
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  root.Utilities = {
    getUuid: () => (root.crypto && root.crypto.randomUUID ? root.crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); })),
    formatDate: (d, tz, f) => {
      const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return f.replace(/'([^']*)'|yyyy|MMMM|MMM|MM|dd|d|EEEE|EEE|HH|H|hh|h|mm|ss|a/g, (tok, lit) => lit !== undefined ? lit : ({
        yyyy: d.getFullYear(), MMMM: MONTHS[d.getMonth()], MMM: MONTHS[d.getMonth()].slice(0, 3), MM: pad(d.getMonth() + 1),
        dd: pad(d.getDate()), d: d.getDate(), EEEE: DAYS[d.getDay()], EEE: DAYS[d.getDay()].slice(0, 3), HH: pad(d.getHours()), H: d.getHours(),
        hh: pad(d.getHours() % 12 || 12), h: d.getHours() % 12 || 12, mm: pad(d.getMinutes()), ss: pad(d.getSeconds()), a: d.getHours() < 12 ? 'AM' : 'PM'
      })[tok]);
    },
    base64Encode: b64enc,
    base64Decode: b64dec,
    newBlob: (bytes, mime, name) => new Blob(bytes, mime, name),
    sleep: () => {}
  };

  // ---------- Mail ----------
  root.MailApp = { getRemainingDailyQuota: () => MOCK.quota };
  root.GmailApp = {
    sendEmail(to, subject, body, opts) {
      if (MOCK.quota <= 0) throw new Error('Service invoked too many times for one day: email.');
      if (/[,;]/.test(to)) throw new Error('Mock guard: multiple recipients in one email: ' + to);
      if (opts && (opts.cc || opts.bcc)) throw new Error('Mock guard: cc/bcc used');
      MOCK.quota--;
      MOCK.sent.push({ to, subject, body, opts: opts || {}, at: new Date() });
    },
    search(q) {
      return MOCK.inbox.filter(m => !m._threaded).map(m => ({
        getMessages: () => [{
          getId: () => m.id, getFrom: () => m.from, getSubject: () => m.subject,
          getPlainBody: () => m.body, getDate: () => m.date || new Date(), getRawContent: () => m.raw || ''
        }]
      })).filter((th) => {
        const m = th.getMessages()[0];
        if (/mailer-daemon/i.test(q)) return /mailer-daemon|postmaster/i.test(m.getFrom());
        if (/subject:unsubscribe/i.test(q)) return /unsubscribe/i.test(m.getSubject());
        const ids = (q.match(/subject:"([^"]+)"/g) || []).map(s => s.slice(9, -1));
        if (ids.length) return ids.some(x => m.getSubject().indexOf(x) > -1);
        const phrases = (q.match(/(^|[\s(])"([^"]+)"/g) || []).map(s => s.replace(/^[\s(]*"/, '').slice(0, -1).toLowerCase());
        const text = (m.getSubject() + ' ' + m.getPlainBody()).toLowerCase();
        return phrases.some(ph => text.indexOf(ph) > -1);
      });
    },
    getAliases: () => []
  };

  // ---------- Drive ----------
  function File(blob, folder) {
    this._id = id('file'); this._blob = blob; this._folder = folder; this._trashed = false; this.sharing = 'PRIVATE';
    MOCK.files[this._id] = this;
  }
  File.prototype = {
    getId() { return this._id; }, getName() { return this._blob.getName(); }, getBlob() { return this._blob.copyBlob(); },
    getSize() { return this._blob.getBytes().length; }, getThumbnail() { return this._blob.copyBlob(); },
    getUrl() { return 'https://drive.google.com/file/d/' + this._id + '/view'; },
    setTrashed(v) { this._trashed = v; return this; }, setSharing(a) { this.sharing = a; return this; },
    setContent(c) { this._blob._s = String(c); return this; }
  };
  function Folder(name) { this._id = id('folder'); this._name = name; this.sharing = 'PRIVATE'; MOCK.folders[this._id] = this; }
  Folder.prototype = {
    getId() { return this._id; }, getName() { return this._name; },
    createFolder(n) { return new Folder(n); },
    createFile(a, content, mime) { if (typeof a === 'string') { const b = new Blob([], mime || 'text/plain', a); b._s = String(content); return new File(b, this); } return new File(a, this); },
    setSharing(a) { this.sharing = a; return this; }, getUrl() { return 'https://drive.google.com/drive/folders/' + this._id; }
  };
  root.DriveApp = {
    createFolder: (n) => new Folder(n),
    getFolderById: (fid) => { if (!MOCK.folders[fid]) throw new Error('No folder'); return MOCK.folders[fid]; },
    getFileById: (fid) => { if (!MOCK.files[fid]) throw new Error('No file'); return MOCK.files[fid]; },
    Access: { ANYONE_WITH_LINK: 'ANYONE_WITH_LINK' },
    Permission: { VIEW: 'VIEW' }
  };

  // ---------- UrlFetch ----------
  MOCK.fetches = [];
  MOCK.fetchHandler = () => ({ code: 404, body: '{}' });
  root.UrlFetchApp = {
    fetch(url, opts) {
      opts = opts || {};
      MOCK.fetches.push({ url, opts });
      const r = MOCK.fetchHandler(url, opts) || { code: 404, body: '' };
      const body = typeof r.body === 'string' ? r.body : JSON.stringify(r.body);
      return { getResponseCode: () => r.code || 200, getContentText: () => body, getHeaders: () => r.headers || {} };
    }
  };

  // ---------- Forms ----------
  MOCK.forms = {};
  function FormItem(form, kind) { this.kind = kind; this.title = ''; this.required = false; this.choices = []; form.items.push(this); }
  ['setTitle', 'setRequired', 'setHelpText', 'setValidation', 'setChoiceValues', 'showOtherOption'].forEach(fn => {
    FormItem.prototype[fn] = function (v) {
      if (fn === 'setTitle') this.title = v; if (fn === 'setRequired') this.required = v; if (fn === 'setChoiceValues') this.choices = v;
      return this;
    };
  });
  FormItem.prototype.getTitle = function () { return this.title; };
  function Form(title) {
    this._id = id('form'); this.title = title; this.items = []; this.responses = [];
    MOCK.forms[this._id] = this;
    MOCK.files[this._id] = new File(new Blob([], 'application/vnd.google-apps.form', title));
    MOCK.files[this._id]._id = this._id;
  }
  Form.prototype = {
    getId() { return this._id; }, getPublishedUrl() { return 'https://docs.google.com/forms/d/e/' + this._id + '/viewform'; },
    getEditUrl() { return 'https://docs.google.com/forms/d/' + this._id + '/edit'; },
    getResponses() { return this.responses.slice(); },
    addTextItem() { return new FormItem(this, 'text'); }, addParagraphTextItem() { return new FormItem(this, 'paragraph'); },
    addCheckboxItem() { return new FormItem(this, 'checkbox'); }, addMultipleChoiceItem() { return new FormItem(this, 'choice'); },
    /** test helper: answers = { 'Question title': value } */
    _submit(answers) {
      const rid = id('resp'), ts = new Date();
      this.responses.push({
        getId: () => rid, getTimestamp: () => ts,
        getItemResponses: () => Object.keys(answers).map(k => ({ getItem: () => ({ getTitle: () => k }), getResponse: () => answers[k] }))
      });
    }
  };
  ['setDescription', 'setConfirmationMessage', 'setAllowResponseEdits', 'setProgressBar', 'setRequireLogin', 'setTitle'].forEach(fn => { Form.prototype[fn] = function () { return this; }; });
  File.prototype.moveTo = function (folder) { this._folder = folder; return this; };
  root.FormApp = {
    create: (t) => new Form(t),
    openById: (fid) => { if (!MOCK.forms[fid]) throw new Error('No form'); return MOCK.forms[fid]; },
    createTextValidation: () => chainable({ build: () => ({}) })
  };

  // ---------- Script / Html / Logger ----------
  root.ScriptApp = {
    newTrigger(fn) {
      const t = { fn, kind: '' };
      const b = {
        timeBased: () => b, after: (ms) => { t.kind = 'after ' + ms; return b; }, everyMinutes: (n) => { t.kind = 'every ' + n + 'm'; return b; },
        everyDays: (n) => { t.kind = 'every ' + n + 'd'; return b; }, everyHours: (n) => { t.kind = 'every ' + n + 'h'; return b; }, atHour: (h) => { t.kind += ' @' + h; return b; },
        forForm: () => b, onFormSubmit: () => { t.kind = 'formSubmit'; return b; },
        create: () => { const tr = { getHandlerFunction: () => fn, kind: t.kind }; MOCK.triggers.push(tr); return tr; }
      };
      return b;
    },
    getProjectTriggers: () => MOCK.triggers.slice(),
    deleteTrigger: (tr) => { MOCK.triggers = MOCK.triggers.filter(x => x !== tr); },
    getService: () => ({ getUrl: () => 'https://script.google.com/macros/s/MOCK/exec' })
  };
  root.HtmlService = {
    createTemplateFromFile: () => chainable({ evaluate: () => chainable({}) }),
    createHtmlOutputFromFile: () => ({ getContent: () => '' }),
    createHtmlOutput: () => chainable({}),
    XFrameOptionsMode: { DEFAULT: 'DEFAULT', ALLOWALL: 'ALLOWALL' }
  };
  root.Logger = { log: function () { if (root.__GAS_VERBOSE__) console.log.apply(console, arguments); } };
})(typeof globalThis !== 'undefined' ? globalThis : this);
