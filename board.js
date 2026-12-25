(() => {
  const { hello, me, groups, threads } = window.BOARD;
  const projects = window.BOARD.projects.filter((p) => groups.some((g) => g.id === p.group)); // the rest are on the Side quests page
  const { make, picture, note } = window.SITE;
  const $ = (id) => document.getElementById(id);
  const view = $("view"), mat = $("mat"), svg = $("threads"), tidy = $("tidy");
  const phone = matchMedia("(max-width: 760px)");
  const MAT = { w: 2320, h: 900 };

  /* ---------- put everything on the mat ---------- */
  const things = [];
  function place(el, spec, parent) {
    el.classList.add("thing");
    el.style.setProperty("--tilt", (spec.tilt || 0) + "deg");
    if (spec.w) el.style.setProperty("--w", spec.w + "px");
    const thing = { el, x: spec.x, y: spec.y, home: { x: spec.x, y: spec.y } };
    el.thing = thing;
    things.push(thing);
    moveTo(thing, spec.x, spec.y);
    parent.append(el);
    return thing;
  }
  function moveTo(thing, x, y) {
    thing.x = x;
    thing.y = y;
    thing.el.style.setProperty("--x", x + "px");
    thing.el.style.setProperty("--y", y + "px");
  }
  for (let i = 1; i * 100 < MAT.w; i++) {
    const tick = make("span", "tick", i);
    tick.style.cssText = `left:${i * 100 + 46}px;top:16px`;
    mat.append(tick);
  }
  for (let i = 1; i * 100 < MAT.h; i++) {
    const tick = make("span", "tick", i);
    tick.style.cssText = `left:13px;top:${i * 100 + 46}px`;
    mat.append(tick);
  }

  const intro = make("p", "hello", hello.text);
  intro.style.cssText = `left:${hello.x}px;top:${hello.y}px`;
  mat.append(intro);
  place(note(hello.note, hello.note.colour), hello.note, mat);
  const photo = make("a", "card me", picture(me.image, me.alt), make("strong", "", me.title), make("em", "", me.line));
  photo.href = "corner.html";
  photo.draggable = false;
  place(photo, me, mat);

  const cards = {};
  for (const group of groups) {
    const set = make("section", "set");
    const title = make("h2", "group", group.name);
    title.style.cssText = `left:${group.x}px;top:${group.y}px`;
    title.id = "group-" + group.id;
    group.el = title;
    set.append(title);

    for (const project of projects.filter((p) => p.group === group.id)) {
      const box = make("article", "project");
      const card = make("a", "card");
      card.href = "project.html?p=" + project.id;
      card.draggable = false;
      card.append(picture(project.image, project.alt), make("strong", "", project.title), make("em", "", project.line));
      project.parts = [cards[project.id] = place(card, project, box)];
      for (const spec of project.scraps) {
        const scrap = make("div", "scrap");
        scrap.append(picture(spec.image, spec.alt));
        project.parts.push(place(scrap, spec, box));
      }
      for (const spec of project.notes) {
        const thing = place(note(spec, project.colour), spec, box);
        thing.owner = cards[project.id];
        project.parts.push(thing);
      }
      cards[project.id].group = project.parts; // a photo carries its notes with it
      set.append(box);
    }
    mat.append(set);
  }

  /* ---------- threads ---------- */
  const line = () => svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path"));
  const long = threads.map((t) => {
    const label = make("span", "tape", t.label);
    mat.append(label);
    return { ...t, path: line(), label };
  });
  const short = things.filter((t) => t.owner).map((t) => ({ thing: t, path: line() }));
  const middle = (thing, down) => ({ x: thing.x + thing.el.offsetWidth / 2, y: thing.y + thing.el.offsetHeight * down });

  function drawThreads() {
    if (phone.matches) return;
    for (const t of long) {
      const a = middle(cards[t.from], 0.02), b = middle(cards[t.to], -0.03);
      const c = { x: (a.x + b.x) / 2 + (b.y - a.y) * 0.08, y: (a.y + b.y) / 2 + 40 };
      t.path.setAttribute("d", `M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}`);
      const k = t.at, on = (p) => (1 - k) ** 2 * a[p] + 2 * k * (1 - k) * c[p] + k * k * b[p];
      const slope = Math.atan2(2 * (1 - k) * (c.y - a.y) + 2 * k * (b.y - c.y), 2 * (1 - k) * (c.x - a.x) + 2 * k * (b.x - c.x));
      t.label.style.left = on("x") + "px";
      t.label.style.top = on("y") + "px";
      t.label.style.rotate = Math.max(-6, Math.min(6, (slope * 180) / Math.PI - 90)) + "deg";
    }
    // A note only shows its thread once someone has pulled it away from its project.
    for (const { thing, path } of short) {
      const strayed = Math.hypot(thing.x - thing.home.x - (thing.owner.x - thing.owner.home.x), thing.y - thing.home.y - (thing.owner.y - thing.owner.home.y));
      if (strayed < 60) { path.removeAttribute("d"); continue; }
      const a = middle(thing.owner, 0.45), b = middle(thing, 0.08);
      path.setAttribute("d", `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 50} ${b.x} ${b.y}`);
    }
  }

  /* ---------- moving around ---------- */
  let cam = { x: 0, y: 0, k: 1 };
  const size = () => ({ w: view.clientWidth, h: view.clientHeight });
  const smallest = () => Math.min((size().w - 80) / MAT.w, (size().h - 80) / MAT.h);

  function show(next, glide) {
    const { w, h } = size();
    const k = Math.min(1.6, Math.max(smallest(), next.k));
    // Stop at the mat's edges, with a strip of table showing. If it all fits, keep it centred.
    const hold = (at, room, length) => length + 80 <= room ? (room - length) / 2 : Math.min(90, Math.max(room - length - 90, at));
    const x = hold(next.x, w, MAT.w * k), y = hold(next.y, h, MAT.h * k);
    cam = { x, y, k };
    mat.classList.toggle("gliding", !!glide);
    mat.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    mat.style.setProperty("--boost", Math.min(1.7, Math.max(1, 0.55 / k)).toFixed(2));
  }
  function frame(box, glide, most = 1) {
    const { w, h } = size(), pad = 28;
    const k = Math.min(most, (w - pad * 2) / box.w, (h - pad * 2) / box.h);
    show({ k, x: (w - box.w * k) / 2 - box.x * k, y: (h - box.h * k) / 2 - box.y * k }, glide);
  }
  function around(list) {
    const left = Math.min(...list.map((t) => t.x)), top = Math.min(...list.map((t) => t.y)) - 40;
    const right = Math.max(...list.map((t) => t.x + t.el.offsetWidth)), bottom = Math.max(...list.map((t) => t.y + t.el.offsetHeight));
    return { x: left, y: top, w: right - left, h: bottom - top };
  }
  const everything = { x: -10, y: -10, w: MAT.w + 20, h: MAT.h + 20 };
  function start(glide) {
    const { w, h } = size(), k = Math.min(1, Math.max(0.62, Math.min(w / 1240, h / 790)));
    show({ k, x: 22, y: 22 }, glide);
  }
  function zoom(by, at, glide) {
    const { w, h } = size(), p = at || { x: w / 2, y: h / 2 };
    const k = Math.min(1.6, Math.max(smallest(), cam.k * by));
    show({ k, x: p.x - ((p.x - cam.x) * k) / cam.k, y: p.y - ((p.y - cam.y) * k) / cam.k }, glide);
  }

  const fingers = new Map();
  let drag = null, justDragged = false, top = 10;

  view.addEventListener("pointerdown", (event) => {
    if (phone.matches || event.button !== 0) return;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    justDragged = false;
    const el = event.target.closest(".thing");
    drag = fingers.size === 1 ? { x: event.clientX, y: event.clientY, thing: el && el.thing, far: false } : null;
  });
  addEventListener("pointermove", (event) => {
    const last = fingers.get(event.pointerId);
    if (!last) return;
    const now = { x: event.clientX, y: event.clientY };
    if (fingers.size === 2) {
      const other = [...fingers.entries()].find(([id]) => id !== event.pointerId)[1];
      const box = view.getBoundingClientRect();
      const gap = (p) => Math.hypot(p.x - other.x, p.y - other.y);
      zoom(gap(now) / (gap(last) || 1), { x: (now.x + other.x) / 2 - box.left, y: (now.y + other.y) / 2 - box.top });
      justDragged = true;
    } else if (drag) {
      if (!drag.far && Math.hypot(now.x - drag.x, now.y - drag.y) > 5) {
        drag.far = justDragged = true;
        view.classList.add("dragging");
        if (drag.thing) {
          drag.thing.el.classList.add("held");
          drag.thing.el.style.zIndex = ++top;
        }
      }
      if (drag.far) {
        const dx = now.x - (drag.lastX ?? drag.x), dy = now.y - (drag.lastY ?? drag.y);
        drag.lastX = now.x;
        drag.lastY = now.y;
        if (drag.thing) {
          for (const t of drag.thing.group || [drag.thing]) moveTo(t, t.x + dx / cam.k, t.y + dy / cam.k);
          drawThreads();
          tidy.hidden = false;
        } else {
          show({ k: cam.k, x: cam.x + dx, y: cam.y + dy });
        }
      }
    }
    fingers.set(event.pointerId, now);
  });
  const letGo = (event) => {
    fingers.delete(event.pointerId);
    if (drag && drag.thing) drag.thing.el.classList.remove("held");
    view.classList.remove("dragging");
    drag = null;
  };
  addEventListener("pointerup", letGo);
  addEventListener("pointercancel", letGo);
  view.addEventListener("click", (event) => {
    if (justDragged) { event.preventDefault(); event.stopPropagation(); justDragged = false; }
  }, true);

  view.addEventListener("wheel", (event) => {
    if (phone.matches) return;
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) {
      const box = view.getBoundingClientRect();
      zoom(Math.exp(-event.deltaY * 0.01), { x: event.clientX - box.left, y: event.clientY - box.top });
    } else {
      show({ k: cam.k, x: cam.x - event.deltaX, y: cam.y - event.deltaY });
    }
  }, { passive: false });

  addEventListener("keydown", (event) => {
    if (phone.matches || event.metaKey || event.ctrlKey || event.altKey) return;
    const step = { ArrowLeft: [120, 0], ArrowRight: [-120, 0], ArrowUp: [0, 120], ArrowDown: [0, -120] }[event.key];
    if (step) show({ k: cam.k, x: cam.x + step[0], y: cam.y + step[1] }, true);
    else if (event.key === "+" || event.key === "=") zoom(1.25, null, true);
    else if (event.key === "-") zoom(0.8, null, true);
  });
  // Tabbing to a project brings it into view.
  view.addEventListener("focusin", (event) => {
    if (phone.matches || !event.target.matches(".card:focus-visible")) return;
    view.scrollTo(0, 0);
    const project = projects.find((p) => cards[p.id].el === event.target);
    frame(around(project ? project.parts : [event.target.thing]), true);
  });
  view.addEventListener("scroll", () => view.scrollTo(0, 0));

  $("in").onclick = () => zoom(1.3, null, true);
  $("out").onclick = () => zoom(1 / 1.3, null, true);
  $("all").onclick = () => pick("all");
  tidy.onclick = () => {
    things.forEach((t) => { moveTo(t, t.home.x, t.home.y); t.el.style.zIndex = ""; });
    drawThreads();
    tidy.hidden = true;
  };

  /* ---------- see all, or one group ---------- */
  function pick(id) {
    const group = groups.find((g) => g.id === id);
    if (phone.matches) group.el.scrollIntoView({ behavior: "auto" });
    else frame(group ? around([...projects.filter((p) => p.group === id).flatMap((p) => p.parts), group]) : everything, true);
  }
  /* ---------- go ---------- */
  start(false);
  drawThreads();
  mat.querySelectorAll("img").forEach((img) => img.addEventListener("load", drawThreads));
  document.fonts.ready.then(drawThreads);
  // work.html#projects opens straight on the projects.
  const jump = () => { const id = location.hash.slice(1); if (groups.some((g) => g.id === id)) pick(id); };
  jump();
  // On phones the photos push things down as they load, so line it up again once they're in.
  addEventListener("load", () => { if (phone.matches && location.hash) document.getElementById("group-" + location.hash.slice(1))?.scrollIntoView({ behavior: "auto" }); });
  addEventListener("hashchange", jump);
  let width = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== width) { width = innerWidth; start(false); drawThreads(); }
  });
})();
