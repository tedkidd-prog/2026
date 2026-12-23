// 2026 trips map for the album home page
(function () {
  var el = document.getElementById('trips-map');
  if (!el || typeof L === 'undefined') return;
  var map = L.map(el, { scrollWheelZoom: false, tap: true });
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  }).addTo(map);

  var colors = { myp: '#1f6fd1', myp24: '#7c3aed', truck: '#d1491f', boat: '#0f9d8a' };
  var names = { myp: 'New Car', myp24: '2024 MYP', truck: 'TRUK', boat: 'Boat' };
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
    phoenix: [43.2310, -76.3010], pittsford: [43.0900, -77.5150],
    buffalo: [42.8864, -78.8784], niagara: [43.0962, -79.0377],
    skaneateles: [42.9470, -76.4291], binghamton: [42.0987, -75.9180], whitePlains: [41.0340, -73.7629]
  };
  var trips = [
    { n: 'Rhode Island', d: 'January 8\u201311, 2026', v: 'myp', pts: ['rochester','westWarwick','bristol','germantown','rochester'], pin: 'bristol', soon: true,
      note: 'Sleepwalker premiere at the Greenwich Odeum, dinner with Alice in Bristol, and an overnight with Toni &amp; Lucy in Germantown.' },
    { n: 'Old Forge / Inlet, NY', d: 'January 17\u201319, 2026', v: 'truck', pts: ['rochester','inlet','oldForge','rochester'], pin: 'inlet', soon: true,
      note: 'A winter trip to the Adirondacks in TRUK.' },
    { n: 'Southern Trip: Miami, St. Augustine &amp; Beaufort', d: 'February 6\u201322, 2026 \u00b7 3,450 mi', v: 'myp',
      pts: ['rochester','stateCollege','hickory','asheville','tryon','miamiBeach','stAug','jaxBeach','beaufort','williamsport','rochester'], pin: 'miamiBeach', link: 'southern-trip.html' },
    { n: 'Buffalo Day Trip', d: 'March 9, 2026', v: 'myp24', pts: ['rochester','buffalo','rochester'], pin: 'buffalo', soon: true },
    { n: '2026 Norwalk Film Festival', d: 'March 20\u201323, 2026', v: 'myp', pts: ['rochester','norwalk','rochester'], pin: 'norwalk', link: 'norwalk.html' },
    { n: 'Easter in the Hudson Valley', d: 'April 3\u20135, 2026', v: 'myp', pts: ['rochester','germantown','rochester'], pin: 'germantown', link: 'easter.html' },
    { n: 'Langhorne / Philly &amp; Tannersville, PA', d: 'April 15\u201319, 2026', v: 'myp', pts: ['rochester','tannersville','langhorne','tannersville','rochester'], pin: 'langhorne', soon: true,
      note: 'Ted drove to Langhorne while Liz was on her LeMoyne girls trip, picked her up at PHL, and stopped in Tannersville.' },
    { n: 'State College, PA (2024 MYP)', d: 'May 3 &amp; June 19\u201320, 2026', v: 'myp24', pts: ['rochester','stateCollege','rochester'], pin: 'stateCollege', soon: true,
      note: 'Trips down to State College to visit Martin.' },
    { n: 'Niagara Falls Day Trip', d: 'May 11, 2026', v: 'myp24', pts: ['rochester','niagara','rochester'], pin: 'niagara', soon: true },
    { n: 'Troy, NY', d: 'May 18\u201319, 2026', v: 'myp', pts: ['rochester','troy','rochester'], pin: 'troy', soon: true,
      note: 'Costume fitting with Liz for a film extra job.' },
    { n: 'Troy &amp; Capital Region Runs (2024 MYP)', d: 'May 30\u2013Jun 2, Jun 7\u20139 &amp; Jun 22\u201325, 2026', v: 'myp24', pts: ['rochester','troy','rochester'], pin: 'troy', soon: true },
    { n: 'Summer Clayton Runs (2024 MYP)', d: 'Jun 13\u201315, Jul 3\u20137 (4th of July), Jul 10\u201315, Jul 31\u2013Aug 4 &amp; Aug 28', v: 'myp24', pts: ['rochester','clayton','rochester'], pin: 'clayton', link: 'boat-story.html' },
    { n: 'Boat Season &amp; Erie Canal', d: 'June 2 \u2013 September 19, 2026', v: 'boat',
      pts: ['clayton','jolly','boldt','clayton','capeVincent','oswego','phoenix','pittsford'], pin: 'jolly', link: 'boat-story.html',
      note: 'Clayton and the Thousand Islands, Jolly Island, Boldt Castle, and the Clayton-to-Pittsford canal run.' },
    { n: 'Charleston Trip: Annie &amp; Max\u2019s Wedding', d: 'July 21\u201326, 2026', v: 'myp', pts: ['rochester','stateCollege','charleston','rochester'], pin: 'charleston', link: 'charleston.html' },
    { n: 'Skaneateles, Binghamton &amp; White Plains', d: 'September 6\u201329, 2026', v: 'myp24', pts: ['rochester','skaneateles','binghamton','whitePlains','rochester'], pin: 'whitePlains', soon: true,
      note: '2,697 miles across upstate NY and down to White Plains in the 2024 MYP.' },
    { n: 'Jamestown, NY: Lucille Ball Museum', d: 'October 11, 2026', v: 'myp', pts: ['rochester','jamestown','rochester'], pin: 'jamestown', soon: true },
    { n: 'Clayton: Meeting Hayes Danforth', d: 'October 26\u201328, 2026', v: 'truck', pts: ['rochester','clayton','rochester'], pin: 'clayton', soon: true,
      note: 'Trip up to Clayton in TRUK to meet with Hayes Danforth (owner of the former KeyBank building at 538 Riverside Drive).' },
    { n: 'Andrew Camarata Book Signing', d: 'December 11\u201312, 2026', v: 'truck', pts: ['rochester','tremper','rochester'], pin: 'tremper', link: 'camarata.html' }
  ];
  var bounds = [];
  trips.forEach(function (t) {
    var latlngs = t.pts.map(function (k) { return P[k]; });
    var line = L.polyline(latlngs, { color: colors[t.v], weight: t.v === 'boat' ? 4 : 3, opacity: 0.75,
      dashArray: t.v === 'boat' ? '6 6' : null }).addTo(map);
    bounds = bounds.concat(latlngs);
    var end = P[t.pin] || latlngs[Math.floor(latlngs.length / 2)];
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
