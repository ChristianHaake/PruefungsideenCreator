import type { FormatsOverlay } from '../overlayTypes';

/**
 * Format-Overlay en (#32): vollstaendige englische Fachtexte fuer alle
 * 37 Formate des deutschen Kanon-Katalogs.
 */
export const formatsOverlay: FormatsOverlay = {
  rede: {
    title: 'Writing a speech',
    shortDescription:
      'Learners write a speech tailored to a specific situation and audience (e.g. a parliamentary, courtroom, celebratory or stimulus speech), support it with sound subject-based arguments and deliver it without a script.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Write a speech on {T} for a concrete audience (e.g. a school assembly, the town council or a youth parliament). Back up your position with at least three well-evidenced arguments, use rhetorical devices deliberately and deliver your speech from cue cards without reading it out.',
    taskSie:
      'Please write a speech on {T} for a concrete audience (e.g. the town council, a subject conference or a parliamentary debate). Please support your position with at least three well-evidenced arguments, employ rhetorical devices deliberately and deliver your speech from cue cards without a script.',
    variants:
      'Paired pro and contra speeches; a historical role-play speech from a source perspective; optional video recording instead of a live delivery; AI at most for criteria-based feedback on your own draft.',
    steps: [
      'Clarify together the occasion, role, target audience and assessment criteria.',
      'Research subject-based arguments and evidence and collect possible counter-arguments.',
      'Draft the speech manuscript with an opening, a structured line of argument, rhetorical devices and a closing appeal.',
      'Obtain peer feedback in small groups and condense the manuscript onto cue cards.',
      'Deliver the speech live (or record it) and answer a follow-up question from the audience in a brief exchange.',
    ],
    example:
      'Politics–Economics / German, Grade 9: A three-minute speech before the fictional local council on redesigning the town centre – speech outlines, a source list and a revision note are submitted; the manuscript and the free delivery are assessed.',
    subjectHints: {
      de: 'German: Craft a political or literary speech and reflect on rhetorical strategies.',
      fs: 'Modern foreign languages: A persuasive speech (e.g. debate club / UN Youth Assembly) in the target language.',
      gesch: 'History: A historical decision-making speech based on sources (with critical contextualisation).',
      pol: 'Politics: A motion speech in the local or youth parliament.',
      pw: 'Politics–Economics: A statement delivered in a public hearing.',
      we: 'RE / Values and Norms: An ethical stimulus speech on a societal dilemma.',
    },
    tools: [
      'Index cards (analogue)',
      'Word processor',
      'Optional audio or video recording for self-review',
    ],
    productCriteria: [
      'Sound subject knowledge and robust arguments',
      'A clear sense of audience and situation',
      'A coherent structure and effective use of rhetorical devices',
      'A confident, engaging delivery with appropriate vocal expression',
      'Assured response to a follow-up question',
    ],
    fbgCustomCriteria: [
      { id: 'pic_rede_adressatenbezug', label: 'a clear sense of audience and situation' },
      { id: 'pic_rede_argumente', label: 'sound, well-evidenced arguments' },
      { id: 'pic_rede_vortrag', label: 'a coherent, freely delivered speech based on cue cards' },
    ],
  },
  kip: {
    title: 'Fictional dialogues with an AI persona',
    shortDescription:
      'Learners conduct a prepared subject-based interview with an AI persona (a historical figure, a literary character or subject expertise) and scrutinise the AI’s answers against sources.',
    mediaCompetence: 'Analysing & reflecting',
    taskDu:
      'Prepare at least five in-depth guiding questions on {T} and interview a defined AI persona. Then check every AI answer against reliable subject sources, mark at least two oversimplifications, anachronisms or errors and correct them with reasons.',
    taskSie:
      'Please prepare at least five in-depth guiding questions on {T} and carry out an interview with a defined AI persona. Please check every AI answer against reliable subject sources, identify at least two oversimplifications, anachronisms or errors and correct them with reasons.',
    variants:
      'The persona’s system prompt is set by the teacher or constructed by the learners from sources; concluding three-minute debrief discussion.',
    steps: [
      'Work out the subject background and agree criteria for good guiding questions and source criticism.',
      'Review the role prompt (or design one from subject sources) and phrase five targeted interview questions.',
      'Conduct the dialogue with the privacy-compliant school AI system and probe with follow-up questions.',
      'Export the chat log and check each statement sentence by sentence against the textbook, sources or subject literature.',
      'Write a fact-check commentary plus a reflection on the blind spots and biases of the language model.',
    ],
    example:
      'History, Grade 9 (industrialisation): An interview with an AI-simulated factory owner around 1870 – using authentic source texts, the learners expose where the language model applies today’s employment-law terms anachronistically.',
    subjectHints: {
      de: 'German: Interview a minor literary character about the motifs and gaps of a novel, supporting every claim from the text.',
      fs: 'Modern foreign languages: Conduct the interview in the target language and analyse the AI’s cultural stereotypes.',
      gesch: 'History: Simulate period perspectives and prove anachronisms through source criticism.',
      nw: 'Science: Question historical researchers (e.g. Bohr, Curie) about their models and their limits.',
      we: 'RE / Values and Norms: Test philosophical positions (e.g. Kant vs. utilitarianism) on a case study.',
    },
    tools: [
      'Privacy-compliant school AI access (no pupils’ full names)',
      'Word processor with comment function',
      'Sources and subject literature',
    ],
    sisterAppNote: 'TalkCreator helps with the structured preparation of interview guides.',
    didacticWarning:
      'Do not enter any personal data. AI personas produce probabilistic statements, not authentic historical sources – the fact check is the actual evidence of achievement.',
    productCriteria: [
      'Subject depth and precision of the guiding questions',
      'Thorough comparison with sources and acumen in exposing AI inaccuracies',
      'Traceable documentation of prompts and chat history',
      'Reflective appraisal of the possibilities and limits of the AI simulation',
    ],
  },
  fig: {
    title: 'Generating literary characters and fictitious contemporary witnesses with AI',
    shortDescription:
      'Building on analysed primary texts or sources, learners reconstruct a literary character or a typified historical social figure, render it in a chosen medium and evidence every design decision.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Build a precise character profile from the texts and sources on {T}. Write an inner monologue or perspective text, generate a matching character image (optionally with a recorded voice-over) and evidence every content and visual detail in a source commentary.',
    taskSie:
      'Please build a precise character profile from the texts and sources on {T}. Please write an inner monologue or perspective text, generate a matching character image (optionally with a recorded voice-over) and evidence every content and visual detail in a source commentary.',
    variants:
      'Also feasible without video animation: an AI-generated portrait with a self-recorded audio track and a critical image-versus-source comparison (what did the image generator render wrongly or stereotypically?).',
    steps: [
      'Evaluate the primary text or historical sources and secure characteristic features (language, clothing, setting, conflict, stance) with references.',
      'Write the monologue independently and check it in peer review for fidelity to text and sources.',
      'Develop the image prompt with reasons, generate the character image and log the AI’s image errors (anachronisms, clichés).',
      'Record the monologue yourself or merge the media and clearly label the result as a synthetic reconstruction.',
      'Present the product together with its evidence apparatus and a reflection on source ethics.',
    ],
    example:
      'German, Grade 10 (bourgeois tragedy): A monologue by a minor character based on a key passage – the image prompt, discarded faulty AI images and textual quotations are set side by side in an accompanying dossier.',
    subjectHints: {
      de: 'German: Translate the character study into an image prompt, a monologue and textual evidence.',
      fs: 'Modern foreign languages: A character monologue on a set text with a commentary of reasons in the target language.',
      gesch: 'History: Reconstruct a typified social figure (e.g. a journeyman craftsman in 1848) and deconstruct AI-generated images of history.',
      ku: 'Art: Translate period-typical visual features into prompts and analyse the deviations of the image AI.',
    },
    tools: [
      'Word processor',
      'Privacy-compliant image generator',
      'Audio recording (own voice preferred)',
    ],
    didacticWarning:
      'Observe source ethics: do not animate real victims of National Socialism or actual victims of persecution as AI deepfakes. Synthetic media must be visibly labelled as an AI reconstruction.',
    productCriteria: [
      'Fidelity to text and sources across all character details (evidence apparatus)',
      'Depth of perspective-taking in the independently written monologue',
      'Reasoned prompt development and critical analysis of AI rendering errors',
      'Transparent labelling as a synthetic learning product',
    ],
  },
  kis: {
    title: 'AI-supported opinion statement',
    shortDescription:
      'Learners produce a well-founded argumentative statement, use AI deliberately as a source of ideas or counter-arguments and document their own weighing-up decisions.',
    mediaCompetence: 'Analysing & reflecting',
    taskDu:
      'Write a reasoned statement on a controversial question arising from {T}. Use the approved AI tool to gather arguments or opposing positions, test their soundness against your class materials and record in a decision log which AI impulses you adopted, adapted or rejected – and why.',
    taskSie:
      'Please write a reasoned statement on a controversial question arising from {T}. Please use the approved AI tool to gather arguments or opposing positions, test their soundness against subject materials and record in a decision log which AI impulses you adopted, adapted or rejected – and why.',
    variants:
      'Two-stage and face to face: first an initial sketch without AI (15 minutes), then an AI sparring phase (20 minutes) and finally an independent write-up including a local case example.',
    steps: [
      'Analyse the controversial question and sketch your own first position in advance.',
      'Question the AI deliberately for counter-arguments, blind spots or alternative structures.',
      'Fact-check the AI suggestions and enrich them with concrete references from lessons or the local context.',
      'Write the statement independently (no uncommented copying of AI paragraphs).',
      'Complete a short decision log: the prompts used, AI statements rejected and the reasoning behind your own judgement.',
    ],
    example:
      'Politics–Economics, Grade 10 (“Voting age of 16 in local and state elections?”): After sketching their own thesis, learners generate three counter-arguments, refute or weigh them using data from lessons and document their selection.',
    subjectHints: {
      de: 'German: Argumentation supported by material, with a documented AI cross-reading step.',
      fs: 'Modern foreign languages: Comment / opinion essay – filter AI vocabulary and argument suggestions critically.',
      pol: 'Politics / Politics–Economics: Weigh controversial legislative projects and add local examples.',
      gesch: 'History: Sharpen historical factual and value judgements against sweeping AI summaries.',
      we: 'RE / Values and Norms: Ethical judgement formation with a checked change of perspective.',
      inf: 'Computer science: Assess the societal consequences of algorithmic systems.',
    },
    tools: [
      'Approved school AI assistant',
      'Word processor',
      'Structured prompt and decision log',
    ],
    productCriteria: [
      'Coherence, differentiation and density of evidence in your own judgement',
      'Independent transfer to class materials or concrete case examples',
      'Critical checking instead of uncritical adoption of AI suggestions',
      'A complete and traceable decision log on the use of AI',
    ],
  },
  diy: {
    title: 'Do-it-yourself class test',
    shortDescription:
      'Working alone or in pairs, learners design their own class test covering all three levels of demand, including a model solution, a marking scheme and a didactic rationale.',
    mediaCompetence: 'Problem solving & acting',
    taskDu:
      'Design a class test on {T} (on your own or in a pair) with at least three sub-tasks from levels of demand I, II and III. Produce a complete model solution with a mark distribution, justify your choice of tasks and trial at least one task in a test run with classmates.',
    taskSie:
      'Please design, individually or in pairs, a class test on {T} with sub-tasks from levels of demand I, II and III. Please produce a complete marking scheme with a model solution, justify your choice of tasks in subject terms and trial at least one task in a peer test run.',
    variants:
      'Compact 90-minute version: design two tasks (levels II and III) plus a commented model solution; extended version: pairs solve one of each other’s tasks and give feedback on clarity.',
    steps: [
      'Clarify together the topic corridor, the competencies and the meaning of levels of demand I–III.',
      'Draft tasks for all three levels of demand, including a stimulus material element.',
      'Work out a complete model solution, a mark distribution and a short justification of the choice of tasks.',
      'Run a sample test round with another pair and sharpen the wording of the tasks.',
      'Submit the revised test together with the model solution and a short process reflection.',
    ],
    example:
      'Mathematics, Grade 8 (linear functions): Pairs construct a basic task, a modelling task on mobile phone tariffs and a fault-finding task (level III), test the working time on each other and correct unclear wording.',
    subjectHints: {
      ma: 'Mathematics: Combine basic skills, real-world modelling and a reasoning task.',
      de: 'German: Create reading comprehension, language analysis and writing tasks together with a marking scheme.',
      fs: 'Modern foreign languages: Design a reading, mediation and writing task with an expected answer scheme.',
      nw: 'Science: Construct subject-knowledge, data-analysis and evaluation tasks.',
      gesch: 'History: Source work with graduated command words (describe – contextualise – evaluate).',
      inf: 'Computer science: Develop code comprehension, algorithm design and error-diagnosis tasks.',
    },
    tools: [
      'Paper or a collaborative word processor',
      'The subject’s command-word overview',
      'Feedback sheet for the peer test run',
    ],
    productCriteria: [
      'Clear, comprehensible task statements with suitable command words',
      'A balanced coverage of levels of demand I to III',
      'A subject-correct model solution explained in a traceable way',
      'A justified mapping to the competencies assessed',
      'Visible incorporation of the feedback from the test run',
    ],
  },
  ob: {
    title: 'Open media / book test',
    shortDescription:
      'A supervised test with deliberately approved aids (your own folder, a subject book, a cheat sheet or defined digital sources) – what is assessed is transfer and judgement rather than rote learning.',
    mediaCompetence: 'Searching, processing & storing',
    taskDu:
      'Work on a transfer and problem-solving task on {T} in person. You may use the agreed materials; in your solutions, show clearly which rule, formula or source you are drawing on and apply it to the new case.',
    taskSie:
      'Please work on a transfer and problem-solving task on {T} in person. You may use the agreed materials; please indicate clearly in your solutions which rule, method or source you are drawing on and apply it to the new case.',
    variants:
      'Low-threshold entry point (“cheat-sheet test”): a handwritten A4 knowledge page of your own is the only permitted aid and is handed in with the test; at grammar schools / IGS / KGS, combine it with a short oral examination as an alternative.',
    steps: [
      'Fix the approved aids in advance and bindingly (e.g. your own folders, a formula collection, a one-page knowledge sheet or an offline source package).',
      'Align the tasks consistently with levels of demand II and III (case analysis, error diagnosis, comparison, transfer to unfamiliar material).',
      'Preparation lesson: learners structure their materials (pure copying from books costs too much time in the test).',
      'Run the test in person with a clear obligation to cite the sources or page references of any aids used.',
      'Debriefing (or a short colloquium): which aids proved useful, and how was the transfer achieved?',
    ],
    example:
      'Biology, Grade 9 (forest ecosystem): Using their open lesson folders, learners analyse new measurement data from a damaged stream, justify chains of causes and evaluate two restoration proposals.',
    subjectHints: {
      ma: 'Mathematics: An open modelling task with a self-made rule book – justify the solution path and modelling assumptions.',
      nw: 'Science: Interpret an unfamiliar experiment or data sheet using your own lesson folder.',
      gw: 'History / Politics / Geography: Place a new source or set of statistics using familiar analysis models.',
      inf: 'Computer science: Solve a programming or modelling task with the approved language documentation.',
      spr: 'Languages: Text comparison or mediation with a dictionary and your own register of stylistic devices.',
    },
    tools: [
      'Your own lesson folder or a structured knowledge sheet (analogue)',
      'Optional defined offline material pool or digital subject sources',
    ],
    productCriteria: [
      'Independent transfer of subject knowledge to unfamiliar material',
      'Coherent reasoning and precise use of subject terminology',
      'Purposeful selection and transparent labelling of the aids used',
      'A clear structure of the argument or solution path',
    ],
    fbgCustomCriteria: [
      { id: 'pic_ob_quellenwahl', label: 'purposeful selection and correct citation of the materials and sources used' },
      { id: 'pic_ob_argumentation', label: 'independent linking and reasoning and precise subject terminology' },
    ],
  },
  alc: {
    title: 'Class test à la carte',
    shortDescription:
      'From an internally differentiated task menu with transparent point values and levels of demand, learners assemble their own test tasks according to clear rules.',
    mediaCompetence: '—',
    taskDu:
      'Assemble your test from the task menu on {T}: choose a starter (basic knowledge, level I), two main courses (application, level II) and a dessert (transfer or evaluation, level III) so that your selection reaches exactly the required target score.',
    taskSie:
      'Please assemble your test from the task menu on {T}: please choose a foundation block (level I), two application blocks (level II) and a transfer or evaluation block (level III) so that your selection reaches the required total score.',
    variants:
      'Choice not only by topic approach but also by form of presentation (e.g. continuous prose, an annotated sketch, a structure diagram or a table analysis) at an identical target competency.',
    steps: [
      'Define the core competencies of the unit and develop two to three equivalent optional tasks per level of demand (starter / main course / dessert).',
      'Practise the menu rule and the point weighting in advance on a practice sheet in class so that no selection time is lost in the test.',
      'Start of the test: 5 minutes of reading and selection time, ticking the chosen menu.',
      'Supervised completion of the chosen tasks in person.',
      'A short self-assessment at the end: why did I choose this combination, and what went particularly well?',
    ],
    example:
      'English, Grade 7: A compulsory listening section for everyone, followed by menu choices in reading / mediation and in the writing prompt (diary entry, e-mail advice or dialogue scene within the same competency and score frame).',
    subjectHints: {
      all: 'Usable in almost all subjects from Grade 3 as an internally differentiated written assessment.',
      ma: 'Mathematics: Compulsory basic tasks plus a choice between mathematical reasoning and real-world modelling.',
      de: 'German: A choice between different approaches to the text or forms of writing with a comparable demand profile.',
    },
    tools: [
      'Structured task menu sheet with a points account (analogue or digital)',
    ],
    productCriteria: [
      'A rule-compliant assembly of the required levels of demand',
      'Subject correctness and depth in the solutions to the chosen tasks',
      'A coherent presentation and subject language in the chosen formats',
      'A reflective short rationale for your own choice of tasks',
    ],
  },
  blog: {
    title: 'Process-accompanying blog',
    shortDescription:
      'Learners document and reflect on their engagement with a lesson topic continuously over several stages in a protected class blog and comment on one another’s posts.',
    mediaCompetence: 'Communicating & cooperating',
    taskDu:
      'Accompany your work on {T} in at least four dated blog posts: (1) research question & prior knowledge, (2) research / material analysis, (3) hurdles & revision after feedback, (4) subject-based conclusion. In addition, write two constructive subject comments on posts by your classmates.',
    taskSie:
      'Please accompany your work on {T} in at least four dated blog posts: (1) research question & starting point, (2) source or material analysis, (3) hurdles & revision after feedback, (4) subject-based conclusion. In addition, please write two criteria-based subject comments on posts in the class.',
    variants:
      'Portfolio selection at the end: from five written posts, learners choose their two strongest plus the reflection post for grading and explain them in a brief closing interview.',
    steps: [
      'Set up a protected class space on the school learning platform and agree comment netiquette and milestones.',
      'Write the opening post in class (research question, hypothesis or initial observation).',
      'Publish interim posts on lesson stages, with source references, your own diagrams or measurement data.',
      'Run a mutual peer commenting round guided by lead questions and visibly revise at least one post.',
      'Write a concluding post with a balance sheet and present your selection in a short presentation or consultation hour.',
    ],
    example:
      'Geography / social studies, Grade 9 (“climate adaptation on our doorstep”): over three weeks, posts emerge with the learners’ own local photos, micro-climate observations, peer comments and a reasoned proposal for measures.',
    subjectHints: {
      de: 'German: A reading log accompanying a set text, with interpretation hypotheses and peer discussion.',
      gw: 'Social sciences: Follow a current weekly topic or a local case study continuously.',
      nw: 'Science: Evaluate a long-term observation (e.g. plant growth, weather data) on an ongoing basis.',
      sem: 'Seminar subject: A research diary on the way to the extended essay.',
    },
    tools: [
      'Privacy-compliant school learning platform (blog / forum module, no public web)',
      'Word processor',
    ],
    didacticWarning:
      'Use protected school learning platforms only – no publication of pupils’ contributions containing personal data on the open internet.',
    productCriteria: [
      'Continuous, deadline-compliant upkeep across all milestones',
      'Subject substance, source work and independent examples',
      'Traceable further development after difficulties and feedback',
      'Constructive, subject-related peer comments',
    ],
    fbgCustomCriteria: [
      { id: 'pic_blog_regelmaessigkeit', label: 'regular, structured documentation of the learning and working steps' },
      { id: 'pic_blog_fachlichkeit', label: 'subject depth, reference to sources and precise terminology in the posts' },
      { id: 'pic_blog_reflexion', label: 'an honest analysis of hurdles, failed attempts and solution paths' },
      { id: 'pic_blog_peer', label: 'constructive, criteria-based commenting on other posts' },
    ],
  },
  wiki: {
    title: 'Wiki',
    shortDescription:
      'The learning group jointly builds an interconnected subject lexicon; individual contributions and peer editing remain transparent through the version history and a short presentation.',
    mediaCompetence: 'Searching, processing & storing',
    taskDu:
      'Build a class wiki on {T} together. Take personal responsibility for at least one main article with source references, link suitable neighbouring terms in the wiki and revise another person’s article in a comprehensible way, in content or in language.',
    taskSie:
      'Please build a class wiki on {T} together. Please take personal responsibility for at least one main article with source references, link suitable neighbouring terms systematically and edit another person’s article comprehensibly via the version history.',
    variants:
      'Compact version: a joint subject glossary before an assessment phase; AI-as-object variant (K 04): check an AI raw draft for errors and rewrite it into a referenced wiki article.',
    steps: [
      'Design a topic map and the article structure in plenary, distribute responsibilities and agree style rules.',
      'Research sources and create your own first draft with headings, definitions and examples.',
      'Add cross-references to related wiki articles in the learning group and clarify missing interfaces.',
      'Peer editing round: check another person’s article for accuracy, comprehensibility and references and improve it in the version history.',
      'Present your own article and the most important linking decision briefly in plenary.',
    ],
    example:
      'Biology, Grade 8 (“cells & metabolism”): each person writes an organelle or process article, links material flows to the neighbouring articles and presents a chain of connections in two minutes.',
    subjectHints: {
      nw: 'Science: A network of concepts on body systems, classes of substances or forms of energy.',
      gesch: 'History: An era wiki with articles on events, people and sources.',
      inf: 'Computer science: A reference work on network protocols, data structures or security concepts.',
      spr: 'Languages: An era, character or cultural-studies wiki in the target language.',
    },
    tools: [
      'The wiki module of the school learning platform (with version history)',
      'Collaborative text documents',
    ],
    productCriteria: [
      'Subject accuracy and a reader-friendly encyclopaedic style',
      'Thoughtful structuring and meaningful internal cross-linking',
      'Clean source and image references',
      'Constructive peer editing evidenced in the version history',
    ],
    fbgCustomCriteria: [
      { id: 'pic_wiki_fachrichtigkeit', label: 'subject accuracy, comprehensibility and encyclopaedic style in your own articles' },
      { id: 'pic_wiki_vernetzung', label: 'meaningful internal linking, clear structure and correct source references' },
      { id: 'pic_wiki_kollaboration', label: 'a traceable contribution of your own and constructive revision of other articles in the version history' },
    ],
  },
  foto: {
    title: 'Photo story',
    shortDescription:
      'A subject-based sequence, conflict or narrative material is told visually in a planned series of self-staged photos with speech bubbles or captions and explained.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Tell the story of {T} as a photo story in 6 to 10 photos you have taken yourselves. Plan a short storyboard in advance, add apt speech bubbles or captions and explain two deliberate decisions on perspective and framing in your presentation.',
    taskSie:
      'Please render {T} as a photo story in 6 to 10 photos you have taken yourselves. Please plan a storyboard in advance, add precise captions or dialogues and explain your visual design decisions as part of the presentation.',
    variants:
      'Data-protection-friendly with objects, paper figures, Lego / clay models or close-ups (hands / props) instead of recognisable faces; analogue as a poster series or digital as an e-book / slide deck.',
    steps: [
      'Clarify the subject core or narrative arc and condense it into 6 to 10 key moments.',
      'Sketch the storyboard: fix shot size, camera perspective, props and a short text for each image.',
      'Take the photos in the school building, observing image rights and light / focus.',
      'Assemble the image sequence, insert speech bubbles or informative texts in precise language and check them in a peer review.',
      'Present the photo story and justify the connection between subject content and visual design.',
    ],
    example:
      'Values and Norms / RE, Grade 6 (“moral courage in everyday school life”): groups stage a conflict situation with two outcomes in 8 still images (without the faces of uninvolved people) and justify their choice of perspective.',
    subjectHints: {
      spr: 'German / modern foreign languages: Adapt a key scene from a short story or stage an everyday dialogue photographically in the target language.',
      gesch: 'History: Recreate a historical everyday situation with props / symbols and explain the source reference.',
      we: 'RE / Values and Norms: Visualise a moral dilemma with alternative courses of action.',
      ku: 'Art: Use shot sizes, perspective and lighting deliberately to control meaning.',
      nw: 'Biology / chemistry: Stages of a cycle or an everyday phenomenon as an annotated photo series.',
    },
    tools: [
      'Smartphone or tablet camera',
      'Storyboard template (paper or digital)',
      'Presentation, layout or comic application',
    ],
    sisterAppNote: 'StoryboardDesigner supports the planning of shots and image sequences before the photography.',
    didacticWarning:
      'Respect personal rights: do not photograph uninvolved people; where desired, work with figures, models or detail shots without faces.',
    productCriteria: [
      'Subject coherence and a common thread through the image sequence',
      'Deliberate use of shot sizes and camera perspectives',
      'An incisive interplay of image and text / speech bubbles',
      'A traceable justification of the design decisions',
    ],
  },
  post: {
    title: 'Social media post',
    shortDescription:
      'A complex subject matter is condensed for a target group as a multi-part info post (carousel) in a protected offline simulation and reflected on with media criticism.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Design an info post or slide carousel (3 to 5 tiles) on {T} in an offline template that informs your peers with subject accuracy. Add a caption and source references and explain in a short comment what you simplified – and where simplification becomes problematic on platforms.',
    taskSie:
      'Please design an info carousel (3 to 5 slides) on {T} in an offline simulation environment that prepares complex subject content for a target group. Please add a caption and source references and reflect in writing or in a short conversation on the opportunities and limits of medial condensation.',
    variants:
      'Fact-check variant (K 04): refute a faulty (or AI-generated) claim post in subject terms and prepare it as a correction carousel; also possible on square paper tiles.',
    steps: [
      'Determine the subject core: which three or four key statements must remain subject-precise despite the brevity?',
      'Plan the dramaturgy of the tiles (lead question → explanation / diagram → example / context → sources).',
      'Create the post simulation locally (your own drawing / graphic, licence-free or own photos, a concise caption).',
      'Hold a gallery walk or short presentation in the learning group.',
      'Media-critical reflection: which details fell victim to the cuts, and how do attention mechanisms work?',
    ],
    example:
      'Politics / history, Grade 9: A five-part awareness carousel on a historical source or a statistic on climate change – including a sources slide and reflection on populist oversimplifications.',
    subjectHints: {
      de: 'German: Compressing informative texts, recommending a book or analysing linguistic framing strategies.',
      gesch: 'History: Contextualising a source or fact-checking a myth of history.',
      pol: 'Politics / economics: Visualising a political decision-making process or consumer information comprehensibly.',
      nw: 'Biology / chemistry / physics: Test an everyday myth scientifically (mythbuster carousel).',
      ku: 'Art: Use typography, image–text hierarchy and colour effects deliberately.',
    },
    tools: [
      'Local social media simulation environment (no account)',
      'Presentation or graphics program',
      'Square cardboard tiles (analogue)',
    ],
    sisterAppNote: 'SocialMediaCreator creates fictional social media posts locally in the browser without real platform accounts.',
    didacticWarning:
      'Never require real social networks or pupils’ private accounts – use local mock-ups or paper formats only.',
    productCriteria: [
      'Subject accuracy despite incisive condensation',
      'A sensible dramaturgical structure of the tiles (interplay of image and text)',
      'Traceable source references',
      'Critical reflection of the chosen simplifications and their effect on the target group',
    ],
  },
  prof: {
    title: 'Social media profile',
    shortDescription:
      'Learners design a fictional profile for a literary character, a historical actor or a subject entity (e.g. a chemical element, an organ) with a biography, a post history and interactions.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Create a fictional profile on {T} in an offline template: an informative short biography, at least four chronologically ordered posts on turning points and three subject-coherent comments from other involved characters or actors. Evidence every element in the accompanying sheet with text or subject sources.',
    taskSie:
      'Please create a fictional profile on {T} in an offline simulation template: a short biography, at least four posts justified chronologically on key stages and three subject-coherent interactions of relevant actors. Please evidence all statements in a source commentary.',
    variants:
      'Networked class task: different groups design profiles of different actors (e.g. characters of a drama or parties to a conflict) and write reasoned comments on one another on paper / on the template.',
    steps: [
      'Choose the character, historical actor or subject object and compile core features with references.',
      'Structure the profile / biography and the central stages or characteristics chronologically or by subject logic.',
      'Work out posts, image motifs and mutual comments by other actors in the local template.',
      'Complete the evidence sheet: which detail rests on which passage, source or subject information?',
      'Present the profile and reflect in a short conversation on the limits of the modern presentation form (anachronism check).',
    ],
    example:
      'Chemistry, Grade 8 (“profiles of the elements”): a profile of a chemical element with “relationships” (reaction partners), everyday appearances and safety warnings – or German, Grade 9: a character profile for The Visit with textual references.',
    subjectHints: {
      de: 'German: Make the character study and web of relationships of a longer text visible.',
      fs: 'Modern foreign languages: Design a character or regional profile in the target language.',
      gesch: 'History: Present historical groups of actors with an explicit reflection on anachronisms.',
      nw: 'Biology / chemistry: Portray organs, animal species or chemical elements with properties and interactions.',
    },
    tools: [
      'Local social media simulator',
      'Presentation software or poster template (analogue)',
    ],
    sisterAppNote: 'SocialMediaCreator offers local profile and post views without online publication.',
    didacticWarning:
      'Do not create real accounts. In history lessons, explicitly reflect on the difference between a historical source and today’s communication format.',
    productCriteria: [
      'Subject accuracy and text / source references for all profile elements',
      'A coherent development across the chronological sequence of posts',
      'An apt portrayal of relationships in the actors’ comments',
      'A reflective appraisal of the opportunities and limits of the profile metaphor',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prof_quellenbelege', label: 'subject coherence and evidenced text / source references for all profile elements' },
    ],
  },
  comic: {
    title: 'Comic',
    shortDescription:
      'Learners arrange images, panels, speech bubbles and captions into a clear sequence to convey subject content in a narrative, visually condensed form.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Create an explainer comic on {T} in 8 to 10 panels. Draft a storyboard beforehand, combine image and text (speech bubbles, captions) purposefully for your target audience and justify your design choices.',
    taskSie:
      'Please develop a subject-based comic on {T} in 8 to 10 panels. Plan scenes, framing and dialogue beforehand in a storyboard, ensure a coherent interplay of image and text and justify your design choices.',
    variants:
      'Analogue on paper or drawing board or digital in a comic editor; as an explainer comic for younger grades or as a controversial multi-perspective story.',
    steps: [
      'Clarify the content, condense it to core statements and define the storyline or line of argument.',
      'Draft a storyboard with scenes, framing, speech bubbles and reading direction.',
      'Produce characters, settings and panels either analogically or digitally.',
      'Review the interplay of image and text, contrast, legibility and subject accuracy in a peer check.',
      'Present the comic and justify key design choices as well as the working process.',
    ],
    example:
      'Biology, Grade 8 (“The journey of a piece of apple through digestion”): Learners create an 8-to-10-panel explainer comic for a younger grade including storyboard, technical terms and justification of panel transitions.',
    subjectHints: {
      de: 'German: Practise narrative or argumentative condensation and the interplay of image and dialogue.',
      fs: 'Modern foreign languages: Tell everyday or literary dialogues visually in the target language.',
      gesch: 'History: Condense historical contexts or multiple perspectives into panel sequences.',
      bio: 'Biology: Present processes (e.g. digestion, metabolism) as an audience-appropriate explainer comic.',
      ku: 'Art: Deliberately design panel layout, shot sizes, contrasts and reading direction.',
    },
    tools: [
      'paper and pens (analogue)',
      'storyboard template',
      'digital drawing programme or comic / presentation tool',
    ],
    sisterAppNote: 'Supports drafting panels, framing and dialogue prior to production.',
    didacticWarning:
      'Ensure a clear reading direction, sufficient contrast and legibility; in group work, keep individual contributions visible via storyboard and drafts.',
    productCriteria: [
      'Subject accuracy, completeness and comprehensibility for the target audience',
      'Legibility and clear reading direction',
      'Meaningful interplay of image and text',
      'Justification of design choices and traceable working process (storyboard, drafts)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_comic_fachlichkeit', label: 'subject accuracy, completeness and comprehensibility for the target audience' },
      { id: 'pic_comic_leserichtung', label: 'legibility, clear reading direction and meaningful interplay of image and text' },
      { id: 'pic_comic_prozess', label: 'justification of design choices and traceable process documentation (storyboard, drafts)' },
    ],
  },
  pod: {
    title: 'Podcast',
    shortDescription:
      'A structured audio episode (a subject discussion, an expert interview or a feature) in which learners render a topic audibly from several perspectives, speaking freely.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Produce a podcast episode (4 to 7 minutes) on {T} – for example as a controversial subject discussion or an expert interview. Work from a cue-based editorial plan instead of a read-out full script, keep the speaking time balanced and hand in your editorial plan together with a source list.',
    taskSie:
      'Please produce a podcast episode (5 to 8 minutes) on {T} – for instance as an analytical subject discussion or an expert interview. Please speak freely from a cue-based editorial plan, keep the shares of the conversation balanced and submit the editorial plan together with a bibliography.',
    variants:
      'Primary school: a short listening puzzle or factual audio item (2 minutes); modern foreign languages: a podcast episode in the target language; individual work: an audio column; a one-take recording without editing software is also possible.',
    steps: [
      'Clarify the lead question, the episode format (interview, controversy, explainer feature) and the roles in the editorial team.',
      'Carry out the subject research and create a cue-based running order (intro / listening opener, main sections, conclusion) – not a word-for-word script to be read out.',
      'Make a short test recording (30 seconds) to check room reverberation, microphone distance and free speaking.',
      'Record the main episode and trim carefully if needed (use licence-free jingles sparingly).',
      'Submit the audio file with the editorial plan and sources and present extracts in class.',
    ],
    example:
      'Geography, Grade 8 (“Europe’s seas under pressure”): teams of three design a school radio episode on aquacultures in Norway from the perspectives of fisheries, marine biology and consumers – spoken freely from a one-page running order.',
    subjectHints: {
      all: 'Cross-curricular – from a book review to a technology assessment.',
      fs: 'Modern foreign languages: An authentic speaking occasion (e.g. a teen podcast on exchanges, culture or a set text).',
      ma: 'Mathematics: “Maths in everyday life” – how statistics mislead or how algorithms make decisions.',
      gw: 'History / politics: Make contrasting perspectives on a controversial question audible side by side.',
    },
    tools: [
      'Voice memos / audio recording on tablet or smartphone',
      'A simple audio editing program (optional for one-take recordings)',
      'Cue-based editorial plan',
    ],
    sisterAppNote: 'TalkCreator helps with structuring conversation phases, roles and cue cards.',
    productCriteria: [
      'Subject depth, differentiation and a correct basis of sources',
      'A clear arc of suspense from the opening to the conclusion',
      'Free, natural speaking (no reading out) and balanced shares of speaking time',
      'A clearly audible recording and a coherent edit',
    ],
  },
  hoer: {
    title: 'Audio drama and audio book',
    shortDescription:
      'Literary texts, historical scenes or factual topics are staged acoustically and interpreted through vocal delivery, role allocation and self-made sounds.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Create a short audio drama (3 to 6 minutes) on {T}. Write an audio drama manuscript with directing and sound instructions, produce the matching sounds yourselves and explain in an accompanying comment which interpretation your acoustic staging emphasises.',
    taskSie:
      'Please stage an audio drama (4 to 7 minutes) on {T}. Please produce an audio drama script with speech and sound direction, use sounds and vocal delivery deliberately and justify your interpretative decisions in the director’s commentary.',
    variants:
      'Primary & special needs school: an expressive audio book reading of a passage with a box of sound objects, live in the classroom; lower / upper secondary: shape the gaps of a set text as an audio drama scene.',
    steps: [
      'Analyse the source material: which mood, which conflict and which characterisation should become audible?',
      'Write the audio drama script with dialogues, guidance on pace and emphasis and sound tracks.',
      'Produce everyday sounds (foley) yourselves and rehearse the roles vocally.',
      'Record the scenes and, with multi-track work, join them together (observe copyright strictly for music).',
      'Listening presentation in class with a brief explanation of the directing and interpretative decisions.',
    ],
    example:
      'German, Grade 6 (ballads / narrative texts): small groups set a ballad to sound with self-made everyday noises and contrasting vocal delivery, justifying how tempo and pauses mark the turning point.',
    subjectHints: {
      de: 'German: Make a literary interpretation audible through vocal delivery, pauses and a soundscape.',
      fs: 'Modern foreign languages: A radio play to train pronunciation, intonation and expression in the target language.',
      mu: 'Music: Combine sound stories, noise composition (foley) and musical leitmotifs.',
      we: 'RE / Values and Norms: Render parables or dilemma stories from different perspectives in sound.',
    },
    tools: [
      'Audio recording on tablet / smartphone',
      'Everyday objects / instruments for live sounds',
      'Optional audio editing application',
    ],
    productCriteria: [
      'A coherent interpretation or subject coherence of the scene',
      'Expressive vocal and speech delivery suited to the roles',
      'A deliberate, copyright-compliant use of self-made sounds',
      'A well-crafted audio drama script and justified directing decisions',
    ],
  },
  mus: {
    title: 'Musical creative project',
    shortDescription:
      'Learners set subject or literary content to music, compose or rap – with instruments, loop tools or documented support that is reflected on.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Develop a song, a rap or a sound composition on {T}. Make sure that the musical mood, rhythm and lyrics carry the subject content aptly, perform or play your piece and explain your compositional decisions.',
    taskSie:
      'Please develop a musical composition, setting or song interpretation on {T}. Please combine the subject or textual message and the musical parameters coherently, present the result and justify your design decisions.',
    variants:
      'Purely acoustic with class instruments / body percussion, digital with loop sequencers, or in music lessons as a critical analysis and further reworking of an AI-generated backing track.',
    steps: [
      'Define the content core (e.g. the mood of a poem, a historical motif or subject terms) and the musical means of expression.',
      'Draft the lyrics or the structure of the piece as well as rhythm, harmony or timbres.',
      'Work out the arrangement with instruments, voice or loop software and refine it after interim feedback.',
      'Perform live or record cleanly.',
      'Reflect on the design decisions (tempo, instrumentation, lyrics–music link, where applicable the tools used) in a short conversation.',
    ],
    example:
      'Music / German, Grade 8: A city poem set to music as a spoken word track with self-played rhythm loops – in the colloquium the group justifies the changes of key, tempo and structure.',
    subjectHints: {
      mu: 'Music: Songwriting, film music for a silent film scene or a style copy with parameter analysis.',
      de: 'German: Setting poetry to music or a rap adaptation to make metre and mood visible.',
      fs: 'Modern foreign languages: Write a song lyric in the target language and deliver it rhythmically.',
    },
    tools: [
      'Class instruments / voice / body percussion',
      'Audio and loop programs on tablets',
      'Notation or text sheet',
    ],
    productCriteria: [
      'A coherent link between the subject / textual message and the music',
      'Musical expressiveness and assurance in rhythm and design',
      'A careful performance or recording quality',
      'A traceable reflection of the compositional decisions',
    ],
  },
  film: {
    title: 'Short film',
    shortDescription:
      'A topic, experiment or text is realised as a short, documentary or stop-motion film with deliberate cinematic means (storyboard, shot sizes, montage, sound).',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Shoot a short or stop-motion film (2 to 4 minutes) on {T}. Plan in advance with a storyboard, use at least four different shot sizes deliberately and submit your storyboard together with the allocation of tasks for the screening.',
    taskSie:
      'Please realise a short or documentary film (2 to 4 minutes) on {T}. Please plan with a binding storyboard, use cinematic means of design deliberately to control meaning and explain your montage decisions in the presentation.',
    variants:
      'Cut-out or stop-motion animation (ideal for science subjects and for data protection without faces); a one-shot film in a double lesson as a time-saving variant.',
    steps: [
      'Fix the key message, the film form (dramatic, documentary, cut-out / stop-motion) and the roles in the film team.',
      'Work out the script and storyboard with shot sizes, camera movement and a sound track (interim check by the teacher).',
      'Shoot while observing quiet, light, audible speech and personal rights.',
      'Edit and add the final sound track (licence-free or own music / sounds only).',
      'Present the film and explain the intended effect using selected shots.',
    ],
    example:
      'Art / German, Grade 10: A two-and-a-half-minute short film on a parable with at least five deliberate changes of shot – the storyboard is briefly signed off before shooting begins.',
    subjectHints: {
      ku: 'Art: Deliberately explore the language of film (perspective, light, montage, framing).',
      de: 'German: Film a short story or translate an inner conflict into moving images.',
      fs: 'Modern foreign languages: An everyday scene, news programme or short reportage in the target language.',
      nw: 'Science: A stop-motion film on mitosis, enzyme action or plate tectonics.',
      gesch: 'History: A critical mini-documentary on a local place of remembrance.',
    },
    tools: [
      'Tablet or smartphone camera (with a simple tripod if needed)',
      'Storyboard template',
      'Video editing or stop-motion app',
    ],
    sisterAppNote: 'StoryboardDesigner makes it easier to set up shots, texts and directing notes before the shoot.',
    didacticWarning:
      'Observe personal and copyright rights: film only with consent, do not capture uninvolved people in the background and use licence-free or own music only.',
    productCriteria: [
      'A coherent interplay of subject content and cinematic design',
      'Deliberate use of shot sizes, perspectives and editing',
      'Clear sound and clean technical execution',
      'A traceable storyboard and a fair division of tasks in the team',
    ],
  },
  kam: {
    title: 'Process analysis with the camera app',
    shortDescription:
      'Real movements or processes are recorded with slow motion, time lapse or burst mode, broken down into phases and analysed using subject terminology.',
    mediaCompetence: 'Analysing & reflecting',
    taskDu:
      'Record a real process on {T} steadily using slow motion, time lapse or burst mode. Break the recording down into its decisive phases, mark the features you observed on the still frames and explain the sequence precisely in subject language.',
    taskSie:
      'Please capture a process on {T} using slow motion, time lapse or burst mode. Please extract the relevant phases of the process using marked still frames and analyse observations, causes and approaches to optimisation in subject language.',
    variants:
      'Output as an annotated still-frame board with force / movement arrows or as a two-minute spoken analysis screencast; delete the recordings in a data-protection-compliant way after the analysis.',
    steps: [
      'Define the investigation question and the observation criteria for the process.',
      'Choose the camera mode (slow motion, time lapse, burst mode), a fixed position and a scale in the frame.',
      'Carry out the process and record it from a stable side perspective.',
      'Select key frames, mark phases / angles / changes and analyse them in subject terms.',
      'Present the results briefly and reflect on the limits of measurement and observation.',
    ],
    example:
      'PE, Grade 8 (long jump or lay-up shot) or physics, Grade 8 (elastic collision / pendulum motion): tandems analyse three phases in their own slow-motion video and derive justified coaching hints or physical laws.',
    subjectHints: {
      sp: 'PE: Movement analysis (preparation, main and final phase) with concrete technique coaching.',
      ph: 'Physics: Measure accelerated motion, projectile trajectories or oscillations frame by frame.',
      ch: 'Chemistry: Document the course of a reaction, crystallisation or diffusion in time lapse.',
      bio: 'Biology: Germination in time lapse or the movement sequences of animals and humans.',
      ma: 'Mathematics: Model functional relationships (e.g. filling curves or projectile paths) from video data.',
    },
    tools: [
      'Tablet or smartphone camera (slow motion / time lapse / burst mode)',
      'Image annotation or presentation tool',
    ],
    didacticWarning:
      'In PE lessons, film only in agreed tandems; recordings of fellow pupils remain locally on school devices and are deleted after completion.',
    productCriteria: [
      'A stable camera perspective and mode choice that answer the investigation question',
      'An accurate selection and marking of the relevant phases of the process',
      'Precise subject interpretation using terminology correctly',
      'Traceable conclusions or error / optimisation analysis',
    ],
  },
  erkl: {
    title: 'Creating, improving and remixing explainer videos',
    shortDescription:
      'Learners produce their own compact explainer video (e.g. cut-out animation / screencast) or subject-check an existing video and extend it interactively.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Create your own short explainer video (2 to 3 minutes) on {T} with sketches and your own voice – or examine an existing video critically for subject inaccuracies and rebuild it into an interactive learning video with comprehension questions, correction hints and thinking pauses.',
    taskSie:
      'Please design a compact explainer video on {T} – or analyse an existing explainer video in subject-didactic terms for oversimplifications and enrich it with targeted thinking pauses, corrections and review tasks. Please justify your didactic decisions.',
    variants:
      'Analogue paper cut-out animation under the tablet stand (one take with your own voice, E 04); an H5P remix of an existing video with an error log; AI as object (K 04): correct an AI-generated explainer script in subject terms.',
    steps: [
      'Determine the target audience (e.g. a parallel class) and the most common stumbling block to understanding the topic.',
      'Draft the script / storyboard – or, for a remix, check the source video against a subject checklist.',
      'Design the visualisations (cut-out cards, board drawing, slides) clearly and sparingly.',
      'Record the explanation track in your own voice, or insert interactive stopping points, explanation hints and comprehension checks.',
      'Trial the video in a peer test and explain the didactic decisions briefly and orally.',
    ],
    example:
      'Mathematics, Grade 7 (“expanding and simplifying fractions”): tandems check a short online explainer video, name a misleading rule of thumb and produce an improved two-minute paper cut-out animation with a thinking-pause task.',
    subjectHints: {
      ma: 'Mathematics: Explain solution methods with visual materials rather than bare recipes.',
      nw: 'Science: Explain a model conception and name the limits of the model.',
      inf: 'Computer science: Visualise an algorithm (e.g. a sorting method) step by step using an example.',
      spr: 'Languages: Present a grammatical phenomenon or a text-type feature vividly for younger pupils.',
    },
    tools: [
      'Paper cut-out cards + tablet camera or screencast recording',
      'Interactive learning video tools (e.g. H5P on the school platform)',
    ],
    productCriteria: [
      'Subject precision and a comprehensible explanation of typical stumbling blocks',
      'A clear common thread and a reduced, learning-friendly visualisation',
      'A clearly spoken explanation track or well-considered interactive thinking pauses',
      'A justified reflection of the didactic choices or corrections',
    ],
    fbgCustomCriteria: [
      { id: 'pic_erkl_fachkorrektheit', label: 'subject accuracy, comprehensibility and justified didactic improvements' },
    ],
  },
  stop: {
    title: 'Stop-motion film',
    shortDescription:
      'Individual still frames are captured step by step using figures, objects or clay and assembled into a short film that illustrates subject processes or narratives.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Produce a stop-motion film (approx. 60 seconds) on {T}. Develop a storyboard beforehand, capture still frames with a steady camera position, add audio or subtitles where needed and document your working process.',
    taskSie:
      'Please plan and produce a stop-motion film (approx. 60 seconds) on {T}. Create a storyboard beforehand, use frame-by-frame photography, movement and sound purposefully for the subject explanation and document your working process.',
    variants:
      'With clay, paper, figures or everyday objects (privacy-friendly without faces); individually as a short explainer or in a team with documented individual contributions.',
    steps: [
      'Clarify the subject question, research content and condense it into a clear narrative or explanatory sequence.',
      'Develop a concept, script or storyboard with scenes, materials and text/audio layer.',
      'Set up figures and backdrops, fix the camera position and capture still frames under constant lighting.',
      'Assemble the still frames into a film and add voiceover, music or subtitles if appropriate.',
      'Check the film for subject accuracy and clarity, present it and reflect on it using storyboard and raw material.',
    ],
    example:
      'Biology, Grade 6 (“The water cycle”): Small groups arrange evaporation, cloud formation and precipitation with clay, paper and arrows, record approx. 60 seconds of stop-motion on a tablet and add voiceover.',
    subjectHints: {
      nw: 'Science: Make invisible or slow processes (water cycle, cell division, states of matter) visible step by step.',
      gesch: 'History: Animate historical developments, migration flows or shifts of power as models.',
      de: 'German / Modern foreign languages: Stage scenes or poems with figures and voiceover.',
      ku: 'Art: Deliberately explore movement, perspective, image sequence and material aesthetics.',
    },
    tools: [
      'smartphone, tablet or camera with fixed mount',
      'stop-motion / animation app',
      'figures, paper, clay or backdrop materials',
    ],
    sisterAppNote: 'Helps plan scenes, frame sequences and voiceover scripts before filming.',
    didacticWarning:
      'Ensure a fixed camera mount and constant lighting; check tools for data protection, accessibility and export options and provide alternatives for learners without their own device.',
    productCriteria: [
      'Subject accuracy, completeness and comprehensibility of the explanation',
      'Meaningful combination of image and sound',
      'Deliberate use of movement, perspective and image sequence',
      'Appropriate technical execution and process documentation (storyboard, raw material)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_stop_fachlichkeit', label: 'subject accuracy, completeness and comprehensibility of the explanation' },
      { id: 'pic_stop_gestaltung', label: 'meaningful combination of image and sound plus deliberate use of movement, perspective and image sequence' },
      { id: 'pic_stop_technik', label: 'appropriate technical execution and traceable process documentation (storyboard, raw material)' },
    ],
  },
  fors: {
    title: 'Research project',
    shortDescription:
      'Learners pursue a researchable question of their own through an experiment, observation or survey, analyse their own data and present them in a science poster colloquium.',
    mediaCompetence: 'Problem solving & acting',
    taskDu:
      'Develop a testable research question on {T}, plan your own investigation (a measurement series, an experiment, a mapping exercise or a survey), record raw data and intermediate steps in a research diary and present your findings together with a critique of the method on a research poster.',
    taskSie:
      'Please develop a precise research question with a hypothesis on {T}, carry out your own empirical or experimental investigation, document raw data and methodology in a research diary and defend your findings in the poster colloquium.',
    variants:
      'Mini research over two double lessons with a given measuring instrument; gallery colloquium modelled on academic poster sessions (5-minute presentation plus questions each).',
    steps: [
      'Narrow down the observation, formulate a testable research question and hypothesis (milestone approval by the teacher).',
      'Plan the investigation design (control of variables, sample, data protection for surveys).',
      'Collect your own data and secure raw data and deviations continuously in the research diary.',
      'Evaluate the data graphically / statistically, test the hypothesis and discuss sources of error critically.',
      'Create the science poster and answer questions on the methodology in the short colloquium.',
    ],
    example:
      'Geography / biology, Grade 9: small groups map surface sealing, surface temperature and shaded spots in the school grounds, evaluate their measurement series and present proposals for unsealing on the poster.',
    subjectHints: {
      nw: 'Science: A hypothesis-led measurement series with control of variables and consideration of errors.',
      gw: 'Geography / politics / economics: Local mapping, a traffic count or an anonymised short survey.',
      ma: 'Mathematics: Plan a statistical survey, calculate key figures and check the representations critically.',
      sem: 'Seminar subject: A propaedeutic research design as a preliminary stage or alternative to the extended essay.',
    },
    tools: [
      'Measuring instruments / observation sheets',
      'Spreadsheet',
      'Research diary (notebook or digital)',
      'Poster or digital poster layout',
    ],
    didacticWarning:
      'For surveys, clarify anonymity, voluntariness and approval within the school framework in advance – do not collect personal raw data.',
    productCriteria: [
      'A precise, researchable question and a justified hypothesis',
      'Methodological care in collecting data and in keeping the research diary',
      'A traceable evaluation, presentation and interpretation of your own data',
      'A critical discussion of sources of error and limits of validity in the colloquium',
    ],
  },
  samm: {
    title: 'Collection project',
    shortDescription:
      'Over a defined period, learners assemble real finds, their own photos, everyday documents or language examples, systematise them according to criteria and comment on them in subject terms.',
    mediaCompetence: 'Searching, processing & storing',
    taskDu:
      'Put together an annotated collection of 8 to 10 items of your own – finds, photos or everyday documents – on {T}. Document where and when you found each one, arrange the entries according to subject criteria you have chosen yourself and explain your ordering in a short collection presentation.',
    taskSie:
      'Please create a systematically ordered and subject-annotated compendium of 8 to 12 authentic documents on {T}. Please document the origin and context of each document, justify your classification criteria and present selected items orally.',
    variants:
      'A photo herbarium instead of picking protected plants; a hunt for geometric shapes on the way to school; language and media finds from your own everyday life; an analogue folder or a digital e-book.',
    steps: [
      'Agree the object of the collection, its scope (e.g. 8–10 documents), nature conservation / copyright rules and the profile sheet grid.',
      'Track down documents in your surroundings independently, photographing or securing them with date / place.',
      'Interim review in class: present the first 3 finds and check their subject identification.',
      'Order the whole set according to subject super-categories and comment on every entry independently.',
      'Present the collection in a class exhibition or a short presentation.',
    ],
    example:
      'Biology, Grade 6: a photo herbarium of native deciduous trees in the school environment (leaf, bark, location, identification key) – protected species remain intact at their site.',
    subjectHints: {
      bio: 'Biology: A photo herbarium, a protocol on soil organisms or flower forms across the seasons.',
      ek: 'Geography: A collection of rocks, weather phenomena or traces in the landscape of your home area.',
      ma: 'Mathematics (from primary school): Collect and analyse symmetries, nets of solids or misleading everyday diagrams.',
      spr: 'Languages: A collection of anglicisms, advertising language, metaphors or multilingual examples from everyday life.',
      ku: 'Art / music: Surface structures, everyday design or annotated soundscapes.',
    },
    tools: [
      'Collection folder / card box (analogue)',
      'Camera for your own location photos',
      'Optional e-book or pinboard application',
    ],
    productCriteria: [
      'Authenticity and complete documentation of origin (place, time, context)',
      'Subject-appropriate criteria for ordering and classification',
      'Factual accuracy and independence of the object comments',
      'A clear presentation and a vivid short presentation',
    ],
  },
  vers: {
    title: 'Experiment report',
    shortDescription:
      'An open or semi-open experiment is planned and carried out by the learners in the subject room, recorded precisely and evaluated with regard to deviations in measurement.',
    mediaCompetence: '—',
    taskDu:
      'Plan a suitable experiment for a question from {T}, carry it out after safety clearance and produce a complete experiment report: research question, hypothesis, sketch of the set-up, observation / measured values, subject interpretation and critical consideration of errors.',
    taskSie:
      'Please plan an experiment with controlled variables for a problem from {T}, carry it out after safety clearance and write a complete experiment report including an evaluation of the measured data, reference to the model and a systematic discussion of errors.',
    variants:
      'Instead of a recipe-style experiment: a mystery box or a problem question with a free choice of materials from a prepared tray; for a replacement class test, combine it with a short debriefing conversation at the experimental set-up.',
    steps: [
      'Pose the problem question and discuss the safety requirements for devices or chemicals.',
      'Sketch the experiment plan and the conjecture (hypothesis); brief safety clearance by the teacher.',
      'Carry out the experiment in practice and note real measured values or observations immediately (keep observation and interpretation separate!).',
      'Write out the evaluation, the reaction equation / diagram and a realistic discussion of errors in person.',
      'Optionally, a two-minute short conversation at the workstation to justify the experimental set-up.',
    ],
    example:
      'Chemistry / science, Grade 8: identify three unknown white household powders unambiguously using detection reactions of your own choosing and record the process without gaps.',
    subjectHints: {
      ch: 'Chemistry: Plan the identification of substances, reaction conditions or detection reactions independently.',
      ph: 'Physics: Record characteristic curves, determine efficiency and discuss measurement uncertainties.',
      bio: 'Biology: Test enzyme activity, photosynthesis factors or sensory physiology experimentally.',
      tec: 'Technology: Plan a load or material test and evaluate it systematically.',
    },
    tools: [
      'Experiment materials in the subject room',
      'Report sheet / lab notebook (analogue or tablet with a measurement photo)',
    ],
    didacticWarning:
      'Observe the risk assessment and the safety rules of the subject room: approve the learners’ own experiment plans before they are carried out.',
    productCriteria: [
      'A purposeful experiment plan (control of variables) and a justified hypothesis',
      'Safe, careful practical experimenting',
      'A clean separation between observation / measured values and subject interpretation',
      'An evaluation precise in subject language and a realistic consideration of errors',
    ],
  },
  upc: {
    title: 'Upcycling with tutorials',
    shortDescription:
      'An everyday object or leftover material is repaired or functionally upgraded (upcycling); the instruction videos used are checked critically and your own building process is documented.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Repair or shape a working product suited to {T} from existing old or leftover material. Check the online tutorials you use critically for feasibility, document your building steps (including changes to the plan) with photos and present the finished piece and the process.',
    taskSie:
      'Please develop, through repair or functional upcycling of existing materials, an object related to {T}. Please assess the tutorials you consulted in subject terms, document your construction and adaptation decisions in a workshop diary and present the finished piece and the sustainability balance.',
    variants:
      'Reversed variant: for your own upcycled object, create a precisely illustrated step-by-step guide for your classmates.',
    steps: [
      'Examine the starting material or the defective object and define the functional or design goal.',
      'Explore suitable techniques (where necessary with the help of video tutorials) and clarify tool and safety requirements.',
      'Produce a construction sketch and realise the object in practice; record hurdles and changes of plan with interim photos.',
      'Carry out a function test and assess the guides you used (what was missing in the tutorial, what did you improve?).',
      'Show the physical object and reflect on the solution path and the benefit for resources.',
    ],
    example:
      'Technology / art, Grade 7: A functional desk organiser or solar model carrier emerges from electronics housings, scrap wood or drink cartons – documented with 5 process photos and a critique of the video tutorial used.',
    subjectHints: {
      tec: 'Technology / craft: A repair project, construction from residual materials and knowledge of tools.',
      ku: 'Art: Product design and object art from everyday materials with a functional claim.',
      nw: 'Science: Put the circular economy, material properties and resource conservation to a practical test.',
      wi: 'Economics: Examine obsolescence, a culture of repair and value creation on a concrete object.',
    },
    tools: [
      'Tools in the subject / workshop room and residual materials',
      'Camera for process photos (workshop diary)',
      'A selection of vetted instruction videos',
    ],
    didacticWarning:
      'Observe the workshop and occupational safety rules: use only harmless residual materials and approved tools under expert supervision.',
    productCriteria: [
      'Functionality, stability and craftsmanship of the finished piece',
      'Independent problem-solving in the face of material and construction hurdles',
      'An informative process documentation (sketch, intermediate stages, adaptations)',
      'A critical reflection on the guides used and on the sustainability aspect',
    ],
  },
  d3d: {
    title: '3D printing',
    shortDescription:
      'Learners design a digital 3D model in CAD based on a scaled sketch, prepare it in a slicer for printing and reflect on function and model limitations.',
    mediaCompetence: 'Problem solving & acting',
    taskDu:
      'Design a digital 3D model on {T}, record requirements and dimensions in a sketch and prepare the print in the slicer. Test the printed object, improve it if necessary and formulate a critique of the model.',
    taskSie:
      'Please plan and design a digital 3D model on {T} based on a scaled sketch, prepare the print as an STL file in the slicer and document intermediate stages and optimisations. Conclude with a subject-based error analysis and model critique.',
    variants:
      'Functional component (technology/everyday life) with prototype iteration or subject-specific demonstration model (biology/geography); if no printer is available on site, print via a media centre or assess the digital CAD model.',
    steps: [
      'Clarify the subject question and record requirements, scale and dimensions in a sketch.',
      'Design the components in a CAD application and export them as an STL file.',
      'Configure print parameters in the slicer software (supports, infill, print time) and keep a print log.',
      'Print the object (e.g. PLA with FDM), post-process it, check fit and iterate if needed.',
      'Present the model, explain design choices using sketches and CAD stages and perform a model critique.',
    ],
    example:
      'Biology, Grade 8 (“Human cell at scale 1 : 10,000”): Learners sketch cell organelles with dimensions, design a hinged model in CAD, print it to fit accurately and reflect on the model’s strengths and simplifications.',
    subjectHints: {
      bio: 'Biology / Science: Model very small or hard-to-access structures in 3D and critically examine model limitations.',
      ma: 'Mathematics: Calculate and verify geometric solids, scales, volumes and tolerances in practice.',
      tec: 'Technology: Design functional prototypes, test load-bearing capacity and optimise in a second print run.',
      inf: 'Computer science: Understand parametric design and the digital manufacturing chain (CAD → STL → slicer → G-code).',
      ek: 'Geography / History: Reconstruct relief models, settlement structures or historical buildings to scale.',
    },
    tools: [
      'CAD application (browser-based or parametric)',
      'slicer software',
      'FDM 3D printer and PLA filament (or partner / media centre)',
    ],
    didacticWarning:
      'Plan print times early, ensure good room ventilation and do not touch hot components; with online CAD tools, observe data protection and school accounts and assign distinct components in group work.',
    productCriteria: [
      'Subject accuracy, expressiveness of the model plus scale and dimensions',
      'Fit, printability and functionality for purpose and target group',
      'Careful execution and post-processing',
      'Traceable process documentation (sketches, CAD stages, print logs) and model critique',
    ],
    fbgCustomCriteria: [
      { id: 'pic_d3d_modell', label: 'subject accuracy, expressiveness of the model plus scale, dimensions and fit' },
      { id: 'pic_d3d_fertigung', label: 'printability, functionality and careful execution or post-processing' },
      { id: 'pic_d3d_reflexion', label: 'traceable planning (sketches, CAD stages, print logs) plus error analysis and model critique' },
    ],
  },
  prak: {
    title: 'Digital internship report',
    shortDescription:
      'Learners document work placements in a structured digital format using text, photo or audio elements and continuously reflect on their experiences for career orientation.',
    mediaCompetence: 'Analysing & reflecting',
    taskDu:
      'Document your work placement on {T} in an agreed digital structure: record your expectations beforehand, log tasks and insights into the occupational field (e.g. with audio or privacy-compliant photos) and reflect on your career orientation at the end.',
    taskSie:
      'Please document your internship on {T} in a structured digital repository or portfolio: state expectations beforehand, log performed tasks and the occupational field while respecting company data protection and reflect on your findings for career orientation.',
    variants:
      'As an ongoing cross-grade portfolio across several placements; omit grading of design or technical effort in favour of depth of reflection.',
    steps: [
      'Clarify the structure and assessment rubric and record personal expectations and goals before the placement starts.',
      'Continuously log tasks, workflows and experiences during the placement.',
      'Prepare insights into the occupational field (tasks, requirements, training paths) using text, audio or photo elements in compliance with data protection.',
      'Compare expectations with real experiences and reflect on implications for your own career orientation.',
      'Submit the digital report via the school learning platform and use it in a counselling or review conversation.',
    ],
    example:
      'Career orientation / Politics–Economics, Grade 9: Before a two-week work placement, learners record expectations in a short audio clip, create daily logs with privacy-compliant photos of the workplace or output and conclude with an occupational field page, reflection and outlook.',
    subjectHints: {
      pw: 'Politics–Economics / Economics: Classify occupational fields, operational workflows and training paths soundly.',
      de: 'German: Clearly distinguish factual activity logs from reflective passages in style and register.',
      gl: 'Social studies / Career orientation: Compare experiences across multiple grade levels and document personal development.',
    },
    tools: [
      'word processor or digital portfolio tool (e.g. LibreOffice, Word, OneNote)',
      'school learning platform (e.g. Moodle) for protected submission',
      'optional audio/camera function for privacy-compliant evidence',
    ],
    didacticWarning:
      'Strictly observe the company’s data protection rules (no trade secrets, no unauthorised photos of people); do not prioritise design or technical effort over subject-based reflection.',
    productCriteria: [
      'Completeness, care and clear structure of the documentation',
      'Traceable description of the tasks and the occupational field',
      'Consistent observance of data protection (company data, photos of people)',
      'Quality of personal reflection and link to career orientation',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prak_doku', label: 'completeness, care and clear structure of the documentation' },
      { id: 'pic_prak_inhalt', label: 'traceable description of the tasks and occupational field in compliance with data protection' },
      { id: 'pic_prak_reflexion', label: 'quality of personal reflection and connection between placement experiences and career orientation' },
    ],
  },
  port: {
    title: 'Digital portfolio',
    shortDescription:
      'Across a unit of lessons, learners bundle selected pieces of work, intermediate drafts and reflections and explain their growth in competence in a short portfolio interview.',
    mediaCompetence: 'Analysing & reflecting',
    taskDu:
      'Assemble a portfolio on {T} from three selected pieces of work (e.g. a revised draft, a successful core product and a piece that goes further). Justify your learning progress for each item and present your portfolio in a short learning conversation.',
    taskSie:
      'Please create a curated portfolio on {T} with three informative pieces of evidence of achievement, including one documented revision step. Please reflect on your acquisition of competence against criteria and explain your selection in the closing portfolio interview.',
    variants:
      'In primary school also as an analogue portfolio folder with audio QR codes or photo inserts; in PE lessons as a training and movement portfolio.',
    steps: [
      'Disclose the competency goals of the unit, the compulsory and optional items and the lead questions for reflection at the start.',
      'During the unit, collect work results, sketches and feedback notes continuously.',
      'Interim check-in with peer or teacher feedback on one draft item.',
      'Curate the best items, make the revision visible (before–after) and write the closing reflection.',
      'Hold a short portfolio interview (5–8 minutes) based on a focus item of your own choosing.',
    ],
    example:
      'Mathematics, Grade 6 (“solids and nets – packaging design”): the portfolio combines the first sketch, the surface calculation with a corrected measurement error, photos of the built model and a five-minute closing interview.',
    subjectHints: {
      de: 'German: A writing or reading portfolio with a raw draft, peer feedback and the final version.',
      fs: 'Modern foreign languages: A dossier in the sense of the European Language Portfolio (audio + text + reflection).',
      ma: 'Mathematics: A problem-solving portfolio with documented wrong turns and solution strategies.',
      ku: 'Art: A process folder from the first sketch of an idea to the finished work.',
      sp: 'PE: A training portfolio on endurance, a gym element or match tactics.',
    },
    tools: [
      'The e-portfolio / notebook function of the school platform',
      'E-book or presentation application',
      'Alternatively an analogue collection folder',
    ],
    productCriteria: [
      'An informative, justified selection of the pieces of work',
      'Visible progress in revision and learning (before–after comparison)',
      'The depth and honesty of the subject process reflection',
      'A clear multimedia structure and a convincing portfolio interview',
    ],
    fbgCustomCriteria: [
      { id: 'pic_port_belegauswahl', label: 'a justified selection of informative work samples and visible learning progress' },
      { id: 'pic_port_reflexion', label: 'a differentiated process reflection and an assured portfolio interview' },
    ],
  },
  mmp: {
    title: 'Multimedia presentation',
    shortDescription:
      'A problem-oriented subject talk with deliberately reduced visual media, a demonstration or data visualisation – coupled with a following subject discussion (colloquium).',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Give a presentation guided by a lead question (6 to 10 minutes) on {T}. Use vivid media that are not overloaded with text to support your free delivery and answer in-depth follow-up questions in the following colloquium.',
    taskSie:
      'Please give a presentation guided by a lead question (8 to 12 minutes) on {T} with functionally reduced visual media. Please take a justified position on the lead question and defend your findings in the following subject colloquium.',
    variants:
      'Pecha Kucha format (e.g. 12 images at 20 seconds each for strict focus instead of text slides); in the senior secondary level as targeted training for the presentation examination in the Abitur.',
    steps: [
      'Formulate a lead question rich in problems instead of a mere overview topic and have it approved.',
      'Research the subject content, check the sources and design a clear line of argument.',
      'Design the media functionally (diagrams, sketches, key images instead of walls of read-out text) and secure the handout / source sheet.',
      'Rehearse the free delivery with timing; in group work, assign individual areas of responsibility clearly.',
      'Give the presentation and follow it with a short, prepared colloquium including transfer questions.',
    ],
    example:
      'History / politics, Grade 10: A lead-question presentation (8 minutes of talk + 5 minutes of colloquium) with at most 6 visual source slides – the learner’s own contribution shows itself particularly in the answers given in the colloquium.',
    subjectHints: {
      all: 'Usable in all subjects from Grade 4 – what matters is a genuine lead question plus a colloquium instead of a purely copied presentation.',
      gw: 'Social sciences & seminar subject: Preparation for the presentation examination and the colloquium.',
    },
    tools: [
      'Presentation software, a document camera or board / flipchart',
      'Cue cards and a source sheet',
    ],
    productCriteria: [
      'A clear lead question, subject penetration and a justified conclusion',
      'Sensible reduction and visual expressiveness of the media used',
      'A free, audience-oriented delivery and coherent time management',
      'Subject assurance in follow-up and transfer questions in the colloquium',
    ],
  },
  mind: {
    title: 'Interactive mind maps',
    shortDescription:
      'Complex interrelations are linked in a structured way in a digital mind map or concept map (with labelled causal relationships and media references) and defended orally.',
    mediaCompetence: 'Searching, processing & storing',
    taskDu:
      'Create a structured concept or mind map on {T} with at least 15 key subject terms, clearly labelled connecting arrows (“leads to”, “inhibits”, “justifies”) and selected examples. Explain three central causal relationships in a short conversation.',
    taskSie:
      'Please develop a media-enriched concept map on {T} with precisely named relations between the subject terms. Please explain and defend selected cause-and-effect chains and system boundaries in the following short colloquium.',
    variants:
      'Before-and-after map (create a web of knowledge at the start of the unit, extend it in colour at the end and reflect on the learning gain); analogue with moderation cards on packing paper.',
    steps: [
      'Clarify the difference: a hierarchical mind map (superordinate and subordinate terms) vs. a networked concept map (labelled relationship arrows).',
      'Collect and weight the core terms on {T} and fit them into an overarching structure.',
      'Draw cross-connections, label the relations precisely and deliberately attach media references (a graphic, a source, a short sound clip).',
      'Check the structure for clarity and save / export the file locally.',
      'In a short conversation (3–5 minutes), explain selected nodes and cross-connections spontaneously in subject terms.',
    ],
    example:
      'Biology / geography, Grade 8 (“carbon cycle & climate change”): learners connect stores, flows and human interventions with labelled arrows and explain in a short conversation what changes if one sink fails.',
    subjectHints: {
      nw: 'Science: Link material cycles, control loops or chains of energy conversion.',
      gw: 'History / politics / economics: Webs of causes, constitutional organs or the economic cycle.',
      de: 'German / modern foreign languages: A constellation of characters (sociogram) with textual quotations on the connecting arrows.',
      inf: 'Computer science: Visualise a system architecture or a preliminary stage of a class diagram.',
    },
    tools: [
      'Mind-mapping / concept-map application (with local export) or a digital pinboard',
      'Alternatively moderation cards on poster card',
    ],
    productCriteria: [
      'Subject accuracy and completeness of the selected key terms',
      'The expressiveness and precision of the labelled cross-connections',
      'A clear hierarchy and functional use of supplementary media / references',
      'An assured oral explanation of connections queried spontaneously',
    ],
    fbgCustomCriteria: [
      { id: 'pic_mind_erlaeuterung', label: 'subject-precise labelling of the relationships and a coherent oral explanation' },
    ],
  },
  scr: {
    title: 'Animated learning products with block-based programming',
    shortDescription:
      'Using visual block-based programming (e.g. Scratch, Snap!), learners design an interactive simulation, a learning quiz or an animated scene on a subject topic and explain their code.',
    mediaCompetence: 'Problem solving & acting',
    taskDu:
      'Programme a small interactive simulation, a quiz or an animated scene on {T} using a block language. Document your programming idea briefly and explain, in a live demonstration (or a short screencast), both the subject content and the structure of your code.',
    taskSie:
      'Please develop an interactive simulation or visualisation on {T} in a block-based programming environment. Please explain in a live demonstration the subject modelling as well as the algorithmic control structures you used.',
    variants:
      'Semi-open remix: the teacher provides a half-finished starter project which the learners extend and debug in subject terms – this lowers the barrier to entry considerably outside computer science lessons.',
    steps: [
      'Break the subject sequence or dialogue down into individual states, events and conditions (a paper flow chart).',
      'Design the characters / stage sets or open the starter project.',
      'Implement the control step by step with loops, conditionals, variables or messages.',
      'Mutual play / function test by a neighbouring pair (a debugging round).',
      'Submit the project file and explain or adapt a small piece of code live during the demonstration.',
    ],
    example:
      'Physics / computer science, Grade 7: An interactive simulation of braking distance on a dry vs. a wet road with a speed slider – in a short conversation the learners explain the variable and the formula block.',
    subjectHints: {
      inf: 'Computer science: Demonstrate event control, loops, conditionals and variables in a project of your own.',
      ma: 'Mathematics: Programme a coordinate system, a random-experiment simulator or a polygon drawer.',
      nw: 'Science: A simple state simulation (states of matter, predator–prey, circuit quiz).',
      spr: 'Languages (from Grade 4): An interactive dialogue between two characters with branching choices in the target language.',
    },
    tools: [
      'Block-based programming environment (e.g. Scratch / Snap! in the browser or offline)',
      'A paper flow sketch',
    ],
    productCriteria: [
      'A subject-correct representation or modelling of the topic',
      'Reliable program function and a clear block structure',
      'An appropriate use of algorithmic building blocks (loops, conditionals, variables)',
      'An independent explanation of the programming logic during the demonstration',
    ],
  },
  vr: {
    title: 'Virtual tours',
    shortDescription:
      'A real room, a historical setting or a walk-through model is curated as an interactive tour of stations (a click-through exhibition, a map or a 360° view) with info points.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Curate an interactive tour on {T} with 5 to 8 linked stations (e.g. as a clickable room / map presentation or a 360° scene). Add precise factual texts, your own audio guides or source images at each station and guide the audience live through selected stations.',
    taskSie:
      'Please design a virtual exhibition or an interactive tour on {T} with 6 to 8 curated stations. Please combine spatial orientation with referenced factual texts, sources and your own audio comments and lead through the exhibition by way of example.',
    variants:
      'Low-tech and data-protection-friendly: an interactive slide presentation with a linked floor plan / site map (entirely without a special VR account) or a real exhibition in the school corridor with locally provided audio guides.',
    steps: [
      'Design the exhibition concept, the lead question and the room / station plan together and divide them up in the team.',
      'For each station, research sources, images (your own photos or public-domain material) and subject facts.',
      'Write short, incisive exhibition texts and record at least two audio explanation tracks of your own.',
      'Link the stations, test the navigation and add the bibliography.',
      'Vernissage in class: a live guided tour of the exhibition with questions from the audience.',
    ],
    example:
      'History / art, Grade 9: A virtual exhibition on buildings or places of remembrance in your own town – a clickable town map opens your own photos, historical comparative information and recorded two-minute audio guides.',
    subjectHints: {
      gesch: 'History: A virtual place of remembrance or museum space with commented source exhibits.',
      ek: 'Geography: An interactive excursion map with location photos and spatial analyses.',
      ku: 'Art: A curated show of works from an era or of pupils’ own work with an audio commentary.',
      bio: 'Biology: “A journey through the cell / the heart” as a clickable tour of its functions.',
      fs: 'Modern foreign languages: A guided tour / audio guide through a place in the target-language region.',
    },
    tools: [
      'Presentation program with internal slide links (floor plan navigation)',
      'Interactive image / 360° tools (H5P Virtual Tour)',
      'Audio recording for your own guide tracks',
    ],
    productCriteria: [
      'Sound research, subject depth and correct image / source references',
      'A common thread in the exhibition concept and intuitive navigation',
      'A coherent integration of your own texts, graphics or audio guides',
      'A competent live guided tour and answers to the audience’s questions',
    ],
  },
  szen: {
    title: 'Dramatic interpretation',
    shortDescription:
      'Texts, historical conflicts or social situations are interpreted bodily through frozen tableaux, role biographies and scene work and then justified against the text.',
    mediaCompetence: '—',
    taskDu:
      'Work out a dramatic interpretation of {T} (e.g. a sequence of scenes with frozen tableaux or inner voices). First write a short role biography with textual references, perform your scene and justify your decisions on stance, use of space and expression in the follow-up discussion.',
    taskSie:
      'Please develop a dramatic interpretation of {T} with a deliberate use of theatrical means (spatial constellation, posture, vocal delivery, prop). Please document your interpretative approaches in a short director’s / role sketch and explain them in the following debriefing discussion.',
    variants:
      'For a replacement class test (“documented and presented”), make sure to collect the written role biography or director’s sketch with textual references as the documentation element!',
    steps: [
      'Read the passage or conflict situation closely and mark gaps, power relations and the goals of the characters.',
      'Write a short written role biography or director’s sketch with the spatial arrangement and key quotations.',
      'Rehearse postures, distances, directions of gaze, transitions and a reduced use of props.',
      'Perform the scene live before the learning group.',
      'Debriefing discussion (where appropriate “interview in role / hot seat”): evidence the staging decisions from the text.',
    ],
    example:
      'German / drama, Grade 8: groups play the turning point of a novella in three commented frozen tableaux with spoken captions and submit their one-page sketch of direction and quotations.',
    subjectHints: {
      de: 'German: Make inner conflicts and relationships between characters visible in drama, narrative prose or ballads.',
      ds: 'Drama: Use space, physical tension, status and tempo as carriers of meaning.',
      fs: 'Modern foreign languages: A dramatic adaptation of dialogues in the target language.',
      we: 'RE / Values and Norms: Explore ethical conflicts and changes of perspective through frozen tableaux and the “hot seat”.',
    },
    tools: [
      'Free playing space in the classroom',
      'Sparing use of props',
      'A written role / director’s sketch as documentation',
    ],
    productCriteria: [
      'The subject or text-close depth of the interpretation worked out',
      'A precise use of posture, facial expression, voice and spatial distances',
      'A clear dramaturgical structure of the scene',
      'A convincing written director’s sketch and justification in the debriefing',
    ],
    fbgCustomCriteria: [
      { id: 'pic_szen_deutung', label: 'a traceable justification of the interpretation of the text or subject matter in the reflection discussion' },
    ],
  },
  chal: {
    title: 'Challenges',
    shortDescription:
      'Staged, action- and problem-oriented challenge tasks in several levels – from basic competence through creative application to designing a challenge of your own.',
    mediaCompetence: 'Problem solving & acting',
    taskDu:
      'Master the three-level challenge on {T} (on your own or in a team): Level 1 (show the basic skill securely), Level 2 (apply it under a changed condition) and Level 3 (design a solvable challenge of your own, with a hint at the solution, for another team and have it assessed).',
    taskSie:
      'Please master the three-level problem-solving challenge on {T} (a basic proof, transfer under side conditions and the design and trial of a challenge task of your own) and briefly explain your solution strategy.',
    variants:
      'PE: a card set of coordination or acrobatic challenges; physics / technology: a construction challenge (e.g. a paper bridge with a minimum load-bearing capacity); mathematics / computer science: a relay of puzzles or debugging tasks; languages: micro speaking challenges.',
    steps: [
      'Provide staged challenge cards (levels 1 to 3) with clear success criteria and safety rules.',
      'Learners try out levels 1 and 2 in person and have passed levels initialled or evidence them with a short clip or sketch.',
      'In level 3, learners design a subject-appropriate additional challenge of their own, including its solution.',
      'Teams swap their level-3 challenges among themselves and test them.',
      'A short lightning reflection: which strategy led to the goal, and where was the biggest hurdle?',
    ],
    example:
      'Physics / technology, Grade 6 (“statics”): using 10 sheets of scrap paper and adhesive tape, build in 45 minutes a bridge spanning 40 cm (level 1: carries 200 g; level 2: carries 500 g; level 3: explain the course of the forces in the sketch in subject language).',
    subjectHints: {
      sp: 'PE: Staged movement, gym or team challenges with clear features of correct execution.',
      ma: 'Mathematics: Staged stations of puzzles, estimation and justification in person.',
      nw: 'Science / technology: A construction or experiment challenge with limited materials.',
      inf: 'Computer science: Staged code puzzles (capture-the-bug / algorithm levels).',
    },
    tools: [
      'Staged challenge cards with a stamping / sign-off field (analogue)',
      'Subject room or PE equipment',
    ],
    productCriteria: [
      'Secure mastery of the subject or motor demands in the levels',
      'A systematic solution path and a productive handling of failed attempts',
      'The subject quality and solvability of the level-3 challenge you designed yourself',
      'A short, apt explanation of your own strategy',
    ],
    fbgCustomCriteria: [
      { id: 'pic_chal_levels', label: 'subject-appropriate solution approaches and a traceable handling of the staged challenge tasks' },
      { id: 'pic_chal_strategie', label: 'a traceable solution path and a clever adaptation after failed attempts' },
      { id: 'pic_chal_eigene_aufgabe', label: 'the quality and solvability of the transfer challenge you developed yourself' },
      { id: 'pic_chal_kooperation', label: 'fair, cooperative teamwork' },
    ],
  },
  deb: {
    title: 'Debate',
    shortDescription:
      'A structured oral controversy over a precise motion for decision, with clear speaking times, roles (pro / contra) and a criteria-based evaluation.',
    mediaCompetence: 'Communicating & cooperating',
    taskDu:
      'Prepare for a controversial question on {T} with argument cards for both sides (pro and contra). The position you are to defend is assigned shortly before the start; contribute your arguments in the opening round, the free discussion and the closing round and hand in your preparation cards as well.',
    taskSie:
      'Please work out, for both positions (pro and contra) of a controversial question on {T}, a referenced dossier of arguments. Please defend the position assigned to you according to the rules in the opening speech, the discussion and the closing statement and submit your dossier as the documentation element.',
    variants:
      'Procedure modelled on “Jugend debattiert” (2 pro vs. 2 contra, 12–24 minutes); a fishbowl debate with a reserve chair; in English: parliamentary debate; for a replacement class test, collect the two-sided argument sheet as written documentation.',
    steps: [
      'Formulate a precise motion for decision (e.g. “Should … be introduced at our school / in our federal state?”).',
      'Prepare both sides: secure facts, examples, interests and possible objections on pro / contra cards.',
      'Optionally use AI as sparring partner (K 03) in the preparation to put counter-arguments to the test.',
      'Assign the positions shortly before the debate begins and run the debate with fixed time windows (opening – free discussion – closing).',
      'Observation tandems give criteria-based feedback (what is assessed is the performance in the debate, not the personal political opinion!).',
    ],
    example:
      'Biology / Values and Norms, Grade 10 (“Should the use of the CRISPR/Cas gene scissors be permitted in European agriculture?”) – prepared with a two-sided fact sheet and debated in groups of four.',
    subjectHints: {
      de: 'German: Oral argumentation, building on previous speakers and a precise closing statement.',
      pol: 'Politics / Politics–Economics: Negotiate current legislative or local issues from multiple perspectives.',
      nw: 'Biology / chemistry / physics: Evaluative competence on energy, environmental or bioethical questions.',
      we: 'RE / Values and Norms: Conduct ethical controversies fairly and with reasons.',
      inf: 'Computer science: Controversial questions on data protection, the use of AI and platform regulation.',
      fs: 'Modern foreign languages: A structured classroom debate with scaffolding of speaking phrases.',
    },
    tools: [
      'Pro / contra preparation cards (as written evidence of documentation)',
      'Time card / timer',
      'Observation sheet for classmates',
    ],
    productCriteria: [
      'Convincing command of the subject and concrete subject-based references',
      'Clear, audience-oriented expression',
      'Conversational skill: listening attentively and engaging directly with counter-arguments',
      'Persuasive power through weighting and a balanced closing statement',
    ],
  },
  mod: {
    title: 'Moderating',
    shortDescription:
      'Learners prepare a subject discussion panel, a simulated panel talk or an evaluation phase with a guide, chair the conversation neutrally and bundle its outcomes.',
    mediaCompetence: 'Communicating & cooperating',
    taskDu:
      'Prepare a moderation guide for a 12- to 15-minute subject discussion on {T} (opening stimulus, open core questions, probing prompts, a time plan). Chair the discussion round in class in an activating way, record the key outcomes visibly and summarise the points of consensus and of conflict.',
    taskSie:
      'Please design a structured moderation guide for a 15-minute panel or working-group discussion on {T}. Please chair the conversation knowledgeably and impartially, connect contributions spontaneously and secure a precise concluding summary of the outcomes.',
    variants:
      'A combination with a role-play (one person chairs the talk show, three represent actor roles); moderating the outcome and board phase in subject lessons.',
    steps: [
      'Work out the controversy of the topic and the perspectives involved.',
      'Draw up a written moderation plan: the introduction, open questions, transitions, time buffers and a form of securing outcomes.',
      'Chair the discussion round live: balance the shares of speaking time, probe with subject-based follow-up questions where things are unclear and limit digressions in a friendly way.',
      'Bundle interim and final outcomes on the board and name the open points of conflict precisely.',
      'Hand in the moderation plan and briefly reflect on the course of the discussion yourself.',
    ],
    example:
      'Politics–Economics, Grade 10: a pupil chairs a 15-minute panel round on the mobility transition between town planning, retail, the youth council and an environmental association, using the moderation guide she has submitted.',
    subjectHints: {
      de: 'German: Chair conversations, link and summarise contributions in a structured way.',
      pol: 'Politics / economics: Moderate a panel discussion or citizen dialogue on conflicts of interest.',
      fs: 'Modern foreign languages: Panel discussion host with targeted phrases for steering the conversation.',
      sem: 'Seminar subject: Chairing colloquia and discussions of academic presentations.',
    },
    tools: [
      'A written moderation guide / moderation cards',
      'Board, flipchart or pinboard for securing the outcomes',
    ],
    sisterAppNote: 'TalkCreator supports building moderation guides and time blocks.',
    productCriteria: [
      'A well-considered written moderation guide with open lead questions',
      'A knowledgeable introduction and a clear structuring of the conversation',
      'An activating, balanced involvement of all participants in the conversation',
      'Spontaneous subject-based probing and a precise summary of the outcomes',
    ],
  },
  modl: {
    title: 'Model presentation',
    shortDescription:
      'Learners develop a physical demonstration / functional model or a digital 3D model of a subject matter, present it and reflect explicitly on the limits of the model.',
    mediaCompetence: 'Producing & presenting',
    taskDu:
      'Design and build (or build together) a vivid structural or functional model of {T} on the basis of a labelled building sketch. Present the model in five minutes and explain exactly which properties of the original the model captures well – and where its limits as a model lie.',
    taskSie:
      'Please construct a physical or digital model of {T} on the basis of a documented planning sketch. Please explain in a five-minute presentation the functional or structural analogies to the original and assess the limits of the model systematically.',
    variants:
      'Simple everyday materials in a shoebox (expensive craft kits are not assessed!); a digital 3D / CAD model; in German / drama as a stage-set model for a scene of a play.',
    steps: [
      'Analyse the original object: which structures or functions should the model make visible (and which are deliberately left out)?',
      'Produce the building sketch with a legend and a materials list.',
      'Construct the model from simple everyday materials (or in a 3D editor).',
      'Prepare the model critique: what matches reality (e.g. the structure), and what deviates (e.g. scale, material, speed)?',
      'Demonstrate the model, hand in the legend / sketch and answer transfer questions on how it works.',
    ],
    example:
      'Biology, Grade 7 (“breathing with the diaphragm”): a functional model made from a cup, balloons and a drinking straw – in a short conversation the pupil explains the pressure relationships and the limit of the model (a rigid cup instead of a movable chest).',
    subjectHints: {
      bio: 'Biology: A functional model of a joint, the lungs, the eye or cell structure with an explicit model critique.',
      ph: 'Physics / chemistry: A particle, circuit, planetary or molecular model.',
      ma: 'Mathematics: Geometric solids, scale models or the visualisation of volume formulas.',
      ek: 'Geography: A layered model of a volcano, an aquifer or an urban district.',
      ku: 'Art / German: An architecture or stage-set model for a scene.',
    },
    tools: [
      'Simple everyday materials / cardboard (secure equal opportunity!)',
      'A labelled building and function sketch',
      'Optional 3D construction software',
    ],
    productCriteria: [
      'A subject-correct translation of the central structural or functional features',
      'An expressive planning sketch with a clear legend',
      'A purposeful, vivid realisation (expensive purchased parts are not assessed)',
      'A differentiated reflection of the limits of the model in the presentation',
    ],
    fbgCustomCriteria: [
      { id: 'pic_modl_modellkritik', label: 'a critical reflection on the validity and the limits of your own model' },
    ],
  },
  rol: {
    title: 'Role-plays and simulations',
    shortDescription:
      'In a decision game, a negotiation or an everyday simulation, learners represent actor-specific interests with a sound basis in the subject and then evaluate the course and the compromises.',
    mediaCompetence: 'Communicating & cooperating',
    taskDu:
      'Prepare your role for the simulation on {T} on a written role card (goals, subject-based arguments, red lines, possible compromises). Represent your position actively in the negotiation and then reflect in writing or orally on the outcome achieved in comparison with reality.',
    taskSie:
      'Please work out a strategy paper for your actor role in the decision game on {T} (position of interests, subject-based arguments, courses of action, lines of compromise). Please act consistently in your role during the negotiation phase and then analyse the course, the power relations and the relation to reality.',
    variants:
      'A municipal council meeting, a UN climate conference, a wage negotiation, a historical crisis committee or a court trial; in modern foreign languages: communicative everyday situations and conflict-resolution conversations.',
    steps: [
      'Introduce the opening scenario, the object of the conflict, the rules of procedure and the actor roles.',
      'Role preparation: work out interests, data / facts and the negotiation strategy in writing on the role card.',
      'Run the simulation with clear phases (opening statements – informal negotiation – vote / decision).',
      'A deliberate “de-rolling” (step out of the role!): keep the adopted position and your own person separate.',
      'Evaluation and reflection: why did this outcome come about, and how does the simulation differ from reality?',
    ],
    example:
      'Politics–Economics, Grade 9: A decision game of a municipal council meeting on designating a commercial vs. a nature conservation area – a strategy sheet and a short reflection are submitted, and the chairing of the negotiation is observed.',
    subjectHints: {
      pol: 'Politics / economics: A legislative, wage or municipal decision game that makes conflicts of interest visible.',
      gesch: 'History: A historical decision-making situation (followed by a comparison: how did it actually unfold?).',
      fs: 'Modern foreign languages: Role dialogues (a job interview, a complaint, an intercultural negotiation) in the target language.',
      we: 'RE / Values and Norms: An ethics council simulation on medical or technological case studies.',
    },
    tools: [
      'Scenario material and a written role / strategy card',
      'Name / role signs for a clear separation of person and role',
    ],
    productCriteria: [
      'A sound written role preparation with accurate subject-based arguments',
      'A credible, role-consistent and respectful chairing of the negotiation',
      'The ability to respond to the initiatives of other groups of actors',
      'A differentiated reflection on the outcome of the simulation and its limits compared with reality',
    ],
  },
};
