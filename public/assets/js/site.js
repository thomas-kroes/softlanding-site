// Small enhancements. Every page works without this file: it only adds the
// home slideshow, theme switch, program filters and talk details, the donation form's
// live summary and lanterns, the proposal form's photo, the Guide's "On this page" bar, and the search.
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var data = function (id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  };

  // Text written into the page, with [placeholders] highlighted the way the
  // build highlights them. Text nodes only, so nothing is read as markup.
  var fillText = function (el, text) {
    el.textContent = '';
    String(text).split(/(\[[^\]<>]{1,200}\])/).forEach(function (part, i) {
      if (!part) return;
      var node = document.createTextNode(part);
      if (i % 2) {
        var span = document.createElement('span');
        span.className = 'tbd';
        span.appendChild(node);
        node = span;
      }
      el.appendChild(node);
    });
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

  // ---------------------------------------------------------- our story
  // A printed history has every chapter's full story and its sources open.
  var shut = document.querySelectorAll('.chap-story, .sources');
  if (shut.length) {
    var opened = [];
    window.addEventListener('beforeprint', function () {
      opened = [];
      shut.forEach(function (d) { if (!d.open) { d.open = true; opened.push(d); } });
    });
    window.addEventListener('afterprint', function () {
      opened.forEach(function (d) { d.open = false; });
    });
  }

  // ---------------------------------------------------------- the home hero
  // Four chapters that play round and round on wide screens. The brushed
  // ensō is the timer: each chapter draws its quarter of the circle while it
  // is on screen; the circle closes as the last one ends, and a fresh one
  // begins with the first. Resting the
  // pointer on the words holds the show (and the brush) where it is; it
  // carries on from there when the pointer leaves. Clicking a chapter,
  // pressing pause or moving into the hero with the keyboard stops the show.
  // It never starts for people who ask for reduced motion, and it holds while
  // the hero is off screen or the tab is hidden.
  var hero = $('[data-hero]');
  if (hero) {
    // How long each chapter stays, in ms. The very first gets a beat longer,
    // for taking in the page.
    var FIRST = 7000, EACH = 6000;
    var wide = window.matchMedia('(min-width: 901px)');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var chapters = $$('[data-ch]', hero);
    var later = $$('[data-hero-later]', hero);
    // The later photos wait in <template>s, so nothing fetches them until now.
    var reveal = function (n) {
      var box = later[n - 1];
      var tpl = box && box.querySelector('template');
      if (!tpl) return;
      box.replaceChild(tpl.content, tpl);
      // Styles settle before the fade starts.
      void box.offsetWidth;
    };
    var soon;
    var goes = $$('[data-go]', hero);
    var play = $('[data-hero-play]', hero);
    var live = $('[data-hero-live]', hero);
    var dial = $('.hero-dial', hero);
    var arc = $('.enso-arc', hero);
    var LAST = chapters.length - 1;
    var SHARE = 100 / chapters.length;
    var step = 0, playing = false, holding = false, inView = true, brush = null, fresh = true;

    var show = function (n, animate) {
      step = n;
      reveal(n);
      hero.setAttribute('data-step', String(n));
      chapters.forEach(function (c, k) {
        c.hidden = k !== n;
        c.classList.toggle('ch-in', !!animate && k === n);
      });
      $$('.hero-img', hero).forEach(function (img) { img.classList.toggle('is-on', img.classList.contains('hs-' + n)); });
      goes.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === n)); });
    };
    // The brush moves only while the show plays and someone can see it.
    var sync = function () {
      if (!brush) return;
      if (playing && !holding && inView && !document.hidden) brush.play(); else brush.pause();
    };
    var lift = function () {
      if (!brush) return;
      brush.onfinish = null;
      brush.cancel();
      brush = null;
    };
    // Draw this chapter's quarter of the circle; once it's drawn, move on.
    var draw = function () {
      lift();
      brush = arc.animate(
        [{ strokeDashoffset: 100 - step * SHARE }, { strokeDashoffset: 100 - (step + 1) * SHARE }],
        { duration: fresh ? FIRST : EACH, easing: 'linear', fill: 'forwards' }
      );
      brush.onfinish = function () {
        fresh = false;
        show(step >= LAST ? 0 : step + 1, true);
        draw();
      };
      // Fetch the next photo a little before its turn.
      clearTimeout(soon);
      soon = setTimeout(function () { if (playing) reveal((step + 1) % chapters.length); }, EACH / 2);
      sync();
    };
    var setPlaying = function (on) {
      playing = on;
      hero.setAttribute('data-playing', String(on));
      play.setAttribute('aria-label', on ? 'Pause the slideshow' : 'Play the slideshow');
      live.setAttribute('aria-live', on ? 'off' : 'polite');
      if (on && !brush) draw(); else sync();
    };
    var start = function () {
      lift();
      fresh = true;
      if (!wide.matches || still || !arc.animate) { setPlaying(false); show(0, false); return; }
      show(0, false);
      // Start drawing once the page has painted.
      requestAnimationFrame(function () { requestAnimationFrame(function () { setPlaying(true); }); });
    };

    play.addEventListener('click', function () {
      if (playing) { setPlaying(false); return; }
      setPlaying(true);
    });
    goes.forEach(function (b, k) {
      b.addEventListener('click', function () { setPlaying(false); lift(); show(k, true); });
    });
    // Hold while the pointer rests on the words, someone reading them. Not
    // anywhere on the photo: the hero fills the screen, so the pointer is
    // nearly always somewhere on it. Not on the dial either, or pressing
    // play would seem to do nothing until the pointer moved away.
    live.addEventListener('mouseenter', function () { holding = true; sync(); });
    live.addEventListener('mouseleave', function () { holding = false; sync(); });
    hero.addEventListener('focusin', function (e) {
      if (playing && !dial.contains(e.target)) setPlaying(false);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; sync(); }).observe(hero);
    }
    document.addEventListener('visibilitychange', sync);
    if (wide.addEventListener) wide.addEventListener('change', start);
    start();
  }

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
    var face = function (cls, text, src) {
      var span = document.createElement('span');
      span.className = 'av av-lg ' + cls;
      if (src) {
        var img = document.createElement('img');
        img.className = 'av-img';
        img.src = src;
        img.alt = '';
        span.appendChild(img);
      } else {
        span.textContent = text;
      }
      return span;
    };
    // Text with blank lines between paragraphs, written into `box` as paragraphs.
    var paras = function (box, text) {
      text.split(/\n\s*\n/).forEach(function (t) {
        var p = document.createElement('p');
        fillText(p, t.trim());
        box.appendChild(p);
      });
    };
    var fill = function (id, t) {
      dlg.setAttribute('data-day', t.day);
      $('[data-dlg-eyebrow]', dlg).textContent = t.eyebrow;
      $('[data-dlg-title]', dlg).textContent = t.title;
      // Up to three faces; four or more people show two and a count, as in the rows.
      var faces = $('[data-dlg-faces]', dlg);
      var people = t.faces || [];
      var many = people.length > 3;
      faces.textContent = '';
      people.slice(0, many ? 2 : 3).forEach(function (s) { faces.appendChild(face('tone-' + s.tone, s.ini, s.src)); });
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
      // What the talk is about, and who is giving it, when the program says.
      var about = $('[data-dlg-about]', dlg);
      about.textContent = '';
      if (t.about) paras(about, t.about);
      $('[data-dlg-about-label]', dlg).textContent = t.aboutLabel;
      $('[data-dlg-about-box]', dlg).hidden = !t.about;
      var bio = $('[data-dlg-bio]', dlg);
      bio.textContent = '';
      (t.bios || []).forEach(function (b) {
        if (b.name) {
          var who = document.createElement('p');
          var strong = document.createElement('strong');
          strong.textContent = b.name;
          who.appendChild(strong);
          bio.appendChild(who);
        }
        paras(bio, b.text);
        if (b.credit) {
          var credit = document.createElement('p');
          credit.className = 'small';
          credit.textContent = 'Photo: ' + b.credit;
          bio.appendChild(credit);
        }
      });
      $('[data-dlg-bio-label]', dlg).textContent = t.bioLabel;
      $('[data-dlg-bio-box]', dlg).hidden = !(t.bios && t.bios.length);
      // The coming burn's talks can go in a calendar; past ones point to the recordings.
      var ics = $('[data-dlg-ics]', dlg);
      if (ics && t.ics) {
        ics.setAttribute('href', t.ics);
        ics.setAttribute('download', 'palenque-norte-' + id + '.ics');
      }
      $('[data-dlg-rec]', dlg).hidden = !t.recorded;
      $('.dlg-foot', dlg).hidden = !ics && !t.recorded;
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
      // The details now open in the dialog, so the no-script disclosure goes.
      $$('.talk-more', item).forEach(function (el) { el.parentNode.removeChild(el); });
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

  // The donate page's lanterns: ask for what has come in so far and light one
  // for every full step. No answer, or nothing yet, leaves the page as built.
  var raisedBox = $('[data-raised]');
  if (raisedBox && window.fetch) {
    fetch('/api/raised').then(function (r) { return r.ok ? r.json() : null; }).then(function (got) {
      if (!got || !(got.raised > 0)) return;
      var text = $('[data-raised-text]', raisedBox);
      var strong = document.createElement('strong');
      strong.textContent = '$' + Math.floor(got.raised).toLocaleString('en-US') + ' raised';
      text.textContent = ' of the ' + text.getAttribute('data-need') + ' we need.';
      text.insertBefore(strong, text.firstChild);
      var lit = Math.floor(got.raised / Number(raisedBox.getAttribute('data-lantern')));
      $$('.ln', raisedBox).forEach(function (ln) {
        var k = Number(ln.getAttribute('data-ln'));
        ln.classList.remove('is-lit', 'is-next', 'is-out');
        ln.classList.add(k < lit ? 'is-lit' : k === lit ? 'is-next' : 'is-out');
      });
      $$('.string-lit', raisedBox).forEach(function (line) {
        var count = Number(line.getAttribute('data-count'));
        var on = Math.max(0, Math.min(lit - Number(line.getAttribute('data-from')), count));
        line.setAttribute('stroke-dasharray', (on === count ? 100 : Math.max(0, on - 0.5) * 100 / count) + ' 200');
      });
    }).catch(function () {});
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
    var nonceInput = $('[data-give-nonce]', give);
    var fee = giveData.fee || null;
    var limits = giveData.limits || { min: 1, max: 10000 };
    // The same sum as grossUp() in src/lib/giving.js, which the server uses:
    // enough that the camp receives the whole gift after Stripe's fee.
    var grossUp = function (cents) {
      return Math.ceil((cents + fee.fixedCents) * 10000 / (10000 - fee.basisPoints));
    };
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
      return { empty: false, ok: n >= limits.min && n <= limits.max, n: n };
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
      var fees = !!(feeBox && feeBox.checked);
      // Covering the fee adds it in, and the line says exactly how much.
      var cents = Math.round(amount * 100);
      var total = fees && fee && amount ? grossUp(cents) / 100 : amount;
      var when = freq === 'once' ? ' once' : ' every month';
      var feeNote = fees && total > amount
        ? ' (' + money(amount) + ' plus ' + money(Math.round((total - amount) * 100) / 100) + ' for the card fee)'
        : '';
      var shown = money(total);
      return {
        freq: freq, t: t, amount: amount, fees: fees,
        line: amount ? money(total) + when + feeNote : '',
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
      // A line that is still being written stays out (src/lib/tbd.js).
      if (impact) {
        var line = g.t.empty ? (giveData.impact[g.freq] || {})[String(g.amount)] || '' : '';
        impact.textContent = /\[[^\]<>]{1,200}\]/.test(line) ? '' : line;
      }
      if (submit) {
        submit.textContent = g.button;
        submit.disabled = !g.amount;
      }
      if (summary) {
        summary.textContent = g.amount ? g.line + '.'
          : bad ? 'Enter an amount in numbers, ' + money(limits.min) + ' to ' + money(limits.max) + ', to continue.'
            : 'Pick an amount to continue.';
      }
    };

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

    // A fresh random nonce each time the page is shown, including coming back
    // from Stripe with the Back button, so /api/donate can tell a second press
    // of Donate (same checkout) from a second gift (a new one).
    var freshGift = function () {
      if (nonceInput && window.crypto && window.crypto.getRandomValues) {
        var bytes = new Uint8Array(16);
        window.crypto.getRandomValues(bytes);
        nonceInput.value = Array.prototype.map.call(bytes, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      }
      give.removeAttribute('data-sent');
      update();
    };
    freshGift();
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) freshGift();
    });

    give.addEventListener('submit', function (e) {
      var g = gift();
      if (!g.amount) {
        e.preventDefault();
        if (other && !g.t.empty) other.focus();
        return;
      }
      if (!give.hasAttribute('data-not-connected')) {
        // One press, one checkout: the button waits while Stripe's page loads.
        // (The nonce also lets /api/donate answer a second press with the
        // same checkout.)
        if (give.getAttribute('data-sent')) {
          e.preventDefault();
          return;
        }
        give.setAttribute('data-sent', '1');
        if (submit) submit.textContent = 'Opening Stripe…';
        return;
      }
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
  // ---------------------------------------------------------- guide: on this page
  // A Guide page lists its sections: beside the page on wide screens, in a
  // bar under the header on phones. This marks the section being read in
  // both, and names it in the bar. The bar closes when a section is chosen,
  // on Escape, and on a tap outside it. Without JavaScript the list is plain
  // links, and on phones it opens in place.
  var guideHeads = $$('.g-body > .g-h2[id]');
  var guideJump = $('[data-guide-jump]');
  if (guideHeads.length && (guideJump || $('[data-guide-toc]'))) {
    var guideNow = guideJump && $('[data-guide-now]', guideJump);
    var guideLinks = $$('[data-guide-toc] a[href^="#"], [data-guide-jump] ol a');
    var guideAt = -2;
    var guideSpy = function () {
      var bar = guideJump && guideJump.getClientRects().length ? $('summary', guideJump).offsetHeight : 0;
      var line = stickyTop() + bar + 72;
      var at = -1;
      guideHeads.forEach(function (h, i) { if (h.getBoundingClientRect().top <= line) at = i; });
      if (at === guideAt) return;
      guideAt = at;
      var here = at < 0 ? '' : '#' + guideHeads[at].id;
      guideLinks.forEach(function (a) {
        if (here && a.getAttribute('href') === here) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      if (guideNow) guideNow.textContent = at < 0 ? '' : guideHeads[at].textContent;
    };
    var guideTick = false;
    var guideOnScroll = function () {
      if (guideTick) return;
      guideTick = true;
      window.requestAnimationFrame(function () { guideTick = false; guideSpy(); });
    };
    window.addEventListener('scroll', guideOnScroll, { passive: true });
    window.addEventListener('resize', guideOnScroll);
    guideSpy();
    if (guideJump) {
      guideJump.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.g-jump-panel a')) guideJump.open = false;
      });
      guideJump.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && guideJump.open) {
          guideJump.open = false;
          $('summary', guideJump).focus();
        }
      });
      document.addEventListener('click', function (e) {
        if (guideJump.open && !guideJump.contains(e.target)) guideJump.open = false;
      });
    }
  }

  // ---------------------------------------------------------- search
  // The search box on the Guide's hub looks through the whole site: every
  // Guide page, the other pages and the old newsletters. The first time the
  // box is used it fetches /search.json, which the build makes from every
  // page it writes (src/lib/search.js); until that arrives, and if it never
  // does, it searches the Guide titles and summaries already on the page.
  // Results replace the rest of the hub: best first, each with the parts of
  // the page where the words were found. Old newsletters come last, in a
  // group of their own, because what they say may be out of date.
  var guideForm = $('[data-guide-search]');
  var guideOut = $('[data-guide-results]');
  if (guideForm && guideOut) {
    var guideInput = $('input', guideForm);
    var guideStatus = $('[data-guide-status]', guideForm);
    var norm = function (s) { return ' ' + s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '; };
    var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var longDate = function (iso) {
      var d = (iso || '').split('-');
      return d.length === 3 ? MONTHS[Number(d[1]) - 1] + ' ' + Number(d[2]) + ', ' + d[0] : '';
    };
    var guideAlso = {};
    // What's on the page already: the Guide's titles and summaries.
    var guidePages = $$('[data-guide-page]').map(function (li) {
      var title = $('strong', li).textContent;
      var sum = $('span', li).textContent;
      return { u: li.getAttribute('data-guide-page'), t: title, k: 'guide', g: li.getAttribute('data-guide-group'), s: sum, tn: norm(title), parts: [{ id: '', h: '', x: sum, hn: ' ', xn: norm(sum) }] };
    });
    var guideFull = false;
    var guideAsked = false;
    var guideVocab = null;
    var guideLoad = function () {
      if (guideAsked || !window.fetch) return;
      guideAsked = true;
      fetch(guideForm.getAttribute('data-guide-search')).then(function (r) { return r.ok ? r.json() : null; }).then(function (idx) {
        if (!idx || !idx.pages) return;
        guideAlso = idx.also || {};
        guidePages = idx.pages.map(function (p) {
          return { u: p.u, t: p.t, k: p.k, g: p.g, s: p.s, d: p.d, tn: norm(p.t), parts: p.x.map(function (s) { return { id: s[0], h: s[1], x: s[2], hn: norm(s[1]), xn: norm(s[2]) }; }) };
        });
        guideFull = true;
        guideVocab = null;
        if (guideInput.value) guideRun();
      }).catch(function () { guideAsked = false; });
    };

    // Every word on the site, and how often it's used: what a mistyped word
    // is compared with.
    var vocab = function () {
      if (guideVocab) return guideVocab;
      guideVocab = {};
      guidePages.forEach(function (p) {
        [p.tn].concat(p.parts.map(function (s) { return s.hn + s.xn; })).join(' ').split(' ').forEach(function (w) {
          if (w.length > 2 && !/\d/.test(w)) guideVocab[w] = (guideVocab[w] || 0) + 1;
        });
      });
      return guideVocab;
    };
    // How many letters must change to turn one word into the other (a swap
    // of two neighbours counts as one). Stops counting past the limit.
    var distance = function (a, b, limit) {
      if (Math.abs(a.length - b.length) > limit) return limit + 1;
      var prev2 = null;
      var prev = [];
      var i;
      var j;
      for (j = 0; j <= b.length; j++) prev[j] = j;
      for (i = 1; i <= a.length; i++) {
        var cur = [i];
        var best = i;
        for (j = 1; j <= b.length; j++) {
          var cost = a[i - 1] === b[j - 1] ? 0 : 1;
          var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
          if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
          cur[j] = v;
          if (v < best) best = v;
        }
        if (best > limit) return limit + 1;
        prev2 = prev;
        prev = cur;
      }
      return prev[b.length];
    };
    // Short words must match whole ("tea" isn't "team"); longer ones match
    // from the start of a word ("generator" finds "generators").
    var hits = function (text, forms) {
      return forms.some(function (f) {
        return f.length > 3 ? text.indexOf(' ' + f) !== -1 : text.indexOf(' ' + f + ' ') !== -1 || text.indexOf(' ' + f + 's ') !== -1;
      });
    };
    var known = function (forms) {
      var words = vocab();
      return forms.some(function (f) {
        if (f.indexOf(' ') !== -1) return guidePages.some(function (p) { return p.parts.some(function (s) { return hits(s.xn, [f]); }); });
        if (f.length <= 3) return !!(words[f] || words[f + 's']);
        for (var w in words) if (w.lastIndexOf(f, 0) === 0) return true;
        return false;
      });
    };
    // The words on the site closest to a word that isn't on it: one letter
    // off for short words, two for long ones. The most used wins a tie.
    var closest = function (w) {
      var limit = w.length >= 7 ? 2 : 1;
      var words = vocab();
      var best = limit + 1;
      var found = [];
      for (var v in words) {
        var d = distance(w, v, Math.min(limit, best));
        if (d < best) { best = d; found = [v]; } else if (d === best && d <= limit) found.push(v);
      }
      if (best > limit) return [];
      return found.sort(function (a, b) { return words[b] - words[a]; }).slice(0, 2);
    };

    // A typed word, and the other ways the site might say it: its singular,
    // its stem ("arrive" and "arriving" both become "arriv"), the words
    // guide.json lists under "also", and, if none of those is anywhere on
    // the site, the nearest real words (a typo).
    var guideSmall = ' a an the i my me we us our you your can could do does did is are am be to of for in on at and or if it its this that with there have has should will would what when where how who which why ';
    var withAlso = function (forms) {
      forms.slice().forEach(function (f) { (guideAlso[f] || []).forEach(function (a) { forms.push(a); }); });
      return forms;
    };
    var guideFixed = [];
    var guideTerms = function (q) {
      var words = norm(q).trim().split(' ').filter(Boolean);
      var real = words.filter(function (w) { return guideSmall.indexOf(' ' + w + ' ') === -1; });
      guideFixed = [];
      return (real.length ? real : words).map(function (w) {
        var forms = [w];
        if (w.length > 4 && /ies$/.test(w)) forms.push(w.slice(0, -3));
        else if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) forms.push(w.slice(0, -1));
        if (w.length > 6 && /ing$/.test(w)) forms.push(w.slice(0, -3));
        else if (w.length > 4 && /e$/.test(w)) forms.push(w.slice(0, -1));
        withAlso(forms);
        if (guideFull && w.length >= 4 && !/\d/.test(w) && !known(forms)) {
          var near = closest(w);
          if (near.length) {
            guideFixed.push(near[0]);
            return withAlso(near.slice());
          }
        }
        return forms;
      });
    };
    // A line of the text around the first word found, with the words marked.
    var guideSnippet = function (text, terms) {
      var all = [];
      terms.forEach(function (forms) {
        forms.forEach(function (f) { all.push(f.replace(/ /g, '[^a-z0-9]+') + (f.length > 3 ? '[a-z0-9]*' : 's?(?![a-z0-9])')); });
      });
      all.sort(function (a, b) { return b.length - a.length; });
      var re = new RegExp('(^|[^a-z0-9])(' + all.join('|') + ')', 'gi');
      var first = re.exec(text);
      if (!first) return null;
      var start = Math.max(0, first.index - 70);
      var end = Math.min(text.length, first.index + 150);
      if (start > 0) start = text.indexOf(' ', start) + 1;
      if (end < text.length) end = text.lastIndexOf(' ', end);
      var slice = text.slice(start, end);
      var span = document.createElement('span');
      var last = 0;
      var m;
      if (start > 0) span.appendChild(document.createTextNode('… '));
      re.lastIndex = 0;
      while ((m = re.exec(slice))) {
        var from = m.index + m[1].length;
        span.appendChild(document.createTextNode(slice.slice(last, from)));
        var mark = document.createElement('mark');
        mark.textContent = slice.slice(from, re.lastIndex);
        span.appendChild(mark);
        last = re.lastIndex;
      }
      span.appendChild(document.createTextNode(slice.slice(last) + (end < text.length ? ' …' : '')));
      return span;
    };
    var el = function (tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    // One result: the page, and the parts of it that match: up to three for
    // the best few results, one for the rest, so the list stays scannable.
    var result = function (f, terms, level, rank) {
      var li = el('li');
      var a = el('a', 'g-res-page');
      a.href = f.p.u;
      var group = f.p.k === 'news' ? 'Newsletter · ' + longDate(f.p.d) : f.p.g || (f.p.k === 'page' ? 'On the website' : '');
      if (group) a.appendChild(el('span', 'g-res-group', group));
      a.appendChild(el('span', 'g-res-title', f.p.t));
      if (!f.parts.length && f.p.s) a.appendChild(el('span', 'g-res-sum', f.p.s));
      var h = el(level);
      h.appendChild(a);
      li.appendChild(h);
      if (f.parts.length) {
        var ul = el('ul', 'g-res-hits');
        f.parts.slice(0, rank < 3 ? 3 : 1).forEach(function (x) {
          var item = el('li');
          var link = el('a');
          link.href = f.p.u + '#' + x.s.id;
          if (x.s.h) link.appendChild(el('strong', '', x.s.h));
          var snip = guideSnippet(x.s.x, terms);
          if (snip) link.appendChild(snip);
          item.appendChild(link);
          ul.appendChild(item);
        });
        li.appendChild(ul);
      }
      return li;
    };
    // A list that shows its first few results, and a button for the rest.
    var list = function (box, found, terms, level, first) {
      var ol = $('ol', box);
      var more = $('[data-guide-more]', box);
      ol.textContent = '';
      found.forEach(function (f, i) {
        var li = result(f, terms, level, i);
        if (i >= first) li.hidden = true;
        ol.appendChild(li);
      });
      box.hidden = !found.length;
      more.hidden = found.length <= first;
      more.textContent = 'Show ' + (found.length - first) + ' more';
      more.onclick = function () {
        var next = null;
        $$('li[hidden]', ol).forEach(function (li) { li.hidden = false; if (!next) next = li; });
        more.hidden = true;
        var link = next && $('a', next);
        if (link) link.focus();
      };
    };
    var guideMain = $('[data-guide-main]', guideOut);
    var guideNews = $('[data-guide-news]', guideOut);
    var guideTimer;
    var guideWas = false;
    var guideRun = function () {
      var terms = guideTerms(guideInput.value);
      var on = terms.length > 0;
      // On the first letter the box moves to the top of the screen, so the
      // results have the room under it (and above a phone's keyboard).
      if (on && !guideWas) {
        var top = guideForm.getBoundingClientRect().top - stickyTop() - 16;
        if (top > 0) window.scrollBy({ top: top, behavior: reducedMotion() ? 'auto' : 'smooth' });
      }
      guideWas = on;
      document.body.classList.toggle('g-searching', on);
      guideOut.hidden = !on;
      var found = [];
      if (on) {
        // A word found in few places says more than one found everywhere:
        // in "bring my dog", "dog" decides.
        var all = 0;
        var seen = terms.map(function () { return 0; });
        guidePages.forEach(function (p) {
          p.parts.forEach(function (s) {
            all++;
            terms.forEach(function (forms, t) { if (hits(s.hn, forms) || hits(s.xn, forms)) seen[t]++; });
          });
        });
        var weight = seen.map(function (n) { return Math.log(1 + all / (1 + n)); });
        // The Guide is the answer; other pages are context.
        var kindWeight = { guide: 1, page: 0.8, news: 1 };
        guidePages.forEach(function (p, order) {
          var score = 0;
          var every = terms.every(function (forms, t) {
            var inTitle = hits(p.tn, forms);
            var inHead = p.parts.some(function (s) { return hits(s.hn, forms); });
            var inText = p.parts.some(function (s) { return hits(s.xn, forms); });
            score += weight[t] * (inTitle ? 12 : inHead ? 6 : inText ? (p.parts[0] && hits(p.parts[0].xn, forms) ? 3 : 1) : 0);
            return inTitle || inHead || inText;
          });
          if (!every) return;
          // The parts to show: the ones that match best, up to three.
          var parts = p.parts.map(function (s, i) {
            var n = 0;
            terms.forEach(function (forms, t) { n += weight[t] * (hits(s.hn, forms) ? 1.5 : hits(s.xn, forms) ? 1 : 0); });
            return { s: s, n: n, i: i };
          }).filter(function (x) { return x.n > 0 && x.s.id; });
          parts.sort(function (a, b) { return b.n - a.n || a.i - b.i; });
          parts = parts.filter(function (x) { return x.n >= parts[0].n * 0.6; }).slice(0, 3);
          score += parts.length ? parts[0].n : 0;
          found.push({ p: p, score: score * (kindWeight[p.k] || 1), order: order, parts: parts });
        });
        found.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
      }
      var main = found.filter(function (f) { return f.p.k !== 'news'; });
      var news = found.filter(function (f) { return f.p.k === 'news'; });
      list(guideMain, main, terms, 'h3', 8);
      list(guideNews, news, terms, 'h4', 3);
      // Screen readers hear the count once typing pauses, not on every key.
      clearTimeout(guideTimer);
      guideTimer = setTimeout(function () {
        // The words stay in the address, so a search can be shared or come back to.
        if (history.replaceState) {
          var q = guideInput.value.trim();
          try { history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname); } catch (e) { /* file:// */ }
        }
        var fixed = guideFixed.length ? 'Showing results for “' + guideFixed.join(' ') + '”. ' : '';
        var count = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
        guideStatus.textContent = !on ? ''
          : main.length && news.length ? fixed + count(main.length, 'page matches', 'pages match') + ', and ' + count(news.length, 'old newsletter', 'old newsletters') + '.'
          : main.length ? fixed + count(main.length, 'page matches.', 'pages match.')
          : news.length ? fixed + 'Nothing in the Guide, but ' + count(news.length, 'old newsletter mentions', 'old newsletters mention') + ' it.'
          : guideFull || !guideAsked ? 'Nothing matches. Try another word, or write to us: the address is below.'
          : 'Looking…';
      }, 400);
    };
    // Enter puts the phone's keyboard away, so the results have the screen.
    guideForm.addEventListener('submit', function (e) { e.preventDefault(); guideInput.blur(); });
    guideInput.addEventListener('focus', guideLoad);
    guideInput.addEventListener('input', function () { guideLoad(); guideRun(); });
    // A search in the address (/guide/?q=water), or the words the browser
    // puts back in the box when someone returns from a result.
    var guideAsk = /[?&]q=([^&]*)/.exec(location.search);
    if (guideAsk && !guideInput.value) {
      try { guideInput.value = decodeURIComponent(guideAsk[1].replace(/\+/g, ' ')); } catch (e) { /* a broken address */ }
    }
    window.addEventListener('pageshow', function () { if (guideInput.value) { guideLoad(); guideRun(); } });
    // "Search everything" links on Guide pages arrive here with #g-q.
    if (location.hash === '#g-q') guideInput.focus();
  }

  // ---- the proposal form: make a phone's photo small enough to send.
  // Without this a large photo is left out and the thank-you page says so.
  var speakPhoto = $('[data-speak-photo]');
  if (speakPhoto && window.DataTransfer && window.createImageBitmap) {
    var speakNote = $('[data-speak-photo-note]');
    speakPhoto.addEventListener('change', function () {
      var file = speakPhoto.files && speakPhoto.files[0];
      if (speakNote) speakNote.hidden = true;
      if (!file || !/^image\/(jpeg|png)$/.test(file.type) || file.size < 600 * 1024) return;
      createImageBitmap(file).then(function (img) {
        var scale = Math.min(1, 1200 / Math.max(img.width, img.height));
        var canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(function (blob) {
          if (!blob || blob.size >= file.size) return;
          var swap = new DataTransfer();
          swap.items.add(new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }));
          speakPhoto.files = swap.files;
          if (speakNote) speakNote.hidden = false;
        }, 'image/jpeg', 0.85);
      }).catch(function () {});
    });
  }

  // ---- the proposal form: how many characters are left in a long answer.
  $$('[data-speak-count]').forEach(function (box) {
    var out = document.getElementById(box.getAttribute('data-speak-count'));
    var max = Number(box.getAttribute('maxlength'));
    if (!out || !max) return;
    var count = function () {
      var left = max - box.value.length;
      out.textContent = left + (left === 1 ? ' character left' : ' characters left');
      out.classList.toggle('is-low', left <= 40);
    };
    out.hidden = false;
    box.addEventListener('input', count);
    count();
  });
})();
