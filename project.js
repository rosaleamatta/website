(() => {
  const { projects } = window.BOARD;
  const { make, picture, words, isTodo, note } = window.SITE;
  const page = document.getElementById("page"), closer = document.getElementById("closer");
  const project = projects.find((p) => p.id === new URLSearchParams(location.search).get("p")) || projects[0];
  const study = window.SITE.tidy(window.caseFor(project));
  const tilts = [-1.4, 1.1, -0.6, 1.6];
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

  /* ---------- blocks ---------- */
  const para = (text) => make("p", "", words(text));
  const pair = (item) => make("li", "", make("b", "", isTodo(item.big) ? "?" : item.big), make("span", "", item.small));
  const kinds = {
    photo: (b) => print(b, 1),
    photos: (b) => make("div", "photos", ...b.photos.map(print)),
    side: (b) => make("div", "side", print(b.side), make("div", "", ...b.text.map(para))),
    numbers: (b) => make("ul", "numbers", ...b.numbers.map(pair)),
    steps: (b) => make("ol", "steps", ...b.steps.map(pair)),
    flow: (b) => make("ol", "flow", ...b.flow.map((text) => make("li", "", text))),
    notes: (b) => make("div", "notes", ...b.notes.map((n, i) => note({ ...n, tilt: tilts[i % tilts.length] }, project.colour))),
    quote: (b) => make("figure", "quote", make("blockquote", "", words(b.quote)), make("figcaption", "", b.by)),
    tests: (b) => make("ol", "tests", ...b.tests.map((t) => {
      const shot = isTodo(t.photo) ? make("div", "blank", words(t.photo)) : picture(t.photo, "");
      const says = (label, text) => text && make("div", "", label && make("dt", "", label), make("dd", "", words(text)));
      return make("li", t.kept ? "kept" : "", make("div", "shot", shot), make("h3", "", t.name),
        make("dl", "", says(t.kept ? "Why we kept it" : t.bad ? "Worked" : "", t.good), says("Didn't", t.bad)));
    }))
  };
  const block = (b) => typeof b === "string" ? para(b) : kinds[Object.keys(kinds).find((k) => k in b)](b);

  /* ---------- header on the mat ---------- */
  const coverBox = make("div", "cover", make("div", "card", picture(project.image, project.alt)));
  project.notes.slice(0, 2).forEach((n, i) => coverBox.append(note({ ...n, tilt: [4, -5][i] }, project.colour)));
  const title = make("h1", project.title.split(" ").some((w) => w.length > 9) ? "long" : "", project.title);
  const head = make("header", "head", make("div", "words", title, make("p", "for", project.line), study.summary && make("p", "summary", words(study.summary))), coverBox);

  /* ---------- facts, ruler and chapters ---------- */
  const facts = make("dl", "facts", ...study.facts.map(([name, text]) => make("div", "", make("dt", "", name), make("dd", "", words(text)))));
  const stops = [];
  const chapters = study.chapters.map((c, i) => {
    const section = make("section", "chapter", make("h2", "", c.title), ...c.blocks.map(block));
    section.id = "part-" + (i + 1);
    const stop = make("a", "", c.name);
    stop.href = "#" + section.id;
    stops.push(stop);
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
