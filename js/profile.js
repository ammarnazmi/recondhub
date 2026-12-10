var START = { name: 'Admin Owner', email: 'owner@example.com', phone: '012-345 6000', title: 'Showroom owner' };
function initials(n) { return n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?'; }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { saved: Object.assign({}, START), form: Object.assign({}, START), pw: { cur: '', next: '', conf: '' }, profErr: '', pwErr: '', toast: '' };
  }
  flash(msg) {
    this.setState({ toast: msg });
    clearTimeout(this.t);
    this.t = setTimeout(() => this.setState({ toast: '' }), 2400);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    var s = this.state;
    var set = {}, setPw = {};
    Object.keys(START).forEach((k) => { set[k] = (e) => { var v = e.target.value; this.setState((p) => ({ form: Object.assign({}, p.form, { [k]: v }) })); }; });
    ['cur', 'next', 'conf'].forEach((k) => { setPw[k] = (e) => { var v = e.target.value; this.setState((p) => ({ pw: Object.assign({}, p.pw, { [k]: v }) })); }; });
    return {
      form: s.form, set: set, pw: s.pw, setPw: setPw, profErr: s.profErr, pwErr: s.pwErr,
      displayName: s.saved.name, initials: initials(s.saved.name), email: s.saved.email,
      changePhoto: () => this.flash('Photo upload is not part of this mockup'),
      resetProfile: () => this.setState({ form: Object.assign({}, s.saved), profErr: '' }),
      saveProfile: (e) => {
        e.preventDefault();
        if (!s.form.name.trim()) { this.setState({ profErr: 'Enter your name.' }); return; }
        if (s.form.email.indexOf('@') < 1) { this.setState({ profErr: 'Enter a valid email address.' }); return; }
        this.setState({ saved: Object.assign({}, s.form, { name: s.form.name.trim() }), profErr: '' });
        this.flash('Profile updated');
      },
      savePw: (e) => {
        e.preventDefault();
        var w = s.pw;
        if (!w.cur) { this.setState({ pwErr: 'Enter your current password.' }); return; }
        if (w.next.length < 8) { this.setState({ pwErr: 'The new password needs at least 8 characters.' }); return; }
        if (w.next !== w.conf) { this.setState({ pwErr: 'The new passwords do not match.' }); return; }
        this.setState({ pw: { cur: '', next: '', conf: '' }, pwErr: '' });
        this.flash('Password updated');
      },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
