// The visitor postcard at the end of Rosa's corner: a dot map on the front, the legend on the back.
// Real numbers come from api/visits.js. On your own computer it draws made-up visitors and says so.
(() => {
  const { make, isHome, counted } = window.SITE;
  const spec = window.BOARD.visitors, footer = document.querySelector(".contact");
  if (!spec || !footer) return;

  const DESK = { lat: 19.08, lon: 72.88, country: "IN" }; // Mumbai
  const W = 1000, H = 470, TOP = 40, LEFT = -168, SCALE = W / 350, TALL = 1.16;
  const at = (lat, lon) => [(lon - LEFT) * SCALE, (76 - lat) * SCALE * TALL + TOP];

  // Rough outlines of the land, longitude then latitude.
  const land = [
    [-166,66,-156,71,-140,70,-125,70,-110,68,-95,69,-94,60,-88,57,-82,55,-79,52,-79,60,-77,62,-68,59,-64,59,-60,54,-56,52,-65,49,-61,46,-66,44,-70,43,-74,40,-76,36,-81,31,-80,26,-82,28,-84,30,-90,29,-97,27,-97,21,-94,18,-90,21,-87,21,-88,16,-83,15,-83,10,-78,9,-80,7,-86,11,-94,16,-105,20,-109,26,-113,31,-110,24,-115,30,-118,34,-124,40,-124,48,-132,55,-146,61,-154,58,-164,55,-158,59,-165,62],
    [-55,60,-44,60,-32,68,-20,71,-20,80,-60,80,-70,77,-54,70],
    [-90,74,-80,74,-64,66,-65,62,-76,65,-90,72], [-118,73,-104,73,-102,69,-117,70],
    [-85,22,-75,20,-74,20,-77,22,-82,23], [-74,20,-68,19,-72,18],
    [-77,8,-72,12,-62,11,-52,5,-50,0,-35,-5,-35,-9,-39,-14,-41,-22,-48,-26,-53,-33,-58,-35,-62,-39,-65,-43,-66,-48,-69,-52,-68,-55,-74,-52,-75,-46,-72,-37,-70,-18,-76,-14,-81,-6,-80,0,-78,4],
    [-17,21,-13,28,-9,32,-6,36,10,37,11,33,20,31,25,32,32,31,35,28,39,18,43,12,51,12,48,5,41,-2,40,-11,40,-16,35,-20,35,-24,32,-29,27,-34,18,-34,15,-27,12,-17,13,-9,9,-1,9,4,4,6,-8,4,-13,8,-17,14],
    [44,-16,50,-14,48,-24,45,-26],
    [-9,37,-9,43,-2,44,-1,47,-5,48,2,51,8,54,8,57,11,57,11,54,20,55,24,59,30,60,24,60,21,61,25,65,22,66,17,61,17,57,13,55,11,59,5,59,5,62,14,68,25,71,40,67,33,66,40,64,45,68,60,69,68,68,73,73,87,75,104,77,113,74,140,72,160,70,178,69,178,65,170,60,162,58,162,55,156,51,156,57,163,61,155,59,142,59,135,55,141,53,140,48,135,43,130,42,128,39,129,35,126,35,125,39,121,39,118,39,122,37,119,35,122,30,119,25,114,22,108,21,106,18,109,12,105,9,101,13,100,8,104,1,101,3,98,9,98,16,94,17,91,22,87,21,80,15,80,10,77,8,73,17,72,21,70,21,67,25,57,26,51,30,48,30,50,26,56,25,59,22,55,17,45,13,43,13,39,21,35,28,35,32,36,37,28,36,26,40,29,41,41,41,37,46,30,46,28,43,24,40,23,37,20,40,19,42,13,45,18,40,16,38,12,42,8,44,3,43,0,39,-5,36],
    [-5,50,1,51,1,53,-2,56,-3,58,-6,57,-3,54,-5,52], [-10,52,-6,52,-6,55,-9,55], [-24,66,-14,66,-14,64,-22,64],
    [80,9,82,7,80,6], [130,31,132,34,136,34,140,35,141,39,141,42,145,43,142,45,140,42,140,38,136,36,131,34],
    [120,25,122,25,121,22], [120,18,122,18,124,13,126,7,122,7,122,11,120,14],
    [95,5,98,4,104,-2,106,-6,102,-4], [105,-6,114,-7,114,-9,106,-8], [109,2,115,5,119,5,117,0,116,-4,110,-2],
    [120,1,125,1,121,-1,123,-5,120,-5], [131,-1,138,-2,147,-6,150,-10,143,-9,138,-8,133,-4],
    [114,-22,122,-18,129,-15,132,-11,136,-12,136,-15,140,-17,142,-11,146,-19,153,-26,153,-31,150,-37,145,-39,138,-35,131,-31,124,-33,115,-35,113,-26], [145,-41,148,-41,147,-43],
    [173,-35,178,-38,175,-41,173,-39], [173,-41,174,-42,168,-47,167,-45]
  ];
  const inside = (x, y, p) => {
    let yes = false;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2)
      if ((p[i + 1] > y) !== (p[j + 1] > y) && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) yes = !yes;
    return yes;
  };

  const BLUE = "#1f8fd0", BLACK = "#4a4340", PINK = "#e2456b", GAP = 17, STEP = 3.6;

  // Everything is drawn with a slightly shaky pen.
  function ring(x, y, r, colour, seed, extra = "") {
    let d = "";
    for (let i = 0; i <= 41; i++) {
      const a = (i / 40) * Math.PI * 2 + seed, far = r + Math.sin(a * 2 + seed * 3) * 0.45 + Math.sin(a * 3 + seed) * 0.35 + (i / 40) * 0.5;
      d += (i ? "L" : "M") + (x + Math.cos(a) * far).toFixed(1) + " " + (y + Math.sin(a) * far).toFixed(1);
    }
    return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="1.15" stroke-linecap="round" ${extra}/>`;
  }
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#fffaf0" stroke="#2a1712" stroke-width="1"/>`;
  const rings = (x, y, many, colour) => Array.from({ length: many }, (_, i) => ring(x, y, 5 + i * STEP, colour, x + y + i * 1.7)).join("") + dot(x, y);
  function hatch(x, y, w, h) {
    let d = `M${x} ${y}l${w} 1l-1 ${h}l${1 - w} -1z`;
    for (let i = 4; i < w + h; i += 4) d += `M${x + Math.min(i, w)} ${y + Math.max(0, i - w)}L${x + Math.max(0, i - h)} ${y + Math.min(i, h)}`;
    return `<path d="${d}" fill="none" stroke="${PINK}" stroke-width="1.1" stroke-linecap="round"/>`;
  }

  const namer = new Intl.DisplayNames(["en"], { type: "region" });
  const country = (code) => { try { return namer.of(code); } catch { return code; } };
  const people = (n) => n.toLocaleString("en-IN") + (n === 1 ? " person" : " people");
  const safe = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const named = (p) => p.city || country(p.country);

  // Cities that share a dot are drawn together.
  function spots(places) {
    const all = new Map();
    for (const p of places) {
      if (p.lat === null) continue;
      const [x, y] = at(p.lat, p.lon), col = Math.round(x / GAP), row = Math.round(y / GAP), key = col + " " + row;
      const spot = all.get(key) || { x: col * GAP, y: row * GAP, people: 0, home: 0, you: false, places: [] };
      spot.people += p.people; spot.you ||= Boolean(p.you); spot.places.push(p);
      if (p.country === DESK.country) spot.home += p.people;
      all.set(key, spot);
    }
    return [...all.values()].sort((a, b) => b.people - a.people);
  }
  // One ring is one person, until the busiest dot would need more than twelve.
  const perRing = (all) => { const most = Math.max(1, ...all.map((s) => s.people)); for (let ten = 1; ; ten *= 10) for (const n of [1, 2, 5]) if (most / (n * ten) <= 12) return n * ten; };

  function map(all, each) {
    let dots = "", drawn = "", you = "";
    const taken = new Set(all.map((s) => s.x + " " + s.y));
    for (let y = GAP; y < H; y += GAP) for (let x = GAP; x < W; x += GAP) {
      const lon = x / SCALE + LEFT, lat = 76 - (y - TOP) / (SCALE * TALL);
      if (!taken.has(x + " " + y) && land.some((p) => inside(lon, lat, p))) dots += dot(x, y);
    }
    for (const s of all) {
      const many = Math.ceil(s.people / each), where = [...s.places].sort((a, b) => b.people - a.people).map(named);
      const name = safe((where.length > 1 ? where.slice(0, -1).join(", ") + " and " : "") + where.at(-1) + ": " + people(s.people));
      if (s.you) you = hatch(s.x - 8, s.y - 8, 16, 16);
      drawn += `<g class="spot" data-name="${name}"><title>${name}</title><circle cx="${s.x}" cy="${s.y}" r="${5 + many * STEP}" fill="transparent"/>${rings(s.x, s.y, many, s.home > s.people / 2 ? BLUE : BLACK)}</g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dot map of visitors, with rings around their cities. The full list is below.">${dots}${you}${drawn}</svg>`;
  }

  const row = (inner, text) => {
    const key = make("span", "key");
    key.innerHTML = `<svg viewBox="0 0 60 44" aria-hidden="true">${inner}</svg>`;
    return make("li", "", key, make("span", "", text));
  };

  function draw(places, made) {
    const total = places.reduce((sum, p) => sum + p.people, 0);
    if (!total) return;
    const all = spots(places), each = perRing(all), you = places.find((p) => p.you);
    const countries = new Set(places.map((p) => p.country)).size, cities = places.filter((p) => p.city).length;
    const chart = make("div", "chart"), pointed = make("p", "pointed", "Tap the rings to see the city.");
    chart.innerHTML = map(all, each);
    chart.tabIndex = 0;
    const tell = (e) => { const s = e.target.closest(".spot"); if (s) pointed.textContent = s.dataset.name; };
    chart.addEventListener("pointerover", tell);
    chart.addEventListener("click", tell);

    const stamp = make("div", "stamp", window.mini("hi", "head"));
    const back = make("div", "postcard back",
      make("div", "legend",
        make("h3", "", "The data:"), make("p", "", "Everyone who has opened this website, and the city they opened it from."),
        make("h3", "", "Legend"), make("ul", "",
          row(rings(30, 22, 4, BLUE), each === 1 ? "One ring is one person. The first one is in the centre" : `One ring is up to ${each.toLocaleString("en-IN")} people. The first ones are in the centre`),
          row(rings(30, 22, 2, BLUE), "Visiting from India, like me"),
          row(rings(30, 22, 2, BLACK), "Visiting from anywhere else"),
          you ? row(hatch(20, 12, 20, 20) + dot(30, 22), "You're here") : null)),
      make("div", "address", stamp,
        make("p", "", make("small", "", "From:"), "Rosalea Matta", make("br"), "Mumbai, India"),
        make("p", "to", make("small", "", "To:"), "You", you ? make("br") : null, you ? [you.city, country(you.country)].filter(Boolean).join(", ") : null)));
    const list = make("details", "list", make("summary", "", "See it as a list"), make("ul", "",
      ...[...places].sort((a, b) => b.people - a.people).map((p) => make("li", "", [p.city, country(p.country)].filter(Boolean).join(", ") + ": " + people(p.people)))));
    const section = make("section", "visitors",
      make("h2", "", spec.title),
      make("p", "tally", `${people(total)} so far, from ${cities ? cities + (cities === 1 ? " city" : " cities") + " in " : ""}${countries} ${countries === 1 ? "country" : "countries"}.`),
      made ? make("p", "todo", "Preview only: these visitors are made up. Real ones start once the site is live and the counter is connected.") : null,
      make("div", "postcard front", chart, pointed), back,
      make("p", "fine", spec.promise), list);
    footer.before(section);
    if (chart.scrollWidth > chart.clientWidth) chart.scrollLeft = (at(DESK.lat, DESK.lon)[0] / W) * chart.scrollWidth - chart.clientWidth / 2;
  }

  if (isHome) {
    draw([["IN", "Mumbai", 19.1, 72.9, 9, true], ["IN", "Pune", 18.5, 73.9, 2], ["IN", "Chandigarh", 30.7, 76.8, 6], ["IN", "Goa", 15.5, 73.8, 4], ["IN", "Bengaluru", 13, 77.6, 4], ["IN", "Kolkata", 22.6, 88.4, 2],
      ["AE", "Dubai", 25.2, 55.3, 2], ["SG", "Singapore", 1.3, 103.8, 3], ["JP", "Tokyo", 35.7, 139.7, 1], ["AU", "Melbourne", -37.8, 145, 2], ["GB", "London", 51.5, -0.1, 5], ["DE", "Berlin", 52.5, 13.4, 2], ["IT", "Milan", 45.5, 9.2, 3],
      ["US", "New York", 40.7, -74, 6], ["US", "San Francisco", 37.8, -122.4, 3], ["BR", "São Paulo", -23.5, -46.6, 1], ["KE", "Nairobi", -1.3, 36.8, 1]]
      .map(([country, city, lat, lon, people, you]) => ({ country, city, lat, lon, people, you })), true);
  } else {
    // Until the counter is connected this stays off the page.
    counted.then(() => fetch("/api/visits")).then((r) => r.ok ? r.json() : null).then((all) => { if (all) draw(all.places, false); }).catch(() => {});
  }
})();
