// 2026 trips map for the album home page
(function () {
  var el = document.getElementById('trips-map');
  if (!el || typeof L === 'undefined') return;
  var map = L.map(el, { scrollWheelZoom: false, tap: true });
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  }).addTo(map);

  var colors = { myp: '#1f6fd1', myp24: '#1f6fd1', truck: '#1f6fd1', boat: '#0f9d8a' };
  var names = { myp: '26MYP', myp24: '24MYP', truck: 'Truk', boat: 'Boat' };
  var P = {
    rochester: [43.1526, -77.5850], stateCollege: [40.7934, -77.8600], hickory: [35.7345, -81.3445],
    asheville: [35.5951, -82.5515], tryon: [35.2082, -82.2384], miamiBeach: [25.8170, -80.1400],
    stAug: [29.8918, -81.3145], jaxBeach: [30.2900, -81.3930], beaufort: [32.4316, -80.6698],
    williamsport: [41.2412, -77.0011], westWarwick: [41.7000, -71.5200], bristol: [41.6770, -71.2660],
    germantown: [42.1340, -73.8900], inlet: [43.7520, -74.7950], oldForge: [43.7100, -74.9700],
    norwalk: [41.1176, -73.4079], tannersville: [41.0401, -75.3057], langhorne: [40.1746, -74.9227],
    troy: [42.7284, -73.6918], charleston: [32.8546, -79.8260], jamestown: [42.0970, -79.2353],
    tremper: [42.0500, -74.2800], clayton: [44.2395, -76.0858], jolly: [44.2926, -76.1355],
 west1:[44.2360,-76.1200], west2:[44.2420,-76.1550], west3:[44.2620,-76.1720],
 west4:[44.2820,-76.1680], west5:[44.2960,-76.1500],
 east1:[44.3000,-76.1280], east2:[44.3140,-76.1000], east3:[44.3180,-76.0700],
 east4:[44.3000,-76.0550], east5:[44.2750,-76.0580], east6:[44.2520,-76.0650],
    boldt: [44.3440, -75.9220], capeVincent: [44.1270, -76.3330], sackets: [43.9460, -76.1190], cv2:[44.0600,-76.2700], sk2:[43.8800,-76.2300], sk3:[43.7000,-76.3700], oswego: [43.4553, -76.5105],
    phoenix: [43.2310, -76.3010], pittsford: [43.0900, -77.5150],
    buffalo: [42.8864, -78.8784], niagara: [43.0962, -79.0377]
  };
  var stopLabels = {
    westWarwick: { t: 'East Greenwich, RI', s: 'Jan 8 \u00b7 Sleepwalker movie premiere at the Greenwich Odeum' },
    bristol: { t: 'Bristol, RI', s: 'Jan 9 \u00b7 Dinner with cousin Alice &amp; family' },
    hickory: { t: 'Hickory, NC', s: 'Feb 7 \u00b7 Rex\u2019s first lacrosse game (#2 Tampa 13, #7 Lenoir-Rhyne 10)' },
    asheville: { t: 'Asheville, NC', s: 'Feb 7\u20138 \u00b7 Overnight stay after Hickory' },
    miamiBeach: { t: 'Miami Beach, FL', s: 'Feb 9\u201313 \u00b7 Miami International Boat Show' },
    stAug: { t: 'St. Augustine, FL', s: 'Feb 14 \u00b7 Rex\u2019s lacrosse game (#2 Tampa 8, #17 Flagler 7)' },
    jaxBeach: { t: 'Neptune Beach / Jacksonville, FL', s: 'Feb 15\u201316 \u00b7 Overnight stay on the coast' },
    beaufort: { t: 'Beaufort, SC', s: 'Feb 17\u201321 \u00b7 Beaufort International Film Festival (Rhett House Inn)' },
    langhorne: { t: 'Langhorne / Philly, PA', s: 'Apr 16\u201318 \u00b7 Overnight stay &amp; PHL airport pickup' },
    jolly: { t: 'Jolly Island', s: 'Jun 22\u201325 \u00b7 Rudi &amp; Lee hiking up to Sissy\u2019s memorial' },
    boldt: { t: 'Boldt Castle (Heart Island)', s: 'Jun 27\u201328 \u00b7 Boat run with Mike Calabrese' },
    capeVincent: { t: 'Cape Vincent, NY', s: 'Aug 29 \u00b7 First overnight stop on the canal trip' },
    sackets: { t: 'Sackets Harbor, NY', s: 'Aug 30 \u00b7 Overnight stop on Lake Ontario' },
    oswego: { t: 'Oswego, NY', s: 'Aug 31 \u00b7 Entering the Oswego Canal from Lake Ontario' },
    phoenix: { t: 'Phoenix, NY', s: 'Sep 1 \u00b7 Overnight canal wall stop &amp; MV Thunderbolt' },
    pittsford: { t: 'Pittsford, NY', s: 'Sep 19 \u00b7 Arriving home at the Erie Canal wall' }
  };
  var trips = [
    { n: 'Rhode Island', d: 'January 8\u201311, 2026', v: 'myp', pts: ['rochester','westWarwick','bristol','germantown','rochester'],
      pins: ['westWarwick','bristol'], link: 'rhode-island.html',
      note: 'Sleepwalker premiere at the Greenwich Odeum, dinner with cousin Alice and her family in Bristol, and an overnight with Toni &amp; Lucy in Germantown.' },
    { n: 'Old Forge / Inlet, NY', d: 'January 17\u201319, 2026', v: 'truck', pts: ['rochester','inlet','oldForge','rochester'],
      pins: ['inlet'], link: 'old-forge.html',
      note: 'A winter trip to the Adirondacks.' },
    { n: 'Hickory Lacrosse, Miami Boat Show, St. Augustine Lacrosse, Beaufort Film Festival', d: 'February 6\u201322, 2026 \u00b7 3,450 mi', v: 'myp',
      pts: ['rochester','stateCollege','hickory','asheville','tryon','miamiBeach','stAug','jaxBeach','beaufort','williamsport','rochester'],
      pins: ['hickory','asheville','miamiBeach','stAug','jaxBeach','beaufort'], link: 'southern-trip.html' },
    { n: 'Buffalo Day Trip', d: 'March 9, 2026', v: 'myp24', pts: ['rochester','buffalo','rochester'],
      pins: ['buffalo'], soon: true },
    { n: '2026 Norwalk Film Festival', d: 'March 20\u201323, 2026', v: 'myp', pts: ['rochester','norwalk','rochester'],
      pins: ['norwalk'], link: 'norwalk.html' },
    { n: 'Easter in the Hudson Valley', d: 'April 3\u20135, 2026', v: 'myp', pts: ['rochester','germantown','rochester'],
      pins: ['germantown'], link: 'easter.html' },
    { n: 'Langhorne &amp; Philly, PA', d: 'April 15\u201319, 2026', v: 'myp', pts: ['rochester','langhorne','rochester'],
      pins: ['langhorne'], link: 'langhorne-tannersville.html',
      note: 'Ted drove to Langhorne while Liz was on her LeMoyne girls trip, then picked her up at PHL.' },
    { n: 'State College, PA', d: 'Feb 6, May 3, Jun 19\u201320 &amp; Jul 21, 2026', v: 'myp24', pts: ['rochester','stateCollege','rochester'],
      pins: ['stateCollege'], soon: true,
      note: 'Trips down to State College to visit Liz\u2019s uncle, Martin Cameron.' },
    { n: 'Niagara Falls Day Trip', d: 'May 11, 2026', v: 'myp24', pts: ['rochester','niagara','rochester'],
      pins: ['niagara'], soon: true },
    { n: 'Troy: The Gilded Age', d: 'May 18\u201319, May 30\u2013Jun 2, Jun 7\u20139 &amp; Jun 22\u201325, 2026', v: 'myp24', pts: ['rochester','troy','rochester'],
      pins: ['troy'], soon: true,
      note: 'Costume fitting and three shoots in Troy for Liz\u2019s background work on The Gilded Age.' },
    { n: 'Clayton &amp; Thousand Islands Runs', d: 'Jun\u2013Aug &amp; Oct 26\u201328, 2026', v: 'myp24', pts: ['rochester','clayton','rochester'],
      pins: ['clayton'], link: 'boat-story.html',
      note: 'Summer boat runs, 4th of July fireworks, and an October trip to meet Hayes Danforth.', octLink: 'clayton-october.html' },
    { n: 'Boat Season &amp; Erie Canal', d: 'June 2 \u2013 September 19, 2026', v: 'boat',
      pts: ['clayton','west1','west2','west3','west4','west5','jolly','east1','east2','east3','east4','east5','east6','clayton','boldt','clayton','capeVincent','cv2','sackets','sk2','sk3','oswego','phoenix','pittsford'],
      pins: ['jolly','boldt','capeVincent','sackets','oswego','phoenix','pittsford'], link: 'boat-story.html',
      note: 'Clayton and the Thousand Islands, Jolly Island, Boldt Castle, and the Clayton-to-Pittsford canal run.' },
    { n: 'Charleston Trip: Annie &amp; Max\u2019s Wedding', d: 'July 21\u201326, 2026', v: 'myp', pts: ['rochester','stateCollege','charleston','rochester'],
      pins: ['charleston'], link: 'charleston.html' },
    { n: 'Jamestown, NY: Lucille Ball Museum', d: 'October 11, 2026', v: 'myp', pts: ['rochester','jamestown','rochester'],
      pins: ['jamestown'], soon: true },
    { n: 'Andrew Camarata Book Signing', d: 'December 11\u201312, 2026', v: 'truck', pts: ['rochester','tremper','rochester'],
      pins: ['tremper'], link: 'camarata.html' }
  ];
  var bounds = [];
  trips.forEach(function (t) {
    var latlngs = t.pts.map(function (k) { return P[k]; });
    var line = L.polyline(latlngs, { color: colors[t.v], weight: t.v === 'boat' ? 4 : 3, opacity: 0.75,
      dashArray: t.v === 'boat' ? '6 6' : null }).addTo(map);
    bounds = bounds.concat(latlngs);
    var linkHtml = t.link
      ? '<a class="map-link" href="' + t.link + '">Open chapter &rarr;</a>'
      : '<span class="map-soon">Coming soon</span>';
    if (t.octLink) linkHtml += '<br><a class="map-link" href="' + t.octLink + '">October in Clayton: 538 Riverside Drive &rarr;</a>';
    var tripPopup = '<div class="map-popup"><strong>' + t.n + '</strong><br><span class="map-dates">' + t.d + '</span><br>' +
      '<span class="map-vehicle"><i style="background:' + colors[t.v] + '"></i>' + names[t.v] + '</span>' +
      (t.note ? '<br><span class="map-note">' + t.note + '</span>' : '') + '<br>' + linkHtml + '</div>';
    line.bindPopup(tripPopup, { maxWidth: 260 });
    (t.pins || []).forEach(function (pk) {
      var pt = P[pk];
      if (!pt) return;
      var sl = stopLabels[pk];
      var pinPopup = sl
        ? '<div class="map-popup"><strong>' + sl.t + '</strong><br><span class="map-dates">' + sl.s + '</span><br>' +
          '<span class="map-vehicle"><i style="background:' + colors[t.v] + '"></i>' + t.n + '</span><br>' + linkHtml + '</div>'
        : tripPopup;
      var marker = L.circleMarker(pt, { radius: 7, color: '#fff', weight: 2, fillColor: colors[t.v], fillOpacity: 1 }).addTo(map);
      marker.bindPopup(pinPopup, { maxWidth: 260 });
    });
  });
  L.circleMarker(P.rochester, { radius: 8, color: '#fff', weight: 2.5, fillColor: '#111827', fillOpacity: 1 })
    .addTo(map).bindPopup('<div class="map-popup"><strong>Home &mdash; Rochester, NY</strong><br><span class="map-dates">Starting point for 19,014 road-trip miles</span></div>', { maxWidth: 240 });
  map.fitBounds(bounds, { padding: [18, 18] });
})();
