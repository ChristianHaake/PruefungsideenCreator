import type { RemixOverlay } from '../overlayTypes';

/**
 * Remix-Overlay en (#34): 5×4-Aufgaben-Remix, Konstanten, Rahmenoptionen,
 * Agile Methoden, Rechtstexte, PDCA und Glossar. Die Kurznamen der
 * Dimensionen/Zuege, die Konstanten und die Schieberegler-Pole sind
 * wortgleich mit docs/terminology-en.md (Paritaet Overlay ⇄ Skill).
 */
export const remixOverlay: RemixOverlay = {
  k4Labels: {
    o: 'Communication',
    l: 'Collaboration',
    r: 'Creativity',
    k: 'Critical thinking',
  },
  formatCategories: {
    tx: 'Text products',
    fo: 'Photo products',
    au: 'Audio products',
    vi: 'Video products',
    pj: 'Projects',
    pr: 'Presentation and performance formats',
  },
  timeOptions: {
    '1': '1–2 lessons',
    '2': 'up to 2 weeks',
    '3': 'project',
  },
  socialOptions: {
    E: 'individual',
    G: 'group',
    x: 'open',
  },
  techOptions: {
    '0': 'analogue',
    '1': 'tablets / smartphones',
    '2': 'laptops / PC',
  },
  aiRoles: {
    K01: {
      label: 'Without AI',
      description:
        'A deliberate, justified limit to build competence. Without a supervised setting or real-time/process evidence, a ban remains a mere request.',
    },
    K02: {
      label: 'AI as tutor',
      description:
        "AI gives hints, explanations or feedback in clearly defined working phases – the learners' own thinking and revising stays visible.",
    },
    K03: {
      label: 'AI as sparring partner',
      description:
        'AI provides counter-positions, changes of perspective or touchstones against which learners sharpen their own judgement.',
    },
    K04: {
      label: 'AI as object of study',
      description:
        'An AI result is itself examined on subject grounds, compared with sources, checked for errors and put into context.',
    },
  },
  evidenceLabels: {
    E00: 'Product evidence',
    E01: 'Real-time evidence',
    E02: 'Process evidence',
    E03: 'Context evidence',
    E04: 'Embodied evidence',
  },
  remixConstants: [
    'Criteria transparency: learning objective and assessment criteria are open before work begins.',
    'Source/AI transparency: permitted and used sources and AI tools are disclosed.',
    'Own contribution: the verifiable personal contribution is secured with suitable evidence.',
  ],
  remixDimensions: {
    Z: {
      title: 'WHY? Purpose',
      moves: {
        'Z 01': {
          name: 'Explore',
          description: 'Explore new material, activate prior knowledge and form first own approaches.',
        },
        'Z 02': {
          name: 'Practise & consolidate',
          description: 'Consolidate what has been understood – with productive effort instead of shortcuts.',
        },
        'Z 03': {
          name: 'Apply & deepen',
          description: 'Use knowledge independently in more complex, meaningful contexts.',
        },
        'Z 04': {
          name: 'Demonstrate',
          description: 'Show what learners can do – as a performance assessment with criteria disclosed in advance.',
        },
      },
    },
    D: {
      title: 'WHAT? Thinking skill',
      moves: {
        'D 01': {
          name: 'Judge & take a position',
          description: 'Choose criteria, weigh up, examine counter-arguments and reach a reasoned judgement.',
        },
        'D 02': {
          name: 'Shape the process',
          description: 'Plan, revise, record and justify interim decisions.',
        },
        'D 03': {
          name: 'Transfer & connect',
          description: 'Transfer to new, unfamiliar situations and think in multiple steps.',
        },
        'D 04': {
          name: 'Explain & guide',
          description: 'Present what has been understood in a way suited to the audience and respond to questions.',
        },
      },
    },
    S: {
      title: 'HOW? Setting',
      moves: {
        'S 01': {
          name: 'Supervised & supported',
          description: 'The core of the work is produced in person; permitted aids are clearly defined.',
        },
        'S 02': {
          name: 'Cooperative with individual accountability',
          description: 'First alone, then in exchange – every individual contribution remains traceable.',
        },
        'S 03': {
          name: 'Context- & place-bound',
          description: 'Own measurement data, local references around the school or real interview partners.',
        },
        'S 04': {
          name: 'Staggered over time',
          description: 'Several phases with different rules on aids instead of one big final submission.',
        },
      },
    },
    K: {
      title: 'WITH WHAT? Role of AI (setting)',
      moves: {
        'K 01': {
          name: 'Without AI – deliberately limited',
          description: 'A deliberate limit to build competence; the reason is made transparent.',
        },
        'K 02': {
          name: 'AI as tutor',
          description: 'Hints, explanations and feedback in clearly named phases with guard rails.',
        },
        'K 03': {
          name: 'AI as sparring partner',
          description: 'Counter-positions, changes of perspective and touchstones for the learner’s own thinking.',
        },
        'K 04': {
          name: 'AI as object of study',
          description: 'The AI product itself is examined, compared and critically classified on subject grounds.',
        },
      },
    },
    E: {
      title: 'HOW TO PROVE? Evidence of own contribution',
      moves: {
        'E 01': {
          name: 'Real-time evidence',
          description: 'The performance is produced in the moment (e.g. colloquium, debate, presentation) and stands up to questions.',
        },
        'E 02': {
          name: 'Process evidence',
          description: 'Interim results, draft versions and reasoned revision decisions.',
        },
        'E 03': {
          name: 'Context evidence',
          description: 'Own surveys, local references or teaching materials that language models do not know in advance.',
        },
        'E 04': {
          name: 'Embodied evidence',
          description: 'The performance is bound directly to the person, their own voice, hands-on experimenting or a built artefact.',
        },
      },
    },
  },
  sliderDimensions: {
    0: {
      title: 'Time structure',
      leftPole: 'Fixed working times',
      rightPole: 'Flexible time windows and milestones',
    },
    1: {
      title: 'Work environment',
      leftPole: 'Classroom',
      rightPole: 'Hybrid work environments',
    },
    2: {
      title: 'Tools',
      leftPole: 'No or limited tools',
      rightPole: 'Extended digital tools incl. AI',
    },
    3: {
      title: 'Product formats',
      leftPole: 'Standardised text products',
      rightPole: 'Multimodal outcomes',
    },
    4: {
      title: 'Way of working',
      leftPole: 'Individual work',
      rightPole: 'Collaborative teams, agile methods',
    },
    5: {
      title: 'Supervision and control',
      leftPole: 'Close teacher control',
      rightPole: 'Self-organisation with check-ins',
    },
    6: {
      title: 'Structuring',
      leftPole: 'Given task structure',
      rightPole: 'Learners as co-designers',
    },
    7: {
      title: 'Methods',
      leftPole: 'Analogue working methods',
      rightPole: 'Digital and hybrid methods',
    },
    8: {
      title: 'Learning paths',
      leftPole: 'Uniform tasks for all',
      rightPole: 'Differentiated choice paths with feedback loops',
    },
    9: {
      title: 'Feedback systems',
      leftPole: 'Teacher-centred feedback',
      rightPole: 'Peer review, self- and teacher feedback',
    },
  },
  agileMethods: {
    kan: {
      label: 'Kanban board',
      description:
        'Break tasks down into small work packages and steer them visibly on a board (to do – in progress – done); the board can form part of the process documentation.',
    },
    scr: {
      label: 'EduScrum',
      description:
        'Teams work in short stages (sprints) with clear roles towards interim results, gather review and peer feedback and plan the next step.',
    },
    dt: {
      label: 'Design thinking',
      description:
        'Understand, observe, define the problem, develop ideas, build a prototype and test it – the iterative path to a solution flows into the assessment.',
    },
  },
  legalCategoryDescriptions: {
    dp: 'Documented in writing or through practical subject work and presented orally – fulfils the standard formula for alternative performance assessments.',
    hm: 'Performance assessment with expressly permitted aids (internet research / AI tools) – directly permitted at Hauptschule/Realschule/ObS; at grammar schools, IGS and KGS, additionally combine it with an oral presentation or subject discussion for a replacement.',
    sc: 'Written performance assessment in an evolved task culture – by agreement of the subject conference, usually directly usable as a written exam.',
    mu: 'Focus on oral / dialogic performance – to replace written exams, document preparation, a position paper or the reflection in writing.',
    pr: 'Focus on practical subject performance – document the working process (minutes, photos, sketches) and explain it orally when replacing a written exam.',
  },
  pdcaSteps: [
    {
      phase: 'Plan',
      text: 'Clarify objectives in the subject conference, choose a pilot grade or class and agree on shared criteria from the assessment toolkit.',
    },
    {
      phase: 'Do',
      text: 'Trial the format on a manageable scale; inform learners and parents/guardians early about the process, permitted aids and criteria.',
    },
    {
      phase: 'Check',
      text: "Evaluate together: where was the learners' own contribution clearly visible, where was the effort too high? Include the learners' feedback.",
    },
    {
      phase: 'Act',
      text: "Sharpen the task and rubric, anchor them in the school's own work plan and gradually extend them to further grades.",
    },
  ],
  glossary: {
    echtzeit: {
      term: 'Real-time evidence (E 01)',
      aliases: ['Real-time evidence', 'Real-time evidence (E 01)', 'real-time evidence'],
      definition:
        'The performance is produced live in class or stands up to spontaneous follow-up questions – for example in a short subject discussion, a debate or a moderation.',
    },
    prozessev: {
      term: 'Process evidence (E 02)',
      aliases: ['Process evidence', 'Process evidence (E 02)', 'process evidence'],
      definition:
        "The own contribution shows in the documented working path: sketches, draft states, version histories and reasoned revisions all count.",
    },
    kontextev: {
      term: 'Context evidence (E 03)',
      aliases: ['Context evidence', 'Context evidence (E 03)', 'context evidence'],
      definition:
        'The task relies on material that no language model knows in advance: own measurements, local explorations around the school or concrete teaching materials.',
    },
    verkev: {
      term: 'Embodied evidence (E 04)',
      aliases: ['Embodied evidence', 'Embodied evidence (E 04)', 'embodied evidence'],
      definition:
        'The performance is bound directly to the person – to their own voice (podcast, audio drama), their hands-on experimenting or a built artefact.',
    },
    produktev: {
      term: 'Product evidence (E 00)',
      aliases: ['Product evidence', 'Product evidence (E 00)', 'product evidence'],
      definition:
        "Only the submitted final result is assessed. As soon as AI tools are available, a final product produced unaccompanied at home hardly proves the learners' own contribution any more.",
    },
    eigen: {
      term: 'Learner’s own contribution',
      aliases: ["Learner's own contribution", 'Learner’s own contribution', 'own contribution'],
      definition:
        'What learners themselves have thought, checked, decided and designed – in contrast to unreflectingly adopted tool outputs.',
    },
    setzung: {
      term: 'AI setting (WITH WHAT?)',
      aliases: ['AI setting', 'setting'],
      definition:
        'Your binding, reasoned declaration before work begins of which role AI plays in this task – from "Without AI" (K 01) to "AI as object of study" (K 04).',
    },
    kopplung: {
      term: 'Coupling check',
      aliases: ['Coupling check', 'coupling check'],
      definition:
        'Guiding rule of the task remix 5×4: the more openly AI may be used, the stronger the evidence form (real-time, process, context, embodiment) must make the own contribution visible.',
    },
    kern: {
      term: 'Core performance',
      aliases: ['Core performance', 'core performance'],
      definition:
        'Phrased in one sentence: which subject-specific thinking or action performance should learners deliver themselves, and which no tool may take off their hands?',
    },
    stress: {
      term: 'Stress test',
      aliases: ['Stress test', 'stress test'],
      definition:
        'You enter a planned task into a language model as a trial. If it solves the task at a good level without the teaching context, the task needs a rebuild.',
    },
    konst: {
      term: 'Constants (remix 5×4)',
      aliases: ['Constants', 'remix constants'],
      definition:
        'Three principles that hold for every modern assessment task: criteria transparency in advance, source/AI transparency in the process and a secured own contribution.',
    },
    ziel: {
      term: 'Criteria transparency',
      aliases: ['Criteria transparency', 'objective transparency'],
      definition:
        'Learners know the learning objective and the assessment criteria before the working phase begins.',
    },
    rueck: {
      term: 'Source/AI transparency',
      aliases: ['Source/AI transparency', 'source transparency', 'AI transparency'],
      definition:
        'The task discloses which sources and AI tools are permitted; the aids used are made visible during the process.',
    },
    tutor: {
      term: 'AI as tutor (K 02)',
      aliases: ['AI as tutor', 'tutor'],
      definition:
        'AI explains terms, asks follow-up questions or gives criteria-based feedback on an own draft, but it does not write the final product.',
    },
    sparring: {
      term: 'AI as sparring partner (K 03)',
      aliases: ['AI as sparring partner', 'sparring partner'],
      definition:
        'AI provides counter-arguments, alternative perspectives or role dialogues against which learners sharpen their own argumentation.',
    },
    gegenstand: {
      term: 'AI as object of study (K 04)',
      aliases: ['AI as object of study', 'object of study'],
      definition:
        'An AI-generated text, code or image draft is examined on subject grounds, compared with reliable sources and corrected.',
    },
    remix: {
      term: 'Task remix 5×4',
      aliases: ['Task remix 5×4', 'task remix', 'Remix 5×4'],
      definition:
        "Planning model by Hauke Pölert (CC BY-SA 4.0, building on Manuel Flick's 3×3 model) that couples the didactic core (WHY, WHAT, HOW) with the AI setting (WITH WHAT) and evidence (HOW TO PROVE).",
    },
    '4k': {
      term: '4K / future skills',
      aliases: ['Future skills', '4K', 'future skills'],
      definition:
        'Communication, collaboration, creativity and critical thinking as cross-curricular key competences of modern learning and assessment formats.',
    },
    kc: {
      term: 'Core curriculum (KC)',
      aliases: ['Core curriculum', 'core curriculum', 'core curricula', 'KC'],
      definition:
        'The binding curriculum of a subject with process-related and content-related competences. In Lower Saxony: the core curriculum on cuvo.nibis.de; other federal states use their own curricula.',
    },
    wpk: {
      term: 'WPK',
      aliases: ['WPK'],
      definition:
        'School abbreviation for the courses in which the decree allows a replacement of the written assessment only to a limited extent – for example with one or two hours of teaching per week. The abbreviation comes from the school’s decree texts.',
    },
    afb: {
      term: 'Levels of demand (I–III)',
      aliases: ['Levels of demand', 'level of demand', 'AFB'],
      definition:
        'Three cognitive levels of demand: I reproduction, II reorganisation and transfer to known material, III reflection, problem solving and independent judgement.',
    },
    prodd: {
      term: 'Product dimension',
      aliases: ['Product dimension', 'product dimension'],
      definition:
        'The media-based or action-related basic form of the performance assessment: text, photo, audio, video, project or presentation/performance.',
    },
    auspr: {
      term: 'Configuration',
      aliases: ['Configuration', 'configuration'],
      definition:
        'The concrete organisational design of a format – for example grouping, time window, permitted aids, degree of self-organisation and feedback routes.',
    },
    schieb: {
      term: 'Slider model',
      aliases: ['Slider model', 'slider model', 'slider dimensions'],
      definition:
        'Ten planning dimensions (Haake & Hegermann 2025, after Krommer) with which you set how tightly guided or how open and multimodal an assessment task is designed.',
    },
    bbk: {
      term: 'Assessment toolkit',
      aliases: ['Assessment toolkit', 'assessment toolkit'],
      definition:
        'Modular criteria system (compatible with the feedback form generator): general, product level, subject level, language use, presentation/performance, reflection, process documentation and peer feedback.',
    },
    prozdok: {
      term: 'Process documentation',
      aliases: ['Process documentation', 'process documentation'],
      definition:
        'Accompanying evidence of the working path: planning notes, source selection, interim versions, revisions and, where applicable, the AI prompts used.',
    },
    peer: {
      term: 'Peer feedback',
      aliases: ['Peer feedback', 'peer feedback', 'peer review', 'peer comments'],
      definition:
        'Criteria-based feedback among fellow learners during a revision phase.',
    },
    kolloq: {
      term: 'Colloquium / subject discussion',
      aliases: ['Colloquium', 'subject discussion'],
      definition:
        'A short structured assessment conversation (e.g. 5–10 minutes) in which learners explain the decisions behind their product and answer transfer questions (E 01 real-time evidence).',
    },
    sprechp: {
      term: 'Oral communication exam',
      aliases: ['Oral communication exam', 'speaking exam', 'oral exam'],
      definition:
        'A mandatory oral communication exam (in modern foreign languages, and from 01.08.2027 also in German at Hauptschule/Realschule/ObS) that replaces a written performance assessment.',
    },
    fk: {
      term: 'Subject conference',
      aliases: ['Subject conference', 'subject conference'],
      definition:
        'The conference of the teachers of one subject; it decides on the use and the assessment of alternative performance assessments within the school conference. In Lower Saxony: § 34/35 NSchG.',
    },
    erlass: {
      term: 'Framework decree',
      aliases: ['Framework decree', 'framework decree', 'RdErl.'],
      definition:
        'A decree of the Lower Saxony Ministry of Education on the work in the respective school type – regulating, among other things, the number and replaceability of written assessments.',
    },
    mk: {
      term: 'Media education framework',
      aliases: ['Media education framework', 'media literacy'],
      definition:
        'The Lower Saxony media competence framework with six areas (including searching & processing, communicating & cooperating, producing & presenting, analysing & reflecting, problem solving & acting).',
    },
  },
};
