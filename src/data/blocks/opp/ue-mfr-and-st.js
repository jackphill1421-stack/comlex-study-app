// Source: OPP/UE MFR and ST.pptx — Evan Williamson, DO (77 slides; UE diagnosis and treatment: MFR and soft tissue)
// Content marked beyondLecture is board-standard material not on the slides.

const ctSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carpal tunnel release: transverse carpal ligament attachments and thumb force direction, palmar view">
<style>
.ct-t{fill:var(--ink);font-size:13px;font-weight:700}
.ct-s{fill:var(--muted);font-size:11px}
.ct-b{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<defs><marker id="ctA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c1)"/></marker></defs>
<text class="ct-t" x="340" y="24" text-anchor="middle">Wrist, palm up (schematic)</text>
<text class="ct-s" x="150" y="50" text-anchor="middle">RADIAL / thenar side</text>
<text class="ct-s" x="530" y="50" text-anchor="middle">ULNAR / hypothenar side</text>
<g fill="var(--fill2)" stroke="var(--line)" stroke-width="1.5">
<ellipse cx="210" cy="210" rx="44" ry="26"/>
<ellipse cx="470" cy="210" rx="34" ry="24"/>
<ellipse cx="210" cy="118" rx="44" ry="26"/>
<ellipse cx="470" cy="118" rx="38" ry="26"/>
</g>
<text class="ct-b" x="210" y="214" text-anchor="middle">Scaphoid</text>
<text class="ct-b" x="470" y="214" text-anchor="middle">Pisiform</text>
<text class="ct-b" x="210" y="122" text-anchor="middle">Trapezium</text>
<text class="ct-b" x="470" y="122" text-anchor="middle">Hamate</text>
<text class="ct-s" x="90" y="214" text-anchor="middle">PROXIMAL (tubercle)</text>
<text class="ct-s" x="90" y="122" text-anchor="middle">DISTAL (tubercle)</text>
<text class="ct-s" x="590" y="214" text-anchor="middle">(whole bone)</text>
<text class="ct-s" x="590" y="122" text-anchor="middle">(hook / hamulus)</text>
<rect x="254" y="104" width="182" height="120" rx="10" fill="var(--fill4)" stroke="var(--c5)" stroke-width="2" opacity="0.85"/>
<text class="ct-b" x="345" y="148" text-anchor="middle">Transverse carpal ligament</text>
<text class="ct-s" x="345" y="164" text-anchor="middle">(flexor retinaculum)</text>
<text class="ct-s" x="345" y="186" text-anchor="middle">roof over median nerve</text>
<text class="ct-s" x="345" y="200" text-anchor="middle">+ 9 flexor tendons</text>
<circle cx="268" cy="164" r="12" fill="var(--c1)" opacity="0.85"/>
<circle cx="422" cy="164" r="12" fill="var(--c1)" opacity="0.85"/>
<line x1="256" y1="164" x2="196" y2="164" stroke="var(--c1)" stroke-width="3" marker-end="url(#ctA)"/>
<line x1="434" y1="164" x2="494" y2="164" stroke="var(--c1)" stroke-width="3" marker-end="url(#ctA)"/>
<text class="ct-t" x="340" y="262" text-anchor="middle" fill="var(--c1)">Thumbs press into the volar base of the hand and push APART</text>
<text class="ct-s" x="340" y="280" text-anchor="middle">drag skin + superficial fascia (no sliding); 20–60 s or until release;</text>
<text class="ct-s" x="340" y="296" text-anchor="middle">ease off if symptoms flare, repeat if they ease</text>
</svg>`

export default {
  summary: [
    '**Scapular MFR** (lateral recumbent, treated side up, facing you): caudad hand cradles the **inferior angle**, cephalad hand the **spine**; test **superior/inferior, medial/lateral, clockwise/counterclockwise on an AP axis**; stack; add respiration; hold for **more than one breath cycle**. **Prone UE (shoulder) MFR**: patient prone, arm off the table; you sit on a **rolling stool** on the same side; hands just lateral to the **AC joint** (pec major in front, teres minor/infraspinatus behind); test **compression/distraction, internal/external rotation, anterior/posterior shear**. Contraindicated with **fracture** or **recent dislocation**.',
    '**Forearm long-axis MFR:** hold the **thenar eminence** (fingers on the transverse carpal ligament, thumb along the dorsum) and the forearm below the flexed elbow; stack **wrist flexion/extension, abduction/adduction, pronation/supination**, then **compression or traction**. **Interosseous membrane release:** thumbs on the anterior dysfunctional membrane, test cephalad/caudad, rotation, clockwise/counterclockwise; hold **20–60 s**. The membrane carries force **wrist ↔ elbow** and **radius ↔ ulna**, so wrist dysfunction can cause elbow pain and vice versa.',
    '**Pronation:** distal radius crosses the ulna **anterior and medial**, so the **radial head glides POSTERIOR**. **Supination:** distal radius **posterior and lateral**, radial head glides **ANTERIOR**. **FOOSH** → **scaphoid fracture** (AVN of the **proximal** fragment; snuffbox tenderness), **posterior radial head** somatic dysfunction, **Colles fracture**.',
    '**Lateral epicondylitis (tennis elbow):** wrist **extensor** tendinopathy (ECRL, **ECRB**, ED, ECU); pain with **resisted wrist extension and supination**; **Maudsley test** (resisted middle-finger extension). **Medial epicondylitis (golfer\'s elbow):** **flexor-pronator** tendinopathy; pain with **resisted wrist flexion and pronation**; **resisted pronation test**; 90% occupational. **Cubital tunnel:** **ulnar n. (C8–T1)** at the elbow → numb medial hand; **Tinel at the elbow**; **~33% also have thoracic inlet syndrome**.',
    '**Carpal tunnel syndrome:** median nerve under the **transverse carpal ligament** (attached to **pisiform + scaphoid proximally**, **hamate + trapezium distally**; tunnel holds **9 tendons + median nerve**; normal pressure **2–31 mm Hg**). Causes: repetitive stress with **flexor tenosynovitis**, **RA, pregnancy, DM, hypothyroidism, obesity**. **Carpal tunnel release:** thumbs on the ligament attachments, push **apart** (dragging skin), **20–60 s**. **Levator scapulae inhibition:** thumb just above its insertion on the superior medial scapula, steady pressure **20–60 s**.',
  ],

  sections: [
    {
      id: 'shoulder-anatomy',
      title: 'Shoulder complex and evaluation',
      nodes: [
        {
          type: 'list',
          items: [
            '**Components:** thoracic cage, scapula, clavicle, humerus, sternum. **Functional articulations:** **scapulothoracic, acromioclavicular, sternoclavicular, glenohumeral**.',
            '**Clavicle:** the SC joint is the **single attachment** between the upper appendicular and axial skeleton. It is the **first bone to start ossifying** in the fetus and the **last to finish**.',
            '**Scapula:** **16 muscular attachments**; three joints (glenohumeral, acromioclavicular, scapulothoracic (false)).',
            '**Coracoid process:** pectoralis minor; coracobrachialis and short head of biceps; coracoacromial ligament; coracoclavicular ligaments.',
            '**Rhomboid major:** SPs **T2–T5** → medial border between the spine and the inferior angle. **Rhomboid minor:** SPs **C7–T1** → medial border at the spine.',
          ],
        },
        {
          type: 'table',
          title: 'Rotator cuff',
          head: ['Muscle', 'Scapular attachment', 'Humeral attachment', 'Nerve', 'Action'],
          rows: [
            ['**Supraspinatus**', 'Supraspinous fossa', 'Superior facet of greater tubercle (**most anterior**)', 'Suprascapular (C4–C6)', '**Initiates** and assists deltoid in abduction'],
            ['**Infraspinatus**', 'Infraspinous fossa', 'Middle facet of greater tubercle', 'Suprascapular (C5–C6)', 'External rotation'],
            ['**Teres minor**', 'Middle part of lateral border', 'Inferior facet of greater tubercle (**most posterior**)', '**Axillary** (C5–C6)', 'External rotation'],
            ['**Subscapularis**', 'Subscapular fossa', '**Lesser tubercle**', 'Upper and lower subscapular (C5–C7)', 'Internal rotation'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Rotator cuff muscles and attachments.', identify: ['Supraspinatus and infraspinatus (posterior view)', 'Subscapularis (anterior view)'] },
        {
          type: 'table',
          title: 'Tests to rule out radiculopathy (Hoppenfeld)',
          head: ['Level', 'DTR', 'Motor', 'Light touch'],
          rows: [
            ['**C5**', '**Biceps**', '**Deltoid**', 'Lateral upper arm'],
            ['**C6**', '**Brachioradialis**', 'Biceps, **wrist extensors**', 'Lateral forearm, **thumb, index**'],
            ['**C7**', '**Triceps**', 'Triceps, **wrist flexors, finger extensors**', '**Long (middle) finger**'],
            ['**C8**', '—', '**Finger flexors**, thenar muscles, interossei', '**Ring and little finger, medial forearm**'],
            ['**T1**', '—', '**Interossei**', 'Medial arm above and below the elbow'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Upper extremity strength, reflexes and sensation by level.', identify: ['C5 biceps reflex', 'C6 brachioradialis reflex', 'C7 triceps reflex'] },
        {
          type: 'table',
          title: 'Forearm and wrist ROM',
          head: ['Motion', 'Normal'],
          rows: [
            ['Wrist extension', '70–90°'], ['Wrist flexion', '80–90°'], ['Supination', '80–90°'], ['Pronation', '80–90°'],
            ['Radial deviation (abduction)', '15°'], ['Ulnar deviation (adduction)', '30–45°'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Scaption: 90° shoulder abduction 30° forward of the coronal plane (the plane of the scapula).', identify: ['Arm in line with the spine of the scapula'] },
      ],
    },

    {
      id: 'scapular',
      title: 'Scapular MFR and prone upper extremity MFR',
      nodes: [
        {
          type: 'list',
          title: 'Indications and contraindications (UE MFR)',
          items: [
            'Indications: restricted shoulder ROM, shoulder pain, **minor rotator cuff strains**, **adhesive capsulitis (frozen shoulder)**, elbow/hand pain, **non-cardiogenic** rib/chest pain, upper thoracic and cervical pain, somatic dysfunction.',
            'Contraindications (prone UE MFR): **fracture**, **recent shoulder dislocation**. (Prone positioning is also a possible position for shoulder relocation.)',
            'General absolute: no consent, can\'t position, can\'t respond. Relative: acute sprain, fracture/dislocation, neuro or vascular compromise, osteoporosis/osteopenia, **malignancy in the region**, infection.',
          ],
        },
        {
          type: 'list',
          title: 'Scapular MFR',
          ordered: true,
          items: [
            'Patient **lateral recumbent**, **facing you**, **treated side up**.',
            '**Caudad hand:** thumb on the **lateral** border, fingers along the **medial** border, **inferior angle in the palm**.',
            '**Cephalad hand:** fingers at the **medial** border, thumb at the **lateral** border, **spine of the scapula in the palm**.',
            'Test and hold, one plane at a time: **superior/inferior** → **medial/lateral** → **clockwise/counterclockwise** (around an **AP axis**).',
            'With all three stacked in ease (indirect) or bind (direct), assess breathing; hold the appropriate phase.',
            'Hold until release; this takes **more than one respiratory cycle**. Release, then **retest all 3 directions**.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Scapular motion testing: inferior and superior.', identify: ['Caudad hand cradling the inferior angle', 'Cephalad hand over the spine'] },
        { type: 'slide', n: 32, caption: 'Scapular MFR setup.', identify: ['Lateral recumbent, treated side up'] },
        {
          type: 'list',
          title: 'Prone upper extremity (shoulder) MFR',
          ordered: true,
          items: [
            'Patient **prone**, **feet off the end** of the table (less lower-limb and pelvic stress), arms hanging over the sides, head turned to the comfortable side (note how head turning changes shoulder tension).',
            'Physician **sits on a rolling stool** on the **same side** as the shoulder, so you can move with shifting tightness.',
            'Hands firmly around the glenohumeral attachments **just lateral to the AC joint**: one hand\'s fingers on the **pectoralis major** attachments anteriorly, the other on **teres minor/infraspinatus** posteriorly.',
            'Test each plane: **compression** (arm toward the table) vs **distraction** (arm away toward you); **internal vs external rotation**; **shear** toward the ceiling or the floor.',
            'Stack all 3 in ease/bind; respiratory cooperation (hold where it **loosens** for indirect, **tightens** for direct).',
            'Hold until release (more than one breath cycle); release; **retest** for better range and quality.',
          ],
        },
        { type: 'slide', n: 44, caption: 'Prone UE MFR hand placement just lateral to the AC joint.', identify: ['Anterior hand on pectoralis major attachments', 'Posterior hand on teres minor/infraspinatus'] },
        { type: 'slide', n: 46, caption: 'Testing compression/distraction, rotation and shear.', identify: ['Compression and distraction', 'Internal and external rotation', 'Anterior and posterior shear'] },
        {
          type: 'p',
          text: 'The lecture says this technique "resets the tone" of the whole upper extremity, affecting the **cervical and thoracic spine, ribs, shoulder, scapulocostal region, anterior chest wall, rotator cuff, arm, elbow, wrist and hand**.',
        },
      ],
    },

    {
      id: 'forearm',
      title: 'Forearm mechanics, elbow conditions and FOOSH',
      nodes: [
        {
          type: 'table',
          title: 'Radial head motion with forearm rotation',
          head: ['', 'Distal radius', 'Radial head'],
          rows: [
            ['**Pronation**', 'Crosses over the ulna, moves **anterior and medial**', 'Glides **POSTERIOR**'],
            ['**Supination**', 'Moves **posterior and lateral**', 'Glides **ANTERIOR**'],
          ],
          caption: 'Reciprocal actions: the proximal and distal radius move in opposite directions. A **posterior radial head** dysfunction prefers pronation and resists supination; an **anterior radial head** dysfunction prefers supination and resists pronation (beyond lecture).',
        },
        {
          type: 'table',
          title: 'Elbow conditions',
          head: ['Condition', 'Pathology', 'Findings / test'],
          rows: [
            ['**Lateral epicondylitis (tennis elbow)**', 'Repetitive-use tendinopathy of **ECRL, ECRB, extensor digitorum and/or ECU** at the **lateral epicondyle**', 'Tender tendons; pain with **resisted wrist extension and supination**; **Maudsley test**'],
            ['**Medial epicondylitis (golfer\'s elbow)**', 'Tendinopathy of **pronator teres, FCR, palmaris longus and/or FCU** at the **medial epicondyle**', 'Pain with **resisted wrist flexion and pronation**; **resisted pronation test**; **90%** labor-related'],
            ['**Cubital tunnel syndrome**', '**Ulnar nerve (C8–T1)** entrapment, typically at the **elbow**', 'Numbness/tingling of the **medial hand**; **Tinel at the elbow**; ~**33%** with **thoracic inlet syndrome**; students (flexed elbows), elbow trauma, heavy lifting, repetitive flexion/extension'],
          ],
        },
        { type: 'slide', n: 51, caption: 'Cubital tunnel syndrome and Tinel at the elbow.', identify: ['Ulnar nerve behind the medial epicondyle', 'Medial hand numbness'] },
        { type: 'slide', n: 54, caption: 'Lateral epicondylitis: extensor origins and Maudsley test.', identify: ['ECRL, ECRB, extensor digitorum, ECU at the lateral epicondyle'] },
        { type: 'slide', n: 55, caption: 'Medial epicondylitis: flexor-pronator origins and resisted pronation test.', identify: ['Pronator teres, FCR, palmaris longus, FCU at the medial epicondyle'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture wording: Guyon\'s canal',
          text:
            'The lecture says cubital tunnel entrapment "can also be at the wrist at Guyon\'s tunnel." Ulnar entrapment at the wrist is usually called **ulnar tunnel (Guyon canal) syndrome**, a separate diagnosis. **Guyon canal** spares the **dorsal ulnar cutaneous branch** (dorsal medial hand sensation intact) and spares **FCU and ulnar FDP**. **Cubital tunnel** affects both (beyond lecture).',
        },
        {
          type: 'list',
          title: 'Brachioradialis',
          items: ['Origin: proximal ⅔ of the **lateral supracondylar ridge**; insertion: **radial styloid**; DTR: **(C5)–C6**.'],
        },
        {
          type: 'table',
          title: 'FOOSH (fall on outstretched hand)',
          head: ['Injury', 'Key point'],
          rows: [
            ['**Scaphoid fracture**', 'Tender **anatomic snuffbox** (trapezium, scaphoid, radius palpable between the tendons); risk of **avascular necrosis of the proximal fragment**'],
            ['**Radial head somatic dysfunction**', 'Usually **posterior**'],
            ['**Distal radius fracture**', 'Usually a **Colles fracture**'],
          ],
          caption: 'The snuffbox is also where you assess **osteoarthritis at the base of the thumb**.',
        },
        { type: 'slide', n: 58, caption: 'FOOSH injuries: Colles fracture and AVN of the proximal scaphoid.', identify: ['Dorsally displaced distal radius (Colles)', 'Proximal scaphoid fragment'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Why the **proximal** scaphoid dies: blood enters the scaphoid **distally** (dorsal carpal branch of the radial artery) and flows retrograde. A waist fracture cuts off the proximal pole. Snuffbox tenderness with a normal X-ray → **immobilize (thumb spica)** and re-image.',
            '**Colles** = distal radius fracture, **dorsal** displacement ("dinner fork"). **Smith** = **volar** displacement.',
          ],
        },
      ],
    },

    {
      id: 'forearm-mfr',
      title: 'Wrist, forearm and elbow MFR',
      nodes: [
        {
          type: 'list',
          title: 'Indications',
          items: ['Forearm, elbow or wrist **pain or strain**', '**Carpal tunnel** and **cubital tunnel** syndromes', '**Medial and lateral epicondylitis**', 'Diagnosis: forearm **pronation/supination**; wrist **flexion/extension, abduction/adduction**'],
        },
        {
          type: 'list',
          title: 'Long-axis approach (direct or indirect)',
          ordered: true,
          items: [
            'Patient **seated**. Grasp the **thenar eminence** with four fingers; **index and long fingers on the transverse carpal ligament** (at least mid-wrist for control); **thumb on the extensor surface** pointing proximally along the forearm. (Alternate: a handshake hold, index and middle fingers over the flexor surface.)',
            'Other hand grasps the forearm **distal to the elbow**, elbow flexed and held firmly.',
            '**Flex/extend** and **abduct/adduct** the wrist until ease/bind is felt at either side of the elbow.',
            'Then **pronate/supinate** until ease/bind is felt at the elbow, forearm or wrist and hand (**long lever**).',
            'Add **compression or traction** to reach the ease/bind barrier.',
            'Respiration: hold the phase that eases/binds; **hold firmly until release**; release; **retest**.',
          ],
        },
        { type: 'slide', n: 61, caption: 'Long-axis approach: thenar hold plus forearm hold with the elbow flexed.', identify: ['Hand holding the thenar eminence', 'Hand holding the forearm below the elbow'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Lecture example',
          text:
            'Restricted **supination, wrist extension and adduction (ulnar deviation)**. **Direct:** stack **supination + extension + ulnar deviation** and wait for release. **Indirect:** take the tissue the opposite way (pronation + flexion + radial deviation) and let respiration enhance the ease.',
        },
        {
          type: 'list',
          title: 'Interosseous membrane',
          items: [
            'Fibers extend from the **elbow to the wrist**; **anterior and posterior fibers run in different directions**.',
            'Shares **compressive forces and movement**; transmits force **wrist → elbow, elbow → wrist, ulna → radius, radius → ulna**.',
            'So **wrist dysfunction can cause elbow pain** and **elbow dysfunction can cause wrist pain**.',
          ],
        },
        {
          type: 'list',
          title: 'Interosseous membrane (radioulnar) release: direct or indirect',
          ordered: true,
          items: [
            'Patient seated or supine; stand or sit in front and to the side of the affected arm.',
            'Palpate the membrane for **TART**; place the **thumbs over the anterior dysfunctional area**, palms and fingers encircling the forearm.',
            'Monitor **cephalad/caudad**, **left/right rotation** and **clockwise/counterclockwise**.',
            'Meet the ease (indirect) or bind (direct) barrier with **gentle-to-moderate** force.',
            'Hold **20–60 seconds** or until release; follow further creep until it stops.',
            'Work through **the whole forearm**; deep inhalation can help.',
          ],
        },
        { type: 'slide', n: 66, caption: 'Interosseous membrane release: thumbs over the anterior membrane.', identify: ['Thumbs on the volar forearm', 'Fingers encircling the forearm'] },
        { type: 'slide', n: 67, caption: 'Rotational testing of the interosseous membrane.', identify: ['Clockwise/counterclockwise arrows'] },
      ],
    },

    {
      id: 'carpal',
      title: 'Carpal tunnel syndrome and carpal tunnel release',
      nodes: [
        {
          type: 'list',
          items: [
            '**Median nerve** entrapment under the **flexor retinaculum (transverse carpal ligament)** on the volar wrist. The lecture gives the median nerve as C5–T1 (most texts: C6–T1, sometimes C5).',
            'Most common cause: **repetitive occupational stress** → **flexor tenosynovitis**. Seen in secretaries, mechanics, construction workers.',
            'Raised tunnel pressure (normal **2–31 mm Hg**, rising with wrist flexion and extension) from **RA, pregnancy, DM, hypothyroidism, obesity**.',
            'Pressure → **axonal injury (Wallerian degeneration)** distal to the lesion → symptoms.',
            'Symptoms: **burning pain, numbness, paresthesias** in the **thumb, index, middle and lateral half of the ring finger**; can radiate to the forearm, elbow, even the shoulder. **Tinel at the wrist**.',
            'Anatomy: retinaculum attaches to the **pisiform and scaphoid proximally**, **hamate and trapezium distally**. Contents: **9 tendons + median nerve**.',
          ],
        },
        { type: 'slide', n: 69, caption: 'Carpal tunnel anatomy.', identify: ['Flexor retinaculum attachments', 'Median nerve with 9 flexor tendons'] },
        { type: 'svg', title: 'Carpal tunnel release', svg: ctSvg },
        {
          type: 'list',
          title: 'Carpal tunnel release (MFR)',
          ordered: true,
          items: [
            'Patient\'s hand **palm up** (anatomical position).',
            'Thumbs on the **medial and lateral attachments** of the transverse carpal ligament: **tubercles of the scaphoid and trapezium** (thenar side), **pisiform and hook of the hamate** (hypothenar side). Fingers wrap the **dorsum** of the wrist.',
            'Press the thumbs into the **volar base of the hand** and **push them apart**, dragging skin and superficial fascia (**no sliding**).',
            'Hold **20–60 seconds** or until release.',
            'If **pain or paresthesia** appears, **relax** the tension. If symptoms are relieved, **repeat** the 20–60 s hold (or until symptoms worsen, then relax).',
          ],
        },
        { type: 'slide', n: 73, caption: 'Carpal tunnel release: thumb placement on the ligament attachments.', identify: ['Thumbs on the thenar and hypothenar attachments'] },
        { type: 'slide', n: 74, caption: 'Pushing the thumbs apart to stretch the flexor retinaculum.', identify: ['Arrows pointing apart'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Phalen** (sustained wrist flexion) and **Tinel** (tapping) reproduce symptoms; **nerve conduction studies** confirm. Late sign: **thenar atrophy** (recurrent branch: APB, opponens, FPB superficial head).',
            '**Sensation over the thenar eminence is spared** in CTS: the **palmar cutaneous branch** leaves before the tunnel. Thenar numbness points to a more proximal lesion.',
            'Osteopathic approach: treat the whole path (**cervical C5–T1, thoracic inlet, first rib, elbow, interosseous membrane, wrist**). This is the "**double crush**" concept: proximal compression makes the distal nerve more vulnerable.',
          ],
        },
      ],
    },

    {
      id: 'levator',
      title: 'Soft tissue: direct inhibition of levator scapulae',
      nodes: [
        {
          type: 'list',
          items: [
            '**Levator scapulae:** origin **TPs of C1–C4**; insertion **medial border of the scapula** between the **superior angle** and the superior part of the **spine**.',
            'Physician stands **behind** the patient on the **side of the dysfunction**.',
            'Locate the inferior **musculotendinous border** near the **superior medial border** of the scapula; place the **thumb** on the musculotendinous portion **just cephalad to its insertion**.',
            'Start with gentle pressure (or push **perpendicular** along the edge of the junction) to meet tissue resistance; adjust the **vector** to meet the barrier.',
            'Maintain **steady pressure** until the spasm releases (**20–60 seconds**). Reassess.',
          ],
        },
        { type: 'slide', n: 76, caption: 'Direct inhibition of levator scapulae.', identify: ['Thumb just above the insertion at the superior medial scapula'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'During pronation, the radial head glides:',
      choices: [
        { text: 'Anterior', why: 'Supination.' },
        { text: 'Posterior', why: 'Correct.' },
        { text: 'Medial only', why: 'No.' },
        { text: 'Superior', why: 'No.' },
        { text: 'It doesn\'t move', why: 'It glides.' },
      ],
      answer: 1,
      explanation: 'Pronation: distal radius **anterior/medial**, radial head **posterior**. Supination: the reverse.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Which test is associated with lateral epicondylitis in the lecture?',
      choices: [
        { text: 'Resisted pronation test', why: 'Medial epicondylitis.' },
        { text: 'Maudsley test', why: 'Correct.' },
        { text: 'Tinel at the elbow', why: 'Cubital tunnel.' },
        { text: 'Phalen test', why: 'Carpal tunnel (beyond lecture).' },
        { text: 'Drop-arm test', why: 'Rotator cuff.' },
      ],
      answer: 1,
      explanation: '**Maudsley** (resisted middle-finger extension) → lateral epicondylitis.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Medial epicondylitis involves tendinopathy of which group?',
      choices: [
        { text: 'ECRL, ECRB, ED, ECU', why: 'Lateral epicondylitis.' },
        { text: 'Pronator teres, FCR, palmaris longus, FCU', why: 'Correct.' },
        { text: 'Biceps and brachialis', why: 'No.' },
        { text: 'Triceps and anconeus', why: 'No.' },
        { text: 'Supinator and brachioradialis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Golfer\'s elbow = **flexor-pronator** origin; pain with resisted **flexion and pronation**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The flexor retinaculum attaches proximally to which bones?',
      choices: [
        { text: 'Hamate and trapezium', why: 'Distal attachments.' },
        { text: 'Pisiform and scaphoid', why: 'Correct.' },
        { text: 'Lunate and capitate', why: 'No.' },
        { text: 'Radius and ulna', why: 'No.' },
        { text: 'Trapezoid and triquetrum', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Proximal: **pisiform + scaphoid**; distal: **hamate + trapezium**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What does the carpal tunnel contain?',
      choices: [
        { text: 'Ulnar nerve and artery', why: 'Guyon canal.' },
        { text: '9 tendons and the median nerve', why: 'Correct.' },
        { text: '4 tendons and the radial nerve', why: 'No.' },
        { text: 'Median nerve only', why: 'Tendons too.' },
        { text: 'Radial artery', why: 'Snuffbox.' },
      ],
      answer: 1,
      explanation: '**9 tendons** (4 FDS, 4 FDP, FPL) + **median nerve**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which nerve root level corresponds to the brachioradialis reflex?',
      choices: [
        { text: 'C5', why: 'Biceps reflex.' },
        { text: 'C6', why: 'Correct.' },
        { text: 'C7', why: 'Triceps reflex.' },
        { text: 'C8', why: 'No reflex listed.' },
        { text: 'T1', why: 'No reflex listed.' },
      ],
      answer: 1,
      explanation: 'C5 biceps, **C6 brachioradialis**, C7 triceps.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'During scapular MFR, the patient is positioned:',
      choices: [
        { text: 'Prone with the arm off the table', why: 'Prone UE MFR.' },
        { text: 'Lateral recumbent, facing the physician, treated side up', why: 'Correct.' },
        { text: 'Seated', why: 'No.' },
        { text: 'Supine', why: 'No.' },
        { text: 'Standing', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lateral recumbent, **facing you**, **treated side up**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Rotation of the scapula during scapular MFR occurs around which axis?',
      choices: [
        { text: 'Vertical axis', why: 'No.' },
        { text: 'Anterior-posterior (AP) axis', why: 'Correct.' },
        { text: 'Transverse axis', why: 'No.' },
        { text: 'Oblique axis', why: 'No.' },
        { text: 'No rotation is tested', why: 'It is.' },
      ],
      answer: 1,
      explanation: 'Clockwise/counterclockwise on an **AP axis**.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'What is a contraindication to prone upper extremity MFR listed in the lecture?',
      choices: [
        { text: 'Adhesive capsulitis', why: 'An indication.' },
        { text: 'Recent shoulder dislocation', why: 'Correct.' },
        { text: 'Minor rotator cuff strain', why: 'An indication.' },
        { text: 'Non-cardiogenic chest pain', why: 'An indication.' },
        { text: 'Elbow pain', why: 'An indication.' },
      ],
      answer: 1,
      explanation: 'Contraindications: **fracture** and **recent shoulder dislocation**.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Rhomboid major originates from which spinous processes?',
      choices: [
        { text: 'C7–T1', why: 'Rhomboid minor.' },
        { text: 'T2–T5', why: 'Correct.' },
        { text: 'C1–C4', why: 'Levator scapulae TPs.' },
        { text: 'T7–T12', why: 'No.' },
        { text: 'L1–L5', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Major **T2–T5** → medial border below the spine; minor **C7–T1** → at the spine.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'How long is pressure typically held in carpal tunnel release and interosseous membrane release?',
      choices: [
        { text: '3–5 seconds', why: 'MET contraction length.' },
        { text: '20–60 seconds or until release', why: 'Correct.' },
        { text: '90 seconds exactly', why: 'Counterstrain.' },
        { text: '5 minutes', why: 'Too long.' },
        { text: 'A single thrust', why: 'No.' },
      ],
      answer: 1,
      explanation: '**20–60 s** or until release (also for levator scapulae inhibition).',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'A FOOSH injury most commonly causes which radial head somatic dysfunction?',
      choices: [
        { text: 'Anterior radial head', why: 'Not the usual.' },
        { text: 'Posterior radial head', why: 'Correct.' },
        { text: 'Superior radial head', why: 'No.' },
        { text: 'Inferior radial head', why: 'No.' },
        { text: 'No radial head dysfunction', why: 'It is common.' },
      ],
      answer: 1,
      explanation: 'Lecture: FOOSH → radial head SD, **usually posterior**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 26-year-old right-handed woman has right arm pain after frequent racquetball for 2 weeks. No paresthesias or weakness. Pain localizes to the extensor surface of the forearm. Full shoulder, elbow, forearm and wrist ROM. Maudsley test is positive on the right; Tinel at the elbow is negative. Which condition is most likely?',
      choices: [
        { text: 'Golfer\'s elbow', why: 'Flexor-pronator, medial.' },
        { text: 'Cubital tunnel syndrome', why: 'Tinel negative; no paresthesias.' },
        { text: 'Posterior interosseous nerve syndrome', why: 'Would cause weakness.' },
        { text: 'Lateral epicondylitis', why: 'Correct.' },
        { text: 'Ulnar tunnel syndrome', why: 'Wrist, ulnar sensory findings.' },
      ],
      answer: 3,
      explanation: 'Lecture vignette: extensor surface pain + **positive Maudsley** + overuse → **lateral epicondylitis**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 22-year-old medical student who studies with her elbows flexed on a desk for hours has numbness of the ring and little fingers. Tapping behind the medial epicondyle reproduces tingling. She also has paresthesias with arms overhead. Which statement is most accurate?',
      choices: [
        { text: 'Carpal tunnel syndrome; treat only the wrist', why: 'Ulnar distribution.' },
        { text: 'Cubital tunnel syndrome, often with thoracic inlet syndrome (~33%); evaluate and treat the inlet as well', why: 'Correct.' },
        { text: 'Lateral epicondylitis', why: 'No paresthesias in that.' },
        { text: 'C6 radiculopathy', why: 'Thumb/index distribution.' },
        { text: 'Normal finding', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Cubital tunnel** (ulnar n., C8–T1; students with flexed elbows; Tinel at the elbow) is associated with **thoracic inlet syndrome ~33%** of the time.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 19-year-old fell forward on an outstretched hand. BP 122/74 mm Hg. He has tenderness in the anatomic snuffbox; X-rays today are normal. Which complication is the main concern if a fracture is missed?',
      choices: [
        { text: 'Avascular necrosis of the proximal scaphoid fragment', why: 'Correct.' },
        { text: 'Avascular necrosis of the distal scaphoid', why: 'The distal pole keeps its blood supply.' },
        { text: 'Median nerve palsy', why: 'Less likely here.' },
        { text: 'Lateral epicondylitis', why: 'No.' },
        { text: 'Anterior radial head dysfunction', why: 'Posterior is more typical, and it\'s not the main risk.' },
      ],
      answer: 0,
      explanation: 'FOOSH → **scaphoid fracture** → **AVN of the proximal fragment** (retrograde supply). Immobilize and re-image (beyond lecture).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old pregnant woman (28 weeks) has burning pain and numbness in her right thumb, index and middle fingers at night. Tinel at the wrist is positive. BP 118/72 mm Hg. Which OMT technique directly targets the structure compressing the nerve?',
      choices: [
        { text: 'Carpal tunnel release: thumbs on the scaphoid/trapezium and pisiform/hamate, push apart, hold 20–60 s', why: 'Correct.' },
        { text: 'HVLA to the wrist', why: 'Not the lecture technique, and not ideal in pregnancy.' },
        { text: 'Levator scapulae inhibition', why: 'Wrong region.' },
        { text: 'Scapular MFR alone', why: 'Doesn\'t target the retinaculum.' },
        { text: 'Lateral recumbent traction', why: 'Thoracic.' },
      ],
      answer: 0,
      explanation: '**Pregnancy** raises tunnel pressure. **Carpal tunnel release** stretches the **flexor retinaculum**. Relax if symptoms flare; repeat if they ease.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'During carpal tunnel release, the patient develops tingling in the index finger. What should the physician do?',
      choices: [
        { text: 'Increase the pressure until it stops', why: 'No.' },
        { text: 'Relax the tension, then repeat if symptoms are relieved', why: 'Correct.' },
        { text: 'Switch to a thrust', why: 'No.' },
        { text: 'Hold for 5 minutes', why: 'No.' },
        { text: 'Abandon OMT permanently', why: 'Not necessary.' },
      ],
      answer: 1,
      explanation: 'Lecture: if CTS symptoms appear, **relax** the tension; if relieved, **repeat** 20–60 s holds.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old carpenter has wrist pain and lateral elbow pain. On exam, supination, wrist extension and ulnar deviation are restricted. He wants a direct long-axis MFR. Which treatment position is correct?',
      choices: [
        { text: 'Pronation, flexion, radial deviation', why: 'That is indirect (ease).' },
        { text: 'Supination, extension, ulnar deviation (adduction), then compression or traction', why: 'Correct.' },
        { text: 'Pronation, extension, ulnar deviation', why: 'Mixed.' },
        { text: 'Neutral with traction only', why: 'Incomplete.' },
        { text: 'Supination, flexion, radial deviation', why: 'Mixed.' },
      ],
      answer: 1,
      explanation: 'Lecture example: direct = stack the **three restricted motions** (supination + extension + adduction) and wait for release.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 38-year-old has chronic wrist pain after an old distal radius fracture, and now new lateral elbow pain with no elbow injury. Which structure best explains how wrist dysfunction produces elbow pain?',
      choices: [
        { text: 'Interosseous membrane', why: 'Correct.' },
        { text: 'Transverse carpal ligament', why: 'Wrist only.' },
        { text: 'Ulnar collateral ligament', why: 'Medial elbow stability.' },
        { text: 'Annular ligament alone', why: 'Holds the radial head; not the force-transmission concept here.' },
        { text: 'Flexor retinaculum', why: 'Wrist.' },
      ],
      answer: 0,
      explanation: 'The **interosseous membrane** transmits forces **wrist ↔ elbow** and **radius ↔ ulna**; treat its whole length.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 60-year-old woman 3 weeks after a reduced anterior shoulder dislocation wants OMT for shoulder stiffness. BP 132/80 mm Hg. Which statement is correct regarding prone upper extremity MFR?',
      choices: [
        { text: 'Indicated, because stiffness is an indication', why: 'Recent dislocation is a listed contraindication.' },
        { text: 'Contraindicated for now: recent shoulder dislocation is listed as a contraindication', why: 'Correct.' },
        { text: 'Only HVLA is safe', why: 'No.' },
        { text: 'Use maximal distraction', why: 'Dangerous.' },
        { text: 'Prone positioning is never used for the shoulder', why: 'It can even help relocation.' },
      ],
      answer: 1,
      explanation: 'Lecture contraindications for UE MFR: **fracture** and **recent shoulder dislocation**.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 50-year-old office worker has right neck and upper shoulder pain with a tender, spasmed band just above the superior medial angle of the scapula. Rotating the head left and flexing the neck increase the pain. Which technique is most specific?',
      choices: [
        { text: 'Direct inhibition of levator scapulae, standing behind on the right, thumb just above its scapular insertion, 20–60 s', why: 'Correct.' },
        { text: 'Carpal tunnel release', why: 'Wrong region.' },
        { text: 'Suboccipital inhibition', why: 'Different muscle.' },
        { text: 'Scapular MFR on the left', why: 'Wrong side.' },
        { text: 'Interosseous membrane release', why: 'Forearm.' },
      ],
      answer: 0,
      explanation: '**Levator scapulae** (C1–C4 TPs → superior medial scapula). **Direct inhibition** at the musculotendinous junction, steady pressure until release.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 58-year-old woman with type 2 diabetes has a frozen shoulder: active and passive ROM both limited. No fracture or recent dislocation. Which UE technique from this lecture fits, and where does the physician sit?',
      choices: [
        { text: 'Prone UE MFR on a rolling stool on the same side as the affected shoulder', why: 'Correct.' },
        { text: 'Carpal tunnel release', why: 'Wrong region.' },
        { text: 'HVLA to the glenohumeral joint', why: 'Not appropriate.' },
        { text: 'Levator scapulae inhibition only', why: 'Doesn\'t address the capsule.' },
        { text: 'Prone UE MFR sitting on the opposite side', why: 'Same side.' },
      ],
      answer: 0,
      explanation: '**Adhesive capsulitis** is a listed indication. Physician sits on a **rolling stool** on the **same side**, hands just lateral to the AC joint.',
      omm: true,
    },
  ],
}
