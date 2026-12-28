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
    rochester: [43.1526, -77.5850],
 cw000:[43.44871,-76.50421], cw001:[43.44191,-76.49130], cw002:[43.43670,-76.48727], cw003:[43.41654,-76.47914], cw004:[43.41036,-76.47553], cw005:[43.40285,-76.47454], cw006:[43.39325,-76.46822], cw007:[43.38912,-76.46073], cw008:[43.38558,-76.45706], cw009:[43.38197,-76.45103], cw010:[43.37241,-76.44336], cw011:[43.36444,-76.43076], cw012:[43.34392,-76.42690], cw013:[43.34178,-76.42557], cw014:[43.33790,-76.41765], cw015:[43.33622,-76.41660], cw016:[43.32811,-76.41957], cw017:[43.31966,-76.41742], cw018:[43.31141,-76.41164], cw019:[43.31061,-76.40675], cw020:[43.30692,-76.40031], cw021:[43.30036,-76.39118], cw022:[43.29706,-76.38873], cw023:[43.29354,-76.38814], cw024:[43.28881,-76.39011], cw025:[43.28416,-76.38860], cw026:[43.27754,-76.38843], cw027:[43.26192,-76.37075], cw028:[43.26066,-76.36319], cw029:[43.25944,-76.36139], cw030:[43.24806,-76.35081], cw031:[43.24607,-76.33929], cw032:[43.24303,-76.33382], cw033:[43.23716,-76.32729], cw034:[43.23144,-76.32305], cw035:[43.22973,-76.31614], cw036:[43.23108,-76.30695], cw037:[43.22290,-76.29632], cw038:[43.21884,-76.28917], cw039:[43.21605,-76.28749], cw040:[43.21094,-76.28684], cw041:[43.20756,-76.28342], cw042:[43.20131,-76.28039], cw043:[43.19748,-76.28287], cw044:[43.19538,-76.28269], cw045:[43.19351,-76.27962], cw046:[43.18925,-76.27626], cw047:[43.18548,-76.27899], cw048:[43.18188,-76.27716], cw049:[43.17914,-76.27820], cw050:[43.17620,-76.27759], cw051:[43.17338,-76.26986], cw052:[43.16944,-76.26809], cw053:[43.16715,-76.26481], cw054:[43.16339,-76.25657], cw055:[43.16278,-76.25235], cw056:[43.16058,-76.24681], cw057:[43.15091,-76.23779], cw058:[43.14740,-76.23676], cw059:[43.14198,-76.23929], cw060:[43.13835,-76.23771], cw061:[43.13585,-76.23953], cw062:[43.13041,-76.24685], cw063:[43.13032,-76.25307], cw064:[43.12411,-76.26131], cw065:[43.12291,-76.26534], cw066:[43.12501,-76.27209], cw067:[43.12379,-76.27535], cw068:[43.12394,-76.27819], cw069:[43.12842,-76.28660], cw070:[43.13467,-76.29415], cw071:[43.13922,-76.29748], cw072:[43.14217,-76.30444], cw073:[43.14120,-76.30650], cw074:[43.14167,-76.31011], cw075:[43.14822,-76.31514], cw076:[43.14864,-76.32029], cw077:[43.14979,-76.32267], cw078:[43.15523,-76.32793], cw079:[43.15609,-76.33502], cw080:[43.16100,-76.34476], cw081:[43.16227,-76.36084], cw082:[43.16089,-76.36458], cw083:[43.16101,-76.36881], cw084:[43.15983,-76.37179], cw085:[43.15888,-76.38191], cw086:[43.15986,-76.38809], cw087:[43.16246,-76.39084], cw088:[43.16330,-76.39326], cw089:[43.16187,-76.39943], cw090:[43.16190,-76.40324], cw091:[43.16493,-76.40612], cw092:[43.16546,-76.40873], cw093:[43.16381,-76.41204], cw094:[43.15911,-76.41522], cw095:[43.15723,-76.42028], cw096:[43.15191,-76.42826], cw097:[43.14508,-76.43139], cw098:[43.14048,-76.43607], cw099:[43.13124,-76.43890], cw100:[43.12463,-76.43684], cw101:[43.11613,-76.43873], cw102:[43.10264,-76.42354], cw103:[43.10114,-76.42279], cw104:[43.09764,-76.42458], cw105:[43.09606,-76.43217], cw106:[43.09634,-76.43577], cw107:[43.10349,-76.44433], cw108:[43.10462,-76.44912], cw109:[43.11120,-76.45697], cw110:[43.11001,-76.46367], cw111:[43.10385,-76.47528], cw112:[43.10653,-76.48582], cw113:[43.10628,-76.49065], cw114:[43.10333,-76.49666], cw115:[43.10149,-76.49843], cw116:[43.08852,-76.50165], cw117:[43.08178,-76.50630], cw118:[43.07776,-76.51140], cw119:[43.07080,-76.52586], cw120:[43.07173,-76.53320], cw121:[43.07077,-76.55920], cw122:[43.07725,-76.56516], cw123:[43.07848,-76.56788], cw124:[43.07772,-76.57373], cw125:[43.07805,-76.58174], cw126:[43.07657,-76.58713], cw127:[43.07552,-76.59862], cw128:[43.07325,-76.60647], cw129:[43.07319,-76.61259], cw130:[43.08011,-76.63844], cw131:[43.07937,-76.64472], cw132:[43.07523,-76.65399], cw133:[43.05986,-76.68165], cw134:[43.05781,-76.69763], cw135:[43.05429,-76.70313], cw136:[43.04850,-76.71055], cw137:[43.03621,-76.71850], cw138:[43.03195,-76.71846], cw139:[43.01946,-76.71131], cw140:[43.01494,-76.71340], cw141:[43.01077,-76.71932], cw142:[43.00778,-76.72176], cw143:[43.00514,-76.72725], cw144:[42.99870,-76.75623], cw145:[42.99956,-76.76928], cw146:[43.00747,-76.77919], cw147:[43.01531,-76.79207], cw148:[43.02438,-76.80228], cw149:[43.03119,-76.81236], cw150:[43.04919,-76.83279], cw151:[43.06489,-76.84155], cw152:[43.06796,-76.85229], cw153:[43.07960,-76.86652], cw154:[43.08706,-76.89275], cw155:[43.08540,-76.89828], cw156:[43.07130,-76.92334], cw157:[43.06797,-76.92570], cw158:[43.03947,-76.93599], cw159:[43.03331,-76.94609], cw160:[43.03146,-76.95090], cw161:[43.03265,-76.95579], cw162:[43.03919,-76.95921], cw163:[43.04685,-76.97255], cw164:[43.05815,-76.97995], cw165:[43.06013,-76.98295], cw166:[43.06104,-76.99155], cw167:[43.06306,-77.00012], cw168:[43.06055,-77.01177], cw169:[43.06068,-77.01528], cw170:[43.06462,-77.02379], cw171:[43.06806,-77.02829], cw172:[43.06923,-77.03233], cw173:[43.06850,-77.03783], cw174:[43.06101,-77.05566], cw175:[43.05601,-77.06117], cw176:[43.05038,-77.07504], cw177:[43.04660,-77.07982], cw178:[43.04770,-77.09130], cw179:[43.04706,-77.10415], cw180:[43.04967,-77.11518], cw181:[43.04974,-77.12145], cw182:[43.05254,-77.12822], cw183:[43.05183,-77.13105], cw184:[43.04293,-77.14357], cw185:[43.04117,-77.14857], cw186:[43.04029,-77.15947], cw187:[43.04448,-77.16547], cw188:[43.06259,-77.17577], cw189:[43.06496,-77.17789], cw190:[43.06610,-77.18049], cw191:[43.06602,-77.18538], cw192:[43.06314,-77.19790], cw193:[43.06308,-77.21181], cw194:[43.06745,-77.23108], cw195:[43.06482,-77.25339], cw196:[43.06166,-77.26676], cw197:[43.06236,-77.27007], cw198:[43.06775,-77.27782], cw199:[43.06960,-77.28228], cw200:[43.07828,-77.32729], cw201:[43.07852,-77.33304], cw202:[43.07460,-77.36814], cw203:[43.09012,-77.40851], cw204:[43.09139,-77.42282], cw205:[43.10351,-77.44464], cw206:[43.10457,-77.44820], cw207:[43.10319,-77.45365], cw208:[43.10158,-77.45560], cw209:[43.08841,-77.45569], cw210:[43.08411,-77.45925], cw211:[43.07965,-77.46037], cw212:[43.06550,-77.47073], cw213:[43.06354,-77.47347], cw214:[43.06277,-77.47680], cw215:[43.06295,-77.48256], cw216:[43.06546,-77.48719], cw217:[43.07512,-77.49474], cw218:[43.08250,-77.50565],
 stateCollege: [40.7934, -77.8600], hickory: [35.7345, -81.3445],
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
    { n: 'Clayton &amp; Thousand Islands Runs', d: 'Jun\u2013Aug &amp; Oct 26\u201328, 2026', v: 'myp24', pts: ['rochester','clayton','rochester'],
      pins: ['clayton'], link: 'boat-story.html',
      note: 'Summer boat runs, 4th of July fireworks, and an October trip to meet Hayes Danforth.', octLink: 'clayton-october.html' },
    { n: 'Boat Season &amp; Erie Canal', d: 'June 2 \u2013 September 19, 2026', v: 'boat',
      pts: ['clayton','west1','west2','west3','west4','west5','jolly','east1','east2','east3','east4','east5','east6','clayton','boldt','clayton','capeVincent','cv2','sackets','sk2','sk3','oswego','cw000','cw001','cw002','cw003','cw004','cw005','cw006','cw007','cw008','cw009','cw010','cw011','cw012','cw013','cw014','cw015','cw016','cw017','cw018','cw019','cw020','cw021','cw022','cw023','cw024','cw025','cw026','cw027','cw028','cw029','cw030','cw031','cw032','cw033','cw034','cw035','cw036','cw037','cw038','cw039','cw040','cw041','cw042','cw043','cw044','cw045','cw046','cw047','cw048','cw049','cw050','cw051','cw052','cw053','cw054','cw055','cw056','cw057','cw058','cw059','cw060','cw061','cw062','cw063','cw064','cw065','cw066','cw067','cw068','cw069','cw070','cw071','cw072','cw073','cw074','cw075','cw076','cw077','cw078','cw079','cw080','cw081','cw082','cw083','cw084','cw085','cw086','cw087','cw088','cw089','cw090','cw091','cw092','cw093','cw094','cw095','cw096','cw097','cw098','cw099','cw100','cw101','cw102','cw103','cw104','cw105','cw106','cw107','cw108','cw109','cw110','cw111','cw112','cw113','cw114','cw115','cw116','cw117','cw118','cw119','cw120','cw121','cw122','cw123','cw124','cw125','cw126','cw127','cw128','cw129','cw130','cw131','cw132','cw133','cw134','cw135','cw136','cw137','cw138','cw139','cw140','cw141','cw142','cw143','cw144','cw145','cw146','cw147','cw148','cw149','cw150','cw151','cw152','cw153','cw154','cw155','cw156','cw157','cw158','cw159','cw160','cw161','cw162','cw163','cw164','cw165','cw166','cw167','cw168','cw169','cw170','cw171','cw172','cw173','cw174','cw175','cw176','cw177','cw178','cw179','cw180','cw181','cw182','cw183','cw184','cw185','cw186','cw187','cw188','cw189','cw190','cw191','cw192','cw193','cw194','cw195','cw196','cw197','cw198','cw199','cw200','cw201','cw202','cw203','cw204','cw205','cw206','cw207','cw208','cw209','cw210','cw211','cw212','cw213','cw214','cw215','cw216','cw217','cw218','pittsford'],
      pins: ['jolly','boldt','capeVincent','sackets','oswego','phoenix','pittsford'], link: 'boat-story.html',
      note: 'Clayton and the Thousand Islands, Jolly Island, Boldt Castle, and the Clayton-to-Pittsford canal run.' },
    { n: 'Charleston Trip: Annie &amp; Max\u2019s Wedding', d: 'July 21\u201326, 2026', v: 'myp', pts: ['rochester','stateCollege','charleston','rochester'],
      pins: ['charleston'], link: 'charleston.html' },
    { n: 'Jamestown, NY: Lucille Ball Museum', d: 'October 11, 2026', v: 'myp', pts: ['rochester','jamestown','rochester'],
      pins: ['jamestown'], link: 'jamestown.html' },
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
