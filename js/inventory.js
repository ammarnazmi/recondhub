var BLANK = { make: '', model: '', year: '', mileage: '', price: '', grade: '4.5', colour: '', status: 'Available', photos: [] };
var MAXP = 8;
var BADGE = {
  Available: 'background:#DCFCE7;color:#166534',
  Reserved: 'background:#FFEDD5;color:#9A3412',
  Sold: 'background:#FEE2E2;color:#991B1B'
};
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = {
      cars: [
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
      ],
      page: 1, nextId: 7, filter: 'All', query: '', modal: null, editId: null, form: BLANK, deleteId: null, toast: '', photoError: ''
    };
  }
  flash(msg) {
    this.setState({ toast: msg });
    clearTimeout(this.t);
    this.t = setTimeout(() => this.setState({ toast: '' }), 2400);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    var s = this.state;
    var q = s.query.trim().toLowerCase();
    var shown = s.cars.filter((c) => (s.filter === 'All' || c.status === s.filter) &&
      (!q || (c.make + ' ' + c.model).toLowerCase().indexOf(q) >= 0));
    var count = (st) => s.cars.filter((c) => c.status === st).length;
    var stockValue = s.cars.filter((c) => c.status !== 'Sold').reduce((a, c) => a + (Number(c.price) || 0), 0);
    var total = shown.length, PER = 6;
    var pgCount = Math.max(1, Math.ceil(total / PER)), pg = Math.min(s.page || 1, pgCount);
    var pgNums = []; for (var pn = 1; pn <= pgCount; pn++) pgNums.push(pn);
    var allShown = shown; shown = allShown.slice((pg - 1) * PER, pg * PER);
    var set = {};
    Object.keys(BLANK).forEach((k) => {
      set[k] = (e) => { var v = e.target.value; this.setState((p) => ({ form: Object.assign({}, p.form, { [k]: v }) })); };
    });
    var del = s.cars.find((c) => c.id === s.deleteId);
    var photos = s.form.photos || [];
    return {
      showPager: pgCount > 1,
      pgShow: 'Showing ' + (total ? (pg - 1) * PER + 1 : 0) + '\u2013' + Math.min(pg * PER, total) + ' of ' + total + ' cars',
      pgPrev: () => this.setState({ page: Math.max(1, pg - 1) }),
      pgNext: () => this.setState({ page: Math.min(pgCount, pg + 1) }),
      pgPages: pgNums.map((n) => ({
        n: n, cur: n === pg ? 'page' : 'false', pick: () => this.setState({ page: n }),
        style: 'min-width:44px;height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:600;' +
          (n === pg ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC')
      })),
      photos: photos.map((p, i) => ({
        url: p.url, name: p.name, isCover: i === 0,
        remove: () => this.setState((st) => ({ photoError: '', form: Object.assign({}, st.form, { photos: (st.form.photos || []).filter((x, k) => k !== i) }) }))
      })),
      photoCount: String(photos.length),
      canAddPhoto: photos.length < MAXP,
      photoError: s.photoError,
      onFiles: (e) => {
        var files = Array.prototype.slice.call(e.target.files || []);
        e.target.value = '';
        var room = MAXP - photos.length, err = '';
        var ok = files.filter((f) => {
          if (['image/jpeg', 'image/png'].indexOf(f.type) < 0) { err = f.name + ' is not a JPG or PNG.'; return false; }
          if (f.size > 5 * 1024 * 1024) { err = f.name + ' is larger than 5 MB.'; return false; }
          return true;
        });
        if (ok.length > room) { err = 'Only ' + MAXP + ' photos per car.'; ok = ok.slice(0, room); }
        this.setState({ photoError: err });
        ok.forEach((f) => {
          var r = new FileReader();
          r.onload = () => this.setState((st) => ({ form: Object.assign({}, st.form, { photos: (st.form.photos || []).concat([{ url: r.result, name: f.name }]).slice(0, MAXP) }) }));
          r.readAsDataURL(f);
        });
      },
      stats: [
        { label: 'Cars in stock', value: String(s.cars.length), color: '#1C1C1E' },
        { label: 'Available', value: String(count('Available')), color: '#1C1C1E' },
        { label: 'Reserved', value: String(count('Reserved')), color: '#C2410C' },
        { label: 'Stock value', value: 'RM ' + stockValue.toLocaleString('en-MY'), color: '#1C1C1E' }
      ],
      filter: s.filter,
      onFilter: (e) => this.setState({ filter: e.target.value, page: 1 }),
      filters: ['All', 'Available', 'Reserved', 'Sold'].map((f) => ({
        label: f, pressed: String(s.filter === f),
        style: 'height:44px;padding:0 18px;border-radius:999px;font-size:14px;font-weight:600;' +
          (s.filter === f ? 'background:#1C1C1E;color:#fff;border:1px solid #1C1C1E' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC'),
        pick: () => this.setState({ filter: f, page: 1 })
      })),
      query: s.query,
      onQuery: (e) => this.setState({ query: e.target.value, page: 1 }),
      empty: total === 0,
      cars: shown.map((c) => ({
        title: c.year + ' ' + c.make + ' ' + c.model,
        meta: (Number(c.mileage) || 0).toLocaleString('en-MY') + ' km · ' + (c.colour || '—'),
        priceLabel: c.price ? 'RM ' + Number(c.price).toLocaleString('en-MY') : '[YOUR PRICE]',
        grade: c.grade, status: c.status,
        cardStyle: 'border-radius:18px;overflow:hidden;display:flex;flex-direction:column;' + 'background:#ffffff;border:1px solid #D9D9DC',
        photoFilter: '',
        titleStyle: "margin:0;font-family:'Space Grotesk',sans-serif;font-size:19px;color:" + '#0F172A',
        priceStyle: "font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;color:" + '#C2410C',
        hasPhoto: !!(c.photos && c.photos.length), noPhoto: !(c.photos && c.photos.length),
        cover: c.photos && c.photos.length ? c.photos[0].url : '',
        photoLabel: c.photos ? c.photos.length + (c.photos.length === 1 ? ' photo' : ' photos') : '',
        badgeStyle: 'position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[c.status],
        edit: () => this.setState({ modal: 'edit', editId: c.id, photoError: '', form: Object.assign({}, c) }),
        askDelete: () => this.setState({ deleteId: c.id })
      })),
      openAdd: () => this.setState({ modal: 'add', editId: null, photoError: '', form: Object.assign({}, BLANK) }),
      close: () => this.setState({ modal: null }),
      showForm: !!s.modal,
      formTitle: s.modal === 'edit' ? 'Edit car details' : 'Add a new car',
      saveLabel: s.modal === 'edit' ? 'Update car' : 'Add car',
      form: s.form, set: set,
      save: (e) => {
        e.preventDefault();
        if (s.modal === 'edit') {
          this.setState({ cars: s.cars.map((c) => c.id === s.editId ? Object.assign({}, s.form, { id: c.id }) : c), modal: null });
          this.flash('Car updated');
        } else {
          this.setState({ cars: [Object.assign({}, s.form, { id: s.nextId })].concat(s.cars), nextId: s.nextId + 1, modal: null, filter: 'All', query: '', page: 1 });
          this.flash('Car added to inventory');
        }
      },
      showDelete: !!del,
      deleteName: del ? del.year + ' ' + del.make + ' ' + del.model : '',
      cancelDelete: () => this.setState({ deleteId: null }),
      confirmDelete: () => { this.setState({ cars: s.cars.filter((c) => c.id !== s.deleteId), deleteId: null }); this.flash('Car deleted'); },
      showToast: !!s.toast, toast: s.toast
    };
  }
}
