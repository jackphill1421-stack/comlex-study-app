// Source: OPP/Cervical MFR and ST F26.pptx — Tiffany Worthington, DO (49 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const barrierSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barrier concept: anatomic, physiologic, elastic and restrictive barriers">
<style>
.ba-t{fill:var(--ink);font-size:12px;font-weight:700}
.ba-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="baA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
<text class="ba-t" x="20" y="24">NORMAL</text>
<rect x="40" y="36" width="600" height="40" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="80" y="36" width="520" height="40" fill="var(--fill3)" stroke="var(--line)"/>
<line x1="340" y1="30" x2="340" y2="82" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>
<text class="ba-s" x="340" y="96" text-anchor="middle">neutral</text>
<text class="ba-s" x="340" y="60" text-anchor="middle">active (physiologic) range</text>
<text class="ba-s" x="60" y="60" text-anchor="middle">elastic</text>
<text class="ba-s" x="620" y="60" text-anchor="middle">elastic</text>
<line x1="80" y1="100" x2="80" y2="118" stroke="var(--c3)" stroke-width="2"/>
<line x1="40" y1="100" x2="40" y2="134" stroke="var(--c5)" stroke-width="2"/>
<text class="ba-t" x="86" y="116" fill="var(--c3)">physiologic barrier = end of ACTIVE ROM</text>
<text class="ba-t" x="46" y="146" fill="var(--c5)">anatomic barrier = end of PASSIVE ROM (beyond it: tissue disruption)</text>
<text class="ba-t" x="20" y="184">SOMATIC DYSFUNCTION</text>
<rect x="40" y="196" width="600" height="40" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="80" y="196" width="520" height="40" fill="var(--fill3)" stroke="var(--line)"/>
<rect x="430" y="196" width="170" height="40" fill="var(--fill4)" stroke="var(--c1)" stroke-width="2"/>
<line x1="430" y1="190" x2="430" y2="242" stroke="var(--c1)" stroke-width="3"/>
<text class="ba-t" x="515" y="220" text-anchor="middle" fill="var(--c1)">lost range</text>
<line x1="300" y1="190" x2="300" y2="242" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>
<text class="ba-s" x="300" y="256" text-anchor="middle">dysfunctional neutral</text>
<text class="ba-t" x="430" y="270" text-anchor="middle" fill="var(--c1)">restrictive barrier</text>
<line x1="290" y1="282" x2="150" y2="282" stroke="var(--c6)" stroke-width="2.5" marker-end="url(#baA)"/>
<text class="ba-s" x="140" y="286" text-anchor="end">INDIRECT: toward ease</text>
<line x1="310" y1="282" x2="420" y2="282" stroke="var(--c5)" stroke-width="2.5" marker-end="url(#baA)"/>
<text class="ba-s" x="470" y="292" text-anchor="start">DIRECT: into the barrier</text>
</svg>`

export default {
  summary: [
    '**Barriers:** **physiologic** = limit of **active** ROM; **anatomic** = limit of **passive** ROM, set by anatomy; **elastic** = the range between them, where passive ligamentous stretch happens before tissue disruption; **restrictive** = a functional limit that **abnormally diminishes** the physiologic range (somatic dysfunction); **pathologic** = restriction from **pathologic tissue change** (e.g., osteophytes, contracture). Ease of motion is found by moving **away from** the restrictive barrier; resistance rises as you approach it.',
    '**Cervical position of danger = hyperextension with hyper-rotation** (early analysis of basilar stroke after manipulation; individual anatomy matters, so **avoid extreme positions**). Do a **vertebral artery test** before extension/rotation techniques; **right rotation tests the LEFT vertebral artery**. **Stop** if the patient becomes **dizzy, light-headed or near-syncopal** ("beauty parlor stroke").',
    '**Craniocervical MFR:** seated at the head, palms on the **occiput**, fingers around the posterior/lateral neck. Test **rotation R/L, translation (sidebending) R/L, cephalad/caudad**; stack; deep mouth breathing, hold until air hunger; follow the creep. **Lecture vignette:** restriction **cephalad, right, clockwise** → indirect position = **caudad, left, counterclockwise**.',
    '**Cervical soft tissue (supine):** **cradling/longitudinal traction** (P→A on paraspinals from **C7 up to the occiput**, rolling oval cephalad-caudad; never press the anterolateral neck); **forward-bending traction** (forearms crossed under the head, palms on opposite shoulders); **lateral traction** (forearm under the head, palm on the opposite shoulder, other hand on the head; **don\'t rotate**); **contralateral traction** (stand opposite, fingerpads pull the far paraspinals **ventrally**); **suboccipital inhibition** (fingertips **below the inferior nuchal line** until the head\'s weight sinks into your palms).',
    'Soft tissue **relaxes hypertonic muscle by decreasing alpha motor neuron activity**, stretches fascia, improves circulation, lymph and immune response, and balances autonomic tone; it can also **tone hypotonic** muscle via the stretch reflex. Rules: slow, low force at first; **no sliding** on the skin; **don\'t compress muscle against bone**; it is not massage. Cervical ROM: **flexion and extension 45–90°, rotation 70–90°, sidebending 30–45°**, monitored at **T1**.',
  ],

  sections: [
    {
      id: 'anatomy',
      title: 'Functional anatomy of the cervical spine',
      nodes: [
        {
          type: 'table',
          head: ['System', 'Key structures'],
          rows: [
            ['Skeletal', '**Seven** vertebrae; the **first two (atlas, axis) are atypical**'],
            ['Muscles', 'Posterior spinal muscles, **scalenes**, **levator scapulae**, **trapezius**, hyoid muscles, **SCM**, longus capitis, longus colli, multifidus, **suboccipitals**'],
            ['Nerves', 'Local; **cervical plexus** (ansa cervicalis); brachial plexus; **phrenic**; autonomics (**vagus**, cervical sympathetic ganglia); spinal cord'],
            ['Lymphatics', 'Drainage for the **head, ears, nose and throat**'],
            ['Vessels', '**Carotids**, **vertebral arteries**, internal and external jugular veins'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Suboccipital muscles.', identify: ['Rectus capitis posterior major and minor', 'Obliquus capitis superior and inferior', 'Suboccipital triangle'] },
        { type: 'slide', n: 13, caption: 'Vagus nerve leaving the jugular foramen and its course in the neck.', identify: ['Vagus nerve beside the carotid sheath', 'Superior and recurrent laryngeal branches'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Suboccipital triangle:** rectus capitis posterior **major** (medial), obliquus capitis **superior** (lateral), obliquus capitis **inferior** (inferior). Contains the **vertebral artery** and **suboccipital nerve (C1 dorsal ramus, motor only)**. The **greater occipital nerve (C2)** emerges below the inferior oblique; suboccipital tension → occipital headache.',
            'The **vagus** exits the **jugular foramen** next to the **occipitoatlantal (OA) joint**. Suboccipital release is the classic OMT for **parasympathetic (vagal)** balance.',
          ],
        },
      ],
    },

    {
      id: 'barriers',
      title: 'Barrier concept and mechanisms',
      nodes: [
        { type: 'svg', title: 'Barriers and direct vs indirect', svg: barrierSvg },
        {
          type: 'table',
          head: ['Barrier', 'Definition'],
          rows: [
            ['**Physiologic**', 'Limit of **active** range of motion'],
            ['**Anatomic**', 'Limit of motion imposed by an anatomic structure; the limit of **passive** ROM'],
            ['**Elastic**', 'Range **between** the physiologic and anatomic barriers, where passive ligamentous stretching occurs before tissue disruption'],
            ['**Restrictive**', 'A **functional** limit that abnormally **diminishes** the normal physiologic range (the barrier of somatic dysfunction)'],
            ['**Pathologic**', 'Restriction of joint motion associated with **pathologic change** of tissues'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Barrier concept with somatic dysfunction: restrictive barrier and dysfunctional neutral.', identify: ['Restrictive barrier inside the physiologic range', 'Dysfunctional neutral shifted toward ease'] },
        { type: 'slide', n: 26, caption: 'Indirect method: physician-directed forces away from the restrictive barrier.', identify: ['Arrow toward ease'] },
        { type: 'slide', n: 27, caption: 'Direct method: physician-directed forces into the restrictive barrier.', identify: ['Arrow toward the barrier'] },
        {
          type: 'list',
          title: 'Myofascial continuity',
          items: [
            'Muscle cells live in a **fascial matrix**; fascia makes a muscle functional and lets muscles and bones **glide**.',
            'Fascia coalesces into **tendons, entheses and ligaments**, which attach to bone via **Sharpey\'s fibers** penetrating dense cortical bone; superficial fibers continue with the **periosteum**.',
            'Fascia carries **motor and sensory nerves**, **arteries**, **venous drainage** and **lymphatic vessels** to muscle and bone.',
          ],
        },
        {
          type: 'table',
          title: 'Mechanisms',
          head: ['MFR', 'Soft tissue'],
          rows: [
            ['Fascia changes length (**plasticity, elasticity**)', 'Relaxes hypertonic muscle and reduces spasm by **decreasing alpha motor neuron activity**'],
            ['Peripheral **neuroreflexive** changes in tone and facilitation via **mechanoreceptors**', '**Tones hypotonic** muscle by stimulating the **stretch reflex**'],
            ['Plastic change **releases energy**: heat, electromagnetic, **piezoelectric**', 'Stretches shortened fascia; increases elasticity'],
            ['External forces restore normal structure and function', 'Enhances circulation, tissue nutrition, oxygenation, waste removal'],
            ['', 'Improves abnormal **somatosomatic and somatovisceral** reflexes, immune response; optimizes **autonomic tone**'],
          ],
        },
      ],
    },

    {
      id: 'evaluation',
      title: 'Indications, contraindications, evaluation and safety',
      nodes: [
        {
          type: 'table',
          head: ['MFR indications', 'Soft tissue indications'],
          rows: [
            ['SD of myofascial or other connective tissues', 'SD with **hypertonic muscle**, excess fascial tension, abnormal somatosomatic, **viscerosomatic** and somatovisceral reflexes'],
            ['Screening for restriction and TTA', 'Conditions needing better **circulation, nutrition, oxygenation, waste removal, immune response**'],
            ['Reduce tension; stretch fibrotic tissue; improve ROM', 'Adjunct: find restriction/TTA/sensitivity, general relaxation, **prepare tissues** for other techniques'],
            ['Improve local/distal circulation and lymph; immune response; potentiate other OMT', ''],
          ],
        },
        {
          type: 'list',
          title: 'Complaints where cervical MFR or soft tissue may help',
          items: ['**Headache**: tension, sinus, migraine', 'Neck pain or tension', 'Throat pain; **globus sensation**; cough', 'Upper back and shoulder pain'],
        },
        {
          type: 'table',
          head: ['Absolute contraindications', 'Relative contraindications (regional or local)'],
          rows: [
            ['No consent/cooperation', 'Acute strain or sprain; fracture or dislocation'],
            ['Inability to position', 'Neurologic or vascular compromise'],
            ['Inability to respond (severe illness)', 'Osteoporosis, osteopenia, malignancy'],
            ['', '**Soft tissue or bony infection**; **open wound or recent post-op**'],
          ],
        },
        {
          type: 'list',
          title: 'Evaluation (cervical additions)',
          items: [
            'History, ROS, exam: strength, sensation, DTRs, **pulses, and listen for bruits**, special tests.',
            'Observe skin and static asymmetry (e.g., **lordosis**); active then passive ROM; palpate TART and segmental diagnosis.',
            '**Cervical ROM:** flexion **45–90°**, extension **45–90°**, rotation **70–90°**, sidebending **30–45°**; monitor active ROM at **T1**.',
          ],
        },
        { type: 'slide', n: 33, caption: 'Cervical active range of motion, monitored at T1.', identify: ['Flexion and extension 45–90°', 'Rotation 70–90°', 'Sidebending 30–45°'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Position of danger and vertebral artery testing',
          items: [
            'The **position of danger** for the cervical spine = **hyperextension with hyper-rotation**. This came from early analysis of **basilar stroke syndromes** after (mostly chiropractic) manipulation. It isn\'t proven as the only dangerous position; **individual anatomy** matters, so **avoid extreme positions**.',
            '**Do not perform cervical extension techniques if the patient becomes dizzy, light-headed or near-syncopal** (warning sign for "**beauty parlor stroke**" syndrome).',
            'Perform a **vertebral artery test** before techniques that need cervical **extension and rotation**.',
            'C1 rotated right on C2 stretches the opposite vessel: **right rotation tests the LEFT vertebral artery**.',
          ],
        },
        { type: 'slide', n: 35, caption: 'Vertebral artery test.', identify: ['Extension with rotation', 'Right rotation stresses the left vertebral artery'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '**Vertebrobasilar insufficiency** signs during testing ("5 D\'s and 3 N\'s"): **D**izziness, **D**iplopia, **D**rop attacks, **D**ysarthria, **D**ysphagia; **N**ausea, **N**ystagmus, **N**umbness. Any one → stop and avoid extension/rotation techniques.',
        },
      ],
    },

    {
      id: 'mfr',
      title: 'Craniocervical myofascial release',
      nodes: [
        {
          type: 'list',
          title: 'MFR generalizations',
          ordered: true,
          items: [
            'Identify SD by **TART**.',
            'Place hands for **maximal yet discrete** myofascial contact.',
            'Palpate layers; choose **superficial or deep** fascia.',
            'Motion test all planes for **ease/bind**.',
            'Hold toward **ease (indirect)** or **bind (direct)**.',
            'Use **respiratory cooperation** as appropriate.',
            'Perceive and **follow the release** or tissue change (texture, temperature, circulation).',
            '**Return to neutral** and **reassess**.',
          ],
        },
        {
          type: 'list',
          title: 'Craniocervical release',
          ordered: true,
          items: [
            'Patient supine; you sit at the head. Hands **overlapping or fingers interlaced**; **palms on the occiput**, fingers around the **posterior and lateral** cervical region.',
            'Layer-by-layer palpation; diagnose TART and ROM.',
            'With both hands, assess: **rotation R/L**, **translation (sidebending) R/L**, **cephalad/caudad**.',
            'Patient breathes deeply **through the mouth**; note which phase eases/binds.',
            '**Stack** in ease (indirect) or bind (direct); patient **holds the breath until air hunger**.',
            '**Follow the creep** until full release (may take **more than one** breath cycle).',
            'Return to neutral; **reassess all planes**.',
          ],
        },
        { type: 'slide', n: 39, caption: 'Craniocervical release: hand position (top) and actual treatment position (bottom).', identify: ['Palms on the occiput', 'Fingers around the posterior/lateral neck'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Lecture vignette: build the indirect position',
          text:
            'A 68-year-old with neck pain after overhead work has boggy, tender posterior neck muscles. Craniocervical fascia is **restricted cephalad, right and clockwise**. Indirect = go the **opposite way** in every plane: **caudad, left, counterclockwise** (answer D).',
        },
      ],
    },

    {
      id: 'soft-tissue',
      title: 'Cervical soft tissue techniques',
      nodes: [
        {
          type: 'list',
          title: 'General rules',
          items: [
            'Patient **comfortable and relaxed**; physician in a comfortable position, using **body weight** rather than arm strength.',
            'Start with **low intensity, slow** forces; increase as heat develops and tissues respond, but keep the **cadence slow**.',
            'Forces should be **comfortable, not painful**.',
            '**Don\'t compress muscle directly against bone.**',
            '**Not massage or friction**: carry the skin with your hand; don\'t slide across it.',
          ],
        },
        {
          type: 'table',
          title: 'Ways to apply force',
          head: ['Type', 'How'],
          rows: [
            ['**Linear pull (traction)**', 'At one end of the muscle, or at **both ends** simultaneously'],
            ['**Mid-muscle stretch (bowstringing)**', 'Push or pull the muscle **perpendicular** to its long axis'],
            ['**Direct inhibition**', 'Sustained pressure on the muscle (e.g., suboccipital, levator scapulae)'],
          ],
        },
        {
          type: 'table',
          title: 'The five cervical soft tissue techniques',
          head: ['Technique', 'Setup', 'Key points'],
          rows: [
            ['**Cradling with traction (longitudinal traction)**', 'Supine; fingers under the paravertebral muscles starting at **C7**', '**P→A** pressure without extending the neck; pull **cephalad**, ease off, return **caudad** in a **rolling oval**; move up to C4–5, then to the **occiput**; repeat. **Never press the anterolateral neck**; don\'t slide'],
            ['**Forward-bending traction**', 'Diagnose by cupping the occiput and flexing. **Cross your forearms under the head**, palms on the **anterior surface of the opposite shoulders**', 'Lift the head with the forearms to the barrier; slow **forward-bending** stretch → relax slightly → re-stretch; repeat'],
            ['**Lateral traction**', 'Diagnose with coronal-plane sidebending. **One forearm under the head**, palm on the **opposite anterior shoulder** (stabilize it, don\'t let it ride up); other hand on the **side of the head**', 'Slow **lateral-bending** stretch → relax → re-stretch. **Do NOT rotate the head.** Repeat other side if needed'],
            ['**Contralateral traction**', 'Supine; stand on the **side opposite** the side being treated. **Caudad-hand fingerpads** under the **far** paraspinals (lateral to the SPs); cephalad hand on the **forehead**', 'Keep the caudal arm **straight**; draw the paraspinals **ventrally** (minimal extension); rhythmic kneading or sustained'],
            ['**Suboccipital inhibition**', 'Fingertips **inferior to the inferior nuchal line** in the suboccipital soft tissue (**not on the occiput**); head balanced on the finger pads, cranium off the palms', 'Slowly **extend the IP joints** to reach deeper; hold until the tissues soften and the **head\'s weight sinks into your palms**'],
          ],
        },
        { type: 'slide', n: 44, caption: 'Cradling with traction (longitudinal traction).', identify: ['Fingers under the paravertebrals from C7 up', 'Rolling oval cephalad-caudad motion'] },
        { type: 'slide', n: 45, caption: 'Forward-bending traction.', identify: ['Forearms crossed under the head', 'Palms on the opposite shoulders'] },
        { type: 'slide', n: 46, caption: 'Lateral traction.', identify: ['Forearm under the head, palm on the opposite shoulder', 'Other hand on the side of the head; no rotation'] },
        { type: 'slide', n: 47, caption: 'Contralateral traction.', identify: ['Physician on the side opposite the treated side', 'Fingerpads drawing the far paraspinals ventrally'] },
        { type: 'slide', n: 48, caption: 'Suboccipital region for inhibition.', identify: ['Inferior nuchal line', 'Rectus capitis posterior and obliquus muscles'] },
        { type: 'slide', n: 49, caption: 'Suboccipital inhibition hand position.', identify: ['Fingertips in the suboccipital tissue, head resting on the pads'] },
        {
          type: 'callout',
          variant: 'omm',
          beyondLecture: true,
          text:
            'Suboccipital inhibition is the go-to adjunct for **tension and occipital headache**. Because the **vagus** exits beside the OA joint, it is also used to modulate **parasympathetic** tone (e.g., GI or cardiac complaints with vagal involvement).',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The physiologic barrier is defined as:',
      choices: [
        { text: 'The limit of passive range of motion', why: 'Anatomic barrier.' },
        { text: 'The limit of active range of motion', why: 'Correct.' },
        { text: 'A functional limit that abnormally diminishes range', why: 'Restrictive barrier.' },
        { text: 'The range between active and passive limits', why: 'Elastic barrier.' },
        { text: 'Restriction from pathologic tissue change', why: 'Pathologic barrier.' },
      ],
      answer: 1,
      explanation: 'Physiologic = **active ROM** limit; anatomic = **passive ROM** limit.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'The elastic barrier is:',
      choices: [
        { text: 'The limit of active motion', why: 'Physiologic.' },
        { text: 'The range between the physiologic and anatomic barriers where passive ligamentous stretch occurs before disruption', why: 'Correct.' },
        { text: 'The barrier of somatic dysfunction', why: 'Restrictive.' },
        { text: 'A bony block', why: 'Anatomic/pathologic.' },
        { text: 'The neutral point', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Elastic** range lies between physiologic and anatomic barriers.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'What is the position of danger for the cervical spine?',
      choices: [
        { text: 'Flexion with sidebending', why: 'No.' },
        { text: 'Hyperextension with hyper-rotation', why: 'Correct.' },
        { text: 'Neutral with traction', why: 'No.' },
        { text: 'Hyperflexion only', why: 'No.' },
        { text: 'Lateral translation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hyperextension + hyper-rotation (basilar stroke risk); avoid extremes.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'In the vertebral artery test, right rotation (C1 on C2) with extension primarily stresses which vessel?',
      choices: [
        { text: 'Right vertebral artery', why: 'Opposite side.' },
        { text: 'Left vertebral artery', why: 'Correct.' },
        { text: 'Right common carotid', why: 'No.' },
        { text: 'Basilar artery directly', why: 'Downstream.' },
        { text: 'Left internal jugular vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **right rotation tests the LEFT vertebral artery**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Normal cervical rotation (each side) is approximately:',
      choices: [
        { text: '5–15°', why: 'Lumbar rotation.' },
        { text: '30–45°', why: 'Cervical sidebending.' },
        { text: '45–90°', why: 'Cervical flexion and extension.' },
        { text: '70–90°', why: 'Correct.' },
        { text: '120°', why: 'Too much.' },
      ],
      answer: 3,
      explanation: 'Cervical: **rotation 70–90°**, sidebending 30–45°, flexion and extension 45–90°.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'During cradling with (longitudinal) traction, where should the physician avoid pressing?',
      choices: [
        { text: 'The posterior paravertebral muscles', why: 'That is where pressure goes.' },
        { text: 'The anterolateral neck', why: 'Correct.' },
        { text: 'The occiput', why: 'The technique ends there.' },
        { text: 'C7', why: 'The starting point.' },
        { text: 'C4–C5', why: 'Part of the progression.' },
      ],
      answer: 1,
      explanation: 'Apply P→A pressure to the paraspinals; **be careful not to press the anterolateral neck** (carotid, jugular, vagus).',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'In lateral traction, what must the physician NOT do?',
      choices: [
        { text: 'Stabilize the shoulder', why: 'They should.' },
        { text: 'Rotate the head', why: 'Correct.' },
        { text: 'Apply a slow stretch', why: 'They should.' },
        { text: 'Repeat on the other side', why: 'Allowed.' },
        { text: 'Rest the patient\'s head on the forearm', why: 'That is the setup.' },
      ],
      answer: 1,
      explanation: '**Do NOT rotate the head**; stretch along the **coronal plane**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'In contralateral traction, the physician stands on which side?',
      choices: [
        { text: 'The side being treated', why: 'Opposite.' },
        { text: 'The side opposite the side being treated', why: 'Correct.' },
        { text: 'At the head', why: 'No.' },
        { text: 'At the foot', why: 'No.' },
        { text: 'Either; it doesn\'t matter', why: 'Opposite side per the lecture.' },
      ],
      answer: 1,
      explanation: 'Stand **opposite**; caudad-hand fingerpads under the **far** paraspinals, draw **ventrally**.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Where are the fingertips placed for suboccipital inhibition?',
      choices: [
        { text: 'On the occipital bone', why: 'The lecture specifies NOT the occiput.' },
        { text: 'Inferior to the inferior nuchal line in the suboccipital soft tissue', why: 'Correct.' },
        { text: 'On the C7 spinous process', why: 'No.' },
        { text: 'On the mastoid processes', why: 'No.' },
        { text: 'On the anterior neck', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fingertips **below the inferior nuchal line**; hold until the head\'s weight sinks into the palms.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'How does soft tissue technique relax hypertonic muscles, per the lecture?',
      choices: [
        { text: 'Increasing alpha motor neuron activity', why: 'Opposite.' },
        { text: 'Decreasing alpha motor neuron activity', why: 'Correct.' },
        { text: 'Blocking the vagus nerve', why: 'No.' },
        { text: 'Increasing sympathetic tone', why: 'No.' },
        { text: 'Fracturing adhesions', why: 'No.' },
      ],
      answer: 1,
      explanation: 'STT relaxes hypertonic muscle and reduces spasm by **decreasing alpha motor neuron activity**.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Which is a relative contraindication specifically added in the cervical lecture?',
      choices: [
        { text: 'Lack of consent', why: 'Absolute.' },
        { text: 'Open wound or recent post-op status', why: 'Correct.' },
        { text: 'Severe illness', why: 'Absolute.' },
        { text: 'Hypertonic muscles', why: 'An indication.' },
        { text: 'Tension headache', why: 'An indication.' },
      ],
      answer: 1,
      explanation: 'The cervical list adds **soft tissue or bony infection** and **open wound or recent post-op**.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'In forward-bending traction, where do the physician\'s palms rest?',
      choices: [
        { text: 'On the patient\'s forehead', why: 'Contralateral traction.' },
        { text: 'On the anterior surface of the opposite shoulders, with forearms crossed under the head', why: 'Correct.' },
        { text: 'On the occiput only', why: 'Diagnosis step.' },
        { text: 'On the sternum', why: 'No.' },
        { text: 'Under the scapulae', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Cross forearms under the head**, palms on the **opposite shoulders**, lift to the barrier.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 68-year-old man has neck pain after replacing ceiling light fixtures. No headache or arm symptoms. Cervical flexion is restricted; the posterior neck muscles are boggy and tender bilaterally. Craniocervical fascia is restricted cephalad, to the right and clockwise. Because of his tenderness, you choose indirect MFR. What is the best initial positioning?',
      choices: [
        { text: 'Cephalad, right and clockwise', why: 'That is direct (into the barriers).' },
        { text: 'Cephalad, left and counterclockwise', why: 'Cephalad is restricted.' },
        { text: 'Caudad, left and clockwise', why: 'Clockwise is restricted.' },
        { text: 'Caudad, left and counterclockwise', why: 'Correct.' },
        { text: 'Caudad, right and counterclockwise', why: 'Right is restricted.' },
      ],
      answer: 3,
      explanation: 'Lecture vignette: indirect = **opposite every restriction**: **caudad, left, counterclockwise**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 55-year-old woman getting her hair washed at a salon with her neck hyperextended over the sink becomes dizzy and nauseated and develops slurred speech. BP 168/92 mm Hg. What is the most concerning diagnosis, and what OMT lesson does it teach?',
      choices: [
        { text: 'Benign positional vertigo; no lesson', why: 'Slurred speech is a red flag.' },
        { text: 'Vertebrobasilar ischemia ("beauty parlor stroke"); avoid hyperextension + rotation and stop if dizziness occurs', why: 'Correct.' },
        { text: 'Carotid sinus syncope', why: 'Wouldn\'t explain dysarthria.' },
        { text: 'Tension headache', why: 'No.' },
        { text: 'Hyperventilation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: stop cervical extension techniques if the patient becomes **dizzy, light-headed or near-syncopal** (beauty parlor stroke). This is an emergency stroke workup.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'Before cervical HVLA that requires rotation and some extension, a DO checks the vertebral arteries. During right rotation with extension, the patient reports diplopia. Which artery is likely compromised, and what next?',
      choices: [
        { text: 'Right vertebral artery; proceed with left rotation', why: 'Right rotation tests the LEFT VA, and you should stop.' },
        { text: 'Left vertebral artery; stop and avoid extension/rotation techniques', why: 'Correct.' },
        { text: 'Right carotid; proceed slowly', why: 'No.' },
        { text: 'Basilar artery directly; proceed with HVLA', why: 'No.' },
        { text: 'No artery; diplopia is unrelated', why: 'It is a vertebrobasilar sign.' },
      ],
      answer: 1,
      explanation: '**Right rotation tests the left VA**. A positive test → **avoid** extension/rotation techniques.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 24-year-old graduate student has daily bilateral occipital headaches after long hours at a laptop. Neuro exam is normal; BP 116/72 mm Hg. Suboccipital tissues are tight and tender. Which technique and hand position are most appropriate?',
      choices: [
        { text: 'Suboccipital inhibition: fingertips below the inferior nuchal line, hold until the head sinks into the palms', why: 'Correct.' },
        { text: 'HVLA to C7', why: 'Not targeted.' },
        { text: 'Lateral traction with rotation', why: 'Never rotate in lateral traction.' },
        { text: 'Pressure on the occipital bone', why: 'Fingertips go into soft tissue, not bone.' },
        { text: 'Anterior neck pressure', why: 'Avoid.' },
      ],
      answer: 0,
      explanation: '**Suboccipital inhibition** targets the suboccipital triangle muscles, a common driver of tension headache.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 72-year-old woman with severe cervical spondylosis on X-ray has a firm, bony-feeling end point to rotation that doesn\'t change with OMT. Which barrier is this?',
      choices: [
        { text: 'Physiologic barrier', why: 'That is the normal active limit.' },
        { text: 'Restrictive barrier', why: 'Functional and usually responsive to OMT.' },
        { text: 'Pathologic barrier', why: 'Correct.' },
        { text: 'Elastic barrier', why: 'Normal passive stretch zone.' },
        { text: 'No barrier', why: 'There is one.' },
      ],
      answer: 2,
      explanation: '**Pathologic barrier** = restriction from **pathologic tissue change** (osteophytes), unlike the functional restrictive barrier.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 3-day post-op patient after anterior cervical discectomy and fusion asks for neck OMT for muscle tension. Vitals are stable; the incision is healing. What is the most appropriate approach?',
      choices: [
        { text: 'Vigorous cradling with traction over the incision', why: 'Recent post-op/open wound is a relative contraindication.' },
        { text: 'Avoid the surgical region; consider gentle techniques elsewhere (e.g., upper thoracic) as appropriate', why: 'Correct.' },
        { text: 'HVLA to the fused segments', why: 'Contraindicated.' },
        { text: 'Lateral traction with rotation', why: 'No.' },
        { text: 'No OMT ever again', why: 'Relative, regional.' },
      ],
      answer: 1,
      explanation: 'Lecture adds **open wound or recent post-op status** as a **relative, regional** contraindication.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 40-year-old woman with a 2-day history of right-sided neck tension wants treatment. The physician stands on the LEFT side of the supine patient and places the caudad hand\'s fingerpads under the right paraspinals with the cephalad hand on her forehead. What does he do next?',
      choices: [
        { text: 'Push the right paraspinals medially toward the table', why: 'Wrong direction.' },
        { text: 'Keep the caudal arm straight and draw the right paraspinals ventrally (toward the ceiling), rhythmic or sustained', why: 'Correct.' },
        { text: 'Rotate the head to the right', why: 'No.' },
        { text: 'Thrust at C4', why: 'Not soft tissue.' },
        { text: 'Compress the carotid', why: 'Never.' },
      ],
      answer: 1,
      explanation: '**Contralateral traction**: draw the far paraspinals **ventrally** with a straight arm (minimal extension).',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A patient\'s chronically weak, hypotonic posterior neck muscles after a long illness are treated with brief, rhythmic soft tissue stretching. According to the lecture, which mechanism improves tone?',
      choices: [
        { text: 'Decreasing alpha motor neuron activity', why: 'That relaxes hypertonic muscle.' },
        { text: 'Stimulating the stretch reflex, giving a general state of tonic stimulation', why: 'Correct.' },
        { text: 'Golgi tendon organ inhibition', why: 'Would reduce tone.' },
        { text: 'Piezoelectric bone growth', why: 'No.' },
        { text: 'Vagal stimulation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Soft tissue can **tone hypotonic muscle** by stimulating the **stretch reflex**.',
      omm: true,
    },
  ],
}
