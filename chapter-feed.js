/* Chunk 1: sticky hamburger menu + inline chapter photo expansion on index.html */
(function () {
  'use strict';

  /* ---------- Hamburger menu ---------- */
  var wrap = document.getElementById('site-menu');
  if (wrap) {
    var toggle = wrap.querySelector('.menu-toggle');
    var drawer = wrap.querySelector('.menu-drawer');
    var setOpen = function (open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close chapter menu' : 'Open chapter menu');
      wrap.classList.toggle('open', open);
    };
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(drawer.hidden);
    });
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      setOpen(false);
      var id = a.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      var dest = 0;
      if (id === 'bottom') dest = document.documentElement.scrollHeight;
      else if (id !== 'top' && target) dest = target.getBoundingClientRect().top + window.scrollY - 12;
      dest = Math.max(0, Math.min(dest, document.documentElement.scrollHeight - window.innerHeight));
      /* Lazy images above the target can change height mid-scroll, so re-check and
         correct the landing spot once the smooth scroll has finished. */
      var tries = 0;
      var go = function () {
        window.scrollTo({ top: dest, behavior: tries ? 'auto' : 'smooth' });
        tries++;
        setTimeout(function () {
          if (id === 'bottom') dest = document.documentElement.scrollHeight;
          else if (id !== 'top' && target) dest = target.getBoundingClientRect().top + window.scrollY - 12;
          dest = Math.max(0, Math.min(dest, document.documentElement.scrollHeight - window.innerHeight));
          if (Math.abs(window.scrollY - dest) > 4 && tries < 8) go();
        }, tries ? 250 : 900);
      };
      go();
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
    document.addEventListener('click', function (e) {
      if (!drawer.hidden && !wrap.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
  }

  /* ---------- Inline chapter photos ---------- */
  var base = function (s) { return (s || '').split('?')[0].split('/').pop(); };

  function captionText(fig) {
    var fc = fig.querySelector('figcaption');
    if (!fc) return '';
    var clone = fc.cloneNode(true);
    clone.querySelectorAll('.photo-meta').forEach(function (m) { m.remove(); });
    return clone.innerHTML.trim();
  }

  function makeFigure(img, captionHtml) {
    var fig = document.createElement('figure');
    fig.className = 'feed-photo' + (img.closest('.photo-card.portrait') ? ' portrait' : '');
    var im = document.createElement('img');
    im.src = img.getAttribute('src');
    im.alt = img.getAttribute('alt') || '';
    im.loading = 'lazy';
    im.decoding = 'async';
    if (img.getAttribute('style')) im.setAttribute('style', img.getAttribute('style'));
    im.setAttribute('data-full', img.getAttribute('data-full') || img.getAttribute('src'));
    /* Only explicitly dictated captions are shown; everything else stays blank for now. */
    im.setAttribute('data-caption', captionHtml ? captionHtml.replace(/<[^>]+>/g, '') : '');
    im.setAttribute('data-meta', '');
    fig.appendChild(im);
    if (captionHtml) {
      var fc = document.createElement('figcaption');
      fc.innerHTML = captionHtml;
      fig.appendChild(fc);
    }
    return fig;
  }

  /* Chunk 2: static travel-map screenshots shown at the top of an opened chapter. */
  var MAPS = {
    'car-addiction.html': ['car-addiction', 'Pickup route \u00b7 Rochester \u2192 Oneida delivery \u2192 Rochester \u00b7 26MYP'],
    'rhode-island.html': ['rhode-island', 'Trip route \u00b7 Rochester \u2192 Rhode Island \u2192 Germantown \u2192 Rochester \u00b7 26MYP'],
    'old-forge.html': ['old-forge', 'Trip route \u00b7 Rochester \u2192 Inlet & Old Forge \u2192 Rochester \u00b7 Truk'],
    'southern-trip.html': ['southern-trip', 'Trip route \u00b7 Rochester \u2192 Hickory \u2192 Miami Beach \u2192 Beaufort \u2192 Rochester \u00b7 26MYP'],
    'norwalk.html': ['norwalk', 'Trip route \u00b7 Rochester \u2192 Norwalk \u2192 Rochester \u00b7 26MYP'],
    'easter.html': ['easter', 'Trip route \u00b7 Rochester \u2192 Germantown \u2192 Rochester \u00b7 26MYP'],
    'langhorne-tannersville.html': ['langhorne-tannersville', 'Trip route \u00b7 Rochester \u2192 Langhorne / Philly \u2192 Rochester \u00b7 26MYP'],
    'charleston.html': ['charleston', 'Trip route \u00b7 Rochester \u2192 State College \u2192 Charleston \u2192 Rochester \u00b7 26MYP'],
    'camarata.html': ['camarata', 'Trip route \u00b7 Rochester \u2192 Mount Tremper \u2192 Rochester \u00b7 Truk'],
    'jamestown.html': ['jamestown', 'Trip route \u00b7 Rochester \u2192 Jamestown \u2192 Rochester \u00b7 26MYP'],
    'clayton-october.html': ['clayton-october', 'Trip route \u00b7 Rochester \u2192 Clayton \u2192 Rochester \u00b7 Truk'],
    'boat-story.html': ['boat-story', 'Boat route \u00b7 Clayton & the Thousand Islands \u2192 Erie Canal \u2192 Pittsford \u00b7 Boat'],
    'spoke-1-rudi-lee.html': ['spoke-1-rudi-lee', 'Boat route \u00b7 Clayton \u2192 Jolly Island \u00b7 Boat'],
    'spoke-2-boldt-castle.html': ['spoke-2-boldt-castle', 'Boat route \u00b7 Clayton \u2192 Boldt Castle \u00b7 Boat'],
    'spoke-3-clayton-sunsets.html': ['spoke-3-clayton-sunsets', 'Clayton, NY \u00b7 Boat'],
    'july-fireworks.html': ['spoke-3-clayton-sunsets', '538 Riverside Drive, Clayton, NY'],
    'spoke-4-french-bay.html': ['spoke-3-clayton-sunsets', 'French Bay Marina, Clayton, NY \u00b7 Boat'],
    'spoke-5-riverside-drive.html': ['spoke-3-clayton-sunsets', 'Clayton, NY \u00b7 Boat'],
    'spoke-6-jim-lisa.html': ['spoke-6-jim-lisa', 'Boat route \u00b7 Clayton \u2192 Grindstone & Jolly Island \u2192 The Narrows \u2192 Thousand Island Park \u2192 Clayton \u00b7 Boat'],
    'spoke-7-canal-trip.html': ['spoke-7-canal-trip', 'Boat route \u00b7 Clayton \u2192 Cape Vincent \u2192 Sackets Harbor \u2192 Oswego \u2192 Phoenix \u2192 Pittsford \u00b7 Boat']
  };

  function makeMap(src) {
    var m = MAPS[src];
    if (!m) return null;
    var fig = document.createElement('figure');
    fig.className = 'feed-map';
    var img = document.createElement('img');
    img.src = 'img/maps/' + m[0] + '.jpg' + (m[0] === 'spoke-7-canal-trip' ? '?v=3' : (m[0] === 'clayton-october' ? '?v=2' : (m[0] === 'boat-story' ? '?v=2' : '')));
    img.alt = m[1];
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 900;
    img.height = 640;
    img.setAttribute('data-full', img.src);
    img.setAttribute('data-caption', m[1]);
    img.setAttribute('data-meta', '');
    var cap = document.createElement('figcaption');
    cap.textContent = m[1];
    fig.appendChild(img);
    fig.appendChild(cap);
    return fig;
  }

  function buildPhotos(doc, leadSrc) {
    var frag = document.createDocumentFragment();
    var main = doc.querySelector('main') || doc.body;
    var lead = base(leadSrc);
    var firstFigureSeen = false;
    var nodes = main.querySelectorAll('h2, p.gallery-blurb, figure.photo-card, .video-feature, .fsd-spotlight, section.greeting-card, p.boat-album-link');
    nodes.forEach(function (n) {
      if (n.closest('.stage-block')) return; /* boat-story "explore chapters" grid */
      if (n.matches('h2')) {
        var h = document.createElement('h4');
        h.className = 'feed-heading';
        h.innerHTML = n.innerHTML;
        frag.appendChild(h);
      } else if (n.matches('p.gallery-blurb')) {
        var p = document.createElement('p');
        p.className = 'feed-blurb';
        p.innerHTML = n.innerHTML;
        frag.appendChild(p);
      } else if (n.matches('figure.photo-card')) {
        var img = n.querySelector('img');
        if (!img) return;
        var isFirst = !firstFigureSeen;
        firstFigureSeen = true;
        if (isFirst && base(img.getAttribute('src')) === lead) return; /* title photo already shown above */
        frag.appendChild(makeFigure(img, captionText(n)));
      } else if (n.matches('.fsd-spotlight')) {
        var simg = n.querySelector('img');
        var ssum = n.querySelector('.spotlight-summary');
        if (simg) frag.appendChild(makeFigure(simg, ssum ? ssum.innerHTML.trim() : ''));
        var box = n.cloneNode(true);
        box.querySelectorAll('img').forEach(function (i) { i.remove(); });
        box.classList.add('feed-spotlight');
        frag.appendChild(box);
      } else if (n.matches('.video-feature')) {
        var v = n.cloneNode(true);
        v.classList.add('feed-video');
        v.querySelectorAll('iframe').forEach(function (f) { f.loading = 'lazy'; });
        frag.appendChild(v);
      } else if (n.matches('section.greeting-card')) {
        var g = n.cloneNode(true);
        g.classList.add('feed-quote');
        frag.appendChild(g);
      } else if (n.matches('p.boat-album-link')) {
        frag.appendChild(n.cloneNode(true));
      }
    });
    return frag;
  }

  document.querySelectorAll('.chapter-shell .expand-btn:not(.expand-all-btn):not(.collapse-btn)').forEach(function (btn) {
    var shell = btn.closest('.chapter-shell');
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var src = shell.getAttribute('data-chapter');
    var lead = shell.querySelector('.shell-lead');
    var loaded = false;
    var n = btn.getAttribute('data-count');
    var showLabel = btn.textContent.trim() || ('Show photos (' + n + ')'); /* keep custom labels such as "Show videos (6)" */
    var noun = /video/i.test(showLabel) ? 'videos' : 'photos';
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (open) {
        panel.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = showLabel;
        return;
      }
      var reveal = function () {
        panel.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Hide ' + noun;
      };
      if (loaded) { reveal(); return; }
      btn.disabled = true;
      btn.textContent = 'Loading ' + noun + '…';
      fetch(src).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, 'text/html');
        panel.innerHTML = '';
        /* Title photo summary: hero summary from the chapter page, or the matching figure caption (solar roof). */
        if (lead) {
          var leadCap = '';
          var heroSum = doc.querySelector('.hero-photo-summary');
          if (heroSum) leadCap = heroSum.innerHTML.trim();
          else {
            var lb = base(lead.getAttribute('src')).replace('-hero-', '-');
            doc.querySelectorAll('figure.photo-card').forEach(function (fg) {
              var fi = fg.querySelector('img');
              if (!leadCap && fi && base(fi.getAttribute('src')) === base(lead.getAttribute('src'))) leadCap = captionText(fg);
            });
          }
          var oldLeadCap = shell.querySelector('.lead-summary');
          if (oldLeadCap) oldLeadCap.remove();
          if (leadCap) {
            var lc = document.createElement('p');
            lc.className = 'photo-summary lead-summary';
            lc.innerHTML = leadCap;
            lead.insertAdjacentElement('afterend', lc);
          }
        }
        var mapFig = makeMap(src);
        if (mapFig) panel.appendChild(mapFig);
        panel.appendChild(buildPhotos(doc, lead ? lead.getAttribute('src') : ''));
        var link = document.createElement('p');
        link.className = 'feed-chapter-link';
        var a = document.createElement('a');
        a.className = 'chapter-link';
        a.href = src;
        a.textContent = 'Open this chapter as its own page →';
        link.appendChild(a);
        panel.appendChild(link);
        var collapse = document.createElement('button');
        collapse.type = 'button';
        collapse.className = 'expand-btn collapse-btn';
        collapse.textContent = 'Hide ' + noun;
        collapse.addEventListener('click', function () {
          btn.click();
          shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        panel.appendChild(collapse);
        loaded = true;
        btn.disabled = false;
        reveal();
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = showLabel;
        window.location.href = src;
      });
    });
  });

  var mapsBtn = document.querySelector('.trip-maps-toggle');
  if (mapsBtn) {
    var mapsPanel = document.getElementById(mapsBtn.getAttribute('aria-controls'));
    mapsBtn.addEventListener('click', function () {
      var open = mapsBtn.getAttribute('aria-expanded') === 'true';
      mapsPanel.hidden = open;
      mapsBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      mapsBtn.textContent = open ? 'Show all trip maps (20)' : 'Hide trip maps';
    });
  }

  var chapterBtns = Array.prototype.slice.call(document.querySelectorAll('.chapter-shell .expand-btn:not(.expand-all-btn):not(.collapse-btn)'));
  var allBtns = Array.prototype.slice.call(document.querySelectorAll('.expand-all-btn'));
  function allChaptersOpen() {
    return chapterBtns.length > 0 && chapterBtns.every(function (b) {
      return b.getAttribute('aria-expanded') === 'true';
    });
  }
  function syncAllButtons() {
    var open = allChaptersOpen();
    allBtns.forEach(function (b) {
      b.textContent = open ? 'Collapse all' : 'Expand all';
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  allBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var collapse = allChaptersOpen();
      chapterBtns.forEach(function (btn) {
        var open = btn.getAttribute('aria-expanded') === 'true';
        if (collapse && open) btn.click();
        if (!collapse && !open && !btn.disabled) btn.click();
      });
      syncAllButtons();
    });
  });
  if (window.MutationObserver) {
    var obs = new MutationObserver(syncAllButtons);
    chapterBtns.forEach(function (b) {
      obs.observe(b, { attributes: true, attributeFilter: ['aria-expanded'] });
    });
  }
  syncAllButtons();
})();
