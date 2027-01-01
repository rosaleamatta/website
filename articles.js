// Rosalea's articles, as published on LinkedIn. The cards for them are in content.js, under quests, writing.
//
//   "A paragraph."
//   { heading: "A heading" }
//   { list: ["One point", "Another point"] }
//   { photo: "articles/file.jpg", alt: "what it shows", caption: "the line under it, if there is one" }

window.ARTICLES = {
  defend: {
    title: "A Design Should Be Able to Defend Itself",
    line: "How a biomechanics lab changed the way I think about product design",
    date: "July 2026",
    linkedin: "https://www.linkedin.com/pulse/design-should-able-defend-itself-how-biomechanics-lab-rosalea-matta-qzapf/",
    blocks: [
      "“Why?”",
      "I heard that more than anything else during my internship, usually as “Why did you make this design decision?”",
      "Before this, a lot of my design decisions came from intuition. I could tell you what I wanted a design to do, but not always why it would actually do it.",
      "My mentor helped me look at those decisions properly. Our conversations pushed me past how a product looks and feels in the hand, and got me connecting my choices to research papers, biomechanics, engineering and what clinicians had to say.",
      "I started separating what the evidence supported, what I was only assuming and what still needed testing. Sounding reasonable wasn't enough to defend a decision. I had to understand the problem it was solving and explain how my solution would actually solve it.",
      "Sometimes the research backed up my first instinct. Sometimes we found things I hadn't even thought about. And sometimes the most honest answer was, “I don't know yet.”",
      "The harder I tried to answer “Why?”, the more each problem turned into five more.",
      { heading: "Every problem turned into five more" },
      "I was working on knee brace projects at the BIOMADE Lab, and the goals sounded simple at first. A brace had to be comfortable, stay put while you move and be easy to put on and take off. But you couldn't solve any one of those on its own.",
      "I was working in biomechanics, but what I really picked up was thinking in cause and effect. You figure out why a problem exists before you ask how to solve it.",
      "I'd often leave the lab thinking I'd understood the problem, and then a chat the next morning would bring up another variable or poke a hole in something I'd assumed. What looked like one problem was usually a few connected ones.",
      "You had to understand all of them before you could justify changing anything. If a brace slid down while walking, was it the cuff shape, the soft tissue deforming, how differently that tissue sits on different people, the strap routing, how stretchy the material was or just the way people walk? If someone said it was uncomfortable, was it pressure, heat, a tight strap or something else? To answer that you had to look past the product at the whole system around it.",
      "At first it didn't feel like I was getting anywhere. I'd spend hours reading biomechanics papers and refining concepts, only to find that every decision needed a level of reasoning I hadn't built up yet.",
      { photo: "articles/defend-migration.jpg", alt: "Rosalea pointing at a slide about why knee braces slip", caption: "Discussing how skin deformation during knee flexion contributes to brace migration, one of the key biomechanical challenges explored during the internship." },
      "It changed how I design. I stopped seeing products as a bunch of features and started seeing variables that push on each other, where changing one usually changes a few others. Before sketching concepts I used House of Quality to turn what people needed into technical characteristics. Vague things like comfort, staying in place and ease of use became clear criteria we could design around and test against later.",
      { heading: "The exercise that changed how I come up with ideas" },
      "Something I didn't expect to find so useful was making a morphological chart for the knee brace. Instead of designing the whole thing at once, I had to come up with options for each part: cuff shape, interfaces, straps, closures and mechanisms. It felt forced at first. But once I started mixing them, I saw that the strongest concepts usually weren't the ones I'd sketched first.",
      "For example, I was drawn to cuffs on the front of the thigh at first, because they're easier to put on and take off. But when we compared front, back and hybrid placements, the back and hybrid ones stayed in place better during movement.",
      "It came with a catch though. Back cuffs were more stable but less comfortable when you bend your knee a lot, especially sitting, because the back of your thigh squashes against the cuff. So I tried a hybrid back cuff with a relief cut-out that gives the soft tissue somewhere to go and still supports you.",
      "So where you put the cuff isn't just a shape choice. It changes how much the brace slides, how comfortable it is, where the pressure goes and how the straps run. I stopped picking a cuff just because it was easy to use and started judging it as part of the whole brace.",
      { photo: "articles/defend-chart.jpg", alt: "Hand-drawn chart of cuff positions, padding and straps", caption: "Morphological explorations comparing cuff geometries, padding and strap layouts before converging on integrated brace designs." },
      { heading: "A good looking concept can still be the wrong one" },
      "The hard part was deciding why one concept should beat another. Structured product development methods gave me a more systematic way to do that.",
      { photo: "articles/defend-ideas.jpg", alt: "Sketches of three knee brace ideas", caption: "Concept sketches generated through morphological combinations, exploring different approaches to balancing stability, comfort and ease of use." },
      "Coming up with concepts was only half of it. Choosing one in a way I could actually explain was harder. We used a weighted decision matrix to score them on things like how much they slid, how wearable they were, how easy they were to make, durability and cost. It didn't hand us one “correct” answer, but it put our priorities and trade-offs out where we could see them.",
      "After that I used Design for Excellence principles to think about manufacturing, assembly, reliability and everything else that shows up later.",
      "Putting the test results together with the design and manufacturing criteria gave us a much clearer reason to take one concept forward.",
      "BITS Design School Mumbai had given me the methods for generating and comparing concepts. The internship made me back them up with evidence, engineering reasoning and what clinicians know.",
      { heading: "Working on paper isn't enough" },
      "Before this, I judged concepts almost entirely on whether they solved the design problem. Now I know you also have to be able to make it, fit different bodies, get it through testing and have it still work in real life.",
      { photo: "articles/defend-process.jpg", alt: "Flow chart from stakeholder needs to design outcome", caption: "The product development workflow we followed, from identifying stakeholder needs to concept generation, validation and iterative refinement." },
      "Early on, Sudheer Kumar introduced me to this way of thinking about product development. It wasn't a strict process, more a practical way of getting from a problem statement to a decision you can back up.",
      "Being creative helped us open up possibilities, and research and structured evaluation helped us narrow them down with reasons. The methods never told us what to design. They just made our reasoning visible.",
      "A different rehab brace project threw in another challenge, which was turning clinical needs into engineering questions.",
      "Until then I thought talking to clinicians mostly meant asking what they wanted from a product. Writing the questionnaire showed me that they usually talk about assessing patients, rehab goals and treatment decisions, not design features. My job was to help turn that into questions that could shape the device.",
      "Something like “the brace should provide variable resistance” is a design need, but it isn't a specification yet. We had to break it into sharper questions. At which knee angles, or which part of the straightening, should it resist the most? When do clinicians bring in resisted exercise? How do they know a patient is ready to move on?",
      "One of the hardest bits was learning to work responsibly while I still didn't fully get it. The more I read outside my comfort zone, the clearer it was how much I didn't know.",
      "When I joined BIOMADE, I thought the main thing I'd take away would be biomechanics.",
      "What I actually learnt was how to be useful in a field I wasn't an expert in yet.",
      "I don't think a product designer needs to have every answer. You need to ask better questions, find the people who know, and understand enough to actually help. My coursework had taught me to come up with ideas and communicate them. The internship added separating evidence from assumptions and turning doubts into things I could test.",
      "I didn't leave knowing all of biomechanics or engineering, but I did leave with a much better way of dealing with what I don't know.",
      "So the next time someone asks why I made a design decision, I hope I don't jump to defending the idea. I'd rather explain the evidence behind it, what I'm assuming and what still needs testing. That's how I want to work wherever product design, healthcare and engineering meet."
    ]
  },

  // The children's names and faces are left out here.
  stories: {
    title: "Beyond ABCs",
    line: "Storytelling as a tool for cognitive and emotional growth",
    date: "June 2025",
    linkedin: "https://www.linkedin.com/pulse/beyond-abcs-storytelling-tool-cognitive-emotional-growth-matta-lwxlc/",
    blocks: [
      { photo: "articles/stories-cover.jpg", alt: "Rosalea playing the card game with a group of children, seen from behind them" },
      "I walked into Developing Indigenous Resources, an NGO in Chandigarh, on 26 May 2025. I had no idea that within days I'd be making up stories with five year olds, sketching game boards and watching shy kids turn into confident storytellers. It started as a design exploration and became something much more human, about what storytelling can do for how children feel and think. When we picture early learning we usually think of alphabets, numbers and first attempts at writing. But stories are much older than that, and they shape how children think, feel and connect with the world.",
      "Whether they're whispered at bedtime, acted out on a classroom floor or told under a banyan tree, stories help children grow. They help them think, feel, get along with others and understand where they come from.",
      "Working with underserved communities, we noticed that children who get stories, through puppet plays, picture books or rhymes, respond with more curiosity, empathy and resilience. Where there aren't many toys or school supplies, stories give them endless worlds. They get to imagine, ask questions and see themselves in things.",
      "The kids in the Alambana Program are bright, full of energy and always ready to recite their rhymes. They know “Machhli Jal Ki Rani Hai” by heart and can do their tables up to 12. But past all that memorising, I noticed they didn't get many chances to imagine, express themselves or talk about feelings. Where resources are thin, what a child says and how they say it tells you a lot about how they see the world. Storytelling helps children:",
      { list: ["Find words for their feelings", "Remember how a story goes", "Think flexibly", "Feel like they have a say"] },
      "When a child says “Bijli got wet in the rain”, they're making a whole world, solving a problem in it and putting themselves right in the middle.",
      "One day a Health Promoter gently asked a little girl, “Aaj khane mein kya khaya?” (what did you eat today?). That small moment got me designing a board game, to help them find their own voices more than to teach them extra alphabets.",
      { heading: "The Game: A Day in the Life" },
      { list: ["Age group: 1.5–4 years", "Goal: make up little stories from their own point of view, using characters and picture cards.", "Tools: character tokens (like Bijli the Cat and Pahi the Pigeon), story tiles (objects, places, feelings, actions) and dice or number cards", "Prompts to get them talking: “What happened next?” “How does Meenu feel in the mud?”"] },
      { photo: "articles/stories-board.jpg", alt: "A child's hand placing a card on a cardboard game board" },
      "It worked as an open ended language tool, a little stage to perform on and a way to see how they were feeling. On 29 May I finally played it with the kids. And?",
      "They couldn't get enough.",
      "In the first round they were hesitant and needed lots of help.",
      "By the second they needed less prompting, got more excited and invented their own guessing twist called “Confusion”.",
      { photo: "articles/stories-cards.jpg", alt: "A row of cards on the board: running, home, happy and bananas" },
      "In the third they were making things up freely, correcting their own words and telling whole stories from start to end. Each of them played more than once. One child who'd barely spoken in the first round was pronouncing every word by the end. Another built an entire story, from mud to mangoes to “bhaagte hue bijli.”",
      { photo: "articles/stories-hands.jpg", alt: "A child's hands resting on the board behind cards for home, sun, running and happy" },
      "While they thought they were just playing, they were:",
      { list: ["Putting things in order", "Saying how they feel", "Getting more confident", "Moving from reciting things to connecting them"] },
      "The best bit was that after playing again and again, “भागना” turned into “दौड़ना”. Nobody needed a whiteboard to teach that word, just a reason to use it and a good time.",
      "At DIR India, learning is part of everyday life. Health Promoters ask about breakfast to connect, not to collect data. The game fit into that. It linked home and the classroom, and gave the kids a way to see themselves, use their imagination and grow in confidence."
    ]
  }
};
