(function () {
  'use strict';
  var root = document.documentElement;
  var modeButton = document.getElementById('g-mode');
  var modes = ['system', 'light', 'dark'];
  function updateModeButton() {
    var mode = modes.includes(root.dataset.mode) ? root.dataset.mode : 'system';
    var label = modeButton.dataset.label + ': ' + modeButton.dataset[mode];
    modeButton.setAttribute('aria-label', label);
    modeButton.title = label;
    modeButton.querySelector('.g-sr').textContent = label;
  }
  if (modeButton) {
    modeButton.hidden = false;
    updateModeButton();
    modeButton.addEventListener('click', function () {
      var mode = modes[(modes.indexOf(root.dataset.mode) + 1) % modes.length];
      root.dataset.mode = mode;
      try { localStorage.setItem('glod-mode', mode); } catch (_) {}
      updateModeButton();
    });
  }
  var header = document.querySelector('.g-header');
  if (header) {
    function measureHeader() { root.style.setProperty('--masthead-height', header.offsetHeight + 'px'); }
    measureHeader();
    if (window.ResizeObserver) new ResizeObserver(measureHeader).observe(header);
    else addEventListener('resize', measureHeader);
    function updateScroll() { header.classList.toggle('is-scrolled', scrollY > 12); }
    addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }
  var toggle = document.querySelector('.g-menu-toggle');
  var nav = document.getElementById('g-nav');
  var mobile = matchMedia('(max-width: 767.98px)');
  function setOpen(open, restoreFocus) {
    if (!nav || !toggle) return;
    nav.hidden = mobile.matches && !open;
    toggle.setAttribute('aria-expanded', String(!nav.hidden));
    toggle.textContent = nav.hidden ? toggle.dataset.open : toggle.dataset.close;
    if (restoreFocus) toggle.focus();
  }
  function adapt() { if (toggle) toggle.hidden = !mobile.matches; setOpen(!mobile.matches); }
  if (nav && toggle) {
    adapt();
    toggle.addEventListener('click', function () { setOpen(nav.hidden); });
    if (mobile.addEventListener) mobile.addEventListener('change', adapt); else mobile.addListener(adapt);
  }
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var detail = event.target.closest('.g-menu details[open]');
    if (detail) { detail.open = false; detail.querySelector('summary').focus(); }
    else if (mobile.matches && nav && !nav.hidden) { setOpen(false, true); }
  });
  document.querySelectorAll('.g-menu li.active > a, .g-menu li.active > details > a, .g-footer-menu li.active > a').forEach(function (a) { a.setAttribute('aria-current', 'page'); });
  // Scroll wide tables without changing article layout or plugin DOM.
  document.querySelectorAll('.g-prose table').forEach(function (table) {
    var wrapper = document.createElement('div'); wrapper.className = 'g-table-scroll';
    wrapper.tabIndex = 0; wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', table.caption ? table.caption.textContent : document.title);
    table.before(wrapper); wrapper.append(table);
  });
})();

document.querySelectorAll('.g-mail-form').forEach(function (form) {
  var busy = false;
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector('.g-mail-status');
    var label = button.innerHTML;
    busy = true;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = form.dataset.sending;
    status.textContent = form.dataset.sending;
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 25000);
    try {
      var response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {Accept: 'application/json'},
        credentials: 'same-origin',
        signal: controller.signal
      });
      var result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Delivery failed');
      status.textContent = form.dataset.success;
      form.reset();
    } catch (error) {
      status.textContent = form.dataset.error;
    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
      button.innerHTML = label;
      form.removeAttribute('aria-busy');
      status.focus();
    }
  });
});

document.querySelectorAll('.g-newspaper').forEach(function (newspaper) {
  var panels = Array.from(newspaper.children);
  var wide = window.matchMedia('(min-width: 768px)');
  var scheduled = false;
  function arrangePanels() {
    scheduled = false;
    newspaper.removeAttribute('data-aligned');
    panels.forEach(function (panel) {
      panel.style.height = '';
      panel.style.gridRowEnd = '';
      panel.style.gridColumn = '';
    });
    newspaper.querySelectorAll('.g-newspaper-image-top, .g-newspaper-image-right').forEach(function (card) {
      card.classList.remove('g-newspaper-image-top', 'g-newspaper-image-right');
    });
    if (!wide.matches) {
      newspaper.removeAttribute('data-packed');
      return;
    }
    newspaper.setAttribute('data-packed', '');
    var compact = newspaper.matches('.g-newspaper-cards-rectangle, .g-newspaper-cards-square, .g-newspaper-cards-asymmetric');
    var groups = panels.filter(function (panel) { return panel.classList.contains('g-newspaper-group'); });
    var gap = parseFloat(getComputedStyle(newspaper).columnGap) || 24;
    var unit = 0;
    var counts = groups.map(function (group) {
      return group.querySelectorAll('.g-newspaper-items > .g-item').length;
    });
    var units = counts.slice();
    var columns = getComputedStyle(newspaper).gridTemplateColumns.split(' ').length;
    if (newspaper.classList.contains('g-newspaper-cards-asymmetric') && columns === 3) {
      for (var index = 0; index < groups.length;) {
        var remaining = groups.length - index;
        if (remaining >= 3) {
          var side = Math.max(counts[index + 1], counts[index] + counts[index + 2]);
          var extra = side - counts[index] - counts[index + 2];
          units[index] += extra;
          units[index + 1] = side;
          groups[index].style.gridColumn = '1 / span 2';
          groups[index + 1].style.gridColumn = '3 / span 1';
          groups[index + 2].style.gridColumn = '1 / span 2';
          index += 3;
          if (index < groups.length) {
            groups[index].style.gridColumn = '1 / -1';
            index++;
          }
        } else if (remaining === 2) {
          units[index] = units[index + 1] = Math.max(counts[index], counts[index + 1]);
          groups[index].style.gridColumn = '1 / span 2';
          groups[index + 1].style.gridColumn = '3 / span 1';
          index += 2;
        } else {
          groups[index].style.gridColumn = '1 / -1';
          index++;
        }
      }
    }
    if (compact) {
      groups.forEach(function (group) {
        var heading = group.querySelector('.g-newspaper-tag');
        var headingHeight = heading ? heading.getBoundingClientRect().height : 0;
        group.querySelectorAll('.g-newspaper-items > .g-item').forEach(function (item) {
          unit = Math.max(unit, item.getBoundingClientRect().height + headingHeight + 2);
        });
      });
      unit = Math.ceil(unit);
      newspaper.setAttribute('data-aligned', '');
      groups.forEach(function (group, index) {
        group.style.height = (unit * units[index] + gap * (units[index] - 1)) + 'px';
      });
      var cards = newspaper.querySelectorAll('.g-newspaper-format-rectangle .g-card:not(.g-card-text), .g-newspaper-format-asymmetric .g-card:not(.g-card-text)');
      cards.forEach(function (card, index) {
        var box = card.getBoundingClientRect();
        if (box.height > box.width * .95) {
          card.classList.add('g-newspaper-image-top');
        } else if (index % 2 === 1) {
          card.classList.add('g-newspaper-image-right');
        }
      });
    }
    panels.forEach(function (panel) {
      panel.style.gridRowEnd = 'span ' + Math.ceil(panel.getBoundingClientRect().height + gap);
    });
  }
  function scheduleArrangement() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(arrangePanels);
  }
  if ('ResizeObserver' in window) {
    var observer = new ResizeObserver(scheduleArrangement);
    panels.forEach(function (panel) { observer.observe(panel); });
  }
  window.addEventListener('resize', scheduleArrangement);
  newspaper.querySelectorAll('img').forEach(function (image) {
    image.addEventListener('load', scheduleArrangement);
  });
  if (document.fonts) document.fonts.ready.then(scheduleArrangement);
  scheduleArrangement();
});
