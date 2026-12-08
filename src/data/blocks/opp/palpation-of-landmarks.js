// Source: OPP/Palpation of Landmarks F26.pptx — Ethan Worthington, DO (36 slides; Visualization and Palpation of Landmarks)
// Content marked beyondLecture is board-standard material not on the slides.

const levelsSvg = `
<svg viewBox="0 0 680 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Surface landmarks and their vertebral levels">
<style>
.lv-t{fill:var(--ink);font-size:13px;font-weight:700}
.lv-s{fill:var(--muted);font-size:11px}
.lv-v{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<rect x="315" y="30" width="50" height="420" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.5"/>
<text class="lv-v" x="340" y="52" text-anchor="middle">C2</text>
<text class="lv-v" x="340" y="82" text-anchor="middle">C7</text>
<text class="lv-v" x="340" y="112" text-anchor="middle">T2</text>
<text class="lv-v" x="340" y="142" text-anchor="middle">T3</text>
<text class="lv-v" x="340" y="172" text-anchor="middle">T4/5</text>
<text class="lv-v" x="340" y="212" text-anchor="middle">T7</text>
<text class="lv-v" x="340" y="242" text-anchor="middle">T8</text>
<text class="lv-v" x="340" y="272" text-anchor="middle">T9</text>
<text class="lv-v" x="340" y="352" text-anchor="middle">L3</text>
<text class="lv-v" x="340" y="392" text-anchor="middle">L4</text>
<g stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4">
<line x1="365" y1="48" x2="500" y2="48"/>
<line x1="365" y1="78" x2="500" y2="78"/>
<line x1="160" y1="108" x2="315" y2="108"/>
<line x1="365" y1="138" x2="500" y2="138"/>
<line x1="160" y1="168" x2="315" y2="168"/>
<line x1="365" y1="208" x2="500" y2="208"/>
<line x1="160" y1="268" x2="315" y2="268"/>
<line x1="160" y1="348" x2="315" y2="348"/>
<line x1="160" y1="388" x2="315" y2="388"/>
</g>
<text class="lv-t" x="20" y="30" fill="var(--c1)">ANTERIOR / body levels</text>
<text class="lv-t" x="400" y="30" fill="var(--c3)">POSTERIOR / spinous processes</text>
<text class="lv-t" x="508" y="52">C2 spinous process</text>
<text class="lv-s" x="508" y="66">1st bony point below inion</text>
<text class="lv-t" x="508" y="88">Vertebra prominens</text>
<text class="lv-s" x="508" y="102">(C7 spinous process)</text>
<text class="lv-t" x="20" y="112">Jugular notch</text>
<text class="lv-s" x="20" y="126">T2 vertebral body</text>
<text class="lv-t" x="508" y="142">Spine of scapula</text>
<text class="lv-s" x="508" y="156">T3 spinous process</text>
<text class="lv-t" x="20" y="166">Sternal angle (Louis)</text>
<text class="lv-s" x="20" y="180">T4–T5 disc; rib 2 attaches</text>
<text class="lv-t" x="508" y="212">Inferior angle</text>
<text class="lv-s" x="508" y="226">of scapula: T7 spinous</text>
<text class="lv-s" x="508" y="240">process (T8 body)</text>
<text class="lv-t" x="20" y="272">Xiphoid process</text>
<text class="lv-s" x="20" y="286">T9 vertebral body</text>
<text class="lv-t" x="20" y="352">Umbilicus</text>
<text class="lv-s" x="20" y="366">L3 vertebral body</text>
<text class="lv-t" x="20" y="392">Iliac crest</text>
<text class="lv-s" x="20" y="406">L4 vertebral body</text>
<text class="lv-s" x="340" y="465" text-anchor="middle">Lecture levels (starred slides 16, 24, 25). Schematic, not to scale.</text>
</svg>`

export default {
  summary: [
    'Landmark exams test **symmetry vs asymmetry** by **visualization and palpation**. Learn each landmark\'s location, how to find it, and its **vertebral level**.',
    '**Starred vertebral levels:** **vertebra prominens = C7 spinous process**; **jugular notch = T2 body**; **spine of scapula = T3 spinous process**; **sternal angle (of Louis) = T4–T5 disc and rib 2**; **inferior angle of scapula = T7 spinous process / T8 body**; **xiphoid = T9 body**; **umbilicus = L3 body**; **iliac crest = L4 body**.',
    '**C7 vs C6:** place one finger on each. **Extension** makes **C6 slide anteriorly** out of the way so C7 stays palpable; **flexion** makes the **C7 spinous process protrude** into the lower finger.',
    'Posterior head and neck: the **inion (external occipital protuberance)** is the midline bump where the neck muscles attach; **follow the midline down from the inion and the first spinous process you feel is C2** (C1 lies between, under the middle finger). The **ligamentum nuchae** tightens under your finger when the head is flexed.',
    'Lower limb: **popliteal fossa** is bounded laterally by the **biceps femoris tendon** and medially by the **semimembranosus** (and semitendinosus) tendon. Also know the patella, tibial tuberosity, medial malleolus (tibia), fibular head, lateral malleolus (fibula), greater trochanter, ASIS/PSIS and the Achilles tendon.',
  ],

  sections: [
    {
      id: 'checklist',
      title: 'What you must be able to find (CSA checklist)',
      nodes: [
        {
          type: 'table',
          head: ['Region', 'Landmarks'],
          rows: [
            ['Head', '**External auditory meatus**; temporal bone: **tip of the mastoid process**; occiput: **inion (external occipital protuberance)**'],
            ['Spine', '**Vertebra prominens (C7 spinous process)**; **thoracic spinous processes**'],
            ['Scapula', '**Spine, medial border, inferior angle, acromion**'],
            ['Anterior chest', '**Suprasternal (jugular) notch, manubrium, sternal angle (angle of Louis), sternal body, xiphoid**; clavicle with **supraclavicular fossa, SC joint, AC joint**'],
            ['Pelvis and hip', '**Iliac crest, PSIS, ASIS, greater trochanter**'],
            ['Knee and leg', '**Patella**; tibia: **tibial tuberosity, medial malleolus**; fibula: **fibular head, lateral malleolus**; **popliteal fossa** with **biceps femoris** and **semimembranosus** tendons'],
            ['Ankle', '**Achilles tendon**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why landmarks matter in OPP',
          items: [
            'Structural diagnosis is built on **asymmetry** (the A in TART). You can only call something asymmetric if you can find the same landmark reliably on both sides.',
            'Vertebral levels let you **count segments** from the surface, e.g., to find a viscerosomatic level (T1–T5 for the heart) or the level of a rib.',
            { text: 'Compare **heights** (iliac crests, PSIS, scapulae, shoulders) with eyes level with the landmarks and fingers on the same part of each landmark. Use your **dominant eye**.', beyondLecture: true },
          ],
        },
      ],
    },

    {
      id: 'head-neck',
      title: 'Head and posterior neck',
      nodes: [
        {
          type: 'table',
          head: ['Landmark', 'How to find it'],
          rows: [
            ['**Inion / external occipital protuberance**', 'Patient prone. Fingers in the midline at the back of the neck; slide superiorly onto the bony cranium. The protuberance is where the **neck muscles attach**. Have the patient **extend slightly**: it lies just **above where the muscles tighten**. Use a **circular motion** with the pads of two fingers. The **superior nuchal lines** run laterally from it.'],
            ['**External auditory meatus and mastoid process**', 'Palpate along the **inferior border of the skull laterally** to the mastoid. Gently place fingers **behind the earlobe** to contact the mastoid process.'],
            ['**C2 spinous process**', 'Follow the inion **caudad in the midline**: the **first bony structure** you feel is **C2**.'],
            ['**C1 (atlas) level**', 'Patient supine, fingers horizontal along the base of the skull: **ring finger** on the inion, **index finger** on C2. The **middle finger** lies between them at **C1**.'],
            ['**Ligamentum nuchae**', 'Palpate the midline between C2 and the skull base. As the head is **flexed**, your finger is pushed out by the **tension** in the ligament.'],
            ['**C7 (vertebra prominens)**', 'One finger pad on C6 and one on C7. **Extension**: C6 slides **anteriorly** out of the way, revealing C7. **Flexion**: the C7 spinous process **protrudes** into the lower finger.'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Finding the inion with a circular motion of two finger pads.', identify: ['External occipital protuberance', 'Superior and inferior nuchal lines'] },
        { type: 'slide', n: 9, caption: 'Palpating along the inferior skull border to the mastoid process.', identify: ['Mastoid process behind the earlobe', 'External auditory meatus'] },
        { type: 'slide', n: 11, caption: 'C2 is the first spinous process below the inion.', identify: ['Inion', 'C2 spinous process'] },
        { type: 'slide', n: 14, caption: 'Ligamentum nuchae tightening with head flexion.', identify: ['Midline between C2 and the skull base'] },
        { type: 'slide', n: 15, caption: 'Distinguishing C6 from C7 with flexion and extension.', identify: ['C6 slides anteriorly in extension', 'C7 protrudes in flexion'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Why C2 is the first palpable spinous process: **C1 has no true spinous process**, only a small posterior tubercle buried under the suboccipital muscles.',
            'The C6/C7 test can fool you if C6 is large. **T1** is also prominent; in **extension** C7 also slides forward slightly while T1 stays put.',
          ],
        },
      ],
    },

    {
      id: 'chest',
      title: 'Sternum, clavicle and scapula',
      nodes: [
        {
          type: 'table',
          head: ['Landmark', 'Level / feature'],
          rows: [
            ['**Suprasternal (jugular) notch**', '**T2 vertebral body**'],
            ['**Manubrium**', 'Between the jugular notch and the sternal angle'],
            ['**Sternal angle (angle of Louis)**', 'Manubrium–body junction, 1–2 inches below the jugular notch; **T4–T5 intervertebral disc**; **rib 2 attaches here**'],
            ['Sternal body', '—'],
            ['**Xiphoid process**', '**T9 vertebral body**'],
          ],
        },
        { type: 'svg', title: 'Landmarks and vertebral levels', svg: levelsSvg },
        { type: 'slide', n: 16, caption: 'Sternal landmarks and their vertebral levels.', identify: ['Jugular notch (T2)', 'Sternal angle with rib 2 (T4–T5 disc)', 'Xiphoid (T9)'] },
        {
          type: 'list',
          title: 'Clavicle, SC and AC joints',
          items: [
            'Follow the clavicle medially to the **SC joint** next to the jugular notch, and laterally to the **AC joint**, the articulation between the **acromion** and the **lateral edge of the clavicle**.',
            'The **supraclavicular fossa** lies above the clavicle.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Palpation sequence for the AC joint, SC joint, clavicle and scapula.', identify: ['SC joint', 'AC joint', 'Spine and medial border of the scapula'] },
        {
          type: 'table',
          title: 'Scapular levels',
          head: ['Landmark', 'Level'],
          rows: [
            ['**Spine of the scapula**', '**T3 spinous process**'],
            ['**Inferior angle**', '**T7 spinous process** / **T8 vertebral body**'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Scapula: posterior, lateral and anterior views.', identify: ['Spine and acromion', 'Medial border and inferior angle', 'Coracoid process'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'The sternal angle is the start for **counting ribs and intercostal spaces** (rib 2 → 2nd space below it). It also marks the **tracheal bifurcation** and the beginning and end of the **aortic arch**.',
            'Why does the inferior angle mark a T7 **spinous process** but a T8 **body**? Thoracic spinous processes slope **downward**, so each tip lies at the level of the body below. That is the basis of the thoracic **"rule of 3s"** for locating transverse processes from spinous processes.',
          ],
        },
      ],
    },

    {
      id: 'pelvis-lower',
      title: 'Pelvis and lower limb',
      nodes: [
        {
          type: 'table',
          head: ['Landmark', 'Notes'],
          rows: [
            ['**Iliac crest**', '**L4 vertebral body**. Place your hands flat on the patient\'s sides and press down onto the tops of the crests.'],
            ['**Umbilicus**', '**L3 vertebral body**'],
            ['**ASIS**', 'Anterior end of the crest; front of the pelvis'],
            ['**PSIS**', 'Posterior end of the crest (dimples of the low back)'],
            ['**Greater trochanter**', 'Lateral hip, below the iliac crest'],
            ['**Patella**', 'Outline its borders with the knee relaxed'],
            ['**Tibia**', '**Tibial tuberosity** below the patella; **medial malleolus** at the ankle'],
            ['**Fibula**', '**Fibular head** on the lateral knee below the joint line; **lateral malleolus** at the ankle'],
            ['**Popliteal fossa**', 'Lateral border: **biceps femoris tendon**. Medial border: **semimembranosus** (with semitendinosus) **tendon**'],
            ['**Achilles tendon**', 'Common tendon of **gastrocnemius and soleus** to the calcaneus'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Palpating the iliac crests from behind.', identify: ['Hands flat on the crests at L4'] },
        { type: 'slide', n: 29, caption: 'Posterior superior iliac spine.', identify: ['PSIS at the posterior end of the crest'] },
        { type: 'slide', n: 31, caption: 'Outlining the patella.', identify: ['Patellar borders'] },
        { type: 'slide', n: 33, caption: 'Fibular head and lateral malleolus.', identify: ['Fibular head below the lateral knee joint line', 'Lateral malleolus'] },
        { type: 'slide', n: 34, caption: 'Popliteal fossa tendons.', identify: ['Biceps femoris tendon (lateral)', 'Semimembranosus tendon (medial)'] },
        { type: 'slide', n: 35, caption: 'Achilles tendon.', identify: ['Gastrocnemius and soleus joining the Achilles tendon'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Iliac crests at **L4** → the **L3–L4 or L4–L5** interspace for a **lumbar puncture**, safely below the conus (L1–L2 in adults).',
            '**PSIS** lie at about the level of **S2**. Unequal crest or PSIS heights point to **leg-length difference** or **innominate dysfunction**.',
            'The **common fibular nerve** wraps around the **fibular neck** just below the head; a tight cast or fracture there → **foot drop**.',
            '**Achilles (ankle jerk) reflex = S1.** **Patellar reflex = L4.**',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs other references: lumbar levels',
          text:
            'The lecture puts the **umbilicus at the L3 body** and the **iliac crest at the L4 body**. Other references give the umbilicus at the **L3–L4 disc** and the top of the crests at the **L4 spinous process or L4–L5 interspace** (Tuffier line). The difference is small. Know the lecture levels for the practical and recognize the alternatives.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The sternal angle (angle of Louis) lies at which vertebral level?',
      choices: [
        { text: 'T2 vertebral body', why: 'Jugular notch.' },
        { text: 'T4–T5 intervertebral disc', why: 'Correct.' },
        { text: 'T7 spinous process', why: 'Inferior angle of the scapula.' },
        { text: 'T9 vertebral body', why: 'Xiphoid.' },
        { text: 'C7', why: 'Vertebra prominens.' },
      ],
      answer: 1,
      explanation: 'Sternal angle = **T4–T5 disc**, where **rib 2** attaches.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which rib attaches to the sternum at the sternal angle?',
      choices: [
        { text: 'Rib 1', why: 'Attaches to the manubrium higher up.' },
        { text: 'Rib 2', why: 'Correct.' },
        { text: 'Rib 3', why: 'Below the angle.' },
        { text: 'Rib 4', why: 'No.' },
        { text: 'Rib 7', why: 'Near the xiphisternal junction.' },
      ],
      answer: 1,
      explanation: 'The **2nd rib** articulates at the manubriosternal junction, which makes it the starting point for counting ribs.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'The suprasternal (jugular) notch lies at the level of:',
      choices: [
        { text: 'C7 spinous process', why: 'No.' },
        { text: 'T2 vertebral body', why: 'Correct.' },
        { text: 'T4 vertebral body', why: 'Close to the sternal angle.' },
        { text: 'T6 vertebral body', why: 'No.' },
        { text: 'T9 vertebral body', why: 'Xiphoid.' },
      ],
      answer: 1,
      explanation: 'Jugular notch = **T2 body**.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'The spine of the scapula lies at the level of which spinous process?',
      choices: [
        { text: 'C7', why: 'Vertebra prominens.' },
        { text: 'T1', why: 'Too high.' },
        { text: 'T3', why: 'Correct.' },
        { text: 'T7', why: 'Inferior angle.' },
        { text: 'T9', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Scapular spine = **T3 spinous process**; inferior angle = **T7 spinous process / T8 body**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'The inferior angle of the scapula corresponds to the level of which spinous process?',
      choices: [
        { text: 'T3', why: 'Scapular spine.' },
        { text: 'T5', why: 'No.' },
        { text: 'T7', why: 'Correct.' },
        { text: 'T9', why: 'Xiphoid is the T9 body.' },
        { text: 'L1', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Inferior angle = **T7 spinous process** (and the **T8 vertebral body**).',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which landmark lies at the level of the L4 vertebral body (per the lecture)?',
      choices: [
        { text: 'Umbilicus', why: 'L3 body.' },
        { text: 'Iliac crest', why: 'Correct.' },
        { text: 'Xiphoid', why: 'T9.' },
        { text: 'PSIS', why: 'About S2 (beyond lecture).' },
        { text: 'Greater trochanter', why: 'Hip level, not a vertebral reference here.' },
      ],
      answer: 1,
      explanation: 'Iliac crest = **L4 body**; umbilicus = **L3 body**.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Moving caudally in the midline from the inion, which is the first bony structure you palpate?',
      choices: [
        { text: 'C1 spinous process', why: 'C1 has only a small posterior tubercle; not palpable this way.' },
        { text: 'C2 spinous process', why: 'Correct.' },
        { text: 'C7 spinous process', why: 'Much lower.' },
        { text: 'Mastoid process', why: 'Lateral.' },
        { text: 'Ligamentum nuchae', why: 'Not bony.' },
      ],
      answer: 1,
      explanation: 'Lecture: the first bony structure below the inion in the midline is **C2**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'To distinguish C6 from C7, the physician has the patient extend the neck. What happens?',
      choices: [
        { text: 'C7 slides anteriorly and disappears', why: 'It is C6 that slides anteriorly.' },
        { text: 'C6 slides anteriorly out of the way, revealing C7', why: 'Correct.' },
        { text: 'Both protrude posteriorly', why: 'No.' },
        { text: 'Nothing changes', why: 'No.' },
        { text: 'T1 disappears', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Extension: **C6 slides anteriorly**. Flexion: **C7 protrudes** into the lower finger.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Which tendon forms the lateral border of the popliteal fossa?',
      choices: [
        { text: 'Semimembranosus', why: 'Medial border.' },
        { text: 'Semitendinosus', why: 'Medial.' },
        { text: 'Biceps femoris', why: 'Correct.' },
        { text: 'Gracilis', why: 'Medial knee.' },
        { text: 'Sartorius', why: 'Medial knee.' },
      ],
      answer: 2,
      explanation: 'Lateral = **biceps femoris**; medial = **semimembranosus** (with semitendinosus).',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'During flexion of the head, the examiner\'s finger between C2 and the skull base is pushed outward. What structure is responsible?',
      choices: [
        { text: 'Ligamentum flavum', why: 'Deep, between laminae; not palpable.' },
        { text: 'Ligamentum nuchae', why: 'Correct.' },
        { text: 'Anterior longitudinal ligament', why: 'Anterior.' },
        { text: 'Trapezius tendon', why: 'Not the described midline structure.' },
        { text: 'Supraspinous ligament of the lumbar spine', why: 'Wrong region.' },
      ],
      answer: 1,
      explanation: 'The **ligamentum nuchae** tightens with flexion and displaces the palpating finger.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Which landmark lies at the T9 vertebral body (per the lecture)?',
      choices: [
        { text: 'Jugular notch', why: 'T2.' },
        { text: 'Sternal angle', why: 'T4–T5 disc.' },
        { text: 'Xiphoid process', why: 'Correct.' },
        { text: 'Umbilicus', why: 'L3.' },
        { text: 'Inferior angle of scapula', why: 'T7 spinous / T8 body.' },
      ],
      answer: 2,
      explanation: 'Xiphoid = **T9 vertebral body**.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'The acromioclavicular joint is the articulation between:',
      choices: [
        { text: 'Manubrium and medial clavicle', why: 'SC joint.' },
        { text: 'Acromion and lateral edge of the clavicle', why: 'Correct.' },
        { text: 'Coracoid and clavicle', why: 'Coracoclavicular ligament, not a synovial joint.' },
        { text: 'Glenoid and humerus', why: 'Glenohumeral joint.' },
        { text: 'Scapula and thoracic wall', why: 'Scapulothoracic false joint.' },
      ],
      answer: 1,
      explanation: 'AC joint = **acromion + lateral end of the clavicle**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'An OMM examiner asks a student to identify the T7 spinous process quickly on a standing patient without counting from C7. Which landmark is most useful?',
      choices: [
        { text: 'Spine of the scapula', why: 'T3.' },
        { text: 'Inferior angle of the scapula', why: 'Correct.' },
        { text: 'Iliac crest', why: 'L4.' },
        { text: 'Sternal angle', why: 'Anterior; T4–T5 disc.' },
        { text: 'Inion', why: 'Skull.' },
      ],
      answer: 1,
      explanation: 'With the arms relaxed at the sides, the **inferior angle** lies at the **T7 spinous process**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old man presents with chest pain. To check for viscerosomatic change at the cardiac levels, you need to locate T1–T5 posteriorly. Which pair of landmarks brackets most of that range?',
      choices: [
        { text: 'Vertebra prominens (C7) and the inferior angle of the scapula (T7)', why: 'Correct. T1–T5 lies between them, with the scapular spine at T3.' },
        { text: 'Inion and C2', why: 'Too high.' },
        { text: 'Iliac crests and PSIS', why: 'Too low.' },
        { text: 'Xiphoid and umbilicus', why: 'Anterior, too low.' },
        { text: 'Mastoid and acromion', why: 'Not spinal levels.' },
      ],
      answer: 0,
      explanation: 'Count down from **C7**; the **scapular spine (T3)** and **inferior angle (T7)** confirm position. Heart sympathetics = **T1–T5**.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A student palpates two prominent spinous processes at the base of a patient\'s neck. When the patient extends the neck, the upper one disappears anteriorly while the lower one stays. What can the student conclude?',
      choices: [
        { text: 'Upper = C6, lower = C7', why: 'Correct.' },
        { text: 'Upper = C7, lower = T1', why: 'C7 should stay put relative to C6 in this test.' },
        { text: 'Upper = C2, lower = C3', why: 'Too high.' },
        { text: 'Upper = T1, lower = T2', why: 'No.' },
        { text: 'The test is invalid in extension', why: 'Extension is part of the test.' },
      ],
      answer: 0,
      explanation: 'Lecture: in **extension C6 slides anteriorly**, revealing **C7 (vertebra prominens)**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'An internist plans a lumbar puncture on a 45-year-old patient lying in the lateral decubitus position. She draws an imaginary line between the tops of the iliac crests. Which interspace is she using, and why is it safe?',
      choices: [
        { text: 'T12–L1; the cord ends below it', why: 'The conus is around L1–L2; too high.' },
        { text: 'L4 level → L3–L4 or L4–L5 interspace, below the conus medullaris', why: 'Correct.' },
        { text: 'S2; the dural sac ends there', why: 'Too low to enter the sac reliably.' },
        { text: 'T9; level with the xiphoid', why: 'No.' },
        { text: 'L1; at the conus', why: 'Unsafe.' },
      ],
      answer: 1,
      explanation: 'Lecture: iliac crest = **L4**. LP at **L3–L4 or L4–L5** avoids the conus (L1–L2 in adults) and enters the cauda equina region.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 16-year-old soccer player is evaluated for low back pain. With the patient standing, the examiner\'s eyes level with her hands on the tops of the iliac crests, the right crest is higher. PSIS heights show the same pattern. Vitals are normal. What does this asymmetry most suggest?',
      choices: [
        { text: 'A possible leg-length difference or pelvic/innominate dysfunction to investigate further', why: 'Correct.' },
        { text: 'Scoliosis of the cervical spine', why: 'Unrelated region.' },
        { text: 'Normal; crest heights are always asymmetric', why: 'Symmetry is expected.' },
        { text: 'Acromioclavicular separation', why: 'Shoulder.' },
        { text: 'A fracture of the xiphoid', why: 'Unrelated.' },
      ],
      answer: 0,
      explanation: 'Landmark **asymmetry** is the A in TART. Crest and PSIS height differences point to **short leg** or **innominate/sacral dysfunction**, to be confirmed with motion testing.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 30-year-old fell off a ladder and has a fibular fracture just below the lateral knee. Vitals are normal. He can\'t dorsiflex the foot or extend the toes, and sensation over the dorsum of the foot is reduced. The palpable landmark near the injury and the injured nerve are:',
      choices: [
        { text: 'Fibular head; common fibular nerve', why: 'Correct.' },
        { text: 'Medial malleolus; tibial nerve', why: 'Wrong side and level.' },
        { text: 'Tibial tuberosity; femoral nerve', why: 'No.' },
        { text: 'Patella; saphenous nerve', why: 'Sensory only, medial.' },
        { text: 'Achilles tendon; sural nerve', why: 'Sensory, lateral foot.' },
      ],
      answer: 0,
      explanation: 'The **fibular head** is palpable laterally below the knee. The **common fibular nerve** wraps the neck → **foot drop**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A medical student must place a 2nd-intercostal-space landmark for auscultation and wants to count ribs reliably. Where should she start?',
      choices: [
        { text: 'Xiphoid', why: 'T9; too low and variable.' },
        { text: 'Sternal angle: rib 2 attaches here; the 2nd intercostal space lies just below', why: 'Correct.' },
        { text: 'Jugular notch: rib 1 is easy to feel', why: 'Rib 1 is hidden under the clavicle.' },
        { text: 'Umbilicus', why: 'Abdominal.' },
        { text: 'Inferior angle of the scapula', why: 'Posterior.' },
      ],
      answer: 1,
      explanation: 'Lecture: **rib 2 attaches at the sternal angle**. Count down from there; rib 1 is mostly behind the clavicle.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 70-year-old woman is examined for ankle swelling and weak plantarflexion after a fall. The examiner squeezes the calf with the patient prone and the foot hanging; the foot does not plantarflex. Which palpable structure is likely ruptured?',
      choices: [
        { text: 'Achilles tendon', why: 'Correct. Positive Thompson test.' },
        { text: 'Biceps femoris tendon', why: 'Knee flexor.' },
        { text: 'Patellar tendon', why: 'Knee extension.' },
        { text: 'Tibialis anterior', why: 'Dorsiflexor.' },
        { text: 'Peroneus longus', why: 'Eversion/plantarflexion assist; no Thompson test.' },
      ],
      answer: 0,
      explanation: 'The **Achilles tendon** (gastrocnemius + soleus) is a lecture landmark. A calf squeeze that doesn\'t plantarflex the foot = **positive Thompson test** = rupture.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
