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
var BADGE = { Available: 'background:#DCFCE7;color:#166534', Reserved: 'background:#FFEDD5;color:#9A3412' };
var PHOTOS = 5;
function rm(n) { return 'RM ' + Number(n).toLocaleString('en-MY'); }
function pickId() {
  var id = null;
  try { id = new URLSearchParams(window.location.search).get('id'); } catch (e) {}
  if (!id) { try { id = localStorage.getItem('recondCarId'); } catch (e) {} }
  var c = CARS.filter((x) => String(x.id) === String(id) && x.status !== 'Sold' && x.status !== 'In recond')[0];
  return c ? c.id : CARS.filter((x) => x.status === 'Available')[0].id;
}
function view(c, extra) {
  return Object.assign({
    id: c.id, make: c.make, model: c.model, status: c.status, grade: c.grade, reserved: c.status === 'Reserved',
    title: c.year + ' ' + c.make + ' ' + c.model, priceLabel: rm(c.price),
    meta: c.year + ' \u00b7 ' + Number(c.mileage).toLocaleString('en-MY') + ' km \u00b7 ' + c.colour,
    badgeStyle: 'position:absolute;top:14px;left:14px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[c.status],
    pillStyle: 'padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[c.status],
    href: 'car.html?id=' + c.id, bookHref: 'test-drive.html?id=' + c.id, canBook: c.status === 'Available',
    remember: () => { try { localStorage.setItem('recondCarId', String(c.id)); } catch (e) {} }
  }, extra || {});
}
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { photo: 0 };
  }
  renderVals() {
    var s = this.state;
    var id = pickId();
    var c = CARS.filter((x) => x.id === id)[0];
    var open = CARS.filter((x) => x.id !== c.id && x.status !== 'Sold' && x.status !== 'In recond');
    var similar = open.filter((x) => x.make === c.make).concat(open.filter((x) => x.make !== c.make)).slice(0, 3);
    var thumbs = [];
    for (var i = 0; i < PHOTOS; i++) thumbs.push(i);
    return {
      car: view(c), similar: similar.map((x) => view(x)),
      photoLabel: 'Photo ' + (s.photo + 1) + ' of ' + PHOTOS,
      prevPhoto: () => this.setState({ photo: (s.photo + PHOTOS - 1) % PHOTOS }),
      nextPhoto: () => this.setState({ photo: (s.photo + 1) % PHOTOS }),
      thumbs: thumbs.map((i) => ({ n: i + 1, on: String(i === s.photo), pick: () => this.setState({ photo: i }),
        style: 'aspect-ratio:4/3;border-radius:10px;background:#EBEBED;display:flex;align-items:center;justify-content:center;padding:0;border:' + (i === s.photo ? '2px solid #C2410C' : '1px solid #D9D9DC') })),
      specs: [{ k: 'Make', v: c.make }, { k: 'Model', v: c.model }, { k: 'Year', v: String(c.year) }, { k: 'Mileage', v: Number(c.mileage).toLocaleString('en-MY') + ' km' }, { k: 'Colour', v: c.colour }, { k: 'Auction grade', v: String(c.grade) }, { k: 'Status', v: c.status }]
    };
  }
}
