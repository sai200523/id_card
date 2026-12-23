/* Portfolio interactions: copy email, scroll progress, particle network, typed roles,
   cursor glow, card spotlight, 3D tilt, active nav, scroll reveal, count-up numbers. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  /* Copy email button */
  var btn = document.getElementById('copy-email');
  var note = document.getElementById('copy-note');
  var email = 'saialiginidi@gmail.com';
  if (btn) {
    btn.addEventListener('click', function () {
      var fail = function () { note.textContent = 'Could not copy. The address is ' + email + '.'; };
      try { navigator.clipboard.writeText(email).then(function () { note.textContent = 'Email copied.'; }, fail); } catch (e) { fail(); }
    });
  }

  if (reduce) return;

  /* Scroll progress bar */
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* Particle network in the hero */
  (function () {
    var hero = document.getElementById('hero');
    var c = document.getElementById('net');
    var ctx = c.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = 0, h = 0, pts = [], mouse = { x: -9999, y: -9999 }, running = true;
    function resize() {
      var r = hero.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(120, (w * h) / 13000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.6 + 0.7 });
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      var link = 125, i, j, p, q, dx, dy, d, a;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130 && d > 0) { p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(255,214,150,0.85)'; ctx.fill();
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; dx = p.x - q.x; dy = p.y - q.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < link) { a = (1 - d / link) * 0.32; ctx.strokeStyle = 'rgba(255,179,71,' + a + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 190) { a = (1 - d / 190) * 0.7; ctx.strokeStyle = 'rgba(255,111,97,' + a + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { mouse.x = -9999; mouse.y = -9999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var on = en[0].isIntersecting;
        if (on && !running) { running = true; requestAnimationFrame(frame); } else if (!on) { running = false; }
      }).observe(hero);
    }
    requestAnimationFrame(frame);
  })();

  /* Rotating role text */
  (function () {
    var el = document.getElementById('typed');
    var roles = ['Software Engineer (Fresher)', 'Python Developer', 'Full-Stack Builder', 'Problem Solver'];
    var r = 0, i = roles[0].length, del = true, wait = 0;
    function tick() {
      if (wait > 0) { wait--; return setTimeout(tick, 60); }
      if (del) {
        i--; el.textContent = roles[r].slice(0, i);
        if (i <= 0) { del = false; r = (r + 1) % roles.length; }
        return setTimeout(tick, 38);
      }
      i++; el.textContent = roles[r].slice(0, i);
      if (i >= roles[r].length) { del = true; wait = 32; }
      setTimeout(tick, 70);
    }
    setTimeout(tick, 3200);
  })();

  /* Cursor glow */
  if (finePointer) {
    var glow = document.getElementById('glow');
    var gx = 0, gy = 0, tx = 0, ty = 0, started = false;
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; if (!started) { gx = tx; gy = ty; started = true; glow.classList.add('on'); } });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); started = false; });
    (function loop() { gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12; glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)'; requestAnimationFrame(loop); })();
  }

  /* Spotlight that follows the cursor on cards */
  document.querySelectorAll('.spot').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* 3D tilt on the portrait, the code window and project cards */
  if (finePointer) {
    document.querySelectorAll('.tilt, #code, #frame').forEach(function (el) {
      var strength = el.id === 'frame' ? 6 : (el.id === 'code' ? 7 : 5);
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 0.08s linear';
        el.style.transform = 'perspective(1000px) rotateX(' + (-py * strength) + 'deg) rotateY(' + (px * strength) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transition = 'transform 0.45s ease';
        el.style.transform = '';
      });
    });
  }

  if (!('IntersectionObserver' in window)) return;

  /* Active nav link */
  var links = {};
  document.querySelectorAll('.nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && links[e.target.id]) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
        links[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  /* Scroll reveal: only content still below the fold */
  var targets = document.querySelectorAll('.sec-head, .about-text, .code-wrap, .strength, .cell, .project, .tl, .cert, .achievement, .mini > div, .contact .wrap > *');
  var vh = window.innerHeight || document.documentElement.clientHeight;
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      reveal.unobserve(el);
      el.classList.add('in');
      setTimeout(function () { el.classList.remove('reveal-ready', 'in'); el.style.transitionDelay = ''; }, 1500);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  targets.forEach(function (el) {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    var idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = (idx % 4) * 90 + 'ms';
    el.classList.add('reveal-ready');
    reveal.observe(el);
  });

  /* Count-up numbers */
  document.querySelectorAll('.stat b[data-to]').forEach(function (el) {
    var to = parseFloat(el.getAttribute('data-to'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var done = false;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || done) return;
      done = true; io.disconnect();
      var start = null, dur = 1400;
      function tick(t) {
        if (start === null) start = t;
        var k = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = (to * eased).toFixed(dec) + suffix;
        if (k < 1) requestAnimationFrame(tick); else el.textContent = to.toFixed(dec) + suffix;
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
  });
})();
