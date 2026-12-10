var BLANK = { name: '', email: '', role: 'Sales', status: 'Invited', last: 'Not yet signed in' };
var ST = {
  Active: 'background:#DCFCE7;color:#166534',
  Invited: 'background:#FFEDD5;color:#9A3412',
  Suspended: 'background:#E5E7EB;color:#374151'
};
var PERMS = [
  ['Manage inventory', [1, 1, 1, 0]], ['Update recond work', [1, 1, 0, 1]], ['Manage bookings', [1, 1, 1, 0]],
  ['View customers', [1, 1, 1, 0]], ['View reports', [1, 1, 0, 0]], ['Edit settings', [1, 0, 0, 0]], ['Manage admins', [1, 0, 0, 0]]
];
function initials(n) { return n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(''); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = {
      items: [
        { id: 1, name: 'Admin Owner', email: 'owner@example.com', role: 'Owner', status: 'Active', last: 'Active now' },
        { id: 2, name: 'Nadia Rahim', email: 'nadia@example.com', role: 'Manager', status: 'Active', last: '2 hours ago' },
        { id: 3, name: 'Kevin Tan', email: 'kevin@example.com', role: 'Sales', status: 'Active', last: 'Yesterday' },
        { id: 4, name: 'Sharifah Aziz', email: 'sharifah@example.com', role: 'Sales', status: 'Active', last: '3 days ago' },
        { id: 5, name: 'Muthu Samy', email: 'muthu@example.com', role: 'Mechanic', status: 'Active', last: 'Today' },
        { id: 6, name: 'Lee Chong', email: 'lee@example.com', role: 'Sales', status: 'Invited', last: 'Not yet signed in' },
        { id: 7, name: 'Hana Yusof', email: 'hana@example.com', role: 'Manager', status: 'Active', last: '4 days ago' },
        { id: 8, name: 'Ravi Chandran', email: 'ravi@example.com', role: 'Mechanic', status: 'Active', last: 'Yesterday' },
        { id: 9, name: 'Grace Lau', email: 'grace@example.com', role: 'Sales', status: 'Active', last: '1 week ago' },
        { id: 10, name: 'Imran Shah', email: 'imran@example.com', role: 'Mechanic', status: 'Invited', last: 'Not yet signed in' }
      ],
      page: 1, nextId: 7, modal: null, editId: null, form: Object.assign({}, BLANK), deleteId: null, toast: ''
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
    var del = s.items.find((a) => a.id === s.deleteId);
    var roles = ['Owner', 'Manager', 'Sales', 'Mechanic'];
    var total = s.items.length, PER = 6;
    var pgCount = Math.max(1, Math.ceil(total / PER)), pg = Math.min(s.page || 1, pgCount);
    var pgNums = []; for (var pn = 1; pn <= pgCount; pn++) pgNums.push(pn);
    return {
      showPager: pgCount > 1,
      pgShow: 'Showing ' + (total ? (pg - 1) * PER + 1 : 0) + '\u2013' + Math.min(pg * PER, total) + ' of ' + total + ' admins',
      pgPrev: () => this.setState({ page: Math.max(1, pg - 1) }),
      pgNext: () => this.setState({ page: Math.min(pgCount, pg + 1) }),
      pgPages: pgNums.map((n) => ({
        n: n, cur: n === pg ? 'page' : 'false', pick: () => this.setState({ page: n }),
        style: 'min-width:44px;height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:600;' +
          (n === pg ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC')
      })),
      cards: s.items.slice((pg - 1) * PER, pg * PER).map((a) => ({
        initials: initials(a.name), name: a.name, email: a.email, role: a.role, status: a.status, last: a.last,
        statusStyle: 'display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + ST[a.status],
        canRemove: a.role !== 'Owner',
        edit: () => this.setState({ modal: 'edit', editId: a.id, form: Object.assign({}, a) }),
        askDelete: () => this.setState({ deleteId: a.id })
      })),
      perms: PERMS.map((p) => ({ name: p[0], cells: p[1].map((v) => ({ on: !!v, off: !v })) })),
      openAdd: () => this.setState({ modal: 'add', editId: null, form: Object.assign({}, BLANK) }),
      close: () => this.setState({ modal: null }),
      showForm: !!s.modal,
      formTitle: s.modal === 'edit' ? 'Edit admin' : 'Add an admin',
      saveLabel: s.modal === 'edit' ? 'Update admin' : 'Add admin',
      form: s.form, set: this.mkSet(BLANK),
      save: (e) => {
        e.preventDefault();
        if (s.modal === 'edit') {
          this.setState({ items: s.items.map((x) => x.id === s.editId ? Object.assign({}, s.form, { id: x.id }) : x), modal: null });
          this.flash('Profile updated');
        } else {
          this.setState({ items: s.items.concat([Object.assign({}, s.form, { id: s.nextId })]), nextId: s.nextId + 1, modal: null, page: 999 });
          this.flash('Admin added, invite sent');
        }
      },
      showDelete: !!del, deleteName: del ? del.name : '',
      cancelDelete: () => this.setState({ deleteId: null }),
      confirmDelete: () => { this.setState({ items: s.items.filter((x) => x.id !== s.deleteId), deleteId: null }); this.flash('Admin removed'); },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
