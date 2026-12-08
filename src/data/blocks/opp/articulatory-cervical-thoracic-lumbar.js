// Source: OPP/F26 Articulatory - Cervical, Thoracic and Lumbar -Updated-1-1-1 (1).pptx — Eng Huu, DO (55 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const translationSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spinal translation and the motion it creates">
<style>
.tr-t{fill:var(--ink);font-size:13px;font-weight:700}
.tr-s{fill:var(--muted);font-size:11px}
.tr-b{fill:var(--ink);font-size:12px;font-weight:700}
.tr-sp{fill:none;stroke:var(--ink);stroke-width:4;stroke-linecap:round}
.tr-gh{fill:none;stroke:var(--line);stroke-width:3;stroke-dasharray:5 4;stroke-linecap:round}
</style>
<defs>
<marker id="tr-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>

<g>
<rect x="6" y="8" width="160" height="284" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="tr-t" x="86" y="30" text-anchor="middle" fill="var(--c1)">ANTERIOR translation</text>
<text class="tr-s" x="86" y="46" text-anchor="middle">side view · anterior = right</text>
<path class="tr-gh" d="M86,220 L86,80"/>
<path class="tr-sp" d="M86,220 Q122,150 80,80"/>
<line x1="70" y1="150" x2="118" y2="150" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="86" y="250" text-anchor="middle">= EXTENSION</text>
<text class="tr-s" x="86" y="268" text-anchor="middle">lift arms (long lever) as you</text>
<text class="tr-s" x="86" y="282" text-anchor="middle">move the trunk forward</text>
</g>

<g>
<rect x="176" y="8" width="160" height="284" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="tr-t" x="256" y="30" text-anchor="middle" fill="var(--c3)">POSTERIOR translation</text>
<text class="tr-s" x="256" y="46" text-anchor="middle">side view · anterior = right</text>
<path class="tr-gh" d="M256,220 L256,80"/>
<path class="tr-sp" d="M256,220 Q220,150 262,80"/>
<line x1="276" y1="150" x2="228" y2="150" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="256" y="250" text-anchor="middle">= FLEXION</text>
<text class="tr-s" x="256" y="268" text-anchor="middle">down and back through the</text>
<text class="tr-s" x="256" y="282" text-anchor="middle">shoulders; don't bend forward</text>
</g>

<g>
<rect x="346" y="8" width="160" height="284" rx="12" fill="var(--paper)" stroke="var(--c6)" stroke-width="2"/>
<text class="tr-t" x="426" y="30" text-anchor="middle" fill="var(--c6)">LATERAL translation</text>
<text class="tr-s" x="426" y="46" text-anchor="middle">back view · patient's L on left</text>
<path class="tr-gh" d="M426,220 L426,80"/>
<path class="tr-sp" d="M426,220 Q462,150 420,80"/>
<line x1="410" y1="150" x2="458" y2="150" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tr-ar)"/>
<text class="tr-s" x="474" y="142" text-anchor="start">R</text>
<text class="tr-b" x="426" y="250" text-anchor="middle">Translate RIGHT</text>
<text class="tr-b" x="426" y="266" text-anchor="middle">= SIDEBEND LEFT</text>
<text class="tr-s" x="426" y="282" text-anchor="middle">(convexity to the right)</text>
</g>

<g>
<rect x="516" y="8" width="158" height="284" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="tr-t" x="595" y="30" text-anchor="middle" fill="var(--c5)">ROTATION</text>
<text class="tr-s" x="595" y="46" text-anchor="middle">top view</text>
<ellipse cx="595" cy="140" rx="48" ry="26" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="595" cy="140" r="4" fill="var(--c5)"/>
<path d="M548,120 A52,30 0 0 1 640,118" fill="none" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="595" y="250" text-anchor="middle">NO translation</text>
<text class="tr-s" x="595" y="268" text-anchor="middle">arm through the front;</text>
<text class="tr-s" x="595" y="282" text-anchor="middle">thumb on the gutter</text>
</g>
</svg>`

const fulcrumSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where the short-lever fulcrum goes for flexion and extension">
<style>
.fu-t{fill:var(--ink);font-size:14px;font-weight:700}
.fu-s{fill:var(--muted);font-size:11px}
.fu-b{fill:var(--ink);font-size:12px;font-weight:700}
.fu-v{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
.fu-d{fill:var(--fill3);stroke:var(--c2);stroke-width:2.5}
</style>
<g>
<rect x="8" y="8" width="326" height="234" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="fu-t" x="171" y="32" text-anchor="middle" fill="var(--c3)">Treat FLEXION (extension SD)</text>
<rect class="fu-v" x="60" y="52" width="80" height="30" rx="5"/><text class="fu-s" x="100" y="71" text-anchor="middle">T6</text>
<rect class="fu-d" x="60" y="92" width="80" height="30" rx="5"/><text class="fu-b" x="100" y="111" text-anchor="middle">T7 (SD)</text>
<rect class="fu-v" x="60" y="132" width="80" height="30" rx="5"/><text class="fu-s" x="100" y="151" text-anchor="middle">T8</text>
<circle cx="152" cy="147" r="9" fill="var(--c5)"/>
<text class="fu-b" x="170" y="140">Fulcrum on the SP</text>
<text class="fu-b" x="170" y="156">BELOW (T8)</text>
<text class="fu-s" x="170" y="176">stabilizes below; flexion</text>
<text class="fu-s" x="170" y="190">happens at the joint ABOVE</text>
<text class="fu-s" x="170" y="204">the hand (T7–T8)</text>
<text class="fu-s" x="100" y="226" text-anchor="middle">posterior translation, long lever</text>
</g>
<g>
<rect x="346" y="8" width="326" height="234" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="fu-t" x="509" y="32" text-anchor="middle" fill="var(--c1)">Treat EXTENSION (flexion SD)</text>
<rect class="fu-v" x="398" y="52" width="80" height="30" rx="5"/><text class="fu-s" x="438" y="71" text-anchor="middle">T6</text>
<rect class="fu-d" x="398" y="92" width="80" height="30" rx="5"/><text class="fu-b" x="438" y="111" text-anchor="middle">T7 (SD)</text>
<rect class="fu-v" x="398" y="132" width="80" height="30" rx="5"/><text class="fu-s" x="438" y="151" text-anchor="middle">T8</text>
<circle cx="490" cy="107" r="9" fill="var(--c5)"/>
<text class="fu-b" x="508" y="100">Fulcrum ON the SP</text>
<text class="fu-b" x="508" y="116">of the SD (T7)</text>
<text class="fu-s" x="508" y="136">push anteriorly; treats the</text>
<text class="fu-s" x="508" y="150">joint space BELOW the hand</text>
<text class="fu-s" x="508" y="164">(moving fulcrum, start at</text>
<text class="fu-s" x="508" y="178">T12 or L5 and work up)</text>
<text class="fu-s" x="438" y="226" text-anchor="middle">anterior translation, arms lifted</text>
</g>
</svg>`

export default {
  summary: [
    '**Articulatory (ART) = direct, passive, repetitive** technique: take the segment **to the barrier**, spring into it with **slow, smooth, rhythmic, oscillatory** "on-off" pressure (don\'t return to neutral between repetitions), increase range and force slightly each time, then reassess. The patient stays **relaxed**. It stretches ligaments, muscles (especially **deep intrinsics**) and the joint capsule.',
    '**Uses:** well tolerated by the **elderly, frail, arthritic, postoperative, critically ill**, and **infants** or patients who can\'t follow commands; useful at **transition zones** (cervicothoracic, thoracolumbar, lumbosacral); promotes **lymphatic drainage** and circulation; **prepares** for HVLA or MET; also **diagnostic**. Rib raising is a regional articulatory technique.',
    '**Contraindications.** *Absolute:* **fracture/dislocation/instability**, neurologic entrapment, serious vascular compromise, **malignancy or TB** in the region, **infection**, **bleeding disorders**. *Relative:* **repetitive extension + rotation in the upper cervical spine** (vertebral artery), acute moderate–severe strain/sprain, **severe osteoporosis**, acute RA/gout, ruptured or acutely bulging disc, and **extension technique in facet arthritis**.',
    '**Translation creates motion:** **anterior translation = extension**, **posterior = flexion**, **translate right = sidebend left**; **rotation has no translation**. **Long lever = small force** (patient\'s trunk via arms/legs); **short lever = large force** (your hand as fulcrum). Fulcrum for **extension = ON the SP of the dysfunctional vertebra**; for **flexion = on the SP BELOW** it. Lateral recumbent lumbar flexion treats the **joint below** the stabilizing hand (stabilize **L3** → treats **L3–L4**).',
    '**Diagnosis by regional ROM:** monitor at **T1** (cervical), **L1** (thoracic), **S1** (lumbar); move only until motion reaches your finger. AROM: see and feel quality; PROM: **overpressure** and **end feel** (elastic vs **hard**). Treat the **most restricted plane first**. Before any cervical extension: **vertebral artery test** (extend, rotate, hold ~10 s; **right rotation tests the LEFT VA**); stop for dizziness or near-syncope ("beauty parlor syndrome").',
  ],

  sections: [
    {
      id: 'principles',
      title: 'Principles, indications and contraindications',
      nodes: [
        {
          type: 'list',
          title: 'General principles',
          items: [
            '**Direct** technique: move into the barrier; keep communicating with the patient.',
            '**Passive**: the patient stays relaxed while you induce motion (contrast MET, where the patient contracts).',
            'Can increase **regional** motion generally (e.g., **rib raising** in lung disease) or treat a **specific joint**.',
            'Gives **diagnostic** information as restrictions appear during induced motion.',
            'Slow, smooth, **rhythmic, oscillatory, springing** motions stretch ligaments, muscles and capsule to increase ROM.',
            'Repeated several times, with ROM and force increasing slightly: an **"on-off" pressure**, not "return to neutral and start over".',
            'Barriers in F/E, rotation and SB are often treated **sequentially**; treat the **most restricted plane first**, then retest.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why repetitive springing restores motion',
          items: [
            'Each gentle stretch into the barrier **gaps the joint and separates the facets**, loading the capsule and periarticular tissue.',
            'Repeated cyclic loading lets collagen **creep** and hypertonic deep muscles relax, so the barrier moves a little further each cycle.',
            'Rhythmic motion also works as a pump for **lymph and venous blood**, which is why ART helps congestion.',
          ],
        },
        {
          type: 'list',
          title: 'Basics of every articulatory technique',
          ordered: true,
          items: [
            'Take the segment **to the barrier** in one or more planes.',
            'Induce motion **into** the barrier (gapping joints, separating facets).',
            '**Release** tension on the barrier.',
            'Repeat slowly in a smooth, rhythmic, springing fashion, **slowing velocity and increasing focused overpressure**.',
            'Repeat until motion improves and there is **no further response**.',
            '**Reevaluate.**',
          ],
        },
        {
          type: 'table',
          title: 'Benefits and indications',
          head: ['Benefits', 'Indications'],
          rows: [
            ['Decreases tissue tension', 'Restrictive barriers **in the joint or periarticular tissues**, single joint or whole region'],
            ['Promotes **lymphatic drainage**', 'Well tolerated in **arthritic, frail/elderly, postoperative, critically ill** patients'],
            ['Stretches contracted muscles, especially **deep intrinsics**', 'Infants, very young patients, or anyone **unable to follow verbal instructions**'],
            ['Increases arterial and venous circulation', 'Lymphatic congestion'],
            ['Especially useful in **transition zones** (CT, TL, LS)', ''],
            ['**Preparatory** for other direct techniques (HVLA, MET)', ''],
          ],
        },
        {
          type: 'table',
          title: 'Contraindications',
          head: ['Absolute', 'Relative'],
          rows: [
            ['**Fracture, dislocation or joint instability** in the area', 'Upper cervical: avoid **repetitive extension + rotation** (vertebral artery compromise)'],
            ['**Neurologic entrapment** syndromes', 'Acute moderate–severe **strain** (muscle) or **sprain** (ligament)'],
            ['Serious **vascular** compromise', '**Severe osteoporosis**'],
            ['**Malignancy** or other structurally weakening disease (e.g., **TB**) in the region', 'Acute inflammatory disease in the region (**RA, gout**)'],
            ['**Infection** (cellulitis, abscess, septic arthritis, osteomyelitis)', 'Ruptured disc or acute disc bulge'],
            ['**Bleeding disorders**', '**Extension technique in facet arthritis**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lecture practice question',
          items: [
            'A patient with **severe osteoporosis** and **focal thoracic tenderness after a minor fall** comes for OMT. Best next step?',
            'Answer: **obtain appropriate evaluation for fracture before treating the region**. Severe osteoporosis is a relative contraindication, and a possible fracture is absolute. Don\'t "spring to diagnose" a fracture, and a firm endpoint is never a reason for more force.',
          ],
        },
      ],
    },

    {
      id: 'diagnosis',
      title: 'Motion, ROM and regional diagnosis',
      nodes: [
        {
          type: 'table',
          title: 'Cardinal spinal motions',
          head: ['Axis', 'Plane', 'Motion'],
          rows: [
            ['**Transverse**', 'Sagittal', '**Flexion / extension**'],
            ['**Longitudinal (vertical)**', 'Transverse (horizontal)', '**Rotation**'],
            ['**AP (anterior–posterior)**', 'Coronal (frontal)', '**Sidebending**'],
          ],
          caption: 'Picture a 3×5 card (plane) spinning on a pencil (axis) poked through it.',
        },
        {
          type: 'table',
          title: 'Normal ROM (revised PCOM values, used in this course)',
          head: ['Motion', 'Cervical', 'Lumbar'],
          rows: [
            ['Flexion', '**45–90°**', '70–90°'],
            ['Extension', '**45–90°**', '30–45°'],
            ['Sidebending (each side)', '**30–45°**', '25–30°'],
            ['Rotation (each side)', '**70–90°**', '—'],
          ],
          caption: 'Thoracic sidebending (PCOM): T1–T4 5–25°, T5–T8 10–30°, T9–T12 20–40°; rotation T9–T12 30–45°. About **50% of cervical F/E occurs at OA**; about **50% of cervical rotation at AA**.',
        },
        {
          type: 'list',
          title: 'Regional diagnosis through ROM',
          items: [
            'Find the bottom of the region and **monitor one level below**: **cervical → T1** (find C7), **thoracic → L1** (find T12), **lumbar → S1** (find L5).',
            'Move the spine **only until you feel motion at the monitoring finger**.',
            '**AROM** (patient moves): **see** flattened areas that don\'t curve with the areas around them; **feel** quality (smooth, tight, ratchety, rigid).',
            '**PROM** (you move): spring at the end of AROM (**overpressure**) and judge the **end feel**: elastic, rubbery, leathery, **hard**, bony. Rock gently in and out of the end range to read it.',
            'Test **sidebending** left/right, **rotation** left/right, **flexion/extension**; find the area of greatest restriction.',
            'Put the main effort on the restricted side, but you typically **treat both sides**.',
            'For **seated lumbar flexion**, keep the patient stable: feet on the floor or a stool, **hips and knees at 90°**.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Normal spinal ROM from three sources (AMA Guides, Angus Cathie, revised PCOM).', identify: ['Cervical values', 'Thoracic sidebending by segment', 'Lumbar values'] },
        {
          type: 'list',
          title: 'Vertebral artery test (before ANY cervical extension technique)',
          ordered: true,
          items: [
            'Supine, head able to **extend off the end of the table**; extend only as far as comfortable.',
            '**Rotate** to one side and **hold ~10 s**.',
            'Return to neutral for **at least 10 s**.',
            'Rotate to the other side for 10 s; return to neutral.',
            '**Right rotation tests the LEFT vertebral artery.**',
            '**Stop immediately** if symptomatic; **don\'t do cervical extension techniques** if the patient becomes dizzy, light-headed or near-syncopal.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Why extension + rotation is dangerous',
          items: [
            'Rotation stretches the **contralateral** vertebral artery as it winds around the atlas; extension narrows its path further.',
            'In a patient with atherosclerosis or a vulnerable artery, that combination can cause **vertebrobasilar insufficiency** or dissection: dizziness, nausea, visual change, syncope.',
            'The lecture\'s name for this is **"beauty parlor syndrome"** (neck hyperextended over a sink).',
          ],
        },
        { type: 'slide', n: 12, caption: 'Vertebral artery test: head extended off the table and held in rotation.', identify: ['Head off the end of the table', 'Rotation held ~10 s', 'Right rotation tests the left VA'] },
      ],
    },

    {
      id: 'levers',
      title: 'Levers, fulcra and translation',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Long vs short lever',
          items: [
            'A lever arm is the **perpendicular distance from the fulcrum** to the line of the applied force. Longer arm = more torque for the same force.',
            '**Long lever (small force):** you move the patient\'s trunk through their **arms** (or legs), using the whole body as the lever.',
            '**Short lever (large force):** your **hand on the region** (thenar eminence or fingers on the SP or gutter) is the fulcrum that **localizes** the motion to one segment.',
            'Good ART combines them: the long lever brings motion **down to** the segment; the short lever **focuses** it there.',
          ],
        },
        { type: 'svg', title: 'Translation creates motion', svg: translationSvg },
        {
          type: 'table',
          title: 'Translation rules',
          head: ['Translation', 'Motion produced'],
          rows: [
            ['**Anterior**', '**Extension**'],
            ['**Posterior**', '**Flexion**'],
            ['**Lateral, to the right**', '**Sidebending LEFT**'],
            ['**None**', '**Rotation**'],
          ],
          caption: 'Keep the patient\'s **shoulders centered over the pelvis** to keep both of you balanced. Don\'t stand behind the patient and lean them forward.',
        },
        { type: 'svg', title: 'Where the short-lever fulcrum goes', svg: fulcrumSvg },
        { type: 'slide', n: 23, caption: 'Arm holds for seated thoracic and lumbar treatment.', identify: ['Hold that facilitates sidebending/rotation', 'Hold that adds AP girth for flexion', 'Hold that facilitates extension'] },
        { type: 'slide', n: 24, caption: 'Long lever (small force) vs short lever (large force).', identify: ['Long lever: physician holds the arms, patient\'s body is the lever', 'Short lever: hand over the region as fulcrum'] },
        { type: 'slide', n: 26, caption: 'Placement of the short-lever fulcrum for flexion and extension.', identify: ['Extension: fulcrum on the SP of the dysfunctional vertebra', 'Flexion: fulcrum on the SP below'] },
      ],
    },

    {
      id: 'thoracolumbar',
      title: 'Seated thoracic and lumbar techniques',
      nodes: [
        {
          type: 'table',
          head: ['Technique (Dx)', 'Setup', 'Key points'],
          rows: [
            ['**Flexion** (T/L extension SD, flexion restricted)', 'Behind or beside the seated patient; **axilla on one shoulder, hand on the other** (long lever); patient grasps your arm', '**Short-lever hand on the SP of the LOWER** involved vertebra pressing down; **posteriorly translate** to that level; spring; move the hand to the next segment. Increases flexion at the joint **above** the hand'],
            ['**Extension** (T/L flexion SD, extension restricted)', 'At the **end of the table facing the patient\'s side** (not behind); patient hugs themselves, you hold the elbows', 'Fulcrum (thenar/fingers) behind the SP, **start at T12 or L5**; **lift the arms** and **translate anteriorly** with your body; push the fulcrum anteriorly. Treats the joint **below** the hand. Works up to about **T3/T4**'],
            ['**Sidebending**', 'Behind/beside; patient\'s arms folded; **axilla over the near shoulder**, hand on the far shoulder', 'Sidebend **toward you** by **translating the shoulders away**; thenar or fingers on **your side** of the SPs as a wedge/moving fulcrum'],
            ['**Rotation**', 'End of the table; patient\'s hand behind the neck, other hand on the elbow; your arm passes **in front** and grasps the upper arm; patient leans and relaxes onto your arm', 'Pull the arm to rotate (long lever); thumb/thenar on the **contralateral TP/vertebral gutter** accentuates rotation (short lever); move down one segment at a time'],
          ],
          caption: 'All: spring the barrier gently and rhythmically; **don\'t move your hand or take the patient back to rest** between springs; move segment by segment; reassess.',
        },
        { type: 'slide', n: 35, caption: 'Seated flexion: posterior translation with the fulcrum on the SP below the dysfunction.', identify: ['Axilla on one shoulder, hand on the other', 'Short-lever hand pressing down on the lower SP'] },
        { type: 'slide', n: 36, caption: 'Seated extension: arms lifted as the trunk is translated anteriorly.', identify: ['Physician at the patient\'s side', 'Fulcrum hand behind the SP'] },
        { type: 'slide', n: 30, caption: 'Lateral translation creates sidebending.', identify: ['Axilla pressing down on the near shoulder', 'Hand lifting the far shoulder'] },
        { type: 'slide', n: 39, caption: 'Seated lumbar rotation with a thumb on the contralateral gutter.', identify: ['Physician\'s arm in front of the patient', 'Thumb on the contralateral transverse process'] },
      ],
    },

    {
      id: 'recumbent',
      title: 'Lateral recumbent and prone lumbar techniques',
      nodes: [
        {
          type: 'table',
          head: ['Technique', 'Setup', 'What it treats'],
          rows: [
            ['**Lateral recumbent flexion** (lumbar extension SD)', 'Face the patient; cephalad hand (index/middle finger and thumb) **stabilizes the SUPERIOR vertebra** of the segment; patient\'s flexed knees against your thigh', 'Bring the knees **cephalad** with your thigh (long lever): the inferior vertebra is pulled caudally → flexion at the joint **below** the stabilizing hand'],
            ['**Lateral recumbent sidebending**', 'Knees flexed against your caudad thigh; grasp the **ankles** as the long lever', '**Lift the ankles** to sidebend; cephalad thumb on the SP pushes **down** as a wedge to accentuate SB at that level'],
            ['**Prone rotation/sidebending**', 'Cephalad hand grasps the **L5 SP** (index/middle finger and thumb); caudad hand across the **sacrum and SI joints**', 'Translate the **pelvis laterally**, alternating directions, gently and repetitively → SB + rotation at the joint **below** the cephalad hand, and a wave through spine and pelvis; work up one segment at a time'],
          ],
          caption: 'Disengage and re-engage the barrier rhythmically; move the stabilizing hand segment by segment; reassess.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lecture practice question',
          items: [
            'Lateral recumbent lumbar flexion: the cephalad hand **stabilizes L3** while the legs are brought cephalad. Which joint is treated?',
            'Answer: **L3–L4**. Stabilizing the vertebra above and flexing from below moves the **next vertebra down** relative to L3.',
          ],
        },
        { type: 'slide', n: 42, caption: 'Lateral recumbent lumbar flexion: knees brought cephalad against the physician\'s thigh.', identify: ['Fingers stabilizing the superior vertebra', 'Knees as the long lever'] },
        { type: 'slide', n: 43, caption: 'Lateral recumbent lumbar sidebending: ankles lifted as the long lever.', identify: ['Knees resting on the physician\'s thigh', 'Thumb on the SP pushing down'] },
        { type: 'slide', n: 46, caption: 'Prone lumbar rotation/sidebending: pelvis translated laterally under a fixed SP.', identify: ['Cephalad hand on the L5 spinous process', 'Caudad hand across the sacrum and SI joints'] },
      ],
    },

    {
      id: 'cervical',
      title: 'Cervical articulatory techniques (supine)',
      nodes: [
        {
          type: 'table',
          head: ['Technique (Dx)', 'Contact', 'Motion', 'Goal'],
          rows: [
            ['**Flexion** (extension SD, flexion restricted)', '**Forearms crossed** under the head, **palms on the opposite shoulders**', 'Lean in and lift the head with your forearms to the barrier, **starting at OA and working down**; release; repeat', 'Increase flexion'],
            ['**Extension** (flexion SD, extension restricted)', '**Pads of the long/ring fingers** on the **posterior articular pillars** bilaterally (fulcrum)', 'Push **anteriorly** (anterior translation) to extend that segment; release; repeat; move to the next vertebra. Head need not be off the table', 'Gap the **ALL** and **anterior facet joints**'],
            ['**Rotation**', 'Forearm under the **zygoma**, fingers at the mandible; other hand on the occiput; edge of the **proximal/middle phalanx** against the **posterior** pillar', 'Rotate **into the restriction**; spring into the segmental barrier; **start at the top** and work down', 'Gap the zygapophyseal joints. **Don\'t pull on the mandible**'],
            ['**Sidebending**', 'Pad of the **middle phalanx** against the **lateral** pillar **on the side of restricted motion**; other palm stabilizes the posterolateral head (**don\'t flex** the neck)', '**Lateral translation** over the finger induces SB into the barrier', 'Gap the lateral zygapophyseal joint'],
          ],
          caption: 'All: release, repeat in a slow rhythmic springing fashion, shift the fulcrum level by level, reevaluate. You may treat both sides when indicated. **Vertebral artery test first** before any extension.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Cervical sidebending example',
          text: 'Left SB easy, **right SB restricted**: finger on the **right** lateral pillar at that level and translate the neck **to the left** over it, which sidebends it **right** (translation away from the side you sidebend toward).',
        },
        { type: 'slide', n: 48, caption: 'Cervical flexion: forearms crossed under the head, palms on the opposite shoulders.', identify: ['Crossed forearms under the occiput', 'Palms on the anterior shoulders'] },
        { type: 'slide', n: 50, caption: 'Cervical extension: finger pads on the articular pillars translate the segment anteriorly.', identify: ['Long/ring finger pads on the pillars', 'Anterior translation'] },
        { type: 'slide', n: 52, caption: 'Cervical rotation: forearm under the zygoma; phalanx edge against the posterior pillar.', identify: ['Forearm under the cheek, fingers at the mandible', 'Hand on the occiput', 'Phalanx against the posterior pillar'] },
      ],
    },

    {
      id: 'clinical',
      title: 'How COMLEX tests this',
      nodes: [
        {
          type: 'list',
          items: [
            'Pick ART for the **elderly, frail, postoperative, ICU** patient or **infant**, or anyone who **can\'t follow instructions** (they can\'t do MET).',
            'Recognize contraindications: **osteoporosis + new pain after a fall** → image first; **cervical extension with VBI symptoms** → don\'t.',
            'Know **which joint** a technique treats from where the fulcrum sits.',
            'Translation direction ↔ motion: right translation = **left** sidebending.',
            'Rib raising (a regional ART) for **postoperative ileus** or **pneumonia** to normalize sympathetic tone.',
            { text: 'ART vs HVLA: ART = **low velocity, moderate-to-high amplitude, repetitive**; HVLA = **high velocity, low amplitude, single thrust**.', beyondLecture: true },
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Articulatory technique is best described as:',
      choices: [
        { text: 'Indirect, active', why: 'ART goes into the barrier and the patient stays passive.' },
        { text: 'Direct, passive, with repetitive rhythmic springing into the barrier', why: 'Correct.' },
        { text: 'Direct, active, with isometric contraction', why: 'That is muscle energy.' },
        { text: 'High velocity, low amplitude thrust', why: 'HVLA.' },
        { text: 'Indirect, positional with a 90-second hold', why: 'Counterstrain.' },
      ],
      answer: 1,
      explanation: 'ART: **direct, passive**, slow rhythmic oscillatory springing with "on-off" pressure, increasing range slightly each repetition.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which is an absolute contraindication to articulatory treatment of a region?',
      choices: [
        { text: 'Severe osteoporosis', why: 'Relative.' },
        { text: 'Acute gout', why: 'Relative.' },
        { text: 'Osteomyelitis in the region', why: 'Correct: infection is absolute.' },
        { text: 'Acute moderate sprain', why: 'Relative.' },
        { text: 'Acute disc bulge', why: 'Relative.' },
      ],
      answer: 2,
      explanation: 'Absolute: **fracture/dislocation/instability, neurologic entrapment, serious vascular compromise, malignancy/TB, infection, bleeding disorders**.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Extension articulatory technique is specifically contraindicated (relative) in which condition?',
      choices: [
        { text: 'Facet arthritis', why: 'Correct: extension loads the facets.' },
        { text: 'Lymphatic congestion', why: 'An indication.' },
        { text: 'Infancy', why: 'ART is well tolerated.' },
        { text: 'Postoperative state', why: 'An indication.' },
        { text: 'Muscle hypertonicity', why: 'An indication.' },
      ],
      answer: 0,
      explanation: '"Extension technique is contraindicated in **facet arthritis**." Extension closes and compresses the facets.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'In the vertebral artery test, rotating the extended head to the right primarily tests:',
      choices: [
        { text: 'The right vertebral artery', why: 'Rotation stresses the contralateral artery.' },
        { text: 'The left vertebral artery', why: 'Correct.' },
        { text: 'The right carotid artery', why: 'No.' },
        { text: 'The basilar artery directly', why: 'Indirectly at most.' },
        { text: 'The left subclavian vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Extend, rotate, hold ~10 s. **Right rotation tests the LEFT VA.** Stop with dizziness or near-syncope.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Anterior translation of the seated patient\'s trunk produces which spinal motion?',
      choices: [
        { text: 'Flexion', why: 'Posterior translation.' },
        { text: 'Extension', why: 'Correct.' },
        { text: 'Sidebending', why: 'Lateral translation.' },
        { text: 'Rotation', why: 'No translation.' },
        { text: 'Nothing', why: 'It does create motion.' },
      ],
      answer: 1,
      explanation: '**Anterior → extension; posterior → flexion; lateral right → SB left; rotation = no translation.**',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Translating the thoracic spine from left to right produces:',
      choices: [
        { text: 'Right sidebending', why: 'Opposite.' },
        { text: 'Left sidebending', why: 'Correct.' },
        { text: 'Left rotation only', why: 'Not by itself.' },
        { text: 'Flexion', why: 'No.' },
        { text: 'Extension', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pushing the spine to the right makes it convex right = **left sidebending**.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'For seated thoracic extension articulatory treatment of a flexion SD at T8, where is the short-lever fulcrum placed?',
      choices: [
        { text: 'On the T9 spinous process', why: 'That is the flexion technique placement.' },
        { text: 'On the T8 spinous process (the dysfunctional vertebra)', why: 'Correct.' },
        { text: 'On the T7 transverse process', why: 'No.' },
        { text: 'On the sternum', why: 'No.' },
        { text: 'It doesn\'t matter', why: 'Placement localizes the motion.' },
      ],
      answer: 1,
      explanation: 'Extension: fulcrum **ON** the SP of the dysfunctional vertebra. Flexion: fulcrum on the SP **below**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which describes a long lever in articulatory technique?',
      choices: [
        { text: 'Your thumb on the SP, using large force', why: 'That is the short lever.' },
        { text: 'The patient\'s trunk moved through their arms, needing small force', why: 'Correct.' },
        { text: 'A thrust through the TP', why: 'HVLA.' },
        { text: 'A held position for 90 s', why: 'Counterstrain.' },
        { text: 'An isometric contraction', why: 'MET.' },
      ],
      answer: 1,
      explanation: '**Long lever = small force** (patient\'s body as the lever); **short lever = large force** (your hand as the fulcrum over the region).',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'When evaluating seated thoracic regional ROM, where is the monitoring finger placed?',
      choices: [
        { text: 'T1', why: 'For cervical ROM.' },
        { text: 'L1', why: 'Correct: one below the bottom of the region (T12).' },
        { text: 'S1', why: 'For lumbar.' },
        { text: 'T7', why: 'Mid-region.' },
        { text: 'C7', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Monitor **T1 for cervical, L1 for thoracic, S1 for lumbar**; move only until motion reaches the finger.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Approximately what fraction of cervical rotation occurs at the AA joint?',
      choices: [
        { text: '10%', why: 'Too low.' },
        { text: '25%', why: 'Too low.' },
        { text: '50%', why: 'Correct.' },
        { text: '75%', why: 'Too high.' },
        { text: '90%', why: 'Too high.' },
      ],
      answer: 2,
      explanation: '~50% of cervical **rotation at AA**; ~50% of cervical **flexion/extension at OA**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In supine cervical sidebending articulatory treatment of restricted right sidebending, where is the treating finger placed?',
      choices: [
        { text: 'Left lateral pillar', why: 'The fulcrum goes on the restricted side.' },
        { text: 'Right lateral pillar of the restricted segment', why: 'Correct.' },
        { text: 'Posterior pillar for rotation', why: 'Rotation contact.' },
        { text: 'Under the occiput only', why: 'Doesn\'t localize SB.' },
        { text: 'On the mandible', why: 'Never pull on the mandible.' },
      ],
      answer: 1,
      explanation: 'Middle phalanx pad on the **lateral pillar on the side of restricted motion**; lateral translation over it sidebends toward that side.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'What is the axis and plane for spinal sidebending?',
      choices: [
        { text: 'Transverse axis, sagittal plane', why: 'Flexion/extension.' },
        { text: 'Vertical axis, transverse plane', why: 'Rotation.' },
        { text: 'AP axis, coronal plane', why: 'Correct.' },
        { text: 'AP axis, sagittal plane', why: 'Mismatched.' },
        { text: 'Transverse axis, coronal plane', why: 'Mismatched.' },
      ],
      answer: 2,
      explanation: 'SB: **AP (medial) axis, coronal plane**. F/E: transverse axis, sagittal plane. Rotation: vertical axis, transverse plane.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'An 82-year-old woman in the ICU 2 days after hip surgery has thoracic stiffness and poor inspiratory effort. She is drowsy and can\'t reliably follow commands. BP 128/70, HR 88, SpO2 93% on 2 L. Which technique type is most appropriate?',
      choices: [
        { text: 'Muscle energy of the thoracic spine', why: 'Requires patient cooperation.' },
        { text: 'Articulatory technique such as rib raising', why: 'Correct: passive and well tolerated in the critically ill.' },
        { text: 'HVLA to the thoracic spine', why: 'Poor choice in a frail postoperative patient.' },
        { text: 'No OMT in the ICU', why: 'ART is specifically well tolerated.' },
        { text: 'Seated thoracic extension ART', why: 'She can\'t sit safely.' },
      ],
      answer: 1,
      explanation: 'ART is **passive** and well tolerated in **critically ill, postoperative, frail** patients and those who can\'t follow instructions; rib raising also supports respiration and sympathetic balance.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 74-year-old woman with severe osteoporosis slipped in her kitchen yesterday and now has focal tenderness over T9. She requests "a back adjustment." What should you do first?',
      choices: [
        { text: 'HVLA, since it uses low amplitude', why: 'Contraindicated until fracture is excluded.' },
        { text: 'Gentle articulatory springing to see if it is fractured', why: 'Never "spring to diagnose."' },
        { text: 'Obtain appropriate imaging/evaluation for fracture before treating the region', why: 'Correct (lecture practice question).' },
        { text: 'Use greater force because the endpoint feels firm', why: 'Dangerous.' },
        { text: 'Treat only her neck', why: 'Ignores the problem.' },
      ],
      answer: 2,
      explanation: 'Severe osteoporosis (relative) + focal tenderness after a fall = possible **compression fracture** (absolute). Evaluate first.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 58-year-old woman develops dizziness and blurred vision while the physician holds her extended neck rotated to the left during the vertebral artery test. What is the correct response?',
      choices: [
        { text: 'Continue the test for the full 10 seconds', why: 'Stop immediately.' },
        { text: 'Stop immediately and avoid cervical extension techniques; evaluate for vertebrobasilar insufficiency', why: 'Correct.' },
        { text: 'Proceed with cervical extension ART but more slowly', why: 'No.' },
        { text: 'Repeat to the left to confirm', why: 'Unsafe.' },
        { text: 'Switch to HVLA', why: 'Worse.' },
      ],
      answer: 1,
      explanation: 'Symptoms with extension + left rotation implicate the **right** VA. Stop and don\'t perform cervical extension techniques.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old man has low back stiffness. Lateral recumbent, the physician stabilizes the L4 spinous process with the cephalad hand and brings the flexed knees cephalad repeatedly. Which segment receives the flexion?',
      choices: [
        { text: 'L3–L4', why: 'Above the stabilizing hand.' },
        { text: 'L4–L5', why: 'Correct: the joint below the stabilized vertebra.' },
        { text: 'L5–S1 only', why: 'The focus is L4–5.' },
        { text: 'T12–L1', why: 'No.' },
        { text: 'All lumbar segments equally', why: 'The fulcrum localizes.' },
      ],
      answer: 1,
      explanation: 'Stabilize the **superior** vertebra; flexing from below moves the inferior one: **L4 stabilized → L4–L5** (lecture: L3 → L3–L4).',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 35-year-old office worker has upper-thoracic stiffness. Seated ROM shows T5–T7 resist flexion (extension SD). Which setup is correct?',
      choices: [
        { text: 'Physician at the side, lifting the arms and translating anteriorly with a fulcrum on T7', why: 'That produces extension.' },
        { text: 'Physician behind/beside with axilla on one shoulder and hand on the other; short-lever hand on the SP below the involved vertebra; translate posteriorly and spring', why: 'Correct.' },
        { text: 'Bend the patient far forward at the waist', why: 'Lecture warns against bending the patient forward.' },
        { text: 'Lateral recumbent with knees brought cephalad', why: 'Lumbar technique.' },
        { text: 'Patient contracts into extension for 3–5 s', why: 'MET, not ART.' },
      ],
      answer: 1,
      explanation: 'Flexion ART: **posterior translation**, fulcrum on the SP **below** (stabilizes below, flexes above), spring without returning to rest; move segment by segment.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 68-year-old with lumbar facet arthropathy on imaging has stiff lumbar extension and pain worse with standing and leaning back. Which articulatory choice is least appropriate?',
      choices: [
        { text: 'Lateral recumbent lumbar flexion', why: 'Acceptable.' },
        { text: 'Prone lumbar rotation/sidebending', why: 'Acceptable if tolerated.' },
        { text: 'Seated lumbar extension articulatory technique', why: 'Correct: extension technique is contraindicated in facet arthritis.' },
        { text: 'Soft tissue to the paraspinals', why: 'Acceptable.' },
        { text: 'Lateral recumbent sidebending', why: 'Acceptable.' },
      ],
      answer: 2,
      explanation: 'Lecture relative contraindication: **extension technique in facet arthritis**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 29-year-old has a C4 rotation restriction to the right. During supine rotation articulatory treatment, which error should be avoided?',
      choices: [
        { text: 'Supporting the head with the forearm under the zygoma', why: 'Correct technique.' },
        { text: 'Pulling on the mandible to rotate the head', why: 'Correct answer: the lecture says don\'t pull on the mandible.' },
        { text: 'Using the edge of the phalanx against the posterior pillar', why: 'Correct technique.' },
        { text: 'Rotating into the restriction', why: 'Correct technique.' },
        { text: 'Starting at the top and working down', why: 'Correct technique.' },
      ],
      answer: 1,
      explanation: 'Cervical rotation ART: forearm under the zygoma, fingers at the mandible for support only; **do not pull on the mandible**.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 15-month-old with a recent upper respiratory infection is brought for OMT for "chest tightness." Which technique class best fits a patient this age?',
      choices: [
        { text: 'Muscle energy', why: 'Requires following commands.' },
        { text: 'HVLA', why: 'Inappropriate.' },
        { text: 'Articulatory/gentle passive techniques', why: 'Correct: ART works in patients unable to cooperate verbally.' },
        { text: 'Isolytic lengthening', why: 'No.' },
        { text: 'No OMT ever under age 2', why: 'Not true.' },
      ],
      answer: 2,
      explanation: 'ART "may be used with **infants or very young** patients or those unable to cooperate with verbal instructions" and helps lymphatic congestion.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 52-year-old has acute low back pain with leg weakness and a positive straight-leg raise; MRI shows an acute disc extrusion at L4–L5. Which statement about lumbar articulatory treatment is best?',
      choices: [
        { text: 'It is ideal because it is passive', why: 'A ruptured/acute disc is a contraindication.' },
        { text: 'A ruptured or acutely bulging disc is a contraindication to lumbar ART', why: 'Correct.' },
        { text: 'Use extension ART to push the disc back', why: 'No.' },
        { text: 'Use maximal-force springing', why: 'Never.' },
        { text: 'Only cervical ART is contraindicated', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture lists **ruptured vertebral disc or acute disc bulge** among the contraindications (relative); with neuro deficit, also neurologic entrapment.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'During seated sidebending ART, the physician\'s axilla is on the patient\'s left shoulder and the right hand on the right shoulder. The physician translates the shoulders to the right. Which way does the thoracic spine sidebend?',
      choices: [
        { text: 'Right', why: 'Translation right makes SB left.' },
        { text: 'Left (toward the physician)', why: 'Correct.' },
        { text: 'It flexes', why: 'No.' },
        { text: 'It rotates right only', why: 'No.' },
        { text: 'No motion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sidebend **toward you** by translating the shoulders **away**: translate right → **SB left**.',
      omm: true,
    },
  ],
}
