// The in-depth project pages. Change the words here.
//
// A project page is a header plus a list of chapters:
//
//   projectid: {
//     summary: "One or two sentences. What is it, and who does it help?",
//     facts:   [["My part", "..."], ["Team", "..."]],
//     chapters: [ { name: "short name for the ruler", title: "Say what you found out.", blocks: [ ... ] } ]
//     Leave out name to keep a chapter under the ruler mark before it.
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
//   { scenes: [ { photo, alt, text }, ... ] }                         a drawn story, joined by one line (use see-through .png drawings)
//   { steps: [ { big: "Week 1", small: "..." } ] }                     a timeline
//   { tests: [ { photo, name, good, bad } , { ..., kept: true } ] }    versions you tried
//   { sketches: [ { photo, alt, name, text }, { ..., kept: true } ] }   sketches on white, with the chosen one big
//   { found: [ { photo, alt, big, small } ] }                         photos with a small sticky note under each
//   { quote: "...", by: "who said it" }                                something a person told you
//   { link: "Words to click", url: "https://..." }                     a link to somewhere else
//   { model, shade, still, alt, caption, colours }                     a 3D model you can turn (files are in the models folder)
//
// To open a page with a film, add  film: { file: "name.mp4", still: "name.jpg", alt: "..." }  next to summary.
// To show a page's images straight, with no white frame, add  plain: true  next to summary.
//
// Pictures go in the images folder. Anything starting with "TODO" shows as a dashed reminder.
// Side quests don't need an entry here. Their page is built from "story" in content.js.

window.CASES = {
  legato: {
    summary: "A robotic knee brace for older adults who do their rehab at home. The load changes as the knee straightens, so no part of the lift is too much.",
    facts: [
      ["Team", "Rosalea, Koutilya, Harshit, Atharva and Dhruv"],
      ["My part", "Research and visualisation"],
      ["Made for", "A Design × AI Sprint on robotics for longevity"],
      ["With", "BIOMADE Lab, BITS Pilani Goa, for the physiotherapist survey"],
      ["When", "December 2026"],
      ["Stage", "CAD and app design. No working prototype yet."]
    ],
    chapters: [
      {
        name: "Problem",
        title: "What knee osteoarthritis does",
        blocks: [
          "The cushioning between the bones wears thin, and the joint gets stiff and swollen. Stairs start to hurt. So does getting up after you've been sitting for a while.",
          "Over time people move less, and need more help with ordinary things. We wanted to help them stay on their feet for longer.",
          { numbers: [
            { big: "48M", small: "people in India live with knee osteoarthritis (2021)" },
            { big: "365M", small: "people worldwide (2019)" },
            { big: "73%", small: "of people with osteoarthritis are over 55" }
          ] }
        ]
      },
      {
        name: "Treatments",
        title: "What people can do about it now",
        blocks: [
          "There's no cure yet. The treatments are there to ease the pain and keep people moving.",
          { treatments: [
            { icon: "leg", name: "Exercise and physio", text: "It makes the leg stronger and the knee easier to move. This is the one that builds strength back, so we started here. The exercise we picked is the seated knee extension: sit on a chair, straighten your leg, lower it again." },
            { icon: "scale", name: "Losing weight", text: "Less body weight means less load on the knee." },
            { icon: "pills", name: "Painkillers", text: "They ease the pain and swelling. They don't bring strength back." },
            { icon: "stick", name: "Braces and walking sticks", text: "They support you while you get on with your day." },
            { icon: "knee", name: "Surgery", text: "A knee replacement, if it's still very bad after trying the rest." }
          ] },
          { sources: "From the NICE guideline on osteoarthritis (NG226, 2022)." }
        ]
      },
      {
        name: "Rehab week",
        title: "A typical week of knee rehab",
        blocks: [
          "Some days you see a physiotherapist. The other days you do the same exercises at home. The plan is different for everyone, but a week could look like this.",
          { week: [["Sunday", "clinic"], ["Monday", "home"], ["Tuesday", "clinic"], ["Wednesday", "home"], ["Thursday", "home"], ["Friday", "home"], ["Saturday", "clinic"]],
            stages: [
              { at: "clinic", name: "First assessment", text: "The physio checks how strong the knee is and how far it moves. Then they decide how many reps, how much resistance and how often." },
              { at: "home", name: "Home exercise", text: "The patient does those exercises alone until the next visit." },
              { at: "clinic", name: "Follow-up", text: "The physio looks at how it's going and changes the plan if it needs changing." }
            ] },
          "So for four days out of seven, nobody is there to see how the exercise went."
        ]
      },
      {
        name: "At home",
        title: "The challenge of sticking to it at home",
        blocks: [
          "When the clinic visits end, people lose the feedback and support that kept them going. A lot of them stop.",
          { diary: { wrote: 220, counted: 176, title: "Knee exercises", note: "In one study, patients wrote down 220 exercises. Sensors hidden in their ankle weights counted 176." },
            still: { title: "Still doing the exercises", rows: [{ share: 57.8, when: "after 3 months" }, { share: 30.1, when: "after 5 years" }] },
            also: [
              { big: "Up to 70%", small: "of patients don't fully follow their home programme." },
              { big: "44 to 49%", small: "of home sessions were missed over 24 weeks, in two groups with knee osteoarthritis." }
            ] },
          { notes: [
            { big: "It hurts", small: "pain and tiredness make it hard to carry on" },
            { big: "Is it working?", small: "they aren't sure the exercises help" },
            { big: "No one's there", small: "the physio stops checking in after the visits" },
            { big: "Do what?", small: "a few spoken instructions aren't enough" }
          ] },
          { sources: "From Essery et al. (2017), Bennell et al. (2014), Pisters et al. (2010) and Nicolson et al. (2018)." }
        ]
      },
      {
        name: "Physios",
        title: "We asked about 50 physiotherapists what goes wrong",
        blocks: [
          { numbers: [{ big: "70%", small: "see exercises done too fast" }, { big: "60%", small: "see poor control" }, { big: "58%", small: "see people stop short of the full range" }] },
          "Most of them give people the simplest tools. Of the 48 who treat patients, 39 use resistance bands and 34 use ankle weights. Only 3 use isokinetic machines, the big ones you find in clinics.",
          { quote: "“I would make resistance automatically adapt to the patient’s strength and knee angle throughout the movement.”", by: "A physiotherapist in the survey" }
        ]
      },
      {
        name: "The load",
        title: "Why the end of the lift is the hardest",
        blocks: [
          "Your knee is strongest when it's partly bent and gets weaker as it straightens. An ankle weight does the opposite. It pulls harder the straighter your leg gets.",
          {
            // For each knee angle: how strong the knee is, and what a 2.5 kg ankle weight asks of it (both in Nm, read off the graph in the deck)
            lift: [[90, 83, 0], [75, 97, 2.54], [60, 100, 4.91], [45, 71, 6.94], [30, 43, 8.5]], target: 5,
            caption: "Drag to straighten the leg. Strength is the average of an osteoarthritis study group, roughly read from Lanferdini et al. (2015). 5% is an example target for Legato, not a tested number."
          }
        ]
      },
      {
        title: "So we rewrote our question",
        blocks: [
          { notes: [
            { big: "First try", small: "How might we make strength training at home easier and more effective?" },
            { big: "Second try", small: "How might we match the load to a person's strength at every angle, and help them keep going?" }
          ] },
          "The second one told us what to build. It had to know where the knee is, and change the load to suit."
        ]
      },
      {
        name: "How it works",
        title: "First it learns your knee",
        blocks: [
          "Legato runs a short set-up before you start. We're aiming for 30 seconds.",
          { steps: [
            { big: "Find the range", small: "You move your leg freely, and the brace notes where it's comfortable." },
            { big: "Weigh the leg", small: "It gently lifts your relaxed leg to feel how heavy it is." },
            { big: "Test your strength", small: "You push against it for three seconds, at three angles." },
            { big: "Set the load", small: "It works out how much to resist at every angle." }
          ] },
          "The physiotherapist still decides the plan and the overall load. If someone can't lift their leg on their own yet, a separate mode helps them up."
        ]
      },
      {
        title: "Fitted at the clinic, used at home",
        blocks: [
          { photos: [
            { photo: "legato-use-fit.jpg", alt: "A physiotherapist fits the brace on an older man's leg", caption: "The physio fits the brace and sets the plan." },
            { photo: "legato-use-start.jpg", alt: "The man sits on a chair at home and fastens the straps", caption: "At home, you sit down and fasten the straps." },
            { photo: "legato-use-lift.jpg", alt: "The man straightens his leg with the brace on", caption: "You do the set. If you stop halfway, it notes how far you got." },
            { photo: "legato-use-review.jpg", alt: "The man looks at the app on his phone", caption: "You see how it went, and can share it with your physio." }
          ] },
          { sources: "These four pictures are AI generated, and the brace looks a little different in them." }
        ]
      },
      {
        name: "The brace",
        title: "One brace for either leg",
        blocks: [
          { photo: "legato.jpg", alt: "Render of the white and black knee brace", caption: "Our CAD render" },
          { side: { photo: "legato-leg.jpg", alt: "The lower half of the brace strapped to a shin", caption: "The shin bar slides to fit long and short legs" },
            text: ["The body is symmetrical, so the same brace fits a left or a right leg.", "Four wide straps hold it to the thigh and shin, with padding underneath so the hard parts don't dig in.", "It plugs into the wall, so there's no battery to charge. We're aiming for under 2 kg."] },
          { circuit: "legato-circuit.png", alt: "Line drawing of the parts inside the thigh shell", caption: "Inside the thigh shell",
            // across and down, in percent of the picture
            parts: [[11.4, 61.3, "Cooling fan"], [33.2, 36.6, "Controller", "the small computer"], [54.6, 52.9, "Motor driver", "tells the motor how hard to push"], [73.6, 48.8, "Voltage converter", "24 V down to 5 V"], [81, 29.7, "Brake resistor", "turns extra energy into heat"]] }
        ]
      },
      {
        name: "The app",
        title: "The app keeps the diary for you",
        blocks: [
          "The brace measures every rep and the app writes it down. At the next visit, the patient and the physio can look at what really happened.",
          { app: [
            { when: "Once, at the start", screens: [
              { photo: "legato-app-calibrate.webp", alt: "App screen: Push as hard as you comfortably can, with a drawing of the leg at 30 degrees", name: "Set-up", text: "One instruction at a time, with a drawing of where your leg should be. You can go back and redo a step." }
            ] },
            { when: "Every session", screens: [
              { photo: "legato-app-home.webp", alt: "App screen: Welcome, Lakshmi, with goals and a Start next session button", name: "Home", text: "Your goals, and one big button to start." },
              { photo: "legato-app-checkin.webp", alt: "App screen: How is your knee feeling today? Good, Neutral or Flared", name: "Check-in", text: "You say how the knee feels first. Hard or short sessions get flagged for the physio." },
              { photo: "legato-app-session.webp", alt: "App screen: Rep 1 of 7 with a load of 0.8 kg", name: "The set", text: "It counts your reps and shows the load as you go." }
            ] },
            { when: "After four weeks", screens: [
              { photo: "legato-app-milestone.webp", alt: "App screen: Well done, Lakshmi! 4 weeks complete, from 0.7 kg to 1 kg", name: "A small win", text: "Going from 0.7 kg to 1 kg is worth celebrating. You can share the card, so your family can follow along." }
            ] }
          ] }
        ]
      },
      {
        name: "Next",
        title: "What we still have to test",
        blocks: [
          "The load, speed and weight are targets we worked out on paper. We haven't measured any of them on a real brace yet.",
          { steps: [
            { big: "On a bench", small: "Measure the load at several angles, and see what happens if a sensor fails." },
            { big: "On people", small: "Fit it with a physiotherapist and older adults. Can they put it on alone?" },
            { big: "In a clinic", small: "Rent out a few and see who keeps using them." }
          ] },
          "The plan is for clinics to buy the brace and rent it out, for about ₹6,500 every four weeks. When someone gets too strong for it, they give it back and carry on at the gym."
        ]
      }
    ]
  },

  shredder: {
    summary: "A compact paper shredder I designed for classrooms, art studios and craft desks. You run it with one slider on the front.",
    facts: [
      ["My part", "I did the sketches, foam model, CAD, renders and the painted model"],
      ["Team", "Five of us did the product analysis together. The design after that is my own."],
      ["Course", "Physical Product Design, semester 5"],
      ["When", "August to December 2026"],
      ["Size", "329 mm tall, 300 mm wide, 145 mm deep"],
      ["Stage", "Full CAD and a painted model that doesn't shred"]
    ],
    chapters: [
      {
        name: "3D model",
        title: "The final design",
        blocks: [
          {
            model: "shredder.glb", shade: "shredder-shade.jpg", still: "shredder-66.jpg",
            alt: "3D model of a tall, faceted paper shredder with ribs around the bin and a slider on the front.",
            caption: "My CAD model. Drag it to turn it around, or tap a colour to see the other sets I tried.",
            // name, lid, bin, slider
            colours: [
              ["Cloud blue (the final one)", "#A3C5DD", "#A3C5DD", "#FF764B"],
              ["Cloud and frost", "#A3C5DD", "#E3E8EA", "#FF764B"],
              ["Cloud and terracotta", "#A3C5DD", "#F1EEE8", "#B9654A"],
              ["Deep green", "#2F5A3E", "#2F5A3E", "#F1EEE8"],
              ["Green and sage", "#2F5A3E", "#8FA68A", "#FF764B"],
              ["Green and frost", "#2F5A3E", "#E3E8EA", "#CDB89B"],
              ["Terracotta", "#B9654A", "#B9654A", "#F1EEE8"],
              ["Terracotta and cloud", "#B9654A", "#C9DCEB", "#2F5A3E"],
              ["Clay and warm white", "#D49A7A", "#F1EEE8", "#7A4B35"],
              ["Slate and salmon", "#7C95AE", "#C9DCEB", "#FF764B"],
              ["Slate mono", "#7C95AE", "#7C95AE", "#F1EEE8"],
              ["Graphite and cloud", "#5A5D60", "#A3C5DD", "#FF764B"],
              ["Charcoal office", "#2E2F31", "#5A5D60", "#CDB89B"],
              ["Warm white and green", "#F1EEE8", "#2F5A3E", "#B9654A"],
              ["Champagne and sage", "#CDB89B", "#8FA68A", "#2F5A3E"]
            ]
          }
        ]
      },
      {
        name: "Problem",
        title: "Why a paper shredder?",
        blocks: [
          "Paper shredders are designed as office equipment. They look boring, and they feel out of place in a classroom or an art studio.",
          "But people there can use shredded paper for collages, paper installations, packaging and other craft work. So I wanted to design a small one that could sit on a desk in a school or a studio."
        ]
      },
      {
        name: "Teardown",
        title: "Taking a shredder apart",
        blocks: [
          "Before designing anything, five of us studied a 6-sheet STöK shredder. We opened it up, laid out the parts and worked out what each one does.",
          { photo: "shredder-parts.jpg", alt: "All the parts of a black paper shredder laid out and numbered, from the slider switch and top shell to the cutters, gears, motor and bottom shell", caption: "The parts of the lid, in the order they fit together" },
          { photos: [
            { photo: "shredder-open.jpg", alt: "The shredder's lid opened up, with the motor, circuit board and cutters inside", caption: "Inside the lid" },
            { photo: "shredder-gears.jpg", alt: "The two halves of the gearbox with its five gears and four screws", caption: "The gearbox" },
            { photo: "shredder-cutters.jpg", alt: "Two cutter shafts between two black paper guides", caption: "The cutter shafts and paper guides" }
          ] }
        ]
      },
      {
        title: "What was annoying about using it",
        blocks: [
          "We used it ourselves and watched six other people use it. These were the main problems.",
          { found: [
            { photo: "shredder-on.jpg", alt: "The black shredder standing on a wooden table", big: "Is it on?", small: "People weren't sure AUTO was working. Some picked REV because the motor starts right away." },
            { photo: "shredder-jam.jpg", alt: "Hands pulling stuck strips of paper out of the shredder", big: "It jams", small: "Reverse didn't always help, so people used their hands, toothpicks or pencils." },
            { photo: "shredder-full.jpg", alt: "The bin full of paper strips, seen from above", big: "Is it full?", small: "You can't see through the bin. You have to open it to check." }
          ] }
        ]
      },
      {
        name: "Form",
        title: "Finding a shape",
        blocks: [
          "I looked at things people choose to keep on their tables instead of hiding them. These three gave me the most ideas.",
          { notes: [
            { big: "Suitcases", small: "I liked the fluted lines. They look like strips of shredded paper too." },
            { big: "Gaming consoles", small: "They fit a lot of hardware into something small." },
            { big: "Milk cartons", small: "For the angled, folded edges." }
          ] },
          "I drew my ideas over the existing mechanism, then tried them out in foam and clay.",
          { sketches: [
            { photo: "shredder-vase.jpg", alt: "Red pencil sketch of a curved, vase-shaped shredder with its bin pulled out", name: "Vases", text: "I looked at the decor people use to fill up empty spaces." },
            { photo: "shredder-coffee.jpg", alt: "Sketch of a rounded shredder with swirling windows, seen from an angle and from the front", name: "Coffee machines", text: "You can see the shredded paper inside, and the bin is easy to empty." },
            { photo: "shredder-waves.jpg", alt: "Sketch of a shredder with curved sides, seen from an angle and from the front", name: "Waves", text: "The sides curve in and out." },
            { photo: "shredder-console.jpg", alt: "Sketch of an angular shredder with two triangles cut into its side, seen from an angle, from the front and from the top", name: "Gaming consoles, the one I picked", text: "I was stuck between this and the vase. I went with this one because it's compact and it screams paper shredder the most. It has sharp chamfers and two triangles, one cut out and one caved in, which balanced the design for me.", kept: true }
          ] },
          { photos: [
            { photo: "shredder-foam-front.jpg", alt: "Foam model of the chosen shape, showing the two triangles", caption: "The same shape in foam" },
            { photo: "shredder-foam-side.jpg", alt: "The foam model from an angle", caption: "From the corner" },
            { photo: "shredder-foam-top.jpg", alt: "The foam model from above, with a slot cut along the top", caption: "The paper slot" }
          ] },
          "Carving it helped me a lot. I could see how the design looks from every angle, which I couldn't get from drawing the front and the sides."
        ]
      },
      {
        name: "Slider",
        title: "One slider to run it",
        blocks: [
          "It has three positions: forward, off and reverse. I made it salmon orange so your eyes go straight to it.",
          { photos: [
            { photo: "shredder-72.jpg", alt: "Hands feeding a sheet of paper into the top of the model", caption: "Paper goes in at the top" },
            { photo: "shredder-73.jpg", alt: "A hand moving the red slider on the model", caption: "The slider is on the front" }
          ] }
        ]
      },
      {
        name: "Inside",
        title: "Fitting everything inside",
        blocks: [
          "This was the most difficult part of the CAD. When I put the motor and cutters in, I realised my model was 1.5 cm too short, so I had to go back to the sketch and change the dimensions.",
          { photo: "shredder-exploded.jpg", alt: "Exploded view with the shell, motor and cutters, control board, housing base and waste bin labelled", caption: "How the parts stack up" },
          { photo: "shredder-see.jpg", alt: "See-through view of the shredder from above and from the side", caption: "The mechanism inside the lid" }
        ]
      },
      {
        name: "Details",
        title: "Designing it to be moulded",
        blocks: [
          { tests: [
            { photo: "shredder-split.jpg", name: "Split line", good: "The lid and the bin split along the same line, which keeps the moulds simple." },
            { photo: "shredder-66.jpg", name: "Fillets and chamfers", good: "5 mm fillets and 15 mm chamfers, so it's safe to touch and the plastic flows easily." },
            { photo: "shredder-wall.jpg", name: "3 mm walls", good: "They're the same thickness all over so the plastic doesn't warp or dent." },
            { photo: "shredder-base.jpg", name: "Base plate", good: "It holds the weight of the motor, because the outer shell is thin." }
          ] }
        ]
      },
      {
        name: "Colour",
        title: "Choosing the colours",
        blocks: [
          "I tried fifteen colour sets on the same CAD model. Black and charcoal looked like office equipment again. I went with cloud blue for both the lid and the bin, and salmon orange for the slider.",
          "The fluted lines started as decoration. Then I connected them to the line where the lid opens, so they also give you a grip to lift it.",
          { photo: "shredder-big-teal.jpg", alt: "Render of the shredder in teal against a pink wall, with an orange slider" },
          { photo: "shredder-big-close.jpg", alt: "Close-up render of the orange slider with a band of warm light across it" },
          { photo: "shredder-big-strip.jpg", alt: "Render of the shredder in shadow, with a strip of orange light falling across the slider" }
        ]
      },
      {
        name: "Making",
        title: "Making the model",
        blocks: [
          { steps: [
            { big: "Bin", small: "I cut three sides from MDF on the CNC. It only takes panels up to 24 cm, so I had to split the bin into sections, and I made the last side by hand." },
            { big: "Fluted lines", small: "I cut the strips separately and glued them on one by one. The grooves went from 1 mm to 2 mm deep because of the drill bit." },
            { big: "Lid", small: "I 3D printed it in two halves and glued them together." },
            { big: "Paint", small: "It took four coats of wood sealant, putty, an insane amount of sanding, primer and two coats of colour." }
          ] },
          { photos: [
            { photo: "shredder-cnc.jpg", alt: "A CNC machine cutting ribs into an MDF panel", caption: "Cutting a side on the CNC" },
            { photo: "shredder-ribs.jpg", alt: "Hands pressing thin MDF strips onto the bin", caption: "Gluing on the strips" },
            { photo: "shredder-lid.jpg", alt: "Hands sanding the two-part printed lid", caption: "Joining the two halves of the lid" },
            { photo: "shredder-fit.jpg", alt: "Grey lid sitting on a bare MDF bin", caption: "The lid on the bin" },
            { photo: "shredder-primer.jpg", alt: "White lid on a grey-brown bin by a window", caption: "After primer" },
            { photo: "shredder-paint.jpg", alt: "The model in pale blue on a workshop table", caption: "After the first blue coat" }
          ] }
        ]
      },
      {
        name: "Model",
        title: "The finished model",
        blocks: [
          { photos: [
            { photo: "shredder-66.jpg", alt: "The pale blue physical model from the side", caption: "Side" },
            { photo: "shredder-top.jpg", alt: "The model from above, showing the long paper slot", caption: "Top" }
          ] },
          { photo: "shredder-67.jpg", alt: "Front of the model with ribs and a red slider", caption: "Front" }
        ]
      },
      {
        name: "Next",
        title: "What I'd change",
        blocks: [
          { notes: [
            { big: "Move the slider", small: "The slider and the chamfer should go on the other side, away from the gearbox." },
            { big: "Draft angles", small: "They were hard to add with so many extruded lines on the bin." },
            { big: "Safety", small: "I still need to check the gaps inside, and how it holds up around kids." }
          ] },
          "The biggest thing I learnt was to look beyond what a product is supposed to do, and see what happens when people use it."
        ]
      }
    ]
  },

  crisis: {
    summary: "A board game about rebuilding a city after a wildfire. We made it to see how people bargain when there isn't enough for everyone.",
    facts: [
      ["Team", "Arya Gangwar, Rosalea Matta and Devansh Gautam"],
      ["Course", "The Languages of Design"],
      ["When", "2025"],
      ["Tested", "Five games, one of them at IDC, IIT Bombay"]
    ],
    chapters: [
      {
        name: "Problem",
        title: "After a fire, everyone wants a different city.",
        blocks: [
          "We studied three places that burned. In all of them the fire was only the start. Rebuilding got stuck on money, permits and who gets to decide.",
          { fires: [
            { place: "California", when: "2025", big: "57,687", unit: "acres burned", small: "Aid got stuck in paperwork, and vulnerable communities were pushed out." },
            { place: "Maui", when: "2023", big: "6,693", unit: "acres burned", small: "A building permit there takes around 400 days. The county had to make a faster one." },
            { place: "Australia", when: "2019 to 2020", big: "59.3 million", unit: "acres burned", small: "Crews were exhausted and short of equipment. Rebuilding brought back more Indigenous ways of burning." }
          ] }
        ]
      },
      {
        name: "People",
        title: "Everyone gets hit, but not in the same way.",
        blocks: [
          "The closer to the middle, the harder the fire hits. Pick a circle to see who's in it.",
          { people: [
            { name: "Government", near: true, who: [
              ["Disaster teams", "Run the evacuations with too little of everything."],
              ["Local and state government", "Pay for the rebuild, and take the blame."],
              ["City planners", "Make buildings fire-safe without running out of money."],
              ["Environment agencies", "Work out how badly the land is damaged."],
              ["Health departments", "Hospitals fill up fast."],
              ["Transport", "Get food and supplies through."]] },
            { name: "Citizens", near: true, who: [
              ["City residents", "Lose their homes and don't know what comes next."],
              ["Small shop owners", "Lose the shop, the customers, and get stuck on insurance."],
              ["Working-class families", "Lose work while everything gets more expensive."],
              ["Indigenous and rural communities", "Lose the land they live off, and often get too little aid."],
              ["Firefighters", "Worn out, short of equipment, with health risks for years after."],
              ["NGOs", "Bring relief and help people rebuild."]] },
            { name: "Business", near: true, who: [
              ["Builders", "New rules, and not enough material."],
              ["Insurance companies", "Pay out big claims, then raise their prices."],
              ["Power companies", "Fix the lines, and stop them starting the next fire."],
              ["Hotels and tourism", "Visitors stop coming."],
              ["Delivery and storage", "Damaged warehouses, and demand that keeps changing."]] },
            { name: "Media", near: true, who: [
              ["Journalists", "Shape what people believe, and where help goes."],
              ["Activists and influencers", "Raise money and put pressure on the government."],
              ["Alert services", "Send warnings and correct rumours."]] },
            { name: "Lawmakers", who: [["National and international policy", "Set building rules, relief money and tax breaks for the years after."]] },
            { name: "Aid groups", who: [["The UN, WHO and medical NGOs", "Send emergency money, medicine and advice."]] },
            { name: "Research", who: [["Universities and labs", "Study how fires spread, and make materials that don't burn easily."]] }
          ] },
          "The four groups in the middle became the four roles in our game. Media turned into the mediator, who runs the round and hands out the bad news."
        ]
      },
      {
        name: "Map",
        title: "No problem here sits on its own.",
        blocks: [
          "That's what makes it a wicked problem. Fix one part and you pull on another. We mapped what each problem is made of, and what it does to people. Pick one to follow it.",
          { web: { core: "Rebuilding a city after a fire", problems: [
            { name: "Nobody trusts anybody", colour: "lilac", parts: [["Things stay hidden", "Alliances break easily"], ["Everyone wants something else", "Everything slows down"]] },
            { name: "Business wants to look good", colour: "orange", parts: [["Help that's only for show", "Profit comes first"], ["A say in the rules", "The real causes stay"]] },
            { name: "People don't trust the government", colour: "pink", parts: [["Nobody wants more tax", "Less money to rebuild"], ["Leaning on foreign aid", "It looks weak"]] },
            { name: "Building green costs double", colour: "lime", parts: [["Not enough money", "Climate goals wait"], ["Cheap now or safe later", "Cheap wins"]] },
            { name: "Technology helps some people", colour: "aqua", parts: [["AI or human workers", "The gap gets wider"], ["Fear of losing jobs", "Useful tech comes late"]] },
            { name: "Government and citizens want different things", colour: "yellow", parts: [["Power plants before parks", "Citizens feel ignored"], ["Angry citizens", "Plans stop working"]] }
          ] } },
          { quote: "How might we show the hidden tension between people during a crisis?", by: "The question we took into the game" }
        ]
      },
      {
        name: "The game",
        title: "People tell you they'd be fair. A game shows you.",
        blocks: [
          "Ask someone how they'd rebuild and you'll get a sensible answer. Give them a role, a little money and a clock, and they start making deals.",
          { steps: [
            { big: "It burns", small: "You get a city map with part of it already gone." },
            { big: "60 seconds", small: "The government sends help. When time's up, nothing moves." },
            { big: "Make a deal", small: "Everyone argues over what to build, while new cards make it worse." },
            { big: "Vote", small: "After three rounds there's an election. Then you talk about what you did." }
          ] }
        ]
      },
      {
        title: "Every rule comes from something real.",
        blocks: [
          { rules: [
            ["Nobody knows where a fire will hit", "The burnt area changes every game"],
            ["Help never has enough time", "60 seconds to place it"],
            ["Some people have more power", "Each role has its own secret motive and special ability"],
            ["Building green costs more now and pays off later", "Green tiles cost double and earn you aura"],
            ["Money can change a decision", "Players can pay each other"],
            ["Leaders can lose their seat", "Everyone votes after round three"]
          ] }
        ]
      },
      {
        name: "Pieces",
        title: "What's on the table",
        blocks: [
          { table: { photo: "crisis-table.jpg", alt: "The game in play: a city map pinned to a board, poker chips, cards, coloured tiles and folded player screens", pins: [
            { x: 53, y: 50, big: "City map", small: "A 12 by 16 grid with houses, a power plant, a slum, a lake." },
            { x: 73, y: 95, big: "Red marker", small: "Draws where the fire got to." },
            { x: 35, y: 77, big: "Tiles", small: "Engraved with things like evacuation and emergency responders." },
            { x: 31, y: 36, big: "Blocks", small: "Go on the map as the city gets rebuilt." },
            { x: 7, y: 35, big: "Chips", small: "Money, and aura. Aura is how happy people are with you." },
            { x: 47, y: 26, big: "Dice", small: "Roll it to ask for foreign aid." },
            { x: 26, y: 12, big: "Player screens", small: "Hide your motive from the others." },
            { x: 12, y: 91, big: "Cards", small: "Crisis, dilemma and constraint." },
            { x: 14, y: 54, big: "The guide", small: "Our How to Survive booklet." }
          ] } }
        ]
      },
      {
        title: "Everyone hides what they want.",
        blocks: [
          "Each player sits behind a folded screen. Turn one around to read what only that player can see.",
          { screens: [
            { name: "Government", front: "#6d1220", back: "#ffcbc9", ink: "#003c9a", want: "Keep order, run public services and stay stable.", power: "Ask for foreign aid at any time. The dice decides if it comes." },
            { name: "Citizens", front: "#c94f12", back: "#ffdcbf", ink: "#6d1220", want: "Survive, get treated fairly and live well.", power: "Get double the government's aura and you become the government." },
            { name: "Business", front: "#1d2b7d", back: "#d6cbea", ink: "#1d2b7d", want: "Make a profit, and find new ways to make more.", power: "Get double the government's aura and you can run a monopoly." }
          ] }
        ]
      },
      {
        title: "Three kinds of cards make it harder.",
        blocks: [
          "Tap a card to turn it over.",
          { cards: [
            { name: "Crisis card", front: "crisis-card-crisis.png", back: "crisis-card-power.png", backAlt: "Power grid failure, level 3. The fire damages the city's power grid, causing widespread blackouts.", small: "Something goes wrong in the first 60 seconds, and it eats your resources." },
            { name: "Dilemma card", front: "crisis-card-dilemma.png", back: "crisis-card-housing.png", backAlt: "Urban housing. Speed up permits and risk building fire-prone neighbourhoods, or keep strict rules and leave families in shelters for years.", small: "Two bad options. Here, house people fast or build it safe." },
            { name: "Constraint card", front: "crisis-card-constraint.png", back: "crisis-card-vr.png", backAlt: "Virtual reality, with a photo of a headset on concrete.", small: "You have to use this in your plan, whether it fits or not." }
          ] }
        ]
      },
      {
        name: "Playing",
        title: "Five games, and a lot of broken promises.",
        blocks: [
          { games: [
            { photo: "crisis-game1.jpg", alt: "Players laughing around the board during the first game", title: "The factory deal", text: "The government saved a religious landmark because it looked good. Then business offered to pay for its next election.", says: ["Don't worry, government. We'll fund your re-election campaign if you let us build that factory."] },
            { photo: "crisis-game2.jpg", alt: "Four people around a table with the board, chips and cards", title: "No park, no taxes", text: "The military and the power plant came first, so citizens felt ignored. When the government asked for more tax, they said no.", says: ["I promise to build a park! (Disclaimer: park may or may not exist.)", "Foreign aid? More like foreign shame."] },
            { photo: "crisis-game3.jpg", alt: "A player reaching over the board to place a tile", title: "The coworking space", text: "Business and citizens built it together. Then came the coffee shop and the gym, and most people couldn't afford it. The new college only taught job skills, and citizens weren't happy about that either.", says: ["Not everyone wants to be a plumber or a technician."] },
            { photo: "crisis-game4.jpg", alt: "A laser-cut wooden board with handwritten labels for a hospital, shops, a school and a BMW showroom", title: "The BMW showroom", text: "Business built a showroom and a private airstrip. The government and citizens teamed up and got housing built. The poisoned land waited until the very end.", says: ["A BMW showroom? Really?"] },
            { title: "At IDC, IIT Bombay", text: "Business paid straight away, so the government made most of its deals there. Poorer citizens struggled to get the basics.", says: ["Aag lagi hai toh corporate ke liye toh opportunity hai!", "I would never build something sustainable even if it was half price!", "Govt. bik gayi!!"], means: ["There's a fire, so business sees an opportunity!", "", "The government's been bought!"] }
          ] }
        ]
      },
      {
        name: "Insights",
        title: "The same nine things kept happening.",
        blocks: [
          "We wrote down everything we saw, then grouped it. The dots show which big problem each group comes back to. Pick one to follow it.",
          { insights: {
            links: { cost: ["Building green costs too much", "#a52a0b"], ready: ["Not ready for the next fire", "#ffb84d"], tech: ["Technology helps some people", "#f2643c"], business: ["Business wants to look good", "#ff8f8f"], trust: ["Nobody trusts anybody", "#4a66f5"] },
            list: [
              { big: "Cheap beats green", small: "Green paid off later. People bought what they could afford now.", from: ["ready", "cost"] },
              { big: "Friends for now", small: "Alliances lasted as long as they were useful.", from: ["business", "trust"] },
              { big: "Honest players lost out", small: "It was hard to win against people who bluffed.", from: ["business", "trust"] },
              { big: "Keep the jobs", small: "When machines threatened work, players mixed people and machines.", from: ["trust", "tech"] },
              { big: "AI helped the rich first", small: "Faster house permits for some, lost jobs for others.", from: ["tech", "ready"] },
              { big: "Power before parks", small: "Military and energy got fixed first. Culture had to wait.", from: ["ready", "cost"] },
              { big: "No to taxes", small: "Even when it meant better services.", from: ["trust"] },
              { big: "Nothing to bargain with", small: "Citizens asked for green space, and had no way to push for it.", from: ["ready"] },
              { big: "Good for the image", small: "Business helped out when people were watching.", from: ["trust", "business"] }
            ] } }
        ]
      },
      {
        name: "Design",
        title: "What that means for designers",
        blocks: [
          "Each insight asks something of whoever designs the next recovery plan.",
          { means: [
            ["If green stays expensive", "people rebuild cheap, and it burns again", "Make the safe option the one people can afford"],
            ["If deals happen in private", "alliances fall apart when they're needed", "Make promises something you can hold people to"],
            ["If nobody can check", "rumours and bluffing win", "Let people verify what they're told"],
            ["If technology ignores jobs", "the gap gets wider", "Let people and machines share the work"],
            ["If only some can use it", "the rest get left out of the recovery", "Design for the people with the least access"],
            ["If plans stop at the emergency", "the city is safe and hard to live in", "Plan for ordinary days too"],
            ["If taxes feel invisible", "people won't pay them", "Show where the money went"],
            ["If parks can always wait", "they never get built", "Plan them with the hospital, in the same round"],
            ["If help is only for show", "people stop believing in it", "Measure what it actually changed"]
          ] }
        ]
      },
      {
        title: "The game became a survival guide.",
        blocks: [
          "We turned all of it into seven principles for anyone designing in a crisis.",
          { guide: { cover: "How to survive 101", by: "Designers' edition", rules: [
            "Make sustainability the standard, not the sacrifice.",
            "Make openness the rule, and let people check it.",
            "Use new technology fairly.",
            "Let people and machines share the work.",
            "Show people what changed, as soon as it does.",
            "Build strong cities that people still want to live in.",
            "Hold everyone to their promises for the long run."
          ] } }
        ]
      },
      {
        name: "Next",
        title: "What version two needs",
        blocks: [
          { notes: [
            { big: "Two citizens", small: "One rich and one poor, because they don't want the same things." },
            { big: "A timer", small: "So a crisis feels like one.", colour: "yellow" },
            { big: "A bigger map", small: "With land outside the burnt part to fight over.", colour: "aqua" },
            { big: "Lucky cards", small: "One card that can turn the whole game around.", colour: "lime" }
          ] },
          "All four came from the people who played it at IDC."
        ]
      }
    ]
  },

  dirghayu: {
    // The film plays at the top of the page. It lives in the images folder.
    plain: true,
    film: { file: "dirghayu.mp4", still: "dirghayu.jpg", alt: "Dirghayu film, a minute and a half: a sleepless night, then a day guided by small cards" },
    summary: "Dirghāyu means a long life. We asked what that takes today, and designed a clock that hands you one small thing to do at the right time of day.",
    facts: [
      ["Team", "Rosalea Matta and Siddharth Saripalle"],
      ["When", "December 2025"],
      ["Stage", "Research, renders, printed cards and a mock app. No working clock yet."]
    ],
    chapters: [
      {
        name: "Problem",
        title: "It started with a blessing.",
        blocks: [
          { photo: "dirghayu-blessing.jpg", alt: "Sketch of a grandson bowing to his grandparents, then wondering what it means to live long", caption: "Dirghāyuṣmān bhavaḥ: may you live a long, healthy and prosperous life" },
          "Grandparents say it when you bow to them. We wanted to know what it asks of you now."
        ]
      },
      {
        title: "A long life is five things in balance.",
        blocks: [
          { notes: [
            { big: "Physical", small: "Energy, movement, sleep, digestion and recovery" },
            { big: "Emotional", small: "Working through feelings and stress", colour: "pink" },
            { big: "Social", small: "Building and keeping real connections", colour: "yellow" },
            { big: "Intelligence", small: "Clear thinking, focus and learning", colour: "aqua" },
            { big: "Meaning", small: "Bouncing back and adapting without collapsing", colour: "lime" }
          ] },
          { photo: "dirghayu-tilt.jpg", alt: "Five cracked balls rolling down a tilted line, labelled fragmented sleep, emotional overload, hyper digital life, constant input and low recovery", caption: "How they look on an ordinary day" }
        ]
      },
      {
        title: "The cool version of life has a shadow.",
        blocks: [
          { photo: "dirghayu-cool.jpg", alt: "Hustle, independence, strength, freedom and dedication as balls, casting shadows that read sleeplessness, isolation, emotional numbing, intoxication and overwork", caption: "What we praise, and what it can hide" },
          { numbers: [{ big: "4×", small: "the risk of infection if you sleep less than six hours (Prather et al., 2015)" }, { big: "30%", small: "slower mental decline in older people with a strong sense of purpose (Boyle et al., 2012)" }] },
          "People already have plenty of advice. Most of it is a quick fix or someone else's routine. Nothing helps you notice which of the five is slipping.",
          { quote: "How might we help people notice when one of the five drifts, and guide them back?", by: "The question we designed for" }
        ]
      },
      {
        name: "Decisions",
        title: "Four choices kept it small.",
        blocks: [
          { notes: [
            { big: "Follow the day", small: "Ayurveda splits it into blocks with their own energy: vata, pitta or kapha" },
            { big: "One action", small: "Each card asks for one thing, with an easier version for busy days", colour: "pink" },
            { big: "No Wi-Fi", small: "So the clock can't turn into one more screen that wants something", colour: "aqua" },
            { big: "Why comes later", small: "The research waits behind a code until you want it", colour: "lime" }
          ] }
        ]
      },
      {
        name: "Solution",
        title: "A clock that hands you a card.",
        blocks: [
          { photo: "dirghayu-clock.jpg", alt: "Render of a rounded, triangular clock from behind, with three slots of cards and a groove for a ball", caption: "The back, with the card slots and the ball's track" },
          { side: { photo: "dirghayu-face.jpg", alt: "Render of the clock's black face showing 7:30 pm, with cards in the side", caption: "The front" },
            text: ["The clock holds 6 to 10 cards for each block of the day.", "When the block changes, it plays a short raga and a small ball starts to move. That's your cue to pick a card."] }
        ]
      },
      {
        title: "One small thing, right now.",
        blocks: [
          { photo: "dirghayu-deck.jpg", alt: "Render of a card box with bright illustrated cards", caption: "The deck" },
          { photos: [
            { photo: "dirghayu-cards.jpg", alt: "Two printed cards on a table, one about changing your seat and one about dropping your shoulders", caption: "Printed cards" },
            { photo: "dirghayu-hand.jpg", alt: "A hand holding a blue card about early morning light", caption: "Two minutes of early light" }
          ] },
          "Scan the code on a card to open the research behind it."
        ]
      },
      {
        title: "The app is for when you ask why.",
        blocks: [
          { photos: [
            { photo: "dirghayu-app1.jpg", alt: "Phone screen with the current card and other activities", caption: "Today: the card for right now" },
            { photo: "dirghayu-app2.jpg", alt: "Phone screen with a map of linked topics", caption: "Repository: topics you can wander through" },
            { photo: "dirghayu-app3.jpg", alt: "Phone screen with a profile, a streak and a calendar of photos", caption: "My space: your streak, in photos" }
          ] },
          { photo: "dirghayu-map.jpg", alt: "A card that says dim your lights by 20 percent, opened up into a map of causes and effects", caption: "One card, opened up: why dimming your lights helps" }
        ]
      },
      {
        title: "How it goes on a bad day",
        blocks: [
          { scenes: [
            { photo: "dirghayu-day1.png", alt: "Sketch of a worried person behind a messy pile of papers", text: "He's juggling too much, and his balance is slipping." },
            { photo: "dirghayu-day2.png", alt: "Sketch of him turning to look at the clock", text: "He notices Dirghāyu." },
            { photo: "dirghayu-day3.png", alt: "Sketch of a hand pulling a yellow card from the clock", text: "He picks a card, curious which of the five it speaks to." },
            { photo: "dirghayu-day4.png", alt: "Sketch of a phone scanning the yellow card", text: "He scans it, and the app gives him one simple thing to do." },
            { photo: "dirghayu-day5.png", alt: "Sketch of him sitting cross-legged, calm", text: "He does it. One small moment of realignment." },
            { photo: "dirghayu-day6.png", alt: "Sketch of him taking a photo with his phone", text: "He adds a photo of the day, and slowly builds a streak." },
            { photo: "dirghayu-day7.png", alt: "Sketch of him exploring a map of topics on a screen", text: "He explores the repository to see his patterns, and what they mean." },
            { photo: "dirghayu-day8.png", alt: "Sketch of him smiling behind a tidy desk", text: "He starts to see his balance. Small changes become long-term stability." }
          ] }
        ]
      },
      {
        name: "Process",
        title: "Before it looked like this",
        blocks: [
          { photo: "dirghayu-sketches.jpg", alt: "Notebook pages with small drawings of clocks, cards and characters", caption: "Notebook pages" }
        ]
      },
      {
        title: "What it would take",
        blocks: [
          { numbers: [{ big: "₹150–350", small: "our estimate for a full box of cards" }, { big: "₹900–1,500", small: "our estimate per clock, if you make 10,000 or more" }] },
          { steps: [
            { big: "0–6 months", small: "Test the five-part idea with 50 to 150 people." },
            { big: "6–12 months", small: "Suggest cards that fit each person." },
            { big: "12–24 months", small: "Share it with family, and try it in schools and colleges." }
          ] }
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
