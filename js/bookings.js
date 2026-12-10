var BLANK = { customer: '', car: '2021 Toyota Vellfire 2.5 ZG', type: 'Test drive', date: '2026-12-09', time: '10:00', status: 'Pending' };
var TODAY = '2026-12-08';
var BADGE = {
  Pending: 'background:#FFEDD5;color:#9A3412',
  Confirmed: 'background:#1C1C1E;color:#ffffff',
  Completed: 'background:#DCFCE7;color:#166534',
  Cancelled: 'background:#E5E7EB;color:#374151'
};
function fmt(iso) {
  var d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
function initials(n) { return n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(''); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = {
      items: [
        { id: 1, customer: 'Aiman Hakim', car: '2021 Toyota Vellfire 2.5 ZG', type: 'Test drive', date: '2026-12-08', time: '11:00', status: 'Confirmed' },
        { id: 2, customer: 'Wong Mei Ling', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-08', time: '14:30', status: 'Pending' },
        { id: 3, customer: 'Rajesh Kumar', car: '2020 Honda Civic 1.5 Turbo', type: 'Deposit', date: '2026-12-09', time: '10:00', status: 'Confirmed' },
        { id: 4, customer: 'Farah Zainal', car: '2021 Toyota Harrier 2.0 Premium', type: 'Viewing', date: '2026-12-09', time: '16:00', status: 'Pending' },
        { id: 5, customer: 'Daniel Lim', car: '2020 Honda Stepwgn Spada', type: 'Test drive', date: '2026-12-10', time: '09:30', status: 'Pending', source: 'Online' },
        { id: 6, customer: 'Priya Nair', car: '2019 Lexus NX300 F Sport', type: 'Viewing', date: '2026-12-07', time: '15:00', status: 'Completed' },
        { id: 7, customer: 'Hafiz Rahman', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-06', time: '11:30', status: 'Completed' },
        { id: 8, customer: 'Tan Wei Jie', car: '2020 Honda Civic 1.5 Turbo', type: 'Viewing', date: '2026-12-05', time: '13:00', status: 'Cancelled' },
        { id: 9, customer: 'Nur Aisyah', car: '2021 Toyota Harrier 2.0 Premium', type: 'Test drive', date: '2026-12-11', time: '10:00', status: 'Pending', source: 'Online' },
        { id: 10, customer: 'Arjun Menon', car: '2020 Toyota Alphard 2.5 S C Package', type: 'Viewing', date: '2026-12-11', time: '11:30', status: 'Confirmed' },
        { id: 11, customer: 'Lim Hui Ying', car: '2021 Honda Vezel Hybrid Z', type: 'Test drive', date: '2026-12-11', time: '14:00', status: 'Pending', source: 'Online' },
        { id: 12, customer: 'Zul Hakim', car: '2019 Nissan Serena S-Hybrid', type: 'Deposit', date: '2026-12-12', time: '09:30', status: 'Pending' },
        { id: 13, customer: 'Cheryl Ong', car: '2021 Mercedes-Benz A200 Progressive', type: 'Viewing', date: '2026-12-12', time: '15:30', status: 'Confirmed' },
        { id: 14, customer: 'Amirul Syafiq', car: '2020 Toyota C-HR 1.8 Hybrid', type: 'Test drive', date: '2026-12-04', time: '16:00', status: 'Completed' },
        { id: 15, customer: 'Daniel Lim', car: '2019 BMW 320i Sport', type: 'Viewing', date: '2026-12-03', time: '12:00', status: 'Cancelled' },
        { id: 16, customer: 'Priya Nair', car: '2020 Mazda3 Fastback 2.0', type: 'Test drive', date: '2026-12-02', time: '10:30', status: 'Completed' }
      ],
      page: 1, nextId: 9, filter: 'All', query: '', modal: null, editId: null, form: Object.assign({}, BLANK), deleteId: null, toast: ''
    };
  }

  flash(msg) {
    this.setState({ toast: msg });
    clearTimeout(this.t);
    this.t = setTimeout(() => this.setState({ toast: '' }), 2400);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  mkSet(blank) {
    var set = {};
    Object.keys(blank).forEach((k) => {
      set[k] = (e) => { var v = e.target.value; this.setState((p) => ({ form: Object.assign({}, p.form, { [k]: v }) })); };
    });
    return set;
  }
  chipStyle(on) {
    return 'height:44px;padding:0 18px;border-radius:999px;font-size:14px;font-weight:600;' +
      (on ? 'background:#1C1C1E;color:#fff;border:1px solid #1C1C1E' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC');
  }

  renderVals() {
    var s = this.state;
    var q = s.query.trim().toLowerCase();
    var shown = s.items.filter((b) => (s.filter === 'All' || b.status === s.filter) &&
      (!q || (b.customer + ' ' + b.car).toLowerCase().indexOf(q) >= 0))
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    var total = shown.length, PER = 8;
    var pgCount = Math.max(1, Math.ceil(total / PER)), pg = Math.min(s.page || 1, pgCount);
    var pgNums = []; for (var pn = 1; pn <= pgCount; pn++) pgNums.push(pn);
    shown = shown.slice((pg - 1) * PER, pg * PER);
    var count = (st) => s.items.filter((b) => b.status === st).length;
    var del = s.items.find((b) => b.id === s.deleteId);
    var next = { Pending: ['Confirm', 'Confirmed'], Confirmed: ['Complete', 'Completed'] };
    return {
      showPager: pgCount > 1,
      pgShow: 'Showing ' + (total ? (pg - 1) * PER + 1 : 0) + '\u2013' + Math.min(pg * PER, total) + ' of ' + total + ' bookings',
      pgPrev: () => this.setState({ page: Math.max(1, pg - 1) }),
      pgNext: () => this.setState({ page: Math.min(pgCount, pg + 1) }),
      pgPages: pgNums.map((n) => ({
        n: n, cur: n === pg ? 'page' : 'false', pick: () => this.setState({ page: n }),
        style: 'min-width:44px;height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:600;' +
          (n === pg ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC')
      })),
      stats: [
        { label: 'Visits today', value: String(s.items.filter((b) => b.date === TODAY && b.status !== 'Cancelled').length), color: '#C2410C' },
        { label: 'Pending', value: String(count('Pending')), color: '#1C1C1E' },
        { label: 'Confirmed', value: String(count('Confirmed')), color: '#1C1C1E' },
        { label: 'Completed', value: String(count('Completed')), color: '#1C1C1E' }
      ],
      filter: s.filter,
      onFilter: (e) => this.setState({ filter: e.target.value, page: 1 }),
      filters: ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((f) => ({
        label: f, pressed: String(s.filter === f), style: this.chipStyle(s.filter === f), pick: () => this.setState({ filter: f, page: 1 })
      })),
      query: s.query,
      onQuery: (e) => this.setState({ query: e.target.value, page: 1 }),
      empty: total === 0,
      rows: shown.map((b) => ({
        initials: initials(b.customer), online: b.source === 'Online', customer: b.customer, car: b.car, type: b.type,
        when: fmt(b.date) + ', ' + b.time, status: b.status,
        badgeStyle: 'display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[b.status],
        hasAction: !!next[b.status], actionLabel: next[b.status] ? next[b.status][0] : '',
        act: () => { this.setState({ items: s.items.map((x) => x.id === b.id ? Object.assign({}, x, { status: next[b.status][1] }) : x) }); this.flash('Booking ' + next[b.status][1].toLowerCase()); },
        edit: () => this.setState({ modal: 'edit', editId: b.id, form: Object.assign({}, b) }),
        askDelete: () => this.setState({ deleteId: b.id })
      })),
      openAdd: () => this.setState({ modal: 'add', editId: null, form: Object.assign({}, BLANK) }),
      close: () => this.setState({ modal: null }),
      showForm: !!s.modal,
      formTitle: s.modal === 'edit' ? 'Edit booking' : 'New booking',
      saveLabel: s.modal === 'edit' ? 'Update booking' : 'Add booking',
      form: s.form, set: this.mkSet(BLANK),
      save: (e) => {
        e.preventDefault();
        if (s.modal === 'edit') {
          this.setState({ items: s.items.map((x) => x.id === s.editId ? Object.assign({}, s.form, { id: x.id }) : x), modal: null });
          this.flash('Booking updated');
        } else {
          this.setState({ items: [Object.assign({}, s.form, { id: s.nextId })].concat(s.items), nextId: s.nextId + 1, modal: null, filter: 'All', query: '', page: 1 });
          this.flash('Booking added');
        }
      },
      showDelete: !!del, deleteName: del ? 'The booking for ' + del.customer : '',
      cancelDelete: () => this.setState({ deleteId: null }),
      confirmDelete: () => { this.setState({ items: s.items.filter((x) => x.id !== s.deleteId), deleteId: null }); this.flash('Booking deleted'); },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
