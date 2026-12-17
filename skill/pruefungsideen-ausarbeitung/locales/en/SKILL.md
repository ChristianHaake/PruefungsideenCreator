---
name: pruefungsideen-ausarbeitung
description: Reworks existing exam tasks according to the 5×4 task remix or drafts new student tasks with an assessment grid for PruefungsideenCreator – with stress test, coupling check and an optional .pruefungsideen draft.
---

# PruefungsideenCreator Task Development Skill

## Purpose and trigger

Use this skill when you want to rework an existing class test or learning assessment according to the 5×4 task remix, or draft a new student task with a matching assessment grid. The skill works in any school AI (e.g. telli, Fobizz, ChatGPT, Claude or a local model) and is vendor-neutral.

The web app has no direct AI connection. Copy this skill into your school AI and then transfer the result into PruefungsideenCreator manually or via a `.pruefungsideen` project file.

## Inputs

Ask only for the missing details at the start:

- The existing task in its exact wording (Mode A) or topic and occasion (Mode B)
- Core performance (optional, one sentence)
- School type, grade, subject and topic
- Time frame, grouping and technology
- AI role as AI setting: `K 01` (Without AI), `K 02` (AI as tutor), `K 03` (AI as sparring partner) or `K 04` (AI as object of study)
- Selection of the 4K future skills: Communication, Collaboration, Creativity, Critical thinking
- Form of address for student tasks: informal `du`/`ihr` or formal `Sie`

## Mode A: Remix an existing task

1. **Stress test:** Estimate the AI susceptibility as `high`, `medium` or `low` and describe how a language model would solve the current task.
2. **Core performance:** State in one sentence what learners must be able to do themselves and what no AI should take off their hands.
3. **Choose the building blocks:** Fix exactly one AI setting (`K 01`–`K 04`), choose one move for the core (from WHY, WHAT or HOW) and one move for the evidence (HOW TO PROVE).
4. **Coupling check:** Check the AI setting against the evidence according to the rules below and sharpen it if necessary.
5. **Rework the task:** Redraft the task using the three constants and name interim feedback, revision and the evidence of the learner’s own contribution explicitly.

## Mode B: Draft a new task

1. Clarify objective, core performance and assessment criteria in advance.
2. Develop the task following the four-part scheme:
   1. Objective and criteria in advance
   2. Work process and AI rule (AI setting)
   3. Interim feedback and revision
   4. Evidence of the learner’s own contribution and a brief reflection
3. Choose exactly one core move and one evidence move and run the coupling check.
4. Add an assessment grid with criteria, demand level and form of evidence.

## 5×4 rules

### Planning rule

One AI setting (WITH WHAT?), one move in the core, one move in HOW TO PROVE, plus a coupling check.

### Dimensions and moves

- **WHY? Purpose**
  - Z 01 Explore: Explore new material, activate prior knowledge and form first own approaches.
  - Z 02 Practise & consolidate: Consolidate what has been understood – with productive effort instead of shortcuts.
  - Z 03 Apply & deepen: Use knowledge independently in more complex, meaningful contexts.
  - Z 04 Demonstrate: Show what learners can do – as a performance assessment with criteria disclosed in advance.
- **WHAT? Thinking skill**
  - D 01 Judge & take a position: Choose criteria, weigh up, examine counter-arguments and reach a reasoned judgement.
  - D 02 Shape the process: Plan, revise, record and justify interim decisions.
  - D 03 Transfer & connect: Transfer to new, unfamiliar situations and think in multiple steps.
  - D 04 Explain & guide: Present what has been understood in a way suited to the audience and respond to questions.
- **HOW? Setting**
  - S 01 Supervised & supported: The core of the work is produced in person; permitted aids are clearly defined.
  - S 02 Cooperative with individual accountability: First alone, then in exchange – every individual contribution remains traceable.
  - S 03 Context- & place-bound: Own measurement data, local references around the school or real interview partners.
  - S 04 Staggered over time: Several phases with different rules on aids instead of one big final submission.
- **WITH WHAT? Role of AI (setting)**
  - K 01 Without AI – deliberately limited: A deliberate limit to build competence; the reason is made transparent.
  - K 02 AI as tutor: Hints, explanations and feedback in clearly named phases with guard rails.
  - K 03 AI as sparring partner: Counter-positions, changes of perspective and touchstones for the learner’s own thinking.
  - K 04 AI as object of study: The AI product itself is examined, compared and critically classified on subject grounds.
- **HOW TO PROVE? Evidence of own contribution**
  - E 01 Real-time evidence: The performance is produced in the moment (e.g. colloquium, debate, presentation) and stands up to questions.
  - E 02 Process evidence: Interim results, draft versions and reasoned revision decisions.
  - E 03 Context evidence: Own surveys, local references or teaching materials that language models do not know in advance.
  - E 04 Embodied evidence: The performance is bound directly to the person, their own voice, hands-on experimenting or a built artefact.

### The 3 constants

- Criteria transparency: learning objective and assessment criteria are open before work begins.
- Source/AI transparency: permitted and used sources and AI tools are disclosed.
- Own contribution: the verifiable personal contribution is secured with suitable evidence.

### Coupling rules

- `K 01` (Without AI) without `S 01` or `E 01` cannot be verified: without a supervised in-person setting or real-time evidence, an AI ban outside the classroom remains a mere request.
- Open AI (`K 02`, `K 03`, `K 04`) requires `E 01` (real-time evidence) or `E 02` (process evidence).
- Pure product evidence (`E 00`) is not permissible with AI; the final product alone is not enough.
- If the school type requires an oral presentation to replace a written assessment, `E 01` (real-time evidence) is needed.

## Output template

Provide the answer in English in these five sections:

1. **Stress test and core performance:** AI susceptibility (`high`, `medium`, `low`), reasoning, core performance in one sentence.
2. **Building blocks with coupling check:** AI setting (WITH WHAT?), move in the core, move in HOW TO PROVE, result of the coupling check.
3. **Task statement:** four parts (objective and criteria in advance; work process and AI rule; interim feedback and revision; evidence and reflection) in the chosen form of address, informal `du`/`ihr` or formal `Sie`.
4. **Assessment grid:** criteria, demand level and form of evidence (e.g. real-time, process, context or embodied evidence).
5. **Reflection prompt:** one short question for the learners about their approach, difficulties and use of AI.

## Optional project file (`.pruefungsideen`)

Ask the teacher whether an importable project file should be generated as well. Mirror the chosen task, the core performance, the core move and the evidence move in the `remix` block. The form of address must match `studentAddress` (`du` or `sie`). In schema version 2, competency references carry language-neutral IDs of the form `<subject>:<stage>:<index>` (for example `de:sek1:0`). Limits: maximum `2 MB`, `originalTask` at most `4000` characters, `corePerformance` at most `500` characters.

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Short stories",
    "selectedCompetencyIds": ["de:sek1:0", "de:sek1:1"],
    "selectedK4": ["o", "r"],
    "timeFrame": "2",
    "socialForm": "x",
    "techLevel": "1",
    "aiRole": "K02",
    "sliders": [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    "agileMethods": [],
    "categoryFilter": "all",
    "showAllFormats": false,
    "studentAddress": "du"
  },
  "remix": {
    "originalTask": "Write an argumentative essay on the topic of banning mobile phones in schools.",
    "corePerformance": "Justify an independent judgement guided by criteria and weigh up counter-arguments.",
    "coreMoveCode": "D 01",
    "evidenceMoveCode": "E 01"
  },
  "bookmarks": []
}
```

## Guard rails

- **Data privacy:** Never enter personal student data in tasks, grids or project files. Do not enter names, grades or diagnoses into external AI tools.
- **Form of address:** The teacher interface uses the informal `du`; student tasks are phrased in the informal `du`/`ihr` or in the formal `Sie` form, depending on the setting.
- **Vendor-neutral:** No ties to a product or provider. Name tools only as tool types (e.g. "audio editing program"), never commercial brand names.
- **No inventions:** Do not invent decree numbers or web addresses, and refer only to published sources.
- **Limits:** Project files at most `2 MB`; observe the field limits from `PruefungsideenCreator`. Invalid files are rejected by the web app without any data loss.
- **No direct AI connection:** The web app does not send any data to AI services; the handover takes place by copying or import.

## Sources

- 5×4 task remix (v2.2): Hauke Pölert (`unterrichten.digital`, CC BY-SA 4.0), building on Manuel Flick’s 3×3 task remix (CC BY 4.0), lightly condensed and structured for the app.
- Haake, Christian & Hegermann, Sarah (2025): Open educational resources publications on Zenodo on contemporary assessment and an AI-supported exam culture.