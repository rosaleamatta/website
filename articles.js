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
      "It was the question I heard most often during my internship. Not “Why does it look like this?” but “Why did you make this design decision?”",
      "Before my internship, many of my design decisions were based on intuition. I could explain what I wanted a design to do, but not always why it would produce the result I expected.",
      "During the internship, my mentor helped me examine those decisions more carefully. Our discussions pushed me to look beyond the visual and ergonomic aspects of a product and connect design choices with scientific literature, biomechanics, engineering principles and clinical input.",
      "I began learning to distinguish between what was supported by evidence, what depended on an assumption and what still needed to be tested. A design decision did not become defensible simply because it sounded reasonable. I had to understand the problem it addressed and explain how the proposed solution could produce its intended effect.",
      "Sometimes the research supported my first instinct. Sometimes our discussions revealed factors I had not considered. At other times, the most accurate answer was, “I do not know yet.”",
      "The more carefully I tried to answer “Why?”, the more each problem seemed to unfold into five more.",
      { heading: "Every Problem Unfolded into Five More" },
      "Working on knee-brace projects at the BIOMADE Lab meant dealing with objectives that initially sounded straightforward. A brace had to be comfortable, remain in position during movement and be easy to put on and remove. Yet none of these objectives could be treated as an isolated design problem.",
      "Although biomechanics was the subject I was working in, the more valuable lesson was learning to think in terms of cause and effect. Every design decision began with understanding why a problem existed before asking how it could be solved.",
      "I would often leave the lab feeling that I understood the problem. A discussion the next morning might reveal another variable or challenge an assumption I had overlooked. What appeared to be one problem was usually several connected ones.",
      "Every problem had multiple interacting factors that needed to be understood before a design intervention could be justified. If a brace migrated during walking, was the issue caused by cuff geometry, soft tissue deformation, differences in soft-tissue distribution, strap routing, material compliance or the mechanics of gait itself? If users reported discomfort, was it the interface pressure, heat build-up, strap tension or something else entirely? Answering these questions required looking beyond the product and understanding the system in which it operated.",
      "At first, progress was difficult to notice. I spent hours reading biomechanics papers and refining concepts, only to realise every design decision demanded a level of reasoning I hadn't developed yet.",
      { photo: "articles/defend-migration.jpg", alt: "Rosalea pointing at a slide about why knee braces slip", caption: "Discussing how skin deformation during knee flexion contributes to brace migration, one of the key biomechanical challenges explored during the internship." },
      "That way of thinking changed how I approached design. Instead of viewing products as collections of features, I began to see them as systems of interacting variables, where changing one element often influenced several others. Before generating concepts, I applied House of Quality to translate stakeholder needs into technical characteristics. Broad expectations such as comfort, positional stability and ease of use became clearer criteria that could guide both ideation and later evaluation.",
      { heading: "The Exercise That Changed How I Ideate" },
      "One exercise I found unexpectedly useful was creating a morphological chart for the knee brace. Instead of designing the product as a whole, I had to explore alternatives for individual elements such as cuff geometry, interfaces, straps, closures and mechanisms. At first, it felt forced. But as I combined different options, I realised that the strongest concepts were not usually the first ones I sketched.",
      "For example, I initially gravitated towards anterior cuff configurations because they were easier to don and doff. However, when we evaluated anterior, posterior and hybrid cuff placements, the posterior and hybrid configurations showed greater positional stability during movement.",
      "The comparison also revealed a trade-off. Posterior cuffs improved stability but were less comfortable during deep knee flexion, particularly while sitting, because the posterior thigh compressed against the cuff. I therefore explored a hybrid posterior cuff with a relief cut-out that accommodated posterior soft-tissue deformation while retaining support.",
      "The design lesson was clear: cuff placement was not simply a geometric choice. It affected migration, comfort, pressure distribution and strap routing. Instead of selecting a cuff based only on ease of use, I began evaluating it as part of the complete brace system.",
      { photo: "articles/defend-chart.jpg", alt: "Hand-drawn chart of cuff positions, padding and straps", caption: "Morphological explorations comparing cuff geometries, padding and strap layouts before converging on integrated brace designs." },
      { heading: "A good-looking concept can still be the wrong concept." },
      "The difficult part was deciding why one concept should be preferred over another. Structured product development methods gave me a more systematic way to make that choice.",
      { photo: "articles/defend-ideas.jpg", alt: "Sketches of three knee brace ideas", caption: "Concept sketches generated through morphological combinations, exploring different approaches to balancing stability, comfort and ease of use." },
      "Generating concepts was only half the challenge. The harder task was selecting one concept over another in a way that could be systematically explained. We used a weighted decision matrix to compare concepts against criteria such as migration resistance, wearability, manufacturability, durability and cost. The matrix did not produce a single “correct” answer, but it made our priorities and trade-offs visible.",
      "After comparing the concepts, I applied Design for Excellence principles to consider manufacturability, assembly, reliability and other downstream constraints.",
      "Combining experimental evidence with design and manufacturing criteria gave us a clearer basis for deciding which concept should move forward.",
      "The design methods I had learnt at BITS Design School Mumbai gave me a foundation for generating and comparing concepts. The internship pushed me to strengthen those methods with evidence, engineering reasoning and clinical understanding.",
      { heading: "A concept isn't finished once it works on paper." },
      "Before this internship, I evaluated concepts almost entirely on whether they solved the design problem. I now realise that a concept must also be manufacturable, accommodate anthropometric variation, withstand testing and remain usable in real conditions.",
      { photo: "articles/defend-process.jpg", alt: "Flow chart from stakeholder needs to design outcome", caption: "The product development workflow we followed, from identifying stakeholder needs to concept generation, validation and iterative refinement." },
      "Early in the internship, Sudheer Kumar introduced me to this way of thinking about product development. It wasn't presented as a rigid process, but as a practical framework for moving from a problem statement to an evidence-backed design decision.",
      "Creativity helped us explore possibilities, while research and structured evaluation gave us a defensible basis for narrowing them down. These methods did not tell us what to design; they made the reasoning behind our choices visible.",
      "A separate rehabilitation-brace project introduced another challenge: translating clinical needs into engineering questions.",
      "Until then, I had assumed that speaking with clinicians was mainly about asking what they wanted from a product. Developing the questionnaire showed me that clinical needs are often expressed through patient assessment, rehabilitation goals and treatment decisions rather than design features. My role was to help translate that language into questions that could inform the device.",
      "A statement such as “the brace should provide variable resistance” expresses a design need, but it is not yet an engineering specification. We had to unpack it into more precise questions: At which knee angles or phases of extension should resistance be greatest? When do clinicians introduce resisted exercise? What tells them that a patient is ready to progress?",
      "One of the hardest parts was learning to work responsibly while my understanding was still incomplete. The more I read beyond my comfort zone, the more clearly I could see the limits of what I knew.",
      "When I joined BIOMADE, I thought my biggest takeaway would be biomechanics.",
      "Instead, I learnt how to contribute in a field where I was not yet an expert.",
      "Being a product designer does not mean having every answer. It means knowing how to ask better questions, seek expertise and build enough understanding to make a meaningful contribution. My coursework had taught me to generate and communicate ideas. The internship added another discipline: separating evidence from assumptions and turning uncertainty into questions that could be tested.",
      "I did not leave BIOMADE knowing all of biomechanics or engineering. I left with a more rigorous way to approach what I did not know.",
      "The next time someone asks why I made a design decision, I hope my first instinct is not to defend the idea, but to explain the evidence behind it, the assumptions within it and what still needs to be tested. That is the standard I want to carry into future work at the intersection of product design, healthcare and engineering."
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
      "When I first stepped into Developing Indigenous Resources, a non-governmental organisation in Chandigarh, India, on May 26th, 2025, I had no idea that within days, I would be co-creating stories with five-year-olds, sketching out game boards, and watching shy children transform into confident narrators. What began as a design exploration quickly grew into something far more human: a journey into the power of storytelling as a tool for emotional and cognitive growth. When we think of childhood learning, we often picture alphabets, numbers, and the first steps of writing. But beyond the ABCs lies an ancient, powerful tool that shapes how children think, feel, and connect with the world: storytelling.",
      "Whether whispered at bedtime, animated on a classroom floor, or performed under a banyan tree, stories are more than entertainment. They are engines of growth: cognitive, emotional, social, and cultural.",
      "In our work with underserved communities, we've noticed something vital: children who are exposed to storytelling through puppet plays, picture books, or oral rhymes respond with more curiosity, empathy, and resilience. In places where toys are few and school supplies limited, stories offer infinite worlds. They ask children to imagine, to ask questions, to relate. They nurture both the mind and the heart.",
      "The children in the Alambana Program are bright, energetic, and eager to recite their rhymes. They know “Machhli Jal Ki Rani Hai” by heart. They can count tables up to 12. But beneath that surface-level recall, I noticed something missing: opportunities for imagination, self-expression, and emotional understanding. In communities where formal resources are often scarce, what children say and how they say it becomes an essential insight into how they process the world. Storytelling helps children:",
      { list: ["Build emotional vocabulary", "Strengthen narrative memory", "Practice cognitive flexibility", "Develop a sense of agency"] },
      "When a child says, “Bijli got wet in the rain,” they're not just speaking—they're creating a world, solving problems, and placing themselves at the center of meaning-making.",
      "Inspired by a simple but powerful moment—when a Health Promoter gently asked a young girl, “Aaj khane mein kya khaya?”—I began designing a board game. Not for teaching them more alphabets, but for helping them discover their voices.",
      { heading: "The Game: A Day in the Life" },
      { list: ["Age group: 1.5–4 years", "Goal: Use characters and visual cards to generate mini-stories from the child's perspective.", "Tools: Character tokens (e.g., Bijli the Cat, Pahi the Pigeon), story tiles (objects, places, feelings, actions), dice or number cards", "Prompts to trigger narratives: “What happened next?” “How does Meenu feel in the mud?”"] },
      { photo: "articles/stories-board.jpg", alt: "A child's hand placing a card on a cardboard game board" },
      "This game wasn't just a game. It was an open-ended language tool, a stage for performance, and a mirror for children's emotional states. On May 29th, I finally played the game with the children. The result?",
      "They couldn't get enough.",
      "First round: Hesitant storytelling, lots of help needed.",
      "Second round: Less prompting, more excitement, and “Confusion”, a guessing twist invented by the kids.",
      { photo: "articles/stories-cards.jpg", alt: "A row of cards on the board: running, home, happy and bananas" },
      "Third round: Imaginative fluency, corrected vocabulary, full narrative arcs. Each child played multiple times. One child, who had barely spoken in the first round, was pronouncing every word by the end. Another built a complete story, from mud to mangoes to “bhaagte hue bijli.”",
      { photo: "articles/stories-hands.jpg", alt: "A child's hands resting on the board behind cards for home, sun, running and happy" },
      "They weren't just “playing.” They were:",
      { list: ["Practicing sequencing", "Expressing feelings", "Building confidence", "Shifting from rote to relational understanding"] },
      "Most powerfully, repeated gameplay turned “भागना” into “दौड़ना”, proving vocabulary doesn't need a whiteboard. It needs context and joy.",
      "At DIR India, education is deeply embodied. Health Promoters ask about breakfast not for data, but for connection. And in that spirit, this game became more than a classroom tool. It became a bridge between home life and classroom learning, a mirror for identity and imagination, and a pathway to emotional growth and agency."
    ]
  }
};
