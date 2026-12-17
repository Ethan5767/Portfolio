(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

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

  // ---------- Token streaming (#7) ----------
  // Re-types an element's text token by token, like an LLM response. Keeps markup
  // (<br>, <em>, spans) intact by streaming into the existing text nodes.
  // Intl.Segmenter splits Khmer, which has no spaces, into words.
  var segmenter = window.Intl && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;

  function tokenize(text) {
    var raw = segmenter
      ? Array.from(segmenter.segment(text), function (s) { return s.segment; })
      : text.split(/(\s+)/);
    var out = [];
    raw.forEach(function (t) {
      if (!t) return;
      if (out.length && /^\s+$/.test(t)) out[out.length - 1] += t; // spaces ride with the previous token
      else out.push(t);
    });
    return out;
  }

  function stopStream(el) {
    if (el && el._stopStream) el._stopStream();
  }

  function stream(el, speed) {
    if (!el || reduce) return;
    stopStream(el);
    var nodes = [];
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var full = nodes.map(function (n) { return n.nodeValue; });
    var queue = [];
    nodes.forEach(function (n, k) {
      tokenize(full[k]).forEach(function (t) { queue.push([n, t]); });
    });
    if (!queue.length) return;

    el.style.minHeight = el.offsetHeight + 'px'; // no layout jump while empty
    nodes.forEach(function (n) { n.nodeValue = ''; });
    el.classList.add('streaming');
    el.setAttribute('aria-busy', 'true');

    var i = 0;
    var timer = setInterval(function () {
      if (i >= queue.length) return finish();
      queue[i][0].nodeValue += queue[i][1];
      i++;
    }, speed || 45);

    function finish() {
      clearInterval(timer);
      el.classList.remove('streaming');
      el.removeAttribute('aria-busy');
      el.style.minHeight = '';
      el._stopStream = null;
    }
    el._stopStream = function () {
      nodes.forEach(function (n, k) { n.nodeValue = full[k]; });
      finish();
    };
  }

  // ---------- Capybara agent (#9) ----------
  var capy = document.getElementById('capy-agent');
  var bubble = document.getElementById('capy-bubble');
  var look = document.getElementById('capy-look');
  var bubbleTimer;
  var lastSaid = '';

  function say(text) {
    if (!bubble || !text || text === lastSaid) return;
    lastSaid = text;
    bubble.textContent = text;
    bubble.classList.add('show');
    stream(bubble, 30);
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () {
      bubble.classList.remove('show');
      lastSaid = '';
    }, 5200);
  }

  function initCapy() {
    if (!capy) return;
    capy.classList.add('ready');
    setTimeout(function () { say('hi! press ~ or click me to talk to the agent.'); }, 600);

    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) say(e.target.dataset.capy); });
      }, { threshold: 0.35 });
      document.querySelectorAll('section[data-capy]').forEach(function (s) { seen.observe(s); });
    }

    var current = null;
    function readProject(e) {
      var p = e.target.closest && e.target.closest('.project:not(.project-more)');
      if (!p || p === current) return;
      current = p;
      say(p.dataset.capy || 'reading “' + p.querySelector('h3').textContent + '”…');
    }
    document.addEventListener('mouseover', readProject);
    document.addEventListener('focusin', readProject);

    if (!reduce && look) {
      // eyes follow the pointer (max ~6 units in SVG space)
      var raf = 0;
      window.addEventListener('mousemove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = capy.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2);
          var dy = e.clientY - (r.top + r.height / 2);
          var d = Math.max(1, Math.hypot(dx, dy));
          look.setAttribute('transform', 'translate(' + (dx / d * 6).toFixed(1) + ' ' + (dy / d * 6).toFixed(1) + ')');
        });
      }, { passive: true });
    }
  }

  // ---------- Khmer ↔ English (#10) ----------
  var kmEls = document.querySelectorAll('[data-km]');
  var langBtn = document.getElementById('lang-toggle');
  kmEls.forEach(function (el) { el.dataset.en = el.innerHTML; });

  function setLang(lang, animate) {
    lang = lang === 'km' ? 'km' : 'en';
    kmEls.forEach(function (el) {
      stopStream(el);
      el.innerHTML = lang === 'km' ? el.dataset.km : el.dataset.en;
      if (animate) stream(el, 30);
    });
    root.lang = lang;
    if (langBtn) {
      langBtn.textContent = lang === 'km' ? 'EN' : 'ខ្មែរ';
      langBtn.setAttribute('aria-label', lang === 'km' ? 'Switch to English' : 'Switch to Khmer');
    }
    try { localStorage.setItem('kp-lang', lang); } catch (e) {}
    if (animate) say(lang === 'km' ? 'translating en → km… done.' : 'translating km → en… done.');
  }

  if (root.lang === 'km') setLang('km', false);
  if (langBtn) langBtn.addEventListener('click', function () {
    setLang(root.lang === 'km' ? 'en' : 'km', true);
  });

  // ---------- Agent terminal (#2) ----------
  var term = document.getElementById('term');
  var out = document.getElementById('term-out');
  var input = document.getElementById('term-input');
  var LINKEDIN = 'https://www.linkedin.com/in/kimtong-peng';
  var SECTIONS = { work: 'work-projects', engineering: 'work', about: 'about', 'model-card': 'model-card', contact: 'contact' };

  function print(text, cls) {
    var p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
    return p;
  }
  function trace(text) { print('→ ' + text, 't-trace'); }
  function reply(text) { stream(print(text), 12); }

  // The page is the knowledge base: projects are read straight from the DOM.
  function projects() {
    return Array.prototype.map.call(document.querySelectorAll('.project:not(.project-more)'), function (el) {
      var title = el.querySelector('h3').textContent;
      var link = el.querySelector('.project-link');
      return {
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        title: title,
        kicker: el.querySelector('.project-kicker').textContent,
        desc: el.querySelector('h3 + p').textContent,
        link: link && link.href,
      };
    });
  }

  function find(q) {
    if (!q) return null;
    var all = projects();
    return all.filter(function (p) { return p.slug === q; })[0] ||
           all.filter(function (p) { return p.slug.indexOf(q) !== -1; })[0] || null;
  }

  var COMMANDS = {
    help: function () {
      reply('help · whoami · ls · cat <project> · open <project> · goto <section> · lang <en|km> · hire · clear · exit');
    },
    whoami: function () {
      trace('read_dom("meta[name=description]")');
      reply(document.querySelector('meta[name="description"]').content);
    },
    ls: function () {
      var all = projects();
      trace('query_dom(".project") → ' + all.length + ' results');
      all.forEach(function (p) { print(p.slug.padEnd(22) + p.kicker, 't-row'); });
    },
    cat: function (q) {
      trace('retrieve("' + (q || '') + '", top_k=1)');
      var p = find(q);
      if (!p) return reply('no match. try `ls`.');
      print(p.title + '  ·  ' + p.kicker, 't-title');
      reply(p.desc + (p.link ? '  →  ' + p.link : ''));
    },
    open: function (q) {
      var p = find(q);
      trace('tool_call: open_url(' + (p && p.link ? p.link : 'null') + ')');
      if (!p) return reply('no match. try `ls`.');
      if (!p.link) return reply(p.title + ' has no public link yet.');
      window.open(p.link, '_blank', 'noopener');
      reply('opened ' + p.title + ' in a new tab.');
    },
    goto: function (q) {
      var id = SECTIONS[q];
      if (!id) return reply('sections: ' + Object.keys(SECTIONS).join(', '));
      trace('tool_call: scroll_to("#' + id + '")');
      term.close();
      document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    },
    lang: function (q) {
      if (q !== 'en' && q !== 'km') return reply('usage: lang en | lang km');
      trace('tool_call: translate(page, target="' + q + '")');
      setLang(q, true);
      reply('done.');
    },
    hire: function () {
      trace('check_permissions("hire kimtong") → granted');
      window.open(LINKEDIN, '_blank', 'noopener');
      reply('opening LinkedIn… let\u2019s build the unimagined.');
    },
    clear: function () { out.textContent = ''; },
    exit: function () { term.close(); },
  };

  function run(line) {
    var parts = line.trim().split(/\s+/);
    var cmd = (parts[0] || '').toLowerCase();
    if (!cmd) return;
    print('kp ~ % ' + line, 't-cmd');
    if (cmd === 'sudo') { cmd = (parts[1] || '').toLowerCase(); parts.shift(); }
    var fn = COMMANDS[cmd];
    if (!fn) return reply('command not found: ' + cmd + ' — try `help`');
    fn((parts[1] || '').toLowerCase());
  }

  function openTerm() {
    if (!term || term.open) return;
    term.showModal();
    if (!out.childNodes.length) {
      print('kp-agent v1.0 · context: ethan5767.info', 't-trace');
      reply('hi, I\u2019m Kimtong\u2019s capybara agent. type `help`, or try `cat rag`.');
    }
    input.focus();
  }

  if (term) {
    document.getElementById('term-form').addEventListener('submit', function (e) {
      e.preventDefault();
      run(input.value);
      input.value = '';
    });
    document.querySelectorAll('#term-open, [data-term]').forEach(function (b) {
      b.addEventListener('click', openTerm);
    });
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      var typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.key === '~' || e.key === '`') && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        openTerm();
      }
    });
    term.addEventListener('click', function (e) { if (e.target === term) term.close(); }); // backdrop
  }

  // ---------- Scroll reveal (streams [data-stream] text on reveal) ----------
  function reveal(el) {
    el.classList.add('active');
    if (el.hasAttribute('data-stream')) stream(el);
    el.querySelectorAll('[data-stream]').forEach(function (s) { stream(s); });
  }

  function initReveal() {
    initCapy();
    var revealables = document.querySelectorAll('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('active'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  }

  // ---------- Capybara intro ----------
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
