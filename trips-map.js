// 2026 trips map for the album home page
(function () {
  var el = document.getElementById('trips-map');
  if (!el || typeof L === 'undefined') return;
  var map = L.map(el, { scrollWheelZoom: false, tap: true });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd', maxZoom: 18
  }).addTo(map);

  var colors = { myp: '#1f6fd1', truck: '#d1491f', boat: '#0f9d8a' };
  var names = { myp: 'Model Y Performance', truck: 'Cybertruck', boat: 'Boat (not tracked by the cars)' };
  var P = {
    rochester: [43.1526, -77.5850], stateCollege: [40.7934, -77.8600], hickory: [35.7345, -81.3445],
    asheville: [35.5951, -82.5515], tryon: [35.2082, -82.2384], miamiBeach: [25.8170, -80.1400],
    stAug: [29.8918, -81.3145], jaxBeach: [30.2900, -81.3930], beaufort: [32.4316, -80.6698],
    williamsport: [41.2412, -77.0011], westWarwick: [41.7000, -71.5200], bristol: [41.6770, -71.2660],
    germantown: [42.1340, -73.8900], inlet: [43.7520, -74.7950], oldForge: [43.7100, -74.9700],
    norwalk: [41.1176, -73.4079], tannersville: [41.0401, -75.3057], langhorne: [40.1746, -74.9227],
    troy: [42.7284, -73.6918], charleston: [32.8546, -79.8260], jamestown: [42.0970, -79.2353],
    tremper: [42.0500, -74.2800], clayton: [44.2395, -76.0858], jolly: [44.3160, -76.0700],
    boldt: [44.3440, -75.9220], capeVincent: [44.1270, -76.3330], oswego: [43.4553, -76.5105],
    phoenix: [43.2310, -76.3010], pittsford: [43.0900, -77.5150]
  };
  var trips = [
    { n: 'Rhode Island', d: 'January 8\u201311, 2026', v: 'myp', pts: ['rochester','westWarwick','bristol','germantown','rochester'], soon: true,
      note: 'A weekend east, including a visit with Alice &amp; Jamie in Bristol, RI, then a stop in Germantown on the way home.' },
    { n: 'Old Forge / Inlet, NY', d: 'January 17\u201319, 2026', v: 'truck', pts: ['rochester','inlet','oldForge','rochester'], soon: true,
      note: 'A winter trip to the Adirondacks in the Cybertruck.' },
    { n: 'Southern Trip: Miami, St. Augustine &amp; Beaufort', d: 'February 6\u201322, 2026 \u00b7 3,450 mi', v: 'myp',
      pts: ['rochester','stateCollege','hickory','asheville','tryon','miamiBeach','stAug','jaxBeach','beaufort','williamsport','rochester'], link: 'southern-trip.html' },
    { n: '2026 Norwalk Film Festival', d: 'March 20\u201323, 2026', v: 'myp', pts: ['rochester','norwalk','rochester'], link: 'norwalk.html' },
    { n: 'Easter in the Hudson Valley', d: 'April 3\u20135, 2026', v: 'myp', pts: ['rochester','germantown','rochester'], link: 'easter.html' },
    { n: 'Tannersville / Poconos, PA', d: 'April 15\u201319, 2026', v: 'myp', pts: ['rochester','tannersville','langhorne','tannersville','rochester'], soon: true,
      note: 'Ted drove to Pennsylvania (Langhorne) while Liz was on her LeMoyne girls trip, with stops in Tannersville.' },
    { n: 'Troy, NY', d: 'May 18\u201320, 2026', v: 'myp', pts: ['rochester','troy','rochester'], soon: true,
      note: 'A trip to Troy with Liz for a costume fitting for a background (film extra) job.' },
    { n: 'Boat Season &amp; Erie Canal', d: 'June 2 \u2013 September 19, 2026', v: 'boat',
      pts: ['clayton','jolly','boldt','clayton','capeVincent','oswego','phoenix','pittsford'], link: 'boat-story.html',
      note: 'Clayton and the Thousand Islands, Jolly Island, Boldt Castle, and the Clayton-to-Pittsford canal run.' },
    { n: 'Charleston Trip: Annie &amp; Max\u2019s Wedding', d: 'July 21\u201326, 2026', v: 'myp', pts: ['rochester','stateCollege','charleston','rochester'], link: 'charleston.html' },
    { n: 'Jamestown, NY: Lucille Ball Museum', d: 'October 11, 2026', v: 'myp', pts: ['rochester','jamestown','rochester'], soon: true },
    { n: 'Andrew Camarata Book Signing', d: 'December 11\u201312, 2026', v: 'truck', pts: ['rochester','tremper','rochester'], link: 'camarata.html' }
  ];
  var bounds = [];
  trips.forEach(function (t) {
    var latlngs = t.pts.map(function (k) { return P[k]; });
    var line = L.polyline(latlngs, { color: colors[t.v], weight: t.v === 'boat' ? 4 : 3, opacity: 0.75,
      dashArray: t.v === 'boat' ? '6 6' : null }).addTo(map);
    bounds = bounds.concat(latlngs);
    var end = latlngs[Math.floor(latlngs.length / 2)] ;
    if (t.n.indexOf('Southern') === 0) end = P.miamiBeach;
    if (t.v === 'boat') end = P.clayton;
    if (t.n.indexOf('Rhode') === 0) end = P.bristol;
    if (t.n.indexOf('Old Forge') === 0) end = P.inlet;
    if (t.n.indexOf('Tannersville') === 0) end = P.langhorne;
    if (t.n.indexOf('Troy') === 0) end = P.troy;
    if (t.n.indexOf('Norwalk') === 0) end = P.norwalk;
    if (t.n.indexOf('Easter') === 0) end = P.germantown;
    if (t.n.indexOf('Charleston') === 0) end = P.charleston;
    if (t.n.indexOf('Jamestown') === 0) end = P.jamestown;
    if (t.n.indexOf('Camarata') > 0) end = P.tremper;
    var marker = L.circleMarker(end, { radius: 8, color: '#fff', weight: 2, fillColor: colors[t.v], fillOpacity: 1 }).addTo(map);
    var linkHtml = t.link
      ? '<a class="map-link" href="' + t.link + '">Open chapter &rarr;</a>'
      : '<span class="map-soon">Coming soon</span>';
    var popup = '<div class="map-popup"><strong>' + t.n + '</strong><br><span class="map-dates">' + t.d + '</span><br>' +
      '<span class="map-vehicle"><i style="background:' + colors[t.v] + '"></i>' + names[t.v] + '</span>' +
      (t.note ? '<br><span class="map-note">' + t.note + '</span>' : '') + '<br>' + linkHtml + '</div>';
    marker.bindPopup(popup, { maxWidth: 260 });
    line.bindPopup(popup, { maxWidth: 260 });
  });
  map.fitBounds(bounds, { padding: [18, 18] });
})();
