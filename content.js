// The words, pictures and positions on the landing page, the board, Side quests and Rosa's corner.
// The in-depth project pages are in cases.js.
//
// x, y    where something sits on the mat, in pixels (0, 0 is the mat's top left corner)
// tilt    how crooked it is, in degrees
// colour  lime, aqua, lilac, orange, pink or yellow
// TODO    anything starting with "TODO" shows up as a dashed reminder until you replace it

window.BOARD = {
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rosaleamatta" },
    { label: "Resume", url: "rosalea-matta-cv.pdf" },
    { label: "Email", url: "mailto:rosaleamatta@gmail.com" },
    // corner: true means it only shows in Rosa's corner
    { label: "Substack", url: "", corner: true },
    { label: "YouTube", url: "https://www.youtube.com/@vincarosea_art", corner: true },
    { label: "Instagram", url: "https://www.instagram.com/vincarosea_art/", corner: true }
  ],

  // The landing page. The last word and the photo change together. Add as many as you like.
  home: {
    name: "Rosalea Matta,",
    line: "I craft for",
    role: "product designer",
    words: [
      { word: "experience.", photo: "home/experience.jpg", alt: "Rosalea building a cardboard model at a workshop table" },
      { word: "function.", photo: "home/function.jpg", alt: "Rosalea in a cap, goggles, mask and dusty gloves, holding up two fingers" },
      { word: "exploration.", photo: "home/exploration.jpg", alt: "Rosalea pointing at a screen that shows a knee brace being measured" }
    ]
  },

  corner: {
    title: "Namaste, I'm Rosalea.",
    text: [
      "I like finding the small thing that makes something annoying to use, then building version after version until it stops.",
      "I mess with drones, biodesign, and whatever else sticks!"
    ],
    photo: "home/portrait.jpg",
    alt: "Rosalea in a denim jacket, looking to the side, in purple light",
    // Your Duolingo avatar pops up and says hi. Tap a language, or her face, to change it.
    languages: {
      text: "I know 4 languages. Pick one:",
      photo: "home/duolingo.png",
      list: [
        { name: "Italian", hi: "Ciao!", code: "it" },
        { name: "Hindi", hi: "नमस्ते!", code: "hi" },
        { name: "Punjabi", hi: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ!", code: "pa" },
        { name: "English", hi: "Hello!", code: "en" }
      ]
    },
    contact: "Say hello.",

    // Three small cards side by side. "focus" is which part of the photo stays in view (0% top, 100% bottom).
    feats: [
      { title: "Gold in 10m air pistol", text: "I took up shooting as a summer project. In 2025 I won team gold at the Chandigarh State Shooting Championship and qualified for the pre-nationals.", photo: "home/shooting.jpg", alt: "Rosalea at an indoor range, arm out, aiming an air pistol at the targets", focus: "82%" },
      { id: "paper", title: "I made paper out of a weed", text: "Lantana camara is an invasive plant that has taken over about 13 million hectares of India. Three of us from college started Lantana & Co., and we make paper from it by hand.", photo: "lantana/press.jpg", alt: "Rosalea pressing a wooden frame onto cloth, next to two wet sheets of dark green paper" },
      { title: "Regional finals with BeeAlive", text: "BeeAlive is our project on how people live with honeybees. My teammate and I were South Asia and Middle East finalists in Stanford's Global Sustainability Challenge.", photo: "home/beealive.jpg", alt: "Rosalea and a teammate, arms crossed, in front of a whiteboard covered in BeeAlive notes", focus: "90%" }
    ],

    // Working experience, from the resume. Newest first.
    work: {
      title: "Where I've worked",
      list: [
        { when: "Jan 2026 to now", role: "Co-founder", place: "Lantana & Co., Maharashtra", text: "We turn farm waste and invasive plants into useful materials. I've been looking at what the fibres are made of, how to process them and how the material performs.", link: { label: "See the paper", url: "#paper" } },
        { when: "Jun to Jul 2026", role: "Practice School intern", place: "BIOMADE lab, BITS Pilani, Goa", text: "I worked on ideas for a mechanical rehab device and turned them into mechanisms and physical prototypes.", link: { label: "Read what I learnt there", url: "article.html?a=defend" } },
        { when: "May to Jun 2025", role: "Game experience designer", place: "Developing Indigenous Resources (DIR), Chandigarh", text: "I made a board game for kids, did field visits in Janta Colony and Dhanas, worked on safer drain covers, and put together the NGO's annual report.", link: { label: "Read about the game", url: "article.html?a=stories" } },
        { when: "Feb to Aug 2025", role: "Aeronautics club head", place: "BITS Design School, Mumbai" },
        { when: "Apr to Jul 2024", role: "Graphic design intern", place: "Ensemble IAS Academy, Solan" },
        { when: "Jan 2023 to Apr 2024", role: "Freelance designer", place: "Mumbai" }
      ]
    }
  },

  // The visitor map at the end of Rosa's corner
  visitors: {
    title: "Who's been here",
    promise: "I only save the city, the country and a count. No names, no IP addresses."
  },

  // The Side quests page
  quests: {
    title: "Side quests",
    line: "Things I write, film and make along the way.",
    writing: {
      show: true,   // false hides the whole section
      title: "Writing",
      // The full articles are in articles.js. Use url: "https://..." instead of article: "..." to link somewhere else.
      articles: [
        { title: "A Design Should Be Able to Defend Itself", line: "How a biomechanics lab changed the way I think about product design", photo: "articles/defend-migration.jpg", alt: "Rosalea pointing at a slide about why knee braces slip", article: "defend" },
        { title: "Beyond ABCs", line: "Storytelling as a tool for cognitive and emotional growth. From my time making a board game with the kids at DIR", photo: "articles/stories-cover.jpg", alt: "Rosalea playing the card game with a group of children, seen from behind them", article: "stories" }
      ]
    },
    videos: {
      title: "Videos",
      channel: "https://www.youtube.com/@vincarosea_art",
      // youtube is the code at the end of the video's link. short: true for YouTube Shorts.
      list: [
        { title: "Design, Deadlines & Dreams", line: "My first semester at BITS Design School, Mumbai", youtube: "q6_B0xdlcVY", photo: "quests/deadlines.jpg" },
        { title: "Working with Forms", line: "Product design, in 50 seconds", youtube: "js_N0dTz-kk", photo: "quests/forms.jpg", short: true },
        { title: "Custom Jumper Piano", line: "Runs on an ESP32. Made in Open Design and Tech class", youtube: "Z2OSvLaRfwc", photo: "quests/piano.jpg", short: true, tall: true }
      ]
    },
    // The pieces themselves are at the bottom of this file, marked group: "quests".
    visuals: { title: "Visuals", line: "Posters and pictures. Open one to see more." }
  },

  // The board
  hello: {
    x: 110, y: 200,
    text: "I craft for experience, function and exploration.",
    note: { x: 120, y: 440, tilt: -4, colour: "yellow", big: "Go on, touch it", small: "Drag the mat. Move the notes. Open a project." }
  },
  me: { x: 330, y: 470, w: 250, tilt: 2.5, image: "home/experience.jpg", alt: "Rosalea building a cardboard model at a workshop table", title: "Rosa's corner", line: "the person behind it" },

  groups: [
    { id: "projects", name: "Projects", x: 640, y: 85 }
  ],

  // Threads between projects. "at" slides the label along the thread, from 0 to 1.
  threads: [
    { from: "legato", to: "shredder", label: "made in CAD", at: 0.5 }
  ],

  projects: [
    {
      id: "legato", group: "projects", colour: "orange", title: "Legato", line: "for knees getting stronger",
      x: 640, y: 205, w: 360, tilt: -1.5, image: "legato.jpg", alt: "Render of a white and black robotic knee brace",
      notes: [
        { x: 998, y: 300, tilt: 4, big: "~50 physios", small: "told us what goes wrong at home" },
        { x: 1002, y: 462, tilt: -3, big: "Either leg", small: "one brace, left or right" }
      ],
      scraps: [{ x: 700, y: 590, w: 230, tilt: 3, image: "legato-exploded.jpg", alt: "Line drawing of the electronics inside the brace" }]
    },
    {
      id: "shredder", group: "projects", colour: "aqua", title: "Paper shredder", line: "for classrooms and art studios",
      x: 1180, y: 205, w: 360, tilt: 1.5, image: "shredder-66.jpg", alt: "Pale grey faceted paper shredder model with a red slider",
      notes: [
        { x: 1540, y: 290, tilt: -3, big: "1 slider", small: "forward, off, reverse" },
        { x: 1536, y: 425, tilt: 4, big: "15 colours", small: "before I picked blue" }
      ],
      scraps: [{ x: 1235, y: 585, w: 230, tilt: -4, image: "shredder-69.jpg", alt: "Close-up of the red slider" }]
    },
    {
      id: "crisis", group: "projects", colour: "pink", title: "Crisis", line: "for cities after a wildfire",
      x: 1720, y: 205, w: 380, tilt: -1.5, image: "crisis.jpg", alt: "Red patterned cover of the Crisis board game",
      notes: [
        { x: 2098, y: 290, tilt: 3, big: "5 playtests", small: "and a lot of broken promises" },
        { x: 2102, y: 425, tilt: -3, big: "2× the price", small: "so almost nobody built green" }
      ],
      scraps: [{ x: 1745, y: 560, w: 210, tilt: -5, image: "crisis-play.jpg", alt: "Wooden tiles on the Crisis city map" }]
    },
    {
      id: "dirghayu", group: "projects", colour: "yellow", title: "Dirghāyu", line: "for a long, steady life",
      x: 2290, y: 205, w: 360, tilt: 1.5, image: "dirghayu-clock.jpg", alt: "Render of a rounded, triangular clock with cards in its side",
      notes: [
        { x: 2650, y: 290, tilt: -3, big: "1 card", small: "with one small thing to do now" },
        { x: 2646, y: 425, tilt: 4, big: "No Wi-Fi", small: "so it can't nag you" }
      ],
      scraps: [{ x: 2330, y: 640, w: 230, tilt: 4, image: "dirghayu-cards.jpg", alt: "Two printed Dirghayu cards on a table" }]
    },
    {
      id: "fractals", group: "quests", colour: "aqua", title: "Fractals of Life", line: "for slow looking",
      image: "fractals.mp4", alt: "Moving poster of a blue kaleidoscope flower made of shells",
      notes: [{ tilt: -4, big: "It moves", small: "shells, mirrored in p5.js" }],
      story: "A biomimetic meditation on symmetry and scale. The form draws from marine shells, to reflect how nature repeats, remembers and refines.",
      made: "p5.js"
    },
    {
      id: "kaleido", group: "quests", colour: "pink", title: "Kaleidocosm", line: "for planets that bloom",
      image: "kaleido.jpg", alt: "Kaleidoscope flowers arranged like planets in orbit",
      notes: [{ tilt: 4, big: "Made in code", small: "then arranged like a solar system" }],
      story: "TODO: two sentences on how the kaleidoscopes work."
    },
    {
      id: "nimbu", group: "quests", colour: "lime", title: "Nimbu Mirchi", line: "for scaring off bad luck",
      wide: true, image: "nimbu.jpg", alt: "Two umbrellas in green and yellow with the words 404 evil eye not found",
      notes: [{ tilt: -4, big: "404", small: "evil eye not found" }],
      story: "TODO: two sentences on where this came from and how you made it."
    }
  ]
};
