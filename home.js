(() => {
  const { home } = window.BOARD;
  const { make, picture } = window.SITE;
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- I craft for ( photo ) experience. ---------- */
  const word = make("span", "word");
  const shots = home.words.map((w) => picture(w.photo, w.alt));
  const flip = make("button", "flip"), pause = make("button", "pause");
  flip.type = pause.type = "button";
  flip.setAttribute("aria-label", "Next photo and word");
  const title = make("h1", "", make("span", "lead", home.line + " "), make("span", "shot", ...shots, flip, pause), word);
  $("say").append(make("p", "who", home.name), title, make("p", "role", home.role));

  // The photos are a small pile. The top one gets lifted off and tucked in at the back,
  // while the old word's letters hop out and the next word's letters hop in.
  let now = -1, timer = 0, swap = 0, changed = 0;
  function spell(text) {
    const letters = [...text].map((l, i) => { const el = make("i", "", l); el.style.setProperty("--i", i); return el; });
    const whole = make("span", "whole", text), pieces = make("span", "letters", ...letters);
    pieces.setAttribute("aria-hidden", "true");
    word.replaceChildren(whole, pieces);
  }
  function show(i, animate) {
    const last = now, count = home.words.length;
    now = i % count;
    changed = performance.now();
    clearTimeout(swap);
    shots.forEach((s, n) => {
      s.dataset.depth = Math.min(2, (n - now + count) % count);
      s.classList.toggle("lifted", !!animate && n === last && last !== now);
      s.setAttribute("aria-hidden", n !== now);
    });
    word.classList.remove("in", "out");
    if (!animate) return spell(home.words[now].word);
    word.classList.add("out");
    swap = setTimeout(() => {
      spell(home.words[now].word);
      word.classList.replace("out", "in");
    }, 340);
  }
  function play(on) {
    clearInterval(timer);
    timer = on ? setInterval(() => { if (!document.hidden) show(now + 1, true); }, 3800) : 0;
    pause.classList.toggle("off", !on);
    pause.setAttribute("aria-label", on ? "Stop changing" : "Keep changing");
  }
  flip.onclick = () => {
    if (performance.now() - changed < 450) return; // let the photo in the air land first
    show(now + 1, !still); if (timer) play(true);
  };
  pause.onclick = () => play(!timer);
  show(0, false);
  play(!still);

  /* ---------- the arrow points at whatever you're about to open ---------- */
  const go = $("go"), pills = [...go.querySelectorAll(".pill")];
  const point = (i) => {
    go.style.setProperty("--at", pills[i].offsetLeft + "px");
    go.style.setProperty("--row", i);
  };
  pills.forEach((p, i) => { p.onmouseenter = p.onfocus = () => point(i); });
  go.onmouseleave = () => point(0);

  /* ---------- pick up the pencil and it draws on the mat ---------- */
  const desk = $("desk"), marks = $("marks"), pen = marks.getContext("2d"), rub = $("rub");
  function fit() {
    const k = Math.min(2, devicePixelRatio || 1);
    marks.width = desk.clientWidth * k;
    marks.height = desk.clientHeight * k;
    pen.scale(k, k);
    pen.lineCap = pen.lineJoin = "round";
    pen.strokeStyle = "rgb(255 250 240 / 0.88)";
    pen.lineWidth = 3;
  }
  fit();
  let width = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; fit(); putBack(); } });

  const props = [$("pencil"), $("ruler")];
  const at = new Map(props.map((el) => [el, { x: 0, y: 0 }]));
  function move(el, x, y) {
    at.set(el, { x, y });
    el.style.setProperty("--dx", x + "px");
    el.style.setProperty("--dy", y + "px");
  }
  function putBack() {
    props.forEach((el) => { el.classList.add("home"); move(el, 0, 0); });
    pen.clearRect(0, 0, desk.clientWidth, desk.clientHeight);
    rub.hidden = true;
  }
  rub.onclick = putBack;
  for (const el of props) {
    el.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      el.setPointerCapture(event.pointerId);
      el.classList.remove("home");
      el.classList.add("held");
      const from = { ...at.get(el) }, start = { x: event.clientX, y: event.clientY };
      const box = desk.getBoundingClientRect(), body = el.getBoundingClientRect();
      let tip = { x: body.left - box.left + 3, y: body.top - box.top + 3 };
      const drag = (e) => {
        const x = from.x + e.clientX - start.x, y = from.y + e.clientY - start.y;
        const was = at.get(el), next = { x: tip.x + x - was.x, y: tip.y + y - was.y };
        move(el, x, y);
        rub.hidden = false;
        if (el.id === "pencil") {
          pen.beginPath();
          pen.moveTo(tip.x, tip.y);
          pen.lineTo(next.x, next.y);
          pen.stroke();
          tip = next;
        }
      };
      const drop = () => {
        el.classList.remove("held");
        el.removeEventListener("pointermove", drag);
        el.removeEventListener("pointerup", drop);
        el.removeEventListener("pointercancel", drop);
      };
      el.addEventListener("pointermove", drag);
      el.addEventListener("pointerup", drop);
      el.addEventListener("pointercancel", drop);
    });
  }
})();
