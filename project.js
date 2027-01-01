(() => {
  const { projects } = window.BOARD;
  const { make, picture, words, isTodo, note } = window.SITE;
  const page = document.getElementById("page"), closer = document.getElementById("closer");
  const project = projects.find((p) => p.id === new URLSearchParams(location.search).get("p")) || projects[0];
  const study = window.SITE.tidy(window.caseFor(project));
  const tilts = [-1.4, 1.1, -0.6, 1.6];
  document.body.classList.toggle("plain", !!study.plain);
  document.title = project.title + ", Rosalea Matta";

  /* ---------- pictures ---------- */
  function print(item, i = 0) {
    const figure = make("figure", "print");
    figure.style.setProperty("--tilt", tilts[i % tilts.length] + "deg");
    if (isTodo(item.photo)) {
      figure.classList.add("empty");
      figure.append(make("div", "blank", words(item.photo)));
    } else {
      const open = make("button", "", picture(item.photo, item.alt || item.caption));
      open.type = "button";
      open.onclick = () => enlarge(item);
      figure.append(open);
    }
    if (item.caption) figure.append(make("figcaption", "", item.caption));
    return figure;
  }
  function enlarge(item) {
    const shut = make("button", "pill", "Close");
    shut.type = "button";
    shut.onclick = () => closer.close();
    closer.replaceChildren(picture(item.photo, item.alt || item.caption), make("p", "", item.caption), shut);
    closer.showModal();
  }
  closer.addEventListener("click", (event) => { if (event.target === closer) closer.close(); });

  /* ---------- the turning 3D model ---------- */
  function spinner(spec) {
    const still = picture(spec.still, spec.alt);
    const stage = make("div", "stage", still);
    const play = make("button", "turn", "Pause");
    play.type = "button";
    play.hidden = true;
    stage.append(play);
    const name = make("p", "picked", spec.colours[0][0]);
    name.setAttribute("aria-live", "polite");
    const dots = spec.colours.map(([label, ...paint], i) => {
      const dot = make("button", "dot");
      dot.type = "button";
      dot.title = label;
      dot.setAttribute("aria-label", label);
      dot.setAttribute("aria-pressed", String(i === 0));
      ["--lid", "--bin", "--slider"].forEach((part, n) => dot.style.setProperty(part, paint[n]));
      return dot;
    });
    const tray = make("div", "tray", make("div", "dots", ...dots), name);
    tray.hidden = true;
    const figure = make("figure", "model", stage, tray, spec.caption && make("figcaption", "", spec.caption));

    const near = new IntersectionObserver(async ([seen]) => {
      if (!seen.isIntersecting) return;
      near.disconnect();
      try {
        const model = await (await import("./model.js")).show(stage, spec);
        still.remove();
        play.hidden = tray.hidden = false;
        let on = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        const turn = () => { model.turn(on); play.textContent = on ? "Pause" : "Turn"; };
        turn();
        play.onclick = () => { on = !on; turn(); };
        dots.forEach((dot, i) => dot.onclick = () => {
          model.paint(spec.colours[i]);
          name.textContent = spec.colours[i][0];
          dots.forEach((d) => d.setAttribute("aria-pressed", String(d === dot)));
        });
      } catch (error) {
        console.warn("The 3D model couldn't load, so the still picture stays.", error);
      }
    }, { rootMargin: "600px" });
    near.observe(stage);
    return figure;
  }

  /* ---------- a drawn story, joined by one line ---------- */
  function scenes(list) {
    const SVG = "http://www.w3.org/2000/svg";
    const thread = document.createElementNS(SVG, "svg");
    thread.setAttribute("aria-hidden", "true");
    const items = list.map((s) => {
      const img = picture(s.photo, s.alt);
      // Every drawing keeps its own size, so the people stay the same scale.
      img.onload = () => { img.style.setProperty("--w", img.naturalWidth / 620); draw(); };
      return make("li", "", make("div", "drawing", img), make("p", "", words(s.text)));
    });
    items.forEach((item, i) => item.style.gridRow = `${i + 1} / span 2`); // each scene starts half a step lower
    const story = make("ol", "scenes", ...items);
    const wrap = make("div", "scenes-wrap", thread, story);
    function draw() {
      const home = wrap.getBoundingClientRect();
      if (!home.width) return;
      const box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - home.left, r: r.right - home.left, t: r.top - home.top, b: r.bottom - home.top }; };
      const narrow = getComputedStyle(story).getPropertyValue("--narrow").trim() === "1";
      const lines = [];
      items.slice(1).forEach((item, i) => {
        const from = box(items[i].querySelector("img")), words = box(items[i].querySelector("p")), to = box(item.querySelector("img"));
        const x = (to.l + to.r) / 2, y = to.t - 20;
        let start, bend;
        if (narrow) { // straight down the page, swaying from side to side
          start = [(from.l + from.r) / 2, from.b + 14];
          const mid = (start[1] + y) / 2;
          bend = `${start[0]} ${mid + 12} ${x} ${mid - 12}`;
        } else if (i % 2 === 0) { // left to right: leaves after the words
          start = [words.r + 14, (words.t + words.b) / 2];
          bend = `${start[0] + (x - start[0]) * 0.55} ${start[1] - 6} ${x} ${start[1] - 6}`;
        } else { // right to left: leaves from the drawing
          start = [from.l - 20, Math.min(from.t + (from.b - from.t) * 0.72, y - 56)];
          bend = `${start[0] + (x - start[0]) * 0.55} ${start[1] - 6} ${x} ${start[1] - 6}`;
        }
        lines.push(`<path d="M${start.join(" ")} C${bend} ${x} ${y}"/><circle cx="${x}" cy="${y}" r="6"/>`);
      });
      thread.innerHTML = lines.join("");
    }
    new ResizeObserver(draw).observe(wrap);
    return wrap;
  }

  /* ---------- blocks ---------- */
  const para = (text) => make("p", "", words(text));
  const pair = (item) => make("li", "", make("b", "", isTodo(item.big) ? "?" : item.big), make("span", "", item.small));
  const kinds = {
    model: (b) => spinner(b),
    link: (b) => {
      const a = make("a", "go", b.link);
      a.href = b.url;
      return make("p", "", a);
    },
    photo: (b) => print(b, 1),
    photos: (b) => make("div", "photos", ...b.photos.map(print)),
    side: (b) => make("div", "side", print(b.side), make("div", "", ...b.text.map(para))),
    numbers: (b) => make("ul", "numbers", ...b.numbers.map(pair)),
    scenes: (b) => scenes(b.scenes),
    steps: (b) => make("ol", "steps", ...b.steps.map(pair)),
    flow: (b) => make("ol", "flow", ...b.flow.map((text) => make("li", "", text))),
    notes: (b) => make("div", "notes", ...b.notes.map((n, i) => note({ ...n, tilt: tilts[i % tilts.length] }, project.colour))),
    sketches: (b) => make("ol", "sketches", ...b.sketches.map((s) => {
      const open = make("button", "", picture(s.photo, s.alt));
      open.type = "button";
      open.onclick = () => enlarge({ ...s, caption: s.name });
      return make("li", s.kept ? "kept" : "", open, make("h3", "", s.name), make("p", "", words(s.text)));
    })),
    found: (b) => make("ul", "found", ...b.found.map((f, i) => make("li", "", picture(f.photo, f.alt), note({ ...f, tilt: [-2, 1.5, -1][i % 3] }, project.colour)))),
    quote: (b) => make("figure", "quote", make("blockquote", "", words(b.quote)), make("figcaption", "", b.by)),
    tests: (b) => make("ol", "tests", ...b.tests.map((t) => {
      const shot = isTodo(t.photo) ? make("div", "blank", words(t.photo)) : picture(t.photo, "");
      const says = (label, text) => text && make("div", "", label && make("dt", "", label), make("dd", "", words(text)));
      return make("li", t.kept ? "kept" : "", make("div", "shot", shot), make("h3", "", t.name),
        make("dl", "", says(t.kept ? "Why we kept it" : t.bad ? "Worked" : "", t.good), says("Didn't", t.bad)));
    })),
    ...window.crisisBlocks, // the Crisis page's own pieces: maps, cards that turn over, playtests
    ...window.legatoBlocks, // the Legato page's own pieces: the rehab week, the diary, the leg you can move
    app: (b) => window.legatoBlocks.app(b, enlarge)
  };
  const block = (b) => typeof b === "string" ? para(b) : kinds[Object.keys(kinds).find((k) => k in b)](b);

  /* ---------- header on the mat ---------- */
  const coverBox = make("div", study.cover ? "cover tall" : "cover", make("div", "card", picture(study.cover || project.image, project.alt)));
  // The notes sit under the picture, so nothing covers the project itself.
  coverBox.append(make("div", "under", ...project.notes.slice(0, 2).map((n, i) => note({ ...n, tilt: [-3, 2.5][i] }, project.colour))));
  const title = make("h1", project.title.split(" ").some((w) => w.length > 9) ? "long" : "", project.title);
  const head = make("header", "head", make("div", "words", title, make("p", "for", project.line), study.summary && make("p", "summary", words(study.summary))), coverBox);
  if (study.film) { // a project with a film opens with it
    const film = make("video", "film");
    Object.assign(film, { src: "images/" + study.film.file, poster: "images/" + study.film.still, controls: true, playsInline: true, preload: "metadata" });
    film.setAttribute("aria-label", study.film.alt);
    head.classList.add("with-film");
    coverBox.replaceWith(film);
    head.prepend(film);
  }

  /* ---------- facts, ruler and chapters ---------- */
  const facts = make("dl", "facts", ...study.facts.map(([name, text]) => make("div", "", make("dt", "", name), make("dd", "", words(text)))));
  const stops = [], stopOf = []; // stopOf: which ruler mark each chapter sits under
  const chapters = study.chapters.map((c, i) => {
    const section = make("section", "chapter", make("h2", "", c.title), ...c.blocks.map(block));
    section.id = "part-" + (i + 1);
    if (c.name || !stops.length) {
      const stop = make("a", "", c.name || c.title);
      stop.href = "#" + section.id;
      stops.push(stop);
    }
    stopOf.push(stops.length - 1);
    return section;
  });
  if (stops.length < 2) stops.length = 0;
  const ruler = make("nav", "ruler", ...stops);
  ruler.setAttribute("aria-label", "Parts of this project");
  const after = projects[(projects.indexOf(project) + 1) % projects.length];
  const next = make("a", "next", make("span", "", "Next project"), make("strong", "", after.title), make("span", "", after.line), picture(after.image.replace(".mp4", ".jpg"), ""));
  next.href = "project.html?p=" + after.id;
  page.append(head, make("div", "story", ruler, make("div", "chapters", study.facts.length ? facts : null, ...chapters)), next);

  /* ---------- the ruler follows your reading ---------- */
  let now = -1;
  function follow() {
    if (!stops.length) return;
    let i = 0;
    chapters.forEach((c, n) => { if (c.getBoundingClientRect().top < innerHeight * 0.45) i = n; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = chapters.length - 1;
    i = stopOf[i];
    if (i === now) return;
    now = i;
    stops.forEach((s, n) => n === i ? s.setAttribute("aria-current", "true") : s.removeAttribute("aria-current"));
    ruler.scrollTo({ left: stops[i].offsetLeft - 16, behavior: "auto" });
  }
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow);
  follow();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
