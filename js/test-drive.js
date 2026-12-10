var TODAY = '2026-12-09';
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
var SLOTS = []; for (var h = 9; h < 18; h++) { SLOTS.push((h < 10 ? '0' : '') + h + ':00'); SLOTS.push((h < 10 ? '0' : '') + h + ':30'); }
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function rm(n) { return 'RM ' + Number(n).toLocaleString('en-MY'); }
function pickCar() {
  var id = null;
  try { id = new URLSearchParams(window.location.search).get('id'); } catch (e) {}
  if (!id) { try { id = localStorage.getItem('recondCarId'); } catch (e) {} }
  return CARS.filter((x) => String(x.id) === String(id) && x.status === 'Available')[0] || CARS.filter((x) => x.status === 'Available')[0];
}
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { form: { name: '', phone: '', email: '', date: '2026-12-10', time: '10:00' }, err: { name: '', phone: '', date: '' }, done: false, doneText: '' };
  }
  renderVals() {
    var s = this.state, f = s.form, c = pickCar();
    var title = c.year + ' ' + c.make + ' ' + c.model;
    var set = {}; ['name', 'phone', 'email', 'date'].forEach((k) => { set[k] = (e) => this.setState((p) => ({ form: Object.assign({}, p.form, { [k]: e.target.value }) })); });
    return {
      car: { title: title, model: c.model, priceLabel: rm(c.price), meta: c.year + ' \u00b7 ' + Number(c.mileage).toLocaleString('en-MY') + ' km \u00b7 ' + c.colour, href: 'car.html?id=' + c.id },
      showForm: !s.done, showDone: s.done, form: f, set: set, err: s.err, doneText: s.doneText,
      slots: SLOTS.map((t) => ({ label: t, on: String(f.time === t), pick: () => this.setState((p) => ({ form: Object.assign({}, p.form, { time: t }) })),
        style: 'height:44px;border-radius:10px;font-size:14px;font-weight:600;' + (f.time === t ? 'background:#1C1C1E;color:#fff;border:1px solid #1C1C1E' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC') })),
      submit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        var er = { name: '', phone: '', date: '' };
        if (!f.name.trim()) er.name = 'Enter your name';
        if (f.phone.replace(/[^0-9]/g, '').length < 8) er.phone = 'Enter a phone number we can call';
        if (!f.date || f.date < TODAY) er.date = 'Pick today or a later date';
        if (er.name || er.phone || er.date) { this.setState({ err: er }); return; }
        var d = new Date(f.date + 'T00:00:00');
        this.setState({ done: true, err: { name: '', phone: '', date: '' }, doneText: 'Test drive for the ' + title + ' on ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + ' at ' + f.time + '.' });
      }
    };
  }
}
