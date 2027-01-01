// The words and pictures on the landing page, Projects, Side quests and Rosa's corner.
// The in-depth project pages are in cases.js.
//
// column  which of the three columns on the projects page it sits in
// focus   which part of a cropped picture stays in view (0% top, 100% bottom)
// tilt    how crooked it is, in degrees
// colour  lime, aqua, lilac, orange, pink or yellow
// TODO    anything starting with "TODO" shows up as a dashed reminder until you replace it

window.BOARD = {
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rosaleamatta" },
    { label: "Resume", url: "rosalea-matta-cv.pdf" },
    { label: "Email", url: "mailto:rosaleamatta@gmail.com,rosalea.matta2024@bitsdesign.edu.in" },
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
      "I like finding that one small thing that makes something annoying to use, and then building version after version until it stops being annoying.",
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
      { title: "Gold in 10m air pistol", text: "I picked up shooting as a summer project. In 2025 I won team gold at the Chandigarh State Shooting Championship and qualified for the pre-nationals.", photo: "home/shooting.jpg", alt: "Rosalea at an indoor range, arm out, aiming an air pistol at the targets", focus: "82%" },
      { id: "paper", title: "I made paper out of a weed", text: "Lantana camara is an invasive weed that’s taken over about 13 million hectares of India. Three of us from college started Lantana & Co., and we make paper out of it by hand.", photo: "lantana/press.jpg", alt: "Rosalea pressing a wooden frame onto cloth, next to two wet sheets of dark green paper" },
      { title: "Regional finals with BeeAlive", text: "BeeAlive is our project about how people live with honeybees. My teammate and I made it to the South Asia and Middle East finals of Stanford's Global Sustainability Challenge.", photo: "home/beealive.jpg", alt: "Rosalea and a teammate, arms crossed, in front of a whiteboard covered in BeeAlive notes", focus: "90%" }
    ],

    // Working experience, from the resume. Newest first.
    work: {
      title: "Where I've worked",
      list: [
        { when: "Jan 2026 to now", role: "Co-founder", place: "Lantana & Co., Maharashtra", text: "We turn farm waste and invasive plants into stuff you can actually use. I've been looking into what the fibres are made of, how to process them and how the material performs.", link: { label: "See the paper", url: "#paper" } },
        { when: "Jun to Jul 2026", role: "Practice School intern", place: "BIOMADE lab, BITS Pilani, Goa", text: "I came up with ideas for a mechanical rehab device and built them into mechanisms and physical prototypes.", link: { label: "Read what I learnt there", url: "article.html?a=defend" } },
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
    promise: "I only save your city, your country and a count. I don’t keep names or IP addresses."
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
        { title: "Beyond ABCs", line: "What stories did for the kids at DIR, from when I made a board game with them", photo: "articles/stories-cover.jpg", alt: "Rosalea playing the card game with a group of children, seen from behind them", article: "stories" }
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

  // The projects page. One row for each group, in this order.
  groups: [
    { id: "product", name: "Product design" },
    { id: "research", name: "Design research" },
    { id: "quests", name: "Visual design" } // these are also on the Side quests page
  ],

  // The strings between projects: what two of them have in common. Keep the labels short.
  // "at" slides the label along the string, from 0 to 1.
  // phone: false leaves it out on phones, where it would run behind another project.
  threads: [
    { from: "legato", to: "shredder", label: "a motor inside both", colour: "orange", at: 0.5 },
    { from: "shredder", to: "dapple", label: "both shown in pieces", colour: "aqua", at: 0.5 },
    { from: "legato", to: "dirghayu", label: "both help you keep going", colour: "yellow", at: 0.5, phone: false },
    { from: "crisis", to: "dirghayu", label: "both run on cards", colour: "pink", at: 0.5 },
    { from: "dirghayu", to: "nimbu", label: "a blessing and a charm", colour: "lime", at: 0.5 },
    { from: "fractals", to: "kaleido", label: "both kaleidoscopes", colour: "lilac", at: 0.5 }
  ],

  projects: [
    {
      id: "legato", column: 1, group: "product", colour: "orange", title: "Legato", line: "for knees getting stronger",
      image: "legato.jpg", alt: "Render of a white and black robotic knee brace",
      notes: [
        { tilt: 4, big: "~50 physios", small: "told us what goes wrong at home" },
        { tilt: -3, big: "Either leg", small: "one brace, left or right" }
      ]
    },
    {
      id: "shredder", column: 2, group: "product", colour: "aqua", title: "Paper shredder", line: "for classrooms and art studios",
      image: "shredder-66.jpg", alt: "Pale grey faceted paper shredder model with a red slider",
      notes: [
        { tilt: -3, big: "1 slider", small: "forward, off, reverse" },
        { tilt: 4, big: "15 colours", small: "before I picked blue" }
      ]
    },
    {
      id: "dapple", column: 3, group: "product", colour: "lime", title: "Dapple", line: "for less screen and more sound",
      image: "dapple.jpg", alt: "Green pocket music player made of three hinged triangles, with a speaker, a play dial and a screen",
      notes: [
        { tilt: 3, big: "3 triangles", small: "that fold into one" },
        { tilt: -4, big: "25 min", small: "focus timer under the song" }
      ]
    },
    {
      id: "crisis", column: 3, group: "research", colour: "pink", title: "Crisis", line: "for cities after a wildfire",
      image: "crisis.jpg", alt: "Red patterned cover of the Crisis board game",
      notes: [
        { tilt: 3, big: "5 playtests", small: "and a lot of broken promises" },
        { tilt: -3, big: "2× the price", small: "so almost nobody built green" }
      ]
    },
    {
      id: "dirghayu", column: 2, group: "research", colour: "yellow", title: "Dirghāyu", line: "for a long, steady life",
      image: "dirghayu-hand.jpg", alt: "A hand holding a blue card about early morning light",
      notes: [
        { tilt: -3, big: "1 card", small: "with one small thing to do now" },
        { tilt: 4, big: "No Wi-Fi", small: "so it can't nag you" }
      ]
    },
    {
      id: "fractals", column: 2, group: "quests", colour: "aqua", title: "Fractals of Life", line: "for slow looking",
      image: "fractals.mp4", focus: "30%", alt: "Moving poster of a blue kaleidoscope flower made of shells",
      notes: [{ tilt: -4, big: "It moves", small: "shells, mirrored in p5.js" }],
      story: "A study of symmetry and scale, based on sea shells and the way nature keeps repeating its shapes.",
      made: "p5.js"
    },
    {
      id: "kaleido", column: 3, group: "quests", colour: "pink", title: "Kaleidocosm", line: "for planets that bloom",
      image: "kaleido.jpg", alt: "Kaleidoscope flowers arranged like planets in orbit",
      notes: [{ tilt: 4, big: "Made in code", small: "then arranged like a solar system" }],
      story: "TODO: two sentences on how the kaleidoscopes work."
    },
    {
      id: "nimbu", column: 1, group: "quests", colour: "lime", title: "Nimbu Mirchi", line: "for scaring off bad luck",
      wide: true, image: "nimbu.jpg", alt: "Two umbrellas in green and yellow with the words 404 evil eye not found",
      notes: [{ tilt: -4, big: "404", small: "evil eye not found" }],
      story: "TODO: two sentences on where this came from and how you made it."
    }
  ]
};
