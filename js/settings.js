var TABS = [['shop', 'Showroom'], ['notif', 'Notifications'], ['inv', 'Inventory rules'], ['sec', 'Security']];
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = {
      tab: 'shop', toast: '',
      f: { name: 'RecondHub Motors', phone: '', email: 'hello@example.com', address: '', open: '09:00', close: '18:00', currency: 'MYR (RM)', unit: 'Kilometres', defStatus: 'Available', grade: '6 to R (Japan)', session: '30 minutes' },
      on: { nb: true, ne: true, ns: false, nw: true, ar: true, sp: true, ah: false, tf: false, sa: true }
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

  list(items) {
    var s = this.state;
    return items.map((i) => ({
      label: i[1], desc: i[2], on: String(!!s.on[i[0]]),
      flip: () => this.setState((p) => ({ on: Object.assign({}, p.on, { [i[0]]: !p.on[i[0]] }) })),
      trackStyle: 'width:52px;height:30px;border-radius:999px;padding:3px;box-sizing:border-box;display:flex;align-items:center;justify-content:' + (s.on[i[0]] ? 'flex-end' : 'flex-start') + ';background:' + (s.on[i[0]] ? '#C2410C' : '#9CA3AF'),
      knobStyle: 'width:24px;height:24px;border-radius:50%;background:#ffffff;display:block'
    }));
  }
  renderVals() {
    var s = this.state;
    var set = {};
    Object.keys(s.f).forEach((k) => {
      set[k] = (e) => { var v = e.target.value; this.setState((p) => ({ f: Object.assign({}, p.f, { [k]: v }) })); };
    });
    return {
      tabs: TABS.map((t) => ({
        label: t[1], pressed: String(s.tab === t[0]),
        style: 'width:100%;height:46px;padding:0 14px;border:none;border-radius:10px;text-align:left;font-size:14px;font-weight:600;' +
          (s.tab === t[0] ? 'background:#1C1C1E;color:#fff' : 'background:transparent;color:#1C1C1E'),
        pick: () => this.setState({ tab: t[0] })
      })),
      isShop: s.tab === 'shop', isNotif: s.tab === 'notif', isInv: s.tab === 'inv', isSec: s.tab === 'sec',
      f: s.f, set: set,
      notifs: this.list([['nb', 'New booking', 'Alert me when a customer books a test drive or viewing.'], ['ne', 'Customer enquiry', 'Alert me when someone sends a message about a car.'],
        ['ns', 'Car sold', 'Tell me when a car is marked as sold.'], ['nw', 'Weekly report', 'Email a sales summary every Monday morning.']]),
      invs: this.list([['ar', 'Reserve a car when a deposit is booked', 'Status changes to Reserved automatically.'], ['sp', 'Show prices on the public website', 'Turn off to show Call for price instead.'],
        ['ah', 'Hide sold cars after 7 days', 'Keeps your public listing fresh.']]),
      secs: this.list([['tf', 'Two-factor sign-in', 'Ask for a code when signing in on a new device.'], ['sa', 'New sign-in alerts', 'Email me when my account is used on a new device.']]),
      saveAll: () => this.flash('Settings saved'),
      signOutAll: () => this.flash('Signed out of other devices'),
      showToast: !!s.toast, toast: s.toast
    };
  }
}
