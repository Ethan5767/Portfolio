(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Seoul clock ----------
  function tick() {
    try {
      var fmt = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Seoul',
      });
      var parts = fmt.format(new Date()).split(':');
      var el = document.getElementById('clock');
      if (el) el.textContent = parts[0] + ':' + parts[1] + ' KST';
    } catch (e) {}
  }
  tick();
  setInterval(tick, 1000 * 30);

  // ---------- Scroll reveal ----------
  function initReveal() {
    var revealables = document.querySelectorAll('.reveal');
    if (reduce) {
      revealables.forEach(function (el) { el.classList.add('active'); });
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('active');
          io.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealables.forEach(function (el) { io.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add('active'); });
    }

    // safety net: force-activate anything still hidden shortly after
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.active)').forEach(function (el) {
        el.classList.add('active');
      });
    }, 1200);
  }

  // ---------- Capybara intro ----------
  var root = document.documentElement;
  var intro = document.getElementById('intro');
  var introRunning = !!intro && root.classList.contains('show-intro') && !reduce;

  function endIntro() {
    if (!introRunning) return;
    introRunning = false;
    intro.classList.add('intro-exit');
    setTimeout(function () {
      root.classList.remove('show-intro');
      initReveal();
    }, 850);
  }

  if (introRunning) {
    try { sessionStorage.setItem('kp-intro', '1'); } catch (e) {}
    var introTimer = setTimeout(endIntro, 1700);
    ['click', 'keydown', 'touchstart'].forEach(function (evt) {
      window.addEventListener(evt, function skip() {
        clearTimeout(introTimer);
        window.removeEventListener(evt, skip);
        endIntro();
      }, { passive: true });
    });
  } else {
    root.classList.remove('show-intro');
    initReveal();
  }
})();
