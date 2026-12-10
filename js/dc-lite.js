/* dc-lite.js - tiny template runtime (no dependencies).
 * A page is a <template id="tpl"> that uses {{ lookups }}, <sc-if value="{{ x }}"> and
 * <sc-for list="{{ xs }}" as="x">. Its logic is a class that extends DCLogic and returns
 * the values for the template from renderVals(). setState() re-renders and only the parts
 * of the page that changed are touched, so focus, scroll and animations are kept.
 */
(function () {
  'use strict';
  var HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([\w.$]+)\s*\}\}$/;
  var BOOL = { disabled: 1, hidden: 1, selected: 1, required: 1, readonly: 1, multiple: 1, open: 1 };

  function lookup(scopes, path) {
    var parts = path.split('.'), v, i;
    for (i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i] != null && Object.prototype.hasOwnProperty.call(scopes[i], parts[0])) { v = scopes[i][parts[0]]; break; }
    }
    for (i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(str, scopes) {
    var m = str.match(WHOLE);
    if (m) return { raw: true, v: lookup(scopes, m[1]) };
    return { raw: false, v: str.replace(HOLE, function (_, p) { var x = lookup(scopes, p); return x == null ? '' : String(x); }) };
  }

  function build(node, scopes, out) {
    var i, t;
    if (node.nodeType === 3) {
      t = node.nodeValue;
      out.push(document.createTextNode(t.indexOf('{{') >= 0 ? interp(t, scopes).v == null ? '' : String(interp(t, scopes).v) : t));
      return;
    }
    if (node.nodeType !== 1) return;
    var name = node.localName;
    if (name === 'sc-for') {
      var list = interp(node.getAttribute('list') || '', scopes).v || [];
      var as = node.getAttribute('as') || 'item';
      for (i = 0; i < list.length; i++) {
        var sc = {}; sc[as] = list[i];
        var inner = scopes.concat([sc]);
        for (t = node.firstChild; t; t = t.nextSibling) build(t, inner, out);
      }
      return;
    }
    if (name === 'sc-if') {
      if (interp(node.getAttribute('value') || '', scopes).v) {
        for (t = node.firstChild; t; t = t.nextSibling) build(t, scopes, out);
      }
      return;
    }
    var el = document.createElementNS(node.namespaceURI, name);
    var handlers = null, props = null;
    for (i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], an = a.name, av = a.value;
      if (an.indexOf('hint-') === 0) continue;
      if (an.indexOf('on') === 0 && av.indexOf('{{') >= 0) {
        var fn = interp(av, scopes).v;
        if (typeof fn === 'function') { (handlers = handlers || {})[an.slice(2).toLowerCase()] = fn; }
        continue;
      }
      if (av.indexOf('{{') < 0) { el.setAttribute(an, av); continue; }
      var r = interp(av, scopes);
      if (an === 'value' && /^(input|select|textarea)$/.test(name)) { (props = props || {}).value = r.v == null ? '' : String(r.v); continue; }
      if (an === 'checked') { (props = props || {}).checked = !!r.v; continue; }
      if (BOOL[an]) { if (r.v) el.setAttribute(an, ''); continue; }
      if (r.raw && (r.v == null || r.v === false)) continue;
      el.setAttribute(an, String(r.v));
    }
    for (t = node.firstChild; t; t = t.nextSibling) {
      var kids = []; build(t, scopes, kids);
      for (i = 0; i < kids.length; i++) el.appendChild(kids[i]);
    }
    if (handlers) el.__h = handlers;
    if (props) { el.__p = props; applyProps(el, props, true); }
    return out.push(el);
  }

  function applyProps(el, p, force) {
    if ('value' in p && el.type !== 'file') {
      var keep = !force && document.activeElement === el && el.localName !== 'select';
      if (!keep && el.value !== p.value) el.value = p.value;
    }
    if ('checked' in p && el.checked !== p.checked) el.checked = p.checked;
  }

  function morph(o, n) {
    if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { o.parentNode.replaceChild(n, o); return; }
    if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
    var i, a;
    for (i = o.attributes.length - 1; i >= 0; i--) { a = o.attributes[i]; if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); }
    for (i = 0; i < n.attributes.length; i++) { a = n.attributes[i]; if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); }
    o.__h = n.__h;
    morphChildren(o, Array.prototype.slice.call(n.childNodes));
    if (n.__p) { o.__p = n.__p; applyProps(o, n.__p, false); }
  }
  function morphChildren(parent, fresh) {
    var old = Array.prototype.slice.call(parent.childNodes), i;
    for (i = 0; i < fresh.length; i++) { if (i < old.length) morph(old[i], fresh[i]); else parent.appendChild(fresh[i]); }
    for (i = old.length - 1; i >= fresh.length; i--) parent.removeChild(old[i]);
  }

  function DCLogic(props) { this.props = props || {}; this._s = {}; }
  Object.defineProperty(DCLogic.prototype, 'state', { get: function () { return this._s; }, set: function (v) { this._s = v; } });
  DCLogic.prototype.setState = function (p, cb) {
    var next = typeof p === 'function' ? p(this._s, this.props) : p;
    if (next != null) this._s = Object.assign({}, this._s, next);
    if (this.__schedule) this.__schedule();
    if (cb) cb();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__schedule) this.__schedule(); };

  function mount(container, tpl, Comp) {
    var comp = new Comp({}), queued = false, first = true;
    function render() {
      queued = false;
      var vals = comp.renderVals(), out = [], t;
      for (t = tpl.content.firstChild; t; t = t.nextSibling) build(t, [vals], out);
      if (first) { first = false; container.textContent = ''; out.forEach(function (n) { container.appendChild(n); }); }
      else morphChildren(container, out);
    }
    comp.__schedule = function () { if (!queued) { queued = true; Promise.resolve().then(render); } };
    ['click', 'change', 'submit'].forEach(function (type) {
      container.addEventListener(type, function (e) {
        if (type === 'submit') e.preventDefault();
        for (var el = e.target; el && el !== container.parentNode; el = el.parentNode) {
          var h = el.__h && el.__h[type];
          if (h) { h.call(comp, e); if (e.cancelBubble) break; }
        }
      });
    });
    render();
    return comp;
  }
  window.DCLogic = DCLogic;
  window.DC = { mount: mount };
})();
