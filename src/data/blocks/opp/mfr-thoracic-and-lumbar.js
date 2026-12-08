// Source: OPP/F26 MFR- Thoracic and Lumbar  (3).pptx — Eng Huu, DO (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const flowSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Myofascial release sequence with respiratory cooperation">
<style>
.mf-t{fill:var(--ink);font-size:12px;font-weight:700}
.mf-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="mfA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<g fill="var(--fill2)" stroke="var(--line)" stroke-width="1.5">
<rect x="10" y="30" width="150" height="70" rx="10"/>
<rect x="180" y="30" width="150" height="70" rx="10"/>
<rect x="350" y="30" width="150" height="70" rx="10"/>
<rect x="520" y="30" width="150" height="70" rx="10"/>
<rect x="520" y="180" width="150" height="80" rx="10"/>
<rect x="350" y="180" width="150" height="80" rx="10"/>
<rect x="180" y="180" width="150" height="80" rx="10"/>
</g>
<text class="mf-t" x="85" y="56" text-anchor="middle">1. Contact</text>
<text class="mf-s" x="85" y="74" text-anchor="middle">layer by layer to the</text>
<text class="mf-s" x="85" y="88" text-anchor="middle">fascial level; no skin slide</text>
<text class="mf-t" x="255" y="56" text-anchor="middle">2. Test 3 planes</text>
<text class="mf-s" x="255" y="74" text-anchor="middle">sup/inf · L/R ·</text>
<text class="mf-s" x="255" y="88" text-anchor="middle">clockwise/counter</text>
<text class="mf-t" x="425" y="56" text-anchor="middle">3. Stack</text>
<text class="mf-s" x="425" y="74" text-anchor="middle">all 3 toward EASE (indirect)</text>
<text class="mf-s" x="425" y="88" text-anchor="middle">or BIND (direct); hold</text>
<text class="mf-t" x="595" y="56" text-anchor="middle">4. Respiration</text>
<text class="mf-s" x="595" y="74" text-anchor="middle">find the phase that</text>
<text class="mf-s" x="595" y="88" text-anchor="middle">eases (ind) / binds (dir)</text>
<text class="mf-t" x="595" y="206" text-anchor="middle">5. Hold breath</text>
<text class="mf-s" x="595" y="224" text-anchor="middle">in that phase until</text>
<text class="mf-s" x="595" y="238" text-anchor="middle">air hunger (or 2–3 cycles)</text>
<text class="mf-t" x="425" y="206" text-anchor="middle">6. Follow release</text>
<text class="mf-s" x="425" y="224" text-anchor="middle">until texture changes;</text>
<text class="mf-s" x="425" y="238" text-anchor="middle">often felt just before</text>
<text class="mf-s" x="425" y="252" text-anchor="middle">the next breath</text>
<text class="mf-t" x="255" y="206" text-anchor="middle">7. Neutral + retest</text>
<text class="mf-s" x="255" y="224" text-anchor="middle">return tissues to neutral;</text>
<text class="mf-s" x="255" y="238" text-anchor="middle">retest all 3 planes</text>
<g stroke="var(--ink)" stroke-width="1.8" marker-end="url(#mfA)">
<line x1="160" y1="65" x2="178" y2="65"/>
<line x1="330" y1="65" x2="348" y2="65"/>
<line x1="500" y1="65" x2="518" y2="65"/>
<line x1="595" y1="100" x2="595" y2="178"/>
<line x1="520" y1="220" x2="502" y2="220"/>
<line x1="350" y1="220" x2="332" y2="220"/>
</g>
<text class="mf-s" x="10" y="292">Optional advanced step: follow the tissue to each new barrier as it releases = "unwinding."</text>
</svg>`

export default {
  summary: [
    'Every MFR technique follows the same sequence: **contact at the fascial level (don\'t slide on skin) → test ease/bind in 3 planes → stack all 3 → respiratory cooperation → hold until air hunger → follow the release → return to neutral → retest**. Indirect = stack toward **ease** and hold the breath phase that **eases**; direct = toward **bind** and the phase that **binds**.',
    '**Prone thoracolumbar MFR:** stand at the hip facing cephalad (**dominant eye closest** to the patient); hands spread at the **thoracolumbar junction**, thumbs cephalad beside the SPs, covering posteroinferior ribs, trunk rotators and diaphragm. Planes: **superior/inferior, left/right, clockwise/counterclockwise**.',
    '**Supine upper thoracic MFR:** seated at the head; one hand **under** the upper thoracic SPs with fingers spread onto the ribs, the other on the upper anterior chest. **Gently compress** to engage the thoracic cage. Release is often palpable **just before the next breath**.',
    '**Seated thoracic inlet (outlet) MFR** increases **lymphatic return**. Thumbs posterior toward **C7–T1**; 3rd and 4th fingers over the **clavicle**; 2nd finger toward the **SC joint**; 5th toward the **AC joint**; palms on the trapezius and levator scapulae. Planes: **anterior/posterior, lateral translation/sidebending, rotation**.',
    '**Sibson\'s fascia (suprapleural membrane)** = a dome-like "diaphragm" over the thoracic inlet and lung apex, from the **TP of C7** to the **inner border of the 1st rib** and costal cartilage; blends with the endothoracic fascia and parietal pleura; often reinforced by **scalenus minimus**. Questions on it **will be on the exam**.',
  ],

  sections: [
    {
      id: 'general',
      title: 'General regional evaluation and MFR sequence',
      nodes: [
        {
          type: 'list',
          title: 'Verbalize and demonstrate a general regional evaluation (lab)',
          ordered: true,
          items: [
            'Observe the area for changes, lesions or abnormalities.',
            'Observe general **asymmetries** (pay attention to landmarks).',
            '**Temperature** evaluation of the region.',
            'Assess for **skin drag**.',
            'Evaluate **active ROM**, monitoring **T1** for the cervical spine, **L1** for the thoracic spine and **S1** for the lumbar spine.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          text: '**Do NOT purposely drag pressure across the skin to elicit a red reflex.** If a red reflex appears while you examine an area of significant dysfunction, note it, but don\'t provoke it.',
        },
        { type: 'svg', title: 'MFR sequence with respiratory cooperation', svg: flowSvg },
        {
          type: 'table',
          title: 'Respiratory cooperation: which phase to hold',
          head: ['', 'Direct MFR', 'Indirect MFR'],
          rows: [
            ['Stack toward', '**Bind** (restriction)', '**Ease**'],
            ['Hold the breath phase that', '**Increases** tissue tension (binds)', '**Decreases** tissue tension (eases)'],
            ['How long', 'Until **air hunger** (or 2–3 cycles)', 'Until **air hunger** (or 2–3 cycles)'],
          ],
        },
        {
          type: 'list',
          title: 'Same indications and contraindications as the Principles of MFR block',
          items: [
            'Indications: screening for restriction and TTA; reduce muscle and fascial tension; stretch fibrotic structures; improve ROM, local and distal circulation, **venous and lymphatic drainage**, immune response; potentiate other techniques.',
            '**Absolute:** no consent/cooperation, can\'t position, can\'t respond (severe illness). **Relative:** acute strain/sprain, fracture/dislocation, neurologic or vascular compromise, osteoporosis/osteopenia, **malignancy in the region**, infection (osteomyelitis).',
          ],
        },
      ],
    },

    {
      id: 'thoracolumbar',
      title: 'Prone thoracolumbar MFR',
      nodes: [
        { type: 'slide', n: 9, caption: 'Thoracolumbar fascia.', identify: ['Posterior layer over the erector spinae', 'Attachment to the lumbar spinous processes and iliac crest'] },
        {
          type: 'list',
          ordered: true,
          items: [
            'Look at and observe the thoracolumbar tissue.',
            'Patient **prone**, arms off the sides or beside the body; head turned to the more comfortable side.',
            'Stand **beside the patient\'s hip**, facing **cephalad**, feet shoulder-width apart and one foot in front; **dominant eye closest to the patient**.',
            'Place hands at the **thoracolumbar junction**, covering the **posteroinferior ribs, trunk rotators and diaphragm**. Hands widely open, **thumbs pointed cephalad** along either side of the spinous processes; the rest of each hand spreads over the upper lumbar area.',
            'Assess ease/bind in **3 directions**: **superior/inferior, left/right, clockwise/counterclockwise**. **Do not slide on the skin.**',
            '**Stack** all three in the direction of ease (indirect) or bind (direct).',
            'Respiratory cooperation: hold the phase that eases/binds until **air hunger**.',
            'Follow until release or tissue texture change; return to neutral; **retest**.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Hand placement at the thoracolumbar junction.', identify: ['Thumbs cephalad beside the spinous processes', 'Hands over posteroinferior ribs and upper lumbar area'] },
        { type: 'slide', n: 13, caption: 'Testing the three planes of fascial motion.', identify: ['Superior/inferior', 'Left/right', 'Clockwise/counterclockwise'] },
        { type: 'slide', n: 14, caption: 'Direction-by-direction hand movements.', identify: ['Superior, inferior, left, right, counterclockwise, clockwise'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Left/right with two hands',
          text: 'Moving the tissue **right** = left hand moves **medial**, right hand moves **lateral**. Moving it **left** = left hand **lateral**, right hand **medial**.',
        },
      ],
    },

    {
      id: 'upper-thoracic',
      title: 'Supine upper thoracic MFR',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Patient **supine**, arms beside the body; you sit at the head in a balanced posture, neck, shoulders and hands relaxed.',
            'Place **one hand underneath** the patient on the **upper thoracic spinous processes**, fingers spread slightly onto the ribs on each side. Your arm sits slightly to one side of the head and neck (keep the patient\'s head **neutral**).',
            'The other hand rests on the **upper anterior chest** (sternum/upper ribs).',
            'Palpate the layers **between your hands**; to engage the thoracic cage, **gently compress** your hands together.',
            'Assess ease/bind in **3 directions** with both hands (sup/inf, L/R, CW/CCW); **stack** and hold.',
            'Respiratory cooperation: hold the phase that eases/binds until **air hunger or 2–3 cycles**.',
            'Follow until release (release of tension, progressive relaxation) or tissue change. **Release is often palpable just before a breath is taken.**',
            '**Retest** in 3 directions.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Supine upper thoracic MFR: one hand underneath on the upper thoracic SPs.', identify: ['Posterior hand under the upper thoracic spine', 'Anterior hand on the upper chest'] },
        { type: 'slide', n: 17, caption: 'Engaging the thoracic cage between both hands.', identify: ['Gentle compression between anterior and posterior hands'] },
      ],
    },

    {
      id: 'inlet',
      title: 'Thoracic inlet, Sibson\'s fascia and seated thoracic inlet MFR',
      nodes: [
        {
          type: 'callout',
          variant: 'boards',
          title: 'Sibson\'s fascia (exam topic, per the lecture)',
          items: [
            'Also called the **suprapleural membrane** (membrana suprapleuralis). The lecture also calls it "deep cervical fascia." Most anatomy texts describe it as a thickening of the **endothoracic fascia**, which is not one of the deep cervical fascia layers.',
            'Acts like a **diaphragm across the thoracic inlet**, a dome over the **apex of the lung**.',
            '**Origin: transverse process of C7. Insertion: inner border of the 1st rib and costal cartilage.**',
            'Blends with the thickened **endothoracic fascia** at its periphery and with the **parietal pleura**; often reinforced by **scalenus minimus**.',
            'Three superficial bands from the scalene prevertebral fascia strengthen it, all inserting on the 1st rib: **vertebromembranous** (C7, T1), **transversomembranous** (C7), **costomembranous** (neck of the 1st rib).',
            'Boundaries: posterolaterally the vertebral column, **1st rib**, levator scapulae and **scalenus medius**; medially the superior mediastinal structures; anteriorly **scalenus anterior** and **SCM**.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Sibson\'s fascia over the apex of the lung.', identify: ['Sibson\'s fascia (dome of pleura)', 'Brachiocephalic artery and vein', 'Trachea'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the thoracic inlet matters for lymph',
          beyondLecture: true,
          items: [
            'All lymph returns to the venous system at the **venous angles** (junction of internal jugular and subclavian veins) **within the thoracic inlet**. The **thoracic duct** drains on the **left**; the **right lymphatic duct** on the right.',
            'Restriction of the inlet fascia, **1st rib, clavicle or upper thoracics** can narrow this outflow. "**Open the inlet first**" is the rule before any lymphatic pump.',
            'The thoracic inlet is bounded by **T1, the 1st ribs and the manubrium**.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Head and neck lymphatics draining toward the thoracic inlet.', identify: ['Deep cervical nodes along the internal jugular vein', 'Venous angle'] },
        {
          type: 'list',
          title: 'Seated thoracic inlet ("outlet") MFR: increase lymphatic return',
          ordered: true,
          items: [
            'Patient **seated**; you stand **directly behind**, patient slightly lower so your hands rest comfortably on the shoulders.',
            '**Thumbs posterior**, tips pointing toward the **spinous processes of C7 and T1**.',
            'Anteriorly, the **3rd and 4th fingers overlie the clavicle**.',
            'The **2nd finger** points toward the **sternoclavicular joint**.',
            'The **5th finger** points laterally toward the **acromioclavicular joint**.',
            'Relax the hands so the **palms** contact the tops of the shoulders over **trapezius and levator scapulae**. This handhold captures the whole inlet and Sibson\'s fascia through its bony anchors.',
            'Palpate fascial layers; assess ease/bind in **three planes**: **anterior/posterior**, **lateral translation/sidebending**, **clockwise/counterclockwise (rotate right/left)**.',
            'Respiratory cooperation (hold the phase that eases/binds until air hunger); follow the release; return to neutral; **retest**.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Seated thoracic inlet hand hold, numbered by finger.', identify: ['Thumbs toward C7–T1', '3rd and 4th fingers on the clavicle', '2nd finger toward the SC joint, 5th toward the AC joint'] },
        { type: 'slide', n: 27, caption: 'Thoracic inlet motion testing.', identify: ['Anterior / posterior', 'Translate left / right', 'Rotation right / left'] },
        {
          type: 'list',
          title: 'Optional: advancing MFR ("unwinding")',
          items: [
            'Follow the tissues to each **new barrier** as releases occur. This is called **unwinding**.',
            'You can have the patient take several deep breaths while you follow the fascia; respiratory cooperation isn\'t required but makes releases easier for beginners to feel.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: 'The lab objectives also list **SI joint decompression** and **prone lumbosacral MFR**. They are covered in the **MFR: Lumbosacral** lecture.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'During indirect MFR with respiratory cooperation, which breath phase should the patient hold?',
      choices: [
        { text: 'The phase that increases tissue tension', why: 'Direct MFR.' },
        { text: 'The phase that decreases tissue tension (eases)', why: 'Correct.' },
        { text: 'Always full inhalation', why: 'Depends on what eases.' },
        { text: 'Always full exhalation', why: 'Depends on what eases.' },
        { text: 'No breath hold is ever used', why: 'It is used until air hunger.' },
      ],
      answer: 1,
      explanation: 'Indirect → the phase that **eases**; direct → the phase that **binds**. Hold until **air hunger**.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Sibson\'s fascia originates from which structure?',
      choices: [
        { text: 'Spinous process of T1', why: 'No.' },
        { text: 'Transverse process of C7', why: 'Correct.' },
        { text: 'Manubrium', why: 'No.' },
        { text: 'Clavicle', why: 'No.' },
        { text: 'First thoracic vertebral body', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sibson\'s fascia: **TP of C7 → inner border of the 1st rib** and costal cartilage.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Sibson\'s fascia inserts on:',
      choices: [
        { text: 'The outer surface of the 2nd rib', why: 'No.' },
        { text: 'The inner border of the 1st rib and costal cartilage', why: 'Correct.' },
        { text: 'The coracoid process', why: 'No.' },
        { text: 'The mastoid process', why: 'No.' },
        { text: 'The sternal angle', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Insertion: **inner border of the 1st rib** and costal cartilage.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'Which muscle often reinforces Sibson\'s fascia?',
      choices: [
        { text: 'Scalenus anterior', why: 'An anterior boundary, not the reinforcer.' },
        { text: 'Scalenus minimus', why: 'Correct.' },
        { text: 'Levator scapulae', why: 'A boundary.' },
        { text: 'Sternocleidomastoid', why: 'A boundary.' },
        { text: 'Subclavius', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Often reinforced by **scalenus minimus**; blends with the endothoracic fascia and parietal pleura.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'In prone thoracolumbar MFR, where does the physician stand?',
      choices: [
        { text: 'At the head of the table facing caudad', why: 'No.' },
        { text: 'Beside the patient\'s hip facing cephalad, dominant eye closest to the patient', why: 'Correct.' },
        { text: 'At the foot of the table', why: 'No.' },
        { text: 'On the patient\'s non-dominant side', why: 'Not the rule.' },
        { text: 'Seated behind the patient', why: 'That is the seated inlet technique.' },
      ],
      answer: 1,
      explanation: 'Beside the **hip**, facing **cephalad**, **dominant eye** closest.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'In the seated thoracic inlet MFR handhold, where do the thumbs point?',
      choices: [
        { text: 'Toward the SC joints', why: '2nd finger.' },
        { text: 'Toward the spinous processes of C7 and T1', why: 'Correct.' },
        { text: 'Toward the AC joints', why: '5th finger.' },
        { text: 'Along the clavicles', why: '3rd and 4th fingers.' },
        { text: 'Toward the occiput', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Thumbs** posterior toward **C7–T1**; 3rd/4th on the clavicle; 2nd → SC joint; 5th → AC joint.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'What is the primary goal of seated thoracic inlet (outlet) MFR per the lecture?',
      choices: [
        { text: 'Increase lymphatic return through the thoracic inlet', why: 'Correct.' },
        { text: 'Reduce a rib fracture', why: 'Contraindicated.' },
        { text: 'Correct a type II lumbar dysfunction', why: 'Wrong region.' },
        { text: 'Strengthen the scalenes', why: 'No.' },
        { text: 'Increase sympathetic tone', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The goal is to promote **increased lymphatic flow** through the inlet.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'During active ROM evaluation per the lab objectives, which segment is monitored for thoracic spine motion?',
      choices: [
        { text: 'T1', why: 'Monitored for the cervical spine.' },
        { text: 'L1', why: 'Correct.' },
        { text: 'S1', why: 'Monitored for the lumbar spine.' },
        { text: 'T12', why: 'Not stated.' },
        { text: 'C7', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Monitor **T1** (cervical), **L1** (thoracic), **S1** (lumbar).',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'What three planes are tested in thoracolumbar and upper thoracic MFR?',
      choices: [
        { text: 'Flexion/extension, rotation, sidebending', why: 'Segmental mechanics wording.' },
        { text: 'Superior/inferior, left/right, clockwise/counterclockwise', why: 'Correct.' },
        { text: 'Anterior/posterior only', why: 'Incomplete.' },
        { text: 'Inhalation/exhalation, flexion, extension', why: 'No.' },
        { text: 'Abduction, adduction, circumduction', why: 'Extremity motions.' },
      ],
      answer: 1,
      explanation: 'Superior/inferior, left/right, clockwise/counterclockwise. The inlet uses **A/P, translation/sidebending, rotation**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Following tissues to each new barrier as releases occur is called:',
      choices: [
        { text: 'Stacking', why: 'Combining three planes.' },
        { text: 'Unwinding', why: 'Correct.' },
        { text: 'Counterstrain', why: 'Different technique.' },
        { text: 'Rib raising', why: 'Different technique.' },
        { text: 'Red reflex', why: 'A skin finding.' },
      ],
      answer: 1,
      explanation: 'Following the release to new barriers = **unwinding** (optional, advanced).',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Which statement about the red reflex during the lab evaluation is correct?',
      choices: [
        { text: 'Drag pressure across the skin to provoke it every time', why: 'The lecture says explicitly not to.' },
        { text: 'Do not purposely provoke it; note it if it appears over significant dysfunction', why: 'Correct.' },
        { text: 'It is only seen in the lumbar region', why: 'No.' },
        { text: 'It means the patient has an infection', why: 'No.' },
        { text: 'It indicates a fracture', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **DO NOT purposely place pressure and drag on the skin** to elicit a red reflex.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'In supine upper thoracic MFR, when is fascial release often palpable?',
      choices: [
        { text: 'At peak inhalation', why: 'No.' },
        { text: 'Just before the next breath is taken', why: 'Correct.' },
        { text: 'Only after the patient stands', why: 'No.' },
        { text: 'Never; it is not palpable', why: 'It is.' },
        { text: 'During a cough', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: release is often palpable **just before breath is taken**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old woman has bilateral upper-extremity lymphedema and facial puffiness after a viral illness, with no DVT on ultrasound. BP 126/78 mm Hg, T 37.0 °C. Before any lymphatic pump, which technique should be done first, and why?',
      choices: [
        { text: 'Pedal pump; start distally', why: 'Open the outflow first.' },
        { text: 'Thoracic inlet MFR, to open the terminal lymphatic drainage at the venous angles', why: 'Correct.' },
        { text: 'Lumbar prone traction', why: 'Not relevant.' },
        { text: 'HVLA to T12', why: 'Not relevant.' },
        { text: 'No OMT; edema is a contraindication', why: 'Lymphatic OMT is indicated here.' },
      ],
      answer: 1,
      explanation: 'Lymph re-enters the veins in the **thoracic inlet**; **open the inlet first** so pumped lymph has somewhere to go.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'During prone thoracolumbar MFR, a student finds the tissue moves more freely superior, to the left and clockwise. She is doing an indirect technique. How should she position the tissue?',
      choices: [
        { text: 'Inferior, right, counterclockwise', why: 'That is the bind (direct).' },
        { text: 'Superior, left, clockwise, stacked and held', why: 'Correct.' },
        { text: 'Superior only', why: 'Stack all three.' },
        { text: 'Inferior, left, clockwise', why: 'Mixed.' },
        { text: 'No positioning; just apply pressure', why: 'Incomplete.' },
      ],
      answer: 1,
      explanation: 'Indirect = **stack toward ease** in all 3 planes and hold.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'The same student switches to direct MFR. The patient breathes, and tension under her hands increases on exhalation. What should she do?',
      choices: [
        { text: 'Have the patient hold full inhalation', why: 'That eases.' },
        { text: 'Have the patient hold exhalation (the binding phase) until air hunger', why: 'Correct.' },
        { text: 'Skip respiratory cooperation', why: 'Allowed but not the best answer.' },
        { text: 'Thrust at end exhalation', why: 'Not MFR.' },
        { text: 'Have the patient contract against resistance', why: 'MET.' },
      ],
      answer: 1,
      explanation: 'Direct MFR uses the phase that **binds** (increases tension), held until **air hunger**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 33-year-old has a Pancoast-type mass at the right lung apex on CT. A classmate asks which fascial structure overlies the apex and anchors to C7 and the first rib. What is it?',
      choices: [
        { text: 'Clavipectoral fascia', why: 'Anterior chest wall.' },
        { text: 'Sibson\'s fascia (suprapleural membrane)', why: 'Correct.' },
        { text: 'Thoracolumbar fascia', why: 'Back.' },
        { text: 'Investing layer of deep cervical fascia', why: 'Surrounds the neck.' },
        { text: 'Transversalis fascia', why: 'Abdominal wall.' },
      ],
      answer: 1,
      explanation: '**Sibson\'s fascia** domes over the **lung apex** from **C7 TP** to the **1st rib**. Pancoast tumors can invade through it to the brachial plexus and sympathetic chain (Horner, beyond lecture).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 40-year-old woman with upper thoracic and anterior chest wall tension is treated with supine upper thoracic MFR. Her history includes a right upper lobe malignancy under active treatment. What is the best action?',
      choices: [
        { text: 'Proceed with vigorous direct MFR over the region', why: 'Malignancy in the region is a relative contraindication.' },
        { text: 'Avoid treating directly over the region of malignancy; modify or treat elsewhere', why: 'Correct.' },
        { text: 'HVLA to the upper ribs', why: 'No.' },
        { text: 'Lymphatic pump over the tumor', why: 'Generally avoided.' },
        { text: 'MFR is absolutely contraindicated for her anywhere', why: 'Relative and regional.' },
      ],
      answer: 1,
      explanation: '**Malignancy in the region to be treated** is a **relative** contraindication: avoid that region or modify.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A student performing seated thoracic inlet MFR places her thumbs on the clavicles and her fingers behind the shoulders. Her attending corrects her. What is the correct handhold?',
      choices: [
        { text: 'Thumbs posterior toward C7–T1; 3rd/4th fingers on the clavicle; 2nd toward the SC joint; 5th toward the AC joint; palms on the trapezius', why: 'Correct.' },
        { text: 'Both hands on the sternum', why: 'No.' },
        { text: 'Thumbs on the mastoids', why: 'No.' },
        { text: 'Hands under the axillae', why: 'No.' },
        { text: 'One hand under the upper thoracic SPs', why: 'Supine upper thoracic MFR.' },
      ],
      answer: 0,
      explanation: 'The handhold captures the whole inlet and **Sibson\'s fascia** through its bony anchors.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 52-year-old man with pneumonia has an elevated, restricted right first rib, tension at the base of the neck, and fullness in the supraclavicular fossa. BP 132/84 mm Hg, T 38.0 °C, SpO2 94% on room air. Which technique most directly addresses lymphatic outflow?',
      choices: [
        { text: 'Seated thoracic inlet MFR (or a supine alternative if he can\'t sit)', why: 'Correct.' },
        { text: 'Lumbar counter leverage', why: 'Wrong region.' },
        { text: 'Prone pressure at L3', why: 'Wrong region.' },
        { text: 'HVLA to the sacrum', why: 'No.' },
        { text: 'No OMT with fever', why: 'Fever with pneumonia isn\'t an absolute contraindication; adjunctive lymphatic OMT is common.' },
      ],
      answer: 0,
      explanation: '**Thoracic inlet MFR** opens the terminal lymphatic drainage. The lecture lists **seated and supine** variants.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'After stacking and holding prone thoracolumbar MFR, the physician feels the tissues begin to move on their own to a new position, then another. She follows each without forcing. What is she doing?',
      choices: [
        { text: 'Unwinding (advanced MFR)', why: 'Correct.' },
        { text: 'Muscle energy', why: 'No patient contraction.' },
        { text: 'Counterstrain', why: 'No tender point or 90-second hold.' },
        { text: 'HVLA', why: 'No thrust.' },
        { text: 'Soft tissue kneading', why: 'No kneading.' },
      ],
      answer: 0,
      explanation: 'Following the fascia to each new barrier as it releases = **unwinding**.',
      omm: true,
    },
  ],
}
