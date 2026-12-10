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
var BOOKINGS = [
        { id: 1, customer: 'Aiman Hakim', car: '2021 Toyota Vellfire 2.5 ZG', type: 'Test drive', date: '2026-12-08', time: '11:00', status: 'Confirmed' },
        { id: 2, customer: 'Wong Mei Ling', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-08', time: '14:30', status: 'Pending' },
        { id: 3, customer: 'Rajesh Kumar', car: '2020 Honda Civic 1.5 Turbo', type: 'Deposit', date: '2026-12-09', time: '10:00', status: 'Confirmed' },
        { id: 4, customer: 'Farah Zainal', car: '2021 Toyota Harrier 2.0 Premium', type: 'Viewing', date: '2026-12-09', time: '16:00', status: 'Pending' },
        { id: 5, customer: 'Daniel Lim', car: '2020 Honda Stepwgn Spada', type: 'Test drive', date: '2026-12-10', time: '09:30', status: 'Pending' },
        { id: 6, customer: 'Priya Nair', car: '2019 Lexus NX300 F Sport', type: 'Viewing', date: '2026-12-07', time: '15:00', status: 'Completed' },
        { id: 7, customer: 'Hafiz Rahman', car: '2022 Mazda CX-5 2.5 Turbo', type: 'Test drive', date: '2026-12-06', time: '11:30', status: 'Completed' },
        { id: 8, customer: 'Tan Wei Jie', car: '2020 Honda Civic 1.5 Turbo', type: 'Viewing', date: '2026-12-05', time: '13:00', status: 'Cancelled' },
        { id: 9, customer: 'Nur Aisyah', car: '2021 Toyota Harrier 2.0 Premium', type: 'Test drive', date: '2026-12-11', time: '10:00', status: 'Pending' },
        { id: 10, customer: 'Arjun Menon', car: '2020 Toyota Alphard 2.5 S C Package', type: 'Viewing', date: '2026-12-11', time: '11:30', status: 'Confirmed' },
        { id: 11, customer: 'Lim Hui Ying', car: '2021 Honda Vezel Hybrid Z', type: 'Test drive', date: '2026-12-11', time: '14:00', status: 'Pending' },
        { id: 12, customer: 'Zul Hakim', car: '2019 Nissan Serena S-Hybrid', type: 'Deposit', date: '2026-12-12', time: '09:30', status: 'Pending' },
        { id: 13, customer: 'Cheryl Ong', car: '2021 Mercedes-Benz A200 Progressive', type: 'Viewing', date: '2026-12-12', time: '15:30', status: 'Confirmed' },
        { id: 14, customer: 'Amirul Syafiq', car: '2020 Toyota C-HR 1.8 Hybrid', type: 'Test drive', date: '2026-12-04', time: '16:00', status: 'Completed' },
        { id: 15, customer: 'Daniel Lim', car: '2019 BMW 320i Sport', type: 'Viewing', date: '2026-12-03', time: '12:00', status: 'Cancelled' },
        { id: 16, customer: 'Priya Nair', car: '2020 Mazda3 Fastback 2.0', type: 'Test drive', date: '2026-12-02', time: '10:30', status: 'Completed' }
];
var CUSTOMERS = [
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
];
var RANGES = [{ id: 'next7', label: 'Next 7 days', from: 0, n: 7 }, { id: 'last7', label: 'Last 7 days', from: -6, n: 7 }, { id: 'last30', label: 'Last 30 days', from: -29, n: 30 }];
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var BADGE = { Pending: 'background:#FFEDD5;color:#9A3412', Confirmed: 'background:#1C1C1E;color:#ffffff' };
var SCOL = { Available: '#15803D', Reserved: '#EA580C', 'In recond': '#52525B', Sold: '#DC2626' };
function addDays(iso, k) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + k); return d.toISOString().slice(0, 10); }
function dm(iso) { return Number(iso.slice(8)) + ' ' + MON[Number(iso.slice(5, 7)) - 1]; }
function group(list, key) { var o = {}; list.forEach((x) => { o[x[key]] = (o[x[key]] || 0) + 1; }); return o; }
function rm(n) { return 'RM ' + n.toLocaleString('en-MY'); }
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { range: 'last7' };
  }
  chipStyle(on) {
    return 'height:44px;padding:0 18px;border-radius:999px;font-size:14px;font-weight:600;' +
      (on ? 'background:#1C1C1E;color:#fff;border:1px solid #1C1C1E' : 'background:#fff;color:#1C1C1E;border:1px solid #D9D9DC');
  }
  bars(list, color, total) {
    return list.map((m) => ({ name: m[0], value: m[1] + (m[1] === 1 ? ' car' : ' cars'), tip: m[0] + ': ' + m[1], barStyle: 'height:10px;border-radius:5px;background:' + (color[m[0]] || '#F97316') + ';width:' + Math.round(m[1] / total * 100) + '%' }));
  }
  renderVals() {
    var s = this.state;
    var r = RANGES.filter((x) => x.id === s.range)[0];
    var live = BOOKINGS.filter((b) => b.status !== 'Cancelled');
    var days = []; for (var i = 0; i < r.n; i++) days.push(addDays(TODAY, r.from + i));
    var counts = days.map((d) => live.filter((b) => b.date === d).length);
    var max = Math.max(1, Math.max.apply(null, counts));
    var inRange = counts.reduce((a, b) => a + b, 0);
    var stock = CARS.filter((c) => c.status !== 'Sold');
    var value = stock.reduce((a, c) => a + Number(c.price), 0);
    var byStatus = group(CARS, 'status');
    var byMake = group(stock, 'make');
    var makes = Object.keys(byMake).map((k) => [k, byMake[k]]).sort((a, b) => b[1] - a[1]).slice(0, 6);
    var stg = group(CUSTOMERS, 'stage');
    var up = BOOKINGS.filter((b) => (b.status === 'Pending' || b.status === 'Confirmed') && b.date >= TODAY).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);
    var wide = r.n > 14;
    return {
      stats: [
        { label: 'Cars in stock', value: String(stock.length), note: (byStatus.Sold || 0) + ' sold, ' + (byStatus['In recond'] || 0) + ' in recond', color: '#1C1C1E' },
        { label: 'Visits today', value: String(live.filter((b) => b.date === TODAY).length), note: 'Excludes cancelled bookings', color: '#1C1C1E' },
        { label: 'Pending bookings', value: String(BOOKINGS.filter((b) => b.status === 'Pending').length), note: 'Waiting to be confirmed', color: '#1C1C1E' },
        { label: 'New leads', value: String(stg.Lead || 0), note: 'Customers at the Lead stage', color: '#1C1C1E' }
      ],
      filters: RANGES.map((f) => ({ label: f.label, pressed: String(s.range === f.id), style: this.chipStyle(s.range === f.id), pick: () => this.setState({ range: f.id }) })),
      rangeNote: inRange + ' bookings, ' + dm(days[0]) + ' to ' + dm(days[days.length - 1]) + '. Cancelled bookings are not counted.',
      bars: days.map((d, i) => ({
        label: wide ? (i % 5 === 0 || d === TODAY ? dm(d) : '') : dm(d),
        value: counts[i] ? String(counts[i]) : '', tip: dm(d) + ': ' + counts[i] + (counts[i] === 1 ? ' booking' : ' bookings'),
        barStyle: 'width:100%;max-width:44px;border-radius:4px 4px 0 0;background:' + (d === TODAY ? '#1C1C1E' : '#F97316') + ';height:' + (counts[i] ? Math.round(counts[i] / max * 170) : 2) + 'px'
      })),
      statuses: ['Available', 'Reserved', 'In recond', 'Sold'].map((k) => ({ name: k, value: (byStatus[k] || 0) + ' of ' + CARS.length, tip: k + ': ' + (byStatus[k] || 0), barStyle: 'height:10px;border-radius:5px;background:' + SCOL[k] + ';width:' + Math.round((byStatus[k] || 0) / CARS.length * 100) + '%' })),
      makes: this.bars(makes, {}, Math.max.apply(null, makes.map((m) => m[1]))),
      stages: this.bars(['Lead', 'Negotiating', 'Purchased'].map((k) => [k, stg[k] || 0]), { Lead: '#F97316', Negotiating: '#1C1C1E', Purchased: '#15803D' }, CUSTOMERS.length).map((x) => Object.assign(x, { value: x.value.replace(' cars', '').replace(' car', '') })),
      visits: up.map((b) => ({ customer: b.customer, car: b.car, when: dm(b.date) + ', ' + b.time, status: b.status, badgeStyle: 'display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;' + BADGE[b.status] }))
    };
  }
}
