var TODAY = '2026-12-08';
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
var PRICES = ['Any price', 'Under RM100,000', 'RM100,000 to RM200,000', 'Over RM200,000'];
var PER = 6;
function rm(n) { return 'RM ' + Number(n).toLocaleString('en-MY'); }
function priceOk(p, f) { return f === PRICES[0] || (f === PRICES[1] && p < 100000) || (f === PRICES[2] && p >= 100000 && p <= 200000) || (f === PRICES[3] && p > 200000); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { make: 'All makes', price: PRICES[0], query: '', page: 1 };
  }
  renderVals() {
    var s = this.state;
    var open = CARS.filter((c) => c.status !== 'Sold' && c.status !== 'In recond');
    var makes = ['All makes'].concat(Array.from(new Set(open.map((c) => c.make))).sort());
    var q = s.query.trim().toLowerCase();
    var list = open.filter((c) => (s.make === 'All makes' || c.make === s.make) && priceOk(Number(c.price), s.price) && (!q || (c.make + ' ' + c.model).toLowerCase().indexOf(q) >= 0));
    var total = list.length, pc = Math.max(1, Math.ceil(total / PER)), pg = Math.min(s.page, pc);
    var shown = list.slice((pg - 1) * PER, pg * PER);
    var nums = []; for (var n = 1; n <= pc; n++) nums.push(n);
    var BADGE = { Available: 'background:#DCFCE7;color:#166534', Reserved: 'background:#FFEDD5;color:#9A3412' };
    var card = (c) => ({
      title: c.year + ' ' + c.make + ' ' + c.model, status: c.status, grade: c.grade, priceLabel: rm(c.price),
      meta: c.year + ' \u00b7 ' + Number(c.mileage).toLocaleString('en-MY') + ' km \u00b7 ' + c.colour,
      badgeStyle: 'position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[c.status],
      id: c.id, href: 'car.html?id=' + c.id,
      remember: () => { try { localStorage.setItem('recondCarId', String(c.id)); } catch (e) {} }
    });
    return {
      count: total + (total === 1 ? ' car' : ' cars') + ' in the showroom',
      make: s.make, price: s.price, query: s.query,
      makes: makes.map((m) => ({ label: m })), prices: PRICES.map((m) => ({ label: m })),
      onMake: (e) => this.setState({ make: e.target.value, page: 1 }), onPrice: (e) => this.setState({ price: e.target.value, page: 1 }), onQuery: (e) => this.setState({ query: e.target.value, page: 1 }),
      clear: () => this.setState({ make: 'All makes', price: PRICES[0], query: '', page: 1 }),
      empty: total === 0, cars: shown.map(card),
      showPager: pc > 1, pgShow: 'Showing ' + (total ? (pg - 1) * PER + 1 : 0) + '\u2013' + Math.min(pg * PER, total) + ' of ' + total + ' cars',
      pgPrev: () => this.setState({ page: Math.max(1, pg - 1) }), pgNext: () => this.setState({ page: Math.min(pc, pg + 1) }),
      pgPages: nums.map((n) => ({ n: n, cur: n === pg ? 'page' : 'false', pick: () => this.setState({ page: n }),
        style: 'min-width:44px;height:44px;padding:0 10px;border-radius:10px;font-size:14px;font-weight:600;' + (n === pg ? 'background:#C2410C;color:#fff;border:1px solid #C2410C' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC') })),
    };
  }
}
