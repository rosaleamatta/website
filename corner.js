(() => {
  const { corner, links } = window.BOARD;
  const { make, picture, words, note, link } = window.SITE;
  document.getElementById("page").append(
    make("section", "about",
      make("div", "", make("h1", "", corner.title), ...corner.text.map((t) => make("p", "", words(t)))),
      make("div", "card", picture(corner.photo, corner.alt)),
      make("div", "notes", ...corner.notes.map((n, i) => note({ ...n, tilt: [-3, 2, -1.5, 4][i % 4] })))),
    make("footer", "contact", make("h2", "", corner.contact), make("nav", "", ...links.map(link))));
})();
