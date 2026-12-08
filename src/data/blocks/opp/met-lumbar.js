// Source: OPP/KMP - MET Lumbar-1 (1).pptx — Kristie Petree, DO, AOBNMM (70 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const dxSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lumbar segmental diagnosis and MET setup flowchart">
<style>
.lx-t{fill:var(--ink);font-size:12px;font-weight:700}
.lx-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="lxA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<g fill="var(--fill2)" stroke="var(--line)" stroke-width="1.5">
<rect x="10" y="20" width="150" height="80" rx="10"/>
<rect x="180" y="20" width="150" height="80" rx="10"/>
<rect x="350" y="20" width="150" height="80" rx="10"/>
<rect x="520" y="20" width="150" height="80" rx="10"/>
</g>
<text class="lx-t" x="85" y="44" text-anchor="middle">1. Rotation</text>
<text class="lx-s" x="85" y="62" text-anchor="middle">posterior TP / easier</text>
<text class="lx-s" x="85" y="76" text-anchor="middle">rotation = side of</text>
<text class="lx-s" x="85" y="90" text-anchor="middle">rotation ("speedbump")</text>
<text class="lx-t" x="255" y="44" text-anchor="middle">2. Sidebending</text>
<text class="lx-s" x="255" y="62" text-anchor="middle">translate L→R = SB LEFT</text>
<text class="lx-s" x="255" y="76" text-anchor="middle">translate R→L = SB RIGHT</text>
<text class="lx-s" x="255" y="90" text-anchor="middle">(easier = sidebent side)</text>
<text class="lx-t" x="425" y="44" text-anchor="middle">3. Fryette</text>
<text class="lx-s" x="425" y="62" text-anchor="middle">opposite sides → Type I (N)</text>
<text class="lx-s" x="425" y="76" text-anchor="middle">same side → Type II:</text>
<text class="lx-s" x="425" y="90" text-anchor="middle">go to step 4</text>
<text class="lx-t" x="595" y="44" text-anchor="middle">4. Sphinx test</text>
<text class="lx-s" x="595" y="62" text-anchor="middle">better in sphinx → E</text>
<text class="lx-s" x="595" y="76" text-anchor="middle">worse in sphinx → F</text>
<text class="lx-s" x="595" y="90" text-anchor="middle">no change → N</text>
<g stroke="var(--ink)" stroke-width="1.8" marker-end="url(#lxA)">
<line x1="160" y1="60" x2="178" y2="60"/><line x1="330" y1="60" x2="348" y2="60"/><line x1="500" y1="60" x2="518" y2="60"/>
<line x1="595" y1="100" x2="595" y2="128"/>
</g>
<rect x="10" y="130" width="660" height="70" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="lx-t" x="340" y="152" text-anchor="middle">Diagnosis = position of EASE  →  MET start = the OPPOSITE in every plane (feather edge)</text>
<text class="lx-s" x="340" y="172" text-anchor="middle">e.g. L3 F RL SL → start in L3 E RR SR · L2–4 N RL SR → start in N RR SL</text>
<text class="lx-s" x="340" y="188" text-anchor="middle">Patient's effort: back toward the diagnosis (reverse the planes), 3–5 s, 3–5 repetitions</text>
<rect x="10" y="220" width="320" height="100" rx="10" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lx-t" x="170" y="242" text-anchor="middle">SEATED</text>
<text class="lx-s" x="170" y="260" text-anchor="middle">Stand on the side OPPOSITE the rotation</text>
<text class="lx-s" x="170" y="274" text-anchor="middle">(opposite the "speedbump")</text>
<text class="lx-s" x="170" y="290" text-anchor="middle">Monitor the interspinous space of the unit</text>
<text class="lx-s" x="170" y="304" text-anchor="middle">(L3 dysfunction → L3/L4 space)</text>
<rect x="350" y="220" width="320" height="100" rx="10" fill="var(--fill5)" stroke="var(--line)"/>
<text class="lx-t" x="510" y="242" text-anchor="middle">LATERAL RECUMBENT</text>
<text class="lx-s" x="510" y="260" text-anchor="middle">Posterior TP DOWN (rotated left → left side down)</text>
<text class="lx-s" x="510" y="274" text-anchor="middle">Type I: legs DOWN / shoulder caudad (SB to table)</text>
<text class="lx-s" x="510" y="290" text-anchor="middle">Type II: legs UP / shoulder cephalad (SB to ceiling)</text>
<text class="lx-s" x="510" y="304" text-anchor="middle">Effort: push ankles opposite to how you moved them</text>
</svg>`

export default {
  summary: [
    'Low back pain workup: history (OLD CARTS/OPQRST; acute **<6 wk**, subacute **6–12 wk**, chronic **>12 wk**), posture and **Adams test**, pulses (**posterior tibial, dorsalis pedis**), strength (0–5), reflexes (0–4; **patellar L3–4/L4**, **Achilles S1**), dermatomes **L2–S1**, **SLR** (positive at **30–70°**, pain below the knee; for **L5–S1** disc), **femoral nerve stretch** (upper lumbar discs **L2–L4/5**), **Schober/modified Schober** (<5 cm increase → reduced mobility, e.g., **ankylosing spondylitis**). If all is normal, proceed to the osteopathic structural exam.',
    'Spine terms: **spondylosis** = degeneration/OA; **spondylolysis** = **pars interarticularis fracture** ("**collar on the Scotty dog**," oblique view); **spondylolisthesis** = **anterior slip** of a vertebra (Meyerding **I 0–25%, II 26–50%, III 51–75%, IV 76–100%, V >100% spondyloptosis**); **ankylosing spondylitis** = "bamboo spine."',
    '**Lumbar segmental diagnosis:** compress both TPs, then push **one TP anterior** (P→A on the **right** TP = **left rotation**). **Translation left → right = left sidebending.** Opposite-side coupling = **Type I (neutral)**; same-side = **Type II** → **Sphinx test**: asymmetry **improves = extended**, **worsens = flexed**. Assess at least **2 of 3** planes. **Type II** dysfunctions are "non-physiologic" and are **treated first**.',
    '**Lecture practice question:** right L4 TP posterior, easier translation to the right (= **sidebent left**), no change in sphinx → **L4 N RR SL** (answer E). MET starting position = the opposite → **L4 N RL SR** (answer F).',
    '**Seated lumbar MET:** stand **opposite the rotation** ("speedbump"); monitor the **interspinous space of the vertebral unit**; engage F/E, SB and rotation **opposite** the diagnosis down to (but not past) the segment; patient pushes back **3–5 s** with about **3–5 lb**; pause **1–2 s**; repeat **3–5×**. **Lateral recumbent:** **posterior TP down**; Type I lower the legs (SB toward the table), Type II raise the legs (SB toward the ceiling). **Multifidi/rotatores** fix rotation; **quadratus lumborum** fixes sidebending.',
  ],

  sections: [
    {
      id: 'disorders',
      title: 'Spinal disorders and terminology',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Spondylosis**', 'Degeneration of the spine, usually **osteoarthritis** (osteophytes, disc space narrowing, facet arthritis, foraminal narrowing)'],
            ['**Spondylolysis**', '**Fracture of the pars interarticularis**. Oblique X-ray: break in the neck or a "**collar**" on the **Scotty dog**'],
            ['**Spondylolisthesis**', '**Anterior displacement** of a vertebra on the one below (classically **L5 on S1**); from **spondylolysis** or **weakened ligaments**; narrows the canal and foramina'],
            ['**Spinal stenosis**', 'Narrowing of the spinal canal; moderate–severe spondylosis can cause it'],
            ['**Spondylitis**', 'Inflammation of the vertebrae'],
            ['**Ankylosing spondylitis**', 'Chronic inflammatory disease of the spine and **SI joints** ("**bamboo spine**")'],
          ],
          caption: 'Spondylo = vertebra; -osis = disease; -itis = inflammation; -lysis = dissolution (here, a break).',
        },
        {
          type: 'table',
          title: 'Scotty dog (oblique lumbar X-ray)',
          head: ['Dog part', 'Structure'],
          rows: [['Nose', 'Transverse process'], ['Eye', 'Pedicle'], ['**Neck**', '**Pars interarticularis**'], ['Front leg', 'Inferior articular facet'], ['Ear', 'Superior articular facet']],
        },
        { type: 'slide', n: 10, caption: 'Spondylolysis: the "collar" on the Scotty dog.', identify: ['Lucency across the pars interarticularis'] },
        {
          type: 'table',
          title: 'Meyerding grading of spondylolisthesis',
          head: ['Grade', 'Slip'],
          rows: [['I', '0–25%'], ['II', '26–50%'], ['III', '51–75%'], ['IV', '76–100%'], ['V (spondyloptosis)', '>100%']],
        },
        { type: 'slide', n: 11, caption: 'Spondylolisthesis and Meyerding grading.', identify: ['Anterior slip of L5 on S1'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Spondylolysis: **adolescent athletes in repetitive hyperextension** (gymnasts, football linemen); pain with extension; usually **L5**.',
            'Spondylolisthesis: a **step-off** palpable at the lumbosacral spinous processes.',
            'Avoid **HVLA/extension** loading at a known spondylolisthesis.',
          ],
        },
      ],
    },

    {
      id: 'workup',
      title: 'Low back pain workup',
      nodes: [
        {
          type: 'list',
          items: [
            '**History:** OLD CARTS / OPQRST; prior episodes, mechanism, prior injuries, specialists, interventions; the **one-finger test** (point to where it hurts); PMH, meds, allergies, PSH, trauma, family, social, preventive care, ROS. Build a broad differential (**VINDICATE**), then narrow it.',
            '**Timing:** acute **<6 weeks**, subacute **6–12 weeks**, chronic **>12 weeks**.',
            '**Observation:** standing posture (anterior, posterior, lateral); **Adams forward bending test** (structural curve persists; functional resolves with sidebending).',
            '**Pulses:** **posterior tibial** (behind and below the medial malleolus), **dorsalis pedis** (lateral to the EHL tendon).',
          ],
        },
        {
          type: 'table',
          title: 'Neurologic tests to rule out radiculopathy',
          head: ['Level', 'DTR', 'Motor', 'Light touch'],
          rows: [
            ['**L2**', '—', 'Hip flexion, knee extension', 'Anterolateral thigh'],
            ['**L3**', 'Patellar', 'Knee extension', 'Just above the knee'],
            ['**L4**', '**Patellar**', 'Knee flexion, **ankle dorsiflexion**', '**Medial calf**'],
            ['**L5**', '—', '**Great toe (EHL) extension**', '**Lateral calf, top of foot**'],
            ['**S1**', '**Achilles**', '**Ankle plantarflexion**', '**Little toe** (lateral foot)'],
          ],
          caption: 'Lecture reflex levels: patellar **L3–4**, Achilles **S1–2**. Reflex scale: 0 absent, 1 decreased, **2 normal**, 3 brisk without clonus, 4 brisk with clonus (try the **Jendrassik** maneuver if hard to elicit). Strength scale 0–5; also check **fatigability**.',
        },
        {
          type: 'table',
          title: 'Strength by muscle',
          head: ['Movement (muscle)', 'Roots (nerve)'],
          rows: [
            ['Hip flexion (iliopsoas)', 'L1–L4 (femoral)'],
            ['Knee extension (quadriceps)', 'L2–L4 (femoral)'],
            ['Knee flexion (hamstrings)', '(L4) L5–S2 (S3) (tibial)'],
            ['Ankle dorsiflexion (tibialis anterior)', 'L4–L5 (deep fibular)'],
            ['Great toe extension (EHL)', 'L5–S1 (deep fibular)'],
            ['Ankle plantarflexion (gastrocnemius)', 'S1–S2 (tibial)'],
          ],
        },
        {
          type: 'table',
          title: 'Orthopedic tests',
          head: ['Test', 'How', 'Positive / meaning'],
          rows: [
            ['**Straight leg raise (Lasègue)**', 'Supine; stabilize the hip; lift the straight leg', 'Pain radiating **below the knee** between **30° and 70°** → nerve root irritation, most specifically **L5–S1** disc. **<30°** not radicular; **>70°** hamstrings, SI or facet. **Crossed or bilateral** → central disc / cauda equina. Sensitive (~97%) but not specific (~11%)'],
            ['**Femoral nerve stretch**', 'Prone; palm in the popliteal fossa; fully flex the knee (± hip extension = enhanced)', 'Anterior thigh and/or back pain → **upper lumbar disc** (L2–3, L3–4, L4–5); best single screen for upper lumbar radiculopathy'],
            ['**Schober**', 'Mark S1 and 10 cm above; full forward bend', 'Normal increase **4–5 cm** (lumbar flexibility only)'],
            ['**Modified Schober**', 'Mark S1, 10 cm above and 5 cm below', 'Increase **<5 cm** → reduced mobility (**spondyloarthropathies**, e.g., ankylosing spondylitis); sensitivity 25%, specificity 95%'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Straight leg raise.', identify: ['Hip stabilized, knee extended'] },
        { type: 'slide', n: 31, caption: 'Femoral nerve stretch test.', identify: ['Prone, knee fully flexed'] },
        { type: 'slide', n: 33, caption: 'Modified Schober test marks.', identify: ['S1, 10 cm above, 5 cm below'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Red flags before OMT (beyond lecture)',
          beyondLecture: true,
          items: [
            '**Cauda equina** (saddle anesthesia, urinary retention/incontinence, bilateral weakness) → emergency MRI.',
            '**Cancer** (history, weight loss, night pain, age >50), **infection** (fever, IV drug use, immunosuppression), **fracture** (trauma, osteoporosis, steroids), **AAA** (pulsatile mass, vascular risk).',
          ],
        },
      ],
    },

    {
      id: 'diagnosis',
      title: 'Lumbar segmental diagnosis',
      nodes: [
        {
          type: 'list',
          items: [
            'Lumbar superior facets: **BUM** (backward, upward, medial), near the **sagittal** plane → controlled flexion/extension; **rotation limited**, sidebending greater (ribs limit thoracic sidebending).',
            '**Regional ROM:** finger at **S1** (find L4, count down); test flexion, extension, SB, rotation; **active** to S1, then **passive** at the end. Lack of passive motion → restrictive (OMT-amenable) or **pathologic** (not amenable) barrier. **Stabilize the feet.**',
            'A **vertebral unit** = the vertebra and the one below (L3 FRSR = L3 on L4).',
            'To make a T or L diagnosis, assess motion in **at least 2 of 3** planes (rotation, sidebending, flexion/extension).',
          ],
        },
        {
          type: 'table',
          title: 'Segmental motion testing',
          head: ['Plane', 'Technique', 'Interpretation'],
          rows: [
            ['**Rotation**', 'Compress the soft tissue over **both TPs**, then add **anterior pressure on one TP**', 'Pushing the **right** TP anterior = **left rotation**. Easier/further = rotated that way'],
            ['**Sidebending**', 'Thumbs on the posterolateral TPs; **translate** toward midline', '**Left thumb pushing right (right translation) = left sidebending.** Easier = sidebent that way'],
            ['**Flexion/extension**', '**Sphinx test**: prone on elbows (extension), recheck the asymmetry', 'More **symmetric** in sphinx → **extended** SD; markedly **worse** → **flexed** SD; no change → neutral'],
          ],
        },
        { type: 'slide', n: 40, caption: 'Lumbar segmental rotation testing.', identify: ['Thumbs compressing over both TPs', 'Anterior pressure on one TP'] },
        { type: 'slide', n: 41, caption: 'Lumbar segmental sidebending testing by translation.', identify: ['Medial translation from one side'] },
        { type: 'slide', n: 43, caption: 'Sphinx (extension) test.', identify: ['Patient propped on elbows'] },
        { type: 'svg', title: 'From findings to diagnosis to MET setup', svg: dxSvg },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Lecture practice questions',
          items: [
            'Right L4 TP **posterior** → **rotated right**. Easier **right translation** → **sidebent left**. **No change in sphinx** → neutral. Diagnosis: **L4 N RR SL** (answer E).',
            'MET starting position = opposite in every plane: **L4 N RL SR** (answer F).',
            '"Type II, **twogether**": rotation and sidebending to the same side.',
          ],
        },
      ],
    },

    {
      id: 'met',
      title: 'Lumbar muscle energy: indications, contraindications and steps',
      nodes: [
        {
          type: 'table',
          head: ['Indications', 'Absolute contraindications', 'Relative contraindications'],
          rows: [
            ['SD without contraindications', 'No SD; no consent; unable/unwilling to follow directions', 'Undiagnosed joint swelling'],
            ['**Myofascial**: reduce hypertonicity, lengthen short muscle, stretch fibrotic muscle', 'Infection, hematoma or tear of the muscle', 'Positioning that compromises vasculature'],
            ['**Articular**: mobilize restricted joints, improve ROM', 'Fracture, avulsion or dislocation at the site', 'Open wound at the joint'],
            ['Secondary: circulation and respiration; balance neuromuscular tone; **tone hypotonic muscle**', 'Metastatic disease at the site; **acute reactive rheumatologic/inflammatory** conditions', ''],
          ],
          caption: 'PIR and joint mobilization are contraindicated in **acutely injured/painful** muscle (use RI) and when exertion could worsen the patient (e.g., ICU after MI). Clinical decision: if **risk exceeds benefit**, the technique is contraindicated.',
        },
        {
          type: 'list',
          title: 'Steps of seated lumbar MET',
          ordered: true,
          items: [
            'Look, move, feel; TART and **segmental diagnosis**.',
            'Balanced posture (adjust table height).',
            'Stand or sit on the side **opposite the rotational component** (opposite the "**speedbump**," the posterior TP).',
            'Position at the **feather edge** of the restrictive barrier (opposite the diagnosis).',
            'Explain direction, intensity (to match your force) and duration.',
            'Patient contracts until you **feel it at the monitoring hand** (often about **3–5 lb**).',
            'Hold **3–5 s**; relax together; wait at least **1–2 s**.',
            '**Take up the slack** to the new barrier; repeat **3–5×**.',
            '**Reassess** for the original dysfunction.',
          ],
        },
        {
          type: 'table',
          title: 'Seated examples',
          head: ['Diagnosis', 'Arm hold', 'Into the barrier', 'Patient effort', 'Monitor'],
          rows: [
            ['**L2–4 N RL SR** (Type I)', 'Physician on the **right**; arm **under** the right arm, **over** the left', 'Keep **neutral**; **sidebend left**, **rotate right** down through L3 (not L4). Apex = L3', 'Rotate **left**, sidebend **right**', 'L3/L4 interspace'],
            ['**L4 F RL SL** (Type II)', 'Physician on the right; arm over both shoulders', '**Extend** ("stick your belly out"); **sidebend right**, **rotate right** down through L4', '**Flex**, rotate left, sidebend left', 'L4/L5'],
            ['**L4 E RL SL** (Type II)', 'Physician on the right; arm over both shoulders', '**Flex** ("slouch"); **sidebend right**, **rotate right** down through L4', '**Extend**, rotate left, sidebend left', 'L4/L5'],
          ],
          caption: 'Arm holds: Type I (neutral) hold allows SB and rotation without F/E; the extension-SD hold increases AP girth to allow flexion; the flexion-SD hold allows extension.',
        },
        { type: 'slide', n: 54, caption: 'Arm holds for seated lumbar MET.', identify: ['Type I neutral hold', 'Type II extension-SD hold', 'Type II flexion-SD hold'] },
        { type: 'slide', n: 55, caption: 'Seated Type I MET: L2–4 NRLSR.', identify: ['Physician opposite the rotation', 'Monitoring the L3/L4 interspace'] },
        { type: 'slide', n: 58, caption: 'Seated Type II MET: L4 FRLSL ("stick your belly out").', identify: ['Extension, right SB, right rotation'] },
        { type: 'slide', n: 60, caption: 'Seated Type II MET: L4 ERLSL ("slouch forward").', identify: ['Flexion, right SB, right rotation'] },
      ],
    },

    {
      id: 'lateral',
      title: 'Lateral recumbent lumbar MET',
      nodes: [
        {
          type: 'list',
          items: [
            '**Initial position:** patient lies with the **posterior TP down** (rotated left → **left lateral recumbent**; rotated right → right lateral recumbent). Physician stands **in front** at the lumbar level.',
            '**Localize from above:** monitor the interspinous space; pull the **table-side arm/shoulder toward you** to rotate the torso down to and **including the upper vertebra** of the unit. **Type I:** pull the shoulder **caudad** (SB toward the table). **Type II:** pull **cephalad** (SB toward the ceiling).',
            '**Localize from below:** flex the hips and knees until motion reaches the **lower vertebra** of the unit. **Type I:** **lower the ankles toward the floor** (SB toward the table). **Type II:** **raise the ankles toward the ceiling** (SB toward the ceiling).',
            '**Why:** for L2 (the L2–L3 unit), L2 moves with the **torso** and L3 moves with the **pelvis**, so localize the torso down to L2 and the pelvis up to L3.',
            '**Muscles:** rotation is addressed through the **multifidi and rotatores**; sidebending through the **quadratus lumborum**.',
          ],
        },
        { type: 'slide', n: 63, caption: 'Lateral recumbent starting position: posterior TP down.', identify: ['Patient on the side of rotation'] },
        { type: 'slide', n: 64, caption: 'Localization from above: Type I vs Type II shoulder direction.', identify: ['Type I: shoulder caudad', 'Type II: shoulder cephalad'] },
        { type: 'slide', n: 65, caption: 'Localization from below by flexing hips and knees.', identify: ['Monitoring the interspinous space', 'Legs lowered (Type I) or raised (Type II)'] },
        {
          type: 'table',
          title: 'Lateral recumbent treatment effort',
          head: ['Type', 'Example', 'Positioning', 'Patient effort'],
          rows: [
            ['**Type I**', 'L2–4 N RL SR (monitor L3–4, apex)', '**Lower the ankles** until sidebending is localized', 'Push ankles **toward the ceiling** 3–5 s'],
            ['**Type II**', 'L3 E RL SL (monitor L3–4)', '**Lift the ankles** toward the ceiling', 'Push ankles **toward the floor** 3–5 s'],
          ],
          caption: 'Make sure the effort is strong enough that you feel the muscles engage at the monitoring hand. Then routine MET; **retest**.',
        },
        { type: 'slide', n: 68, caption: 'Lateral recumbent Type I: ankles lowered; patient pushes toward the ceiling.', identify: ['Ankles off the table edge'] },
        { type: 'slide', n: 70, caption: 'Lateral recumbent Type II: ankles raised; patient pushes toward the floor.', identify: ['Ankles lifted'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'A fracture of the pars interarticularis is called:',
      choices: [
        { text: 'Spondylosis', why: 'Degeneration/OA.' },
        { text: 'Spondylolysis', why: 'Correct.' },
        { text: 'Spondylolisthesis', why: 'Forward slip.' },
        { text: 'Spondylitis', why: 'Inflammation.' },
        { text: 'Spinal stenosis', why: 'Canal narrowing.' },
      ],
      answer: 1,
      explanation: '**Spondylolysis** = pars fracture ("collar on the Scotty dog").',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'On the oblique "Scotty dog" view, the pars interarticularis is the dog\'s:',
      choices: [
        { text: 'Nose', why: 'Transverse process.' },
        { text: 'Eye', why: 'Pedicle.' },
        { text: 'Neck', why: 'Correct.' },
        { text: 'Ear', why: 'Superior articular facet.' },
        { text: 'Front leg', why: 'Inferior articular facet.' },
      ],
      answer: 2,
      explanation: 'Pars = **neck**; a fracture looks like a collar.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A 40% anterior slip of L5 on S1 is which Meyerding grade?',
      choices: [
        { text: 'I', why: '0–25%.' },
        { text: 'II', why: 'Correct (26–50%).' },
        { text: 'III', why: '51–75%.' },
        { text: 'IV', why: '76–100%.' },
        { text: 'V', why: '>100%.' },
      ],
      answer: 1,
      explanation: 'Meyerding: I 0–25, **II 26–50**, III 51–75, IV 76–100, V >100.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A positive straight leg raise is radiating pain below the knee between:',
      choices: [
        { text: '0–15°', why: 'Too low.' },
        { text: '30–70°', why: 'Correct.' },
        { text: '70–90°', why: '>70° suggests tight hamstrings, SI or facets.' },
        { text: 'Any angle', why: 'No.' },
        { text: 'Only with hip extension', why: 'That is the femoral nerve stretch.' },
      ],
      answer: 1,
      explanation: 'SLR positive **30–70°**; <30° not radicular; >70° other causes.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which test best screens for an upper lumbar (L2–L4) disc herniation?',
      choices: [
        { text: 'Straight leg raise', why: 'Lower lumbar (L5–S1).' },
        { text: 'Femoral nerve stretch test', why: 'Correct.' },
        { text: 'Schober test', why: 'Flexibility only.' },
        { text: 'Adams test', why: 'Scoliosis.' },
        { text: 'Spurling', why: 'Cervical.' },
      ],
      answer: 1,
      explanation: 'Prone knee flexion (± hip extension) → anterior thigh pain = **FNST** positive.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A modified Schober test increase of less than 5 cm suggests:',
      choices: [
        { text: 'Normal lumbar mobility', why: 'Normal is ≥5 cm.' },
        { text: 'Decreased lumbar mobility, as in spondyloarthropathies', why: 'Correct.' },
        { text: 'L5–S1 disc herniation', why: 'SLR.' },
        { text: 'Scoliosis', why: 'Adams.' },
        { text: 'Hypermobility', why: 'Opposite.' },
      ],
      answer: 1,
      explanation: '<5 cm → reduced mobility (e.g., **ankylosing spondylitis**); specificity 95%.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In lumbar segmental testing, anterior pressure on the right transverse process produces:',
      choices: [
        { text: 'Right rotation', why: 'Pushing the right TP forward turns the body left.' },
        { text: 'Left rotation', why: 'Correct.' },
        { text: 'Right sidebending', why: 'No.' },
        { text: 'Flexion', why: 'No.' },
        { text: 'Extension', why: 'No.' },
      ],
      answer: 1,
      explanation: 'P→A on the **right** TP → **left rotation**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'During the sphinx test, a lumbar rotational asymmetry becomes more symmetric. The dysfunction is:',
      choices: [
        { text: 'Flexed', why: 'Would get worse in extension.' },
        { text: 'Extended', why: 'Correct.' },
        { text: 'Neutral', why: 'Would not change.' },
        { text: 'Cannot be determined', why: 'It can.' },
        { text: 'Type III', why: 'No such dysfunction.' },
      ],
      answer: 1,
      explanation: 'Sphinx = extension. Improves → **extended** SD; worsens → flexed.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'For seated lumbar MET, where does the physician stand?',
      choices: [
        { text: 'On the side of the rotation', why: 'Opposite side.' },
        { text: 'On the side opposite the rotational component (opposite the "speedbump")', why: 'Correct.' },
        { text: 'Directly in front', why: 'No.' },
        { text: 'Always on the right', why: 'No.' },
        { text: 'Always on the dominant side', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Rotated left → stand on the **right**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'For lateral recumbent lumbar MET, which side is down?',
      choices: [
        { text: 'The side of the anterior TP', why: 'The posterior TP goes down.' },
        { text: 'The side of the posterior TP (side of rotation)', why: 'Correct.' },
        { text: 'Always left', why: 'No.' },
        { text: 'The side of sidebending', why: 'No.' },
        { text: 'Either', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Rotated left → **left lateral recumbent** ("posterior TP down").',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'In lateral recumbent MET for a Type I lumbar dysfunction, how are the legs used to engage the sidebending barrier?',
      choices: [
        { text: 'Raise the ankles toward the ceiling', why: 'Type II.' },
        { text: 'Lower the ankles toward the floor', why: 'Correct.' },
        { text: 'Straighten the knees', why: 'No.' },
        { text: 'Cross the legs', why: 'No.' },
        { text: 'No leg positioning', why: 'Legs localize from below.' },
      ],
      answer: 1,
      explanation: 'Type I: **lower** the legs (SB toward the table); patient pushes them **up**. Type II: the opposite.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Which muscle is primarily addressed for the sidebending component in lateral recumbent lumbar MET?',
      choices: [
        { text: 'Multifidus', why: 'Rotation.' },
        { text: 'Rotatores', why: 'Rotation.' },
        { text: 'Quadratus lumborum', why: 'Correct.' },
        { text: 'Psoas', why: 'Not stated.' },
        { text: 'Gluteus maximus', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Lecture: rotation → **multifidi/rotatores**; sidebending → **quadratus lumborum**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old woman has low back pain. Her right L4 transverse process is posterior, and it is much easier to translate L4 to the right. Neither changes in the sphinx position. What is her somatic dysfunction?',
      choices: [
        { text: 'L4 F RR SR', why: 'Rotation and SB are opposite, and no F/E change.' },
        { text: 'L4 F RL SL', why: 'Wrong rotation.' },
        { text: 'L4 E RR SR', why: 'Same-side coupling, and no change in sphinx.' },
        { text: 'L4 E RL SL', why: 'Wrong.' },
        { text: 'L4 N RR SL', why: 'Correct.' },
      ],
      answer: 4,
      explanation: 'Lecture practice: posterior right TP → **RR**; easy **right translation** → **SL**; no sphinx change → **N**: **L4 NRRSL**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'For the patient above (L4 N RR SL), what is the starting position for lumbar MET?',
      choices: [
        { text: 'L4 N RR SL', why: 'That is the diagnosis (ease).' },
        { text: 'L4 N RL SR', why: 'Correct.' },
        { text: 'L4 F RL SR', why: 'Neutral.' },
        { text: 'L4 E RL SL', why: 'Same side.' },
        { text: 'L4 F RR SR', why: 'No.' },
      ],
      answer: 1,
      explanation: 'MET is direct: start in the **opposite** of the diagnosis: **L4 N RL SR** (lecture answer F).',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 42-year-old roofer has sharp low back pain after bending and twisting. At L3 the left TP is posterior and left sidebending is easier. The asymmetry gets much worse in the sphinx position. Vitals are normal; neuro exam is normal. What is the diagnosis, and how is he positioned for seated MET?',
      choices: [
        { text: 'L3 E RL SL; flex, rotate right, sidebend right', why: 'Worse in sphinx = flexed.' },
        { text: 'L3 F RL SL; extend ("belly out"), rotate right, sidebend right, physician on his right', why: 'Correct.' },
        { text: 'L3 N RL SR; neutral, rotate right, sidebend left', why: 'Same-side findings make it Type II.' },
        { text: 'L3 F RR SR; extend, rotate left, sidebend left', why: 'Rotation is left.' },
        { text: 'L3 F RL SL; flex, rotate left, sidebend left', why: 'That is the ease.' },
      ],
      answer: 1,
      explanation: 'Same-side RL SL → Type II; **worse in extension** → **flexed**: **L3 FRLSL**. Treat in **E RR SR**, physician **opposite the rotation** (right).',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 55-year-old man has back pain radiating down the posterior right leg to the lateral foot. Right SLR reproduces pain at 45°. The Achilles reflex is 1/4 on the right; plantarflexion is 4/5; the lateral foot is numb. Vitals are normal. Which root is most likely involved?',
      choices: [
        { text: 'L3', why: 'Knee extension and patellar reflex.' },
        { text: 'L4', why: 'Medial calf, patellar reflex, dorsiflexion.' },
        { text: 'L5', why: 'EHL, top of foot, no reflex.' },
        { text: 'S1', why: 'Correct.' },
        { text: 'S3', why: 'Perianal.' },
      ],
      answer: 3,
      explanation: '**S1**: Achilles reflex, plantarflexion, little toe/lateral foot. SLR positive 30–70°.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 26-year-old man has 6 months of morning low back stiffness that improves with exercise. His modified Schober increase is 3 cm. HLA-B27 is pending. Which condition is most consistent?',
      choices: [
        { text: 'Lumbar disc herniation', why: 'SLR, radicular pain.' },
        { text: 'Ankylosing spondylitis', why: 'Correct.' },
        { text: 'Spondylolysis', why: 'Extension pain in athletes.' },
        { text: 'Lumbar strain', why: 'Wouldn\'t restrict Schober like this.' },
        { text: 'Spinal stenosis', why: 'Older, neurogenic claudication.' },
      ],
      answer: 1,
      explanation: 'Modified Schober **<5 cm** → spondyloarthropathy (**ankylosing spondylitis**, "bamboo spine").',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A patient with L2–4 N RL SR is treated in the left lateral recumbent position. While monitoring L3–4, the physician lowers the ankles toward the floor to engage sidebending. What effort is requested?',
      choices: [
        { text: 'Push the ankles toward the floor', why: 'That is Type II.' },
        { text: 'Push the ankles toward the ceiling for 3–5 seconds against equal counterforce', why: 'Correct.' },
        { text: 'Rotate the pelvis forward forcefully', why: 'No.' },
        { text: 'Take a deep breath only', why: 'Not the lecture effort.' },
        { text: 'No effort; hold the position passively', why: 'MET requires effort.' },
      ],
      answer: 1,
      explanation: 'Type I lateral recumbent: legs **lowered**; patient pushes ankles **toward the ceiling**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 17-year-old gymnast has 2 months of low back pain that worsens with back walkovers (extension). Vitals are normal; neuro exam is normal. An oblique lumbar X-ray shows a lucent "collar" on the L5 Scotty dog. Which statement guides OMT?',
      choices: [
        { text: 'Proceed with HVLA extension thrust to L5', why: 'Avoid extension/HVLA at a pars defect.' },
        { text: 'Spondylolysis; avoid extension and thrust forces at L5, consider gentle techniques elsewhere and activity modification', why: 'Correct.' },
        { text: 'It is spondylosis; normal for age', why: 'No.' },
        { text: 'MET is absolutely contraindicated everywhere', why: 'Only at the site.' },
        { text: 'Grade V spondylolisthesis', why: 'A collar is a pars defect, not a slip grade.' },
      ],
      answer: 1,
      explanation: 'Collar on the Scotty dog = **spondylolysis** (pars fracture). Fracture at the site is an absolute MET contraindication; avoid extension loading (beyond lecture).',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A physician finds an isolated L5 Type II dysfunction at the base of a Type I L1–L4 group curve. Which should be treated first, per the lecture?',
      choices: [
        { text: 'The Type I group', why: 'It is compensatory.' },
        { text: 'The Type II segment', why: 'Correct.' },
        { text: 'Neither; observe', why: 'No.' },
        { text: 'The thoracic spine', why: 'Not described.' },
        { text: 'Both simultaneously with HVLA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Type II is "**non-physiologic**" and **treated first**; Type I groups are often compensatory.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 60-year-old woman on day 1 after an acute anterior MI in the CCU has low back somatic dysfunction. BP 112/70 mm Hg, HR 88/min. Which MET approach is safest?',
      choices: [
        { text: 'Post-isometric relaxation with strong effort', why: 'Exertion is contraindicated.' },
        { text: 'Joint mobilization using muscle force', why: 'Exertion is contraindicated.' },
        { text: 'Respiratory assistance, reciprocal inhibition or crossed extensor (minimal effort)', why: 'Correct.' },
        { text: 'Isolytic lengthening', why: 'Forceful.' },
        { text: 'HVLA', why: 'Not MET, and inappropriate here.' },
      ],
      answer: 2,
      explanation: 'Lecture: patients who could worsen with exertion (ICU after MI) avoid PIR and joint mobilization; low-effort MET types remain options.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'For an L2 F RL SL treated in lateral recumbent, the physician localizes from below by flexing the hips. Up to which vertebra should motion be felt, and why?',
      choices: [
        { text: 'L2, because L2 moves with the pelvis', why: 'L2 moves with the torso.' },
        { text: 'L3, because the lower vertebra of the unit (L3) moves with the pelvis, localizing to the L2–3 joint', why: 'Correct.' },
        { text: 'L1', why: 'Above the unit.' },
        { text: 'S1 only', why: 'Too low.' },
        { text: 'L5', why: 'Too low.' },
      ],
      answer: 1,
      explanation: 'Lecture: L2 moves with the **torso** (localize from above to L2); L3 moves with the **pelvis** (localize from below to L3).',
      omm: true,
    },
  ],
}
