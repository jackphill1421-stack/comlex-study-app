// Source: OPP/Upper Extremity Diagnosis and Treatment: Muscle Energy + Spencer Technique — Evan Williamson, DO (57 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const radialSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Radial head glides opposite to the distal radius during pronation and supination">
<style>
.rh-t{fill:var(--ink);font-size:14px;font-weight:700}
.rh-s{fill:var(--muted);font-size:11px}
.rh-b{fill:var(--ink);font-size:12px;font-weight:700}
.rh-bone{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
</style>
<defs>
<marker id="rh-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>
<g>
<rect x="10" y="10" width="320" height="250" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="rh-t" x="170" y="34" text-anchor="middle" fill="var(--c1)">PRONATION</text>
<text class="rh-s" x="170" y="52" text-anchor="middle">side view of the forearm (anterior = right)</text>
<line x1="60" y1="150" x2="290" y2="150" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/>
<circle cx="170" cy="150" r="5" fill="var(--c5)"/>
<rect class="rh-bone" x="80" y="142" width="180" height="16" rx="8" transform="rotate(-14 170 150)"/>
<text class="rh-s" x="72" y="118" text-anchor="middle">radial head</text>
<text class="rh-s" x="270" y="118" text-anchor="middle">distal radius</text>
<line x1="90" y1="176" x2="58" y2="176" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#rh-ar)"/>
<line x1="250" y1="134" x2="290" y2="134" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#rh-ar)"/>
<text class="rh-b" x="80" y="200" text-anchor="middle">head → POSTERIOR</text>
<text class="rh-b" x="268" y="200" text-anchor="middle">distal → ANTERIOR</text>
<text class="rh-s" x="170" y="232" text-anchor="middle">Posterior radial head = PRONATION SD</text>
<text class="rh-s" x="170" y="247" text-anchor="middle">(supination restricted)</text>
</g>
<g>
<rect x="350" y="10" width="320" height="250" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="rh-t" x="510" y="34" text-anchor="middle" fill="var(--c3)">SUPINATION</text>
<text class="rh-s" x="510" y="52" text-anchor="middle">side view of the forearm (anterior = right)</text>
<line x1="400" y1="150" x2="630" y2="150" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/>
<circle cx="510" cy="150" r="5" fill="var(--c5)"/>
<rect class="rh-bone" x="420" y="142" width="180" height="16" rx="8" transform="rotate(14 510 150)"/>
<text class="rh-s" x="412" y="118" text-anchor="middle">radial head</text>
<text class="rh-s" x="610" y="118" text-anchor="middle">distal radius</text>
<line x1="400" y1="134" x2="432" y2="134" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#rh-ar)"/>
<line x1="610" y1="176" x2="570" y2="176" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#rh-ar)"/>
<text class="rh-b" x="420" y="200" text-anchor="middle">head → ANTERIOR</text>
<text class="rh-b" x="606" y="200" text-anchor="middle">distal → POSTERIOR</text>
<text class="rh-s" x="510" y="232" text-anchor="middle">Anterior radial head = SUPINATION SD</text>
<text class="rh-s" x="510" y="247" text-anchor="middle">(pronation restricted)</text>
</g>
</svg>`

const spencerSvg = `
<svg viewBox="0 0 680 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven stages of Spencer: EF CARP">
<style>
.sp-t{fill:var(--ink);font-size:13px;font-weight:700}
.sp-s{fill:var(--muted);font-size:10.5px}
.sp-n{font-size:20px;font-weight:700}
.sp-h{fill:var(--ink);font-size:15px;font-weight:700}
</style>
<text class="sp-h" x="340" y="22" text-anchor="middle">"EF CARP": scapula stabilized in every stage</text>
<g>
<rect x="10" y="36" width="160" height="180" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="sp-n" x="90" y="66" text-anchor="middle" fill="var(--c1)">1 · E</text>
<text class="sp-t" x="90" y="88" text-anchor="middle">Extension</text>
<text class="sp-s" x="90" y="132" text-anchor="middle">Arm to extension barrier</text>
<text class="sp-s" x="90" y="148" text-anchor="middle">MET: patient FLEXES</text>
</g>
<g>
<rect x="177" y="36" width="160" height="180" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="sp-n" x="257" y="66" text-anchor="middle" fill="var(--c1)">2 · F</text>
<text class="sp-t" x="257" y="88" text-anchor="middle">Flexion</text>
<text class="sp-s" x="257" y="132" text-anchor="middle">Arm to flexion barrier</text>
<text class="sp-s" x="257" y="148" text-anchor="middle">MET: patient EXTENDS</text>
</g>
<g>
<rect x="344" y="36" width="160" height="180" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="sp-n" x="424" y="66" text-anchor="middle" fill="var(--c3)">3 · C</text>
<text class="sp-t" x="424" y="88" text-anchor="middle">Circumduction</text>
<text class="sp-s" x="424" y="104" text-anchor="middle">+ COMPRESSION</text>
<text class="sp-s" x="424" y="132" text-anchor="middle">Abduct 90°, elbow bent</text>
<text class="sp-s" x="424" y="148" text-anchor="middle">30–90 g into the shoulder</text>
<text class="sp-s" x="424" y="164" text-anchor="middle">circles small → large,</text>
<text class="sp-s" x="424" y="180" text-anchor="middle">clockwise then counter</text>
</g>
<g>
<rect x="511" y="36" width="160" height="180" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="sp-n" x="591" y="66" text-anchor="middle" fill="var(--c3)">4 · C</text>
<text class="sp-t" x="591" y="88" text-anchor="middle">Circumduction</text>
<text class="sp-s" x="591" y="104" text-anchor="middle">+ TRACTION</text>
<text class="sp-s" x="591" y="132" text-anchor="middle">Arm extended (or bent)</text>
<text class="sp-s" x="591" y="148" text-anchor="middle">abduct 90°, slight traction</text>
<text class="sp-s" x="591" y="164" text-anchor="middle">circles small → large,</text>
<text class="sp-s" x="591" y="180" text-anchor="middle">clockwise then counter</text>
</g>
<g>
<rect x="10" y="226" width="160" height="180" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="sp-n" x="90" y="256" text-anchor="middle" fill="var(--c1)">5A · A</text>
<text class="sp-t" x="90" y="278" text-anchor="middle">ABduction</text>
<text class="sp-s" x="90" y="294" text-anchor="middle">(Spencer\u2019s original)</text>
<text class="sp-s" x="90" y="322" text-anchor="middle">Elbow bent; abduct</text>
<text class="sp-s" x="90" y="338" text-anchor="middle">to the barrier</text>
<text class="sp-s" x="90" y="354" text-anchor="middle">MET: patient ADDUCTS</text>
</g>
<g>
<rect x="177" y="226" width="160" height="180" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="sp-n" x="257" y="256" text-anchor="middle" fill="var(--c1)">5B · A</text>
<text class="sp-t" x="257" y="278" text-anchor="middle">Flexion + ADD + ER</text>
<text class="sp-s" x="257" y="294" text-anchor="middle">(Cathie modification)</text>
<text class="sp-s" x="257" y="322" text-anchor="middle">Hand on physician\u2019s forearm;</text>
<text class="sp-s" x="257" y="338" text-anchor="middle">elbow toward the table</text>
<text class="sp-s" x="257" y="354" text-anchor="middle">MET: patient ABDUCTS</text>
</g>
<g>
<rect x="344" y="226" width="160" height="180" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="sp-n" x="424" y="256" text-anchor="middle" fill="var(--c6)">6 · R</text>
<text class="sp-t" x="424" y="278" text-anchor="middle">Internal rotation</text>
<text class="sp-s" x="424" y="322" text-anchor="middle">Dorsum of hand on low back;</text>
<text class="sp-s" x="424" y="338" text-anchor="middle">elbow forward to the barrier</text>
<text class="sp-s" x="424" y="354" text-anchor="middle">MET: elbow back with ER</text>
<text class="sp-s" x="424" y="370" text-anchor="middle" fill="var(--c2)">⚠ easy to DISLOCATE</text>
</g>
<g>
<rect x="511" y="226" width="160" height="180" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="sp-n" x="591" y="256" text-anchor="middle" fill="var(--c3)">7 · P</text>
<text class="sp-t" x="591" y="278" text-anchor="middle">Pumping</text>
<text class="sp-s" x="591" y="294" text-anchor="middle">(GH gapping)</text>
<text class="sp-s" x="591" y="322" text-anchor="middle">Hand on physician\u2019s shoulder,</text>
<text class="sp-s" x="591" y="338" text-anchor="middle">elbow straight; scoop the</text>
<text class="sp-s" x="591" y="354" text-anchor="middle">humeral head out 6–8× (ART)</text>
<text class="sp-s" x="591" y="370" text-anchor="middle">may also be done FIRST</text>
</g>
<rect x="10" y="416" width="12" height="12" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="sp-s" x="28" y="426">Muscle energy (contract away from the barrier, relax, re-engage)</text>
<rect x="360" y="416" width="12" height="12" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="sp-s" x="378" y="426">Articulatory (repetitive passive motion)</text>
<text class="sp-s" x="10" y="450">Indications: bursitis, tendinitis, tenosynovitis, fibrous adhesive capsulitis. Treats RESTRICTED motion, not painful motion.</text>
</svg>`

export default {
  summary: [
    '**Before any UE treatment:** screen for radiculopathy (DTRs **C5 biceps, C6 brachioradialis, C7 triceps**; motor and sensation by level), pulses and special tests. A **new neurologic deficit** changes what OMT is safe: the lecture\'s case (right biceps reflex **1/4** with biceps weakness) is a C5–6 root problem, where gentle **indirect** technique fits and forceful direct technique does not.',
    '**Radial head mechanics:** pronation and supination move the two ends of the radius in **opposite directions**. **Pronation** carries the distal radius anterior-medial and glides the **radial head POSTERIOR**; **supination** glides the **head ANTERIOR**. So **anterior radial head = supination SD** (pronation restricted) and **posterior radial head = pronation SD** (supination restricted).',
    '**UE MET rule:** take the joint **into the restricted motion** to the barrier and have the patient push **toward the freedom** for 3–5 s; relax 2–3 s; take up slack; repeat 3–5 ×; retest. Anterior RH: thumb on the **anterior** head, **pronate**, patient **supinates**. Wrist extension SD: **flex**, patient **extends**. Ulnar deviation SD: **abduct (radially deviate)**, patient **adducts**.',
    '**SC and AC:** on a **shrug**, both medial clavicle heads should **hinge inferiorly**; the one that **stays superior** is the **superior medial clavicle** (SC restricted abduction). Treat supine: abduct to ~**45°**, externally rotate, extend the arm toward the floor; patient lifts the arm toward the **ceiling** (pec major pulls the clavicle down). **AC:** in **scaption** (90° abduction, **30° forward** of the coronal plane, elbow 90°): **IR SD** → externally rotate, patient pushes the wrist **toward the floor**; **ER SD** → internally rotate, patient pushes **toward the ceiling**.',
    '**Spencer = "EF CARP":** **1 Extension, 2 Flexion, 3 Circumduction with compression, 4 Circumduction with traction, 5A ABduction / 5B flexion-ADduction-ER, 6 internal Rotation, 7 Pumping (glenohumeral gapping)**. Scapula **stabilized** throughout; for **restricted, not painful** motion (bursitis, tendinitis, tenosynovitis, **adhesive capsulitis**). Stage 6 is where the shoulder is **easiest to dislocate**. Charles H. Spencer, DO (1915–16); the **5A/5B** split is **Angus Cathie, DO**\'s modification.',
  ],

  sections: [
    {
      id: 'evaluation',
      title: 'Upper extremity evaluation',
      nodes: [
        {
          type: 'list',
          title: 'Evaluation before treatment',
          items: [
            'History, ROS and exam: **strength, sensation, DTRs, pulses, special tests**.',
            'Osteopathic exam: **observation** (skin, static asymmetry), **ROM** (active testing especially in injured patients, children and the elderly; then passive), **palpation** (TART, segmental diagnosis).',
            'At the start of any treatment: look at the tissue, keep a **balanced posture**, keep your neck/shoulders/hands relaxed, and confirm ROM and TART for the chosen modality.',
          ],
        },
        {
          type: 'table',
          title: 'Tests to rule out radiculopathy',
          head: ['Level', 'DTR', 'Motor', 'Light touch'],
          rows: [
            ['**C5**', '**Biceps**', '**Deltoid**', 'Lateral upper arm'],
            ['**C6**', '**Brachioradialis**', 'Biceps, **wrist extensors**', 'Lateral forearm, **thumb, index finger**'],
            ['**C7**', '**Triceps**', 'Triceps, **wrist flexors**, finger extensors', '**Long (middle) finger**'],
            ['**C8**', '—', '**Finger flexors**, thenar muscles, interossei', '**Ring and little finger**, medial forearm'],
            ['**T1**', '—', '**Interossei**', 'Medial arm around the elbow'],
          ],
          caption: 'High-yield for boards: reflex roots **C5–6 biceps, C6 brachioradialis, C7 triceps**.',
        },
        {
          type: 'table',
          title: 'Normal ranges of motion (lecture values)',
          head: ['Motion', 'Range'],
          rows: [
            ['Forearm supination / pronation', '**80–90°** each'],
            ['Wrist extension', '70–90°'],
            ['Wrist flexion', '80–90°'],
            ['Radial deviation (abduction)', '**~15°**'],
            ['Ulnar deviation (adduction)', '**30–45°**'],
            ['GH flexion / extension', '160–180° / 50–60°'],
            ['GH abduction / adduction', '170–180° / 50–75°'],
            ['GH external / internal rotation', '80–90° / 60–100°'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Forearm and wrist range of motion.', identify: ['Supination and pronation 80–90°', 'Radial deviation 15°', 'Ulnar deviation 30–45°'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture practice case: neuro deficit before OMT',
          items: [
            'A 23-year-old pitcher has deep right shoulder pain after a doubleheader. DTRs are **2/4** except the **right biceps at 1/4**, with **right biceps weakness**. Choices: direct techniques appropriate / **indirect** techniques appropriate / OMT contraindicated.',
            'The slides don\'t give the answer key. A hyporeflexic, weak biceps points to a **C5–6 root problem**. Standard teaching: a new neuro deficit is a reason to **avoid forceful direct techniques (especially HVLA)** until it is worked up, but it doesn\'t forbid all OMT, so **gentle indirect techniques are appropriate**. Confirm with your course\'s key.',
            'Related MET contraindication from the LE lecture: **evocation of neurologic symptoms**.',
          ],
        },
      ],
    },

    {
      id: 'radial-head',
      title: 'Radial head (proximal radius)',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the radial head moves opposite the wrist',
          items: [
            'In **pronation** the distal radius crosses over the ulna, moving **anterior and medial**; the proximal radial head **glides posterior**.',
            'In **supination** the distal radius moves **posterior and lateral**; the radial head **glides anterior**.',
            'The radius pivots like a seesaw, so the two ends have **reciprocal** motion. A head stuck anterior keeps the forearm in supination and **blocks pronation**.',
          ],
        },
        { type: 'svg', title: 'Radial head reciprocal motion', svg: radialSvg },
        {
          type: 'table',
          head: ['', 'Anterior radial head', 'Posterior radial head'],
          rows: [
            ['**Also called**', '**Supination SD**', '**Pronation SD**'],
            ['**Restricted motion**', '**Pronation** (head resists moving posterior)', '**Supination** (head resists moving anterior)'],
            ['**Physician**', 'In front, same side; elbow at **~90°** flexion', 'Same'],
            ['**Thumb**', 'On the **anterior** radial head, guiding it **posteriorly**', 'On the **posterior** radial head, guiding it **anteriorly**'],
            ['**Barrier**', '**Pronate** to the barrier', '**Supinate** to the barrier'],
            ['**Patient effort**', '**Supinate** against counterforce 3–5 s', '**Pronate** against counterforce 3–5 s'],
          ],
          caption: 'Relax 2–3 s, take up slack to the new barrier, repeat 3–5 times, retest.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Classic radial head vignettes',
          beyondLecture: true,
          items: [
            '**Fall on an outstretched hand (FOOSH)** with the forearm pronated → **posterior radial head**, with restricted supination. This is the more common radial head dysfunction.',
            'Falling backward onto a supinated forearm → **anterior radial head**, restricted pronation.',
            'Radial head dysfunction can follow **lateral epicondylitis** or an elbow sprain; check it in any lateral elbow pain.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Anterior radial head (supination SD): thumb on the anterior head, forearm pronated to the barrier.', identify: ['Thumb on the anterior radial head', 'Elbow at about 90°', 'Pronation to the barrier'] },
        { type: 'slide', n: 16, caption: 'Posterior radial head (pronation SD): thumb on the posterior head, forearm supinated to the barrier.', identify: ['Thumb on the posterior radial head', 'Supination to the barrier'] },
      ],
    },

    {
      id: 'wrist',
      title: 'Radiocarpal joint (wrist)',
      nodes: [
        {
          type: 'table',
          head: ['Dysfunction (named for freedom)', 'Restriction', 'Physician takes the wrist into…', 'Patient pushes into…'],
          rows: [
            ['**Extension SD**', 'Flexion', '**Flexion** (from the dorsum of the hand)', '**Extension**'],
            ['**Flexion SD**', 'Extension', '**Extension** (from the palm)', '**Flexion**'],
            ['**Ulnar deviation / adduction SD**', 'Abduction', '**Abduction** (from the ulnar side; forearm supinated)', '**Adduction**'],
            ['**Radial deviation / abduction SD**', 'Adduction', '**Adduction** (from the radial side; forearm supinated)', '**Abduction**'],
          ],
          caption: 'Same steps every time: stand in front on the same side, support the distal forearm, engage the barrier, 3–5 s contraction, 2–3 s relaxation, new barrier, 3–5 repetitions, retest.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'One rule for every UE muscle energy technique',
          text: 'Name = the motion it **likes**. Position = **into the motion it dislikes** (the barrier). Patient = **pushes back toward what it likes** (post-isometric relaxation of the muscles holding the restriction).',
        },
        { type: 'slide', n: 18, caption: 'Wrist extension SD: wrist flexed to the barrier from the dorsum of the hand.', identify: ['Support of the distal forearm', 'Flexion to the barrier', 'Patient extends against counterforce'] },
        { type: 'slide', n: 20, caption: 'Wrist ulnar deviation (adduction) SD: wrist abducted from the ulnar side.', identify: ['Supinated forearm held distally', 'Abduction to the barrier'] },
      ],
    },

    {
      id: 'sc-ac',
      title: 'Sternoclavicular and acromioclavicular joints',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the medial clavicle drops when you shrug',
          items: [
            'The clavicle pivots near the SC joint like a seesaw: when the **lateral end rises** (shrug, abduction), the **medial end glides inferiorly**.',
            'If the medial head **stays superior** on shrugging, it can\'t make that glide: **superior medial clavicle = SC joint restricted abduction**.',
            '**Pectoralis major** (clavicular head) attaches to the medial clavicle; contracting it **pulls the clavicle down**, which is why the treatment uses an arm lift.',
          ],
        },
        {
          type: 'list',
          title: 'Diagnosis: superior medial clavicle',
          ordered: true,
          items: [
            'Patient **seated** (later you may evaluate supine).',
            'Index fingers on the **superior** medial ends of both clavicles, **eyes level with your fingers**.',
            'Patient **shrugs**. Normally both heads **hinge inferiorly**.',
            'The side that **stays superior** is the dysfunctional side.',
          ],
        },
        {
          type: 'list',
          title: 'Treatment: superior medial clavicle (SC restricted abduction)',
          ordered: true,
          items: [
            'Patient **supine**, shoulder at the edge of the table; physician on the **same side**.',
            'Monitor the SC joint; slowly **abduct** the shoulder until you feel the SC joint move (**~45°**).',
            '**Externally rotate** (takes up slack in pec major) and **extend the arm toward the floor** until resistance at the SC joint.',
            'Patient **gently lifts the arm toward the ceiling** (pec major pulls the clavicle down) against counterforce 3–5 s.',
            'Relax 2–3 s, take up slack at the SC joint and the arm; repeat 3–5 ×; retest.',
          ],
        },
        {
          type: 'table',
          title: 'AC joint (patient in scaption)',
          head: ['', 'Internal rotation SD', 'External rotation SD'],
          rows: [
            ['**Restricted**', '**External rotation**', '**Internal rotation**'],
            ['**Position**', '**Scaption**: 90° shoulder abduction, **30° forward** of the coronal plane (in line with the scapular spine), elbow 90°', 'Same'],
            ['**Barrier**', '**Externally rotate** to the first resistance (at the AC joint and in the arm)', '**Internally rotate** to the first resistance'],
            ['**Patient effort**', 'Push the wrist **toward the floor** (anterior-inferior, toward IR)', 'Push the wrist **toward the ceiling** (anterior-superior, toward ER)'],
          ],
          caption: 'Don\'t let the elbow drop or the shoulder leave scaption, or you lose focus at the AC joint.',
        },
        { type: 'slide', n: 23, caption: 'Diagnosis of a superior medial clavicle with the shrug test.', identify: ['Index fingers on the superior medial clavicles', 'Eyes level with the fingers', 'Side that stays superior'] },
        { type: 'slide', n: 24, caption: 'Superior medial clavicle treatment: arm abducted ~45°, externally rotated, extended toward the floor.', identify: ['Monitoring hand at the SC joint', '45° abduction', 'Patient lifts toward the ceiling'] },
        { type: 'slide', n: 26, caption: 'Scaption: 90° abduction, 30° forward of the coronal plane, 90° elbow flexion.', identify: ['Plane of the scapular spine', '90° elbow flexion'] },
        { type: 'slide', n: 27, caption: 'AC internal rotation SD: shoulder externally rotated to the barrier in scaption.', identify: ['Hand monitoring the AC joint', 'External rotation barrier', 'Patient pushes the wrist toward the floor'] },
      ],
    },

    {
      id: 'shoulder-anatomy',
      title: 'Shoulder anatomy for Spencer',
      nodes: [
        {
          type: 'table',
          title: 'Glenohumeral muscles by action',
          head: ['Action', 'Muscles'],
          rows: [
            ['**Flexion**', 'Anterior deltoid, coracobrachialis, pectoralis major, biceps'],
            ['**Extension**', 'Latissimus dorsi, teres major and minor, posterior deltoid, triceps'],
            ['**Abduction**', 'Middle deltoid, supraspinatus, serratus anterior'],
            ['**Adduction**', 'Pectoralis major, latissimus dorsi, teres minor, anterior deltoid'],
            ['**External rotation**', 'Infraspinatus, teres minor, posterior deltoid'],
            ['**Internal rotation**', 'Subscapularis, pectoralis major, latissimus dorsi, teres major, anterior deltoid'],
          ],
          caption: 'In each Spencer MET stage the patient contracts the group on the **free** side of the barrier, the muscles that hold the restriction.',
        },
        {
          type: 'table',
          title: 'Rotator cuff',
          head: ['Muscle', 'Scapula', 'Humerus', 'Nerve', 'Action'],
          rows: [
            ['**Supraspinatus**', 'Supraspinous fossa', 'Greater tubercle, superior facet', 'Suprascapular (C4–6)', 'Initiates and assists **abduction**'],
            ['**Infraspinatus**', 'Infraspinous fossa', 'Greater tubercle, middle facet', 'Suprascapular (C5–6)', '**External rotation**'],
            ['**Teres minor**', 'Middle lateral border', 'Greater tubercle, inferior facet', '**Axillary** (C5–6)', '**External rotation**'],
            ['**Subscapularis**', 'Subscapular fossa', '**Lesser tubercle**', 'Upper and lower subscapular (C5–7)', '**Internal rotation**'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Deltoid** (axillary nerve, C5–6): three parts into the deltoid tuberosity. **Anterior** (lateral third of clavicle) = flexion + medial rotation; **middle** (acromion) = abduction; **posterior** (scapular spine) = extension + lateral rotation.',
            '**Latissimus dorsi** (thoracodorsal nerve, C6–8, posterior cord): T7–12 spines, thoracolumbar fascia, iliac crest, ribs 9–12 → floor of the intertubercular groove. **Adducts, extends, medially rotates** ("swimmer\'s muscle").',
            '**Glenohumeral joint:** ball and socket, **highly mobile and therefore highly unstable**; the fibrocartilaginous **labrum** deepens the glenoid.',
          ],
        },
        {
          type: 'list',
          title: 'Shoulder pain: the big picture',
          items: [
            'History: check the **I\'s and T\'s**: inflammation, infection, trauma (fracture?), tumor.',
            'Exam: rule out life-threatening and serious disease; ROM; motor, DTRs, dermatomes; pulses; special shoulder tests.',
            'Structural exam depends on the history, your ability, size differences, what the patient tolerates, and the response to technique. Then diagnose SD, apply OMT, follow up.',
          ],
        },
      ],
    },

    {
      id: 'spencer',
      title: 'Spencer technique',
      nodes: [
        {
          type: 'list',
          title: 'What it is',
          items: [
            'A standardized series of **seven shoulder treatments** with uses in diagnosis, treatment and prognosis; combines **articulatory (ART)** and **muscle energy** principles.',
            'Indications: **bursitis, tendinitis, tenosynovitis, fibrous adhesive capsulitis**. Primarily for **restricted motion, not painful motion**.',
            'Also diagnostic: each stage tests one range, so you note the **degree of motion before pain** and the **total permitted range**. Listen to the patient; push to the barrier and feel the resistance.',
            'Spencer used it to increase **pain-free ROM** by **pumping fluids and stretching tissues** around the shoulder.',
          ],
        },
        {
          type: 'list',
          title: 'History',
          items: [
            'Developed by **Charles H. Spencer, DO** (Los Angeles); presented to the AOA\'s Section on Technic in **Portland, August 1915**; published in **JAOA in 1916**.',
            'The original was largely forgotten; one stage was lost and replaced by a variation without the full GH range.',
            '**Angus Cathie, DO** (Philadelphia) taught a modification of stage 5, hence **5A and 5B**. **5A is the technique as Spencer did it.**',
          ],
        },
        { type: 'svg', title: 'The seven stages of Spencer (EF CARP)', svg: spencerSvg },
        {
          type: 'table',
          title: 'Stages in detail',
          head: ['Stage', 'Position / motion', 'Patient effort (MET stages)'],
          rows: [
            ['**1 Extension**', 'Stabilize the scapula; pull (or push) the arm back into **extension** to the barrier', 'Patient **flexes** the shoulder'],
            ['**2 Flexion**', 'Bring the arm into **flexion** to the restriction', 'Patient pushes (or pulls) into **extension**'],
            ['**3 Circumduction + compression**', 'Elbow bent, shoulder **abducted 90°**; **30–90 g compression** through the elbow throughout; small circles **clockwise**, gradually larger; repeat **counterclockwise**', 'None (articulatory)'],
            ['**4 Circumduction + traction**', 'Arm extended (or elbow bent), abducted 90°; slight **traction** throughout; circles as in stage 3', 'None (articulatory)'],
            ['**5A ABduction**', 'Elbow bent; abduct to the barrier', 'Patient **adducts** toward the side'],
            ['**5B Flexion + ADduction + ER**', 'Forearm flexed 90°; patient\'s hand on the physician\'s stabilizing forearm; elbow taken **toward the table** (adduction with some ER) to the barrier', 'Patient pushes the elbow into **abduction**'],
            ['**6 Internal rotation**', 'Dorsum of the hand on the **low back/flank**; take the elbow **forward** to IR barrier. **Very easy to dislocate the shoulder here.**', 'Patient pushes the elbow **posteriorly** (with ER)'],
            ['**7 Glenohumeral gapping (pumping)**', 'Patient\'s hand on the physician\'s shoulder, **elbow straight**; fingers on the deltoid and humeral head; **scoop** the head away from the fossa **6–8 times** (ART), or in a figure of 8. **May also be done before stage 1** to loosen the deltoid', 'None (articulatory)'],
          ],
          caption: 'Scapula stabilized with one hand in every stage. In the lecture photos the patient is **side-lying** with the treated shoulder up and the physician in front.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'High-yield Spencer facts',
          items: [
            'Order: **EF CARP** = Extension, Flexion, Circumduction (compression), Circumduction (traction), Abduction (5A) / Adduction (5B), internal Rotation, Pumping.',
            '**Stabilize the scapula** so motion happens at the glenohumeral joint.',
            '**Compression first, then traction** (stage 3 before 4).',
            'Classic indication: **adhesive capsulitis** in a diabetic patient with restricted ER and abduction.',
            { text: 'Avoid with fracture, dislocation, joint infection, malignancy in the area, or an unstable/recently operated shoulder.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 47, caption: 'Stage 3: circumduction with compression.', identify: ['Hand stabilizing the scapula', 'Shoulder abducted 90° with the elbow bent', 'Compression through the elbow'] },
        { type: 'slide', n: 52, caption: 'Stage 5B: flexion, adduction, external rotation.', identify: ['Patient\'s hand on the physician\'s forearm', 'Elbow taken toward the table'] },
        { type: 'slide', n: 53, caption: 'Stage 6: internal rotation, the position of greatest dislocation risk.', identify: ['Dorsum of the hand on the low back', 'Elbow brought forward'] },
        { type: 'slide', n: 56, caption: 'All seven stages of Spencer in sequence.', identify: ['Stages 1–4', 'Stages 5a, 5b', 'Stages 6–7'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'During forearm pronation, the radial head glides in which direction?',
      choices: [
        { text: 'Anteriorly', why: 'That happens in supination.' },
        { text: 'Posteriorly', why: 'Correct: the distal radius moves anterior-medial, the head moves posterior.' },
        { text: 'Superiorly', why: 'Not the motion described.' },
        { text: 'Medially only', why: 'No.' },
        { text: 'It does not move', why: 'It glides reciprocally.' },
      ],
      answer: 1,
      explanation: 'Pronation: distal radius **anterior and medial**, radial head **posterior**. Supination: the reverse.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'An anterior radial head is also called a:',
      choices: [
        { text: 'Pronation somatic dysfunction', why: 'That is a posterior radial head.' },
        { text: 'Supination somatic dysfunction with restricted pronation', why: 'Correct.' },
        { text: 'Supination restriction', why: 'Opposite.' },
        { text: 'Flexion somatic dysfunction', why: 'Not a radial head term.' },
        { text: 'Adduction somatic dysfunction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Head anterior = the position of **supination**, so it is a **supination SD**; **pronation is restricted**.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'For a posterior radial head, which MET setup is correct?',
      choices: [
        { text: 'Thumb on the anterior head; pronate to the barrier; patient supinates', why: 'That treats an anterior radial head.' },
        { text: 'Thumb on the posterior head; supinate to the barrier; patient pronates', why: 'Correct.' },
        { text: 'Thumb on the posterior head; pronate to the barrier; patient supinates', why: 'Pronation is the free direction.' },
        { text: 'Extend the elbow fully and apply traction', why: 'Elbow is held at about 90°.' },
        { text: 'Flex the wrist; patient extends', why: 'Wrist technique.' },
      ],
      answer: 1,
      explanation: 'Posterior head = **pronation SD**, supination restricted: guide the head **anteriorly**, **supinate** to the barrier, patient **pronates**.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'A wrist extension somatic dysfunction is treated with muscle energy by:',
      choices: [
        { text: 'Extending the wrist to the barrier; patient flexes', why: 'That treats a flexion SD.' },
        { text: 'Flexing the wrist to the barrier from the dorsum of the hand; patient extends', why: 'Correct.' },
        { text: 'Abducting the wrist; patient adducts', why: 'Ulnar deviation SD.' },
        { text: 'Adducting the wrist; patient abducts', why: 'Radial deviation SD.' },
        { text: 'Pronating the forearm; patient supinates', why: 'Radial head.' },
      ],
      answer: 1,
      explanation: 'Extension SD = **flexion restricted**: flex to the barrier, patient pushes into **extension**.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Normal ulnar deviation (wrist adduction) range is:',
      choices: [
        { text: '5°', why: 'Too small.' },
        { text: '15°', why: 'That is radial deviation.' },
        { text: '30–45°', why: 'Correct.' },
        { text: '70–90°', why: 'Wrist extension.' },
        { text: '160–180°', why: 'Shoulder flexion.' },
      ],
      answer: 2,
      explanation: 'Lecture values: radial deviation **15°**, ulnar deviation **30–45°**; flexion 80–90°, extension 70–90°.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'During a shoulder shrug, the medial ends of the clavicles normally:',
      choices: [
        { text: 'Move superiorly', why: 'The one that stays superior is the dysfunction.' },
        { text: 'Hinge inferiorly', why: 'Correct.' },
        { text: 'Rotate posteriorly only', why: 'Not the test.' },
        { text: 'Stay still', why: 'They glide.' },
        { text: 'Move laterally', why: 'No.' },
      ],
      answer: 1,
      explanation: 'When the lateral clavicle rises, the medial end **glides inferiorly**. A head that **stays superior** = superior medial clavicle.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'In the MET for a superior medial clavicle, which muscle\'s contraction pulls the clavicle down?',
      choices: [
        { text: 'Sternocleidomastoid', why: 'Elevates the medial clavicle.' },
        { text: 'Pectoralis major', why: 'Correct: the patient lifts the extended, externally rotated arm toward the ceiling.' },
        { text: 'Trapezius', why: 'No.' },
        { text: 'Deltoid', why: 'No.' },
        { text: 'Latissimus dorsi', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Arm abducted ~45°, ER, extended toward the floor; lifting toward the ceiling activates **pec major** to pull the clavicle down.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'The "scaption" position used for the AC joint is:',
      choices: [
        { text: '90° abduction in the coronal plane, elbow straight', why: 'Missing the forward angle and elbow flexion.' },
        { text: '90° shoulder abduction, 30° forward of the coronal plane, 90° elbow flexion', why: 'Correct.' },
        { text: '45° abduction with ER, arm toward the floor', why: 'That is the SC technique.' },
        { text: 'Hand behind the back', why: 'Stage 6 of Spencer.' },
        { text: 'Full flexion overhead', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Scaption = 90° abduction, **30° anterior** to the coronal plane (in line with the scapular spine), elbow 90°.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'What is the correct order of the stages of Spencer?',
      choices: [
        { text: 'Flexion, extension, traction circumduction, compression circumduction, abduction, internal rotation, pumping', why: 'Extension comes first, and compression before traction.' },
        { text: 'Extension, flexion, compression circumduction, traction circumduction, abduction/adduction, internal rotation, pumping', why: 'Correct: EF CARP.' },
        { text: 'Abduction, adduction, flexion, extension, circumduction, rotation, pumping', why: 'No.' },
        { text: 'Pumping, extension, flexion, rotation, circumduction, abduction', why: 'Pumping may be done first, but this isn\'t the standard order.' },
        { text: 'Extension, flexion, internal rotation, abduction, circumduction, pumping', why: 'No.' },
      ],
      answer: 1,
      explanation: '**EF CARP:** Extension, Flexion, Circumduction with Compression, Circumduction with traction, Abduction (5A)/Adduction (5B), internal Rotation, Pumping.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'In which Spencer stage is the shoulder easiest to dislocate?',
      choices: [
        { text: 'Stage 1, extension', why: 'Not the warned stage.' },
        { text: 'Stage 3, compression circumduction', why: 'No.' },
        { text: 'Stage 5A, abduction', why: 'No.' },
        { text: 'Stage 6, internal rotation', why: 'Correct.' },
        { text: 'Stage 7, gapping', why: 'No.' },
      ],
      answer: 3,
      explanation: 'Stage 6 (hand on the low back, elbow brought forward into IR): "**very easy to dislocate the shoulder in this position**."',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Who introduced the modification that split Spencer stage 5 into 5A and 5B?',
      choices: [
        { text: 'Charles H. Spencer, DO', why: 'He developed the original technique (5A).' },
        { text: 'Angus Cathie, DO', why: 'Correct.' },
        { text: 'Andrew Taylor Still, MD, DO', why: 'Founder of osteopathy.' },
        { text: 'Fred Mitchell Sr., DO', why: 'Father of muscle energy.' },
        { text: 'Lawrence Jones, DO', why: 'Counterstrain.' },
      ],
      answer: 1,
      explanation: '**Angus Cathie, DO** (Philadelphia) taught the stage 5 modification; **5A is Spencer\'s original**. Spencer presented in 1915 and published in JAOA in 1916.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'The biceps reflex primarily tests which nerve root?',
      choices: [
        { text: 'C4', why: 'No standard reflex.' },
        { text: 'C5', why: 'Correct (C5–6).' },
        { text: 'C7', why: 'Triceps.' },
        { text: 'C8', why: 'No standard reflex in this table.' },
        { text: 'T1', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture table: **C5 biceps, C6 brachioradialis, C7 triceps**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 24-year-old man fell on his outstretched right hand while skateboarding. Radiographs show no fracture. He has lateral elbow pain, and forearm supination is restricted and painful at the end range; the radial head feels prominent posteriorly. What is the diagnosis and MET?',
      choices: [
        { text: 'Anterior radial head; pronate to the barrier, patient supinates', why: 'Supination is restricted, so the head is posterior.' },
        { text: 'Posterior radial head (pronation SD); thumb on the posterior head, supinate to the barrier, patient pronates 3–5 s', why: 'Correct.' },
        { text: 'Wrist flexion SD; extend, patient flexes', why: 'Not the wrist.' },
        { text: 'Superior medial clavicle', why: 'No.' },
        { text: 'OMT is contraindicated', why: 'Fracture was excluded.' },
      ],
      answer: 1,
      explanation: 'Restricted supination + posterior head = **posterior radial head (pronation SD)**. Supinate to the barrier with the thumb guiding the head anteriorly; patient **pronates**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 52-year-old woman with type 2 diabetes has 4 months of progressive right shoulder stiffness. She can\'t reach the top shelf or fasten her bra. Passive and active ER and abduction are markedly limited; strength and reflexes are normal; radiographs are normal. Which OMT approach is best?',
      choices: [
        { text: 'HVLA to the glenohumeral joint', why: 'Not taught for adhesive capsulitis.' },
        { text: 'Spencer technique, stabilizing the scapula, to increase restricted GH motion', why: 'Correct: fibrous adhesive capsulitis is a listed indication.' },
        { text: 'No OMT: Spencer is only for acute pain', why: 'It is for restricted, not painful, motion.' },
        { text: 'Rib 1 respiratory assist only', why: 'Doesn\'t address GH restriction.' },
        { text: 'Radial head MET', why: 'Wrong joint.' },
      ],
      answer: 1,
      explanation: 'Global GH restriction (especially ER) in a diabetic = **adhesive capsulitis**, a listed Spencer indication. Spencer treats **restricted** motion.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'During stage 5A of Spencer, the patient\'s bent arm is abducted to the barrier. What does the patient do next?',
      choices: [
        { text: 'Abducts further against resistance', why: 'Contraction is away from the barrier.' },
        { text: 'Adducts the arm toward the side against resistance', why: 'Correct.' },
        { text: 'Internally rotates', why: 'Stage 6 effort is posterior/ER.' },
        { text: 'Nothing: 5A is articulatory', why: '5A uses muscle energy.' },
        { text: 'Extends the elbow', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Stage 5A: abduct to the barrier; patient **adducts** (PIR of the adductors), then take up slack.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old swimmer has right shoulder tightness. Seated, when she shrugs, the left medial clavicle drops but the right medial clavicle stays superior. Which treatment is correct?',
      choices: [
        { text: 'Supine; right arm abducted ~45°, externally rotated, extended toward the floor; patient lifts the arm toward the ceiling 3–5 s', why: 'Correct.' },
        { text: 'Scaption; externally rotate; patient pushes the wrist to the floor', why: 'AC joint IR SD.' },
        { text: 'Supine; left arm abducted, patient lifts toward the ceiling', why: 'Treat the side that stays superior (right).' },
        { text: 'Seated; patient shrugs repeatedly', why: 'That is the test.' },
        { text: 'Spencer stage 6', why: 'Not targeted to the SC joint.' },
      ],
      answer: 0,
      explanation: 'Right medial clavicle stays up = **right superior medial clavicle**. Supine, abduct to ~45°, ER, extend toward the floor; patient lifts (pec major pulls the clavicle down).',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 40-year-old carpenter has pain at the top of the right shoulder. In scaption, external rotation of the right shoulder is restricted at the AC joint compared with the left. Which MET is correct?',
      choices: [
        { text: 'Internally rotate to the barrier; patient pushes the wrist toward the ceiling', why: 'That treats an ER SD (IR restricted).' },
        { text: 'Externally rotate to the barrier; patient pushes the wrist toward the floor (toward internal rotation) 3–5 s', why: 'Correct: AC internal rotation SD.' },
        { text: 'Abduct to 45° and extend toward the floor', why: 'SC technique.' },
        { text: 'Compression circumduction', why: 'Spencer stage 3, not the AC MET.' },
        { text: 'Pronate the forearm', why: 'Radial head.' },
      ],
      answer: 1,
      explanation: 'ER restricted = **AC internal rotation SD**. In scaption, **externally rotate** to the barrier; patient pushes **toward the floor** (IR). Keep the elbow from dropping.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 19-year-old volleyball player has a wrist that radially deviates easily but resists ulnar deviation after a fall. Radiographs are normal. Which MET is correct?',
      choices: [
        { text: 'Abduct (radially deviate) to the barrier; patient adducts', why: 'That treats an ulnar deviation SD.' },
        { text: 'Adduct (ulnar deviate) to the barrier from the radial side; patient abducts (radially deviates) 3–5 s', why: 'Correct: radial deviation (abduction) SD.' },
        { text: 'Flex to the barrier; patient extends', why: 'Extension SD.' },
        { text: 'Supinate; patient pronates', why: 'Radial head.' },
        { text: 'No MET for the wrist', why: 'The lecture includes four wrist METs.' },
      ],
      answer: 1,
      explanation: 'Free in radial deviation = **radial deviation (abduction) SD**, adduction restricted. Adduct to the barrier; patient **abducts**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 23-year-old pitcher has deep right shoulder pain after a doubleheader. DTRs are 2/4 throughout except the right biceps at 1/4, and he has right biceps weakness. Before further workup, which statement about OMT is most appropriate?',
      choices: [
        { text: 'Direct HVLA to the cervical spine is the best first treatment', why: 'Forceful direct technique is avoided with an unexplained neuro deficit.' },
        { text: 'Gentle indirect techniques are appropriate; avoid forceful direct techniques until the deficit is explained', why: 'Correct. Most consistent with standard teaching.' },
        { text: 'Spencer stage 6 to test stability', why: 'High dislocation risk and doesn\'t address the deficit.' },
        { text: 'Reflex changes are irrelevant to OMT choice', why: 'They signal a root lesion.' },
        { text: 'Muscle energy with maximal force', why: 'Force is never maximal in MET.' },
      ],
      answer: 1,
      explanation: 'Right biceps **1/4** + weakness = **C5–6** root involvement. A new neuro deficit argues against forceful direct technique, while **gentle indirect** OMT is acceptable; work up the deficit. (The slides don\'t include the answer key; this follows standard teaching.)',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A student performing Spencer has the patient side-lying and moves the arm into flexion, but the scapula slides up the chest wall with the arm. What is wrong?',
      choices: [
        { text: 'Nothing: scapular motion is part of the technique', why: 'Scapulothoracic motion masks GH restriction.' },
        { text: 'The scapula must be stabilized with one hand so the motion occurs at the glenohumeral joint', why: 'Correct.' },
        { text: 'Flexion should be done before extension', why: 'Also wrong order, but not the error described.' },
        { text: 'The patient should be prone', why: 'Not the issue.' },
        { text: 'Compression should be added', why: 'Stage 3 only.' },
      ],
      answer: 1,
      explanation: 'Every Spencer stage starts with **stabilizing the scapula** so the GH joint is isolated.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 65-year-old with stiff, aching right shoulder (no fracture, normal neuro exam) is getting Spencer. You want to loosen the deltoid before starting extension. Which stage can be done first?',
      choices: [
        { text: 'Stage 6, internal rotation', why: 'Highest-risk stage; not a warm-up.' },
        { text: 'Stage 7, glenohumeral gapping (pumping)', why: 'Correct: may be done before stage 1.' },
        { text: 'Stage 5B', why: 'No.' },
        { text: 'Stage 3', why: 'Not described as a warm-up.' },
        { text: 'None; order must never change', why: 'The lecture allows gapping first.' },
      ],
      answer: 1,
      explanation: 'Stage 7: patient\'s hand on the physician\'s shoulder, elbow straight; **scoop the humeral head 6–8 times** (ART). "May also be done before stage 1 to loosen up the deltoid."',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 35-year-old has lateral elbow pain after painting a ceiling for 2 days. Pronation is restricted; the radial head is prominent anteriorly and resists posterior glide. Which setup is correct?',
      choices: [
        { text: 'Thumb on the anterior radial head guiding it posteriorly; pronate to the barrier; patient supinates 3–5 s', why: 'Correct.' },
        { text: 'Thumb on the posterior head; supinate; patient pronates', why: 'Treats a posterior radial head.' },
        { text: 'Pronate fully and thrust', why: 'Not MET.' },
        { text: 'Flex the wrist; patient extends', why: 'Wrist extension SD.' },
        { text: 'Scaption with ER', why: 'AC joint.' },
      ],
      answer: 0,
      explanation: 'Anterior radial head = **supination SD** (pronation restricted). Thumb anterior, **pronate** to the barrier, patient **supinates**; relax, new barrier, repeat 3–5 ×.',
      omm: true,
    },
  ],
}
