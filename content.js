// The words, pictures and positions on the landing page, the board, Side quests and Rosa's corner.
// The in-depth project pages are in cases.js.
//
// x, y    where something sits on the mat, in pixels (0, 0 is the mat's top left corner)
// tilt    how crooked it is, in degrees
// colour  lime, aqua, lilac, orange, pink or yellow
// TODO    anything starting with "TODO" shows up as a dashed reminder until you replace it

window.BOARD = {
  links: [
    { label: "LinkedIn", url: "" },
    { label: "Resume", url: "" },
    { label: "Email", url: "" },      // e.g. "mailto:hello@rosaleamatta.com"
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
      "TODO: two or three sentences in your own words. What do you care about, and what kind of work do you want next?"
    ],
    photo: "home/function.jpg",
    alt: "Rosalea in a cap, goggles, mask and dusty gloves, holding up two fingers",
    notes: [
      { big: "I write", small: "poems and pieces for the Hindustan Times", colour: "yellow" },
      { big: "I fly things", small: "I ran the aeronautics club at college", colour: "aqua" },
      { big: "Purple belt", small: "in karate. Badminton too", colour: "lilac" },
      { big: "4 languages", small: "English, Hindi, French and Punjabi", colour: "pink" }
    ],
    contact: "Say hello."
  },

  // The Side quests page
  quests: {
    title: "Side quests",
    line: "Things I write, film and make along the way.",
    writing: {
      title: "Writing",
      line: "My Substack articles will live here.",
      blank: "Still writing the first one…",   // shows until there's an article
      // Add an article like this. Newest first.
      // { title: "Name of the article", line: "One sentence about it.", date: "January 2027", url: "https://..." }
      articles: []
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
        { x: 975, y: 275, tilt: 4, big: "~50 physios", small: "told us what goes wrong at home" },
        { x: 960, y: 455, tilt: -3, big: "Either leg", small: "one brace, left or right" }
      ],
      scraps: [{ x: 700, y: 590, w: 230, tilt: 3, image: "legato-exploded.jpg", alt: "Line drawing of the electronics inside the brace" }]
    },
    {
      id: "shredder", group: "projects", colour: "aqua", title: "Paper shredder", line: "for papers you won't keep",
      x: 1180, y: 205, w: 360, tilt: 1.5, image: "shredder-66.jpg", alt: "Pale grey faceted paper shredder model with a red slider",
      notes: [
        { x: 1515, y: 275, tilt: -3, big: "1 slider", small: "is the only control" },
        { x: 1525, y: 455, tilt: 4, big: "3 mm walls", small: "all the way round, so it moulds cleanly" }
      ],
      scraps: [{ x: 1235, y: 585, w: 230, tilt: -4, image: "shredder-69.jpg", alt: "Close-up of the red slider" }]
    },
    {
      id: "crisis", group: "projects", colour: "pink", title: "Crisis", line: "for cities after a wildfire",
      x: 1720, y: 205, w: 380, tilt: -1.5, image: "crisis.jpg", alt: "Red patterned cover of the Crisis board game",
      notes: [
        { x: 2075, y: 275, tilt: 3, big: "5 playtests", small: "and a lot of broken promises" },
        { x: 2085, y: 455, tilt: -3, big: "2× the price", small: "so almost nobody built green" }
      ],
      scraps: [{ x: 1745, y: 560, w: 210, tilt: -5, image: "crisis-play.jpg", alt: "Wooden tiles on the Crisis city map" }]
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
