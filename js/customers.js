var BLANK = { name: '', phone: '', email: '', interest: '', stage: 'Lead', notes: '', last: 'Just now' };
var BADGE = {
  Lead: 'background:#FFEDD5;color:#9A3412',
  Negotiating: 'background:#1C1C1E;color:#ffffff',
  Purchased: 'background:#DCFCE7;color:#166534'
};
function initials(n) { return n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(''); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = {
      items: [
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
      ],
      page: 1, nextId: 7, selId: 1, filter: 'All', query: '', modal: null, editId: null, form: Object.assign({}, BLANK), deleteId: null, toast: ''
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
    var shown = s.items.filter((c) => (s.filter === 'All' || c.stage === s.filter) &&
      (!q || (c.name + ' ' + c.interest).toLowerCase().indexOf(q) >= 0));
    var total = shown.length, PER = 6;
    var pgCount = Math.max(1, Math.ceil(total / PER)), pg = Math.min(s.page || 1, pgCount);
    var pgNums = []; for (var pn = 1; pn <= pgCount; pn++) pgNums.push(pn);
    shown = shown.slice((pg - 1) * PER, pg * PER);
    var count = (st) => s.items.filter((c) => c.stage === st).length;
    var sel = s.items.find((c) => c.id === s.selId);
    var del = s.items.find((c) => c.id === s.deleteId);
    var badge = (st) => 'display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[st];
    return {
      showPager: pgCount > 1,
      pgShow: 'Showing ' + (total ? (pg - 1) * PER + 1 : 0) + '\u2013' + Math.min(pg * PER, total) + ' of ' + total + ' customers',
      pgPrev: () => this.setState({ page: Math.max(1, pg - 1) }),
      pgNext: () => this.setState({ page: Math.min(pgCount, pg + 1) }),
      pgPages: pgNums.map((n) => ({
        n: n, cur: n === pg ? 'page' : 'false', pick: () => this.setState({ page: n }),
        style: 'min-width:44px;height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:600;' +
          (n === pg ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC')
      })),
      stats: [
        { label: 'Total customers', value: String(s.items.length), color: '#1C1C1E' },
        { label: 'Leads', value: String(count('Lead')), color: '#C2410C' },
        { label: 'Negotiating', value: String(count('Negotiating')), color: '#1C1C1E' },
        { label: 'Purchased', value: String(count('Purchased')), color: '#1C1C1E' }
      ],
      filter: s.filter,
      onFilter: (e) => this.setState({ filter: e.target.value, page: 1 }),
      filters: ['All', 'Lead', 'Negotiating', 'Purchased'].map((f) => ({
        label: f, pressed: String(s.filter === f), style: this.chipStyle(s.filter === f), pick: () => this.setState({ filter: f, page: 1 })
      })),
      query: s.query,
      onQuery: (e) => this.setState({ query: e.target.value, page: 1 }),
      empty: total === 0,
      rows: shown.map((c) => ({
        initials: initials(c.name), name: c.name, interest: c.interest, stage: c.stage, badgeStyle: badge(c.stage),
        pressed: String(c.id === s.selId),
        rowStyle: 'width:100%;min-height:68px;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:10px 14px;border-radius:12px;background:' +
          (c.id === s.selId ? '#FFF7ED;border:1px solid #F97316' : '#fff;border:1px solid transparent'),
        pick: () => this.setState({ selId: c.id })
      })),
      hasSel: !!sel, noSel: !sel,
      sel: sel ? Object.assign({}, sel, {
        initials: initials(sel.name), badgeStyle: badge(sel.stage),
        edit: () => this.setState({ modal: 'edit', editId: sel.id, form: Object.assign({}, sel) }),
        askDelete: () => this.setState({ deleteId: sel.id })
      }) : {},
      openAdd: () => this.setState({ modal: 'add', editId: null, form: Object.assign({}, BLANK) }),
      close: () => this.setState({ modal: null }),
      showForm: !!s.modal,
      formTitle: s.modal === 'edit' ? 'Edit customer' : 'Add a customer',
      saveLabel: s.modal === 'edit' ? 'Update customer' : 'Add customer',
      form: s.form, set: this.mkSet(BLANK),
      save: (e) => {
        e.preventDefault();
        if (s.modal === 'edit') {
          this.setState({ items: s.items.map((x) => x.id === s.editId ? Object.assign({}, s.form, { id: x.id }) : x), modal: null });
          this.flash('Customer updated');
        } else {
          this.setState({ items: [Object.assign({}, s.form, { id: s.nextId })].concat(s.items), selId: s.nextId, nextId: s.nextId + 1, modal: null, filter: 'All', query: '', page: 1 });
          this.flash('Customer added');
        }
      },
      showDelete: !!del, deleteName: del ? del.name : '',
      cancelDelete: () => this.setState({ deleteId: null }),
      confirmDelete: () => {
        var left = s.items.filter((x) => x.id !== s.deleteId);
        this.setState({ items: left, deleteId: null, selId: s.selId === s.deleteId ? (left[0] ? left[0].id : null) : s.selId });
        this.flash('Customer deleted');
      },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
