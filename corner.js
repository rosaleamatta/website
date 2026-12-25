(() => {
  const { corner, links } = window.BOARD;
  const { make, picture, words, link } = window.SITE;
  const feat = (f) => {
    const el = make("article", "feat", picture(f.photo, f.alt), make("div", "", make("h3", "", f.title), make("p", "", words(f.text))));
    if (f.focus) el.firstChild.style.objectPosition = "50% " + f.focus;
    if (f.id) el.id = f.id;
    return el;
  };
  // The avatar at the bottom of the mat: she says hi in the language you tap, with a hop and a wink.
  const greeter = ({ text, photo, list }) => {
    const hi = make("strong", "hi");
    const picks = list.map((l, i) => {
      const b = make("button", "", l.name);
      b.addEventListener("click", () => say(i, true));
      return b;
    });
    const face = make("button", "face", picture(photo, ""), make("i", "wink"));
    face.setAttribute("aria-label", "Say hi in the next language");
    face.addEventListener("click", () => say((now + 1) % list.length, true));
    let now = 0;
    const say = (i, tapped) => {
      now = i;
      hi.textContent = list[i].hi;
      hi.lang = list[i].code;
      picks.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
      if (!tapped) return;
      face.classList.remove("hop");
      void face.offsetWidth;   // lets the hop start again if she is tapped quickly
      face.classList.add("hop");
    };
    say(0);
    hi.setAttribute("aria-live", "polite");
    const el = make("div", "greeter", make("div", "says", hi, make("p", "", text), make("div", "picks", ...picks)), face);
    new IntersectionObserver(([seen], watch) => { if (seen.isIntersecting) { el.classList.add("up"); watch.disconnect(); } }, { threshold: 0.35 }).observe(el);
    return el;
  };
  document.getElementById("page").append(
    make("section", "about",
      make("div", "", make("h1", "", corner.title), ...corner.text.map((t) => make("p", "", words(t)))),
      make("div", "card", picture(corner.photo, corner.alt)),
      greeter(corner.languages)),
    make("section", "feats", ...corner.feats.map(feat)),
    make("section", "work", make("h2", "", corner.work.title), make("ol", "", ...corner.work.list.map((job) =>
      make("li", "", make("p", "when", job.when),
        make("div", "", make("h3", "", job.role), make("p", "place", job.place), job.text && make("p", "", job.text), job.link && make("p", "", link(job.link))))))),
    make("footer", "contact", make("h2", "", corner.contact), make("nav", "", ...links.map(link))));
})();
