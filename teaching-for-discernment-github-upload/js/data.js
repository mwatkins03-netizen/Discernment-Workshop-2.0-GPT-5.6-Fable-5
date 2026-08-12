export const siteContent = {
  title: 'Teaching for Discernment',
  dek: 'Short, active faculty workshops for helping students understand AI, use it responsibly, question it critically, and decide when not to use it.',
  outcomes: [
    'Demystifying AI',
    'Evaluating AI’s societal implications',
    'Fostering active learning and engagement',
    'Develop students’ metacognitive skills with and without AI'
  ],
  definition: 'Students will need to understand how AI functions within complex systems in order to resist AI or engage AI. Two frameworks dominate the current discussion around AI:',
  discernmentConclusion: 'Discernment recognizes value in teaching students about both AI literacy and fluency at various points in their education. Your goals, personal values, and opinions about AI will shape how your students learn about or actively practice discernment in your courses.',
  activeLearningIntroduction: 'We’re planning not simply around learning outcomes, but also the clock. Each assignment we’ll discuss is designed to take place in class using 15 to 20 minutes of time, with more opportunities for engagement outside of class.',
  attribution: 'Created and curated by Marc Watkins, University of Mississippi.',
  disclosure: 'Marc Watkins conceived, directed, selected, revised, and takes responsibility for this site and its pedagogical framing. Generative AI systems assisted with interface prototyping, code generation and debugging, editorial scaffolding, and the production of the original illustrated activity cards. OpenAI Codex completed this site from a design package supplied by Watkins; the Data Privacy activity source also discloses drafting assistance from Anthropic Claude 4.7. Watkins reviewed and shaped the materials. AI outputs are not autonomous scholarship or authorship, and linked source documents remain authoritative. No student data is collected by this static site. Students should follow their instructor’s and institution’s guidance for any AI use.',
  frameworks: [
    {
      title: 'Critical AI literacy',
      short: 'Critical AI literacy focuses on understanding and analyzing AI systems broadly (not just generative AI). An AI literacy approach emphasizes how the technology works with the goal of demystifying AI, while acknowledging and evaluating the broader societal implications and consequences of AI’s impact.',
      statement: 'I understand what this technology is, how it works, and what it means for our world.'
    },
    {
      title: 'AI fluency',
      short: 'AI fluency focuses on practical, responsible use. This includes using AI tools effectively and appropriately, understanding your role and responsibilities as a user, Safe and accountable implementation.',
      statement: 'I can use this technology responsibly and effectively in my work.'
    }
  ],
  activeFramework: [
    ['Make it Active', 'Each assignment uses a game, tool, resource, or technique to facilitate active engagement and deepen a student’s understanding of a particular topic or skill.'],
    ['Make it Relevant', 'Combine the active nature of the assignment with video or text-based resources from recent reporting or research to give students context. Let students synthesize this information through small-group and class-wide discussions.'],
    ['Create Space for Metacognitive Reflection', 'The goal with these assignments is to help students better understand AI’s impact on them personally and throughout society. So invite students to reflect on the potential benefits and harms posed by AI through these activities.']
  ]
};

export const activities = [
  {
    id: 'analyze-ai-marketing', number: '01', title: 'Analyze AI Marketing', topic: 'Marketing',
    lens: 'Critical awareness', time: '15–20 min',
    asset: './assets/cards/activity-01-marketing-v2.png', accent: '#ec6655', effect: 0,
    source: 'https://docs.google.com/document/d/1iisRf9PDZ8XWZJE2bH77HRX9bAqkMYhGRzDspuwbLXE/edit?usp=sharing',
    summary: 'Use AI marketing claims as evidence to examine persuasion, hype, omissions, and who benefits from particular narratives about AI.',
    questions: ['What exactly is the claim?', 'What evidence would make the claim credible?', 'Who benefits from this framing?', 'What is left out?'],
    suggestedFlow: ['Inspect several pro-AI and anti-AI commercials.', 'Annotate what is sold, promised, omitted, and supported.', 'Compare two pro-AI ads with one anti-AI ad.', 'Reflect on what made each claim persuasive—or suspicious.'],
    body: {
      purpose: 'Students treat AI advertising as an argument: they identify claims, audiences, appeals, evidence, omissions, and the interests served by a particular story about AI.',
      preparation: ['Choose a short set of current AI commercials or use the examples in the source document.', 'Confirm that captions or transcripts are available.', 'Decide whether students will discuss in class or submit a 250–300 word comparison.'],
      studentDirections: ['Watch at least two pro-AI ads and one anti-AI ad.', 'Record what each ad sells or promises, its intended audience, and the appeals it uses.', 'Identify direct language or moments that support your reading.', 'Compare the three ads and explain where their messages succeed, fail, or contradict their stated position.'],
      discussionPrompts: ['What idea of intelligence, creativity, or human effort is being sold?', 'Which claims are supported—and which rely on atmosphere or celebrity?', 'Can an anti-AI campaign still depend on AI elsewhere in its production or business?', 'Whose interests become visible when we ask who benefits?'],
      reflection: ['What made one message feel trustworthy?', 'What evidence would change your judgment?', 'How will you read future AI marketing differently?'],
      optOut: 'No AI tool use is required. Students analyze advertising artifacts and may work from captions or transcripts.'
    }
  },
  {
    id: 'when-you-talk-with-ai', number: '02', title: 'When You Talk With AI', topic: 'Mental Health',
    lens: 'Critical awareness', time: '15–20 min',
    asset: './assets/cards/activity-02-mental-health-v2.png', accent: '#6e8da7', effect: 1,
    source: 'https://docs.google.com/document/d/1oYGmK_QkpXyxFojRO3vurKLjV0CaRyKjswfmiHuihnQ/edit?usp=sharing',
    summary: 'Examine the benefits, limits, and risks of treating conversational AI as emotional support, with attention to boundaries and human relationships.',
    questions: ['What kind of support can a chatbot provide?', 'What can it not reliably provide?', 'When could convenience become dependence?', 'What boundaries protect the user?'],
    suggestedFlow: ['Read reporting and view a companionship advertisement.', 'Compare two voice models—or take the reading-only path.', 'Map benefits, harms, and necessary boundaries.', 'Reflect on where human support remains essential.'],
    body: {
      purpose: 'Students examine how emotionally responsive AI is marketed and consider its possible effects on companionship, therapy, human connection, and mental health.',
      preparation: ['Review campus guidance for mental-health and crisis support.', 'Choose two free voice-model demos that do not require students to disclose personal information.', 'Prepare an equivalent reading-only path and remind students that the activity is not therapy.'],
      studentDirections: ['Review the assigned advertisement and reporting about AI companionship.', 'Choose two approved voice models and converse only about low-stakes, non-personal topics—or select the reading-only alternative.', 'Compare how the systems signal empathy, confidence, boundaries, and uncertainty.', 'Write a 200–250 word reflection on possible benefits, harms, and effects on human relationships.'],
      discussionPrompts: ['When does simulated empathy feel useful, and when can it mislead?', 'What responsibilities do companies have when users treat a model as a confidant?', 'How might age, loneliness, disability, or cost change the tradeoffs?', 'What should a model do when a user needs qualified human care?'],
      reflection: ['What did the model seem to understand?', 'What did you infer from tone that the system could not verify?', 'What boundary would you set for your own use?'],
      optOut: 'Students may complete the source document’s critical-reading alternative without creating an account or speaking with an AI system.'
    }
  },
  {
    id: 'ai-environmental-impact', number: '03', title: 'AI’s Environmental Impact', topic: 'Environment',
    lens: 'Systems thinking', time: '15–20 min',
    asset: './assets/cards/activity-03-environment-v2.png', accent: '#6a8d64', effect: 2,
    source: 'https://docs.google.com/document/d/1GAqsja0fyUJDB4r4A-LdkRiToHOQl5lMQqL7OPiu6DI/edit?usp=sharing',
    summary: 'Move beyond the abstract “cloud” by tracing AI through energy, water, data centers, infrastructure, and environmental tradeoffs.',
    questions: ['What physical systems make AI possible?', 'Where do energy and water enter the system?', 'What tradeoffs are hidden by convenience?', 'What would more responsible use look like?'],
    suggestedFlow: ['Use the comparison tool for several familiar digital tasks.', 'Identify energy, water, infrastructure, and local externalities.', 'Compare individual use with system-scale impacts.', 'Reflect on when the benefit may justify the cost.'],
    body: {
      purpose: 'Students connect an apparently weightless AI interaction to physical infrastructure and practice reasoning across individual, institutional, and community scales.',
      preparation: ['Open the What Uses More comparison activity linked from the source document.', 'Pair the tool with recent reporting and a locally relevant data-center story.', 'Frame estimates as aids for inquiry, not final or universal measurements.'],
      studentDirections: ['Compare one familiar digital activity with one less familiar AI or cloud activity.', 'Repeat the comparison with several pairs and record what surprises you.', 'Read the assigned background source and distinguish end-user estimates from infrastructure-scale impacts.', 'Write a 250–300 word analysis that moves from your own use to community and global effects.'],
      discussionPrompts: ['What does a per-use estimate reveal, and what does it hide?', 'How do model size, energy mix, location, and time change the comparison?', 'Which communities bear costs that users may not see?', 'What would responsible institutional adoption require?'],
      reflection: ['Which comparison changed your assumptions?', 'What additional evidence would you need for a confident claim?', 'Where could reduced use, better design, or policy matter most?'],
      optOut: 'The activity uses public calculations and readings; students do not need to use a generative AI model.'
    }
  },
  {
    id: 'pause-before-you-prompt', number: '04', title: 'Pause Before You Prompt', topic: 'Agency',
    lens: 'Metacognitive reflection', time: '15–20 min',
    asset: './assets/cards/activity-04-agency-v2.png', accent: '#ba6e8e', effect: 3,
    source: 'https://docs.google.com/document/d/1dMqR5Lk-IHwu5A_VwRCxLiXsR4crY7cRGXcruXpxURE/edit?usp=sharing',
    summary: 'Build a deliberate pause before AI use so students identify their goal, prior knowledge, risks, and the role they want AI to play.',
    questions: ['What is my goal?', 'What do I already know?', 'Why am I asking AI?', 'What might I gain—or give up—by prompting?'],
    suggestedFlow: ['Present a task students could outsource to AI.', 'Pause before prompting.', 'Name motives, accuracy, ethics, consequences, privacy, copyright, and transparency.', 'Choose whether, when, and how to use AI.'],
    body: {
      purpose: 'Students make AI use a deliberate choice by examining what a tool may add, what it may displace, and whether its use matches the purpose of the learning task.',
      preparation: ['Choose a real course task with more than one reasonable AI-use decision.', 'Clarify course and institutional expectations before discussion.', 'Provide paper or digital space for branching from the seven core questions.'],
      studentDirections: ['Name your goal and personal motive for considering AI.', 'Consider accuracy: do you trust the tool, and can you explain why?', 'Consider ethics, consequences, privacy, copyright, and transparency.', 'Add follow-up questions that fit your discipline and the specific task.', 'Choose to use AI, limit its role, delay it, or decline it—and explain the choice.'],
      discussionPrompts: ['What part of the work is the learning?', 'What capability might you gain or lose by delegating this step?', 'Could you show and replicate your process honestly?', 'Would your choice change for a different student, task, or context?'],
      reflection: ['Which question most affected your decision?', 'What value are you protecting?', 'What rule would be too rigid for every context?'],
      optOut: 'The framework explicitly supports choosing not to use AI. Students can complete the reflection without opening any AI tool.'
    }
  },
  {
    id: 'data-privacy-ai-era', number: '05', title: 'Data Privacy in Our AI Era', topic: 'Data Privacy',
    lens: 'Ethical practice', time: '15–20 min',
    asset: './assets/cards/activity-05-privacy-v2.png', accent: '#d59a2f', effect: 4,
    source: 'https://docs.google.com/document/d/1bV_fwZA8TAESLYty49LwILV7A180QjTtpqXihbpL_Os/edit?usp=sharing',
    summary: 'Help students recognize what information becomes risky when placed into AI systems and practice making safer data-sharing decisions.',
    questions: ['What data is being shared?', 'Who could access or reuse it?', 'What consent or institutional rules apply?', 'What information should never enter the tool?'],
    suggestedFlow: ['Build a fictional, privacy-safe mini profile.', 'Compare a public tool with an institutionally governed tool—or take the reading-only path.', 'Separate confirmed facts from guesses and inspect privacy claims.', 'Choose a reflection, scenario, prompt-repair, or checklist extension.'],
    body: {
      purpose: 'Students practice data minimization, distinguish facts from inferences, and compare the governance of free public AI with an institutionally approved tool without treating either as perfectly private.',
      preparation: ['Replace the placeholder in the source document with your institution’s approved tool and official privacy page.', 'Review local privacy, records, FERPA, and acceptable-use guidance.', 'Do not require a personal AI account; offer the equivalent critical-reading alternative.'],
      studentDirections: ['Create a fictional or non-sensitive 3–5 item mini profile. Never include names, IDs, passwords, grades, health, financial, immigration, family, or other people’s information.', 'Give the same mini profile to a free public tool and your institutionally approved tool.', 'Ask each to separate confirmed facts from guesses and explain its evidence and confidence.', 'Ask what not to share and what retention, training, memory, administrator, and third-party protections apply.', 'Capture only privacy-safe excerpts or paraphrases, then complete one reflection-menu option.'],
      discussionPrompts: ['What data is at risk, and who could access or benefit from it?', 'How can a harmless detail become identifying when combined with others?', 'What makes institutionally governed different from perfectly private?', 'What would make a risky classroom use acceptable—or unacceptable?'],
      reflection: ['Name one item you will never place in a public AI tool.', 'When is an institutionally approved tool more appropriate?', 'Write three questions to ask before sharing any data with an AI system.'],
      optOut: 'Students may complete the critical-reading alternative without creating an account or entering information into an AI tool.'
    }
  }
];
