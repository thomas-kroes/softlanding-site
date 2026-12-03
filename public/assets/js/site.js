// Small enhancements. Every page works without this file: it only adds the
// theme switch, program filters and talk details, and the donation form's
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

  // ---------------------------------------------------------- the mobile menu closes on Escape
  $$('details.mnav').forEach(function (menu) {
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        $('summary', menu).focus();
      }
    });
  });

  // ---------------------------------------------------------- forms that aren't connected yet
  $$('form[data-not-connected]:not([data-give])').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = $('[data-form-status]', form);
      if (status) {
        status.textContent = 'Thank you! This form isn’t switched on yet. Please write to info@campsoftlanding.co and we’ll add you by hand.';
      }
    });
  });

  // ---------------------------------------------------------- program filters
  // Each day's count follows the filter ("3 things on").
  var thingsOn = function (n) { return n === 0 ? 'Nothing on' : n + (n === 1 ? ' thing on' : ' things on'); };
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
        $$('.pday', target).forEach(function (day) {
          var count = $('[data-count]', day);
          if (count) count.textContent = thingsOn($$('[data-group]:not([hidden])', day).length);
        });
        // On phones the filters are a sideways rail; keep the chosen one in view.
        if (btn.scrollIntoView) btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
    });
  });

  // ---------------------------------------------------------- the program, offline
  // "Save it for offline (PDF)" opens the print dialog; the print styles fit
  // the week on one landscape page. Without JavaScript the button stays hidden.
  if (typeof window.print === 'function') {
    $$('[data-print-program]').forEach(function (btn) {
      btn.hidden = false;
      btn.addEventListener('click', function () { window.print(); });
    });
  }

  // How much of the top of the screen is covered by things that stick there
  // (the phone header). The CSS uses the same custom property.
  var reducedMotion = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var stickyTop = function () {
    var v = parseFloat(getComputedStyle(document.body).getPropertyValue('--sticky-top'));
    if (!isNaN(v)) return v;
    var bar = $('.day-jump');
    v = bar ? parseFloat(getComputedStyle(bar).top) : 0;
    return isNaN(v) ? 0 : v;
  };

  // ---------------------------------------------------------- phone day switcher
  // On phones the days stack, and a bar sticks to the top to jump between
  // them; it lights up the day you're reading. Without JavaScript its links
  // are plain #tue to #fri anchors.
  $$('[data-day-jump]').forEach(function (nav) {
    var links = $$('a[data-day]', nav);
    var days = links.map(function (a) { return document.getElementById(a.getAttribute('data-day')); });
    if (!links.length || days.indexOf(null) !== -1) return;
    var shown = function () { return nav.getClientRects().length > 0; };
    var offset = function () { return stickyTop() + nav.offsetHeight + 8; };
    var hold = 0;
    var mark = function (i) {
      links.forEach(function (a, j) {
        if (j === i) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (!shown()) return;
        e.preventDefault();
        var smooth = !reducedMotion();
        var top = days[i].getBoundingClientRect().top + window.pageYOffset - offset();
        window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
        days[i].focus({ preventScroll: true });
        mark(i);
        hold = smooth ? Date.now() + 900 : 0;
        if (history.replaceState) history.replaceState(null, '', '#' + days[i].id);
      });
    });
    var ticking = false;
    var spy = function () {
      ticking = false;
      if (!shown() || Date.now() < hold) return;
      var line = offset() + 24;
      var current = 0;
      days.forEach(function (d, i) { if (d.getBoundingClientRect().top <= line) current = i; });
      mark(current);
    };
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(spy);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    spy();
  });

  // ---------------------------------------------------------- talk details
  // One dialog holds every talk. Rows and featured voices become buttons
  // only once it can open; without JavaScript they stay plain text.
  var dlg = $('#talk-dialog');
  var talks = data('talk-data');
  if (dlg && talks && typeof dlg.showModal === 'function' && typeof dlg.show === 'function') {
    var wide = window.matchMedia('(min-width: 901px)');
    var opener = null;
    var openId = null;
    var triggers = [];
    var isTbd = function (s) { return /^\[.*\]$/.test(s); };
    var face = function (cls, text) {
      var span = document.createElement('span');
      span.className = 'av av-lg ' + cls;
      span.textContent = text;
      return span;
    };
    var fill = function (id, t) {
      dlg.setAttribute('data-day', t.day);
      $('[data-dlg-eyebrow]', dlg).textContent = t.eyebrow;
      $('[data-dlg-title]', dlg).textContent = t.title;
      // Up to three faces; four or more people show two and a count, as in the rows.
      var faces = $('[data-dlg-faces]', dlg);
      var people = t.speakers.filter(function (s) { return s.ini; });
      var many = people.length > 3;
      faces.textContent = '';
      people.slice(0, many ? 2 : 3).forEach(function (s) { faces.appendChild(face('tone-' + s.tone, s.ini)); });
      if (many) faces.appendChild(face('av-more', '+' + (people.length - 2)));
      faces.hidden = !people.length;
      // Nobody in particular on stage: the line icon for what it is instead.
      $$('[data-dlg-icon]', dlg).forEach(function (icon) {
        icon.hidden = people.length > 0 || icon.getAttribute('data-dlg-icon') !== t.icon;
      });
      var list = $('[data-dlg-people]', dlg);
      list.textContent = '';
      t.speakers.forEach(function (s) {
        var li = document.createElement('li');
        var b = document.createElement('strong');
        b.textContent = s.name;
        li.appendChild(b);
        if (s.role) {
          var r = document.createElement('span');
          r.textContent = s.role;
          r.classList.toggle('tbd', isTbd(s.role));
          li.appendChild(r);
        }
        list.appendChild(li);
      });
      $('[data-dlg-about-label]', dlg).textContent = t.aboutLabel;
      $('[data-dlg-about]', dlg).textContent = t.about;
      $('[data-dlg-about]', dlg).classList.toggle('tbd', isTbd(t.about));
      $('[data-dlg-bio-label]', dlg).textContent = t.bioLabel;
      $('[data-dlg-bio]', dlg).textContent = t.bio;
      $('[data-dlg-bio]', dlg).classList.toggle('tbd', isTbd(t.bio));
      var ics = $('[data-dlg-ics]', dlg);
      if (t.ics) {
        ics.setAttribute('href', t.ics);
        ics.setAttribute('download', 'palenque-norte-' + id + '.ics');
      }
      $('[data-dlg-rec]', dlg).hidden = !t.recorded;
    };

    // ------------------------------------------------ talk details: pop-over beside the row
    // Wide screens open the dialog without a backdrop, next to the talk, with a
    // caret pointing at it. It sits on the right of the row, or on the left
    // when there's no room, and stays inside the screen.
    var isPop = function () { return dlg.open && dlg.classList.contains('is-pop'); };
    var origin = function () {
      var p = dlg.offsetParent;
      if (p && p !== root && getComputedStyle(p).position !== 'static') {
        var b = p.getBoundingClientRect();
        return { left: b.left + p.clientLeft - p.scrollLeft, top: b.top + p.clientTop - p.scrollTop };
      }
      return { left: -window.pageXOffset, top: -window.pageYOffset };
    };
    var place = function () {
      if (!opener || !dlg.classList.contains('is-pop')) return;
      var r = opener.getBoundingClientRect();
      var vw = root.clientWidth;
      var vh = window.innerHeight;
      var w = dlg.offsetWidth || 440;
      var h = dlg.offsetHeight || 420;
      var gap = 16;
      var edge = 16;
      var side = 'right';
      var x = r.right + gap;
      if (x + w > vw - edge) {
        if (r.left - gap - w >= edge) { side = 'left'; x = r.left - gap - w; }
        else { side = 'none'; x = Math.min(Math.max(edge, r.left), vw - w - edge); }
      }
      var mid = r.top + Math.min(r.height / 2, 48);
      var y = side === 'none' ? r.bottom + 8 : mid - 52;
      if (side !== 'none') y = Math.max(stickyTop() + edge, Math.min(y, vh - h - edge));
      var o = origin();
      dlg.style.left = Math.round(x - o.left) + 'px';
      dlg.style.top = Math.round(y - o.top) + 'px';
      dlg.setAttribute('data-side', side);
      // The caret is an 18px diamond; keep it on the dialog's straight edge.
      var caret = Math.max(22, Math.min(h - 40, mid - y - 9));
      dlg.style.setProperty('--caret-y', Math.round(caret) + 'px');
      var head = $('.dlg-top', dlg);
      dlg.setAttribute('data-caret', head && caret + 18 > head.offsetHeight ? 'body' : 'head');
    };

    // ------------------------------------------------ talk details: opening and closing
    // Phones (and anything without a visible row to point at) get a modal
    // sheet from the bottom instead.
    var done = function (from, id, focusBack) {
      if (from) from.setAttribute('aria-expanded', 'false');
      dlg.classList.remove('is-pop');
      dlg.style.removeProperty('left');
      dlg.style.removeProperty('top');
      if (id && location.hash === '#' + id && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      if (from && focusBack && from.getClientRects().length) from.focus();
    };
    var shut = function (focusBack) {
      if (!dlg.open) return;
      var from = opener;
      var id = openId;
      opener = null;
      openId = null;
      dlg.close();
      done(from, id, focusBack);
    };
    // Closed another way, such as Escape on the sheet.
    dlg.addEventListener('close', function () {
      if (dlg.open || openId === null) return;
      var from = opener;
      var id = openId;
      opener = null;
      openId = null;
      done(from, id, true);
    });
    var open = function (id, from) {
      var t = talks[id];
      if (!t) return;
      var pop = wide.matches && !!from && from.getClientRects().length > 0;
      if (dlg.open && !(pop && isPop())) shut(false);
      if (opener && opener !== from) opener.setAttribute('aria-expanded', 'false');
      fill(id, t);
      opener = from || null;
      openId = id;
      if (from) from.setAttribute('aria-expanded', 'true');
      if (pop) {
        var r = from.getBoundingClientRect();
        if (r.top < stickyTop() || r.bottom > window.innerHeight) from.scrollIntoView({ block: 'center' });
        dlg.classList.add('is-pop');
        if (!dlg.open) {
          place();
          dlg.show();
        }
        place();
      } else {
        dlg.classList.remove('is-pop');
        dlg.showModal();
      }
      $('[data-dlg-close]', dlg).focus({ preventScroll: true });
      if (history.replaceState && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    };

    $('[data-dlg-close]', dlg).addEventListener('click', function () { shut(true); });
    // A click on the sheet's backdrop closes it.
    dlg.addEventListener('click', function (e) {
      if (e.target !== dlg || dlg.classList.contains('is-pop')) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) shut(true);
    });
    // The pop-over has no backdrop: Escape or a click anywhere else closes it.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isPop()) {
        e.preventDefault();
        shut(true);
      }
    });
    document.addEventListener('pointerdown', function (e) {
      if (!isPop() || dlg.contains(e.target)) return;
      if (triggers.some(function (b) { return b.contains(e.target); })) return;
      shut(false);
    });
    // Tabbing out of the pop-over closes it: forwards to the next talk,
    // backwards to the talk it came from.
    dlg.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !isPop()) return;
      var stops = $$('button, a[href]', dlg).filter(function (el) { return el.getClientRects().length > 0; });
      var edgeStop = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement !== edgeStop) return;
      e.preventDefault();
      if (e.shiftKey) { shut(true); return; }
      var visible = triggers.filter(function (b) { return b.getClientRects().length > 0; });
      var next = visible[visible.indexOf(opener) + 1];
      shut(!next);
      if (next) next.focus();
    });
    window.addEventListener('resize', function () { if (isPop()) place(); });
    // Crossing the breakpoint swaps pop-over and sheet, keeping the talk open.
    var swap = function () {
      if (!dlg.open) return;
      var id = openId;
      var from = opener;
      shut(false);
      open(id, from);
    };
    if (wide.addEventListener) wide.addEventListener('change', swap);
    else if (wide.addListener) wide.addListener(swap);

    // Turn each talk into a button only now that the dialog can open.
    $$('[data-talk]').forEach(function (item) {
      var id = item.getAttribute('data-talk');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = item.getAttribute('data-talk-class') || 'talk-btn';
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-expanded', 'false');
      while (item.firstChild) btn.appendChild(item.firstChild);
      var hint = document.createElement('span');
      hint.className = 'sr-only';
      hint.textContent = ' More about this';
      btn.appendChild(hint);
      item.appendChild(btn);
      triggers.push(btn);
      btn.addEventListener('click', function () {
        if (dlg.open && opener === btn) shut(true);
        else open(id, btn);
      });
    });
    $$('[data-talk-hint]').forEach(function (el) { el.hidden = false; });

    // ------------------------------------------------ talk details: links to one talk
    // /palenque-norte/#tue-3 opens that talk. The address follows the open
    // talk without adding to the history, and drops it on close. Without
    // JavaScript the same link scrolls to the row.
    var fromHash = function () {
      var id = location.hash.slice(1);
      if (!id || !talks[id] || id === openId) return;
      // The row in the program, or else a featured voice for the same talk.
      var row = document.getElementById(id) || $('[data-talk="' + id + '"]');
      var btn = row && $('button', row);
      if (btn && !btn.getClientRects().length) {
        var all = $('[data-filter="all"]');
        if (all) all.click();
      }
      if (btn && btn.getClientRects().length) btn.scrollIntoView({ block: 'center' });
      open(id, btn && btn.getClientRects().length ? btn : null);
    };
    window.addEventListener('hashchange', fromHash);
    if (document.readyState === 'complete') fromHash();
    else window.addEventListener('load', fromHash);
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
