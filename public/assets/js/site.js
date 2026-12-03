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
  // Keeps the button and the one live line under it (the summary) in step with
  // the choices. A typed amount stands in for the amount buttons; anything that
  // isn't $1 or more in numbers is flagged and can't be sent. While checkout
  // isn't connected, Donate opens an email with the gift filled in.
  var give = $('[data-give]');
  var giveData = data('give-data');
  if (give && giveData) {
    var impact = $('[data-impact]', give);
    var submit = $('[data-give-submit]', give);
    var summary = $('[data-give-summary]', give);
    var other = $('#give-other', give);
    var otherMsg = $('[data-other-msg]', give);
    var feeBox = $('input[name="cover_fees"]', give);
    var nameBox = $('input[name="thank_by_name"]', give);
    var feeMatch = /^\s*(\d+(?:\.\d+)?)\s*%\s*$/.exec(giveData.feePercent || '');
    var feeRate = feeMatch ? Number(feeMatch[1]) / 100 : null;
    var value = function (name) {
      var el = $('input[name="' + name + '"]:checked', give);
      return el ? el.value : '';
    };
    var money = function (n) {
      var cents = Math.round(n * 100) % 100 ? 2 : 0;
      return '$' + n.toLocaleString('en-US', { minimumFractionDigits: cents, maximumFractionDigits: cents });
    };

    // What is in the "another amount" box: nothing, a usable amount, or not one.
    var typed = function () {
      var text = other ? other.value.trim() : '';
      if (!text) return { empty: true };
      var clean = text.replace(/[$,\s]/g, '');
      var n = /^(\d+(\.\d{1,2})?|\.\d{1,2})$/.test(clean) ? Number(clean) : NaN;
      return { empty: false, ok: n >= 1, n: n };
    };

    // Typing an amount lifts the pressed amount buttons; clearing the box puts
    // the last ones back.
    var lastPick = {};
    var syncPills = function (t) {
      ['once', 'monthly'].forEach(function (f) {
        var on = $('input[name="amount_' + f + '"]:checked', give);
        if (!t.empty && on) {
          lastPick[f] = on;
          on.checked = false;
        } else if (t.empty && !on && lastPick[f]) {
          lastPick[f].checked = true;
        }
      });
    };

    var gift = function () {
      var freq = value('frequency') || 'once';
      var t = typed();
      var amount = t.empty ? Number(value('amount_' + freq)) : (t.ok ? t.n : 0);
      var fundId = value('fund') || 'any';
      var fund = (giveData.funds.filter(function (f) { return f[0] === fundId; })[0] || giveData.funds[0])[2];
      var fees = !!(feeBox && feeBox.checked);
      // With a real percentage the fee is added in; while it is still a
      // [placeholder], the line says so instead of inventing a number.
      var total = fees && feeRate !== null ? Math.round(amount * (1 + feeRate) * 100) / 100 : amount;
      var when = freq === 'once' ? ' once' : ' every month';
      var feeNote = !fees ? '' : feeRate !== null
        ? ' (' + money(amount) + ' plus ' + money(total - amount) + ' for fees)'
        : ', plus ' + giveData.feePercent + ' for fees';
      var shown = fees && feeRate === null ? money(amount) + ' + fees' : money(total);
      return {
        freq: freq, t: t, amount: amount, fees: fees,
        line: amount ? money(total) + when + feeNote + ', to ' + fund : '',
        button: !amount ? 'Donate' : freq === 'once' ? 'Donate ' + shown : 'Give ' + shown + ' a month'
      };
    };

    var update = function () {
      var g = gift();
      var bad = !g.t.empty && !g.t.ok;
      if (other) {
        other.setAttribute('aria-invalid', String(bad));
        if (bad) other.setAttribute('aria-describedby', 'give-other-msg');
        else other.removeAttribute('aria-describedby');
      }
      if (otherMsg) otherMsg.hidden = !bad;
      if (impact) impact.textContent = g.t.empty ? (giveData.impact[g.freq] || {})[String(g.amount)] || '' : '';
      if (submit) {
        submit.textContent = g.button;
        submit.disabled = !g.amount;
      }
      if (summary) {
        summary.textContent = g.amount ? g.line + '.'
          : bad ? 'Enter an amount in numbers, $1 or more, to continue.'
            : 'Pick an amount to continue.';
      }
    };

    // Links such as /donate/?fund=tea arrive with a fund already picked.
    var wanted = new URLSearchParams(location.search).get('fund');
    var wantedInput = wanted && $('input[name="fund"][value="' + wanted.replace(/[^a-z]/g, '') + '"]', give);
    if (wantedInput) wantedInput.checked = true;

    give.addEventListener('change', function (e) {
      if (e.target.name && e.target.name.indexOf('amount_') === 0 && other) {
        other.value = '';
        syncPills(typed());
      }
      update();
    });
    if (other) {
      other.addEventListener('input', function () {
        syncPills(typed());
        update();
      });
    }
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

    give.addEventListener('submit', function (e) {
      var g = gift();
      if (!g.amount) {
        e.preventDefault();
        if (other && !g.t.empty) other.focus();
        return;
      }
      if (!give.hasAttribute('data-not-connected')) return;
      e.preventDefault();
      var subject = 'Gift: ' + g.line;
      var text = [
        'Hello Soft Landing,',
        '',
        'I would like to give ' + g.line + '.',
        'Cover the payment fees: ' + (g.fees ? 'yes' : 'no'),
        'Thank me by name on the website: ' + (nameBox && nameBox.checked ? 'yes' : 'no'),
        '',
        'Please send me the details.'
      ].join('\n');
      location.href = 'mailto:' + giveData.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  }

  // ---------------------------------------------------------- the give bar (phones)
  // Once the donation form has scrolled away, a bar at the bottom repeats the
  // gift and its button brings the form back. It stays hidden without this
  // script, and site.css only ever shows it on narrow screens.
  var bar = $('[data-give-bar]');
  var barForm = $('[data-give]');
  if (bar && barForm && 'IntersectionObserver' in window) {
    var barText = $('[data-give-bar-summary]', bar);
    var barLink = $('[data-give-bar-link]', bar);
    var formLine = $('[data-give-summary]', barForm);
    var formButton = $('[data-give-submit]', barForm);
    var copyGift = function () {
      if (barText && formLine) barText.textContent = formLine.textContent;
      if (barLink && formButton) barLink.textContent = formButton.textContent;
    };
    copyGift();
    if ('MutationObserver' in window) {
      var watcher = new MutationObserver(copyGift);
      [formLine, formButton].forEach(function (el) {
        if (el) watcher.observe(el, { childList: true, characterData: true, subtree: true });
      });
    }
    new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      var on = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      bar.hidden = !on;
      document.body.classList.toggle('give-bar-on', on);
    }, { rootMargin: '-40px 0px 0px 0px' }).observe(barForm);
    if (barLink) {
      barLink.addEventListener('click', function (e) {
        e.preventDefault();
        barForm.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        var picked = $('input[name="frequency"]:checked', barForm);
        if (picked) picked.focus({ preventScroll: true });
      });
    }
  }
})();
