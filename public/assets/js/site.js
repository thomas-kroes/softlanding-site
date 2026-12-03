// Small enhancements. Every page works without this file: it only adds the
// home slideshow, theme switch, program filters and talk details, and the donation form's
// live summary.
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var data = function (id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  };

  // ---------------------------------------------------------- theme toggle
  var root = document.documentElement;
  var toggles = $$('[data-theme-toggle]');
  if (toggles.length) {
    var systemLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var themeColor = $('meta[name="theme-color"]');
    var fadeTimer;
    var currentTheme = function () {
      return root.getAttribute('data-theme') || (systemLight && systemLight.matches ? 'light' : 'dark');
    };
    var syncToggles = function () {
      var dark = currentTheme() === 'dark';
      toggles.forEach(function (t) {
        t.setAttribute('aria-checked', String(dark));
        t.title = dark ? 'Switch to the light theme' : 'Switch to the dark theme';
      });
      if (themeColor) themeColor.setAttribute('content', dark ? '#1C1A14' : '#FAF8F0');
    };
    syncToggles();
    if (systemLight && systemLight.addEventListener) systemLight.addEventListener('change', syncToggles);
    toggles.forEach(function (t) {
      t.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        if (!reduceMotion) {
          root.classList.add('theme-fade');
          clearTimeout(fadeTimer);
          fadeTimer = setTimeout(function () { root.classList.remove('theme-fade'); }, 450);
        }
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        syncToggles();
      });
    });
  }

  // ---------------------------------------------------------- the mobile menu
  // Closes on Escape, on a tap outside it, and once the page scrolls on.
  $$('details.mnav').forEach(function (menu) {
    var openedAt = 0;
    menu.addEventListener('toggle', function () { openedAt = window.scrollY; });
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        $('summary', menu).focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    window.addEventListener('scroll', function () {
      if (menu.open && Math.abs(window.scrollY - openedAt) > 80) menu.open = false;
    }, { passive: true });
  });

  // ---------------------------------------------------------- the home hero
  // Four chapters that play once through on wide screens while the brushed
  // ensō draws itself closed. Hovering holds the current chapter; clicking a
  // chapter, pressing pause or moving into the hero with the keyboard stops
  // the show. It never starts for people who ask for reduced motion, and it
  // waits while the hero is off screen or the tab is hidden.
  var hero = $('[data-hero]');
  if (hero) {
    var wide = window.matchMedia('(min-width: 901px)');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var chapters = $$('[data-ch]', hero);
    var later = $$('[data-hero-later]', hero);
    var imgs = $$('.hero-img', hero);
    var goes = $$('[data-go]', hero);
    var play = $('[data-hero-play]', hero);
    var live = $('[data-hero-live]', hero);
    var dial = $('.hero-dial', hero);
    var LAST = chapters.length - 1;
    var step = 0, playing = false, hovering = false, inView = true, timer;

    var show = function (n, animate) {
      step = n;
      hero.setAttribute('data-step', String(n));
      chapters.forEach(function (c, k) {
        c.hidden = k !== n;
        c.classList.toggle('ch-in', !!animate && k === n);
      });
      imgs.forEach(function (img, k) { img.classList.toggle('is-on', k === n); });
      goes.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === n)); });
    };
    var schedule = function () {
      clearTimeout(timer);
      if (playing) timer = setTimeout(tick, 8000);
    };
    var setPlaying = function (on) {
      playing = on;
      hero.setAttribute('data-playing', String(on));
      play.setAttribute('aria-label', on ? 'Pause the slideshow' : 'Play the slideshow');
      live.setAttribute('aria-live', on ? 'off' : 'polite');
      schedule();
    };
    var tick = function () {
      if (!playing) return;
      if (hovering || !inView || document.hidden) { schedule(); return; }
      var next = Math.min(step + 1, LAST);
      show(next, true);
      if (next >= LAST) setPlaying(false); else schedule();
    };
    var start = function () {
      if (!wide.matches) { setPlaying(false); show(0, false); return; }
      later.forEach(function (el) { el.hidden = false; });
      // Draw the first stretch of the circle once the page has painted.
      requestAnimationFrame(function () { requestAnimationFrame(function () { show(step, false); }); });
      setPlaying(!still);
    };

    play.addEventListener('click', function () {
      if (playing) { setPlaying(false); return; }
      if (step >= LAST) show(0, true);
      setPlaying(true);
    });
    goes.forEach(function (b, k) {
      b.addEventListener('click', function () { setPlaying(false); show(k, true); });
    });
    hero.addEventListener('mouseenter', function () { hovering = true; });
    hero.addEventListener('mouseleave', function () { hovering = false; });
    hero.addEventListener('focusin', function (e) {
      if (playing && !dial.contains(e.target)) setPlaying(false);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; }).observe(hero);
    }
    if (wide.addEventListener) wide.addEventListener('change', start);
    start();
  }

  // ---------------------------------------------------------- forms that aren't connected yet
  $$('form[data-not-connected]:not([data-give])').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = $('[data-form-status]', form);
      if (!status) return;
      // Nothing was sent, so say so plainly, and offer an email with the
      // visitor's address already in it so their typing isn't lost.
      var input = $('input[type="email"]', form);
      var label = $('label', form);
      var what = label ? label.textContent.trim() : 'your list';
      var addr = input ? input.value.trim() : '';
      var link = document.createElement('a');
      link.href = 'mailto:info@campsoftlanding.co?subject=' + encodeURIComponent('Please add me: ' + what) +
        '&body=' + encodeURIComponent('Please add ' + (addr || 'me') + ' to “' + what + '”. Thank you!');
      link.textContent = 'Send it to us by email';
      status.textContent = 'Sign-ups aren’t switched on yet, so nothing was sent. ';
      status.appendChild(link);
      status.appendChild(document.createTextNode(' and we’ll add you by hand.'));
    });
  });

  // ---------------------------------------------------------- program filters
  $$('[data-filters]').forEach(function (group) {
    var target = document.getElementById(group.getAttribute('data-filters'));
    if (!target) return;
    group.hidden = false;
    $$('button', group).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        $$('button', group).forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        $$('[data-group]', target).forEach(function (item) {
          item.hidden = !(f === 'all' || item.getAttribute('data-group') === f);
        });
      });
    });
  });

  // ---------------------------------------------------------- talk details
  var dlg = $('#talk-dialog');
  var talks = data('talk-data');
  if (dlg && talks && typeof dlg.showModal === 'function') {
    var opener = null;
    var fill = function (t) {
      $('[data-dlg-eyebrow]', dlg).textContent = t.eyebrow;
      $('[data-dlg-title]', dlg).textContent = t.title;
      var faces = $('[data-dlg-faces]', dlg);
      faces.textContent = '';
      t.speakers.slice(0, 3).forEach(function (s) {
        if (!s.ini) return;
        var span = document.createElement('span');
        span.className = 'av av-lg tone-' + s.tone;
        span.textContent = s.ini;
        faces.appendChild(span);
      });
      faces.hidden = !faces.children.length;
      var people = $('[data-dlg-people]', dlg);
      people.textContent = '';
      t.speakers.forEach(function (s) {
        var li = document.createElement('li');
        var b = document.createElement('strong');
        b.textContent = s.name;
        li.appendChild(b);
        if (s.role) {
          var r = document.createElement('span');
          r.textContent = s.role;
          li.appendChild(r);
        }
        people.appendChild(li);
      });
      $('[data-dlg-about-label]', dlg).textContent = t.aboutLabel;
      $('[data-dlg-about]', dlg).textContent = t.about;
      $('[data-dlg-about]', dlg).classList.toggle('tbd', /^\[.*\]$/.test(t.about));
      $('[data-dlg-bio-label]', dlg).textContent = t.bioLabel;
      $('[data-dlg-bio]', dlg).textContent = t.bio;
      $('[data-dlg-bio]', dlg).classList.toggle('tbd', /^\[.*\]$/.test(t.bio));
    };
    var open = function (id, from) {
      if (!talks[id]) return;
      fill(talks[id]);
      opener = from;
      dlg.showModal();
    };
    dlg.addEventListener('close', function () { if (opener) opener.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $('[data-dlg-close]', dlg).addEventListener('click', function () { dlg.close(); });

    // Turn each talk into a button only now that the dialog can open.
    $$('[data-talk]').forEach(function (item) {
      var id = item.getAttribute('data-talk');
      var cls = item.getAttribute('data-talk-class') || 'talk-btn';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = cls;
      btn.setAttribute('aria-haspopup', 'dialog');
      while (item.firstChild) btn.appendChild(item.firstChild);
      var hint = document.createElement('span');
      hint.className = 'sr-only';
      hint.textContent = ' More about this';
      btn.appendChild(hint);
      item.appendChild(btn);
      btn.addEventListener('click', function () { open(id, btn); });
    });
  }

  // ---------------------------------------------------------- donation form
  var give = $('[data-give]');
  var giveData = data('give-data');
  if (give && giveData) {
    var impact = $('[data-impact]', give);
    var submit = $('[data-give-submit]', give);
    var summary = $('[data-give-summary]', give);
    var other = $('#give-other', give);
    var value = function (name) {
      var el = $('input[name="' + name + '"]:checked', give);
      return el ? el.value : '';
    };
    var money = function (n) { return '$' + (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n))); };
    var update = function () {
      var freq = value('frequency') || 'once';
      var picked = Number(value('amount_' + freq));
      var typed = other && other.value ? Number(String(other.value).replace(/[^0-9.]/g, '')) : 0;
      var amount = typed > 0 ? typed : picked;
      var fundId = value('fund') || 'any';
      var fund = (giveData.funds.filter(function (f) { return f[0] === fundId; })[0] || giveData.funds[0])[2];
      var line = typed > 0 ? '' : (giveData.impact[freq] || {})[String(picked)] || '';
      if (impact) impact.textContent = line;
      if (submit) submit.textContent = amount ? (freq === 'once' ? 'Donate ' + money(amount) : 'Give ' + money(amount) + ' a month') : 'Donate';
      if (summary) {
        summary.textContent = amount
          ? (freq === 'once' ? money(amount) + ' once' : money(amount) + ' every month') + ', to ' +
            fund + '.'
          : '';
      }
    };
    // Links such as /donate/?fund=tea arrive with a fund already picked.
    var wanted = new URLSearchParams(location.search).get('fund');
    var wantedInput = wanted && $('input[name="fund"][value="' + wanted.replace(/[^a-z]/g, '') + '"]', give);
    if (wantedInput) wantedInput.checked = true;

    give.addEventListener('change', function (e) {
      if (e.target.name && e.target.name.indexOf('amount_') === 0 && other) other.value = '';
      update();
    });
    if (other) other.addEventListener('input', update);
    update();

    // "Give" buttons elsewhere on the page pick a fund and bring the form into view.
    $$('[data-pick-fund]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var input = $('input[name="fund"][value="' + btn.getAttribute('data-pick-fund') + '"]', give);
        if (!input) return;
        e.preventDefault();
        input.checked = true;
        update();
        give.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        input.focus({ preventScroll: true });
      });
    });

    if (give.hasAttribute('data-not-connected')) {
      give.addEventListener('submit', function (e) {
        e.preventDefault();
        var status = $('[data-form-status]', give);
        if (status) status.textContent = 'Online giving isn’t switched on yet. To give now, write to info@campsoftlanding.co and we’ll send you the details.';
      });
    }
  }
})();
