(() => {
  const { quests, projects } = window.BOARD;
  const { make, picture, words, note } = window.SITE;
  const page = document.getElementById("page"), player = document.getElementById("player");
  const tilts = [-1.2, 0.9, -0.6];
  const tilted = (el, i) => { el.style.setProperty("--tilt", tilts[i % tilts.length] + "deg"); return el; };
  const away = (el, url) => { el.href = url; el.target = "_blank"; el.rel = "noopener"; return el; };

  /* ---------- writing: a card for each article ---------- */
  const sheets = quests.writing.articles.map((a) => {
    const inside = [a.photo && picture(a.photo, a.alt), make("h3", "", words(a.title)), a.line && make("p", "", a.line)];
    if (a.url) return away(make("a", "sheet", ...inside), a.url);
    const sheet = make(a.article ? "a" : "div", "sheet", ...inside);
    if (a.article) sheet.href = "article.html?a=" + a.article;
    return sheet;
  });

  /* ---------- videos: nothing loads from YouTube until someone presses play ---------- */
  function play(video) {
    const film = make("iframe");
    film.src = `https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&playsinline=1`;
    film.title = video.title;
    film.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    film.allowFullscreen = true;
    const shut = make("button", "", "Close");
    shut.type = "button";
    shut.onclick = () => player.close();
    const out = away(make("a", "", "Watch on YouTube"), (video.short ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + video.youtube);
    player.classList.toggle("short", !!video.short);
    player.setAttribute("aria-label", video.title);
    player.replaceChildren(film, make("div", "", out, shut));
    player.showModal();
  }
  player.addEventListener("close", () => player.replaceChildren());
  player.addEventListener("click", (event) => { if (event.target === player) player.close(); });
  const shots = quests.videos.list.map((video) => {
    const shot = make("button", video.tall ? "shot tall" : "shot", make("span", "frame", picture(video.photo, "")), make("h3", "", video.title), make("p", "", video.line));
    shot.type = "button";
    shot.setAttribute("aria-label", "Play " + video.title);
    shot.onclick = () => play(video);
    return shot;
  });

  /* ---------- visuals: the projects marked group "quests" ---------- */
  const pieces = projects.filter((p) => p.group === "quests").map((p, i) => {
    const card = make("a", "card", picture(p.image, p.alt), make("h3", "", p.title), make("p", "", p.line));
    card.href = "project.html?p=" + p.id;
    return make("article", p.wide ? "piece wide" : "piece", tilted(card, i), ...p.notes.slice(0, 1).map((n) => note(n, p.colour)));
  });

  /* ---------- put it together ---------- */
  const more = quests.videos.channel && make("p", "", away(make("a", "", "More on my YouTube channel"), quests.videos.channel));
  const sections = [
    ["writing", quests.writing, null, make("div", "sheets", ...sheets.map(tilted))],
    ["videos", quests.videos, more, make("div", "videos", ...shots.map(tilted))],
    ["visuals", quests.visuals, null, make("div", "visuals", ...pieces)]
  ].filter(([, part]) => part.show !== false).map(([id, part, extra, body]) => {
    const section = make("section", "quest", make("h2", "", part.title), part.line ? make("p", "", words(part.line)) : extra, body);
    section.id = id;
    return section;
  });
  const stops = sections.map((s) => { const a = make("a", "", s.querySelector("h2").textContent); a.href = "#" + s.id; return a; });
  const list = make("nav", "list", ...stops);
  list.setAttribute("aria-label", "On this page");
  list.insertAdjacentHTML("beforeend", '<svg class="ring" height="50" viewBox="0 0 150 50" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M96 5C48-1 5 9 4 27c-1 17 47 21 84 18 36-3 60-12 57-25C142 8 106 3 62 8"/></svg>');
  page.append(make("div", "side", make("h1", "", quests.title), make("p", "", quests.line), list), make("div", "main", ...sections));

  /* ---------- a red pencil ring marks where you are ---------- */
  const ring = list.querySelector(".ring");
  let now = -1;
  function follow(force) {
    let i = 0;
    sections.forEach((s, n) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) i = n; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 0) i = sections.length - 1;
    if (i === now && force !== true) return;
    ring.style.transition = force === true ? "none" : ""; // only glide when moving between words
    now = i;
    stops.forEach((s, n) => n === i ? s.setAttribute("aria-current", "true") : s.removeAttribute("aria-current"));
    const words = document.createRange();
    words.selectNodeContents(stops[i]);
    ring.style.width = words.getBoundingClientRect().width + 34 + "px";
    ring.style.translate = `${stops[i].offsetLeft - 9}px ${stops[i].offsetTop + 2}px`;
  }
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", () => follow(true));
  document.fonts.load('38px "Nanum Pen Script"', "Videos").finally(() => follow(true)); // measure again in the handwriting font
  follow(true);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "auto" });
})();
