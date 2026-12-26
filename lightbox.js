(function() {
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML =
    '<button class="lb-btn lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-btn lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img src="" alt="">' +
    '<div class="lb-caption"></div>' +
    '<div class="lb-meta"></div>' +
    '<button class="lb-btn lb-next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(lb);

  var imgEl = lb.querySelector('img');
  var capEl = lb.querySelector('.lb-caption');
  var metaEl = lb.querySelector('.lb-meta');
  var cur = 0;

  /* Items are collected when the lightbox opens so photos injected later
     (inline chapter expansion on the home page) work too. */
  function allItems() {
    return Array.prototype.slice.call(document.querySelectorAll('[data-full]'));
  }
  var items = allItems();

  function show(idx) {
    if (!items.length) return;
    cur = (idx + items.length) % items.length;
    var el = items[cur];
    imgEl.src = el.getAttribute('data-full');
    imgEl.alt = el.getAttribute('data-caption') || '';
    capEl.textContent = el.getAttribute('data-caption') || '';
    metaEl.textContent = el.getAttribute('data-meta') || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function(e) {
    var el = e.target.closest ? e.target.closest('[data-full]') : null;
    if (!el || lb.contains(el)) return;
    items = allItems();
    show(items.indexOf(el));
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function() { show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function() { show(cur + 1); });
  lb.addEventListener('click', function(e) { if (e.target === lb) close(); });

  document.addEventListener('keydown', function(e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
