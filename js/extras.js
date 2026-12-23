/* Extra features: color themes, confetti on copy, magnetic buttons, hero grid drift, contact form. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  /* Color themes, remembered on this device */
  var KEY = 'gs-portfolio-theme';
  var themes = ['midnight', 'aurora', 'ember'];
  var choices = document.querySelectorAll('[data-theme-choice]');

  function setTheme(name) {
    if (name === 'midnight') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', name);
    choices.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-choice') === name));
    });
  }

  var saved = 'midnight';
  try { saved = localStorage.getItem(KEY) || 'midnight'; } catch (e) { /* storage may be blocked */ }
  if (themes.indexOf(saved) < 0) saved = 'midnight';
  setTheme(saved);

  choices.forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.getAttribute('data-theme-choice');
      setTheme(name);
      try { localStorage.setItem(KEY, name); } catch (e) { /* ignore */ }
    });
  });

  /* Confetti burst */
  function burst(x, y) {
    if (reduce || !document.body.animate) return;
    var colors = ['#ffb347', '#ff6f61', '#6fe3d6', '#ffffff'];
    for (var i = 0; i < 36; i++) {
      var p = document.createElement('span');
      p.className = 'confetti';
      p.style.background = colors[i % colors.length];
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      document.body.appendChild(p);
      var angle = Math.random() * Math.PI * 2;
      var dist = 60 + Math.random() * 120;
      var dx = Math.cos(angle) * dist;
      var dy = Math.sin(angle) * dist - 60;
      var rot = (Math.random() * 720 - 360) + 'deg';
      var anim = p.animate([
        { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + (dy + 180) + 'px)) rotate(' + rot + ')', opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' });
      anim.onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }

  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var r = copyBtn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  if (reduce) return;

  /* Magnetic buttons */
  if (finePointer) {
    document.querySelectorAll('.btn, .socials a').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.22;
        var y = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* Hero grid drifts opposite to the cursor */
  var grid = document.querySelector('.grid-bg');
  var hero = document.getElementById('hero');
  if (grid && hero && finePointer) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      grid.style.transform = 'translate(' + (-x * 24) + 'px, ' + (-y * 24) + 'px)';
    });
  }

  /* Contact form: opens the visitor's own email app with the message filled in */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var from = document.getElementById('cf-email').value.trim();
      var msg = document.getElementById('cf-msg').value.trim();
      var body = 'From: ' + name + ' (' + from + ')\n\n' + msg;
      var url = 'mailto:saialiginidi@gmail.com'
        + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + name)
        + '&body=' + encodeURIComponent(body);
      document.getElementById('cf-status').textContent =
        'Opening your email app. If nothing opens, email saialiginidi@gmail.com directly.';
      window.location.href = url;
    });
  }
})();
