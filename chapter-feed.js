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
        if (simg) frag.appendChild(makeFigure(simg, ''));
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

  document.querySelectorAll('.chapter-shell .expand-btn').forEach(function (btn) {
    var shell = btn.closest('.chapter-shell');
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var src = shell.getAttribute('data-chapter');
    var lead = shell.querySelector('.shell-lead');
    var loaded = false;
    var n = btn.getAttribute('data-count');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (open) {
        panel.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Show photos (' + n + ')';
        return;
      }
      var reveal = function () {
        panel.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Hide photos';
      };
      if (loaded) { reveal(); return; }
      btn.disabled = true;
      btn.textContent = 'Loading photos…';
      fetch(src).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, 'text/html');
        panel.innerHTML = '';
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
        collapse.textContent = 'Hide photos';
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
        btn.textContent = 'Show photos (' + n + ')';
        window.location.href = src;
      });
    });
  });
})();
