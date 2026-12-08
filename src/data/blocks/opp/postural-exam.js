// Source: OPP/Postural Exam F26 - EW .pptx — Ethan Worthington, DO (61 slides; anterior, lateral and posterior postural exams)
// Content marked beyondLecture is board-standard material not on the slides.

const plumbSvg = `
<svg viewBox="0 0 640 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lateral mid-gravitational line and its landmarks">
<style>
.pl-t{fill:var(--ink);font-size:13px;font-weight:700}
.pl-s{fill:var(--muted);font-size:11px}
</style>
<line x1="260" y1="24" x2="260" y2="452" stroke="var(--c1)" stroke-width="2.5" stroke-dasharray="8 5"/>
<g fill="var(--c1)">
<circle cx="260" cy="66" r="6"/>
<circle cx="260" cy="134" r="6"/>
<circle cx="260" cy="238" r="6"/>
<circle cx="260" cy="292" r="6"/>
<circle cx="260" cy="318" r="6"/>
<circle cx="260" cy="382" r="6"/>
<circle cx="260" cy="440" r="6"/>
</g>
<g stroke="var(--line)" stroke-width="1">
<line x1="266" y1="66" x2="360" y2="66"/>
<line x1="266" y1="134" x2="360" y2="134"/>
<line x1="266" y1="238" x2="360" y2="238"/>
<line x1="254" y1="292" x2="196" y2="292"/>
<line x1="266" y1="318" x2="360" y2="318"/>
<line x1="266" y1="382" x2="360" y2="382"/>
<line x1="266" y1="440" x2="360" y2="440"/>
</g>
<text class="pl-t" x="366" y="70">a. External auditory meatus</text>
<text class="pl-t" x="366" y="138">b. Acromion process</text>
<text class="pl-t" x="366" y="242" fill="var(--c3)">c. Body of L3 (umbilicus level)</text>
<text class="pl-t" x="20" y="296" fill="var(--c3)">d. Anterior ⅓ of sacrum</text>
<text class="pl-t" x="366" y="322">e. Greater trochanter</text>
<text class="pl-t" x="366" y="386">f. Lateral femoral condyle</text>
<text class="pl-t" x="366" y="444">g. Lateral malleolus</text>
<text class="pl-s" x="20" y="40">Plumb line, lateral view</text>
<text class="pl-s" x="20" y="56">(patient facing right)</text>
<text class="pl-s" x="20" y="200">Reference points used</text>
<text class="pl-s" x="20" y="214">in class: L3 body and</text>
<text class="pl-s" x="20" y="228">greater trochanter</text>
</svg>`

export default {
  summary: [
    'The postural exam looks for **static asymmetry**: compare **bilateral landmarks** for **levelness** (is one side more **cephalad**, **caudad**, or "pedad"). Arms hang **comfortably at the sides**, not in anatomical position. Report findings in professional language, including **skin findings and pertinent negatives**.',
    '**Lateral mid-gravitational line (memorize):** **external auditory meatus → acromion → body of L3 → anterior third of the sacrum → greater trochanter → lateral femoral condyle → lateral malleolus**. In class, **L3 body and greater trochanter** are the reference points.',
    '**Posterior landmarks** (top to bottom): **mastoid processes, acromion tips, medial borders of the scapulae (protracted/retracted), inferior angles, iliac crests, PSIS, greater trochanters, popliteal lines, Achilles/calcaneus (inverted/everted)**. Anterior: facial landmarks, shoulders, chest wall (pectus carinatum/excavatum, flared costal arches), iliac crests, ASIS, knees (genu valgum/varum), feet (pes planus/cavus).',
    '**Scoliosis** = lateral curve **>10° (Cobb angle)**; most common type = **adolescent idiopathic**. Incidence F = M, but **females have 10× the risk of progression**. Named for the **convexity**: **dextroscoliosis** (right convex, **sidebent left, rotated right**, usually **thoracic and primary**) vs **levoscoliosis** (left convex, usually **lumbar and compensatory**).',
    '**Structural** scoliosis (bony deformity, wedged vertebrae; idiopathic 75–85%) does **not** resolve on the **Adams forward-bend test**, shows radiographic rotation and tends to **progress** (≥50° at skeletal maturity keeps progressing; >70–80° → reduced lung function); OMT helps but doesn\'t cure. **Functional** scoliosis (posture, leg length, spasm) **resolves** with sidebending/postural correction, isn\'t progressive and is most amenable to OMT.',
  ],

  sections: [
    {
      id: 'approach',
      title: 'How the postural exam fits the musculoskeletal exam',
      nodes: [
        {
          type: 'list',
          items: [
            'History, review of systems and physical exam: **strength, sensation, DTRs, pulses, special tests**, then the osteopathic musculoskeletal exam.',
            '**Observation:** skin, and **static position asymmetry** (e.g., lordosis).',
            '**Range of motion:** **active** testing first (especially in **injured patients, children and the elderly**), then **passive**.',
            '**Palpation:** **TART** criteria and segmental diagnosis.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why static asymmetry matters',
          text:
            'Landmarks are **reference points for horizontal levelness**. A pelvis lower on one side (short leg, sacral base unleveling) forces the spine to curve and the shoulders to tilt in compensation. Posture shows where gravity is loading the body unevenly, and those loaded areas are where somatic dysfunction and pain develop. Always compare **bilateral structures** for their **relative position**.',
        },
        {
          type: 'list',
          title: 'Lab objectives (CSA)',
          items: [
            'Accurately **observe** asymmetry in anterior, lateral and posterior views.',
            '**Verbalize** findings with professional descriptions of asymmetry.',
            '**Palpate** the needed landmarks.',
            'Verbalize **symmetry/asymmetry** of each landmark.',
            'Verbalize observed **skin findings** and **pertinent negatives**.',
          ],
        },
      ],
    },

    {
      id: 'anterior',
      title: 'Anterior postural exam',
      nodes: [
        { type: 'slide', n: 7, caption: 'Anterior landmarks and the mid-gravitational line. Hands hang at the sides, not in anatomical position.', identify: ['Mid-gravitational line', 'Paired landmarks for levelness'] },
        {
          type: 'table',
          head: ['Region', 'What to assess'],
          rows: [
            ['Head', 'Position relative to the mid-gravitational line (lateral translation, tilt); **facial symmetry**: supraciliary arches, orbits (superior/inferior, larger/smaller), **nasal deviation**, angles of the mouth (lip cant), symphysis menti deviation'],
            ['Neck', 'Muscle mass, neck/shoulder angle'],
            ['Upper extremities', 'Shoulder heights, shoulder rotation (anterior/posterior), clavicle prominence, internal/external rotation of arms, anterior/posterior position, fingertip heights'],
            ['Thorax', 'General symmetry; sternal angle; costal angle. **Pectus carinatum** (pigeon chest; sternum protrudes), **pectus excavatum** (funnel chest; sternum depressed), **flared costal arches**'],
            ['Pelvis', '**Iliac crest** heights, **ASIS** heights'],
            ['Lower extremities', 'Knees: **genu valgum** (knock knees) vs **genu varum** (bow legs); patella position; feet: **pes planus** vs **pes cavus**, inversion/eversion'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Chest wall deformities.', identify: ['Pectus carinatum', 'Pectus excavatum', 'Flared costal arches'] },
        { type: 'slide', n: 17, caption: 'Genu valgum (knock knees) and genu varum (bow legs).', identify: ['Knees toward the midline in valgum', 'Knees apart in varum'] },
        { type: 'slide', n: 19, caption: 'Pes planus and pes cavus.', identify: ['Flattened longitudinal arch', 'High arch'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Pectus excavatum** is associated with **Marfan** and **Ehlers-Danlos** syndromes and can restrict cardiopulmonary function. **Pectus carinatum** is also seen in Marfan.',
            '**Genu valgum** loads the lateral knee compartment and increases Q angle (patellofemoral pain); **genu varum** loads the medial compartment (medial OA). Physiologic varum is normal in toddlers <2 years; valgum peaks around 3–4 years.',
          ],
        },
      ],
    },

    {
      id: 'lateral',
      title: 'Lateral postural exam and the mid-gravitational line',
      nodes: [
        { type: 'svg', title: 'Lateral mid-gravitational line', svg: plumbSvg },
        {
          type: 'table',
          head: ['Order', 'Landmark on the line'],
          rows: [
            ['a', '**External auditory meatus**'],
            ['b', '**Acromion process**'],
            ['c', '**Body of L3** (level of the umbilicus)'],
            ['d', '**Anterior third of the sacrum**'],
            ['e', '**Greater trochanter**'],
            ['f', '**Lateral femoral condyle**'],
            ['g', '**Lateral malleolus**'],
          ],
          caption: 'The lecture uses **L3 (c)** and **greater trochanter (e)** as the reference points. A patient with a big forward stance makes the choice of reference point hard.',
        },
        { type: 'slide', n: 25, caption: 'Lateral postural assessment and mid-gravitational line: memorize this.', identify: ['External auditory meatus through lateral malleolus', 'L3 body and greater trochanter as reference points'] },
        {
          type: 'list',
          title: 'Also assess from the side',
          items: [
            '**Head position:** normal, **forward neck**, **forward head** (posterior head is uncommon).',
            '**Neck** flexion/extension posture.',
            '**Spinal curves:** cervical lordosis, thoracic kyphosis, lumbar lordosis; sway back, increased lumbar lordosis, increased thoracic kyphosis.',
            '**Genu recurvatum** (hyperextended knees).',
            '**Foot inversion** (sole turned inward/medial) vs **eversion** (sole turned outward/lateral); **pes cavus** (high arch) vs **pes planus** (flat foot).',
          ],
        },
        { type: 'slide', n: 33, caption: 'Head position: normal, forward neck and forward head.', identify: ['Ear anterior to the line in forward head'] },
        { type: 'slide', n: 35, caption: 'Spinal curve variations.', identify: ['Sway back', 'Increased lumbar lordosis', 'Increased thoracic kyphosis', 'Good posture'] },
        { type: 'slide', n: 36, caption: 'Genu recurvatum.', identify: ['Knee hyperextended behind the line'] },
        { type: 'slide', n: 37, caption: 'Foot inversion and eversion (posterior view of the heel).', identify: ['Overpronation/eversion', 'Neutral', 'Oversupination/inversion'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'A **forward head** shifts the head\'s weight in front of the line, so the posterior cervical and upper thoracic muscles work constantly to hold it up. That leads to suboccipital tension headaches and upper crossed syndrome (tight pecs and upper trapezius, weak deep neck flexors and lower trapezius).',
        },
      ],
    },

    {
      id: 'posterior',
      title: 'Posterior postural exam',
      nodes: [
        {
          type: 'table',
          head: ['Landmark', 'How to palpate', 'Report'],
          rows: [
            ['**Mastoid processes**', 'Thumbs under the mastoids', 'Heights equal or superior R/L (the skull itself can be asymmetric, or the head sidebent)'],
            ['**Acromion processes**', 'Fingers on the superior aspects', 'Shoulder heights equal or superior R/L'],
            ['**Medial borders of the scapulae**', 'Follow the scapular spine to the medial border; have the patient pull the elbows back to expose them, then return to neutral. Use the spine as midline', 'Each side **neutral, retracted or protracted**'],
            ['**Inferior angles**', 'Trace the medial border down to the tips', 'Heights equal or superior R/L'],
            ['**Iliac crests**', 'Palpate the narrowest part of the waist from lateral to medial, then move inferiorly onto bone', 'Heights equal or superior R/L'],
            ['**PSIS**', 'Thumbs slide medially along the crests to the PSIS, then down until they slide under the notches', 'Heights equal or superior R/L'],
            ['**Greater trochanters**', 'Broad hands from lateral to medial, or move down from the iliac crests onto the superior trochanter', 'Heights equal or superior R/L'],
            ['**Knees (popliteal fossae)**', 'Palpate the popliteal fossae', 'Popliteal line angles level or slanted; each knee aligned, anterior or posterior to the pelvis'],
            ['**Ankles**', 'Observe the calcaneus and the angle of the Achilles tendon to the leg', 'Each side aligned, **inverted** or **everted**'],
          ],
        },
        { type: 'slide', n: 46, caption: 'Posterior landmarks and horizontal planes (occipital, shoulder, scapular, iliac crest, PSIS, greater trochanter).', identify: ['Mastoid, acromion and inferior angles', 'Iliac crest, PSIS and greater trochanter planes'] },
        { type: 'slide', n: 49, caption: 'Medial borders of the scapulae: neutral, protracted, retracted.', identify: ['Protraction: scapula moves away from the midline', 'Retraction: toward the midline'] },
        { type: 'slide', n: 59, caption: 'Popliteal lines and knee position.', identify: ['Level vs slanted popliteal creases'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Iliac crest + greater trochanter + popliteal line all low on one side** → suspect an **anatomic short leg** on that side (confirm with standing postural X-ray).',
            '**Iliac crest low but greater trochanters level** → think **pelvic/innominate or sacral** dysfunction rather than leg length.',
          ],
        },
      ],
    },

    {
      id: 'scoliosis',
      title: 'Scoliosis',
      nodes: [
        {
          type: 'list',
          items: [
            'From Greek *skoliosis*, "twisting." Defined as **lateral deviation of the spine >10° (Cobb angle)**.',
            'Most common type: **adolescent idiopathic scoliosis**.',
            'Incidence in adolescence: **females = males**. But **females have 10× the risk of curve progression** (and of needing treatment).',
          ],
        },
        {
          type: 'table',
          title: 'Right vs left curves (named for the convexity)',
          head: ['', '**Dextroscoliosis** (right)', '**Levoscoliosis** (left)'],
          rows: [
            ['Hump / apex', '**Right**', '**Left**'],
            ['Convex / concave', 'Convex right, concave left', 'Convex left, concave right'],
            ['Coupled motion', '**Sidebent left, rotated right**', '**Sidebent right, rotated left**'],
            ['Usual region', '**Thoracic**', '**Lumbar**'],
            ['Role', 'Usually the **primary** curve', 'Usually a **compensatory** curve for a thoracic curve'],
          ],
          caption: 'The coupling follows **Fryette type I**: rotation toward the convexity.',
        },
        { type: 'slide', n: 54, caption: 'Right thoracic (dextro) and left lumbar (levo) curves on a PA radiograph with Cobb angles.', identify: ['Right thoracic curve 45.2°', 'Left lumbar curve 24.7°'] },
        {
          type: 'table',
          title: 'Structural vs functional scoliosis',
          head: ['', '**Structural**', '**Functional (nonstructural)**'],
          rows: [
            ['Causes', 'Congenital; acquired: **idiopathic 75–85%**, secondary (known cause)', 'Posture, nerve root impingement, inflammation, **leg-length discrepancy**, muscle imbalance (spasm/atrophy)'],
            ['Bone', '**Bony deformity**: wedged or partially developed vertebrae', '**No bony deformity**'],
            ['Adams test / correction', 'Curve **does NOT resolve** with postural correction or lateral flexion', 'Curve **resolves** with postural correction or lateral flexion'],
            ['Rotation', 'Sidebend and rotate **opposite**; radiographic rotation graded I–IV (**Nash & Moe**)', 'Sidebend with **no radiographic rotation**, but rotation is **palpable** with type I mechanics'],
            ['Course', '**Progressive**. If **≥50° at bone maturity**, likely progresses into adulthood. **>70–80°** → compromised pulmonary function', '**Not progressive**'],
            ['OMT', 'Helpful but **not curative**', '**Most amenable to OMT**'],
          ],
        },
        {
          type: 'list',
          title: 'Screening: Adams forward bending test',
          items: [
            'Watch posture **seated and standing**; **uneven shoulders** or **prominent scapulae** can be the first finding.',
            'Patient stands with **heels even, shoes off**, and bends forward completely.',
            'Examiner views at **eye level** (changing angle) for a **rib hump** in the thoracic region or **rotation (paraspinal prominence)** in the lumbar region.',
            'Decide whether the curve is **C-shaped (single)** or **S-shaped (double)**. A left lumbar curve usually compensates for a right thoracic curve.',
          ],
        },
        { type: 'slide', n: 56, caption: 'C and S curves: dextro and levo patterns.', identify: ['Single C curve', 'Double S curve'] },
        { type: 'slide', n: 57, caption: 'Adams forward bending test.', identify: ['Rib hump on the convex side', 'Examiner at eye level'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'The **rib hump is on the convex side**: vertebral bodies rotate into the convexity and push the posterior ribs back on that side.',
            'Management by Cobb angle (adolescents): **<25° observe**, **25–40° (growing) brace**, **>40–50° surgery**. Pulmonary compromise at >70–80° fits the lecture.',
            'Red flags for a non-idiopathic curve: **left thoracic curve**, pain, rapid progression, or neurologic signs → MRI for a syrinx or tumor.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which sequence lists the lateral mid-gravitational line landmarks correctly from superior to inferior?',
      choices: [
        { text: 'EAM, acromion, L3 body, anterior third of sacrum, greater trochanter, lateral femoral condyle, lateral malleolus', why: 'Correct.' },
        { text: 'Mastoid, acromion, L5 body, posterior sacrum, greater trochanter, patella, medial malleolus', why: 'Several wrong.' },
        { text: 'EAM, acromion, T12 body, coccyx, ischial tuberosity, fibular head, calcaneus', why: 'No.' },
        { text: 'EAM, humeral head, L3 body, PSIS, greater trochanter, tibial tuberosity, lateral malleolus', why: 'No.' },
        { text: 'Inion, acromion, L3, sacrum, greater trochanter, lateral condyle, lateral malleolus', why: 'Starts at the EAM, not the inion.' },
      ],
      answer: 0,
      explanation: 'Memorize: **EAM → acromion → L3 body → anterior ⅓ sacrum → greater trochanter → lateral femoral condyle → lateral malleolus**.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'During the postural exam, how should the patient\'s hands be positioned?',
      choices: [
        { text: 'Anatomical position, palms forward', why: 'The lecture says explicitly NOT anatomical position.' },
        { text: 'Hanging comfortably at the sides', why: 'Correct.' },
        { text: 'On the hips', why: 'Alters shoulder levels.' },
        { text: 'Crossed over the chest', why: 'Alters the scapulae.' },
        { text: 'Overhead', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hands **hang comfortably at the sides**, so the patient\'s habitual posture shows.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Scoliosis is defined as lateral curvature of the spine greater than:',
      choices: [
        { text: '5°', why: 'Too small.' },
        { text: '10° (Cobb angle)', why: 'Correct.' },
        { text: '20°', why: 'No.' },
        { text: '45°', why: 'No.' },
        { text: '50°', why: 'Threshold for progression after maturity.' },
      ],
      answer: 1,
      explanation: 'Scoliosis = **>10° Cobb angle**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In adolescent idiopathic scoliosis, which statement about sex is correct per the lecture?',
      choices: [
        { text: 'Males have 10 times the risk of progression', why: 'Reversed.' },
        { text: 'Incidence is equal, but females have 10 times the risk of progression', why: 'Correct.' },
        { text: 'Females have 10 times the incidence', why: 'The lecture says incidence is equal.' },
        { text: 'It occurs only in females', why: 'No.' },
        { text: 'Males progress faster', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Adolescence: **F = M incidence**; **females have 10× progression risk**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A dextroscoliosis (right thoracic curve) is sidebent and rotated in which directions?',
      choices: [
        { text: 'Sidebent right, rotated right', why: 'Type II pattern; not a group curve.' },
        { text: 'Sidebent left, rotated right', why: 'Correct.' },
        { text: 'Sidebent right, rotated left', why: 'Levoscoliosis.' },
        { text: 'Sidebent left, rotated left', why: 'No.' },
        { text: 'No rotation', why: 'Structural curves rotate.' },
      ],
      answer: 1,
      explanation: 'Named for the **convexity** (right); **sidebent left (concavity)**, **rotated right (convexity)**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which finding distinguishes structural from functional scoliosis on the Adams forward-bend test?',
      choices: [
        { text: 'Structural curves resolve with lateral flexion', why: 'Functional curves do.' },
        { text: 'Structural curves persist (rib hump) despite postural correction', why: 'Correct.' },
        { text: 'Functional curves show vertebral wedging', why: 'No bony deformity.' },
        { text: 'Functional curves are progressive', why: 'They are not.' },
        { text: 'There is no difference', why: 'There is.' },
      ],
      answer: 1,
      explanation: '**Structural** curves **don\'t resolve**; **functional** curves resolve with correction.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Which percentage of structural scoliosis is idiopathic, per the lecture?',
      choices: [
        { text: '10–20%', why: 'Too low.' },
        { text: '40–50%', why: 'Too low.' },
        { text: '75–85%', why: 'Correct.' },
        { text: '95–100%', why: 'Too high.' },
        { text: '1–2%', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Idiopathic = **75–85%** of structural scoliosis.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'At what curve size does pulmonary function become compromised, per the lecture?',
      choices: [
        { text: '>10°', why: 'Diagnostic threshold.' },
        { text: '>25°', why: 'Bracing range (beyond lecture).' },
        { text: '>50°', why: 'Threshold for progression after maturity.' },
        { text: '>70–80°', why: 'Correct.' },
        { text: 'Never', why: 'Severe curves restrict the thorax.' },
      ],
      answer: 3,
      explanation: 'Curves **>70–80°** are associated with compromised pulmonary function.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'How is the medial border of each scapula reported on the posterior exam?',
      choices: [
        { text: 'Superior or inferior', why: 'That is for inferior angle height.' },
        { text: 'Neutral, retracted or protracted', why: 'Correct.' },
        { text: 'Inverted or everted', why: 'Ankles.' },
        { text: 'Flexed or extended', why: 'No.' },
        { text: 'Anterior or posterior', why: 'Knees relative to the pelvis.' },
      ],
      answer: 1,
      explanation: 'Medial borders: **neutral, retracted or protracted**, using the spine as midline.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Pes planus is:',
      choices: [
        { text: 'Increased longitudinal arch', why: 'Pes cavus.' },
        { text: 'Loss of the longitudinal arch ("flat feet")', why: 'Correct.' },
        { text: 'Knock knees', why: 'Genu valgum.' },
        { text: 'Hyperextended knees', why: 'Genu recurvatum.' },
        { text: 'Inverted heel', why: 'Inversion.' },
      ],
      answer: 1,
      explanation: '**Planus = flat**; **cavus = high arch**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A sternum that protrudes anteriorly ("pigeon chest") is:',
      choices: [
        { text: 'Pectus excavatum', why: 'Depressed sternum.' },
        { text: 'Pectus carinatum', why: 'Correct.' },
        { text: 'Flared costal arches', why: 'Lower rib margins flare.' },
        { text: 'Barrel chest', why: 'Increased AP diameter (beyond lecture).' },
        { text: 'Kyphosis', why: 'Thoracic spine curve.' },
      ],
      answer: 1,
      explanation: '**Carinatum** (keel) protrudes; **excavatum** (hollowed) is depressed.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which curve is usually the primary curve in scoliosis, and in which region?',
      choices: [
        { text: 'Levoscoliosis, lumbar', why: 'Usually compensatory.' },
        { text: 'Dextroscoliosis, thoracic', why: 'Correct.' },
        { text: 'Levoscoliosis, cervical', why: 'No.' },
        { text: 'Dextroscoliosis, lumbar', why: 'Not typical.' },
        { text: 'There is never a primary curve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Right **thoracic** curves are usually **primary**; left **lumbar** curves usually **compensate**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 13-year-old girl is seen for a sports physical. HR 72/min, BP 104/66 mm Hg. Her right shoulder is higher and her right scapula is more prominent. On forward bending, a right thoracic rib hump appears and does not disappear when she sidebends to the right. What is the most likely diagnosis?',
      choices: [
        { text: 'Functional scoliosis from a leg-length discrepancy', why: 'Functional curves resolve with correction.' },
        { text: 'Structural adolescent idiopathic dextroscoliosis', why: 'Correct.' },
        { text: 'Levoscoliosis', why: 'The hump is on the right.' },
        { text: 'Pectus excavatum', why: 'Anterior chest finding.' },
        { text: 'Normal adolescent posture', why: 'The persistent hump is abnormal.' },
      ],
      answer: 1,
      explanation: 'A **right** thoracic hump that **persists** on Adams testing → **structural**, most often **adolescent idiopathic**. Females carry **10× progression risk**, so measure the Cobb angle.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 35-year-old man with low back pain has a mild left lumbar curve while standing. It disappears when he sits and when he sidebends. His left iliac crest, greater trochanter and popliteal crease are lower than the right. Vitals are normal. What is the best explanation?',
      choices: [
        { text: 'Functional scoliosis from a short left leg', why: 'Correct.' },
        { text: 'Structural idiopathic scoliosis', why: 'Would not resolve.' },
        { text: 'Congenital hemivertebra', why: 'Bony deformity doesn\'t resolve.' },
        { text: 'Primary thoracic dextroscoliosis', why: 'Not the finding.' },
        { text: 'Spondylolisthesis', why: 'Not suggested.' },
      ],
      answer: 0,
      explanation: 'A **resolving** curve plus **low crest, trochanter and popliteal line on one side** → **functional scoliosis** from **leg-length discrepancy**. Not progressive and **most amenable to OMT** (and a heel lift).',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'On lateral postural exam of a 48-year-old office worker, the external auditory meatus lies well anterior to the acromion and the rest of the plumb line. He complains of daily suboccipital headaches. What postural finding is described?',
      choices: [
        { text: 'Forward head posture', why: 'Correct.' },
        { text: 'Genu recurvatum', why: 'Knees.' },
        { text: 'Increased lumbar lordosis', why: 'Lumbar.' },
        { text: 'Posterior head', why: 'Opposite direction.' },
        { text: 'Normal alignment', why: 'The EAM should sit on the line.' },
      ],
      answer: 0,
      explanation: 'The **EAM** should sit on the line over the **acromion**. An EAM anterior = **forward head**, which overloads the posterior cervical and suboccipital muscles.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A CSA examiner asks a student to report the right scapula after it is seen sitting farther from the spine than the left. Which phrase is correct?',
      choices: [
        { text: '"Right scapula retracted"', why: 'Retracted = toward the spine.' },
        { text: '"Right scapula protracted"', why: 'Correct.' },
        { text: '"Right scapula inverted"', why: 'Used for ankles.' },
        { text: '"Right scapula superior"', why: 'Height, not distance.' },
        { text: '"Right scapula everted"', why: 'Ankles.' },
      ],
      answer: 1,
      explanation: '**Protraction** = scapula moves **away** from the midline; retraction = toward it.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 16-year-old boy has a 52° right thoracic curve at skeletal maturity. His parents ask whether it will keep getting worse now that he has stopped growing. Per the lecture, what should you tell them?',
      choices: [
        { text: 'It will stop once growth ends', why: 'Not for large curves.' },
        { text: 'Curves around 50° or more at maturity will likely keep progressing into adulthood', why: 'Correct.' },
        { text: 'It will resolve with OMT', why: 'OMT helps but is not curative for structural curves.' },
        { text: 'It only progresses in females', why: 'Females progress more, but males can too.' },
        { text: 'It is functional and will resolve', why: 'A 52° structural curve isn\'t functional.' },
      ],
      answer: 1,
      explanation: 'Lecture: a structural curve **≥50° at bone maturity** most likely progresses into adulthood. Above **70–80°** pulmonary function suffers. Surgical referral is typical (beyond lecture).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'On posterior exam of a 40-year-old runner, the calcaneus on the right is angled outward relative to the leg and the Achilles tendon bows medially. The longitudinal arch on that side is flattened. How should the student report this?',
      choices: [
        { text: 'Right ankle inverted with pes cavus', why: 'Opposite findings.' },
        { text: 'Right ankle everted with pes planus', why: 'Correct.' },
        { text: 'Right genu varum', why: 'Knee finding.' },
        { text: 'Right genu recurvatum', why: 'Knee hyperextension.' },
        { text: 'Normal alignment', why: 'Asymmetry is present.' },
      ],
      answer: 1,
      explanation: 'Calcaneus turned outward = **everted** (pronated); flattened arch = **pes planus**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A student finds the left iliac crest lower than the right, but the greater trochanters and popliteal creases are level. Vitals are normal. What does this pattern most suggest?',
      choices: [
        { text: 'Anatomic short left leg', why: 'The trochanters and knees would also be low.' },
        { text: 'Pelvic (innominate or sacral) somatic dysfunction rather than leg-length difference', why: 'Correct.' },
        { text: 'Dextroscoliosis', why: 'A spinal curve, not this landmark pattern.' },
        { text: 'Genu valgum', why: 'Knee.' },
        { text: 'Normal; crests are never level', why: 'They should be level.' },
      ],
      answer: 1,
      explanation: 'If everything **below** the pelvis is level, the asymmetry starts **in the pelvis** (innominate/sacral dysfunction). A true short leg lowers the trochanter and knee too.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 9-year-old boy has a left thoracic curve, back pain that wakes him at night, and asymmetric abdominal reflexes. Vitals are normal. What is the best next step?',
      choices: [
        { text: 'Reassure; typical idiopathic scoliosis', why: 'Left thoracic curve and neuro signs are red flags.' },
        { text: 'MRI of the spine to look for a neural axis abnormality (e.g., syrinx, tumor)', why: 'Correct.' },
        { text: 'Heel lift', why: 'For functional curves from leg length.' },
        { text: 'OMT alone', why: 'Not before ruling out a serious cause.' },
        { text: 'Brace immediately', why: 'First find the cause.' },
      ],
      answer: 1,
      explanation: 'Idiopathic curves are typically **right thoracic** and **painless**. A **left thoracic** curve, **night pain** or **neurologic findings** suggest a **secondary** cause → **MRI**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 14-year-old with a 28° right thoracic curve has, on palpation, T5–T10 sidebent left and rotated right, with no change in flexion or extension. Which Fryette principle describes these mechanics?',
      choices: [
        { text: 'Type I: neutral group, sidebending and rotation opposite, rotation to the convexity', why: 'Correct.' },
        { text: 'Type II: single segment, same-side coupling', why: 'It is a group in neutral.' },
        { text: 'Type III', why: 'There is no type III dysfunction.' },
        { text: 'Cervical coupling', why: 'Wrong region.' },
        { text: 'No coupling', why: 'Rotation is palpable.' },
      ],
      answer: 0,
      explanation: 'Scoliotic curves follow **type I** mechanics: **T5–10 N SL RR**, rotated into the **convexity** (right), the side of the rib hump.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 72-year-old man has a lateral exam showing his knees locked behind the plumb line, with the lateral femoral condyle posterior to it. He reports anterior knee pain on long walks. Vitals are normal. Which postural finding is this?',
      choices: [
        { text: 'Genu recurvatum', why: 'Correct.' },
        { text: 'Genu valgum', why: 'Seen anteriorly as knock knees.' },
        { text: 'Genu varum', why: 'Bow legs, anterior view.' },
        { text: 'Pes cavus', why: 'Foot.' },
        { text: 'Forward head', why: 'Head.' },
      ],
      answer: 0,
      explanation: '**Genu recurvatum** = knee hyperextension; the condyle falls **behind** the mid-gravitational line.',
      omm: true,
    },
  ],
}
