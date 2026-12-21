(function () {
  'use strict';
  function norm(s) {
    return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  var eingabe = document.getElementById('suche');
  var box = document.getElementById('suche-treffer');
  if (!eingabe || !box || !window.SUCHINDEX) { return; }
  var wurzel = document.body.getAttribute('data-wurzel') || '';
  var heu = window.SUCHINDEX.map(function (e) {
    return {
      e: e,
      titel: norm(e.t),
      alles: norm([e.t, e.k, (e.g || []).join(' '), e.z, e.b, e.h].join(' '))
    };
  });
  function suchen() {
    var q = norm(eingabe.value).split(/\s+/).filter(Boolean);
    box.innerHTML = '';
    if (!q.length) { box.style.display = 'none'; return; }
    var treffer = [];
    heu.forEach(function (h) {
      var ok = q.every(function (w) { return h.alles.indexOf(w) !== -1; });
      if (!ok) { return; }
      var imTitel = q.every(function (w) { return h.titel.indexOf(w) !== -1; });
      treffer.push({ rang: imTitel ? 0 : 1, e: h.e });
    });
    treffer.sort(function (a, b) { return a.rang - b.rang; });
    if (!treffer.length) {
      box.innerHTML = '<p>Keine Treffer.</p>';
    } else {
      treffer.slice(0, 50).forEach(function (t) {
        var a = document.createElement('a');
        a.href = wurzel + t.e.u;
        a.textContent = t.e.t;
        var k = document.createElement('small');
        k.textContent = t.e.k;
        a.appendChild(k);
        box.appendChild(a);
      });
      if (treffer.length > 50) {
        var p = document.createElement('p');
        p.textContent = (treffer.length - 50) + ' weitere Treffer – Suche eingrenzen.';
        box.appendChild(p);
      }
    }
    box.style.display = 'block';
  }
  eingabe.addEventListener('input', suchen);
  eingabe.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { eingabe.value = ''; suchen(); }
  });
  document.addEventListener('click', function (ev) {
    if (!box.contains(ev.target) && ev.target !== eingabe) { box.style.display = 'none'; }
  });
  eingabe.addEventListener('focus', function () { if (eingabe.value) { suchen(); } });
  eingabe.form && eingabe.form.addEventListener('submit', function (ev) { ev.preventDefault(); });
})();
