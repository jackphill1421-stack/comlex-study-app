// Source: ANATOMY/UE 12_Understanding Peripheral Neuropathy in the UE (with voiceover) (1).pptx — Kamal Abouzaid, MD, PhD (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.

export default {
  summary: [
    '**Three kinds of peripheral neuropathy:** **medical** (systemic disease, e.g., diabetes); **transection = acute** (sudden loss of motor, sensory **and vasomotor** function: cuts, surgery, fractures, root avulsion); **compression = chronic** (gradual: tingling → hypoesthesia → anesthesia; weakness → wasting) from **mechanical compression** against bone (e.g., cervical rib) or **entrapment** (through a muscle, under a fibrous band, in a fibro-osseous tunnel).',
    '**Localize by the order in which branches arise.** Examine **from the hand proximally**, one nerve at a time. A lost function means the lesion is **proximal to that branch**; a preserved function means it is distal. Sensory loss crossing **two named-nerve territories = spinal level (dermatome)**. **Autonomous zones:** median = **distal index and middle pads**; ulnar = **little finger**; radial = **1st dorsal web** (often no true autonomous zone).',
    '**Resting posture = the balance of agonist and antagonist tone.** A deformity is the posture produced by the **unopposed intact muscles**. Functional hand position: forearm mid-prone, **wrist slightly extended**, fingers in an **arcade of flexion**, thumb neutral.',
    '**Deformities:** **ulnar claw** (ring/little; worse with distal lesions = ulnar paradox); **hand of benediction + ape thumb** (median, proximal); **ape thumb only** (recurrent median branch); **wrist drop** (radial in the spiral groove; can\'t make a power fist); **finger drop without wrist drop, thumb flexed** (PIN); **total claw + ape thumb** (median + ulnar at the wrist, or **Klumpke C8–T1**: tell them apart by sensory testing).',
    '**Classic injury sites:** suprascapular (suprascapular notch, **spinoglenoid notch ganglion**); long thoracic (knife fights, mastectomy/axillary clearance); axillary (surgical neck, dislocation, crutches); musculocutaneous (upper anterior axillary stab, coracobrachialis); ulnar (Struthers, medial epicondyle, cubital tunnel, low forearm cuts, Guyon, handlebars, hook of hamate); median (supracondylar, pronator, low forearm cuts, carpal tunnel, palm wounds → recurrent branch); radial (crutches, arm contusion, midshaft humerus, radial tunnel, supinator/PIN).',
  ],

  sections: [
    {
      id: 'types',
      title: 'Types of peripheral nerve injury',
      nodes: [
        {
          type: 'table',
          head: ['Type', 'Onset', 'Causes', 'Picture'],
          rows: [
            ['**Medical**', 'Variable', 'Peripheral manifestation of systemic disease (e.g., **diabetic neuropathy**)', '—'],
            ['**Transection**', '**Acute**', 'Cut wounds, iatrogenic (surgical), fractures, **root avulsion (traction)**', '**Sudden loss of motor, sensory and vasomotor** function'],
            ['**Compression**', '**Chronic**', '**Mechanical compression** (nerve pressed against bone or an abnormal bone, e.g., cervical rib) or **entrapment** (through a muscle, crossed by fibrous bands, in an osseous or fibro-osseous tunnel)', '**Gradual**. Sensory: pins and needles → hypoesthesia → anesthesia. Motor: weakness → wasting/atrophy'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            'Why compression is **sensory first**: large myelinated sensory fibers are most sensitive to ischemia and focal demyelination, so paresthesias appear before weakness. Muscle **wasting** means axons are being lost (axonotmesis), which is a reason to decompress.',
            'Why transection has **vasomotor** loss: sympathetic postganglionic fibers travel in the named nerves. Cutting them removes vasoconstrictor and sudomotor tone, so the territory is **warm and dry**.',
            'Systemic (e.g., diabetic) neuropathy is **length-dependent and symmetric** (**stocking–glove**). It doesn\'t follow one nerve\'s map.',
          ],
        },
      ],
    },

    {
      id: 'localization',
      title: 'Localizing the lesion',
      nodes: [
        {
          type: 'list',
          title: 'Principles (lecture)',
          ordered: true,
          items: [
            '**Order in which branches arise:** test motor (muscle bulk/wasting, tone, power), sensory function and reflexes.',
            '**Functional deformities.**',
            '**Radiologic images.**',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How to examine',
          text:
            'Start at the **hand and move proximally**, and finish **one nerve** before starting the next. Test the branches in **reverse order (distal → proximal)**. A **motor or sensory loss** puts the lesion **proximal to the branch** serving that function. The **most proximal branch that still works** marks the lower limit of where the lesion can be.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Worked example from the lecture notes: ulnar nerve at the elbow vs the wrist',
          items: [
            '**At the elbow:** the palmar and dorsal cutaneous branches (which arise in the forearm) are involved → numbness of the **medial ⅓ of the hand** plus the medial 1½ fingers. FDP is paralyzed too → **claw less obvious**.',
            '**At the wrist:** palmar and dorsal branches **spared** → the **medial hand is fine**, only the medial 1½ fingers are numb. FDP intact → **claw more obvious** (ulnar paradox).',
          ],
        },
        {
          type: 'table',
          title: 'Order of branches, proximal → distal',
          beyondLecture: true,
          head: ['Level', 'Median', 'Ulnar', 'Radial'],
          rows: [
            ['Axilla / arm', '— (no branches)', '— (no branches)', 'Posterior cutaneous n. of arm; triceps long + medial heads (axilla) → lateral/medial heads, anconeus (groove)'],
            ['Above / at elbow', 'Pronator teres', '— (none until the forearm)', 'Brachioradialis, ECRL (± ECRB) → splits into superficial radial + PIN'],
            ['Forearm (proximal)', 'FCR, PL, FDS → **AIN** (FDP index/middle, FPL, PQ)', '**FCU, FDP ring/little**', 'PIN (through supinator): supinator, ED, EDM, ECU, APL, EPB, EPL, EI'],
            ['Forearm (distal)', '**Palmar cutaneous branch** (lateral palm)', '**Palmar + dorsal cutaneous branches** (medial palm and dorsum)', 'Superficial radial: dorsal lateral hand'],
            ['Wrist / hand', 'Carpal tunnel → **recurrent branch** (thenar) → digital nerves (**lumbricals 1–2**, lateral 3½ digits)', 'Guyon → **superficial** (palmaris brevis, medial 1½ digits) + **deep** (hypothenar, interossei, lumbricals 3–4, adductor pollicis)', '—'],
          ],
          caption: 'Built from the lecture\'s branch-order charts (slides 21, 23, 26) and the earlier upper-limb lectures.',
        },
        {
          type: 'slide',
          n: 21,
          caption: 'Motor distribution chart showing the order of branches (median and ulnar), with the ulnar claw.',
          identify: ['The level each muscle\'s branch leaves the nerve', 'Lesion bars at different levels and which muscles fall below them'],
        },
        { type: 'slide', n: 5, caption: 'Motor tests: palmar interossei (paper grip, adduction) and dorsal interossei (abduction).', identify: ['Holding paper between fingers (palmar interossei, ulnar)', 'Spreading fingers against resistance (dorsal interossei, ulnar)'] },
        {
          type: 'list',
          title: 'Sensory testing',
          items: [
            'Sensory loss puts the lesion **proximal to the branch** that supplies that skin.',
            'Loss in a skin area served by **more than one named peripheral nerve** → the lesion is at the **spinal (root) level**: think dermatome.',
            '**Autonomous zones** (always only one nerve): **median = distal phalanges of the index and middle fingers**; **ulnar = little finger**; **radial = skin over the 1st dorsal interosseous** (often no true autonomous zone).',
          ],
        },
        { type: 'slide', n: 10, caption: 'Autonomous sensory zones (M, U, R) compared with dermatomes (C6, C7, C8).', identify: ['Median: index/middle fingertip pads', 'Ulnar: little finger', 'Radial: 1st dorsal web'] },
      ],
    },

    {
      id: 'resting',
      title: 'Muscle roles and the resting (functional) position',
      nodes: [
        {
          type: 'table',
          title: 'Muscle roles',
          head: ['Role', 'Definition (lecture)'],
          rows: [
            ['**Prime mover / agonist**', 'Main muscle producing a movement'],
            ['**Antagonist**', 'Opposes the prime mover'],
            ['**Fixator**', 'Steadies the proximal part while the distal part moves'],
            ['**Synergist**', 'Complements the prime mover by **preventing movement at an intervening joint** when the prime mover crosses more than one joint (e.g., wrist extensors during finger flexion)'],
          ],
        },
        {
          type: 'table',
          title: 'Types of contraction',
          head: ['Type', 'Definition'],
          rows: [
            ['Reflexive', 'Automatic, not voluntarily controlled'],
            ['**Tonic (muscle tone)**', 'Slight contraction producing no movement, but giving firmness, joint stability and posture'],
            ['Phasic — **isometric**', 'Length unchanged, tension rises above tonic level, no movement'],
            ['Phasic — **isotonic**', 'Length changes to produce movement'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'The **tonic forces of an agonist and its antagonist across a joint** set that joint\'s **resting position**. In the lecture\'s example, flexor tone 10 vs extensor tone −7 gives a net flexed rest. **Paralyze one side and the other side\'s tone wins.** That is how every nerve-palsy deformity is produced.',
        },
        {
          type: 'list',
          title: 'Functional (relaxed) position of the upper limb',
          items: [
            'Shoulder tip elevated; slight **medial rotation** of the arm.',
            'Forearm **mid-prone** (palm facing the body).',
            'Wrist **slightly extended**.',
            'Fingers in an **arcade of flexion**; thumb in neutral.',
          ],
        },
        {
          type: 'table',
          title: 'Who moves each finger joint (medial four fingers)',
          head: ['Action', 'Muscles'],
          rows: [
            ['Extend MCP and IP joints', 'Extensor digitorum (+ EI, EDM)'],
            ['Flex MCP joints', '**Lumbricals and interossei** (+ FDS, FDP)'],
            ['Extend PIP and DIP (especially with the MCP flexed)', '**Lumbricals and interossei** (via the extensor expansion)'],
            ['Flex PIP', '**FDS**'],
            ['Flex DIP', '**FDP**'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Finger mechanics: extensor digitorum, lumbricals/interossei through the expansion, and FDS/FDP.', identify: ['Lumbrical pulling on the lateral band', 'FDS to middle phalanx, FDP to distal phalanx'] },
      ],
    },

    {
      id: 'sites',
      title: 'Common sites of injury by nerve',
      nodes: [
        {
          type: 'table',
          head: ['Nerve', 'Sites / mechanisms (lecture)'],
          rows: [
            ['**Suprascapular**', 'Through the **suprascapular foramen** (notch under the transverse ligament) to the supraspinous fossa: **entrapment**. At the **spinoglenoid notch**: **ganglion cyst compression**'],
            ['**Long thoracic**', 'Runs on the **superficial surface of serratus anterior**, so it is exposed: knife fights, **mastectomy and axillary node clearance**'],
            ['**Axillary**', '**Surgical neck fracture**, **glenohumeral dislocation**, **incorrect crutch use**'],
            ['**Musculocutaneous**', '**Stab wound in the upper anterior axillary wall**; entrapment as it **pierces coracobrachialis**'],
            ['**Ulnar**', '**Arcade of Struthers**; **medial epicondyle fracture**; **cubital tunnel**; superficial in the lower forearm (cuts); **Guyon canal**; **handlebar neuropathy**; **hook of hamate fracture** (deep branch)'],
            ['**Median**', '**Supracondylar fracture**; **pronator syndrome**; superficial in the lower forearm (cuts); **carpal tunnel**; stab or surgical wounds in the palm → **recurrent branch**'],
            ['**Radial**', '**Axilla (crutches)**; contusion of the arm; **midshaft humerus fracture**; **radial tunnel** (between brachialis and brachioradialis); between the heads of **supinator** (PIN)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Suprascapular notch** lesion → **supraspinatus + infraspinatus** weakness (weak start of abduction + external rotation). **Spinoglenoid notch** lesion (e.g., a ganglion from a labral tear, common in volleyball/overhead athletes) → **infraspinatus only** (weak external rotation, infraspinatus wasting), because the supraspinatus branch has already left.',
            'The suprascapular **artery** runs **above** the transverse scapular ligament and the **nerve below** it ("the Army goes over the bridge, the Navy goes under").',
          ],
        },
        { type: 'slide', n: 16, caption: 'Suprascapular nerve: suprascapular notch/foramen and spinoglenoid notch.', identify: ['Superior transverse scapular ligament over the notch', 'Spinoglenoid notch where a ganglion compresses the infraspinatus branch'] },
      ],
    },

    {
      id: 'deformities',
      title: 'Understanding the functional deformities',
      nodes: [
        {
          type: 'table',
          head: ['Deformity', 'Lesion', 'Why it looks that way', 'Sensory clue'],
          rows: [
            ['**Ulnar claw** (ring and little fingers)', 'Ulnar nerve', 'Lumbricals 3–4 and interossei lost → extensor digitorum hyperextends the MCPs, long flexors flex the IPs. **Index and middle spared** because lumbricals 1–2 are median. **Worse with distal lesions** (FDP intact: ulnar paradox)', 'Medial 1½ digits ± medial hand (elbow lesion)'],
            ['**Hand of benediction + ape thumb**', 'Median nerve at or above the elbow/forearm', 'On attempting a fist, index and middle stay extended (FDS, lateral FDP, lumbricals 1–2 lost). Thenar wasting; thumb adducted and laterally rotated', 'Lateral palm + lateral 3½ digits'],
            ['**Ape thumb only**', '**Recurrent branch** of the median nerve (palm wound/surgery)', 'Thenar muscles lost; long flexors and lumbricals intact', '**None**'],
            ['**Wrist drop**', 'Radial nerve in the **spiral groove**', 'All wrist and finger extensors lost; flexors unopposed', 'Dorsal lateral hand'],
            ['**Finger drop, no wrist drop**', '**PIN**', 'Finger MCP and thumb extensors lost; ECRL (± ECRB) spared → wrist still extends (radially)', '**None**'],
            ['**Total claw + ape thumb** ("intrinsic zero")', '**Median + ulnar at the wrist** OR **Klumpke (C8–T1)**', 'All intrinsics lost: every MCP hyperextended, IPs flexed, thenar flat', '**Wrist:** whole palmar hand + digits. **Klumpke:** medial arm/forearm/hand (C8–T1 dermatomes) ± Horner'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Answers to the lecture\'s "why" questions',
          items: [
            '**Why can\'t a wrist-drop patient make a power fist?** Finger flexors need the **wrist extensors as synergists**. With the wrist dropped into flexion, the long flexors are already short (**active insufficiency**). Support the wrist in extension and grip returns.',
            '**Why could the patient extend the finger IP joints but not the thumb joints?** Finger IP extension is also done by the **lumbricals and interossei** (median/ulnar) through the extensor expansion. The thumb has **no lumbrical**; its IP extension depends on **EPL** (radial/PIN).',
            '**Why no wrist drop in PIN palsy?** **ECRL** (radial nerve in the arm) and **ECRB** (near the elbow) branch off **before** the PIN, so the wrist still extends, deviating radially because **ECU (PIN)** is lost.',
            '**Why is the thumb flexed in PIN palsy?** **APL, EPB and EPL** are paralyzed, so FPL and the thenar muscles (median) pull the thumb into flexion unopposed.',
            '**Why test sensation in a total claw?** Median + ulnar at the wrist numbs the **palmar hand and digits**; a lower trunk/C8–T1 lesion numbs the **medial forearm** (medial cutaneous n. of forearm), which no wrist lesion can do.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Hand of benediction and ape thumb, with the median branch-order chart.', identify: ['Index and middle extended on attempted fist', 'Lesion level relative to the median nerve branches'] },
        { type: 'slide', n: 24, caption: 'Ape thumb only: thenar wasting after injury to the recurrent branch.', identify: ['Flat thenar eminence', 'Thumb lying in the plane of the palm'] },
        { type: 'slide', n: 26, caption: 'Radial nerve branch-order chart: lesion in the spiral groove vs PIN.', identify: ['Triceps branches above the spiral groove', 'Brachioradialis and ECRL before the PIN'] },
        { type: 'slide', n: 27, caption: 'Wrist drop (radial nerve in the spiral groove) vs finger drop (PIN).', identify: ['Wrist drop with the thumb flexed', 'Finger drop with wrist extension preserved'] },
        { type: 'slide', n: 28, caption: 'Total claw hand: median + ulnar lesion at the wrist vs Klumpke (intrinsic zero).', identify: ['All MCPs hyperextended, IPs flexed', 'Flat thenar and hypothenar eminences'] },
      ],
    },

    {
      id: 'opp',
      title: 'OPP / OMT integration',
      beyondLecture: true,
      nodes: [
        {
          type: 'list',
          items: [
            '**Root vs peripheral nerve:** loss that crosses named-nerve borders but stays within a dermatome/myotome suggests **cervical radiculopathy**. Look for cervical somatic dysfunction (C5–C8), and check Spurling and the reflexes before blaming a peripheral entrapment.',
            '**Double crush:** a proximal problem (cervical SD, scalenes/first rib, thoracic inlet) makes a nerve more vulnerable at a distal entrapment (cubital or carpal tunnel). Treating the proximal segments can ease distal symptoms.',
            '**Vasomotor and trophic changes** in the hand (cool, sweaty, mottled skin) point to the **T2–T7** upper-extremity sympathetics; treat rib heads and paraspinals there.',
            'OMT doesn\'t replace decompression when there is **progressive weakness, wasting or constant numbness**, or for an acute transection; those need surgical evaluation.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which feature characterizes peripheral neuropathy caused by nerve transection?',
      choices: [
        { text: 'Gradual tingling progressing to numbness', why: 'That is compression neuropathy (chronic).' },
        { text: 'Sudden loss of motor, sensory and vasomotor function', why: 'Correct. Acute neuropathy.' },
        { text: 'Symmetric stocking–glove sensory loss', why: 'Systemic (e.g., diabetic) neuropathy.' },
        { text: 'Pain only, without deficits', why: 'Not a transection picture.' },
        { text: 'Weakness preceding any sensory change', why: 'Not characteristic.' },
      ],
      answer: 1,
      explanation: 'Transection (cuts, surgery, fractures, root avulsion) = **acute** neuropathy: **sudden loss of motor, sensory and vasomotor function**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In chronic compression neuropathy, sensory impairment typically progresses in which order?',
      choices: [
        { text: 'Anesthesia → hypoesthesia → tingling', why: 'Reversed.' },
        { text: 'Pins and needles (tingling) → hypoesthesia → anesthesia/numbness', why: 'Correct.' },
        { text: 'Hyperalgesia → normal → anesthesia', why: 'Not the described sequence.' },
        { text: 'Motor wasting first, then tingling', why: 'Sensory symptoms usually come first.' },
        { text: 'Sudden complete anesthesia', why: 'That is transection.' },
      ],
      answer: 1,
      explanation: 'Compression = **chronic, gradual**: sensory **tingling → hypoesthesia → anesthesia**; motor **weakness → wasting → atrophy**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which is an example of entrapment rather than mechanical compression?',
      choices: [
        { text: 'Lower trunk pressed against a cervical rib', why: 'Mechanical compression by abnormal bone.' },
        { text: 'Median nerve in the carpal (fibro-osseous) tunnel', why: 'Correct. Entrapment = through a muscle, under a fibrous band, or in an osseous/fibro-osseous tunnel.' },
        { text: 'Radial nerve pressed against the humerus by a crutch', why: 'Mechanical compression.' },
        { text: 'Ulnar nerve compressed against the hook of hamate by a handlebar', why: 'External mechanical compression.' },
        { text: 'Nerve cut by glass', why: 'Transection.' },
      ],
      answer: 1,
      explanation: '**Entrapment** = nerve passing **through a muscle**, **crossed by fibrous bands**, or through **osseous/fibro-osseous tunnels** (carpal tunnel, cubital tunnel, supinator, pronator teres).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'According to the lecture, how should the peripheral nerves of the upper limb be examined to localize a lesion?',
      choices: [
        { text: 'Start at the shoulder and move distally, alternating nerves', why: 'The lecture says the opposite.' },
        { text: 'Start at the hand and move proximally, finishing one nerve before the next', why: 'Correct.' },
        { text: 'Test only reflexes', why: 'Reflexes are one part of the exam.' },
        { text: 'Test sensation only in dermatomes', why: 'Peripheral nerve territories matter too.' },
        { text: 'Start with imaging', why: 'Imaging supports the clinical exam.' },
      ],
      answer: 1,
      explanation: 'Begin **at the hand and move proximally**, examining **one nerve in its entirety** before the next. Test branches in reverse order to localize precisely.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Sensory loss in a skin area supplied by more than one named peripheral nerve indicates a lesion at which level?',
      choices: [
        { text: 'A single peripheral nerve distal to its branching', why: 'It would follow one nerve\'s map.' },
        { text: 'The spinal nerve or root (dermatome)', why: 'Correct.' },
        { text: 'Neuromuscular junction', why: 'Doesn\'t cause sensory loss.' },
        { text: 'Muscle', why: 'No sensory loss.' },
        { text: 'Cerebral cortex', why: 'Would usually involve a larger region plus other signs.' },
      ],
      answer: 1,
      explanation: 'Segmental fibers ride in several named nerves. Loss crossing **two named-nerve territories** = **spinal level** (dermatome).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What is the autonomous sensory zone of the median nerve?',
      choices: [
        { text: 'Little finger', why: 'Ulnar.' },
        { text: 'Skin over the 1st dorsal interosseous', why: 'Radial (inconsistent).' },
        { text: 'Distal phalanges of the index and middle fingers', why: 'Correct.' },
        { text: 'Thenar eminence', why: 'Supplied by the palmar cutaneous branch; it overlaps.' },
        { text: 'Medial forearm', why: 'Medial cutaneous nerve of the forearm.' },
      ],
      answer: 2,
      explanation: 'Autonomous zones: **median = distal index/middle**, **ulnar = little finger**, **radial = 1st dorsal web** (often none).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'What is the autonomous sensory zone of the ulnar nerve?',
      choices: [
        { text: 'Ring finger', why: 'Split between median and ulnar.' },
        { text: 'Little finger', why: 'Correct.' },
        { text: 'Medial forearm', why: 'Not the ulnar nerve.' },
        { text: 'Hypothenar eminence only', why: 'Overlap from the palmar cutaneous branch.' },
        { text: 'Dorsal thumb', why: 'Radial.' },
      ],
      answer: 1,
      explanation: 'The **little finger** is supplied only by the ulnar nerve.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A muscle that complements the prime mover by preventing movement at an intervening joint is called a(n):',
      choices: [
        { text: 'Antagonist', why: 'Opposes the prime mover.' },
        { text: 'Fixator', why: 'Steadies proximal parts during distal movement.' },
        { text: 'Synergist', why: 'Correct.' },
        { text: 'Agonist', why: 'The prime mover itself.' },
        { text: 'Tonic muscle', why: 'Not a role category.' },
      ],
      answer: 2,
      explanation: 'A **synergist** prevents unwanted movement at an intervening joint when the prime mover crosses several joints (e.g., wrist extensors during gripping).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A contraction in which muscle tension rises but the length stays the same is:',
      choices: [
        { text: 'Isotonic', why: 'Length changes.' },
        { text: 'Isometric', why: 'Correct.' },
        { text: 'Tonic', why: 'Baseline tone; tension doesn\'t rise above tonic levels.' },
        { text: 'Reflexive', why: 'Defined by control, not length.' },
        { text: 'Eccentric', why: 'A lengthening isotonic contraction.' },
      ],
      answer: 1,
      explanation: '**Isometric:** no length change, tension above tonic level. (This is the contraction used in muscle energy technique.)',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In the functional (relaxed) position of the hand:',
      choices: [
        { text: 'The palm is flat with fingers extended and the forearm supinated', why: 'That is the anatomical position.' },
        { text: 'The forearm is mid-prone, the wrist slightly extended, and the fingers form an arcade of flexion', why: 'Correct.' },
        { text: 'The wrist is fully flexed', why: 'The wrist is slightly extended.' },
        { text: 'The fingers are hyperextended at the MCPs', why: 'That is a claw.' },
        { text: 'The arm is laterally rotated', why: 'Slight medial rotation.' },
      ],
      answer: 1,
      explanation: 'Functional position: shoulder tip elevated, slight medial rotation, forearm **mid-prone**, wrist **slightly extended**, fingers in an **arcade of flexion**, thumb neutral.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which muscle flexes the distal interphalangeal joint of the fingers?',
      choices: [
        { text: 'Flexor digitorum superficialis', why: 'Flexes the PIP.' },
        { text: 'Flexor digitorum profundus', why: 'Correct.' },
        { text: 'Lumbricals', why: 'Flex the MCPs and extend the IPs.' },
        { text: 'Interossei', why: 'Flex the MCPs, extend the IPs, abduct/adduct.' },
        { text: 'Extensor digitorum', why: 'An extensor.' },
      ],
      answer: 1,
      explanation: 'PIP flexion = **FDS**; DIP flexion = **FDP**; MCP flexion + IP extension = **lumbricals/interossei**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The lecture lists the spinoglenoid notch as a site where the suprascapular nerve is compressed by which lesion?',
      choices: [
        { text: 'A cervical rib', why: 'Affects the lower trunk at the thoracic outlet.' },
        { text: 'A ganglion cyst', why: 'Correct.' },
        { text: 'The arcade of Struthers', why: 'Ulnar nerve.' },
        { text: 'The transverse carpal ligament', why: 'Median nerve.' },
        { text: 'The supinator arcade', why: 'PIN.' },
      ],
      answer: 1,
      explanation: 'Suprascapular nerve: **entrapment** at the suprascapular foramen (notch); **compression by a ganglion cyst** at the **spinoglenoid notch**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 50-year-old machinist has 4 months of numbness and weakness in the right hand. Vitals are normal. Sensation is reduced over the little finger, the medial half of the ring finger, **and** the skin over the medial dorsum and medial palm of the hand. The ring and little fingers show only mild clawing; FCU is weak. Where is the lesion?',
      choices: [
        { text: 'Guyon canal at the wrist', why: 'This would spare the medial palm and dorsum (cutaneous branches arise in the forearm) and FCU.' },
        { text: 'At or above the elbow (e.g., cubital tunnel)', why: 'Correct.' },
        { text: 'Deep branch of the ulnar nerve', why: 'Purely motor.' },
        { text: 'C6 nerve root', why: 'Would affect the lateral hand.' },
        { text: 'Recurrent branch of the median nerve', why: 'Thenar motor only.' },
      ],
      answer: 1,
      explanation:
        'From the lecture notes: an elbow-level ulnar lesion involves the **palmar and dorsal cutaneous branches** (which arise in the forearm), so the **medial ⅓ of the hand** is numb. **FCU** weakness also puts the lesion above its branch. The claw is **less obvious** because FDP is also paralyzed.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 37-year-old man has a wrist drop after a midshaft humerus fracture. Vitals are normal. He can\'t extend the thumb at any joint, yet when his MCP joints are held in flexion he can actively straighten the IP joints of the index through little fingers. Why can he extend the finger IPs but not the thumb?',
      choices: [
        { text: 'The finger IPs are extended by lumbricals and interossei (median/ulnar); the thumb has no lumbrical and depends on EPL (radial)', why: 'Correct.' },
        { text: 'The ulnar nerve supplies extensor digitorum', why: 'ED is radial (PIN).' },
        { text: 'The thumb is extended by the median nerve', why: 'Thumb extensors are radial.' },
        { text: 'The fracture spared the radial nerve branches to extensor digitorum only', why: 'The wrist drop shows the whole posterior compartment is affected.' },
        { text: 'FDS extends the PIP joints', why: 'FDS flexes the PIP.' },
      ],
      answer: 0,
      explanation:
        'Lecture question: in radial palsy the patient can\'t extend the thumb but **can extend the finger IPs**. The **lumbricals and interossei** extend the IPs through the extensor expansion, especially with the MCP flexed. The thumb has no lumbrical, so its IP extension needs **EPL**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 42-year-old woman had a lipoma removed from her proximal posterolateral forearm. Vitals are normal. Afterward she can\'t extend her fingers at the MCP joints, and her thumb rests flexed across the palm. She can extend the wrist, though it drifts radially. Sensation is normal. Why is the thumb held flexed?',
      choices: [
        { text: 'The median nerve is irritated, causing spasm of FPL', why: 'There\'s no sign of median irritation.' },
        { text: 'APL, EPB and EPL are paralyzed, so the intact FPL and thenar muscles pull it into flexion unopposed', why: 'Correct.' },
        { text: 'The superficial radial nerve controls thumb posture', why: 'Sensory only.' },
        { text: 'Adductor pollicis is paralyzed', why: 'Ulnar-innervated and intact.' },
        { text: 'Lumbricals flex the thumb', why: 'The thumb has no lumbrical.' },
      ],
      answer: 1,
      explanation:
        'PIN injury (lecture): finger drop with **no wrist drop** (ECRL/B spared) and the **thumb in flexion**, because the PIN-supplied thumb extensors and abductor are lost and the median/ulnar thumb flexors win. **No sensory deficit.**',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old woman has a total claw hand: all MCPs hyperextended, IPs flexed, flat thenar and hypothenar eminences. Vitals are normal. Two possibilities are a combined median + ulnar injury at the wrist or a C8–T1 (lower trunk) lesion. Which single finding best supports the lower trunk lesion?',
      choices: [
        { text: 'Numbness of the palmar thumb', why: 'Median territory; occurs with a wrist lesion.' },
        { text: 'Numbness of the medial forearm', why: 'Correct. The medial cutaneous nerve of the forearm (medial cord, C8–T1) is above any wrist lesion.' },
        { text: 'Weak finger abduction', why: 'Present in both.' },
        { text: 'Inability to oppose the thumb', why: 'Present in both.' },
        { text: 'Numbness of the little finger', why: 'Present in both.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **total claw + ape thumb** can come from **median + ulnar injury at the wrist** or **Klumpke (C8–T1, "intrinsic zero")**. **Sensory testing** separates them: medial forearm (and medial arm) numbness ± Horner = lower trunk/roots.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 24-year-old volleyball player has 3 months of deep posterior shoulder ache and weak external rotation of the right arm. Vitals are normal. There is wasting below the scapular spine only; the muscle above the spine is normal, and abduction strength is full. MRI shows a cyst next to the posterior glenoid neck. Where is the nerve compressed?',
      choices: [
        { text: 'Suprascapular notch, under the superior transverse scapular ligament', why: 'This would weaken supraspinatus too.' },
        { text: 'Spinoglenoid notch', why: 'Correct. Infraspinatus only.' },
        { text: 'Quadrangular space', why: 'Axillary nerve: deltoid and teres minor.' },
        { text: 'Lateral to the C5 foramen', why: 'Root lesion: broader deficits and possibly sensory change.' },
        { text: 'Triangular interval', why: 'Radial nerve.' },
      ],
      answer: 1,
      explanation:
        'Lecture: a **ganglion cyst at the spinoglenoid notch** compresses the suprascapular nerve. Distal to the notch the nerve supplies only **infraspinatus** (the supraspinatus branch is already given off) → isolated infraspinatus wasting and weak external rotation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 63-year-old woman with long-standing type 2 diabetes (HbA1c 9.1%) has burning and numbness in both feet up to the mid-shins and in both hands up to the wrists. BP 142/88 mm Hg. Ankle reflexes are absent bilaterally. Sensory loss doesn\'t follow any single nerve\'s territory. Which category of neuropathy is this?',
      choices: [
        { text: 'Acute transection neuropathy', why: 'No trauma; gradual and symmetric.' },
        { text: 'Entrapment neuropathy of the median nerves', why: 'This wouldn\'t affect the feet or follow a stocking–glove pattern.' },
        { text: 'Medical (systemic) peripheral neuropathy', why: 'Correct. Diabetic, length-dependent, stocking–glove.' },
        { text: 'Bilateral C6 radiculopathy', why: 'Wouldn\'t affect the feet.' },
        { text: 'Thoracic outlet syndrome', why: 'Unilateral upper limb.' },
      ],
      answer: 2,
      explanation:
        'Lecture category: **medical causes**, the peripheral manifestation of systemic disease such as **diabetic neuropathy**. The pattern is **symmetric, distal, length-dependent ("stocking–glove")**, unlike a single-nerve map.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 70-year-old man has used axillary crutches for 6 weeks, hanging his weight on the pads. Vitals are normal. He has a wrist drop **and** weak elbow extension, with numbness over the back of the arm and the dorsal lateral hand. Where is the radial nerve lesion?',
      choices: [
        { text: 'Spiral groove', why: 'Would spare triceps (long/medial heads) and the posterior cutaneous n. of arm.' },
        { text: 'Axilla', why: 'Correct. Proximal to the triceps branches and posterior cutaneous n. of arm.' },
        { text: 'Radial tunnel', why: 'Would spare triceps.' },
        { text: 'Supinator (PIN)', why: 'No wrist drop or sensory loss.' },
        { text: 'Anatomical snuffbox', why: 'Superficial radial only.' },
      ],
      answer: 1,
      explanation:
        'Order of branches: **triceps long/medial heads and the posterior cutaneous n. of the arm arise in the axilla**. Losing them puts the lesion **in the axilla** = **crutch compression** (lecture).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old woman had an open carpal tunnel release 3 weeks ago. Vitals are normal. Her nocturnal tingling has resolved, and sensation of all digits is normal. However, she now can\'t bring her thumb across to touch her ring finger, and the thenar eminence looks flat. Which structure was most likely injured during surgery?',
      choices: [
        { text: 'Palmar cutaneous branch of the median nerve', why: 'Sensory to the thenar skin, which is normal.' },
        { text: 'Recurrent branch of the median nerve', why: 'Correct. Ape thumb only, no sensory loss.' },
        { text: 'Deep branch of the ulnar nerve', why: 'Would affect the interossei and adductor.' },
        { text: 'Anterior interosseous nerve', why: 'Arises in the forearm.' },
        { text: 'Superficial palmar arch', why: 'A vessel.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **stab or iatrogenic (surgical) wounds in the palm** injure the **recurrent branch of the median nerve** → **"ape thumb only"**: thenar paralysis with intact sensation and long flexors.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 47-year-old man has 3 weeks of neck pain radiating into the right arm with numbness of the thumb, index finger and lateral forearm. Vitals are normal. Elbow flexion and wrist extension are weak; the brachioradialis reflex is decreased. Neck extension with rotation to the right reproduces the arm symptoms. Why does this point to a root lesion rather than a peripheral nerve?',
      choices: [
        { text: 'Only one peripheral nerve supplies the thumb', why: 'Several do (median palmar, radial dorsal).' },
        { text: 'Deficits span several named nerves (musculocutaneous, radial, median, lateral antebrachial cutaneous) but share one segment (C6)', why: 'Correct.' },
        { text: 'Peripheral nerves don\'t carry sensory fibers', why: 'They do.' },
        { text: 'Reflexes are only lost with root lesions', why: 'Peripheral lesions can also reduce reflexes.' },
        { text: 'Weakness never occurs with peripheral nerve injury', why: 'It does.' },
      ],
      answer: 1,
      explanation:
        'Lecture: sensory loss covering an area served by **more than one named nerve** → **spinal level**. Elbow flexion (musculocutaneous), wrist extension (radial) and the brachioradialis reflex share **C6**. The positive Spurling-type maneuver supports **C6 radiculopathy**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c10',
      stem:
        'A 52-year-old dental hygienist has right carpal tunnel syndrome (positive Phalen and Tinel, no thenar atrophy) plus neck stiffness. Vitals are normal. Structural exam: right C6–C7 rotated/sidebent somatic dysfunction, hypertonic right scalenes, an elevated right first rib, and restricted motion of the right carpal bones. Which statement best reflects an osteopathic approach?',
      choices: [
        { text: 'Treat only the wrist because the diagnosis is carpal tunnel syndrome', why: 'Misses proximal contributors.' },
        { text: 'Proximal SD (cervical, first rib/thoracic inlet) can sensitize the nerve to distal entrapment; treat it along with carpal tunnel MFR and splinting', why: 'Correct. The double-crush concept.' },
        { text: 'Refer immediately for surgery', why: 'No atrophy or constant numbness; conservative care first.' },
        { text: 'Cervical SD rules out carpal tunnel syndrome', why: 'Both can coexist.' },
        { text: 'HVLA to the wrist in full flexion', why: 'Wrist flexion raises tunnel pressure.' },
      ],
      answer: 1,
      explanation:
        'Compression along the nerve\'s course (cervical root, thoracic outlet) can lower the threshold for symptoms at a distal entrapment (**double crush**). Treat the **whole path**: cervical SD, scalenes and first rib, thoracic inlet, carpal bones and retinaculum. Use neutral wrist splinting, and refer if there is progressive motor loss.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
