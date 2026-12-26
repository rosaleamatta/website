// The Legato page's own pieces. The words for all of these are in cases.js.
window.legatoBlocks = (() => {
  const { make, picture } = window.SITE;
  const drawing = (box, inside, className = "") => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("viewBox", box);
    el.setAttribute("aria-hidden", "true");
    if (className) el.setAttribute("class", className);
    el.innerHTML = inside;
    return el;
  };

  /* ---------- small drawings ---------- */
  const icons = {
    leg: `<path d="M64 26v66M64 92h92v74M72 92v74"/><circle class="fill" cx="96" cy="22" r="15"/><path class="thick" d="M96 46v36h66"/><path class="thick" d="M162 82l52 -14"/><path class="faint thick" d="M162 82l6 56"/><path class="go" d="M186 142q34 -14 40 -46M214 102l13 -8 6 14"/>`,
    scale: `<rect x="42" y="40" width="136" height="112" rx="16"/><path class="fill" d="M78 92a32 32 0 0 1 64 0z"/><path d="M110 92l14 -20"/><path d="M66 126h88"/>`,
    pills: `<g transform="rotate(-32 96 88)"><rect x="42" y="66" width="108" height="46" rx="23"/><path class="fill" d="M96 66h31a23 23 0 0 1 0 46h-31z"/></g><circle cx="154" cy="136" r="22"/><path d="M140 146l28 -20"/>`,
    stick: `<path class="thick" d="M84 164V54a24 24 0 0 1 48 0v8"/><path d="M74 166h20"/><path d="M128 78q4 34 0 88M174 78q-2 34 -4 88"/><path class="fill" d="M124 96h54v48h-52q2 -24 -2 -48z"/><circle cx="151" cy="120" r="9"/>`,
    knee: `<path d="M88 22v46q-20 6 -20 24M132 22v46q20 6 20 24"/><path class="fill" d="M66 92q0 24 22 24q12 0 22 -12q10 12 22 12q22 0 22 -24z"/><path class="fill" d="M66 126h88v12h-88z"/><path d="M72 138q14 8 16 42M148 138q-14 8 -16 42"/>`,
    clinic: `<path d="M10 42V12h28v30zM24 17v12M18 23h12M20 42v-7h8v7"/>`,
    home: `<path d="M6 24L24 9l18 15M11 20v22h26V20M20 42V30h8v12"/>`
  };
  const icon = (name) => drawing(name === "clinic" || name === "home" ? "0 0 48 48" : name === "leg" ? "50 0 190 180" : "30 10 160 176", icons[name], "icon");

  /* ---------- the five treatments, with the one we picked shown big ---------- */
  const treatments = (b) => make("ul", "treatments", ...b.treatments.map((t) =>
    make("li", "", icon(t.icon), make("div", "", make("h3", "", t.name), make("p", "", t.text)))));

  /* ---------- a week of rehab, going back and forth between clinic and home ---------- */
  function week(b) {
    const line = drawing("0 0 1 1", "");
    line.removeAttribute("viewBox");
    const spots = b.week.map(([, at]) => make("span", "spot", icon(at)));
    const days = make("ol", "days", ...b.week.map(([day, at], i) => make("li", at, make("b", "", day), spots[i], make("span", "unseen", at === "clinic" ? "at the clinic" : "at home"))));
    const map = make("div", "map", make("span", "lane top", "At the clinic"), make("span", "lane low", "At home"), line, days);
    new ResizeObserver(() => {
      const home = map.getBoundingClientRect();
      line.innerHTML = `<path d="M${spots.map((s) => { const r = s.getBoundingClientRect(); return `${(r.left + r.right) / 2 - home.left} ${(r.top + r.bottom) / 2 - home.top}`; }).join("L")}"/>`;
    }).observe(map);
    const stages = make("ul", "stages", ...b.stages.map((s) => make("li", s.at, make("span", "spot", icon(s.at)), make("h3", "", s.name), make("p", "", s.text))));
    return make("div", "week", map, stages);
  }

  /* ---------- what people wrote down, and what really happened ---------- */
  function diary(b) {
    const { wrote, counted, title, note } = b.diary, across = 8;
    const marks = Array.from({ length: wrote }, (_, i) => {
      const group = Math.floor(i / 5), n = i % 5, x = (group % across) * 58 + 8, y = Math.floor(group / across) * 58 + 8, lean = (i * 7) % 3 - 1;
      return `<path class="${i < counted ? "" : "missing"}" d="${n < 4 ? `M${x + n * 10 + lean} ${y}l${lean} 38` : `M${x - 6} ${y + 30}l44 -20`}"/>`;
    });
    const page = make("figure", "diary", make("h3", "", title), drawing(`0 0 ${across * 58} ${Math.ceil(wrote / 5 / across) * 58}`, marks.join("")),
      make("ul", "key", make("li", "", `${counted} the sensors counted`), make("li", "missing", `${wrote - counted} they didn't`)));
    const person = (i) => `<g transform="translate(${i * 30} 0)"><circle cx="13" cy="9" r="7"/><path d="M3 48V28a10 10 0 0 1 20 0v20z"/></g>`;
    const row = Array.from({ length: 10 }, (_, i) => person(i)).join("");
    const still = make("div", "still", make("h3", "", b.still.title), ...b.still.rows.map((r, i) => {
      const wide = 300 * r.share / 100; // colours in exactly this share of the row of ten people
      return make("div", "", drawing("0 0 300 50", `<clipPath id="part${i}"><rect width="${wide}" height="50"/></clipPath><g class="all">${row}</g><g class="some" clip-path="url(#part${i})">${row}</g>`),
        make("p", "", make("b", "", r.share + "%"), " " + r.when));
    }));
    return make("div", "adherence", make("div", "", page, make("p", "", note)),
      make("div", "", still, make("dl", "also", ...b.also.map((f) => make("div", "", make("dt", "", f.big), make("dd", "", f.small))))));
  }

  /* ---------- the leg you can straighten ---------- */
  function lift(b) {
    const leg = drawing("30 0 400 300", `
      <path class="chair" d="M66 40V152H206V276M78 152V276"/>
      <path class="limb" d="M112 128H232"/>
      <g class="shin"><path class="limb" d="M232 128V250"/><path class="limb" d="M232 252h24"/><rect class="cuff" x="212" y="206" width="40" height="28" rx="5"/></g>
      <circle class="joint" cx="232" cy="128" r="13"/>`, "leg");
    const shin = leg.querySelector(".shin");
    const meter = (name, className) => {
      const number = make("b"), fill = make("i"), row = make("div", "meter " + className, make("span", "", name), number, make("span", "track", fill));
      return { row, set: (v) => { number.textContent = Math.round(v) + "%"; fill.style.width = v / 22 * 100 + "%"; } };
    };
    const weight = meter("A 2.5 kg ankle weight", "weight"), ours = meter("Legato, if it works as planned", "ours");
    const slider = make("input");
    Object.assign(slider, { type: "range", min: 0, max: 60, step: 1, value: 45 });
    slider.setAttribute("aria-label", "Straighten the leg");
    const move = () => {
      const bend = 90 - slider.value, i = Math.min(b.lift.length - 2, Math.floor(slider.value / 15));
      const [a, z] = [b.lift[i], b.lift[i + 1]], part = (a[0] - bend) / (a[0] - z[0]), mix = (n) => a[n] + (z[n] - a[n]) * part;
      const share = mix(2) / mix(1) * 100;
      shin.setAttribute("transform", `rotate(${-slider.value} 232 128)`);
      weight.set(share);
      ours.set(b.target);
      slider.setAttribute("aria-valuetext", `Knee bent ${bend} degrees. The ankle weight takes ${Math.round(share)}% of your strength, Legato ${b.target}%.`);
    };
    slider.oninput = move;
    move();
    return make("figure", "lift",
      make("div", "stand", leg, make("label", "pull", make("span", "", "Bent"), slider, make("span", "", "Straighter"))),
      make("div", "meters", make("h3", "", "How much of your strength it takes"), weight.row, ours.row),
      make("figcaption", "", b.caption));
  }

  /* ---------- inside the shell, with numbers ---------- */
  function circuit(b) {
    const spots = b.parts.map(([x, y], i) => {
      const dot = make("span", "mark", String(i + 1));
      dot.style.left = x + "%";
      dot.style.top = y + "%";
      dot.setAttribute("aria-hidden", "true");
      return dot;
    });
    return make("figure", "circuit", make("div", "plan", picture(b.circuit, b.alt), ...spots),
      make("figcaption", "", make("h3", "", b.caption), make("ol", "", ...b.parts.map(([, , name, what]) => make("li", "", make("b", "", name), what && make("span", "", what))))));
  }

  /* ---------- the app, in the order you'd use it ---------- */
  function app(b, enlarge) {
    const screen = (s) => {
      const open = make("button", "", picture(s.photo, s.alt));
      open.type = "button";
      open.onclick = () => enlarge({ ...s, caption: s.name });
      return make("li", "screen", open, make("div", "", make("h4", "", s.name), make("p", "", s.text)));
    };
    return make("ol", "app", ...b.app.map((part) =>
      make("li", part.screens.length > 1 ? "many" : "one", make("h3", "", part.when), make("ul", "", ...part.screens.map(screen)))));
  }

  const sources = (b) => make("p", "sources", b.sources);

  return { treatments, week, diary, lift, circuit, app, sources };
})();
