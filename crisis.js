// The Crisis page's own pieces. The words for all of these are in cases.js.
window.crisisBlocks = (() => {
  const { make, picture } = window.SITE;
  const button = (className, ...inside) => { const b = make("button", className, ...inside); b.type = "button"; return b; };
  const style = (el, values) => { Object.entries(values).forEach(([k, v]) => el.style.setProperty(k, v)); return el; };
  const press = (all, on) => all.forEach((b) => b.setAttribute("aria-pressed", String(b === on)));

  /* ---------- three real fires ---------- */
  const fires = (b) => make("ul", "fires", ...b.fires.map((f) => make("li", "",
    make("h3", "", f.place), make("p", "when", f.when), make("b", "", f.big), make("p", "unit", f.unit), make("p", "", f.small))));

  /* ---------- who is affected: rings around the fire ---------- */
  function people(b) {
    const name = make("h3"), list = make("dl"), panel = make("div", "who", name, list);
    panel.setAttribute("aria-live", "polite");
    const near = b.people.filter((p) => p.near), far = b.people.filter((p) => !p.near);
    const place = (p) => {
      const i = p.near ? near.indexOf(p) : far.indexOf(p);
      const angle = (p.near ? -135 + i * 90 : 180 + i * 90) * Math.PI / 180, r = p.near ? 25.5 : 40.5;
      return { left: 50 + r * Math.cos(angle) + "%", top: 50 + r * Math.sin(angle) + "%" };
    };
    const dots = b.people.map((p) => {
      const dot = style(button(p.near ? "near" : "far", p.name), place(p));
      dot.onclick = () => {
        press(dots, dot);
        name.textContent = p.name;
        list.replaceChildren(...p.who.map(([who, what]) => make("div", "", make("dt", "", who), make("dd", "", what))));
      };
      return dot;
    });
    const rings = make("div", "rings", make("span", "burst"), make("span", "fire", "Fire"), ...dots);
    dots[1].click();
    return make("div", "people", rings, panel);
  }

  /* ---------- the wicked problem, mapped ---------- */
  function web(b) {
    const SVG = "http://www.w3.org/2000/svg";
    const lines = document.createElementNS(SVG, "svg");
    lines.setAttribute("aria-hidden", "true");
    const core = make("p", "core", b.web.core);
    const branches = b.web.problems.map((p) => {
      const name = button("problem", p.name);
      name.setAttribute("aria-pressed", "false");
      const parts = p.parts.map(([part, effect]) => make("li", "", make("b", "", part), make("span", "", effect)));
      return Object.assign(style(make("li", "branch", name, make("ul", "", ...parts)), { "--c": `var(--${p.colour})` }), { problem: name, parts });
    });
    const map = make("div", "web", lines, make("ul", "left", ...branches.slice(0, 3)), core, make("ul", "right", ...branches.slice(3)));
    branches.forEach((branch) => branch.problem.onclick = () => {
      const on = branch.problem.getAttribute("aria-pressed") !== "true";
      map.classList.toggle("picked-one", on);
      branches.forEach((x) => { const me = on && x === branch; x.classList.toggle("on", me); x.problem.setAttribute("aria-pressed", String(me)); });
      draw();
    });
    function draw() {
      const home = map.getBoundingClientRect();
      if (!home.width || getComputedStyle(core).position === "static" && getComputedStyle(map).display === "block") { lines.innerHTML = ""; return; }
      const at = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - home.left, r: r.right - home.left, y: (r.top + r.bottom) / 2 - home.top, t: r.top - home.top, b: r.bottom - home.top }; };
      const curve = (x1, y1, x2, y2, on) => `<path class="${on ? "on" : ""}" d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/>`;
      const c = at(core);
      lines.innerHTML = branches.map((branch, i) => {
        const left = i < 3, p = at(branch.problem), on = branch.classList.contains("on");
        return curve(left ? c.l : c.r, c.y + (i % 3 - 1) * 18, left ? p.r : p.l, p.y, on) +
          branch.parts.map((el) => { const s = at(el); return curve(left ? p.l : p.r, p.y, left ? s.r : s.l, s.y, on); }).join("");
      }).join("");
    }
    new ResizeObserver(draw).observe(map);
    return map;
  }

  /* ---------- real life next to the rule it became ---------- */
  const rules = (b) => make("div", "rules", make("p", "top", make("span", "", "In real life"), make("span", "", "In the game")),
    make("ul", "", ...b.rules.map(([real, rule]) => make("li", "", make("span", "", real), make("b", "", rule)))));

  /* ---------- the table, with numbered pins ---------- */
  function table(b) {
    const { photo, alt, pins } = b.table;
    const marks = pins.map((p, i) => { const m = style(button("pin", String(i + 1)), { left: p.x + "%", top: p.y + "%" }); m.setAttribute("aria-label", p.big); return m; });
    const rows = pins.map((p, i) => { const r = button("", make("i", "", String(i + 1)), make("span", "", make("b", "", p.big), p.small)); return r; });
    const pick = (n) => { press(marks, marks[n]); press(rows, rows[n]); };
    [marks, rows].forEach((set) => set.forEach((el, n) => { el.onclick = () => pick(n); el.onpointerenter = (e) => { if (e.pointerType === "mouse") pick(n); }; }));
    pick(0);
    return make("div", "table", make("div", "shot", picture(photo, alt), ...marks), make("ol", "", ...rows.map((r) => make("li", "", r))));
  }

  /* ---------- things that turn over ---------- */
  function turner(className, front, back, label) {
    const face = make("span", "faces", front, back);
    const card = button("turner " + className, face);
    front.classList.add("face"); back.classList.add("face", "back");
    const set = (over) => {
      card.setAttribute("aria-pressed", String(over));
      card.setAttribute("aria-label", over ? label.back : label.front);
    };
    set(false);
    card.onclick = () => set(card.getAttribute("aria-pressed") !== "true");
    return card;
  }
  const cards = (b) => make("ul", "deck", ...b.cards.map((c) => make("li", "",
    turner("play", picture(c.front, ""), picture(c.back, ""), { front: c.name + ". Turn it over", back: c.backAlt }),
    make("h3", "", c.name), make("p", "", c.small))));
  const screens = (b) => make("ul", "screens", ...b.screens.map((s) => {
    const front = make("span", "", picture("crisis-logo.png", ""), make("b", "", s.name));
    const back = make("span", "", make("b", "", "What you want"), make("span", "", s.want), make("b", "", "What only you can do"), make("span", "", s.power));
    return style(make("li", "", turner("screen", front, back, { front: s.name + ". Turn it around", back: `${s.name}. ${s.want} ${s.power}` })), { "--front": s.front, "--back": s.back, "--text": s.ink });
  }));

  /* ---------- the five games ---------- */
  const games = (b) => make("ol", "games", ...b.games.map((g, i) => {
    const says = make("div", "says", ...g.says.map((text, n) => make("blockquote", "", make("p", "", "“" + text + "”"), g.means?.[n] && make("small", "", g.means[n]))));
    const text = make("div", "", make("p", "count", "Game " + (i + 1)), make("h3", "", g.title), make("p", "", g.text));
    if (g.photo) text.append(says);
    return make("li", g.photo ? "" : "no-photo", g.photo ? picture(g.photo, g.alt) : null, text, g.photo ? null : says);
  }));

  /* ---------- grouped insights, linked to the big problems by dots ---------- */
  function insights(b) {
    const { links, list } = b.insights, tilts = [-1.2, 0.8, -0.5, 1, -0.9, 0.6];
    const cards = list.map((n, i) => {
      const dots = make("span", "dots-row", ...n.from.map((k) => { const d = style(make("i"), { "--c": links[k][1] }); d.title = links[k][0]; return d; }));
      const card = style(make("li", "", make("b", "", n.big), make("p", "", n.small), dots), { "--tilt": tilts[i % 6] + "deg" });
      card.from = n.from;
      return card;
    });
    const picks = Object.entries(links).map(([key, [name, colour]]) => {
      const pick = style(button("", make("i"), name), { "--c": colour });
      pick.setAttribute("aria-pressed", "false");
      pick.onclick = () => {
        const on = pick.getAttribute("aria-pressed") !== "true";
        press(picks, on ? pick : null);
        cards.forEach((c) => c.classList.toggle("dim", on && !c.from.includes(key)));
      };
      return pick;
    });
    return make("div", "insights", make("div", "picks", ...picks), make("ul", "", ...cards));
  }

  /* ---------- if this, then that, so do this ---------- */
  const means = (b) => make("ol", "means", ...b.means.map(([cause, effect, act]) => make("li", "", make("p", "", make("b", "", cause + ","), " " + effect + "."), make("p", "act", act))));

  const guide = (b) => make("div", "guide", make("div", "cover-page", make("span", "burst"), make("strong", "", b.guide.cover), make("span", "", b.guide.by)),
    ...b.guide.rules.map((text) => make("p", "", text)));

  return { fires, people, web, rules, table, cards, screens, games, insights, means, guide };
})();
