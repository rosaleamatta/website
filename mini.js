// The small Rosalea who walks people through a deck.
// These are stand-in drawings. To use your own, save them in images/me and name them here,
// for example  hi: "me/hi.png".  See-through .png files, all the same size, work best.
window.MINI_DRAWINGS = { hi: "", point: "", think: "", work: "", shrug: "", cheer: "" };

window.mini = (() => {
  const INK = "#2a1712", SKIN = "#e9b48e", HAIR = "#3a231b", NAVY = "#2c3150", BLUE = "#3d6bd0", JEAN = "#6f8fb8", GLOVE = "#dcd8cd";
  const line = (d, w = 3.4, more = "") => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const shape = (d, fill, w = 3.4) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

  // An arm: shoulder, elbow, hand. The sleeve covers the top part.
  function arm([sx, sy], [ex, ey], [hx, hy], hand = "", glove = false) {
    const d = `M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`, mx = sx + (ex - sx) * 0.62, my = sy + (ey - sy) * 0.62;
    const tube = (path, fill, w) => `<path d="${path}" fill="none" stroke="${INK}" stroke-width="${w + 6.4}" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
    return tube(d, SKIN, 13) + tube(`M${sx} ${sy}L${mx} ${my}`, NAVY, 20)
      + (hand || `<circle cx="${hx}" cy="${hy}" r="10.5" fill="${glove ? GLOVE : SKIN}" stroke="${INK}" stroke-width="3.2"/>`);
  }
  const fingers = (x, y, turns, fill = SKIN, length = 17) => turns.map((t) =>
    `<rect x="${x - 4.2}" y="${y - length - 6}" width="8.4" height="${length}" rx="4.2" fill="${fill}" stroke="${INK}" stroke-width="2.8" transform="rotate(${t} ${x} ${y})"/>`).join("")
    + `<circle cx="${x}" cy="${y}" r="10.5" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;

  const L = [87, 186], R = [153, 186];
  const poses = {
    hi: { face: "open", front: arm(L, [58, 214], [70, 246]) + `<g class="wave">${arm(R, [200, 188], [200, 138], fingers(200, 138, [-38, -13, 12, 37]))}</g>` },
    point: { face: "smile", front: arm(L, [54, 212], [84, 238]) + arm(R, [190, 200], [214, 158], fingers(214, 158, [42], SKIN, 22)) },
    think: { face: "think", front: arm(L, [78, 240], [136, 228]) + arm(R, [186, 236], [140, 158], fingers(140, 158, [-34], SKIN, 14)) },
    work: { face: "smile", gear: true, front: arm(L, [54, 214], [76, 242], "", true) + arm(R, [198, 196], [200, 146], fingers(200, 146, [-20, 20], GLOVE, 24)) },
    shrug: { face: "oops", front: arm(L, [54, 226], [36, 184], fingers(36, 184, [-70, -42, -14])) + arm(R, [186, 226], [204, 184], fingers(204, 184, [70, 42, 14])) },
    cheer: { face: "open", front: arm(L, [44, 184], [42, 126], fingers(42, 126, [-32, -8, 16])) + arm(R, [196, 184], [198, 126], fingers(198, 126, [32, 8, -16])) }
  };
  const eyes = `<ellipse cx="98" cy="108" rx="5" ry="6.4" fill="${INK}"/><ellipse cx="142" cy="108" rx="5" ry="6.4" fill="${INK}"/><circle cx="99.8" cy="105.4" r="1.7" fill="#fff"/><circle cx="143.8" cy="105.4" r="1.7" fill="#fff"/>`;
  const nose = line("M120 113Q116.5 122 121.5 122.5", 2.6);
  const faces = {
    smile: eyes + line("M86 93Q97 87 108 92", 4.4) + line("M132 92Q143 87 154 93", 4.4) + line("M108 132Q120 142 133 131"),
    open: eyes + line("M86 90Q97 83 108 89", 4.4) + line("M132 89Q143 83 154 90", 4.4) + shape("M106 129Q120 134 134 129Q132 146 120 146Q108 146 106 129Z", "#a4302c", 3),
    think: `<ellipse cx="102" cy="106" rx="5" ry="6.2" fill="${INK}"/><ellipse cx="146" cy="106" rx="5" ry="6.2" fill="${INK}"/><circle cx="104" cy="103" r="1.7" fill="#fff"/><circle cx="148" cy="103" r="1.7" fill="#fff"/>` + line("M87 94Q97 91 108 95", 4.4) + line("M132 87Q144 80 155 88", 4.4) + line("M112 136Q121 132 130 135"),
    oops: eyes + line("M86 95Q96 87 107 87", 4.4) + line("M133 87Q144 87 154 95", 4.4) + line("M106 137Q111 130 116 135T126 135T135 133")
  };
  const gear = shape("M64 78Q68 30 120 28Q172 30 176 78Q120 62 64 78Z", "#d9822b")
    + `<path d="M78 58q7-9 14 0t14 0t14 0t14 0t14 0t14 0" fill="none" stroke="#8d2a24" stroke-width="4"/><path d="M94 42q6-6 12 0t12 0t12 0t12 0" fill="none" stroke="#17573f" stroke-width="4"/>`
    + ["84 68", "108 63", "132 63", "156 68"].map((p) => `<circle cx="${p.split(" ")[0]}" cy="${p.split(" ")[1]}" r="3.4" fill="#ffd95a"/>`).join("")
    + `<path d="M72 92Q120 82 168 92L166 116Q144 126 126 117Q120 112 114 117Q96 126 74 116Z" fill="#d9f0f2" fill-opacity="0.55" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>` + line("M84 99L94 95", 2.6, 'stroke-opacity="0.45"');

  const drawing = (name) => {
    const p = poses[name] || poses.hi;
    return `<g filter="url(#wobble)">
      <g class="tail">${shape("M160 56Q206 52 210 102Q212 138 192 160Q196 120 178 98Q168 86 156 84Z", HAIR)}${line("M180 76Q196 92 197 122", 2.2, 'stroke-opacity="0.5"')}</g>
      ${shape("M92 252L88 330L112 330L120 274L128 330L152 330L148 252Z", JEAN)}
      ${shape("M84 330Q74 346 80 348L113 348L113 330Z", "#fffaf0")}${shape("M156 330Q166 346 160 348L127 348L127 330Z", "#fffaf0")}
      ${shape("M108 150L108 176L132 176L132 150Z", SKIN)}
      ${shape("M84 176Q100 168 108 168Q120 182 132 168Q140 168 156 176L156 258Q120 266 84 258Z", NAVY)}
      <path d="M86 214L112 184L118 190L86 230ZM154 222L128 252L136 260L155 240Z" fill="${BLUE}"/>
      ${shape("M66 100Q64 50 120 46Q176 50 174 100Q174 160 120 160Q66 160 66 100Z", SKIN)}
      ${shape("M62 106Q52 40 120 36Q188 40 178 106Q172 78 146 66Q132 60 120 56Q108 62 94 68Q68 80 62 106Z", HAIR)}
      ${line("M120 56Q112 48 114 40", 2.2, 'stroke-opacity="0.5"')}
      <circle cx="66" cy="112" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="3"/><circle cx="174" cy="112" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="86" cy="126" rx="8" ry="5" fill="#e27a68" fill-opacity="0.5"/><ellipse cx="154" cy="126" rx="8" ry="5" fill="#e27a68" fill-opacity="0.5"/>
      ${faces[p.face]}${nose}${p.gear ? gear : ""}${p.front}</g>`;
  };

  // part "head" is just her face, for buttons and the visitor map
  return (name, part = "all") => {
    const file = window.MINI_DRAWINGS[name];
    const box = document.createElement("span");
    box.className = "mini " + name;
    box.setAttribute("aria-hidden", "true");
    if (file) box.innerHTML = `<img src="images/${file}" alt="">`;
    else box.innerHTML = `<svg viewBox="${part === "head" ? "44 22 172 142" : "16 14 216 340"}" xmlns="http://www.w3.org/2000/svg">
      <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>${drawing(name)}</svg>`;
    return box;
  };
})();
