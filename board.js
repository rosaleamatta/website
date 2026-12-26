// The projects page: one row for each group in content.js, and strings between projects that have something in common.
(() => {
  const { groups, projects, threads } = window.BOARD;
  const { make, picture, note } = window.SITE;
  const mat = document.getElementById("mat"), tidy = document.getElementById("tidy");
  const SVG = "http://www.w3.org/2000/svg";
  const moved = [], cards = {};
  let dragging = false;

  // Pick something up with the mouse and put it down anywhere on the mat. It snaps back with "Tidy up".
  function loose(el, onMove) {
    let from = null, x = 0, y = 0, far = false;
    const put = (nx, ny) => { x = nx; y = ny; el.style.translate = x || y ? `${x}px ${y}px` : ""; onMove?.(); };
    el.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button) return; // on a touch screen a swipe should scroll the page
      if (event.target.closest(".note") && !el.matches(".note")) return;
      far = false;
      const box = el.getBoundingClientRect(), edge = mat.getBoundingClientRect();
      from = { x: event.clientX - x, y: event.clientY - y, id: event.pointerId, left: x + edge.left - box.left, right: x + edge.right - box.right, top: y + edge.top - box.top, bottom: y + edge.bottom - box.bottom };
    });
    addEventListener("pointermove", (event) => {
      if (!from || event.pointerId !== from.id) return;
      const nx = event.clientX - from.x, ny = event.clientY - from.y;
      if (!far && Math.hypot(nx - x, ny - y) < 5) return;
      far = dragging = true;
      el.classList.add("held");
      put(Math.max(from.left, Math.min(from.right, nx)), Math.max(from.top, Math.min(from.bottom, ny)));
      tidy.hidden = false;
    });
    const drop = () => { if (!from) return; from = null; dragging = false; el.classList.remove("held"); };
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", drop);
    el.addEventListener("click", (event) => { if (far) { event.preventDefault(); far = false; } }, true);
    moved.push(() => put(0, 0));
    return el;
  }

  /* ---------- rows ---------- */
  for (const group of groups) {
    const list = projects.filter((p) => p.group === group.id).sort((a, b) => a.column - b.column);
    if (!list.length) continue;
    const items = list.map((p) => {
      const tile = make("a", "tile", picture(p.image, p.alt), make("strong", "", p.title), make("span", "", p.line));
      if (p.focus) tile.firstChild.style.objectPosition = "50% " + p.focus;
      tile.href = "project.html?p=" + p.id;
      tile.draggable = false;
      const item = make("li", "", tile, p.notes[0] && loose(note(p.notes[0], p.colour)));
      item.style.setProperty("--column", p.column);
      cards[p.id] = { item, tile };
      return loose(item, () => draw());
    });
    const title = make("h2", "", group.name);
    title.id = group.id;
    const row = make("section", "row", make("div", "label", title, make("p", "", list.length + (list.length === 1 ? " project" : " projects"))), make("ul", "", ...items));
    row.setAttribute("aria-labelledby", group.id);
    mat.append(row);
  }

  /* ---------- strings ---------- */
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", "strings");
  svg.setAttribute("aria-hidden", "true");
  mat.append(svg);
  const strings = threads.filter((t) => cards[t.from] && cards[t.to]).map((t, i) => {
    const g = svg.appendChild(document.createElementNS(SVG, "g"));
    const path = g.appendChild(document.createElementNS(SVG, "path"));
    path.setAttribute("pathLength", 1);
    path.style.animationDelay = 150 + i * 110 + "ms";
    const pins = [0, 1].map(() => { const c = g.appendChild(document.createElementNS(SVG, "circle")); c.setAttribute("r", 6.5); return c; });
    const title = (id) => projects.find((p) => p.id === id).title;
    const tape = make("button", "tape", t.label);
    tape.type = "button";
    tape.setAttribute("aria-label", `${title(t.from)} and ${title(t.to)}: ${t.label}`);
    tape.setAttribute("aria-pressed", "false");
    [g, tape].forEach((el) => el.style.setProperty("--c", `var(--${t.colour})`));
    mat.append(tape);
    return { ...t, g, path, pins, tape };
  });

  function box({ item, tile }) {
    const m = mat.getBoundingClientRect(), r = tile.getBoundingClientRect();
    return { l: r.left - m.left, r: r.right - m.left, t: r.top - m.top, b: r.bottom - m.top, w: r.width, h: r.height, x: (r.left + r.right) / 2 - m.left, y: (r.top + r.bottom) / 2 - m.top };
  }
  function draw() {
    if (!svg.getBoundingClientRect().width) return;
    mat.querySelectorAll(".row").forEach((row) => {
      const [label, ul] = row.children, first = ul.firstChild;
      ul.style.setProperty("--line", ul.offsetLeft - label.offsetLeft - label.offsetWidth + first.offsetLeft + "px");
    });
    const phone = matchMedia("(max-width: 760px)").matches, narrow = matchMedia("(max-width: 1000px)").matches;
    const row = (id) => projects.find((p) => p.id === id).group;
    for (const s of strings) {
      [s.g, s.tape].forEach((el) => { el.style.display = phone && s.phone === false ? "none" : ""; });
      let a = box(cards[s.from]), b = box(cards[s.to]);
      let p, q;
      let sag;
      const over = a.b < b.t, under = b.b < a.t, gap = Math.max(a.l, b.l) - Math.min(a.r, b.r);
      if (over || under) { // one above the other: bottom edge to top edge, leaning towards each other
        const lean = Math.abs(b.x - a.x) < 60 ? (a.x < mat.clientWidth / 2 ? -0.2 : 0.2) : Math.sign(b.x - a.x) * 0.2;
        p = { x: a.x + lean * a.w, y: over ? a.b : a.t };
        q = { x: b.x - lean * b.w, y: over ? b.t : b.b };
        sag = 14;
      } else if (gap < 260) { // neighbours: hung between their bottom edges, under the sticky note
        const side = a.x < b.x ? 0.24 : -0.24;
        p = { x: a.x + side * a.w, y: a.b };
        q = { x: b.x - side * b.w, y: b.b };
        sag = 92;
      } else { // far apart: near the top, clear of the sticky note
        const right = a.x < b.x;
        p = { x: right ? a.r : a.l, y: a.t + 34 };
        q = { x: right ? b.l : b.r, y: b.t + 34 };
        sag = 60;
      }
      const c = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + sag };
      s.path.setAttribute("d", `M${p.x} ${p.y}Q${c.x} ${c.y} ${q.x} ${q.y}`);
      [p, q].forEach((end, i) => { s.pins[i].setAttribute("cx", end.x); s.pins[i].setAttribute("cy", end.y); });
      const k = narrow && row(s.from) !== row(s.to) ? (phone ? 0.33 : 0.43) : s.at ?? 0.5, // on narrow screens, clear of the next group's label
         on = (d) => (1 - k) ** 2 * p[d] + 2 * k * (1 - k) * c[d] + k * k * q[d];
      s.tape.style.left = on("x") + "px";
      s.tape.style.top = on("y") + "px";
      const slope = Math.atan2(2 * (1 - k) * (c.y - p.y) + 2 * k * (q.y - c.y), 2 * (1 - k) * (c.x - p.x) + 2 * k * (q.x - c.x)) * 180 / Math.PI;
      s.tape.style.rotate = Math.max(-5, Math.min(5, slope > 90 ? slope - 180 : slope < -90 ? slope + 180 : slope)) + "deg";
    }
  }

  /* ---------- point at something to see what it's tied to ---------- */
  let kept = null;
  function trace(list, also) {
    mat.classList.toggle("tracing", !!list?.length);
    const ids = new Set(also ? [also] : []);
    strings.forEach((s) => {
      const on = !!list?.includes(s);
      [s.g, s.tape].forEach((el) => el.classList.toggle("on", on));
      if (on) ids.add(s.from).add(s.to);
    });
    Object.entries(cards).forEach(([id, c]) => c.item.classList.toggle("on", ids.has(id)));
  }
  const rest = () => { if (!dragging) trace(kept && [kept]); };
  Object.entries(cards).forEach(([id, { tile }]) => {
    const mine = () => { if (!dragging) trace(strings.filter((s) => s.from === id || s.to === id), id); };
    tile.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") mine(); });
    tile.addEventListener("pointerleave", rest);
    tile.addEventListener("focus", () => { if (tile.matches(":focus-visible")) mine(); });
    tile.addEventListener("blur", rest);
  });
  strings.forEach((s) => {
    s.tape.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse" && !dragging) trace([s]); });
    s.tape.addEventListener("pointerleave", rest);
    s.tape.addEventListener("click", () => {
      kept = kept === s ? null : s;
      strings.forEach((x) => x.tape.setAttribute("aria-pressed", String(x === kept)));
      trace(kept && [kept]);
    });
  });

  tidy.onclick = () => { moved.forEach((back) => back()); draw(); tidy.hidden = true; };
  new ResizeObserver(draw).observe(mat);
  draw();
})();
