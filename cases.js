// The in-depth project pages. Change the words here.
//
// A project page is a header plus a list of chapters:
//
//   projectid: {
//     summary: "One or two sentences. What is it, and who does it help?",
//     facts:   [["My part", "..."], ["Team", "..."]],
//     chapters: [ { name: "short name for the ruler", title: "Say what you found out.", blocks: [ ... ] } ]
//   }
//
// Blocks you can use in a chapter, in any order:
//
//   "A paragraph of text."
//   { photo: "file.jpg", alt: "what it shows", caption: "..." }        one big picture
//   { photos: [ { photo, alt, caption }, ... ] }                       two or more side by side
//   { side: { photo, alt, caption }, text: ["...", "..."] }            picture next to text
//   { numbers: [ { big: "3", small: "hand types" } ] }                 big numbers
//   { notes: [ { big: "...", small: "..." } ] }                        sticky notes
//   { flow: ["This happens", "then this", "then this"] }               cause and effect
//   { steps: [ { big: "Week 1", small: "..." } ] }                     a timeline
//   { tests: [ { photo, name, good, bad } , { ..., kept: true } ] }    versions you tried
//   { quote: "...", by: "who said it" }                                something a person told you
//
// Pictures go in the images folder. Anything starting with "TODO" shows as a dashed reminder.
// Side quests don't need an entry here. Their page is built from "story" in content.js.

window.CASES = {
  legato: {
    summary: "A robotic knee brace for older adults who do their rehab exercises at home. It changes the load as the knee moves, so no part of the lift is too much.",
    facts: [
      ["My part", "TODO: what did you do yourself? Research, CAD, app, renders?"],
      ["Team", "Team project"],
      ["With", "BIOMADE Lab, BITS Pilani Goa, for the physiotherapist survey"],
      ["When", "TODO: month and year, and how many weeks"],
      ["Stage", "CAD and app design. No working prototype yet."]
    ],
    chapters: [
      {
        name: "Problem",
        title: "The same weight feels different at every angle.",
        blocks: [
          "Knee osteoarthritis has no cure, so people are sent home to build strength with ankle weights and bands. But a knee isn't equally strong all the way up. A weight that feels fine at the start of a lift can be too much near the top.",
          { numbers: [{ big: "48M", small: "people in India live with knee osteoarthritis (2021)" }, { big: "70%", small: "of patients, at most, don't fully follow their home programme" }] },
          { flow: ["The load gets too heavy", "It hurts halfway up", "People skip sessions", "Nobody sees until the next visit"] }
        ]
      },
      {
        name: "Physios",
        title: "We asked about 50 physiotherapists what goes wrong at home.",
        blocks: [
          { numbers: [{ big: "70%", small: "see exercises done too fast" }, { big: "60%", small: "see poor control" }, { big: "58%", small: "see people stop short of the full range" }] },
          "Most of them still prescribe the simplest tools. Of 48 who treat patients, 39 use bands and 34 use ankle weights. Only 3 use the machines that can match a person's strength.",
          { quote: "“I would make resistance automatically adapt to the patient’s strength and knee angle throughout the movement.”", by: "A physiotherapist in the survey" }
        ]
      },
      {
        name: "Question",
        title: "We asked the question twice.",
        blocks: [
          { notes: [
            { big: "First try", small: "How might we make strength training at home easier and more effective?" },
            { big: "Second try", small: "How might we match the load to a person's strength at every angle, and help them keep going?" }
          ] },
          "The second one told us what to build: something that knows where the knee is, and changes the load to suit."
        ]
      },
      {
        name: "Idea",
        title: "Let the load follow the knee.",
        blocks: [
          { photo: "legato-curve.jpg", alt: "Graph of resistance against knee angle. The ankle weight climbs as the leg straightens, while Legato's line falls.", caption: "An ankle weight gets harder as the leg straightens. Legato's target eases off. Strength data from Lanferdini et al. (2015)." },
          { steps: [
            { big: "Find the range", small: "You move your leg freely, and the brace notes where it's comfortable." },
            { big: "Weigh the leg", small: "It lifts your relaxed leg to feel how heavy it is." },
            { big: "Test three angles", small: "You push for three seconds at each one." },
            { big: "Draw your curve", small: "It works out the load for every angle." }
          ] },
          "The physiotherapist still sets the programme and the overall load. If someone can't lift their leg yet, a separate mode helps them up."
        ]
      },
      {
        name: "Product",
        title: "One brace, left leg or right.",
        blocks: [
          { photo: "legato.jpg", alt: "Render of the white and black knee brace", caption: "CAD render" },
          { side: { photo: "legato-leg.jpg", alt: "The lower half of the brace strapped to a shin", caption: "The shin bar slides to fit long and short legs" },
            text: ["The body is symmetrical, so the same brace fits either leg. Clinics only need to stock one kind.", "Four wide straps spread the pull across the thigh and shin.", "It plugs into the wall. That means no battery to charge, and less weight on the leg."] },
          { photo: "legato-exploded.jpg", alt: "Line drawing of the circuit boards, fans and motor driver inside the thigh shell", caption: "What sits inside the thigh shell" }
        ]
      },
      {
        name: "App",
        title: "The app cheers you on and tells your physio the truth.",
        blocks: [
          { photo: "legato-app.jpg", alt: "Phone screens from the Legato app", caption: "Set up, track, celebrate, check in" },
          "In one study, patients wrote down 220 exercises. Hidden sensors counted 176. Legato counts for you, asks how your knee feels before each session, and flags a hard one for the next visit."
        ]
      },
      {
        name: "Next",
        title: "It still has to prove itself.",
        blocks: [
          "The load, speed and weight are targets we worked out on paper. None of them has been measured yet.",
          { steps: [
            { big: "On a bench", small: "Measure the load at several angles, and see what happens if a sensor fails." },
            { big: "On people", small: "Fit it with a physiotherapist and older adults. Can they put it on alone?" },
            { big: "In a clinic", small: "Rent out a few and see who keeps using them." }
          ] },
          "TODO: what did this project teach you?"
        ]
      }
    ]
  },

  shredder: {
    summary: "A tall, faceted paper shredder for your desk. One red slider works the whole thing.",
    facts: [
      ["My part", "TODO: what did you do yourself?"],
      ["Team", "TODO: solo or group?"],
      ["Course", "CAD 2, semester 5"],
      ["When", "TODO: month and year, and how many weeks"],
      ["Size", "300 × 145 × 329 mm"]
    ],
    chapters: [
      {
        name: "Problem",
        title: "Why another shredder?",
        blocks: [
          "TODO: who is this for, and what was wrong with the shredders they had?",
          { photo: "TODO: a photo of an ordinary shredder, or the desk this is meant for" }
        ]
      },
      {
        name: "Slider",
        title: "Everything is quiet except the one thing you touch.",
        blocks: [
          { photo: "shredder-slider.jpg", alt: "Close-up render of a red slider on a blue body", caption: "The only control" },
          { photos: [
            { photo: "shredder-72.jpg", alt: "Hands feeding a sheet of paper into the top of the model", caption: "Paper goes in along the top" },
            { photo: "shredder-73.jpg", alt: "A hand moving the red slider on the model", caption: "One slider to work it" }
          ] }
        ]
      },
      {
        name: "Inside",
        title: "Twelve parts, from the lid to the bin.",
        blocks: [
          { photo: "shredder-exploded.jpg", alt: "Exploded view with the shell, motor and cutters, control board, housing base and waste bin labelled", caption: "Lid, works, base and bin" },
          { photo: "shredder-see.jpg", alt: "See-through view of the shredder from above and from the side", caption: "How it all sits together" }
        ]
      },
      {
        name: "Details",
        title: "Four choices that make it possible to mould.",
        blocks: [
          { tests: [
            { photo: "shredder-split.jpg", name: "One centre split", good: "The lid and bin split along the same line, so the moulds stay simple." },
            { photo: "shredder-66.jpg", name: "Soft edges", good: "5 mm fillets and 15 mm chamfers. Safe to touch, and the plastic flows easily." },
            { photo: "shredder-wall.jpg", name: "Even 3 mm walls", good: "The same thickness all round, so it doesn't warp or dent." },
            { photo: "shredder-base.jpg", name: "A separate base", good: "The motor's weight sits on a plate, not on the thin shell." }
          ] }
        ]
      },
      {
        name: "Colour",
        title: "Trying it in different light.",
        blocks: [
          { photos: [
            { photo: "shredder-blue.jpg", alt: "Teal shredder in green light", caption: "Teal" },
            { photo: "shredder-pink.jpg", alt: "Teal shredder in pink light", caption: "Pink light" },
            { photo: "shredder-orange.jpg", alt: "Grey-green shredder in orange light", caption: "Orange light" },
            { photo: "shredder-grey.jpg", alt: "Grey shredder in soft light", caption: "Grey" }
          ] },
          { photo: "shredder-render.jpg", alt: "Large render of the teal shredder against a pink wall", caption: "Render" }
        ]
      },
      {
        name: "Model",
        title: "Then it became real.",
        blocks: [
          { photos: [
            { photo: "shredder-66.jpg", alt: "The pale blue physical model from the side", caption: "The finished model" },
            { photo: "shredder-top.jpg", alt: "The model from above, showing the long paper slot", caption: "From above" }
          ] },
          { photo: "shredder-67.jpg", alt: "Front of the model with ribs and a red slider", caption: "Front" },
          "TODO: how was the model made, and what went wrong on the way?"
        ]
      },
      {
        name: "Next",
        title: "What I'd do next",
        blocks: ["TODO: what would you change now?", "TODO: did anyone try it on their desk? What did they say?"]
      }
    ]
  },

  crisis: {
    summary: "A board game about rebuilding a city after a wildfire. We made it to find out how people bargain when there isn't enough for everyone.",
    facts: [
      ["My part", "TODO: what did you do yourself?"],
      ["Team", "Team of three"],
      ["Course", "The Languages of Design"],
      ["When", "2025"],
      ["Tested", "Five games, one of them at IDC, IIT Bombay"]
    ],
    chapters: [
      {
        name: "Problem",
        title: "After a fire, everyone wants a different city.",
        blocks: [
          "We looked at wildfires in California, Maui and Australia. The fire was only the start. Aid got stuck, rebuilding cost too much, and poorer communities were pushed out.",
          { photo: "crisis-map.jpg", alt: "Diagram of coloured columns on a grid, linking big problems to smaller ones", caption: "Six big problems, and the smaller ones underneath them" }
        ]
      },
      {
        name: "Why a game",
        title: "People tell you they'd be fair. A game shows you.",
        blocks: [
          "Ask someone how they'd rebuild and you'll get a sensible answer. Give them a role, a little money and a clock, and they start making deals.",
          { photos: [
            { photo: "crisis-idea.jpg", alt: "Early drawing of the board with a map in the middle and stages around the edge", caption: "First idea: a crisis stage, then a rebuilding stage" },
            { photo: "crisis-idea2.jpg", alt: "Drawing of a map on rice paper under a metal grid", caption: "We wanted to burn a paper map, so every game started differently" }
          ] }
        ]
      },
      {
        name: "The game",
        title: "One burnt city, three people, never enough money.",
        blocks: [
          { steps: [
            { big: "It burns", small: "Players get a city map with part of it already gone." },
            { big: "60 seconds", small: "The government sends help. When time's up, nothing moves." },
            { big: "Make a deal", small: "Everyone argues over what to build next, while new cards make it worse." },
            { big: "Vote", small: "After three rounds there's an election. Then you talk about what you did." }
          ] },
          { photo: "crisis-cards.jpg", alt: "Crisis, dilemma and constraint cards", caption: "Crisis, dilemma and constraint cards" },
          { side: { photo: "crisis-motive.jpg", alt: "The government's motive card", caption: "The government's motive card" },
            text: ["Government, business and citizens each get a private motive.", "They trade money, and aura. Aura is how much people like you."] }
        ]
      },
      {
        name: "Playing",
        title: "Five games, and a lot of broken promises.",
        blocks: [
          { notes: [
            { big: "“I promise to build a park!”", small: "(Disclaimer: park may or may not exist.)", colour: "lime" },
            { big: "“Foreign aid? More like foreign shame.”", small: "When the government had to ask for help", colour: "aqua" },
            { big: "“A BMW showroom? Really?”", small: "When business got to build", colour: "yellow" },
            { big: "“Govt. bik gayi!!”", small: "The government's been bought", colour: "lilac" }
          ] },
          { photos: [
            { photo: "crisis-t1.jpg", alt: "Blue and wooden tiles on the city map", caption: "Saving the religious landmark, for the good press" },
            { photo: "crisis-t4.jpg", alt: "A red dice and wooden tiles pinned on the map", caption: "Rolling for foreign aid" },
            { photo: "crisis-t2.jpg", alt: "Laser-cut trays with sticky labels", caption: "Trays for each player's tiles" }
          ] }
        ]
      },
      {
        name: "Findings",
        title: "Nobody paid extra to be green.",
        blocks: [
          { notes: [
            { big: "Cheap wins", small: "Green tiles cost twice as much, so most games didn't use a single one." },
            { big: "Trust is short", small: "Alliances formed fast and fell apart faster." },
            { big: "Big things first", small: "Power plants were saved. Poisoned land waited until the end." }
          ] },
          { quote: "“I would never build something sustainable even if it was half price!”", by: "A player at IDC, IIT Bombay" }
        ]
      },
      {
        name: "Result",
        title: "The game became a survival guide.",
        blocks: [
          "We turned what we saw into principles for anyone designing in a crisis. One of them: make sustainability the standard, not the sacrifice.",
          { photos: [
            { photo: "crisis-book.jpg", alt: "Orange cover that reads How to Survive 101, Designers' Edition", caption: "How to Survive 101" },
            { photo: "crisis-principles.jpg", alt: "Page of design principles in orange shapes", caption: "The principles" }
          ] }
        ]
      },
      {
        name: "Next",
        title: "What version two needs",
        blocks: [
          { notes: [
            { big: "Two citizens", small: "One rich and one poor, because they don't want the same things." },
            { big: "A timer", small: "So a crisis feels like one." },
            { big: "A bigger map", small: "With land outside the burnt part to fight over." }
          ] },
          "These came from the feedback at IDC.",
          "TODO: did you make any of these changes?"
        ]
      }
    ]
  }
};

// Builds a page for a project that has no entry above, and marks what's missing.
window.caseFor = (project) => {
  if (window.CASES[project.id]) return window.CASES[project.id];
  return {
    summary: "",
    facts: [["Made with", project.made || "TODO: what did you use?"], ["When", "TODO: month and year"]],
    chapters: [
      { name: "Piece", title: project.title, blocks: [{ photo: project.image, alt: project.alt, caption: project.title }] },
      { name: "Story", title: "Where it came from", blocks: [project.story || "TODO: two sentences on where this came from."] },
      { name: "Making", title: "How I made it", blocks: [{ photos: [{ photo: "TODO: a sketch or early try" }, { photo: "TODO: halfway through" }] }, "TODO: what was tricky, and what surprised you?"] }
    ]
  };
};
