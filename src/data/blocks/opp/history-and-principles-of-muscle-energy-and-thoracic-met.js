// Source: OPP/F26 History and Principles of Muscle Energy and Thoracic MET - EW.pptx — Ethan Worthington, DO (58 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const pirSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-isometric relaxation versus reciprocal inhibition: direction of patient effort">
<style>
.pi-t{fill:var(--ink);font-size:14px;font-weight:700}
.pi-s{fill:var(--muted);font-size:11px}
.pi-b{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<defs><marker id="piA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<g>
<text class="pi-t" x="170" y="26" text-anchor="middle" fill="var(--c1)">POST-ISOMETRIC RELAXATION</text>
<rect x="40" y="60" width="200" height="40" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="240" y="60" width="60" height="40" fill="var(--fill4)" stroke="var(--c5)" stroke-width="2"/>
<text class="pi-s" x="140" y="84" text-anchor="middle">ease ←</text>
<text class="pi-b" x="270" y="84" text-anchor="middle">barrier</text>
<circle cx="236" cy="80" r="10" fill="var(--c1)"/>
<line x1="224" y1="130" x2="150" y2="130" stroke="var(--c1)" stroke-width="3" marker-end="url(#piA)"/>
<text class="pi-s" x="187" y="148" text-anchor="middle">patient pushes AWAY from barrier</text>
<text class="pi-s" x="187" y="162" text-anchor="middle">(contracts the TIGHT agonist)</text>
<line x1="150" y1="184" x2="224" y2="184" stroke="var(--c5)" stroke-width="3" marker-end="url(#piA)"/>
<text class="pi-s" x="187" y="202" text-anchor="middle">physician holds; then takes up slack</text>
<text class="pi-b" x="170" y="236" text-anchor="middle">Effort: moderate (lecture: 10–20 lb)</text>
<text class="pi-s" x="170" y="254" text-anchor="middle">Why: refractory period after contraction</text>
<text class="pi-s" x="170" y="268" text-anchor="middle">(boards: Golgi tendon organ, autogenic inhibition)</text>
</g>
<line x1="340" y1="20" x2="340" y2="285" stroke="var(--line)"/>
<g>
<text class="pi-t" x="510" y="26" text-anchor="middle" fill="var(--c3)">RECIPROCAL INHIBITION</text>
<rect x="380" y="60" width="200" height="40" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="580" y="60" width="60" height="40" fill="var(--fill4)" stroke="var(--c5)" stroke-width="2"/>
<text class="pi-s" x="480" y="84" text-anchor="middle">ease ←</text>
<text class="pi-b" x="610" y="84" text-anchor="middle">barrier</text>
<circle cx="576" cy="80" r="10" fill="var(--c3)"/>
<line x1="500" y1="130" x2="574" y2="130" stroke="var(--c3)" stroke-width="3" marker-end="url(#piA)"/>
<text class="pi-s" x="527" y="148" text-anchor="middle">patient pushes TOWARD/into barrier</text>
<text class="pi-s" x="527" y="162" text-anchor="middle">(contracts the ANTAGONIST)</text>
<line x1="574" y1="184" x2="500" y2="184" stroke="var(--c5)" stroke-width="3" marker-end="url(#piA)"/>
<text class="pi-s" x="527" y="202" text-anchor="middle">physician holds; then takes up slack</text>
<text class="pi-b" x="510" y="236" text-anchor="middle">Effort: "ounces, not pounds"</text>
<text class="pi-s" x="510" y="254" text-anchor="middle">Why: antagonist contraction inhibits the</text>
<text class="pi-s" x="510" y="268" text-anchor="middle">tight muscle (Ia interneuron) → acute, painful cases</text>
</g>
</svg>`

export default {
  summary: [
    '**Muscle energy (ME/MET)** = OMT in which the **patient\'s muscles are actively used on request**, from a **precisely controlled position**, in a **specific direction**, against a **distinctly executed counterforce**. It is **direct** (starts at the **feather edge** of the restrictive barrier, not the maximum) and needs a **cooperative** patient. Not possible in coma, dementia, or with nonverbal or uncooperative patients.',
    'History: **Fred Mitchell Sr., DO** developed it in the **1940s** (first described **1948**, Academy of Applied Osteopathy Yearbook), influenced by **T.J. Ruddy\'s "resistive duction"** (repetitive contractions at about heart rate, ~60/min) and Carl Kettler. First tutorial **1970** (Fort Dodge, Iowa); Fred Mitchell Jr. carried it on. **Restriction of motion** is the main diagnostic criterion for MET.',
    '**Types (with force):** **post-isometric relaxation** (10–20 lb), **reciprocal inhibition** ("ounces, not pounds"), **joint mobilization using muscle force** (30–50 lb), **respiratory assistance**, **oculocephalogyric reflex** (the 5 most common in the USA); also **crossed extensor** (ounces), **isokinetic strengthening** (10–20 lb), **isolytic lengthening** (30–50 lb). **PIR**: patient contracts the **tight muscle away from the barrier**. **RI**: patient contracts the **antagonist toward the barrier**; better for **acute, painful** muscles.',
    '**Steps:** feather edge of the barrier → explain → patient contracts against your **equal, opposite** counterforce → hold **3–5 s** (until felt at the segment) → relax together → **pause 1–3 s** → **take up the slack** to the new barrier → repeat **3–5 times** → **retest**. Common errors: wrong diagnosis, poor localization, not monitoring, **too much force**, **too short** a contraction, repositioning before full relaxation, not taking up slack, **forgetting to retest**.',
    '**Thoracic MET** (seated): **T1–4** use the **head and neck** as the lever (chin tucked to lock the upper cervicals); **T5–12** use the **trunk** (arm over the shoulders, axilla on the other shoulder; translation to sidebend). Put the segment at the **apex of the curve**. Engage the barrier in **all three planes** (the **opposite** of the diagnosis); patient "reverses" the planes. **Most common side effect** of any OMT: **soreness/stiffness**, gone in **24–36 h**.',
  ],

  sections: [
    {
      id: 'definition',
      title: 'Definition, history and uses',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Definition',
          text:
            'A form of OMT in which the **patient\'s muscles are actively used on request**, from a **precisely controlled position**, in a **specific direction**, and against a **distinctly executed counterforce**. It can use **inhalation to contract** and **exhalation to relax**, and it can move **one bone of a joint relative to its neighbor**.',
        },
        {
          type: 'list',
          title: 'History',
          items: [
            'Developed by **Fred Mitchell Sr., DO**, in the **1940s**; first described in the **Academy of Applied Osteopathy Yearbook (1948)**, expanded in **1958**.',
            'Influenced by **Carl Kettler** and **T.J. Ruddy, DO** (an otorhinolaryngologist). Ruddy\'s **"resistive duction"**: repetitive stretching after patient resistance, timed with the **heartbeat (~60/min)**, first for the head and neck.',
            'Mitchell\'s method: **isometric resistance, then passive stretch**.',
            'First taught in US COMs around **1970**; first tutorial in **Fort Dodge, Iowa (1970)**. Mitchell Sr. died in **1974**; **Fred Mitchell Jr.** taught it in Kansas City. Now taught at **all COMs**.',
          ],
        },
        {
          type: 'list',
          title: 'Uses',
          items: [
            '**Mobilize restricted joints** (the original goal).',
            '**Lengthen** tight muscles and connective tissue.',
            '**Strengthen** weak, hypotonic muscle.',
            'Improve **respiratory and circulatory** function by relieving passive congestion.',
            'Regain **muscle balance**; decrease pain caused by imbalance.',
          ],
        },
        {
          type: 'table',
          title: 'Diagnostic criteria (TART) as used in MET',
          head: ['Criterion', 'Type', 'Note'],
          rows: [
            ['Tissue texture abnormality', 'Objective', 'Observation and palpation'],
            ['Asymmetry (structural or functional)', 'Objective', 'Observation and palpation'],
            ['**Restriction of motion**', 'Objective', '**Main criterion for MET diagnosis**; regional, segmental or single-joint'],
            ['Tenderness', '"Relatively objective"', 'Elicited by pressure; differs from **pain**, which is subjective and patient-reported'],
          ],
          caption: 'Asymmetric motion can come from too little (restriction) or too much (hypermobility) motion. The free motion names the dysfunction ("thigh internally rotated"); the diagnosis can also be stated as a restriction ("restricted external rotation").',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The feather edge',
          text:
            'Treat in the position where the restriction is found, at the **very beginning of the restriction** (the "**feather edge**"), **not** at maximum range. This avoids triggering **defensive (nocifensive) reflexes**.',
        },
        { type: 'slide', n: 13, caption: 'Feather\'s edge: engage the barrier at its first sign, not its limit.', identify: ['Thin leading edge of the restrictive barrier'] },
      ],
    },

    {
      id: 'contraction',
      title: 'Muscle contraction types',
      nodes: [
        {
          type: 'table',
          head: ['Type', 'What happens', 'Use in MET'],
          rows: [
            ['**Isotonic, concentric**', 'Constant force; origin and insertion **approximate** (shortening)', '—'],
            ['**Isotonic, eccentric**', 'Constant force; origin and insertion **separate** (lengthening)', '—'],
            ['**Isometric**', 'Tension changes **without** approximation of origin and insertion; operator and patient forces are **equal**', '**Most common** form in MET (PIR, RI)'],
            ['**Isokinetic**', 'Concentric contraction against resistance where joint angle changes at the **same rate**; counterforce is **less** than the patient\'s', '**Strengthening** weak muscle'],
            ['**Isolytic**', 'Eccentric contraction designed to **break adhesions**; physician\'s force **overcomes** the patient\'s ("the doctor always wins")', '**Lengthening** fibrotic muscle'],
          ],
          caption: 'Vocabulary: **contraction** = shortening and/or tension; **contracted** = sustained hypertonicity; **contracture** = fibrotic change, so the muscle can no longer be passively stretched.',
        },
      ],
    },

    {
      id: 'types',
      title: 'Types of muscle energy',
      nodes: [
        {
          type: 'table',
          head: ['Type', 'Force', 'Mechanism / setup'],
          rows: [
            ['**Post-isometric relaxation** *', '10–20 lb', 'Patient contracts the **tight (agonist)** muscle **away from** the barrier; relaxes; you take up slack'],
            ['**Reciprocal inhibition** *', '**Ounces, not pounds**', 'Patient contracts the **antagonist** **toward** the barrier; inhibits the tight muscle'],
            ['**Joint mobilization using muscle force** *', '30–50 lb', 'Position so contraction of a specific muscle **pulls the bone** into better position (e.g., **biceps femoris/gastrocnemius pull an anterior fibular head posterior**)'],
            ['**Respiratory assistance** *', '—', 'Breathing muscles move the part; e.g., patient **inhales** while you **resist** a rib\'s motion toward end-expiration, then guide it down on exhalation'],
            ['**Oculocephalogyric reflex** *', '—', 'Eye movement reflexly activates/inhibits neck muscles; for **acute or traumatic** neck pain. "Roll the eyes left," then rotate the head right'],
            ['Crossed extensor reflex', 'Ounces', 'Contract the right quadriceps → stretch the left quadriceps'],
            ['Isokinetic strengthening', '10–20 lb sustained', 'Strengthen weak muscles'],
            ['Isolytic lengthening', '30–50 lb', 'Lengthen fibrotic muscle'],
            ['Muscle force moving another region', '10–20 lb sustained', 'Contracting one region moves another bone or region'],
          ],
          caption: '* = most common types used in the USA.',
        },
        { type: 'svg', title: 'PIR vs RI: which way the patient pushes', svg: pirSvg },
        {
          type: 'table',
          title: 'PIR vs RI (lecture table)',
          head: ['', 'Post-isometric relaxation', 'Reciprocal inhibition'],
          rows: [
            ['You move the patient toward', 'The restrictive barrier', 'The restrictive barrier'],
            ['The patient moves', '**Toward ease, away** from the barrier', '**Toward** the barrier'],
            ['You reposition toward', 'The restrictive barrier', 'The restrictive barrier'],
            ['Goal', 'Stretch the tight muscle(s)', 'Stretch the tight muscle(s)'],
            ['How it works (lecture)', 'Contracting the tight muscle creates a **refractory period** when it can\'t fully contract, so it relaxes enough to be stretched', 'Contracting the **antagonist inhibits** the tight muscle so it relaxes enough to be stretched'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Mechanism wording to know for boards',
          text:
            'This lecture explains PIR with a "refractory period." The Physiology of OMT lecture links MET to the muscle spindle. **Board sources attribute PIR to the Golgi tendon organ (Ib → autogenic inhibition)** and **RI to the spindle circuit** (Ia → inhibitory interneuron to the antagonist). On COMLEX, pick **GTO for PIR**.',
        },
        { type: 'slide', n: 23, caption: 'PIR for a hypertonic left SCM (chronic torticollis): patient pushes away from the barrier (away from the table).', identify: ['Head rotated right and extended toward the table', 'Effort lifts away from the table'] },
        { type: 'slide', n: 25, caption: 'RI for a hypertonic left SCM (acute torticollis): patient pushes into the barrier (toward the table).', identify: ['Same starting position', 'Effort toward the table'] },
      ],
    },

    {
      id: 'steps',
      title: 'Steps, errors, indications and contraindications',
      nodes: [
        {
          type: 'list',
          title: 'Steps of muscle energy',
          ordered: true,
          items: [
            'Position the part at the **feather edge** of the restrictive barrier.',
            'Tell the patient the **direction, intensity and duration**.',
            'Direct the patient to **contract** the appropriate muscles.',
            'Patient applies a counterforce **equal and opposite** to yours (**isometric**).',
            'Hold until the contraction is felt at the segment (generally **3–5 seconds**).',
            'Patient relaxes gently while you **match the decrease** in force.',
            'Let the patient **fully relax**; sense the relaxation (**1–3 s** pause).',
            '**Take up the slack** to the new barrier (slow, passive lengthening).',
            'Repeat **3–5 times** or until the best possible motion is obtained.',
            '**Retest.**',
          ],
        },
        {
          type: 'list',
          title: 'Common errors',
          items: [
            'Wrong diagnosis', 'Initial position not localized', 'Not monitoring motion at the involved joint',
            '**Too forceful** a contraction', '**Too short** a contraction',
            'Not letting the patient **totally relax** before repositioning (forcing the new barrier)',
            'Not **taking up the slack** after the last effort', '**Forgetting to retest**',
          ],
        },
        {
          type: 'list',
          title: 'Indications',
          items: [
            'Somatic dysfunction without contraindications.',
            'Muscle relaxation; lengthen a muscle shortened by **cramp or acute spasm**.',
            'Restore joint motion in **articular** dysfunction.',
            'Improve physiology with **respiratory** motion.',
            'Re-establish **muscle tone**.',
          ],
        },
        {
          type: 'table',
          title: 'Contraindications',
          head: ['Category', 'Examples'],
          rows: [
            ['**PIR and joint mobilization** specifically', '**Acutely injured or painful muscles** (use RI instead); **low vitality** patients (post-op, ICU) who could be worsened by exertion. They can still get **respiratory assistance, oculocephalogyric, RI or crossed extensor**'],
            ['**Oculocephalogyric** specifically', '**Recent eye surgery or eye trauma** (a reported anterior chamber hemorrhage after cataract surgery)'],
            ['**Absolute at the site**', '**Infection, hematoma, muscle tear**; **fracture, avulsion, dislocation**; **severe osteoporosis** (reported tendon avulsion and rib fracture); **metastatic disease**; **rheumatologic/inflammatory conditions or congenital spinal anomalies**'],
            ['**Relative at the site**', 'Undiagnosed joint swelling; positioning that compromises vessels; open wounds'],
            ['**General**', '**CNS-mediated** muscle spasm; uncooperative or incapable patient; **increased neurologic symptoms** during treatment'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Most common side effect',
          text: '**Muscle stiffness or soreness**, self-limiting, usually gone in **24–36 hours**. This is the most common sequela of **any** osteopathic manipulation.',
        },
      ],
    },

    {
      id: 'thoracic',
      title: 'Seated thoracic muscle energy',
      nodes: [
        {
          type: 'list',
          title: 'Tips for success',
          items: [
            'Use **translation** when positioning.',
            'Put the dysfunctional segment at the **apex of the curve**: it localizes force to that level, stabilizes the patient and saves the physician effort.',
            'Engage the barrier in **all three planes**; the more planes the patient reverses, the better the outcome.',
            'Treatment position = the **mirror image of the diagnosis** (into the barrier).',
          ],
        },
        {
          type: 'table',
          title: 'Lecture examples (treatment position = opposite of the diagnosis)',
          head: ['Diagnosis', 'Lever', 'Into the barrier', 'Patient\'s effort'],
          rows: [
            ['**T2 FRLSL** (T1–4)', 'Head/neck; chin tucked; finger on T2–T3 interspace', '**Extend** the head/neck until T2 moves; **rotate right**; **sidebend right**', 'Reverse all planes (flex, rotate left, sidebend left) 3–5 s'],
            ['**T4 ERLSL** (T1–4)', 'Head/neck', '**Flex** until T4 moves; **rotate right**; **sidebend right**', 'Reverse all planes'],
            ['**T3 NSRRL** (T1–4, neutral)', 'Head as long lever; flex to T3 (neutral)', '**Rotate right**; **sidebend left**', 'Reverse both planes'],
            ['**T8 ERLSL** (T5–12)', 'Trunk: patient\'s right hand on left shoulder; your arm over it, axilla on the other shoulder', '**Flex** to T8; **rotate right**; **translate right → left** (= sidebend right)', 'Sidebend and rotate left while trying to extend'],
            ['**T8 FRRSR** (T5–12)', 'Trunk', '**Extend** (sit up straight) to T8; **rotate left**; **translate left → right** (= sidebend left)', 'Reverse all planes'],
            ['**T7 NSLRR** (T5–12, neutral)', 'Trunk: loop your arm through the patient\'s', 'Neutral; **rotate left**; **sidebend right**', 'Reverse all planes'],
          ],
          caption: 'For every example: hold 3–5 s → pause 1–2 s → re-engage the new barrier in all planes → repeat 3–5× → take up slack → **retest**.',
        },
        { type: 'slide', n: 40, caption: 'Upper thoracic (T1–4) MET: chin tucked, extending the head/neck to localize to T2.', identify: ['Index finger on the T2–T3 interspace', 'Physician\'s arm and side securing the trunk'] },
        { type: 'slide', n: 42, caption: 'T2 FRLSL: sidebending right to the T2 barrier.', identify: ['Monitoring fingers on the transverse processes'] },
        { type: 'slide', n: 44, caption: 'T4 ERLSL: flexing the neck until motion reaches T4.', identify: ['Flexion localized to T4'] },
        { type: 'slide', n: 46, caption: 'T4 ERLSL: patient reverses all planes against resistance.', identify: ['Isometric contraction in three planes'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why "translate right to left" = sidebend right',
          text:
            'Pushing the trunk **from right to left** at the level of the segment makes the spine **bend toward the right** above it (the right side becomes concave). Translation localizes sidebending to one segment better than tilting the shoulders.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Who developed muscle energy technique?',
      choices: [
        { text: 'A.T. Still', why: 'Founded osteopathy.' },
        { text: 'Fred Mitchell Sr., DO', why: 'Correct.' },
        { text: 'Lawrence Jones, DO', why: 'Counterstrain (beyond lecture).' },
        { text: 'William Sutherland, DO', why: 'Cranial (beyond lecture).' },
        { text: 'T.J. Ruddy, DO', why: 'Resistive duction; an influence.' },
      ],
      answer: 1,
      explanation: '**Fred Mitchell Sr.** (1940s; first described 1948), influenced by Ruddy and Kettler.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'T.J. Ruddy\'s "resistive duction" timed repetitive contractions to approximately:',
      choices: [
        { text: 'The respiratory rate', why: 'No.' },
        { text: 'The heartbeat (~60 per minute)', why: 'Correct.' },
        { text: 'The cranial rhythmic impulse', why: 'No.' },
        { text: 'Once per hour', why: 'No.' },
        { text: 'The patient\'s gait cycle', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ruddy (an ENT DO) used repetitive resisted stretching at about **heart rate (~60/min)**.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which TART criterion is the main one used for muscle energy diagnosis?',
      choices: [
        { text: 'Tenderness', why: '"Relatively objective."' },
        { text: 'Asymmetry', why: 'Supports, not main.' },
        { text: 'Restriction of motion', why: 'Correct.' },
        { text: 'Tissue texture change', why: 'Supports.' },
        { text: 'Pain', why: 'Subjective, not a TART criterion.' },
      ],
      answer: 2,
      explanation: '**Restriction of motion** is the main criterion for MET diagnosis.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'In post-isometric relaxation, in which direction does the patient contract?',
      choices: [
        { text: 'Toward the restrictive barrier', why: 'Reciprocal inhibition.' },
        { text: 'Away from the restrictive barrier (toward ease), contracting the tight muscle', why: 'Correct.' },
        { text: 'No contraction', why: 'MET is active.' },
        { text: 'Rapid oscillation', why: 'No.' },
        { text: 'Physician overpowers the patient', why: 'Isolytic.' },
      ],
      answer: 1,
      explanation: 'PIR: patient contracts the **tight agonist away from the barrier**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Which MET type is preferred for acutely injured, painful muscles?',
      choices: [
        { text: 'Post-isometric relaxation', why: 'Contraindicated in acutely painful muscles.' },
        { text: 'Joint mobilization using muscle force', why: 'Also contraindicated.' },
        { text: 'Reciprocal inhibition', why: 'Correct.' },
        { text: 'Isolytic lengthening', why: 'Forceful.' },
        { text: 'Isokinetic strengthening', why: 'Not for acute pain.' },
      ],
      answer: 2,
      explanation: 'Contracting the **antagonist** spares the painful muscle; use "**ounces, not pounds**."',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'How long is each isometric contraction held in MET?',
      choices: [
        { text: '1 second', why: 'Too short (a listed error).' },
        { text: '3–5 seconds', why: 'Correct.' },
        { text: '20–60 seconds', why: 'MFR/inhibition.' },
        { text: '90 seconds', why: 'Counterstrain.' },
        { text: '5 minutes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hold **3–5 s**, relax, pause 1–3 s, take up slack, repeat 3–5 times.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'In MET, the starting position is:',
      choices: [
        { text: 'The position of ease', why: 'That is indirect.' },
        { text: 'The maximal end of the restricted range', why: 'Triggers nocifensive reflexes.' },
        { text: 'The feather edge of the restrictive barrier', why: 'Correct.' },
        { text: 'Neutral always', why: 'No.' },
        { text: 'Beyond the anatomic barrier', why: 'Never.' },
      ],
      answer: 2,
      explanation: '**Feather edge**: the very beginning of the restriction.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which contraction type uses a physician force that overcomes the patient\'s force to break adhesions?',
      choices: [
        { text: 'Isometric', why: 'Forces are equal.' },
        { text: 'Isokinetic', why: 'Counterforce is less than the patient\'s.' },
        { text: 'Isolytic', why: 'Correct.' },
        { text: 'Concentric', why: 'No.' },
        { text: 'Reciprocal', why: 'Not a contraction type.' },
      ],
      answer: 2,
      explanation: '**Isolytic** = eccentric, physician wins; lengthens fibrotic tissue.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Which is a specific contraindication to the oculocephalogyric reflex technique?',
      choices: [
        { text: 'Acute torticollis', why: 'It is used for acute neck pain.' },
        { text: 'Recent eye surgery or eye trauma', why: 'Correct.' },
        { text: 'Low back pain', why: 'No.' },
        { text: 'Post-op ICU patient', why: 'This technique is still possible for them.' },
        { text: 'Hypertension', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Recent eye surgery or trauma; a case of anterior chamber hemorrhage after cataract surgery was reported.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'What is the most common side effect of osteopathic manipulation, including MET?',
      choices: [
        { text: 'Fracture', why: 'Rare.' },
        { text: 'Self-limited muscle soreness/stiffness resolving in 24–36 hours', why: 'Correct.' },
        { text: 'Stroke', why: 'Rare.' },
        { text: 'Infection', why: 'No.' },
        { text: 'Nerve injury', why: 'Rare.' },
      ],
      answer: 1,
      explanation: 'Soreness/stiffness for **24–36 h** is the most common sequela of any OMT.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'For upper thoracic (T1–4) seated MET, which lever is used?',
      choices: [
        { text: 'The trunk via the shoulders', why: 'T5–12.' },
        { text: 'The head and neck, with the chin tucked', why: 'Correct.' },
        { text: 'The legs', why: 'Lumbar lateral recumbent.' },
        { text: 'The pelvis', why: 'No.' },
        { text: 'The arms overhead', why: 'No.' },
      ],
      answer: 1,
      explanation: 'T1–4: head/neck lever, **chin tucked** to lock the upper cervicals.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Which MET type is listed with a force of 30–50 lb?',
      choices: [
        { text: 'Reciprocal inhibition', why: 'Ounces.' },
        { text: 'Crossed extensor reflex', why: 'Ounces.' },
        { text: 'Joint mobilization using muscle force', why: 'Correct (isolytic lengthening is also 30–50 lb).' },
        { text: 'Post-isometric relaxation', why: '10–20 lb.' },
        { text: 'Oculocephalogyric reflex', why: 'Eye movement only.' },
      ],
      answer: 2,
      explanation: 'Joint mobilization and isolytic: **30–50 lb**; PIR and isokinetic: 10–20 lb; RI and crossed extensor: ounces.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old man has T6 restricted in extension, right rotation and right sidebending; T6 is positioned flexed, rotated left and sidebent left. Vitals are normal. For seated MET, which treatment position is correct?',
      choices: [
        { text: 'Flex, rotate left, sidebend left', why: 'That is the position of ease (indirect).' },
        { text: 'Extend, rotate right, sidebend right', why: 'Correct.' },
        { text: 'Extend, rotate left, sidebend right', why: 'Mixed.' },
        { text: 'Neutral, rotate right, sidebend left', why: 'Neutral mechanics.' },
        { text: 'Flex, rotate right, sidebend right', why: 'Flexion is the ease.' },
      ],
      answer: 1,
      explanation: 'Diagnosis **T6 FRLSL** → MET is **direct**: engage the barrier in all three planes = **extend, rotate right, sidebend right**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 30-year-old woman woke with acute, very painful left SCM spasm (torticollis). BP 124/78 mm Hg. Any effort with the left SCM is excruciating. Which MET approach is most appropriate?',
      choices: [
        { text: 'Post-isometric relaxation with 20 lb of effort', why: 'Acutely painful muscle: avoid PIR.' },
        { text: 'Reciprocal inhibition: gentle effort into the barrier (contracting the antagonists), ounces of force', why: 'Correct.' },
        { text: 'Isolytic lengthening', why: 'Too forceful.' },
        { text: 'Joint mobilization using muscle force', why: 'Contraindicated in acute painful muscle.' },
        { text: 'No OMT possible', why: 'RI or oculocephalogyric are options.' },
      ],
      answer: 1,
      explanation: 'Lecture: acute torticollis → **RI** (effort toward the table, into the barrier). Chronic torticollis → **PIR** (effort away).',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 67-year-old man in the ICU 2 days after an MI has upper back somatic dysfunction. He is weak and fatigues easily. BP 108/64 mm Hg, HR 92/min. Which MET options remain appropriate?',
      choices: [
        { text: 'PIR and joint mobilization using muscle force', why: 'Contraindicated with low vitality.' },
        { text: 'Respiratory assistance, oculocephalogyric reflex, reciprocal inhibition or crossed extensor', why: 'Correct.' },
        { text: 'Isolytic lengthening', why: 'Too strenuous.' },
        { text: 'Isokinetic strengthening', why: 'Exertional.' },
        { text: 'MET is never used in hospitalized patients', why: 'Low-effort types are allowed.' },
      ],
      answer: 1,
      explanation: 'Lecture: low-vitality patients (post-op, ICU) should avoid PIR and joint mobilization; **low-effort types** are still possible.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old runner has a fibular head held anterior. The physician positions the knee so that when the patient isometrically flexes against resistance, the biceps femoris pulls the fibular head posteriorly. Which MET type is this?',
      choices: [
        { text: 'Reciprocal inhibition', why: 'No antagonist relaxation goal.' },
        { text: 'Joint mobilization using muscle force', why: 'Correct.' },
        { text: 'Crossed extensor reflex', why: 'Contralateral limb.' },
        { text: 'Respiratory assistance', why: 'No.' },
        { text: 'Isolytic lengthening', why: 'No eccentric overpowering.' },
      ],
      answer: 1,
      explanation: 'Lecture example: **biceps femoris/gastrocnemius** pull an **anterior fibular head posterior**: joint mobilization using muscle force.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A student performing MET has the patient push hard for 1 second, then immediately pushes the segment further. The patient tenses and motion doesn\'t improve. Which errors are present?',
      choices: [
        { text: 'Too forceful and too short a contraction; not allowing full relaxation before repositioning', why: 'Correct.' },
        { text: 'Starting at the feather edge', why: 'That is correct technique.' },
        { text: 'Retesting', why: 'Correct technique.' },
        { text: 'Monitoring the segment', why: 'Correct technique.' },
        { text: 'None', why: 'Several errors.' },
      ],
      answer: 0,
      explanation: 'Listed errors: **too forceful**, **too short**, **not letting the patient totally relax** before taking up slack.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old woman has T3 N SR RL (neutral, sidebent right, rotated left) in the upper thoracics. For seated MET using the head as a lever, how is the barrier engaged?',
      choices: [
        { text: 'Flex to T3; rotate right; sidebend left', why: 'Correct.' },
        { text: 'Extend; rotate left; sidebend right', why: 'That is the ease, with extension.' },
        { text: 'Neutral; rotate left; sidebend left', why: 'Same-side coupling.' },
        { text: 'Flex; rotate right; sidebend right', why: 'Same-side coupling.' },
        { text: 'No positioning needed for neutral dysfunctions', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture example T3 NSRRL: head as long lever, flex to T3 (neutral); **rotate right, sidebend left**; patient reverses both.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'An 88-year-old woman with severe osteoporosis and a prior vertebral compression fracture has thoracic somatic dysfunction. Which statement is most accurate regarding vigorous MET (sustained, resisted contractions)?',
      choices: [
        { text: 'Safe; MET is always gentle', why: 'The lecture reports avulsion and rib fracture in osteoporotic patients.' },
        { text: 'Absolutely contraindicated at that site if she can\'t tolerate sustained resisted contraction; choose gentler methods', why: 'Correct.' },
        { text: 'Use isolytic lengthening', why: 'Even more force.' },
        { text: 'Use 30–50 lb joint mobilization', why: 'No.' },
        { text: 'Only HVLA is safe', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **severe osteoporosis unable to tolerate sustained or resisted contraction** is an **absolute** contraindication at the site.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A physician treating a patient\'s acute neck spasm asks him to roll his eyes to the left, then gently rotates his head to the right. Which MET type is used, and who should not receive it?',
      choices: [
        { text: 'Crossed extensor; patients with knee pain', why: 'No.' },
        { text: 'Oculocephalogyric reflex; patients with recent eye surgery or trauma', why: 'Correct.' },
        { text: 'PIR; post-op patients', why: 'Not PIR.' },
        { text: 'Respiratory assistance; COPD', why: 'No.' },
        { text: 'Isokinetic; elderly', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: oculocephalogyric reflex for acute/traumatic neck pain; contraindicated after **recent eye surgery/trauma**.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A COMLEX question describes post-isometric relaxation MET for a hypertonic hamstring and asks which receptor explains the relaxation after the patient\'s contraction. What is the best answer?',
      choices: [
        { text: 'Golgi tendon organ (autogenic inhibition)', why: 'Correct.' },
        { text: 'Pacinian corpuscle', why: 'Vibration.' },
        { text: 'Muscle spindle Ia monosynaptic reflex', why: 'Causes contraction.' },
        { text: 'Ruffini ending', why: 'Sympathetic inhibition.' },
        { text: 'C-fiber nociceptor', why: 'Pain.' },
      ],
      answer: 0,
      explanation: 'The lecture calls it a "refractory period"; boards attribute PIR to the **GTO (Ib) → autogenic inhibition**.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
