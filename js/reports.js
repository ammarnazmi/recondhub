var CARS = [
        { id: 1, make: 'Toyota', model: 'Vellfire 2.5 ZG', year: '2021', mileage: '18000', price: '238000', grade: '5', colour: 'Pearl White', status: 'Available' },
        { id: 2, make: 'Honda', model: 'Civic 1.5 Turbo', year: '2020', mileage: '32000', price: '109000', grade: '4.5', colour: 'Crystal Black', status: 'Reserved' },
        { id: 3, make: 'Mazda', model: 'CX-5 2.5 Turbo', year: '2022', mileage: '12000', price: '142000', grade: '5', colour: 'Soul Red', status: 'Available' },
        { id: 4, make: 'Lexus', model: 'NX300 F Sport', year: '2019', mileage: '41000', price: '189000', grade: '4.5', colour: 'Sonic Grey', status: 'Sold' },
        { id: 5, make: 'Toyota', model: 'Harrier 2.0 Premium', year: '2021', mileage: '22000', price: '205000', grade: '4.5', colour: 'Precious Black', status: 'Available' },
        { id: 6, make: 'Honda', model: 'Stepwgn Spada', year: '2020', mileage: '28000', price: '128000', grade: '4', colour: 'Platinum White', status: 'Available' },
        { id: 7, make: 'Toyota', model: 'Alphard 2.5 S C Package', year: '2020', mileage: '31000', price: '218000', grade: '4.5', colour: 'Pearl White', status: 'Available' },
        { id: 8, make: 'Honda', model: 'Vezel Hybrid Z', year: '2021', mileage: '19000', price: '98000', grade: '4.5', colour: 'Taffeta White', status: 'Available' },
        { id: 9, make: 'Mazda', model: 'Mazda3 Fastback 2.0', year: '2020', mileage: '27000', price: '99000', grade: '4', colour: 'Machine Grey', status: 'Reserved' },
        { id: 10, make: 'Nissan', model: 'Serena S-Hybrid', year: '2019', mileage: '45000', price: '88000', grade: '4', colour: 'Brilliant Silver', status: 'Available' },
        { id: 11, make: 'Toyota', model: 'C-HR 1.8 Hybrid', year: '2020', mileage: '36000', price: '112000', grade: '4.5', colour: 'Attitude Black', status: 'Available' },
        { id: 12, make: 'Subaru', model: 'XV 2.0i-S', year: '2019', mileage: '52000', price: '94000', grade: '4', colour: 'Ice Silver', status: 'Sold' },
        { id: 13, make: 'Mercedes-Benz', model: 'A200 Progressive', year: '2021', mileage: '17000', price: '189000', grade: '5', colour: 'Polar White', status: 'Available' },
        { id: 14, make: 'BMW', model: '320i Sport', year: '2019', mileage: '48000', price: '158000', grade: '4', colour: 'Mineral Grey', status: 'Available' }
];
var BOOKINGS = [
        { id: 1, customer: 'Aiman Hakim', car: '2021 Toyota Vellfire 2.5 ZG', type: 'Test drive', date: '2026-12-08', time: '11:00', status: 'Confirmed' },
        { id: 2, customer: 'Wong Mei Ling', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-08', time: '14:30', status: 'Pending' },
        { id: 3, customer: 'Rajesh Kumar', car: '2020 Honda Civic 1.5 Turbo', type: 'Deposit', date: '2026-12-09', time: '10:00', status: 'Confirmed' },
        { id: 4, customer: 'Farah Zainal', car: '2021 Toyota Harrier 2.0 Premium', type: 'Viewing', date: '2026-12-09', time: '16:00', status: 'Pending' },
        { id: 5, customer: 'Daniel Lim', car: '2020 Honda Stepwgn Spada', type: 'Test drive', date: '2026-12-10', time: '09:30', status: 'Pending' },
        { id: 6, customer: 'Priya Nair', car: '2019 Lexus NX300 F Sport', type: 'Viewing', date: '2026-12-07', time: '15:00', status: 'Completed' },
        { id: 7, customer: 'Hafiz Rahman', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-06', time: '11:30', status: 'Completed' },
        { id: 8, customer: 'Tan Wei Jie', car: '2020 Honda Civic 1.5 Turbo', type: 'Viewing', date: '2026-12-05', time: '13:00', status: 'Cancelled' },
        { id: 9, customer: 'Nur Aisyah', car: '2021 Toyota Harrier 2.0 Premium', type: 'Test drive', date: '2026-12-11', time: '10:00', status: 'Pending' },
        { id: 10, customer: 'Arjun Menon', car: '2020 Toyota Alphard 2.5 S C Package', type: 'Viewing', date: '2026-12-11', time: '11:30', status: 'Confirmed' },
        { id: 11, customer: 'Lim Hui Ying', car: '2021 Honda Vezel Hybrid Z', type: 'Test drive', date: '2026-12-11', time: '14:00', status: 'Pending' },
        { id: 12, customer: 'Zul Hakim', car: '2019 Nissan Serena S-Hybrid', type: 'Deposit', date: '2026-12-12', time: '09:30', status: 'Pending' },
        { id: 13, customer: 'Cheryl Ong', car: '2021 Mercedes-Benz A200 Progressive', type: 'Viewing', date: '2026-12-12', time: '15:30', status: 'Confirmed' },
        { id: 14, customer: 'Amirul Syafiq', car: '2020 Toyota C-HR 1.8 Hybrid', type: 'Test drive', date: '2026-12-04', time: '16:00', status: 'Completed' },
        { id: 15, customer: 'Daniel Lim', car: '2019 BMW 320i Sport', type: 'Viewing', date: '2026-12-03', time: '12:00', status: 'Cancelled' },
        { id: 16, customer: 'Priya Nair', car: '2020 Mazda3 Fastback 2.0', type: 'Test drive', date: '2026-12-02', time: '10:30', status: 'Completed' }
];
var CUSTOMERS = [
        { id: 1, name: 'Aiman Hakim', phone: '012-345 6789', email: 'aiman@example.com', interest: '2021 Toyota Vellfire', stage: 'Negotiating', notes: 'Wants a 7-seater for family. Has a trade-in, budget flexible.', last: 'Today' },
        { id: 2, name: 'Wong Mei Ling', phone: '012-345 6790', email: 'meiling@example.com', interest: '2022 Mazda CX-5', stage: 'Lead', notes: 'Booked a test drive for this afternoon.', last: 'Today' },
        { id: 3, name: 'Rajesh Kumar', phone: '012-345 6791', email: 'rajesh@example.com', interest: '2020 Honda Civic', stage: 'Negotiating', notes: 'Ready to pay a deposit tomorrow.', last: 'Yesterday' },
        { id: 4, name: 'Farah Zainal', phone: '012-345 6792', email: 'farah@example.com', interest: '2021 Toyota Harrier', stage: 'Lead', notes: 'Prefers WhatsApp. Comparing two other dealers.', last: '2 days ago' },
        { id: 5, name: 'Priya Nair', phone: '012-345 6793', email: 'priya@example.com', interest: '2019 Lexus NX300', stage: 'Purchased', notes: 'Collected the car last week. Follow up on service reminder.', last: '5 days ago' },
        { id: 6, name: 'Daniel Lim', phone: '012-345 6794', email: 'daniel@example.com', interest: '2020 Honda Stepwgn', stage: 'Lead', notes: 'First car buyer, needs loan advice.', last: '1 week ago' },
        { id: 7, name: 'Nur Aisyah', phone: '012-345 6795', email: 'aisyah@example.com', interest: '2021 Toyota Harrier', stage: 'Lead', notes: 'Asked about hybrid running costs.', last: '1 week ago' },
        { id: 8, name: 'Arjun Menon', phone: '012-345 6796', email: 'arjun@example.com', interest: '2020 Toyota Alphard', stage: 'Negotiating', notes: 'Comparing with a 2019 Vellfire.', last: 'Yesterday' },
        { id: 9, name: 'Lim Hui Ying', phone: '012-345 6797', email: 'huiying@example.com', interest: '2021 Honda Vezel', stage: 'Lead', notes: 'Wants a compact SUV for city driving.', last: '3 days ago' },
        { id: 10, name: 'Zul Hakim', phone: '012-345 6798', email: 'zul@example.com', interest: '2019 Nissan Serena', stage: 'Negotiating', notes: 'Family of five, needs a sliding-door MPV.', last: 'Today' },
        { id: 11, name: 'Cheryl Ong', phone: '012-345 6799', email: 'cheryl@example.com', interest: '2021 Mercedes-Benz A200', stage: 'Lead', notes: 'Viewing on Saturday.', last: '2 days ago' },
        { id: 12, name: 'Amirul Syafiq', phone: '012-345 6800', email: 'amirul@example.com', interest: '2020 Toyota C-HR', stage: 'Purchased', notes: 'Delivered last Friday.', last: '1 week ago' },
        { id: 13, name: 'Hafiz Rahman', phone: '012-345 6801', email: 'hafiz@example.com', interest: '2022 Mazda CX-5', stage: 'Purchased', notes: 'Paid in full. Add to service reminders.', last: '2 weeks ago' },
        { id: 14, name: 'Tan Wei Jie', phone: '012-345 6802', email: 'weijie@example.com', interest: '2020 Honda Civic', stage: 'Lead', notes: 'Cancelled a viewing, may rebook.', last: '1 week ago' }
];
function dmy(v) { return new Date(v + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
var T = {
  cars: {
    label: 'Inventory', noun: 'cars', data: CARS, statusKey: 'status', statusLabel: 'Car status', statuses: ['All', 'Available', 'Reserved', 'In recond', 'Sold'], dates: false,
    fields: [['make', 'Make', 'Car', 1], ['model', 'Model', 'Car', 1], ['year', 'Year', 'Car', 1], ['colour', 'Colour', 'Car', 1], ['grade', 'Auction grade', 'Car', 0],
      ['mileage', 'Mileage (km)', 'Listing', 0], ['price', 'Price (RM)', 'Listing', 0], ['status', 'Status', 'Listing', 0]],
    num: { mileage: 1, price: 1 }, fmt: { mileage: (v) => Number(v).toLocaleString('en-MY'), price: (v) => Number(v).toLocaleString('en-MY') },
    defOn: ['make', 'model', 'year', 'mileage', 'price', 'status'], filterable: ['make', 'model', 'colour'], minw: { make: 110, model: 170, year: 80, colour: 130, grade: 110, mileage: 120, price: 120, status: 110 }
  },
  bookings: {
    label: 'Bookings', noun: 'bookings', data: BOOKINGS, statusKey: 'status', statusLabel: 'Booking status', statuses: ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'], dates: true, dateKey: 'date',
    fields: [['date', 'Date', 'Booking', 1], ['time', 'Time', 'Booking', 1], ['type', 'Type', 'Booking', 1], ['status', 'Status', 'Booking', 0], ['customer', 'Customer', 'Customer and car', 1], ['car', 'Car', 'Customer and car', 1]],
    num: {}, fmt: { date: dmy },
    defOn: ['customer', 'car', 'type', 'date', 'time', 'status'], filterable: ['customer', 'car', 'type'], minw: { date: 120, time: 80, type: 110, status: 110, customer: 150, car: 240 }
  },
  customers: {
    label: 'Customers', noun: 'customers', data: CUSTOMERS, statusKey: 'stage', statusLabel: 'Customer stage', statuses: ['All', 'Lead', 'Negotiating', 'Purchased'], dates: false,
    fields: [['name', 'Name', 'Contact', 1], ['phone', 'Phone', 'Contact', 0], ['email', 'Email', 'Contact', 1], ['interest', 'Interested in', 'Interest', 1], ['stage', 'Stage', 'Interest', 0], ['last', 'Last contact', 'Follow-up', 0], ['notes', 'Notes', 'Follow-up', 0]],
    num: {}, fmt: {},
    defOn: ['name', 'phone', 'email', 'interest', 'stage'], filterable: ['name', 'email', 'phone', 'interest'], minw: { name: 150, phone: 130, email: 190, interest: 180, stage: 120, last: 120, notes: 260 }
  }
};
function lbl(t, k) { return T[t].fields.filter((f) => f[0] === k)[0][1]; }
function defaults(t) {
  var d = { fields: {}, status: 'All', per: '10', start: '', end: '', fkey: lbl(t, T[t].filterable[0]), fval: '' };
  T[t].defOn.forEach((k) => { d.fields[k] = true; });
  return d;
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function show(t, r, k) { var f = T[t].fmt[k]; return f ? f(r[k]) : String(r[k]); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { type: 'cars', draft: defaults('cars'), applied: defaults('cars'), page: 1, sortKey: '', sortDir: 1, toast: '' };
  }
  flash(msg) {
    this.setState({ toast: msg });
    clearTimeout(this.t);
    this.t = setTimeout(() => this.setState({ toast: '' }), 2600);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  setD(patch) { this.setState((p) => ({ draft: Object.assign({}, p.draft, patch) })); }
  setFields(fn) { this.setState((p) => ({ draft: Object.assign({}, p.draft, { fields: fn(Object.assign({}, p.draft.fields)) }) })); }
  results() {
    var s = this.state, a = s.applied, def = T[s.type];
    var q = a.fval.trim().toLowerCase();
    var fk = def.fields.filter((f) => f[1] === a.fkey)[0];
    var list = def.data.filter((r) => (a.status === 'All' || r[def.statusKey] === a.status) &&
      (!def.dates || ((!a.start || r[def.dateKey] >= a.start) && (!a.end || r[def.dateKey] <= a.end))) &&
      (!q || !fk || show(s.type, r, fk[0]).toLowerCase().indexOf(q) >= 0));
    if (s.sortKey) {
      var key = s.sortKey, dir = s.sortDir;
      list = list.slice().sort((x, y) => (def.num[key] ? Number(x[key]) - Number(y[key]) : String(x[key]).localeCompare(String(y[key]), 'en', { numeric: true })) * dir);
    }
    return list;
  }
  renderVals() {
    var s = this.state, d = s.draft, a = s.applied, def = T[s.type], t = s.type;
    var list = this.results();
    var per = Number(a.per), total = list.length;
    var pageCount = Math.max(1, Math.ceil(total / per));
    var page = Math.min(s.page, pageCount);
    var start = (page - 1) * per;
    var slice = list.slice(start, start + per);
    var cols = def.fields.filter((f) => a.fields[f[0]]);
    var tpl = '56px ' + cols.map((f) => 'minmax(' + (def.minw[f[0]] || 120) + 'px, ' + (f[0] === 'notes' || f[0] === 'car' ? 2 : 1) + 'fr)').join(' ');
    var minW = 56 + 32 + 12 * cols.length + cols.reduce((n, f) => n + (def.minw[f[0]] || 120), 0);
    var grid = 'display:grid;grid-template-columns:' + tpl + ';column-gap:12px;align-items:center;padding:0 16px;';
    var allOn = def.fields.every((f) => d.fields[f[0]]);
    var set = {};
    ['status', 'per', 'start', 'end', 'fkey', 'fval'].forEach((k) => { set[k] = (e) => this.setD({ [k]: e.target.value }); });
    var groups = [];
    def.fields.forEach((f) => { var g = groups.filter((x) => x.name === f[2])[0]; if (!g) { g = { name: f[2], boxes: [] }; groups.push(g); } g.boxes.push({ label: f[1], on: !!d.fields[f[0]], flip: () => this.setFields((m) => { m[f[0]] = !m[f[0]]; return m; }) }); });
    var pageNums = [];
    for (var n = Math.max(1, page - 2); n <= Math.min(pageCount, Math.max(1, page - 2) + 4); n++) pageNums.push(n);
    var stamp = '2026-12-08';
    return {
      types: ['cars', 'bookings', 'customers'].map((k) => ({
        label: T[k].label, pressed: String(t === k),
        style: 'height:44px;padding:0 20px;border-radius:999px;font-size:14px;font-weight:600;' + (t === k ? 'background:#1C1C1E;color:#fff;border:1px solid #1C1C1E' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC'),
        pick: () => this.setState({ type: k, draft: defaults(k), applied: defaults(k), page: 1, sortKey: '', sortDir: 1 })
      })),
      fieldGroups: groups, allOn: allOn,
      toggleAll: () => this.setFields(() => { var m = {}; def.fields.forEach((f) => { m[f[0]] = !allOn; }); return m; }),
      draft: d, set: set, statusLabel: def.statusLabel, statusOpts: def.statuses.map((x) => ({ label: x })),
      showDates: def.dates, filterOpts: def.filterable.map((k) => ({ label: lbl(t, k) })),
      generate: () => {
        if (!def.fields.some((f) => d.fields[f[0]])) { this.flash('Tick at least one field first'); return; }
        this.setState({ applied: clone(d), page: 1 }); this.flash('Report generated');
      },
      exportExcel: () => this.flash('Excel file ready: ' + t + '-report-' + stamp + '.xlsx, ' + total + ' rows'),
      exportCsv: () => this.flash('CSV file ready: ' + t + '-report-' + stamp + '.csv, ' + total + ' rows'),
      clearFilter: () => {
        var f = { status: 'All', start: '', end: '', fkey: lbl(t, def.filterable[0]), fval: '' };
        this.setState((p) => ({ draft: Object.assign({}, p.draft, f), applied: Object.assign({}, p.applied, f), page: 1, sortKey: '', sortDir: 1 }));
        this.flash('Filters cleared');
      },
      showing: total ? 'Showing ' + (start + 1) + ' to ' + (start + slice.length) + ' of ' + total + ' ' + def.noun : 'Showing 0 ' + def.noun,
      prev: () => this.setState({ page: Math.max(1, page - 1) }),
      next: () => this.setState({ page: Math.min(pageCount, page + 1) }),
      pages: pageNums.map((n) => ({
        n: n, pick: () => this.setState({ page: n }),
        style: 'width:44px;height:44px;border-radius:10px;font-size:14px;font-weight:600;' + (n === page ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC')
      })),
      tableStyle: 'min-width:' + minW + 'px',
      headStyle: grid + 'min-height:52px;background:#F2F2F3;border-bottom:1px solid #D9D9DC',
      cols: cols.map((f) => ({
        label: f[1], arrow: s.sortKey === f[0] ? (s.sortDir === 1 ? '\u2191' : '\u2193') : '\u2195',
        sort: () => this.setState((p) => ({ sortKey: f[0], sortDir: p.sortKey === f[0] ? -p.sortDir : 1, page: 1 }))
      })),
      empty: slice.length === 0,
      emptyText: cols.length === 0 ? 'Select at least one field, then press Generate report.' : 'No ' + def.noun + ' match these filters.',
      rows: slice.map((o, i) => ({
        num: String(start + i + 1),
        rowStyle: grid + 'min-height:52px;font-size:14px;border-bottom:1px solid #ECECEE',
        cells: cols.map((f) => ({ v: show(t, o, f[0]) }))
      })),
      showToast: !!s.toast, toast: s.toast
    };
  }
}
