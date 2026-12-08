// Source: OPP/S26 Cervical MET Canvas (1).pptx — Ethan Worthington, DO (79 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const cervSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cervical motion summary: OA, AA, and C2 to C7">
<style>
.cv-t{fill:var(--ink);font-size:14px;font-weight:700}
.cv-s{fill:var(--muted);font-size:11px}
.cv-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<g>
<rect x="10" y="20" width="210" height="290" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="cv-t" x="115" y="46" text-anchor="middle" fill="var(--c1)">OA (C0–C1)</text>
<text class="cv-b" x="115" y="74" text-anchor="middle">Major: FLEXION / EXTENSION</text>
<text class="cv-s" x="115" y="96" text-anchor="middle">Minor: SB + rotation</text>
<text class="cv-b" x="115" y="118" text-anchor="middle">OPPOSITE sides</text>
<text class="cv-s" x="115" y="136" text-anchor="middle">"like Type I" but in F, N or E</text>
<text class="cv-s" x="115" y="162" text-anchor="middle">Why: condyles angle inferiorly</text>
<text class="cv-s" x="115" y="176" text-anchor="middle">lateral → medial + contralateral</text>
<text class="cv-s" x="115" y="190" text-anchor="middle">alar ligament</text>
<text class="cv-s" x="115" y="216" text-anchor="middle">Test: translation of the occiput</text>
<text class="cv-s" x="115" y="230" text-anchor="middle">in neutral, flexion, extension</text>
<text class="cv-b" x="115" y="262" text-anchor="middle">e.g. OA E SR RL</text>
<text class="cv-s" x="115" y="280" text-anchor="middle">treat in F SL RR</text>
</g>
<g>
<rect x="235" y="20" width="210" height="290" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="cv-t" x="340" y="46" text-anchor="middle" fill="var(--c3)">AA (C1–C2)</text>
<text class="cv-b" x="340" y="74" text-anchor="middle">Major: ROTATION</text>
<text class="cv-s" x="340" y="96" text-anchor="middle">~50% of all cervical rotation</text>
<text class="cv-s" x="340" y="110" text-anchor="middle">atlas rotates about the dens</text>
<text class="cv-s" x="340" y="136" text-anchor="middle">F, E, SB minor; rarely</text>
<text class="cv-s" x="340" y="150" text-anchor="middle">involved in dysfunction</text>
<text class="cv-s" x="340" y="182" text-anchor="middle">Test: FULLY FLEX the neck</text>
<text class="cv-s" x="340" y="196" text-anchor="middle">(locks C2–C7), then rotate</text>
<text class="cv-s" x="340" y="210" text-anchor="middle">never test in extension</text>
<text class="cv-b" x="340" y="262" text-anchor="middle">e.g. AA RL</text>
<text class="cv-s" x="340" y="280" text-anchor="middle">rotate RIGHT to barrier</text>
</g>
<g>
<rect x="460" y="20" width="210" height="290" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="cv-t" x="565" y="46" text-anchor="middle" fill="var(--c6)">C2–C7</text>
<text class="cv-b" x="565" y="74" text-anchor="middle">SB + rotation</text>
<text class="cv-b" x="565" y="94" text-anchor="middle">SAME side</text>
<text class="cv-s" x="565" y="112" text-anchor="middle">"like Type II" but in F, N or E;</text>
<text class="cv-s" x="565" y="126" text-anchor="middle">may involve several segments</text>
<text class="cv-s" x="565" y="152" text-anchor="middle">Why: uncovertebral joints +</text>
<text class="cv-s" x="565" y="166" text-anchor="middle">facets facing BUM, toward the eyes</text>
<text class="cv-s" x="565" y="192" text-anchor="middle">Test: translate articular pillars</text>
<text class="cv-s" x="565" y="206" text-anchor="middle">R→L = SB right; rotation follows;</text>
<text class="cv-s" x="565" y="220" text-anchor="middle">recheck in F and E</text>
<text class="cv-b" x="565" y="262" text-anchor="middle">e.g. C3 F RR SR</text>
<text class="cv-s" x="565" y="280" text-anchor="middle">treat in E RL SL</text>
</g>
</svg>`

export default {
  summary: [
    '**Cervical mechanics (high-yield):** **OA** = mainly **flexion/extension**; **sidebending and rotation to OPPOSITE sides** (like Type I, but in F, N or E), from the **angled condyles + contralateral alar ligament**. **AA** = **rotation** (atlas around the dens; **~50% of cervical rotation**); dysfunction is essentially **rotation only**. **C2–C7** = **sidebending and rotation to the SAME side** (like Type II, but in F, N or E; may span several segments), from the **uncovertebral joints** and facets facing **toward the eyes**.',
    '**Testing:** **AA** in **full flexion** (locks C2–C7), then rotate; **never test with the neck extended**; name the free side (restricted right → **AA RL**). **C2–C7:** translate the **articular pillars** (right → left = **right sidebending**); rotation follows SB; recheck in flexion/extension to about C4. **OA:** translate the occiput in neutral, flexion and extension; actively, chin deviation shows the rotation, and deviation **worse in flexion = extension SD**.',
    '**Cervical MET:** same 10 steps as all MET. **AA RL:** rotate **right** to the feather edge; patient rotates **left** against equal force (or very gently right for **reciprocal inhibition** in acute pain); 3–5 s × 3–5. **C3 FRSR (PIR):** sit on the side of the rotation; MCP at the articular pillar; flex to C3, extend slightly, **rotate and sidebend left**; patient pushes **right**. **OA ESRRL:** position **F SL RR**; patient gently straightens the head.',
    '**Safety:** **position of danger = hyperextension + rotation**; **vertebral artery test** (right rotation tests the **left** VA); stop with **dizziness, nausea, vomiting, visual changes, vertigo** (vertebrobasilar insufficiency). **Spurling** (extension + SB + rotation to the tested side + axial compression; specificity 93%) reproduces radicular pain below the shoulder. Watch for **dens/Jefferson/hangman fractures**, **RA** and **Down syndrome** (atlantoaxial instability). "**A man\'s neck is not a bull\'s neck**": start low, go slow.',
    'Uses: cervicalgia, sprains/strains, **tension and migraine headache**, arthritis, URIs, otitis, sinusitis, pharyngitis, swallowing/speech disorders, thyroid conditions. The **myodural bridge** (rectus capitis posterior minor to the dura) may explain **cervicogenic headache**: the dura shares the innervation of **C1–C3**. Avoid direct articular techniques in **infants** (low tone) and fragile **elderly** patients (less OMT, more often).',
  ],

  sections: [
    {
      id: 'anatomy',
      title: 'Upper cervical anatomy and biomechanics',
      nodes: [
        { type: 'svg', title: 'OA vs AA vs C2–C7', svg: cervSvg },
        {
          type: 'table',
          head: ['Joint', 'Structure', 'Major motion', 'Minor motion / coupling'],
          rows: [
            ['**OA (occiput–atlas)**', 'Two mechanically linked joints; oval, **concave** lateral masses (part of a sphere with the cranium); axes run obliquely, **converging anteriorly**', '**Flexion / extension** (transverse axis)', 'Rotation (vertical) and sidebending (AP axis) to **opposite sides**'],
            ['**AA (atlas–axis)**', '**3 joints**: 1 median (dens and anterior arch) + 2 lateral; lateral facets are **both convex** (even cartilage makes them biconvex) → "**wobble**"; **no ligamentum flavum** (loose AA membrane)', '**Rotation**, atlas around the dens; **~50%** of cervical rotation', 'Flexion, extension, SB: rarely involved in SD'],
            ['**C2–C7 (typical)**', 'Facets angled **toward the eyes** (BUM); **uncovertebral joints** (C3–7); **articular pillars** instead of typical TPs; foramina for the **vertebral artery**', 'Flexion/extension, SB, rotation', 'SB and rotation to the **same side**'],
          ],
          caption: 'Upper cervical complex (OA + AA) gives ~**60°** of axial rotation; lower cervicals ~**30°**. Uncovertebral joints add stability, which helps explain why cervical radiculopathies are less common than lumbar.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why OA sidebending and rotation are opposite',
          items: [
            'Left rotation of the occiput: the **right condyle glides anteriorly** on the right lateral mass of the atlas.',
            'At the same time the **alar ligament** wraps around the dens and **tightens**, translating the right condyle **2–3 mm to the left**.',
            'That translation = occipital **sidebending to the right**. So **rotation left → sidebending right**.',
            'Bony contribution: the condyles **angle inferiorly from lateral to medial**.',
          ],
        },
        {
          type: 'list',
          title: 'Ligaments and other structures',
          items: [
            '**Alar ligament ("brake")**: from the posterolateral **dens** over the atlas to the **medial tubercles of the occipital condyles**; limits rotation.',
            '**Transverse ligament of the atlas**: in the dens\'s posterior groove; **stops anterior gliding** of the atlas on the axis and limits gapping.',
            '**Myodural bridge**: connective tissue between **rectus capitis posterior minor** and the **dura**. Traction transmits to the pain-sensitive dura, which is innervated by the nerves of the **upper 3 cervical segments**, a basis for **cervicogenic headache**.',
          ],
        },
        { type: 'slide', n: 8, caption: 'OA joint: spherical surfaces with three axes.', identify: ['Vertical axis (rotation)', 'Transverse axis (flexion/extension)', 'AP axis (lateral flexion)'] },
        { type: 'slide', n: 16, caption: 'OA motion: sidebending and rotation to opposite sides.', identify: ['Rotate left / sidebend right', 'Rotate right / sidebend left'] },
        { type: 'slide', n: 24, caption: 'Lower cervical joints (C3–C7).', identify: ['Uncovertebral joints', 'Articular pillars', 'Transverse foramina for the vertebral artery'] },
        {
          type: 'table',
          title: 'Rotation-to-sidebending ratio (Kapandji)',
          head: ['Level', 'Ratio'],
          rows: [['C2', '2° rotation : 3° sidebending'], ['C7', '1° rotation : 7.5° sidebending']],
          caption: 'Rotation per degree of sidebending **decreases** from C2 to C7 as the facet incline increases.',
        },
        {
          type: 'table',
          title: 'Summary of cervical motion and dysfunction',
          head: ['Region', 'Behaves like', 'Difference'],
          rows: [
            ['**OA**', '**Type I**: SB and rotation **opposite**', 'Occurs in flexion, neutral **or** extension; F/N/E doesn\'t change the opposite coupling'],
            ['**AA**', 'Rotation only', '—'],
            ['**C2–C7**', '**Type II**: SB and rotation **same side**', 'Occurs in F, N **or** E; F/N/E doesn\'t change it; may involve multiple segments'],
          ],
        },
        { type: 'slide', n: 61, caption: 'Facet mechanics: a dysfunctional facet stays open (flexed) or closed (extended).', identify: ['Open facet in flexion', 'Closed facet in extension'] },
      ],
    },

    {
      id: 'exam',
      title: 'Cervical exam, special tests and safety',
      nodes: [
        {
          type: 'list',
          items: [
            'Complete history, ROS and **neurologic** exam: strength 0–5, reflexes 0–4 (**C5 biceps, C6 brachioradialis, C7 triceps**), sensation (C5 lateral arm, C6 thumb/index, C7 middle finger, C8 ring/little, T1 medial elbow).',
            'Osteopathic exam: skin, static asymmetry (lordosis); active then passive ROM (monitor **T1**: flexion/extension **45–90°**, rotation **70–90°**, sidebending **30–45°**); TART; segmental testing.',
          ],
        },
        {
          type: 'table',
          head: ['Test', 'How', 'Positive'],
          rows: [
            ['**Spurling maneuver** (foraminal compression)', 'Head into **extension**, **sidebending and rotation toward the tested side**, then **axial compression**', 'Pain, numbness or paresthesia **radiating below the shoulder** on that side. Sensitivity 30%, **specificity 93%**'],
            ['**Vertebral artery test**', 'Extension + rotation (C1 rotated on C2)', '**Right rotation tests the LEFT vertebral artery**; dizziness, light-headedness, near-syncope → **no cervical extension techniques**'],
          ],
        },
        { type: 'slide', n: 45, caption: 'Spurling maneuver.', identify: ['Extension, sidebending and rotation toward the tested side', 'Axial compression'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Posterior fossa (vertebrobasilar insufficiency) symptoms',
          text:
            '**Nausea, vomiting, visual disturbance, vertigo**, etc. Use caution with **cervical spondylosis** or known VBI; use clinical judgment and imaging, and match the OMT type to the patient.',
        },
        {
          type: 'table',
          title: 'Contraindications to cervical MET',
          head: ['Category', 'Examples'],
          rows: [
            ['Structural', '**Fracture, dislocation**, **rheumatologic conditions causing instability**'],
            ['Tissue', 'Painful tissue damage (tears, hematoma); **infection** of ligaments, tendons, muscles or joints'],
            ['Neuro/vascular', '**Centrally mediated** spasm; positioning that compromises vessels; **evocation of increased neurologic symptoms**'],
            ['Patient', 'Uncooperative or incapable of cooperation'],
          ],
        },
        {
          type: 'list',
          title: 'Upper cervical injuries to rule out',
          items: [
            '**Traumatic atlanto-occipital subluxation**.',
            '**Jefferson fracture** (C1 burst from axial load) and **hangman fracture** (C2 pars/pedicle, hyperextension).',
            '**Dens (odontoid) fractures**, types I–III. In ED neck patients, **always check for dens fracture**.',
            'Caution with upper cervical MET in **Down syndrome** (dens anomalies, lax ligaments, hypotonia) and **rheumatoid arthritis** (transverse ligament laxity) → **atlantoaxial instability**.',
          ],
        },
        { type: 'slide', n: 52, caption: 'Fractures of C1 and C2: hangman and Jefferson.', identify: ['Hangman fracture of C2', 'Jefferson burst fracture of C1'] },
        { type: 'slide', n: 54, caption: 'Odontoid (dens) fracture types I–III.', identify: ['Type I tip', 'Type II base (most common, unstable)', 'Type III into the C2 body'] },
        {
          type: 'list',
          title: 'Special populations',
          items: [
            '**Infants:** decreased tone, so **no direct articular** techniques; mind ossification/growth plates in older children.',
            '**Elderly/chronic disease** (stenosis, DDD, osteoporosis, spurs, vascular disease): **avoid direct articular** techniques; give **less OMT more often**.',
            '"Examine a person, not a neck." "**A man\'s neck is not a bull\'s neck.**" **Start low and go slow.**',
          ],
        },
      ],
    },

    {
      id: 'diagnosis',
      title: 'Cervical segmental diagnosis',
      nodes: [
        {
          type: 'list',
          title: 'AA motion testing',
          ordered: true,
          items: [
            'Patient supine; physician at the head.',
            '**Fully flex** the cervical spine down to the cervicothoracic junction (without flexing the thoracics). This locks the lower cervicals.',
            'Slowly rotate to the barrier each way; note decreased ROM.',
            '**Name it for the free side**: restricted right rotation → **AA RL**.',
            '**Never test with the head and neck extended.**',
          ],
        },
        { type: 'slide', n: 63, caption: 'AA motion testing in full cervical flexion.', identify: ['Neck fully flexed', 'Rotation compared side to side'] },
        {
          type: 'list',
          title: 'C2–C7 motion testing',
          ordered: true,
          items: [
            'Sit at the head; support the head; **translate the lateral borders of the articular pillars** until you find a restricted single segment.',
            'Sidebending: translate in **neutral** from right to left (= **right SB**) and left to right (= left SB).',
            '**Rotation is the same as the sidebending.**',
            'Retest in **flexion and extension** (to about C4) to see which improves → F or E.',
          ],
        },
        { type: 'slide', n: 65, caption: 'C2–C7 testing by lateral translation of the articular pillars.', identify: ['Fingers on the articular pillars', 'Translation right to left = right sidebending'] },
        {
          type: 'list',
          title: 'OA motion testing',
          items: [
            '**Active:** hands lightly at the sides of the head (keep it on the table). Patient tucks the chin, then lifts it high. If the deviation is **pronounced in flexion** → **extension** SD; **pronounced in extension** → **flexion** SD. Chin deviates **left → OA rotated left**; right → rotated right.',
            '**Passive:** fingerpads at the base of the occiput, fingertips just off the atlas. In neutral, **translate the occiput** each way (slight OA sidebending); repeat in slight **extension** and slight **flexion**, noting where the asymmetry resolves or worsens.',
          ],
        },
        { type: 'slide', n: 71, caption: 'OA active motion testing.', identify: ['Chin tuck and chin lift', 'Direction of chin deviation'] },
        { type: 'slide', n: 74, caption: 'OA FSRRL testing: "look up toward me."', identify: ['Head stays on the table'] },
        { type: 'slide', n: 75, caption: 'OA ESLRR testing: "tuck your chin."', identify: ['Chin tuck while keeping the head down'] },
        { type: 'slide', n: 76, caption: 'OA passive motion testing by translating the occiput.', identify: ['Fingerpads at the occipital base'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Translation logic: pushing the segment **to the left** produces **right sidebending**. If right translation (= left SB) is easier, the segment is **sidebent left**.',
            'For **OA**, rotation is **opposite** the sidebending. For **C2–C7**, rotation is the **same** as the sidebending. For **AA**, test rotation only.',
          ],
        },
      ],
    },

    {
      id: 'treatment',
      title: 'Cervical muscle energy treatment',
      nodes: [
        {
          type: 'list',
          title: 'Types available',
          items: [
            'Post-isometric relaxation; joint mobilization using muscle force; respiratory assistance; **oculocephalic/oculocervical** reflex; reciprocal inhibition; crossed extensor; isokinetic strengthening; isolytic lengthening; using muscle force in one region to move another.',
            '**Oculocervical** = eye movements activate/inhibit **neck** muscles; **oculocephalic** = **head** muscles; **oculocephalogyric crisis** = a drug reaction (rolling eyes, extrapyramidal). Instead of neck muscles, direct the **eyes toward neutral**.',
          ],
        },
        {
          type: 'table',
          title: 'Lecture treatments',
          head: ['Diagnosis', 'Setup (into the barrier)', 'Patient effort', 'Then'],
          rows: [
            ['**AA RL**', 'Supine; physician at the head. Flex the head (C0–C1) to the barrier, or leave it neutral. **Rotate right** to the restrictive barrier', 'Rotate the head **left** against equal force. Acute pain: **very gently rotate or look right** (reciprocal inhibition)', '3–5 s; relax; rotate **right** to the new barrier; 3–5×; reassess'],
            ['**C3 F RR SR** (PIR)', 'Sit at the head on the side of the **rotation**; right **1st MCP** at the C3 articular pillar, heel of hand against the occiput; cradle the head; **flex** occiput–C3 until C3 engages C4, then **extend slightly**; **rotate and sidebend left** to the barriers', 'Rotate the head **right** against equal force (acute: gently **look left**, oculocervical/RI)', 'Reposition: left rotation, left SB, extension; 3–5×; reassess'],
            ['**OA E SR RL**', 'Position at the feather edge in all three planes: **F SL RR**', '"Move **slightly to straighten the head on the neck**"', 'Routine MET steps; retest'],
          ],
        },
        { type: 'slide', n: 64, caption: 'AA treatment for AA rotated left.', identify: ['Head rotated right to the barrier', 'Patient rotates left against counterforce'] },
        { type: 'slide', n: 68, caption: 'C2–7 post-isometric relaxation: C3 FRSR.', identify: ['MCP at the articular pillar', 'Rotation and sidebending left with slight extension'] },
        { type: 'slide', n: 77, caption: 'Sample OA treatment: diagnosis ESRRL, position FSLRR.', identify: ['Head flexed, sidebent left, rotated right'] },
        {
          type: 'list',
          title: 'Steps and errors (same for every region)',
          items: [
            'Feather edge → explain → contract against equal counterforce **3–5 s** → relax together → sense relaxation → **take up slack** → repeat **3–5×** → **retest**.',
            'Errors: wrong diagnosis; poor localization; not monitoring; **too forceful**; **too short**; repositioning before full relaxation; forgetting to retest.',
            'Most common complication: **soreness/stiffness, 24–36 h**.',
          ],
        },
        {
          type: 'list',
          title: 'Common presentations for cervical MET',
          items: [
            'Musculoskeletal: sprains/strains, **cervicalgia**, **migraine and tension headache**, arthritis.',
            'Infectious: **URI, ear infections, sinusitis, pharyngitis** (improving lymphatic and autonomic function).',
            'Other: swallowing and speech disorders; thyroid conditions.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'What is the major motion of the atlantoaxial (AA) joint?',
      choices: [
        { text: 'Flexion/extension', why: 'OA major motion.' },
        { text: 'Rotation', why: 'Correct.' },
        { text: 'Sidebending', why: 'Minor.' },
        { text: 'Translation', why: 'No.' },
        { text: 'Circumduction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'AA = **rotation** (atlas about the dens), ~**50%** of cervical rotation.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'At the OA joint, sidebending and rotation occur:',
      choices: [
        { text: 'To the same side', why: 'C2–C7.' },
        { text: 'To opposite sides', why: 'Correct.' },
        { text: 'Only in neutral', why: 'In F, N or E.' },
        { text: 'Not at all', why: 'Minor motions exist.' },
        { text: 'Only with extension', why: 'No.' },
      ],
      answer: 1,
      explanation: 'OA: SB and rotation **opposite** (Type I-like), whether flexed, neutral or extended.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'C2–C7 sidebending and rotation couple:',
      choices: [
        { text: 'To opposite sides', why: 'OA.' },
        { text: 'To the same side', why: 'Correct.' },
        { text: 'Only in flexion', why: 'Any F/N/E.' },
        { text: 'Rotation only', why: 'AA.' },
        { text: 'Unpredictably', why: 'No.' },
      ],
      answer: 1,
      explanation: 'C2–C7 = **same side** (Type II-like), regardless of F/N/E.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'Why is the cervical spine fully flexed when testing AA rotation?',
      choices: [
        { text: 'To stretch the SCM', why: 'No.' },
        { text: 'To lock the lower cervical segments so rotation isolates the AA', why: 'Correct.' },
        { text: 'To test the vertebral artery', why: 'That uses extension.' },
        { text: 'To open the foramina', why: 'Not the purpose.' },
        { text: 'It isn\'t; extension is used', why: 'Never test in extension.' },
      ],
      answer: 1,
      explanation: 'Full flexion eliminates most accessory motion of the lower cervicals.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'A patient has restricted right rotation during AA testing. The diagnosis is:',
      choices: [
        { text: 'AA RR', why: 'Named for the free side.' },
        { text: 'AA RL', why: 'Correct.' },
        { text: 'OA RL', why: 'Wrong joint.' },
        { text: 'C2 SR', why: 'Wrong joint.' },
        { text: 'AA SL', why: 'AA is rotation only.' },
      ],
      answer: 1,
      explanation: 'Restricted right → free left → **AA RL**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'During C2–C7 testing, translating a segment from right to left tests:',
      choices: [
        { text: 'Left sidebending', why: 'That is left-to-right translation.' },
        { text: 'Right sidebending', why: 'Correct.' },
        { text: 'Flexion', why: 'No.' },
        { text: 'Left rotation', why: 'No.' },
        { text: 'Extension', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Push **right → left** = **right sidebending**; rotation follows to the same side.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'What causes rotation of the occiput to produce sidebending to the opposite side?',
      choices: [
        { text: 'The transverse ligament', why: 'Stops anterior glide of the atlas.' },
        { text: 'The alar ligament plus inferiorly angled condyles', why: 'Correct.' },
        { text: 'Uncovertebral joints', why: 'C3–C7.' },
        { text: 'The ligamentum flavum', why: 'Absent at AA.' },
        { text: 'The SCM', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **alar ligament** tightens and translates the condyle 2–3 mm; condyles angle inferior lateral → medial.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Which structure stops anterior gliding of the atlas on the axis?',
      choices: [
        { text: 'Alar ligament', why: 'Limits rotation ("brake").' },
        { text: 'Transverse ligament of the atlas', why: 'Correct.' },
        { text: 'Ligamentum nuchae', why: 'Posterior midline.' },
        { text: 'Anterior longitudinal ligament', why: 'No.' },
        { text: 'Tectorial membrane', why: 'Not on the slide.' },
      ],
      answer: 1,
      explanation: 'The **transverse ligament** sits behind the dens; laxity (RA, Down syndrome) → AA instability.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A positive Spurling maneuver produces:',
      choices: [
        { text: 'Neck pain only', why: 'Must radiate below the shoulder.' },
        { text: 'Pain or paresthesia radiating below the shoulder into the arm on the tested side', why: 'Correct.' },
        { text: 'Dizziness', why: 'VA test.' },
        { text: 'Headache only', why: 'No.' },
        { text: 'Pain on the opposite side', why: 'Same side.' },
      ],
      answer: 1,
      explanation: 'Spurling: extension + SB + rotation toward the side + axial compression → **radicular** symptoms; specificity 93%.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The myodural bridge connects which muscle to the dura?',
      choices: [
        { text: 'Rectus capitis posterior minor', why: 'Correct.' },
        { text: 'Splenius capitis', why: 'No.' },
        { text: 'Trapezius', why: 'No.' },
        { text: 'Obliquus capitis superior', why: 'Not the classic bridge.' },
        { text: 'Longus colli', why: 'Anterior.' },
      ],
      answer: 0,
      explanation: '**RCPm → dura**; dural traction can cause **cervicogenic headache** (dura innervated by C1–C3 nerves).',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'f11',
      stem: 'Which patients warrant particular caution with upper cervical MET because of atlantoaxial instability?',
      choices: [
        { text: 'Marathon runners', why: 'No.' },
        { text: 'Patients with Down syndrome or rheumatoid arthritis', why: 'Correct.' },
        { text: 'Patients with tension headache', why: 'An indication.' },
        { text: 'Patients with URIs', why: 'An indication.' },
        { text: 'Teenagers', why: 'Not specifically.' },
      ],
      answer: 1,
      explanation: 'Down syndrome (dens anomalies, lax ligaments, hypotonia) and RA (altered ligaments).',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'During active OA motion testing, the chin deviation is pronounced when the patient tucks the chin (OA flexion). The OA dysfunction is:',
      choices: [
        { text: 'Flexed', why: 'Would be pronounced in extension.' },
        { text: 'Extended', why: 'Correct.' },
        { text: 'Neutral', why: 'No.' },
        { text: 'Rotated only', why: 'No.' },
        { text: 'Cannot be determined', why: 'It can.' },
      ],
      answer: 1,
      explanation: 'Deviation pronounced in **flexion** → **extension** SD (the restricted direction exaggerates asymmetry).',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 35-year-old woman has neck pain turning her head to the right. With her neck fully flexed, rotation is 80° to the left but 45° to the right. Vitals are normal; neuro exam is normal. What is the diagnosis and MET setup?',
      choices: [
        { text: 'AA RR; rotate left to the barrier, patient rotates right', why: 'Named for the free side (left).' },
        { text: 'AA RL; rotate right to the feather edge, patient rotates left against equal force 3–5 s', why: 'Correct.' },
        { text: 'OA E SR RL; flex', why: 'OA isn\'t tested this way.' },
        { text: 'C4 RR SR; translate', why: 'C2–C7 testing is by translation.' },
        { text: 'No dysfunction; normal asymmetry', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Flexion-locked rotation restricted right → **AA RL**. MET: rotate **right** to the barrier; patient rotates **left** (lecture AA treatment).',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old has acute, very painful neck spasm with AA RL. Strong neck contraction hurts. How should the AA MET be modified?',
      choices: [
        { text: 'Use 30–50 lb of force', why: 'Too much.' },
        { text: 'Have the patient very gently rotate or look to the right (into the barrier): reciprocal inhibition/oculocervical', why: 'Correct.' },
        { text: 'HVLA instead', why: 'Not indicated in acute pain.' },
        { text: 'Extend the neck to test the AA', why: 'Never test the AA in extension.' },
        { text: 'Skip treatment', why: 'Options exist.' },
      ],
      answer: 1,
      explanation: 'Lecture note: in acute, painful dysfunction the patient may **very gently rotate or look to the right** (RI).',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'Translating C3 from left to right is easy and from right to left is restricted. The findings improve in flexion and worsen in extension. Vitals are normal. What is the diagnosis?',
      choices: [
        { text: 'C3 F SR RR', why: 'Left-to-right translation = left SB; that is the easy one.' },
        { text: 'C3 F SL RL', why: 'Correct.' },
        { text: 'C3 E SL RL', why: 'Improves in flexion = flexed.' },
        { text: 'C3 F SL RR', why: 'C2–C7 couple to the same side.' },
        { text: 'C3 N SL RR', why: 'Changes with F/E; same-side coupling.' },
      ],
      answer: 1,
      explanation: 'Easy left-to-right translation = **left SB**; rotation same side (**RL**); better in **flexion** → **C3 FSLRL** (= FRLSL).',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'An OA dysfunction is diagnosed as OA E SR RL. Which treatment position is correct for MET?',
      choices: [
        { text: 'E SR RL', why: 'That is the ease.' },
        { text: 'F SL RR', why: 'Correct.' },
        { text: 'F SR RR', why: 'OA couples opposite.' },
        { text: 'E SL RR', why: 'Extension is the ease.' },
        { text: 'N SL RL', why: 'Same-side coupling at the OA is wrong.' },
      ],
      answer: 1,
      explanation: 'Lecture sample OA treatment: diagnosis **ESRRL** → position **FSLRR**; patient gently straightens the head.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 61-year-old man with cervical spondylosis becomes dizzy and nauseated, with blurred vision, when his head is extended and rotated right for treatment. BP 148/86 mm Hg. What should the physician do?',
      choices: [
        { text: 'Continue; dizziness is a normal OMT response', why: 'It signals VBI.' },
        { text: 'Stop; avoid cervical extension/rotation techniques; this suggests left vertebral artery compromise', why: 'Correct.' },
        { text: 'Thrust to finish quickly', why: 'Dangerous.' },
        { text: 'Rotate further to the right', why: 'Worsens it.' },
        { text: 'Switch to the left side and repeat', why: 'Stop first.' },
      ],
      answer: 1,
      explanation: '**Right rotation tests the left VA**; posterior fossa symptoms → **stop**; avoid extension techniques.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 48-year-old electrician has neck pain radiating to the right thumb and index finger with a reduced right brachioradialis reflex. Extending, right-sidebending and right-rotating the neck with axial compression reproduces arm pain. Which root and test?',
      choices: [
        { text: 'C5; Spurling', why: 'C5: deltoid, biceps reflex, lateral arm.' },
        { text: 'C6; positive Spurling', why: 'Correct.' },
        { text: 'C7; VA test', why: 'C7: middle finger, triceps.' },
        { text: 'C8; Adams', why: 'No.' },
        { text: 'T1; SLR', why: 'No.' },
      ],
      answer: 1,
      explanation: 'C6: **brachioradialis** reflex, thumb/index sensation. **Spurling** reproduces radicular pain. Avoid aggressive cervical MET with increased neuro symptoms.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 52-year-old woman with long-standing rheumatoid arthritis asks for OMT for neck pain. Vitals are normal. Before upper cervical MET, what is the most important consideration?',
      choices: [
        { text: 'RA is an indication for vigorous AA treatment', why: 'No.' },
        { text: 'Possible transverse ligament laxity and atlantoaxial instability; screen (e.g., flexion/extension radiographs) and avoid direct upper cervical techniques if unstable', why: 'Correct.' },
        { text: 'Only the lumbar spine is affected by RA', why: 'No.' },
        { text: 'Perform HVLA at C1', why: 'Dangerous.' },
        { text: 'No concern', why: 'There is.' },
      ],
      answer: 1,
      explanation: 'Lecture: caution with upper cervical MET in **RA** (altered ligaments). Rheumatologic instability is a contraindication.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'An 8-month-old infant with torticollis is brought for OMT. Which statement fits the lecture?',
      choices: [
        { text: 'Use direct articular techniques; infants are flexible', why: 'Infants have decreased tone.' },
        { text: 'Avoid direct articular techniques because of decreased tone; use gentle indirect methods', why: 'Correct.' },
        { text: 'Use HVLA', why: 'No.' },
        { text: 'MET with maximal force', why: 'No.' },
        { text: 'OMT is never used in infants', why: 'Indirect methods are used.' },
      ],
      answer: 1,
      explanation: 'Lecture: infants have **decreased tone**, so **no direct articular** techniques.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 23-year-old was rear-ended and has severe upper neck pain, holding his head with both hands. Vitals: BP 132/84 mm Hg, HR 104/min. Which step comes before any OMT?',
      choices: [
        { text: 'AA muscle energy', why: 'Not before ruling out fracture.' },
        { text: 'Imaging to rule out cervical fracture (e.g., dens, Jefferson, hangman)', why: 'Correct.' },
        { text: 'Vertebral artery test', why: 'Not before imaging.' },
        { text: 'Spurling maneuver', why: 'Axial loading is dangerous with possible fracture.' },
        { text: 'Lymphatic pump', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'Lecture: in ED cervical patients **always check for dens fracture**; fracture is a contraindication.',
      omm: false,
    },
    {
      id: 'c10',
      stem:
        'A 40-year-old woman with recurrent sinusitis and tension headaches has OA and upper cervical somatic dysfunction. Which rationale best supports cervical OMT here?',
      choices: [
        { text: 'It cures bacterial sinusitis', why: 'Adjunct only.' },
        { text: 'Normalizing cervical structure can improve lymphatic drainage and autonomic/myofascial contributors to headache and sinus symptoms (structure-function)', why: 'Correct.' },
        { text: 'It replaces antibiotics', why: 'No.' },
        { text: 'It is contraindicated with infection anywhere', why: 'Infection at the treated tissues is the contraindication.' },
        { text: 'It only affects the lumbar spine', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture lists **sinusitis, URI, otitis, pharyngitis, headaches** as presentations for cervical MET. "Find the abnormal and take it back to normal" (Still).',
      omm: true,
    },
  ],
}
