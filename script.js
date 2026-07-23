/* ============================================================
   Dra. Marina Prado — LP interações
   ============================================================ */
(function () {
  'use strict';

  var WHATSAPP = '5511998765432';

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Contagem regressiva (próximo dia 1º do mês) ---------- */
  var dEl = document.getElementById('cd-d');
  var hEl = document.getElementById('cd-h');
  var mEl = document.getElementById('cd-m');
  var sEl = document.getElementById('cd-s');

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function nextDeadline() {
    var now = new Date();
    // Fecha no dia 1 do próximo mês, à meia-noite
    return new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0);
  }
  var deadline = nextDeadline();

  function tick() {
    var diff = deadline - new Date();
    if (diff <= 0) { deadline = nextDeadline(); diff = deadline - new Date(); }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    if (dEl) dEl.textContent = pad(d);
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }
  if (dEl) { tick(); setInterval(tick, 1000); }

  /* ---------- Acordeão exclusivo (fecha os outros) ---------- */
  var items = document.querySelectorAll('.acc__item');
  items.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        items.forEach(function (o) { if (o !== item) o.open = false; });
      }
    });
  });

  /* ---------- Formulário -> WhatsApp ---------- */
  var form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = (document.getElementById('nome').value || '').trim();
      var whats = (document.getElementById('whats').value || '').trim();
      var obj = document.getElementById('objetivo').value;

      if (!nome) { document.getElementById('nome').focus(); return; }
      if (!whats) { document.getElementById('whats').focus(); return; }

      var msg = 'Olá Dra. Marina! Meu nome é ' + nome +
        '. Meu objetivo é: ' + obj +
        '. Meu WhatsApp é ' + whats +
        '. Quero minha avaliação gratuita!';
      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener');
    });
  }
})();
