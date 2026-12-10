var COLS = ['view', 'add', 'edit', 'delete', 'export'];
var COLL = { view: 'View', add: 'Add', edit: 'Edit', delete: 'Delete', export: 'Export' };
var MODS = [
  ['Inventory', ['view', 'add', 'edit', 'delete']], ['Bookings', ['view', 'add', 'edit', 'delete']],
  ['Customers', ['view', 'add', 'edit', 'delete']], ['Dashboard', ['view']],
  ['Sales report', ['view', 'export']], ['Recond work', ['view', 'edit']],
  ['Admins', ['view', 'add', 'edit', 'delete']], ['Settings', ['view', 'edit']]
];
function build(spec) {
  var o = {};
  MODS.forEach((m) => { var a = spec[m[0]]; if (a) (a === 'all' ? m[1] : a).forEach((x) => { o[m[0] + '.' + x] = true; }); });
  return o;
}
function total() { var n = 0; MODS.forEach((m) => { n += m[1].length; }); return n; }
function count(p) { var n = 0; Object.keys(p).forEach((k) => { if (p[k]) n++; }); return n; }
function clone(g) { return { name: g.name, desc: g.desc, perms: Object.assign({}, g.perms) }; }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    var groups = [
      { id: 1, name: 'Owner', desc: 'Full access to everything.', locked: true, members: 1, perms: build({ Inventory: 'all', Bookings: 'all', Customers: 'all', Dashboard: 'all', 'Sales report': 'all', 'Recond work': 'all', Admins: 'all', Settings: 'all' }) },
      { id: 2, name: 'Manager', desc: 'Runs daily operations and reports.', locked: false, members: 2, perms: build({ Inventory: 'all', Bookings: 'all', Customers: 'all', Dashboard: 'all', 'Sales report': 'all', 'Recond work': 'all', Admins: ['view'] }) },
      { id: 3, name: 'Sales', desc: 'Handles cars, bookings and customers.', locked: false, members: 4, perms: build({ Inventory: 'all', Bookings: 'all', Customers: 'all' }) },
      { id: 4, name: 'Mechanic', desc: 'Updates recond work on cars.', locked: false, members: 3, perms: build({ Inventory: ['view'], 'Recond work': ['view', 'edit'] }) }
    ];
    this.state = { groups: groups, selId: 1, draft: clone(groups[0]), nextId: 5, showAdd: false, nf: { name: '', desc: '', from: 'No permissions' }, addErr: '', nameErr: '', delId: null, toast: '' };
  }
  flash(msg) {
    this.setState({ toast: msg });
    clearTimeout(this.t);
    this.t = setTimeout(() => this.setState({ toast: '' }), 2400);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    var s = this.state;
    var sel = s.groups.find((g) => g.id === s.selId);
    var locked = !!sel.locked;
    var dirty = !locked && (s.draft.name !== sel.name || s.draft.desc !== sel.desc || JSON.stringify(s.draft.perms) !== JSON.stringify(sel.perms));
    var del = s.groups.find((g) => g.id === s.delId);
    var T = total();
    return {
      groups: s.groups.map((g) => ({
        name: g.name, locked: g.locked, pressed: String(g.id === s.selId),
        meta: g.members + (g.members === 1 ? ' member' : ' members') + ' · ' + count(g.perms) + ' of ' + T + ' permissions',
        style: 'width:100%;min-height:68px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;background:' + (g.id === s.selId ? '#FFF7ED;border:1px solid #F97316' : '#fff;border:1px solid transparent'),
        pick: () => this.setState({ selId: g.id, draft: clone(g), nameErr: '' })
      })),
      locked: locked, draft: s.draft, nameErr: s.nameErr,
      permCount: count(s.draft.perms) + ' of ' + T,
      setName: (e) => { var v = e.target.value; this.setState((p) => ({ draft: Object.assign({}, p.draft, { name: v }) })); },
      setDesc: (e) => { var v = e.target.value; this.setState((p) => ({ draft: Object.assign({}, p.draft, { desc: v }) })); },
      rows: MODS.map((m) => ({
        mod: m[0],
        cells: COLS.map((c) => {
          var key = m[0] + '.' + c, has = m[1].indexOf(c) >= 0;
          return { has: has, na: !has, checked: !!s.draft.perms[key], label: COLL[c] + ' ' + m[0],
            flip: () => this.setState((p) => { var np = Object.assign({}, p.draft.perms); np[key] = !np[key]; return { draft: Object.assign({}, p.draft, { perms: np }) }; }) };
        })
      })),
      saveOff: !dirty, saveBg: dirty ? '#C2410C' : '#A1A1AA',
      save: () => {
        var nm = s.draft.name.trim();
        if (!nm) { this.setState({ nameErr: 'Enter a group name.' }); return; }
        if (s.groups.some((g) => g.id !== s.selId && g.name.toLowerCase() === nm.toLowerCase())) { this.setState({ nameErr: 'A group with this name already exists.' }); return; }
        this.setState({ nameErr: '', groups: s.groups.map((g) => g.id === s.selId ? Object.assign({}, g, { name: nm, desc: s.draft.desc, perms: Object.assign({}, s.draft.perms) }) : g), draft: Object.assign({}, s.draft, { name: nm }) });
        this.flash('Group saved');
      },
      discard: () => this.setState({ draft: clone(sel), nameErr: '' }),
      canDelete: !locked,
      openAdd: () => this.setState({ showAdd: true, nf: { name: '', desc: '', from: 'No permissions' }, addErr: '' }),
      closeAdd: () => this.setState({ showAdd: false }),
      showAdd: s.showAdd, addErr: s.addErr, nf: s.nf,
      fromOpts: [{ label: 'No permissions' }].concat(s.groups.map((g) => ({ label: g.name }))),
      setNfName: (e) => { var v = e.target.value; this.setState((p) => ({ nf: Object.assign({}, p.nf, { name: v }) })); },
      setNfDesc: (e) => { var v = e.target.value; this.setState((p) => ({ nf: Object.assign({}, p.nf, { desc: v }) })); },
      setNfFrom: (e) => { var v = e.target.value; this.setState((p) => ({ nf: Object.assign({}, p.nf, { from: v }) })); },
      create: (e) => {
        e.preventDefault();
        var nm = s.nf.name.trim();
        if (!nm) { this.setState({ addErr: 'Enter a group name.' }); return; }
        if (s.groups.some((g) => g.name.toLowerCase() === nm.toLowerCase())) { this.setState({ addErr: 'A group with this name already exists.' }); return; }
        var src = s.groups.find((g) => g.name === s.nf.from);
        var g = { id: s.nextId, name: nm, desc: s.nf.desc, locked: false, members: 0, perms: src ? Object.assign({}, src.perms) : {} };
        this.setState({ groups: s.groups.concat([g]), selId: g.id, draft: clone(g), nextId: s.nextId + 1, showAdd: false, nameErr: '' });
        this.flash('Group added');
      },
      askDelete: () => this.setState({ delId: s.selId }),
      showDel: !!del,
      delTitle: del ? (del.members > 0 ? 'This group cannot be deleted' : 'Delete the ' + del.name + ' group?') : '',
      delMsg: del ? (del.members > 0 ? del.name + ' has ' + del.members + (del.members === 1 ? ' member' : ' members') + '. Move them to another group on the Names page first.' : 'This cannot be undone.') : '',
      delOk: !!del && del.members === 0, delClose: del && del.members > 0 ? 'Close' : 'Keep group',
      closeDel: () => this.setState({ delId: null }),
      confirmDel: () => { var rest = s.groups.filter((g) => g.id !== s.delId); this.setState({ groups: rest, selId: rest[0].id, draft: clone(rest[0]), delId: null }); this.flash('Group deleted'); },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
