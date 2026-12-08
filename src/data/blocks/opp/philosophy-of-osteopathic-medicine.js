// Source: OPP/F26 Philosophy of Osteopathic Medicine - TW.pptx — Tiffany Worthington, DO (25 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const modelsSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five models of osteopathic care around the musculoskeletal system">
<style>
.fm-t{font-size:13px;font-weight:700}
.fm-s{fill:var(--muted);font-size:11px}
.fm-c{fill:var(--ink);font-size:13px;font-weight:700}
</style>
<circle cx="340" cy="200" r="62" fill="var(--fill2)" stroke="var(--line)" stroke-width="2"/>
<text class="fm-c" x="340" y="194" text-anchor="middle">Musculoskeletal</text>
<text class="fm-c" x="340" y="212" text-anchor="middle">system (core)</text>
<g stroke="var(--line)" stroke-width="1.5">
<line x1="340" y1="138" x2="340" y2="92"/>
<line x1="398" y1="180" x2="470" y2="150"/>
<line x1="382" y1="246" x2="440" y2="300"/>
<line x1="298" y1="246" x2="240" y2="300"/>
<line x1="282" y1="180" x2="210" y2="150"/>
</g>
<text class="fm-t" x="340" y="44" text-anchor="middle" fill="var(--c1)">Biomechanical (structural)</text>
<text class="fm-s" x="340" y="60" text-anchor="middle">posture and motion; restore range of motion</text>
<text class="fm-s" x="340" y="76" text-anchor="middle">and efficient biomechanics</text>
<text class="fm-t" x="478" y="132" fill="var(--c3)">Neurological (autonomic)</text>
<text class="fm-s" x="478" y="148">facilitation, ANS balance, nociception;</text>
<text class="fm-s" x="478" y="164">Chapman points, counterstrain</text>
<text class="fm-t" x="448" y="304" fill="var(--c6)">Respiratory-circulatory</text>
<text class="fm-s" x="448" y="320">(fluidic) arterial, venous and</text>
<text class="fm-s" x="448" y="336">lymphatic flow; diaphragm</text>
<text class="fm-t" x="232" y="304" text-anchor="end" fill="var(--c5)">Metabolic-nutritional</text>
<text class="fm-s" x="232" y="320" text-anchor="end">(metabolic-energy) energy use,</text>
<text class="fm-s" x="232" y="336" text-anchor="end">nutrition, endocrine, immune</text>
<text class="fm-t" x="202" y="132" text-anchor="end" fill="var(--c2)">Behavioral-biopsychosocial</text>
<text class="fm-s" x="202" y="148" text-anchor="end">mind, stress, habits,</text>
<text class="fm-s" x="202" y="164" text-anchor="end">social support, spirit</text>
<text class="fm-s" x="340" y="386" text-anchor="middle">Five lenses on the same patient. Somatic dysfunction in the core system can affect all five.</text>
</svg>`

export default {
  summary: [
    'Osteopathic philosophy is a **system of logic** for diagnosis and treatment: it tells you who the patient is, what the physician\'s job is, and how to analyze the problem. Still\'s one-sentence version: **"Seek health in your patient."** The emphasis is on the **host**, not just the disease.',
    '**The four tenets (2011 AACOM/ECOP version, the ones to memorize):** (1) the human being is a **dynamic unit of function**; (2) the body possesses **self-regulatory mechanisms that are self-healing** in nature; (3) **structure and function are interrelated at all levels**; (4) **rational treatment is based on these principles**.',
    'Still (1874) proposed a **uni-factorial** etiology: anatomical abnormality → physiologic discord, treated with OMT, obstetrics, surgery and very few drugs. The **evolved** philosophy is **multifactorial** and uses **all proven therapies** (OMT, medication, surgery, obstetrics, lifestyle, prevention, mental health).',
    '**Five models of osteopathic care:** **biomechanical-structural**, **neurological (autonomic)**, **respiratory-circulatory (fluidic)**, **metabolic-nutritional (metabolic-energy)**, **behavioral-biopsychosocial**. They are five lenses on the same patient, with the **musculoskeletal system** at the core.',
    '**OMT is not the distinguishing feature** of osteopathic medicine; **applying the philosophy** is. US DOs are **full physicians** with full medical and surgical practice rights (~180 hours of OMM in years 1–2). **International osteopaths** (Littlejohn model) are **non-physicians** limited to OMT.',
  ],

  sections: [
    {
      id: 'what',
      title: 'What osteopathic philosophy is',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The emphasis demonstrates the philosophy',
          items: [
            'Everyone agrees that **host + disease = illness**. What differs is which term you emphasize.',
            '**Allopathic model:** emphasizes the **disease** (identify the pathogen or lesion, remove it).',
            '**Original osteopathic model:** emphasizes the **host** (restore the body so it heals itself).',
            '**Osteopathic medical model (today):** emphasizes **both host and disease**: treat the pathology and optimize the patient\'s capacity to recover.',
          ],
        },
        {
          type: 'list',
          title: 'A system of logic that tells you',
          items: ['**Who the patient is**', '**What the physician\'s function is**', '**How to analyze the patient\'s problem**', 'And it gives you **options** for treating the patient.'],
        },
        { type: 'p', text: 'Andrew Taylor Still, MD, DO, in one sentence: **"Seek health in your patient."**' },
        { type: 'slide', n: 4, caption: 'Host + Disease = Illness: the color shows which part each model emphasizes.', identify: ['Allopathic: disease emphasized', 'Osteopathic: host emphasized', 'Osteopathic medical: both'] },
      ],
    },

    {
      id: 'history',
      title: 'Still\'s platform and how the philosophy evolved',
      nodes: [
        {
          type: 'list',
          title: 'Still\'s original "Osteopathic Platform" (Osteopathy, Research & Practice)',
          items: [
            'For sanitation and hygiene.',
            '**Opposed** to drugs as remedies, to **vaccination**, and to serums ("nature furnishes its own serums").',
            'Surgery as a **last resort**; many operations were thought avoidable with osteopathic treatment.',
            'No reliance on electricity, X-radiance or hydrotherapy. Osteopathy was an **independent system**: "our therapeutic house is just large enough for osteopathy."',
            'Cause of disease from **one standpoint**: **anatomical abnormalities followed by physiological discord**. Cure = adjust the abnormal parts back to normal.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the philosophy changed',
          items: [
            'In **1874** most medications were toxic enough to cause great harm, so avoiding them was rational. OMT worked for orthopedic problems, rehabilitation and systemic illness.',
            'Effective drugs arrived (first effective antibiotic **1910**) and vaccines and serums were purified. DOs integrated medications, expanded surgical and obstetric training, and used OMT less as the **primary** treatment through the early 20th century.',
            'In the last ~30 years interest in OMT has grown again for **sports medicine, pain, pregnancy, rehabilitation and adjunctive care**.',
          ],
        },
        {
          type: 'table',
          head: ['', 'Still\'s original philosophy', 'Evolved osteopathic medical philosophy'],
          rows: [
            ['Etiology of disease', '**Uni-factorial**: anatomic abnormality → physiologic discord', '**Multifactorial** (still includes Still\'s structural cause)'],
            ['Treatments', 'OMT, obstetrics, surgery, very limited drugs', '**All proven therapeutic measures**: OMT, medication, surgery, obstetrics, lifestyle modification, preventive care, mental health'],
            ['Practitioner', '"Osteopath"', '**Osteopathic physician**'],
          ],
        },
      ],
    },

    {
      id: 'tenets',
      title: 'The four tenets',
      nodes: [
        {
          type: 'table',
          title: 'Original (1953) vs current (2011) tenets',
          head: ['1953 (Kirksville committee, Journal of Osteopathy)', '2011 (AACOM / ECOP) — memorize these'],
          rows: [
            ['The body is a unit; the person is a unit of body, mind and spirit', '**The human being is a dynamic unit of function**'],
            ['The body possesses self-regulatory mechanisms', '**The body possesses self-regulatory mechanisms that are self-healing in nature**'],
            ['Structure and function are reciprocally interrelated', '**Structure and function are interrelated at all levels**'],
            ['Rational treatment is based upon an understanding of body unity, self-regulatory mechanisms, and the interrelationship of structure and function', '**Rational treatment is based on these principles**'],
          ],
        },
        {
          type: 'list',
          title: '1. Unity of the person',
          items: [
            'Body, mind and spirit; all systems work together to produce a whole **greater than the sum of its parts**.',
            '**Structural and functional changes in one area affect the entire organism.**',
            'Physical, emotional and spiritual processes are inseparable; the person is part of a larger unity with other people and the environment.',
          ],
        },
        {
          type: 'list',
          title: '2. Self-regulatory, self-healing mechanisms',
          items: [
            'Health maintenance and recovery rely on **self-regulation, self-healing and homeostasis**.',
            'The body constantly fights **injury, infection, inflammation and stress**. Many low-level factors over a long time **add up** and weaken immune and healing systems.',
            'Some symptoms are the healing work itself, e.g., **fever**.',
            'Every system participates (nervous: central, peripheral, autonomic; cardiovascular; lymphatic; GI; neuromusculoskeletal). When one is impaired, **total compensatory capacity drops**. The strategy is to improve each system\'s function to **optimize adaptive capacity**.',
          ],
        },
        {
          type: 'table',
          title: 'Factors affecting self-regulatory capacity',
          head: ['Category', 'Examples'],
          rows: [
            ['Genetic / environmental / nutrition', '—'],
            ['Lifestyle', 'Smoking, alcohol, stress, rest'],
            ['Psycho-emotional', 'Satisfaction, balance'],
            ['Social milieu', 'Well-integrated support system vs alienation'],
            ['Spiritual factors', '—'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: '3. Structure and function are interrelated (both directions, continuously)',
          items: [
            '**Structure → function:** damaged or distorted structure makes function **distorted, reduced or eliminated** (e.g., a restricted rib cage reduces ventilation).',
            '**Function → structure:** altered function makes structure **adapt to compensate** (e.g., chronic overuse thickens fascia and hypertrophies muscle; disuse causes atrophy and contracture).',
          ],
        },
        {
          type: 'list',
          title: '4. Rational treatment',
          items: [
            'Based on knowing the patient as a dynamic unit, the body\'s self-healing systems, and the structure-function relationship.',
            '**The osteopathic essence:** using **mechanical forces** on structure/function problems to **initiate the body\'s internal programming for self-healing**.',
            'These forces are usually applied to areas of **somatic dysfunction**, with two goals: **regain or enhance efficient normal function** and **restore a healthy state to the whole organism**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'COMLEX often gives a scenario and asks **which tenet** it illustrates. Clues: a distant region affecting another (e.g., foot pronation causing back pain) = **unit of function**; fever, wound repair, immune response = **self-regulation**; anatomic change altering physiology (or vice versa) = **structure-function**; treatment chosen because of all three = **rational treatment**.',
        },
      ],
    },

    {
      id: 'models',
      title: 'The five models of osteopathic care',
      nodes: [
        { type: 'svg', title: 'Five models, one patient', svg: modelsSvg },
        {
          type: 'table',
          head: ['Model', 'Lens / goal', 'Typical OMT focus'],
          rows: [
            ['**Biomechanical-structural**', 'Posture and motion; the body as an integration of somatic parts', 'Restore motion and alignment (HVLA, MET, articulatory, soft tissue, counterstrain)'],
            ['**Neurological (autonomic)**', 'Spinal facilitation, proprioception, ANS, nociception; goal = **autonomic balance**, remove facilitated segments, decrease afferent input, relieve pain', '**Removing segmental dysfunction, counterstrain, Chapman reflex points** (lecture); rib raising, suboccipital release'],
            ['**Respiratory-circulatory (fluidic)**', 'Arterial, venous and lymphatic flow; respiration', 'Diaphragm, thoracic inlet, lymphatic pumps, rib motion'],
            ['**Metabolic-nutritional (metabolic-energy)**', 'Energy balance, nutrition, endocrine and immune function', 'Reduce the energy cost of dysfunction; support immune function'],
            ['**Behavioral-biopsychosocial**', 'Psychological, social and behavioral factors; stress', 'Address stress, habits and adherence; OMT for comfort and relaxation'],
          ],
          caption: 'The lecture lists the five models and gives the neurological model\'s techniques; the "typical OMT" column for the other models is board-standard teaching.',
        },
        { type: 'slide', n: 21, caption: 'The five models of osteopathic treatment.', identify: ['Biomechanical', 'Respiratory-circulatory', 'Neurologic', 'Metabolic-energy', 'Biopsychosocial/behavioral'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          beyondLecture: true,
          text: '**"Big New Rabbits Make Babies"**: **B**iomechanical, **N**eurological, **R**espiratory-circulatory, **M**etabolic, **B**ehavioral.',
        },
      ],
    },

    {
      id: 'international',
      title: 'US osteopathic physicians vs international osteopaths',
      nodes: [
        {
          type: 'p',
          text:
            'Osteopathy diverged in Europe under **John Martin Littlejohn, DO** (the **Littlejohn model**), while the US followed the **American model (AOA)**. **International DOs are not full physicians.**',
        },
        {
          type: 'table',
          head: ['', 'USA', 'International'],
          rows: [
            ['Training', '4 years of university + **4 years of osteopathic medical school** + **≥3 years of residency**', 'From part-time instruction to **5 years full-time after high school**'],
            ['Osteopathic diagnosis and treatment hours', '**About 180 hours in the first two years**; huge variation after; NMM residency available', 'Variable in part-time programs; **>1200 hours** in a 5-year program'],
            ['Profession', '**Physicians**', '**Non-physicians**'],
            ['Practice rights', '**Full medical and surgical**', '**Limited to OMT**'],
            ['Philosophy', 'Osteopathic **medical**', 'Osteopathic'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Divergent evolution: the American (AOA) model vs the Littlejohn model in Europe.', identify: ['John Martin Littlejohn', 'International DOs are not full physicians'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The distinguishing feature',
          text:
            '**OMT is NOT what distinguishes osteopathic from allopathic medicine.** The difference is **applying the osteopathic philosophy**; OMT is only one small part of how a DO affects a patient\'s health. Still\'s warning: "If you don\'t preach it, teach it and practice it, it won\'t survive." The bigger threat comes from DOs who don\'t practice the philosophy.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which statement is one of the four tenets of osteopathic medicine as adopted by AACOM/ECOP in 2011?',
      choices: [
        { text: 'The body is a unit; the person is a unit of body, mind and spirit', why: 'That is the 1953 wording.' },
        { text: 'The human being is a dynamic unit of function', why: 'Correct.' },
        { text: 'Disease is the result of anatomical abnormalities followed by physiological discord', why: 'Still\'s original uni-factorial etiology, not a tenet.' },
        { text: 'OMT is the treatment of choice for all disease', why: 'Never a tenet.' },
        { text: 'Structure and function are reciprocally interrelated', why: '1953 wording; 2011 says "interrelated at all levels."' },
      ],
      answer: 1,
      explanation: '2011 tenets: **dynamic unit of function**; **self-regulatory mechanisms that are self-healing**; **structure and function interrelated at all levels**; **rational treatment based on these principles**.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which model of medicine emphasizes both host and disease in "Host + Disease = Illness"?',
      choices: [
        { text: 'Common thought', why: 'Neither emphasized.' },
        { text: 'Allopathic model', why: 'Disease emphasized.' },
        { text: 'Original osteopathic model', why: 'Host emphasized.' },
        { text: 'Osteopathic medical model', why: 'Correct.' },
        { text: 'International osteopathic model', why: 'Not on the slide.' },
      ],
      answer: 3,
      explanation: 'Allopathic → disease; osteopathic → host; **osteopathic medical → both**.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'A.T. Still\'s original view of the cause of disease is best described as:',
      choices: [
        { text: 'Multifactorial', why: 'That is the evolved philosophy.' },
        { text: 'Uni-factorial: anatomical abnormality followed by physiological discord', why: 'Correct.' },
        { text: 'Germ theory alone', why: 'No.' },
        { text: 'Psychosomatic', why: 'No.' },
        { text: 'Genetic', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Still proposed a **uni-factorial** etiology; the evolved philosophy is **multifactorial** and still includes his structural cause.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'In what year did Still introduce osteopathic philosophy?',
      choices: [
        { text: '1864', why: 'Too early.' },
        { text: '1874', why: 'Correct.' },
        { text: '1892', why: 'The founding year of the first school (Kirksville).' },
        { text: '1910', why: 'First effective antibiotic (per lecture).' },
        { text: '1953', why: 'Original tenets published.' },
      ],
      answer: 1,
      explanation: 'Philosophy **1874**, when most drugs were dangerous. The DO seal on slide 12 reads "since 1892" (the first school).',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Which is NOT one of the five models of osteopathic care?',
      choices: [
        { text: 'Biomechanical-structural', why: 'A model.' },
        { text: 'Respiratory-circulatory', why: 'A model.' },
        { text: 'Pharmacological-chemical', why: 'Correct. Not a model.' },
        { text: 'Metabolic-nutritional', why: 'A model.' },
        { text: 'Behavioral-biopsychosocial', why: 'A model.' },
      ],
      answer: 2,
      explanation: 'Five models: **biomechanical, neurological, respiratory-circulatory, metabolic, behavioral**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'According to the lecture, which feature distinguishes osteopathic from allopathic medicine?',
      choices: [
        { text: 'Use of OMT', why: 'The lecture says explicitly that OMT is NOT the distinguishing feature.' },
        { text: 'Application of the osteopathic philosophy', why: 'Correct.' },
        { text: 'Avoidance of medications', why: 'DOs use all proven therapies.' },
        { text: 'Primary care specialization', why: 'DOs practice in all specialties.' },
        { text: 'Licensing exams', why: 'Not the philosophical difference.' },
      ],
      answer: 1,
      explanation: 'OMT is only a small portion; the **application of the philosophy** is the difference.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Practice rights of internationally trained osteopaths are generally:',
      choices: [
        { text: 'Full medical and surgical', why: 'That describes US DOs.' },
        { text: 'Limited to OMT', why: 'Correct.' },
        { text: 'Surgery only', why: 'No.' },
        { text: 'Prescribing only', why: 'No.' },
        { text: 'Identical to US DOs', why: 'They are non-physicians.' },
      ],
      answer: 1,
      explanation: 'International osteopaths (Littlejohn model) are **non-physicians** with practice **limited to OMT**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Fever during an infection is best used to illustrate which tenet?',
      choices: [
        { text: 'The body is a dynamic unit of function', why: 'Not the best fit.' },
        { text: 'The body possesses self-regulatory mechanisms that are self-healing in nature', why: 'Correct. The lecture cites fever as self-healing work.' },
        { text: 'Structure and function are interrelated', why: 'No structural change described.' },
        { text: 'Rational treatment is based on these principles', why: 'Describes treatment.' },
        { text: 'None; fever is purely harmful', why: 'The lecture says otherwise.' },
      ],
      answer: 1,
      explanation: 'Symptoms like **fever** can be the self-healing work of the body.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Who led the divergent European osteopathic model?',
      choices: [
        { text: 'Andrew Taylor Still', why: 'Founder of the American model.' },
        { text: 'John Martin Littlejohn', why: 'Correct.' },
        { text: 'William Garner Sutherland', why: 'Cranial osteopathy (beyond lecture).' },
        { text: 'Irvin Korr', why: 'Neurophysiology of facilitation (beyond lecture).' },
        { text: 'Lawrence Jones', why: 'Counterstrain (beyond lecture).' },
      ],
      answer: 1,
      explanation: '**John Martin Littlejohn** → the Littlejohn model of international osteopathy.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'According to the lecture, what is the "osteopathic essence" of rational treatment?',
      choices: [
        { text: 'Replacing medication with OMT', why: 'No.' },
        { text: 'Using mechanical forces on structure/function problems to initiate the body\'s self-healing', why: 'Correct.' },
        { text: 'Surgery as first-line therapy', why: 'No.' },
        { text: 'Treating only the musculoskeletal system', why: 'No.' },
        { text: 'Correcting "bones out of place"', why: 'Somatic dysfunction is not a bone out of place.' },
      ],
      answer: 1,
      explanation: 'Mechanical forces applied (usually to somatic dysfunction) to regain normal function and restore health to the whole organism.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old warehouse worker has chronic low back pain. Structural exam shows a short right leg, pelvic tilt, lumbar curve and hypertonic paraspinals. The physician explains that the leg-length difference changed how his spine works and the muscles adapted to compensate. Which tenet does this best illustrate?',
      choices: [
        { text: 'Structure and function are interrelated at all levels', why: 'Correct.' },
        { text: 'The body possesses self-healing mechanisms', why: 'Not the focus.' },
        { text: 'Rational treatment is based on these principles', why: 'This describes the treatment step.' },
        { text: 'Disease is uni-factorial', why: 'Not a tenet.' },
        { text: 'OMT is the distinguishing feature of DOs', why: 'False and not a tenet.' },
      ],
      answer: 0,
      explanation: 'Structure (leg length) altered function (spinal mechanics), and function then changed structure (adaptive muscle and curve). That is **bidirectional, continuous** interrelation.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 68-year-old woman with COPD is admitted with pneumonia. Her DO treats the infection with antibiotics, gives oxygen, and adds gentle rib raising, diaphragm release and thoracic inlet release to improve chest wall motion and lymphatic drainage. Which model is the OMT primarily addressing?',
      choices: [
        { text: 'Behavioral-biopsychosocial', why: 'Psychological/social focus.' },
        { text: 'Respiratory-circulatory', why: 'Correct.' },
        { text: 'Metabolic-nutritional', why: 'Energy/nutrition focus.' },
        { text: 'Biomechanical only', why: 'The goal here is ventilation and fluid flow.' },
        { text: 'None; OMT should not be given with antibiotics', why: 'The evolved philosophy uses all proven measures together.' },
      ],
      answer: 1,
      explanation: 'Improving respiration and **lymphatic/venous flow** = **respiratory-circulatory (fluidic)** model. Using antibiotics plus OMT reflects the **evolved osteopathic medical philosophy**.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 52-year-old man with chronic gastritis has persistent hypertonicity and tissue texture change at T6–T8 on the left. The DO aims to reduce afferent input from the facilitated segments and restore autonomic balance, using counterstrain and treating Chapman reflex points. Which model is guiding treatment?',
      choices: [
        { text: 'Neurological', why: 'Correct.' },
        { text: 'Biomechanical', why: 'Focuses on motion and posture.' },
        { text: 'Behavioral', why: 'Focuses on psychosocial factors.' },
        { text: 'Respiratory-circulatory', why: 'Focuses on fluid flow.' },
        { text: 'Metabolic', why: 'Focuses on energy and nutrition.' },
      ],
      answer: 0,
      explanation: 'Lecture: the **neurological model** aims for **autonomic balance**, removing facilitated segments and decreasing afferent signals, using segmental treatment, **counterstrain** and **Chapman reflex points**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 39-year-old woman with fibromyalgia has poor sleep, job loss, social isolation and depression. Her physician addresses stress management, sleep hygiene, counseling and social support alongside gentle OMT. Which model is most emphasized?',
      choices: [
        { text: 'Behavioral-biopsychosocial', why: 'Correct.' },
        { text: 'Biomechanical', why: 'No.' },
        { text: 'Neurological', why: 'Partly, but the interventions are psychosocial.' },
        { text: 'Respiratory-circulatory', why: 'No.' },
        { text: 'Metabolic-nutritional', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Psychological, social and lifestyle factors = **behavioral-biopsychosocial** model. Social milieu, psycho-emotional and lifestyle factors also affect **self-regulatory capacity** (tenet 2).',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A first-year student says, "The only real difference between DOs and MDs is that we do OMT." Which response best reflects the lecture?',
      choices: [
        { text: 'Correct; OMT is the defining feature', why: 'The lecture says the opposite.' },
        { text: 'The difference is the application of osteopathic philosophy; OMT is a small part of it', why: 'Correct.' },
        { text: 'DOs avoid medications', why: 'The evolved philosophy uses all proven therapies.' },
        { text: 'DOs can\'t perform surgery', why: 'US DOs have full surgical rights.' },
        { text: 'DOs and MDs have identical philosophies', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **OMT is not the distinguishing feature**; application of the philosophy is.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A patient visiting from the UK says she sees an "osteopath" there and asks if that person could prescribe her blood pressure medication. Which answer is accurate?',
      choices: [
        { text: 'Yes; all osteopaths are physicians', why: 'International osteopaths are non-physicians.' },
        { text: 'No; internationally trained osteopaths are generally non-physicians whose practice is limited to OMT', why: 'Correct.' },
        { text: 'Yes, if they trained for 5 years', why: 'Training length doesn\'t grant physician rights.' },
        { text: 'Only for surgical patients', why: 'No.' },
        { text: 'Only if they follow the Littlejohn model', why: 'Littlejohn = international model.' },
      ],
      answer: 1,
      explanation: 'Lecture table: international = **non-physicians**, practice **limited to OMT**. US DOs = physicians with **full medical and surgical** rights.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 60-year-old smoker with diabetes, a sedentary job and a recent divorce has repeated slow-healing infections. Which concept from the lecture best explains why each small factor matters?',
      choices: [
        { text: 'Many low-level factors maintained over a long time add up and weaken self-healing systems', why: 'Correct.' },
        { text: 'Disease is uni-factorial', why: 'Still\'s original view; the evolved view is multifactorial.' },
        { text: 'Only genetic factors matter', why: 'No.' },
        { text: 'OMT alone can correct all of these', why: 'Rational treatment uses all proven measures.' },
        { text: 'Self-regulation is unaffected by lifestyle', why: 'Lifestyle is listed as a factor.' },
      ],
      answer: 0,
      explanation: 'Lecture: factors affecting **self-regulatory capacity** include genetics, environment, nutrition, **lifestyle (smoking, alcohol, stress, rest)**, psycho-emotional and **social** factors. Many small chronic stressors add up.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A DO evaluating plantar fasciitis also finds a restricted ankle, a dysfunctional fibular head and a compensatory hip and pelvic pattern, and treats all of them. Which tenet does this approach best reflect?',
      choices: [
        { text: 'The human being is a dynamic unit of function', why: 'Correct. Change in one area affects the whole.' },
        { text: 'Self-regulatory mechanisms', why: 'Not the main point.' },
        { text: 'Surgery as a last resort', why: 'Part of Still\'s platform, not a tenet.' },
        { text: 'Uni-factorial etiology', why: 'No.' },
        { text: 'Structure and function are unrelated', why: 'False.' },
      ],
      answer: 0,
      explanation: 'Lecture: **structural and functional changes in one area affect the entire organism**. That is the unity tenet. Looking beyond the painful site is the practical result.',
      omm: true,
    },
  ],
}
