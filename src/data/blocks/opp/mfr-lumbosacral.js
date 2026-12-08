// Source: OPP/F26 MFR- Lumbosacral .pptx — Eng Huu, DO (15 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const breathSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sacral and L5 motion with inhalation and exhalation, lateral view">
<style>
.br-t{fill:var(--ink);font-size:14px;font-weight:700}
.br-s{fill:var(--muted);font-size:11px}
.br-v{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<defs><marker id="brA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<text class="br-t" x="170" y="26" text-anchor="middle" fill="var(--c3)">INHALATION</text>
<text class="br-s" x="170" y="42" text-anchor="middle">curves DECREASE (lordosis flattens)</text>
<rect x="132" y="62" width="64" height="30" rx="6" fill="var(--fill2)" stroke="var(--line)" transform="rotate(10 164 77)"/>
<text class="br-v" x="164" y="82" text-anchor="middle">L5</text>
<path d="M136 106 L 204 112 L 178 230 Z" fill="var(--fill4)" stroke="var(--c3)" stroke-width="2"/>
<text class="br-v" x="174" y="150" text-anchor="middle">sacrum</text>
<line x1="210" y1="110" x2="250" y2="110" stroke="var(--c3)" stroke-width="3" marker-end="url(#brA)"/>
<text class="br-s" x="256" y="106">base</text>
<text class="br-s" x="256" y="120">POSTERIOR</text>
<line x1="170" y1="230" x2="120" y2="230" stroke="var(--c3)" stroke-width="3" marker-end="url(#brA)"/>
<text class="br-s" x="40" y="226">apex/ILAs</text>
<text class="br-s" x="40" y="240">ANTERIOR</text>
<line x1="196" y1="70" x2="226" y2="56" stroke="var(--c3)" stroke-width="2" marker-end="url(#brA)"/>
<text class="br-s" x="230" y="56">L5 flexes</text>
<text class="br-v" x="170" y="270" text-anchor="middle">Sacral EXTENSION = counternutation</text>
<text class="br-s" x="170" y="288" text-anchor="middle">L5 flexes (bends forward)</text>
<line x1="340" y1="20" x2="340" y2="300" stroke="var(--line)"/>
<text class="br-t" x="510" y="26" text-anchor="middle" fill="var(--c6)">EXHALATION</text>
<text class="br-s" x="510" y="42" text-anchor="middle">curves INCREASE (lordosis deepens)</text>
<rect x="472" y="62" width="64" height="30" rx="6" fill="var(--fill2)" stroke="var(--line)" transform="rotate(-10 504 77)"/>
<text class="br-v" x="504" y="82" text-anchor="middle">L5</text>
<path d="M476 106 L 544 112 L 518 230 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="br-v" x="514" y="150" text-anchor="middle">sacrum</text>
<line x1="472" y1="108" x2="432" y2="108" stroke="var(--c6)" stroke-width="3" marker-end="url(#brA)"/>
<text class="br-s" x="362" y="104">base</text>
<text class="br-s" x="362" y="118">ANTERIOR</text>
<line x1="522" y1="230" x2="572" y2="230" stroke="var(--c6)" stroke-width="3" marker-end="url(#brA)"/>
<text class="br-s" x="578" y="226">apex/ILAs</text>
<text class="br-s" x="578" y="240">POSTERIOR</text>
<line x1="538" y1="66" x2="568" y2="80" stroke="var(--c6)" stroke-width="2" marker-end="url(#brA)"/>
<text class="br-s" x="572" y="88">L5 extends</text>
<text class="br-v" x="510" y="270" text-anchor="middle">Sacral FLEXION = nutation</text>
<text class="br-s" x="510" y="288" text-anchor="middle">L5 extends (bends backward)</text>
<text class="br-s" x="340" y="314" text-anchor="middle">Lateral view, patient facing LEFT (anterior = left). L5/S1 acts as a universal joint: L5 moves opposite the sacrum.</text>
</svg>`

export default {
  summary: [
    '**Breathing changes the spinal curves.** **Inhalation decreases** them (lumbar lordosis and thoracic kyphosis flatten); **exhalation increases** them.',
    '**Sacrum with breathing:** **inhalation → sacral base moves POSTERIOR = extension (counternutation)**, ILAs and apex move anterior. **Exhalation → base moves ANTERIOR = flexion (nutation, Latin "nodding")**, ILAs and apex posterior. **L5 moves opposite the sacrum** (L5/S1 = "universal joint"): inhalation → L5 flexes; exhalation → L5 extends.',
    '**Prone lumbosacral MFR:** stand at the side **facing the feet**. **Caudad hand on the sacrum** (heel on the **base**, fingers on the **apex**) as the **anchor**; other palm on the **thoracolumbar junction**, fingers over the lumbar region. Palpate down to the **deep fascia** (preferred here), then back off slightly. Test **head/sacrum, right/left, clockwise/counterclockwise**; stack; add respiration.',
    '**Respiratory cooperation:** **inhalation usually tightens** tissues and **exhalation usually relaxes** them, but not always, so test both. Indirect → hold at the end of the phase that **relaxes**; direct → the phase that **tightens**. Don\'t have patients with current **breathing problems** hold their breath.',
    '**SI joint decompression** (supine; you sit at the side being treated): one hand cups the **sacrum** (fingers under the **base**, ILAs in the palm), the other reaches under the hip and hooks the **PSIS** with the DIP joints. Apply **caudad traction on the sacrum** + **lateral traction on the PSIS**; hold until release or **2–3 minutes by the clock**; **treat both sides**.',
  ],

  sections: [
    {
      id: 'respiration',
      title: 'Respiration and lumbosacral biomechanics',
      nodes: [
        { type: 'svg', title: 'What breathing does to the sacrum and L5', svg: breathSvg },
        {
          type: 'table',
          head: ['', '**Inhalation**', '**Exhalation**'],
          rows: [
            ['Spinal curves', '**Decrease**: lumbar lordosis and thoracic kyphosis flatten', '**Increase**: lumbar lordosis and thoracic kyphosis deepen'],
            ['Sacral base', '**Posterior** = **extension** (counternutation)', '**Anterior** = **flexion** (nutation)'],
            ['Sacral ILAs and apex', '**Anterior**', '**Posterior**'],
            ['L5', '**Flexes** (bends forward)', '**Extends** (bends backward)'],
          ],
          caption: '**Nutation** (Latin "nodding forward") = sacral **flexion**; **counternutation** = sacral **extension**. L5/S1 acts as a **universal joint**, so L5 moves opposite the sacrum.',
        },
        { type: 'slide', n: 4, caption: 'Respiration and biomechanics (lecture summary).', identify: ['Inhalation: sacral base posterior', 'Exhalation: sacral base anterior'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why inhalation straightens the spine',
          beyondLecture: true,
          text:
            'Inhalation lifts the ribs and lengthens the trunk: the **thoracic kyphosis straightens**, and the erector spinae and diaphragm crura pull the lumbar segments toward neutral. That **flattens the lordosis**, so L5 flexes. With L5 flexing on top of it, the **sacral base is pushed back (counternutation)**. Exhalation reverses everything. This is the respiratory motion that sacral diagnosis and treatment use later (respiratory axis, sacral rocking).',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two different "sacral flexions"',
          beyondLecture: true,
          text:
            'In **cranial (craniosacral) terminology**, inhalation produces sacral "**flexion**" (counternutation: base moves **posterior**). The lecture uses **postural/biomechanical terms**: inhalation = sacral **extension**. Both describe the **same movement of the base posteriorly**. Read which system a question uses.',
        },
      ],
    },

    {
      id: 'prone',
      title: 'Prone lumbosacral MFR',
      nodes: [
        {
          type: 'list',
          title: 'Indications',
          items: [
            'Low back pain, stiffness, difficulty bending and turning.',
            '**Anecdotal** reports: menstrual cramps, prostatitis, UTIs, irritable bowel syndrome, possibly through effects on the **sympathetic and parasympathetic** nervous systems.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Lumbosacral spine and its nerves.', identify: ['Lumbar vertebrae and sacrum', 'Nerve roots leaving the lumbar and sacral foramina'] },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why pelvic complaints might respond: the **lower lumbar/sacral region** overlies the **T10–L2 sympathetic** outflow to the pelvic organs (uterus, prostate, bladder, colon), and the sacrum sits behind the **S2–S4 parasympathetic** (pelvic splanchnic) outflow. Relaxing the overlying fascia may reduce somatovisceral reflex input. The lecture labels the evidence **anecdotal**.',
        },
        {
          type: 'list',
          title: 'Diagnosis: TART screening',
          items: [
            'Palpate the **lumbar paravertebral musculature on both sides** for **tissue texture abnormalities, asymmetry and tenderness**.',
            'Motion testing these regions comes later in the course.',
          ],
        },
        {
          type: 'list',
          title: 'Technique',
          ordered: true,
          items: [
            'Patient **prone**, arms off the sides or beside the body.',
            'Stand on one side, feet shoulder-width apart, one foot forward, **facing the feet**.',
            '**Caudad hand on the sacrum**: **heel over the sacral base**, **fingers on the apex**.',
            'Other palm over the **thoracolumbar junction**, fingers over the **lumbar** region.',
            '**Haptic perception:** with the lumbar hand, add pressure to feel **skin → superficial fascia → muscle → deep fascia (preferred here) → bone**, then **decrease pressure slightly** to sense at the depth of the **deep muscles and deep fascia**.',
            'Use the **sacral hand as an anchor**; test the lumbar region **toward the head / toward the sacrum**, **right / left**, **clockwise / counterclockwise**.',
            '**Stack** by testing and holding each sequentially in the position of **ease (indirect)** or **bind (direct)**.',
            'In the stacked position, **test with respiration** and hold the appropriate phase.',
            'Feel and **follow the progressive tissue relaxation**; after breathing resumes, **retest**.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Prone lumbosacral MFR hand placement.', identify: ['Heel of caudad hand on the sacral base, fingers on the apex', 'Other palm at the thoracolumbar junction'] },
        { type: 'slide', n: 10, caption: 'Sacral hand as an anchor while testing the lumbar region.', identify: ['Toward head / toward sacrum', 'Right / left', 'Clockwise / counterclockwise'] },
        {
          type: 'table',
          title: 'Respiratory cooperation in MFR',
          head: ['', 'Rule'],
          rows: [
            ['Typical effect', '**Inhalation tightens** tissues more often; **exhalation relaxes** them, but **not always**, so test'],
            ['Test', 'Patient inhales, then exhales; note which relaxes and which tightens'],
            ['**Indirect MFR**', 'Hold at the end of the phase that **relaxes** the tissue'],
            ['**Direct MFR**', 'Hold at the end of the phase that **tightens** the tissue'],
            ['How long', '**As long as they can without passing out**'],
            ['Caution', 'Use clinical judgment. **Don\'t** have the patient hold the breath with a **current breathing problem**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: 'Lecture: if you can\'t yet feel the dynamic release, your sensation will improve with practice. This is a different kind of learning from anything most students have done before; be patient with yourself.',
        },
      ],
    },

    {
      id: 'si',
      title: 'Sacroiliac joint decompression',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Purpose: **loosen the sacroiliac joint**.',
            'Patient **supine**, arms beside the body; you **sit at the side** you will treat.',
            'Ask the patient to **reseat the pelvis** (lift and set the hips back down).',
            'One hand under the **sacrum** so it fits into your palm: the **volar finger pads under the sacral base**, the **ILAs in your palm**.',
            'Other hand reaches under the hip to grasp the **PSIS**, with your **DIP joints cupping the PSIS**.',
            'Apply **gentle caudad traction on the sacrum** and **gentle lateral traction on the PSIS**.',
            'Hold until the joint or surrounding soft tissue relaxes. If you can\'t sense it, hold for **2–3 minutes by the clock**.',
            '**Treat both sides.** Retest the tissues at both SI joints.',
          ],
        },
        { type: 'slide', n: 13, caption: 'SI joint decompression hand placement (shown on a model, prone view).', identify: ['Fingers under the sacral base, ILAs in the palm', 'DIP joints cupping the PSIS'] },
        { type: 'slide', n: 14, caption: 'Caudad traction on the sacrum and lateral traction on the PSIS.', identify: ['Caudad arrow on the sacrum', 'Lateral arrow on the ilium'] },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Pulling the **sacrum caudad** and the **ilium laterally** gaps the SI joint surfaces and puts the posterior SI ligaments on gentle, sustained stretch. This is a **direct, fascial-ligamentous** release that relies on **creep** of the ligaments rather than force.',
        },
      ],
    },

    {
      id: 'tensegrity',
      title: 'Superficial back line and tensegrity',
      nodes: [
        {
          type: 'p',
          text:
            'The lecture closes with Thomas Myers\' **"Anatomy Trains" superficial back line**: a continuous myofascial chain from the **plantar fascia → gastrocnemius/Achilles → hamstrings → sacrotuberous ligament → erector spinae/thoracolumbar fascia → epicranial fascia** to the brow. Tension anywhere along it can be felt in the lumbosacral region (fascial **tensegrity**).',
        },
        { type: 'slide', n: 15, caption: 'Superficial back line (Myers, Anatomy Trains).', identify: ['Continuous line from the plantar fascia to the scalp'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'What happens to the sacral base during inhalation (per the lecture)?',
      choices: [
        { text: 'Moves anterior (flexion)', why: 'That is exhalation.' },
        { text: 'Moves posterior (extension / counternutation)', why: 'Correct.' },
        { text: 'Moves superior only', why: 'No.' },
        { text: 'Doesn\'t move', why: 'It moves with breathing.' },
        { text: 'Rotates on an oblique axis', why: 'Not the respiratory motion described.' },
      ],
      answer: 1,
      explanation: 'Inhalation: **sacral base posterior (extension/counternutation)**, ILAs and apex anterior.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Sacral nutation is equivalent to:',
      choices: [
        { text: 'Sacral flexion: base moves anterior', why: 'Correct.' },
        { text: 'Sacral extension: base moves posterior', why: 'Counternutation.' },
        { text: 'Sacral torsion', why: 'Different motion.' },
        { text: 'Sacral shear', why: 'Different.' },
        { text: 'L5 flexion', why: 'L5 extends when the sacrum nutates.' },
      ],
      answer: 0,
      explanation: '**Nutation** ("nodding") = sacral **flexion**; counternutation = extension.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'During exhalation, what happens to L5 and the lumbar lordosis?',
      choices: [
        { text: 'L5 flexes; lordosis decreases', why: 'Inhalation.' },
        { text: 'L5 extends; lordosis increases', why: 'Correct.' },
        { text: 'L5 rotates; lordosis unchanged', why: 'No.' },
        { text: 'L5 sidebends; lordosis decreases', why: 'No.' },
        { text: 'L5 doesn\'t move', why: 'It moves opposite the sacrum.' },
      ],
      answer: 1,
      explanation: 'Exhalation: curves **increase**, **L5 extends**, sacral base **anterior** (flexion).',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'What effect does inhalation have on the thoracic kyphosis and lumbar lordosis?',
      choices: [
        { text: 'Both increase', why: 'Exhalation.' },
        { text: 'Both decrease', why: 'Correct.' },
        { text: 'Kyphosis increases, lordosis decreases', why: 'No.' },
        { text: 'Kyphosis decreases, lordosis increases', why: 'No.' },
        { text: 'No effect', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Inhalation decreases spinal curves**; exhalation increases them.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'In prone lumbosacral MFR, where is the heel of the caudad hand placed?',
      choices: [
        { text: 'Over the sacral apex', why: 'The fingers go on the apex.' },
        { text: 'Over the sacral base', why: 'Correct.' },
        { text: 'Over the PSIS', why: 'That is SI decompression.' },
        { text: 'Over L1', why: 'The other hand covers the thoracolumbar junction.' },
        { text: 'Over the greater trochanter', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Heel on the **sacral base**, fingers on the **apex**; this hand is the **anchor**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which tissue layer is preferred for prone lumbosacral MFR?',
      choices: [
        { text: 'Skin', why: 'Too superficial.' },
        { text: 'Superficial fascia', why: 'Not the preferred layer here.' },
        { text: 'Deep fascia', why: 'Correct.' },
        { text: 'Bone', why: 'Back off from bone.' },
        { text: 'Viscera', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Palpate to **deep fascia (preferable in this region)**, then decrease pressure slightly.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Which breath phase most often tightens tissues during MFR, per the lecture?',
      choices: [
        { text: 'Inhalation', why: 'Correct, though not always.' },
        { text: 'Exhalation', why: 'Usually relaxes.' },
        { text: 'Both equally, always', why: 'The lecture says inhalation more often.' },
        { text: 'Neither', why: 'No.' },
        { text: 'Only breath-holding', why: 'No.' },
      ],
      answer: 0,
      explanation: '**Inhalation tightens more often, exhalation relaxes**, but it is **not always the case**, so test.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'In SI joint decompression, which forces are applied?',
      choices: [
        { text: 'Cephalad traction on the sacrum and medial pressure on the PSIS', why: 'Reversed.' },
        { text: 'Caudad traction on the sacrum and lateral traction on the PSIS', why: 'Correct.' },
        { text: 'A thrust on the sacrum', why: 'Not this technique.' },
        { text: 'Anterior pressure on the ASIS', why: 'No.' },
        { text: 'Compression of both iliac crests', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Gentle **caudad** traction on the sacrum + gentle **lateral** traction on the PSIS.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'If the physician can\'t feel a release during SI joint decompression, how long should traction be held?',
      choices: [
        { text: '5 seconds', why: 'Too short.' },
        { text: '20 seconds', why: 'Too short.' },
        { text: '2–3 minutes by the clock', why: 'Correct.' },
        { text: '10 minutes', why: 'Too long.' },
        { text: 'Until the patient falls asleep', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Hold until release; if not palpable, **2–3 minutes by the clock**. Treat both sides.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'During SI joint decompression, how does the physician contact the PSIS?',
      choices: [
        { text: 'With the thumb pad', why: 'No.' },
        { text: 'By cupping it with the distal interphalangeal joints', why: 'Correct.' },
        { text: 'With the heel of the hand', why: 'No.' },
        { text: 'With the elbow', why: 'No.' },
        { text: 'It isn\'t contacted', why: 'It is.' },
      ],
      answer: 1,
      explanation: 'The second hand reaches under the hip; **DIP joints cup the PSIS**.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'What is the patient\'s position for SI joint decompression?',
      choices: [
        { text: 'Prone', why: 'The slide photos show prone only to demonstrate hand placement.' },
        { text: 'Supine with arms beside the body', why: 'Correct.' },
        { text: 'Seated', why: 'No.' },
        { text: 'Lateral recumbent', why: 'No.' },
        { text: 'Standing', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Supine**; the physician **sits at the side** being treated.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'During direct MFR with respiratory cooperation, the patient should hold the breath:',
      choices: [
        { text: 'At the end of the phase that relaxes the tissues', why: 'Indirect.' },
        { text: 'At the end of the phase that tightens the tissues', why: 'Correct.' },
        { text: 'Never', why: 'Breath holding is used.' },
        { text: 'Only at mid-inhalation', why: 'No.' },
        { text: 'While coughing', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Direct → phase that **tightens**; indirect → phase that **relaxes**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 31-year-old woman with recurrent dysmenorrhea and chronic low back stiffness has thoracolumbar and lumbosacral tissue texture changes. Vitals are normal; pelvic exam and ultrasound are normal. Which statement about prone lumbosacral MFR for her is most accurate?',
      choices: [
        { text: 'It is a proven cure for dysmenorrhea', why: 'The lecture calls the evidence anecdotal.' },
        { text: 'It may help her back, and anecdotally menstrual cramps, possibly through autonomic effects', why: 'Correct.' },
        { text: 'It is contraindicated with dysmenorrhea', why: 'No.' },
        { text: 'It works only through the vagus nerve', why: 'The pelvis is S2–S4, not vagal.' },
        { text: 'It replaces the pelvic workup', why: 'The workup has already been done.' },
      ],
      answer: 1,
      explanation: 'Indicated for LBP and stiffness; **anecdotally** helps menstrual cramps, prostatitis, UTIs and IBS via **sympathetic/parasympathetic** effects.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'During indirect prone lumbosacral MFR, the tissues relax when the patient exhales and tighten when she inhales. In which phase should she hold her breath?',
      choices: [
        { text: 'End of inhalation', why: 'That tightens (direct).' },
        { text: 'End of exhalation', why: 'Correct.' },
        { text: 'Mid-inhalation', why: 'No.' },
        { text: 'No breath hold for indirect MFR', why: 'Breath holding is used for both.' },
        { text: 'Alternate rapidly', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Indirect → hold at the end of the phase that **relaxes** (here, exhalation).',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 70-year-old man with a COPD exacerbation (SpO2 89% on room air, RR 26/min) has acute low back pain. Which modification of MFR is most appropriate?',
      choices: [
        { text: 'Have him hold his breath as long as possible to enhance release', why: 'The lecture warns against this with current breathing problems.' },
        { text: 'Skip respiratory cooperation and use gentle MFR with normal breathing', why: 'Correct.' },
        { text: 'Use HVLA instead', why: 'Not indicated.' },
        { text: 'Don\'t treat; COPD is an absolute contraindication', why: 'Not absolute.' },
        { text: 'Have him hyperventilate first', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: use clinical judgment; **don\'t have the patient hold the breath** with a **current breathing problem**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old runner has right SI region pain after a long race. The physician sits at her right side with her supine, cups the sacrum and hooks the right PSIS. Which forces does she apply?',
      choices: [
        { text: 'Cephalad on the sacrum, medial on the PSIS', why: 'Reversed.' },
        { text: 'Caudad on the sacrum, lateral on the PSIS, held until release (or 2–3 minutes)', why: 'Correct.' },
        { text: 'A high-velocity thrust on the PSIS', why: 'Not this technique.' },
        { text: 'Anterior pressure on the sacrum', why: 'No.' },
        { text: 'Compression of both ASIS', why: 'No.' },
      ],
      answer: 1,
      explanation: '**SI joint decompression**: caudad sacral traction + lateral PSIS traction; then **treat the other side too**.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A student testing a patient\'s respiratory sacral motion places her hand on the sacrum and feels the base move posteriorly. Which phase of breathing is the patient in, and what is L5 doing?',
      choices: [
        { text: 'Inhalation; L5 flexing', why: 'Correct.' },
        { text: 'Exhalation; L5 extending', why: 'In exhalation the base moves anterior.' },
        { text: 'Inhalation; L5 extending', why: 'L5 moves opposite the sacrum.' },
        { text: 'Exhalation; L5 flexing', why: 'No.' },
        { text: 'Breath hold; no motion', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Base posterior = sacral **extension** = **inhalation**; L5 moves opposite → **flexes**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old with chronic low back pain also has tight hamstrings, plantar fasciitis and suboccipital tension headaches. Which concept explains treating the whole posterior chain rather than just the low back?',
      choices: [
        { text: 'Superficial back line / fascial tensegrity', why: 'Correct.' },
        { text: 'Fryette\'s first principle', why: 'Spinal coupling.' },
        { text: 'Hooke\'s law', why: 'Stress-strain.' },
        { text: 'Viscerosomatic reflex', why: 'No organ involved.' },
        { text: 'Rule of 3s', why: 'Landmarks.' },
      ],
      answer: 0,
      explanation: 'Myers\' **superficial back line** links the plantar fascia through the hamstrings and erector spinae to the scalp: **tensegrity**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'During prone lumbosacral MFR, a student pushes firmly down to bone and then can\'t feel any fascial motion. What should she do?',
      choices: [
        { text: 'Push harder', why: 'No.' },
        { text: 'Back off slightly to the depth of the deep muscles and deep fascia', why: 'Correct.' },
        { text: 'Switch to a thrust', why: 'No.' },
        { text: 'Move to the skin layer only', why: 'Too superficial.' },
        { text: 'Remove the sacral anchor hand', why: 'Keep the anchor.' },
      ],
      answer: 1,
      explanation: 'Lecture: after reaching bone, **decrease pressure slightly** to sense at the **deep muscle/deep fascia** depth.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A craniosacral-trained physician says the sacrum "flexes" with inhalation, while the student\'s biomechanics notes say it "extends." The sacral base moves posteriorly in both descriptions. What explains the disagreement?',
      choices: [
        { text: 'One of them is wrong about the motion', why: 'They describe the same motion.' },
        { text: 'Different terminology: cranial "flexion" vs postural "extension/counternutation" for the same base-posterior movement', why: 'Correct.' },
        { text: 'The sacrum doesn\'t move with breathing', why: 'It does.' },
        { text: 'Sex differences in sacral motion', why: 'No.' },
        { text: 'L5 determines the name', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cranial **flexion** with inhalation = base **posterior** = postural **extension/counternutation**. Same movement, different naming systems.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
