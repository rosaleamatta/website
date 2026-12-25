(() => {
  const { make, picture } = window.SITE;
  const story = window.ARTICLES[new URLSearchParams(location.search).get("a")] || Object.values(window.ARTICLES)[0];
  document.title = story.title + ", Rosalea Matta";
  const published = make("a", "", "LinkedIn");
  Object.assign(published, { href: story.linkedin, target: "_blank", rel: "noopener" });
  const back = make("a", "back", "Back to Side quests");
  back.href = "quests.html#writing";
  document.getElementById("page").append(make("article", "",
    make("h1", "", story.title), make("p", "line", story.line), make("p", "from", story.date + ", first published on ", published),
    ...story.blocks.map((b) => typeof b === "string" ? make("p", "", b)
      : b.heading ? make("h2", "", b.heading)
      : b.list ? make("ul", "", ...b.list.map((x) => make("li", "", x)))
      : make("figure", "", picture(b.photo, b.alt), b.caption && make("figcaption", "", b.caption))),
    back));
})();
