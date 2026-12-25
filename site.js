// Small helpers shared by all the pages.
window.SITE = (() => {
  // On your own computer you see the "To add" reminders. Visitors to the real site don't:
  // anything still marked TODO, and links without an address, are left out there.
  // Add ?live to a page's address to see what visitors see.
  const isHome = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const live = !isHome || new URLSearchParams(location.search).has("live");
  const todo = (x) => typeof x === "string" && x.startsWith("TODO");
  function tidy(value) {
    if (!live) return value;
    if (todo(value)) return undefined;
    if (Array.isArray(value)) {
      const kept = value.map(tidy).filter((x) => x !== undefined);
      return kept.length || !value.length ? kept : undefined;
    }
    if (value && typeof value === "object") {
      const entries = Object.entries(value).map(([k, v]) => [k, k === "facts" ? v.filter(([, text]) => !todo(text)) : tidy(v)]);
      // A picture, group or chapter with nothing left in it goes altogether.
      if (entries.some(([k, v]) => v === undefined && ["photo", "photos", "side", "notes", "tests", "steps", "numbers", "quote", "big", "blocks", "title"].includes(k))) return undefined;
      return Object.fromEntries(entries.filter(([, v]) => v !== undefined));
    }
    return value;
  }
  window.BOARD = tidy(window.BOARD);
  if (live) window.BOARD.links = window.BOARD.links.filter((l) => l.url);
  const { links } = window.BOARD;

  const curl = (text) => text.replace(/'/g, "’");
  const make = (tag, className, ...inside) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.append(...inside.filter((x) => x !== undefined && x !== null).map((x) => typeof x === "string" ? curl(x) : x));
    return el;
  };
  // A picture, or a silent looping film if the file ends in .mp4 (its still picture is the same name in .jpg).
  const picture = (file, alt) => {
    if (file.endsWith(".mp4")) {
      const film = make("video");
      Object.assign(film, { src: "images/" + file, poster: "images/" + file.replace(".mp4", ".jpg"), muted: true, loop: true, playsInline: true, preload: "none" });
      film.setAttribute("aria-label", alt || "");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        new IntersectionObserver(([seen]) => { if (seen.isIntersecting) film.play().catch(() => {}); else film.pause(); }).observe(film);
      }
      return film;
    }
    const img = make("img");
    img.src = "images/" + file;
    img.alt = alt || "";
    img.draggable = false;
    return img;
  };
  const isTodo = (text) => text.startsWith("TODO");
  // Text that starts with TODO becomes a dashed reminder.
  const words = (text) => isTodo(text)
    ? make("span", "todo", "To add: " + text.replace(/^TODO:?\s*/, ""))
    : document.createTextNode(curl(text));
  const note = (spec, colour) => {
    const el = make("div", "note", make("b", "", spec.big), isTodo(spec.small) ? "To add: " + spec.small.replace(/^TODO:?\s*/, "") : spec.small);
    el.style.setProperty("--note", `var(--${spec.colour || colour})`);
    el.style.setProperty("--tilt", (spec.tilt || 0) + "deg");
    return el;
  };
  const link = ({ label, url }) => {
    const el = make(url ? "a" : "span", "", label);
    if (url) el.href = url;
    else el.title = "Add this link in content.js";
    return el;
  };

  const top = document.getElementById("links");
  if (top) top.append(...links.filter((l) => !l.corner).map(link));
  // Count each browser once for the visitor map. It remembers "counted" on their own device, nothing else.
  const counted = (async () => {
    if (isHome) return;
    try {
      if (localStorage.getItem("counted")) return;
      if ((await fetch("/api/visits", { method: "POST" })).ok) localStorage.setItem("counted", "yes");
    } catch { /* no counter, or storage is switched off: carry on */ }
  })();
  return { isHome, counted, tidy, make, curl, picture, words, isTodo, note, link };
})();
