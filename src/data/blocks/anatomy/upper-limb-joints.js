// Source: ANATOMY/UE 11_Joints (with voiceover).pptx — Kamal Abouzaid, MD, PhD (31 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const wristSvg = `
<svg viewBox="0 0 620 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wrist movers by quadrant">
<style>
.wr-m{fill:var(--ink);font-size:16px;font-weight:800;text-anchor:middle}
.wr-a{fill:var(--ink);font-size:13px;font-weight:700;text-anchor:middle}
.wr-s{fill:var(--muted);font-size:11px;text-anchor:middle}
</style>
<defs><marker id="wr-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c2)"/></marker></defs>
<rect x="120" y="70" width="380" height="260" rx="20" fill="var(--fill2)" opacity=".5"/>
<line x1="310" y1="200" x2="310" y2="80" stroke="var(--c2)" stroke-width="6" marker-end="url(#wr-ar)"/>
<line x1="310" y1="200" x2="310" y2="320" stroke="var(--c2)" stroke-width="6" marker-end="url(#wr-ar)"/>
<line x1="310" y1="200" x2="130" y2="200" stroke="var(--c2)" stroke-width="6" marker-end="url(#wr-ar)"/>
<line x1="310" y1="200" x2="490" y2="200" stroke="var(--c2)" stroke-width="6" marker-end="url(#wr-ar)"/>
<circle cx="310" cy="200" r="22" fill="var(--paper)" stroke="var(--c2)" stroke-width="3"/>
<text class="wr-a" x="310" y="54">FLEXION (palmar)</text>
<text class="wr-a" x="310" y="356">EXTENSION (dorsal)</text>
<text class="wr-a" x="60" y="196">ABDUCTION</text><text class="wr-s" x="60" y="212">radial deviation</text>
<text class="wr-a" x="560" y="196">ADDUCTION</text><text class="wr-s" x="560" y="212">ulnar deviation</text>
<text class="wr-m" x="200" y="128" fill="var(--c3)">FCR</text>
<text class="wr-m" x="420" y="128" fill="var(--c3)">FCU</text>
<text class="wr-m" x="200" y="282" fill="var(--c5)">ECRL + ECRB</text>
<text class="wr-m" x="420" y="282" fill="var(--c5)">ECU</text>
<text class="wr-s" x="310" y="388">Each muscle sits between two movements and produces both (e.g., FCU = flexion + adduction).</text>
</svg>`

export default {
  summary: [
    '**Elbow** = **humeroulnar** (hinge: trochlea ↔ trochlear notch) + **humeroradial** (ball-and-socket: capitulum ↔ radial fovea), sharing one capsule and synovium with the **proximal radioulnar joint**. The capsule is lax front and back and reinforced by the **ulnar collateral** (3 bands; **anterior band strongest**; ulnar nerve on the transverse band) and **radial collateral** ligaments. The **annular ligament** has **no attachment to the radius**.',
    '**Carrying angle** ~10° in men, >15° in women; **cubitus valgus** >15°, **cubitus varus** <5°. **Posterior elbow dislocation** (FOOSH): radius and ulna go back through the weak anterior capsule; UCL often torn; **ulnar nerve** at risk. Young throwers get **medial** traction apophysitis.',
    '**Radioulnar joints** are pivot joints; **the radius moves**. **Supination:** biceps, supinator. **Pronation:** pronator teres, pronator quadratus. **Nursemaid elbow:** a child is lifted by a pronated arm → the radial head slips out of the annular ligament → reduce with **supination + flexion**.',
    '**Wrist (radiocarpal)** = biaxial **ellipsoid**: radius + triangular disc ↔ **scaphoid, lunate, triquetrum**. Flexion: FCR + FCU. Extension: ECRL/B + ECU. Abduction: FCR + ECRL/B. Adduction: FCU + ECU. **Colles** = dorsally displaced distal radius (dinner fork, >50 years); **Smith** = volar displacement.',
    '**Scaphoid:** the most commonly fractured carpal bone; poor proximal blood supply → **AVN of the proximal fragment**. **Lunate:** the most commonly dislocated carpal bone (anteriorly, fall on an extended wrist) → **acute carpal tunnel syndrome**; the lateral X-ray shows a **spilled teacup**. **Hook of hamate** fracture (club or bat) → deep ulnar branch. **1st CMC = saddle**; MCPs condylar; IPs hinge.',
  ],

  sections: [
    {
      id: 'elbow',
      title: 'Elbow joint',
      nodes: [
        {
          type: 'table',
          title: 'Two articulations, one joint cavity',
          head: ['', 'Humeroulnar', 'Humeroradial'],
          rows: [
            ['Surfaces', '**Trochlea** ↔ **trochlear notch** of the ulna', '**Capitulum** ↔ concave **articular fovea** of the radial head'],
            ['Type', '**Hinge**; surfaces interlock', '**Ball-and-socket**'],
            ['Movement', 'Flexion and extension', 'Flexion/extension + **axial rotation of the radial head** (pronation/supination). Abduction/adduction would be possible in theory but is **blocked by the interlocking humeroulnar surfaces**'],
          ],
        },
        {
          type: 'list',
          title: 'Capsule and synovium',
          items: [
            'Proximal attachments: margins of the trochlea (medially) and capitulum (laterally); in front, above the **coronoid and radial fossae**; behind, above the **olecranon fossa**.',
            'Distal attachments: margins of the **trochlear notch** and the **annular ligament**.',
            '**Lax anteriorly and posteriorly**, strengthened on each side by collateral ligaments.',
            'Synovium lines the capsule and annular ligament and attaches to the articular margins of all three bones; the fossae and annular ligament are intracapsular but extrasynovial.',
          ],
        },
        {
          type: 'table',
          title: 'Ligaments',
          head: ['Ligament', 'Details'],
          rows: [
            ['**Ulnar (medial) collateral**', 'Triangular, 3 bands. **Anterior band (strongest):** medial epicondyle → **sublime tubercle** on the coronoid. **Posterior band:** medial olecranon → sublime tubercle. **Middle (transverse) band** connects them; its groove holds the **ulnar nerve**'],
            ['**Radial (lateral) collateral**', 'Triangular. Apex on the **lateral epicondyle**; base blends into the **annular ligament**'],
            ['**Annular**', 'Attached to the front and back margins of the **radial notch of the ulna**; clasps the radial head and neck; **no attachment to the radius**, which rotates freely inside it'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Collateral and annular ligaments of the elbow.', identify: ['Anterior, posterior and transverse bands of the UCL', 'Radial collateral ligament blending into the annular ligament', 'Annular ligament around the radial head'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Carrying angle',
          items: [
            'The hinge axis is **oblique**, so the extended forearm angles **laterally** away from the body: about **10° in men** and **>15° in women** (wider pelvis to clear).',
            'The arm and forearm line straighten out when the forearm is **pronated**.',
            '**Cubitus valgus:** carrying angle **>15°**. **Cubitus varus:** **<5°**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Cubitus varus ("gunstock deformity")** is the classic late result of a **malunited supracondylar fracture** in a child.',
            '**Cubitus valgus** from a **lateral condyle** nonunion stretches the ulnar nerve → **tardy ulnar palsy** years later.',
            'Pitchers stress the **UCL anterior band** (valgus load at late cocking) → UCL tear ("Tommy John" reconstruction).',
          ],
        },
        { type: 'slide', n: 7, caption: 'Carrying angle in men and women.', identify: ['Forearm angled laterally in extension', 'Greater angle in women'] },
        {
          type: 'table',
          title: 'Olecranon bursae and bursitis',
          head: ['Bursa', 'Location', 'Bursitis'],
          rows: [
            ['**Subcutaneous olecranon**', 'Subcutaneous tissue over the olecranon', 'Falls on the elbow, infected skin abrasions, repeated pressure/friction (leaning on elbows)'],
            ['**Intratendinous**', 'Sometimes within the triceps tendon', '—'],
            ['**Subtendinous olecranon**', 'Between the olecranon and the triceps tendon, just above its insertion', '**Much less common**; friction from repeated flexion–extension; **pain worst in flexion** (triceps tendon presses on it)'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Subcutaneous olecranon bursitis.', identify: ['Fluctuant swelling over the olecranon'] },
        {
          type: 'p',
          text:
            'With the elbow **flexed**, the **two epicondyles and the olecranon tip form an equilateral triangle** (in extension they lie in a line). **Fractures and dislocations distort the triangle**.',
        },
        { type: 'callout', variant: 'boards', beyondLecture: true, text: 'Classic distinction: a **supracondylar fracture keeps the triangle** (all three points are on the distal fragment), while a **posterior dislocation disrupts it** (the olecranon moves back).' },
        { type: 'slide', n: 10, caption: 'Epicondyles and olecranon: a line in extension, a triangle in flexion.', identify: ['Equilateral triangle in flexion', 'Elbow radiographs: capitulum, trochlea, radial head, coronoid'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Elbow dislocation',
          items: [
            'The elbow is inherently stable, so dislocation takes **considerable force**.',
            '**Posterior dislocation:** fall on the hands with the **elbows flexed**. The distal humerus is driven through the **weak anterior capsule** as the radius and ulna go posteriorly.',
            'A fall on an **extended, abducted** arm can also do it. The **UCL is often torn**, and there may be fractures of the **radial head, coronoid or olecranon**.',
            '**Ulnar nerve injury** may occur.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Posterior elbow dislocation.', identify: ['Radius and ulna displaced behind the humerus', 'Loss of the epicondyle–olecranon triangle'] },
        {
          type: 'callout',
          variant: 'boards',
          text:
            '**Young athlete\'s ("Little Leaguer\'s") elbow:** repetitive throwing in a skeletally immature athlete. The elbow is the **last epiphyseal center to close**, so **traction apophysitis** (classically of the **medial epicondyle**) is the most common elbow injury in young athletes. About **97%** of elbow problems in baseball pitchers are **medial**.',
        },
      ],
    },

    {
      id: 'radioulnar',
      title: 'Radioulnar joints and interosseous membrane',
      nodes: [
        {
          type: 'table',
          head: ['', 'Superior (proximal) radioulnar', 'Inferior (distal) radioulnar'],
          rows: [
            ['Type', 'Uniaxial synovial **pivot**', 'Uniaxial synovial **pivot**'],
            ['Surfaces', 'Circumference of the radial head ↔ fibro-osseous ring of the **annular ligament + radial notch of the ulna**', '**Head of the ulna** ↔ **ulnar notch of the radius**'],
            ['Special features', 'Shares the elbow\'s capsule (attached to the annular ligament) and **synovial membrane**', '**Triangular fibrocartilage disc**: base on the ulnar notch of the radius, apex at the base of the ulnar styloid. It **isolates the ulnar head from the wrist joint**. The synovium bulges up as the **recessus sacciformis** between pronator quadratus and the interosseous membrane'],
          ],
        },
        {
          type: 'list',
          title: 'Interosseous membrane',
          items: [
            'Joins the interosseous borders of the radius and ulna.',
            'Fibers run **from the radius distally to the ulna** (oblique).',
            'The **oblique cord** runs the opposite way.',
            '**Posterior interosseous vessels** pass through the gap between the oblique cord and the top of the membrane; **anterior interosseous vessels** pass backward through an opening low in the membrane.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why the fibers slope that way: on a fall onto the hand, force goes into the **radius** (it carries the carpus). The membrane\'s fibers run down from radius to ulna, so they **transfer load from the radius to the ulna**, which then passes it to the humerus at the trochlea.',
        },
        {
          type: 'list',
          title: 'Pronation and supination',
          items: [
            '**The radius is the moving bone.** Both radioulnar joints work together.',
            'In pronation the radial head spins in its ring proximally while the distal radius swings **in front of and around the ulnar head**, carrying the hand.',
            'In **full pronation** the radius crosses in front of the ulna, with the distal radius **medial** to the ulnar head.',
            '**Supinators:** biceps brachii, supinator. **Pronators:** pronator teres, pronator quadratus.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Radius crossing the ulna in pronation; supinator and pronator muscles.', identify: ['Supination: radius parallel to ulna', 'Pronation: radius crossing in front of ulna'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Nursemaid elbow (pulled elbow, radial head subluxation)',
          items: [
            'A common, painful injury in **small children** when the arm is **jerked upward with the forearm pronated**.',
            'The radial head slips out of the annular ligament, and the ligament can get **trapped between the radial head and the capitulum**.',
            'Reduce by **supinating the forearm and flexing the elbow**. Severe cases tear the annular ligament.',
            { text: 'Typical child: **age 1–4**, holds the arm **slightly flexed and pronated** at the side and won\'t use it; no swelling or deformity. X-rays are not needed if the story is classic.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 18, caption: 'Nursemaid elbow: radial head slipping out of the annular ligament.', identify: ['Annular ligament trapped between the radial head and capitulum'] },
      ],
    },

    {
      id: 'wrist',
      title: 'Wrist joint and distal radius fractures',
      nodes: [
        {
          type: 'list',
          items: [
            '**Biaxial synovial, ellipsoid** joint.',
            'Concave distal **radius + triangular articular disc** ↔ convex **scaphoid, lunate, triquetrum**.',
            'The disc **separates the radiocarpal joint from the distal radioulnar joint**.',
            'Capsule thickened into **palmar, dorsal and collateral** ligaments.',
          ],
        },
        { type: 'svg', title: 'Who moves the wrist', svg: wristSvg, caption: 'From the lecture\'s movement slide.' },
        {
          type: 'table',
          head: ['Movement', 'Muscles (lecture)'],
          rows: [
            ['Flexion', '**FCU + FCR**'],
            ['Extension', '**ECU + ECRL + ECRB**'],
            ['Abduction (radial deviation)', '**FCR + ECRL + ECRB**'],
            ['Adduction (ulnar deviation)', '**FCU + ECU**'],
          ],
        },
        {
          type: 'table',
          title: 'Distal radius fractures',
          head: ['', 'Colles fracture', 'Smith fracture ("reverse Colles")'],
          rows: [
            ['Mechanism', '**Fall on an outstretched hand** (forced extension)', '**Direct blow** to the distal forearm or **fall onto a flexed wrist**'],
            ['Fracture', 'Complete transverse, **extra-articular** distal radius', 'May be comminuted and **intra-articular**'],
            ['Distal fragment', '**Dorsally** displaced', '**Ventrally (volarly)** displaced'],
            ['Deformity', '**"Dinner fork"**', '"Garden spade"'],
            ['Who', '**Most common forearm fracture in people >50** (osteoporosis)', 'Less common'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Colles fracture: dorsal displacement and the dinner-fork deformity.', identify: ['Distal fragment tilted and displaced dorsally on the lateral view'] },
        { type: 'slide', n: 22, caption: 'Smith fracture: volar displacement of the distal fragment.', identify: ['Distal fragment displaced anteriorly'] },
        {
          type: 'p',
          text:
            '**Epiphyseal injury:** fracture and separation of the **distal radial epiphysis** is common in **children**, because falls send force from the hand into the radius. Be able to recognize a **slipped epiphysis** on X-ray: the distal radial epiphysis shifted, usually dorsally, relative to the metaphysis.',
        },
        { type: 'slide', n: 23, caption: 'Distal radial epiphyseal separation in a child.', identify: ['Epiphysis displaced dorsally off the metaphysis (lateral view)'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Complications of Colles: **median nerve compression (acute CTS)**, **EPL rupture** weeks later, malunion, complex regional pain syndrome.',
            'A Colles fracture in a 50+ patient is a **sentinel osteoporotic fracture**: order a **DEXA scan**.',
            'Physeal injuries are graded by **Salter–Harris** (type II, through the physis plus a metaphyseal corner, is most common).',
          ],
        },
      ],
    },

    {
      id: 'carpal',
      title: 'Scaphoid, lunate and hamate injuries',
      nodes: [
        {
          type: 'table',
          head: ['', 'Scaphoid fracture', 'Anterior lunate dislocation', 'Hook of hamate fracture'],
          rows: [
            ['Who / how', '**Young adults**; FOOSH', 'Fall on an **extended wrist**; uncommon but serious', 'Swinging a **golf club, racquet or bat**'],
            ['Key point', '**Poor blood supply to the proximal part** → union can take **>3 months**; **AVN of the proximal fragment** → wrist degenerative disease', 'Lunate pushed out of the **floor of the carpal tunnel** toward the palm → **compresses the median nerve = acute CTS** (thumb, index, middle paresthesia); **AVN** of the lunate possible', 'Wrist pain, weakness; **deep branch of the ulnar nerve** injured'],
            ['Imaging', 'Can be invisible on the first X-ray; look for a fracture line through the waist', '**AP view often missed**; **lateral view confirms**: **"spilled teacup" sign** (lunate tipped volarly)', 'Carpal tunnel view or CT'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why the **proximal** scaphoid dies: the **dorsal carpal branch of the radial artery** enters the scaphoid at its **distal** pole or waist and runs **backward (retrograde)** to the proximal pole. A waist fracture cuts the proximal fragment off from that supply. So **snuffbox tenderness after a FOOSH is treated as a fracture (thumb spica)** even when the first X-ray is normal.',
        },
        { type: 'slide', n: 24, caption: 'Scaphoid fracture and its retrograde blood supply.', identify: ['Fracture line through the scaphoid waist', 'Dense (necrotic) proximal fragment'] },
        { type: 'slide', n: 25, caption: 'Anterior lunate dislocation: spilled teacup sign on the lateral view.', identify: ['Lunate tipped volarly out of line with the radius and capitate'] },
        { type: 'slide', n: 28, caption: 'Hook of hamate fracture from a club or bat handle.', identify: ['Fracture of the hamulus', 'Relationship to the deep branch of the ulnar nerve'] },
      ],
    },

    {
      id: 'hand-joints',
      title: 'Carpal, CMC, MCP and IP joints',
      nodes: [
        {
          type: 'table',
          head: ['Joint', 'Type', 'Notes'],
          rows: [
            ['**Midcarpal**', 'S-shaped, continuous synovial space', 'Between the two carpal rows, extending between the carpal bones'],
            ['**1st CMC** (trapezium ↔ 1st metacarpal)', '**Saddle**; its own synovial cavity', 'Opposition, flexion, extension, abduction, adduction, rotation, circumduction'],
            ['**2nd–5th CMC**', 'Plane, less mobile', '**Hamate–5th metacarpal is the most mobile** of these'],
            ['**MCP**', 'Synovial, **condylar**', 'Flexion, extension, abduction, adduction. **Palmar and collateral ligaments**'],
            ['**IP**', 'Pure **hinge**', 'Flexion and extension. Palmar and collateral ligaments'],
          ],
        },
        {
          type: 'list',
          title: 'Finger and thumb dislocations',
          items: [
            'Force on the fingertip or forced hyperextension (a ball striking an outstretched finger).',
            'Usually reduced easily with **traction**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**1st CMC osteoarthritis** is very common in older women (pain at the thumb base, positive grind test).',
            '**Gamekeeper\'s/skier\'s thumb** = **UCL tear at the thumb MCP** from forced abduction; weak pinch.',
            'MCP collateral ligaments are **tight in flexion**, so the hand is splinted in **MCP flexion and IP extension** ("safe position") to prevent stiffness.',
          ],
        },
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
            '**Radial head:** pronation ↔ **posterior** radial head; supination ↔ **anterior** radial head. A FOOSH typically leaves a **posterior** radial head with restricted supination.',
            '**Ulnar abduction/adduction:** ulnar abduction is coupled with **adduction of the wrist** and an increased carrying angle; ulnar adduction with wrist abduction. Assess the carrying angle as part of the structural exam.',
            '**Wrist and carpal SD:** carpal bones glide dorsally and ventrally. Restricted dorsal glide of the lunate/capitate limits extension. Treat with articulatory or muscle energy techniques.',
            'Contraindications to local HVLA or articulatory treatment: **unreduced dislocation, acute or suspected fracture (scaphoid!), infection, AVN**.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The humeroradial articulation of the elbow is which type of joint?',
      choices: [
        { text: 'Hinge', why: 'The humeroulnar joint is the hinge.' },
        { text: 'Ball-and-socket', why: 'Correct. Capitulum on the radial fovea; abduction/adduction blocked by the humeroulnar interlock.' },
        { text: 'Pivot', why: 'The proximal radioulnar joint is the pivot.' },
        { text: 'Saddle', why: 'The 1st CMC.' },
        { text: 'Plane', why: 'Intercarpal joints.' },
      ],
      answer: 1,
      explanation: 'Humeroulnar = **hinge**; humeroradial = **ball-and-socket** (flexion/extension + radial head rotation); proximal radioulnar = **pivot**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which part of the ulnar collateral ligament is strongest?',
      choices: [
        { text: 'Posterior band', why: 'Olecranon to sublime tubercle.' },
        { text: 'Transverse (middle) band', why: 'The thin band carrying the ulnar nerve groove.' },
        { text: 'Anterior band', why: 'Correct. Medial epicondyle to sublime tubercle of the coronoid.' },
        { text: 'Annular ligament', why: 'A separate ligament.' },
        { text: 'Oblique cord', why: 'Forearm.' },
      ],
      answer: 2,
      explanation: 'UCL: **anterior band strongest** (medial epicondyle → sublime tubercle); posterior band; thin transverse band grooved by the ulnar nerve.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which statement about the annular ligament is correct?',
      choices: [
        { text: 'It attaches firmly to the radial neck', why: 'It has no radial attachment.' },
        { text: 'It attaches to the margins of the radial notch of the ulna and has no attachment to the radius', why: 'Correct.' },
        { text: 'It is part of the ulnar collateral ligament', why: 'The radial collateral blends into it.' },
        { text: 'It lies within the synovial cavity', why: 'It is lined by synovium but is extrasynovial.' },
        { text: 'It attaches to the capitulum', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The annular ligament clasps the radial head and neck from the **radial notch of the ulna** and **doesn\'t attach to the radius**, so the radius rotates freely. That is also why the head can slip out (nursemaid elbow).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A carrying angle greater than 15° is called:',
      choices: [
        { text: 'Cubitus varus', why: '<5°.' },
        { text: 'Cubitus valgus', why: 'Correct.' },
        { text: 'Genu valgum', why: 'Knee.' },
        { text: 'Normal in men', why: 'Men average about 10°.' },
        { text: 'Gunstock deformity', why: 'A form of cubitus varus.' },
      ],
      answer: 1,
      explanation: 'Carrying angle: men ~10°, women >15°. **Valgus >15°**, **varus <5°** (lecture).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which olecranon bursitis is most painful during elbow flexion?',
      choices: [
        { text: 'Subcutaneous olecranon bursitis', why: 'Swelling over the olecranon from pressure or abrasion; not flexion-specific.' },
        { text: 'Subtendinous olecranon bursitis', why: 'Correct. The triceps tendon presses on it in flexion.' },
        { text: 'Intratendinous bursitis', why: 'Not described as flexion-dominant.' },
        { text: 'Radial bursitis', why: 'A synovial sheath at the wrist.' },
        { text: 'Bursitis of the annular ligament', why: 'Not a bursa.' },
      ],
      answer: 1,
      explanation: '**Subtendinous** bursitis (between triceps and olecranon) is less common, from repeated flexion–extension friction; **worst in flexion**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Where does the triangular fibrocartilage disc of the distal radioulnar joint attach?',
      choices: [
        { text: 'Base to the ulnar styloid; apex to the radial styloid', why: 'Reversed and wrong landmarks.' },
        { text: 'Base to the ulnar notch of the radius; apex to the base of the ulnar styloid', why: 'Correct.' },
        { text: 'Scaphoid and lunate', why: 'These articulate with its distal surface.' },
        { text: 'Pisiform and hamate', why: 'Retinaculum attachments.' },
        { text: 'Interosseous membrane', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The disc runs from the **ulnar notch of the radius (base)** to the **base of the ulnar styloid (apex)**, isolating the ulnar head from the wrist joint.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which way do the fibers of the interosseous membrane run?',
      choices: [
        { text: 'From the ulna distally to the radius', why: 'That is the oblique cord\'s direction.' },
        { text: 'From the radius distally to the ulna', why: 'Correct.' },
        { text: 'Purely transverse', why: 'They are oblique.' },
        { text: 'Longitudinally along the radius', why: 'No.' },
        { text: 'They have no consistent direction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fibers run **from the radius distally to the ulna**; the **oblique cord** runs the opposite way. This transfers load from radius to ulna.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which muscles pronate the forearm?',
      choices: [
        { text: 'Biceps and supinator', why: 'Supinators.' },
        { text: 'Pronator teres and pronator quadratus', why: 'Correct.' },
        { text: 'Brachioradialis alone', why: 'Only returns the forearm to mid-prone.' },
        { text: 'FCR and FCU', why: 'Wrist flexors.' },
        { text: 'Anconeus and triceps', why: 'Extensors.' },
      ],
      answer: 1,
      explanation: 'Pronation: **pronator teres + pronator quadratus**. Supination: **biceps + supinator**. The radius is the moving bone.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which carpal bones articulate with the radius and disc at the wrist (radiocarpal) joint?',
      choices: [
        { text: 'Scaphoid, lunate, triquetrum', why: 'Correct.' },
        { text: 'Scaphoid, lunate, pisiform', why: 'The pisiform sits on the triquetrum and isn\'t part of the joint.' },
        { text: 'Trapezium, trapezoid, capitate', why: 'Distal row.' },
        { text: 'Lunate, capitate, hamate', why: 'Midcarpal relationships.' },
        { text: 'All eight carpal bones', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Radiocarpal joint = biaxial ellipsoid: **radius + disc ↔ scaphoid, lunate, triquetrum**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Ulnar deviation (adduction) of the wrist is produced by:',
      choices: [
        { text: 'FCR and ECRL', why: 'Abduction (radial deviation).' },
        { text: 'FCU and ECU', why: 'Correct.' },
        { text: 'FCR and FCU', why: 'Flexion.' },
        { text: 'ECRB and ECU', why: 'Extension.' },
        { text: 'APL and EPB', why: 'Thumb muscles; APL assists abduction.' },
      ],
      answer: 1,
      explanation: 'Adduction = **FCU + ECU** (both "ulnaris"). Abduction = FCR + ECRL/B.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In a Colles fracture, the distal radial fragment is displaced:',
      choices: [
        { text: 'Ventrally', why: 'Smith fracture.' },
        { text: 'Dorsally', why: 'Correct. Dinner-fork deformity.' },
        { text: 'Medially only', why: 'Not the defining feature.' },
        { text: 'Into the carpal tunnel', why: 'That describes lunate dislocation.' },
        { text: 'Not at all; it is a stress fracture', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Colles:** FOOSH → transverse extra-articular distal radius fracture, **dorsal** displacement, **dinner fork**, most common forearm fracture over 50.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The first carpometacarpal joint is which type?',
      choices: [
        { text: 'Hinge', why: 'IP joints.' },
        { text: 'Condylar', why: 'MCP joints.' },
        { text: 'Saddle', why: 'Correct. Allows opposition.' },
        { text: 'Pivot', why: 'Radioulnar joints.' },
        { text: 'Plane', why: 'Medial CMCs and intercarpals.' },
      ],
      answer: 2,
      explanation: '**1st CMC = saddle**, with its own synovial cavity; allows opposition and circumduction. MCP = condylar; IP = hinge.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old girl started crying and stopped using her left arm after her father swung her up by the hands. Temperature 36.8 °C, pulse 118/min. She holds the arm at her side, slightly flexed and pronated, with no swelling or deformity. Which maneuver will most likely reduce the injury?',
      choices: [
        { text: 'Pronation and extension of the elbow', why: 'Pronation is the position that let the head slip out.' },
        { text: 'Supination and flexion of the elbow', why: 'Correct. Reduces radial head subluxation.' },
        { text: 'Traction on the thumb', why: 'Used for finger dislocations.' },
        { text: 'Immediate open reduction', why: 'Not needed for a classic nursemaid elbow.' },
        { text: 'Immobilization in a long-arm cast for 4 weeks', why: 'The cause is still unreduced.' },
      ],
      answer: 1,
      explanation:
        'Lecture: arm **jerked upward with the forearm pronated** → **radial head slips out of the annular ligament**, which can catch between the head and capitulum. **Supinating and flexing** the elbow usually reduces it (often with a palpable click).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 25-year-old skateboarder fell onto his hands with his elbows flexed. BP 132/84 mm Hg, pulse 104/min. The right olecranon is unusually prominent posteriorly; with the elbow flexed, the epicondyles and olecranon no longer form a triangle. Radiographs show the radius and ulna displaced behind the humerus. Which nerve is most at risk?',
      choices: [
        { text: 'Radial nerve in the spiral groove', why: 'Too proximal.' },
        { text: 'Ulnar nerve', why: 'Correct. The lecture notes ulnar injury with posterior dislocation.' },
        { text: 'Axillary nerve', why: 'Shoulder dislocation.' },
        { text: 'Musculocutaneous nerve', why: 'Uncommon here.' },
        { text: 'Anterior interosseous nerve', why: 'Possible with forearm fractures, but not the classic association.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **posterior elbow dislocation** from a fall on the hands with the elbows flexed; the humerus is driven through the weak anterior capsule; the **UCL is often torn**; **ulnar nerve injury** may occur. The disrupted epicondyle–olecranon triangle confirms dislocation.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 71-year-old woman tripped and landed on her outstretched right hand. BP 148/86 mm Hg, pulse 92/min. The wrist has a "dinner fork" deformity viewed from the side. Radiographs show a transverse fracture of the distal radius about 2 cm above the joint. In which direction is the distal fragment displaced?',
      choices: [
        { text: 'Ventrally (volarly)', why: 'Smith fracture.' },
        { text: 'Dorsally', why: 'Correct. Colles fracture.' },
        { text: 'Proximally into the carpal tunnel', why: 'Lunate dislocation.' },
        { text: 'Not displaced; it is a stress fracture', why: 'The deformity shows displacement.' },
        { text: 'Medially onto the ulnar head', why: 'Not the defining displacement.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **Colles fracture** = FOOSH (forced extension) → transverse **extra-articular** distal radius fracture with **dorsal** displacement = **dinner fork**; most common forearm fracture **over 50**. Think osteoporosis and order a DEXA.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old cyclist went over the handlebars and landed on the backs of his flexed wrists. BP 126/80 mm Hg, pulse 98/min. The distal forearm is deformed with the wrist displaced toward the palm. Radiographs show a comminuted distal radius fracture extending into the joint with the distal fragment displaced anteriorly. What is this fracture?',
      choices: [
        { text: 'Colles fracture', why: 'Dorsal displacement after a fall on an extended wrist.' },
        { text: 'Smith fracture', why: 'Correct. Volar displacement from a fall on a flexed wrist.' },
        { text: 'Scaphoid fracture', why: 'Carpal, not distal radius.' },
        { text: 'Epiphyseal separation', why: 'Seen in children with open physes.' },
        { text: 'Hook of hamate fracture', why: 'Carpal, medial.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **Smith ("reverse Colles")** = direct blow or **fall onto flexed wrists**; distal fragment displaced **ventrally**; may be **comminuted and intra-articular**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 22-year-old basketball player fell on his outstretched left hand. Vitals are normal. He has tenderness in the anatomical snuffbox, and wrist X-rays today show no fracture. The team physician puts him in a thumb spica splint and orders repeat imaging. Why is that the right call?',
      choices: [
        { text: 'The lunate commonly dislocates without X-ray findings', why: 'Lunate dislocation shows on the lateral view.' },
        { text: 'Scaphoid fractures can be occult, and the proximal fragment\'s poor blood supply risks nonunion and AVN', why: 'Correct.' },
        { text: 'The radial artery in the snuffbox is likely torn', why: 'No vascular signs.' },
        { text: 'De Quervain tenosynovitis needs immobilization', why: 'That follows overuse, not a fall.' },
        { text: 'The hook of hamate is commonly fractured in falls', why: 'Hamate fractures come from club or bat handles.' },
      ],
      answer: 1,
      explanation:
        'Lecture: scaphoid fractures are **relatively common in young adults**; **poor blood supply to the proximal part** delays union (>3 months) and can cause **AVN of the proximal fragment** → degenerative wrist disease. Early films can miss them, so treat clinically.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 27-year-old roofer fell 3 m and landed on his hyperextended right wrist. BP 134/82 mm Hg, pulse 100/min. Within an hour he has tingling in the thumb, index and middle fingers. The AP wrist X-ray was read as normal, but the lateral view shows a carpal bone tipped forward like a spilled cup, out of line with the radius and capitate. What explains his paresthesias?',
      choices: [
        { text: 'Scaphoid fracture compressing the radial artery', why: 'Wouldn\'t cause median paresthesias.' },
        { text: 'Anterior lunate dislocation compressing the median nerve in the carpal tunnel', why: 'Correct.' },
        { text: 'Hook of hamate fracture injuring the deep ulnar branch', why: 'This affects ulnar intrinsics.' },
        { text: 'Colles fracture with radial nerve injury', why: 'The radius is intact; the paresthesias are median.' },
        { text: 'Pronator syndrome', why: 'An entrapment, not acute trauma.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **anterior lunate dislocation** (fall on an extended wrist) pushes the lunate out of the **floor of the carpal tunnel** → **acute carpal tunnel syndrome**. The **AP view is often missed**; the **lateral view shows the "spilled teacup" sign**. The lunate is also prone to AVN.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 52-year-old golfer struck the ground hard mid-swing ("fat shot") and felt pain in the hypothenar region of his left (lead) hand. Vitals are normal. Two weeks later he has weak grip, can\'t spread his fingers, and has a weak pinch, but normal sensation. Which bone was most likely fractured?',
      choices: [
        { text: 'Scaphoid', why: 'Lateral; snuffbox pain.' },
        { text: 'Hook of the hamate', why: 'Correct. The deep ulnar branch grooves it.' },
        { text: 'Lunate', why: 'Central; median symptoms.' },
        { text: 'Trapezium', why: 'Lateral; FCR groove.' },
        { text: 'Distal radius', why: 'Wouldn\'t selectively cause ulnar motor loss.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **hamate fracture** from the handle of a golf club, racquet or bat → wrist pain, weakness, and **injury to the deep branch of the ulnar nerve** (motor only, so sensation is normal).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 12-year-old baseball pitcher has 3 weeks of pain on the inside of his throwing elbow, worse after games. Vitals are normal. There is point tenderness over the medial epicondyle and pain with resisted wrist flexion. Radiographs show widening of the medial epicondylar growth plate compared with the other side. What is the most likely diagnosis?',
      choices: [
        { text: 'Lateral epicondylitis', why: 'Lateral and extensor-related.' },
        { text: 'Traction apophysitis of the medial epicondyle (Little Leaguer\'s elbow)', why: 'Correct.' },
        { text: 'Posterior elbow dislocation', why: 'Needs major trauma and causes deformity.' },
        { text: 'Olecranon bursitis', why: 'Posterior swelling.' },
        { text: 'Radial head subluxation', why: 'Seen in toddlers with a pull injury.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the elbow is the **last epiphyseal center to close**, so **traction apophysitis** is the most common elbow injury in young athletes, and ~**97%** of pitchers\' elbow problems are **medial**. The flexor-pronator mass pulls on the open medial epicondylar apophysis.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 24-year-old law student who studies leaning on his elbows has a painless, soft, fluctuant 4-cm swelling directly over the tip of the right olecranon. Temperature 36.9 °C. Elbow motion is full and only mildly uncomfortable at the extremes. There is no redness or warmth. Which structure is inflamed?',
      choices: [
        { text: 'Subtendinous olecranon bursa', why: 'Deep to triceps; less common; pain worst in flexion.' },
        { text: 'Subcutaneous olecranon bursa', why: 'Correct. Repeated pressure and friction over the olecranon.' },
        { text: 'Elbow joint synovium', why: 'An effusion would fill around the radial head and limit motion.' },
        { text: 'Annular ligament', why: 'Lateral; not palpable this way.' },
        { text: 'Ulnar nerve', why: 'Behind the medial epicondyle; causes paresthesia.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **subcutaneous olecranon bursitis** results from falls, abrasions, or **repeated pressure and friction** ("student\'s elbow"). Redness, warmth or fever would suggest **septic** bursitis and the need to aspirate.',
      omm: false,
    },
    {
      id: 'c10',
      stem:
        'An 8-year-old boy had a supracondylar humerus fracture 1 year ago that was treated in a cast. Vitals are normal. Now with both arms extended and supinated, his right forearm angles slightly toward the body instead of away from it; the carrying angle measures about 0°. Elbow motion and nerve function are normal. What is this deformity?',
      choices: [
        { text: 'Cubitus valgus', why: '>15°; angled away from the body.' },
        { text: 'Cubitus varus ("gunstock deformity")', why: 'Correct. <5°, classically after supracondylar malunion.' },
        { text: 'Normal carrying angle for a child', why: 'Normal is a lateral angle of about 10°.' },
        { text: 'Nursemaid elbow', why: 'An acute subluxation.' },
        { text: 'Volkmann contracture', why: 'Fixed wrist and finger flexion, not angulation.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **cubitus varus** = carrying angle **<5°**. It classically follows **malunion of a supracondylar fracture** (gunstock deformity). It is mostly cosmetic, unlike cubitus valgus, which can cause tardy ulnar palsy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c11',
      stem:
        'A 34-year-old woman fell on her outstretched left hand 3 weeks ago; X-rays then and now show no fracture. Vitals are normal. Pronation is free, but supination is restricted and painful at end range. Structural exam: the left radial head is prominent posteriorly and resists anterior glide; the left carrying angle is slightly increased. Which pairing is correct?',
      choices: [
        { text: 'Anterior radial head; coupled with pronation', why: 'Anterior is coupled with supination.' },
        { text: 'Posterior radial head; coupled with pronation, typical after a FOOSH', why: 'Correct.' },
        { text: 'Posterior radial head; caused by a nursemaid mechanism', why: 'That is pediatric subluxation, not SD.' },
        { text: 'Anterior radial head; restricted pronation', why: 'Findings show restricted supination.' },
        { text: 'No SD; OMT is contraindicated after any fall', why: 'Fracture is excluded; SD is present.' },
      ],
      answer: 1,
      explanation:
        '**Pronation is coupled with posterior radial head glide**; supination with anterior glide. A FOOSH typically drives the radial head **posteriorly**, so it moves freely into pronation and is restricted in supination. Treat directly (supinate into the barrier with muscle energy or articulatory) once fracture is excluded.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
