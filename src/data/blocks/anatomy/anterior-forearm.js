// Source: ANATOMY/UE 08_AnteriorForearm (with voiceover).pptx — Kamal Abouzaid, MD, PhD (29 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const entrapSvg = `
<svg viewBox="0 0 780 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Median and ulnar nerve injury sites">
<style>
.en-t{fill:var(--ink);font-size:13px;font-weight:600}
.en-s{fill:var(--muted);font-size:11px}
.en-l{fill:var(--muted);font-size:12px;font-weight:700;letter-spacing:.06em;text-anchor:middle}
.en-band{fill:var(--fill2);opacity:.45}
</style>
<rect class="en-band" x="0" y="40" width="780" height="85"/>
<rect class="en-band" x="0" y="215" width="780" height="100" opacity=".25"/>
<text class="en-l" x="390" y="88">ARM</text>
<text class="en-l" x="390" y="168">ELBOW</text>
<text class="en-l" x="390" y="268">FOREARM</text>
<text class="en-l" x="390" y="350">WRIST</text>
<text class="en-l" x="390" y="400">HAND</text>
<text class="en-t" x="230" y="26" text-anchor="middle" fill="var(--c3)">MEDIAN NERVE</text>
<text class="en-t" x="550" y="26" text-anchor="middle" fill="var(--c2)">ULNAR NERVE</text>
<line x1="230" y1="40" x2="230" y2="400" stroke="var(--c3)" stroke-width="6" stroke-linecap="round"/>
<line x1="550" y1="40" x2="550" y2="400" stroke="var(--c2)" stroke-width="6" stroke-linecap="round"/>

<circle cx="230" cy="120" r="9" fill="var(--c1)"/><text class="en-t" x="215" y="116" text-anchor="end">Supracondylar fracture</text><text class="en-s" x="215" y="131" text-anchor="end">+ brachial a.; all median muscles</text>
<circle cx="230" cy="182" r="9" fill="var(--c1)"/><text class="en-t" x="215" y="178" text-anchor="end">Between heads of pronator teres</text><text class="en-s" x="215" y="193" text-anchor="end">pronator syndrome: pain + palm numb</text>
<circle cx="230" cy="232" r="9" fill="var(--c1)"/><text class="en-t" x="215" y="228" text-anchor="end">AIN (FDS arch, deep PT head)</text><text class="en-s" x="215" y="243" text-anchor="end">no OK sign, no sensory loss</text>
<circle cx="230" cy="300" r="9" fill="var(--c1)"/><text class="en-t" x="215" y="296" text-anchor="end">Cut above the wrist</text><text class="en-s" x="215" y="311" text-anchor="end">nerve superficial (PL–FCR)</text>
<circle cx="230" cy="345" r="9" fill="var(--c1)"/><text class="en-t" x="215" y="341" text-anchor="end">Carpal tunnel</text><text class="en-s" x="215" y="356" text-anchor="end">palm spared (Palm lecture)</text>

<circle cx="550" cy="80" r="9" fill="var(--c1)"/><text class="en-t" x="565" y="76">Arcade of Struthers</text><text class="en-s" x="565" y="91">~8 cm above medial epicondyle</text>
<circle cx="550" cy="150" r="9" fill="var(--c1)"/><text class="en-t" x="565" y="146">Behind medial epicondyle</text><text class="en-s" x="565" y="161">medial epicondyle fracture</text>
<circle cx="550" cy="195" r="9" fill="var(--c1)"/><text class="en-t" x="565" y="191">Cubital tunnel</text><text class="en-s" x="565" y="206">FCU heads; worse with flexion</text>
<circle cx="550" cy="300" r="9" fill="var(--c1)"/><text class="en-t" x="565" y="296">Cut above the wrist</text><text class="en-s" x="565" y="311">nerve superficial; max claw</text>
<circle cx="550" cy="345" r="9" fill="var(--c1)"/><text class="en-t" x="565" y="341">Guyon canal</text><text class="en-s" x="565" y="356">palm spared (Palm lecture)</text>
</svg>`

export default {
  summary: [
    'The forearm\'s **deep fascia** attaches to the **posterior border of the ulna**. The **lateral intermuscular septum** (to the anterior border of the radius) and the **interosseous membrane** divide it into an **anterior (flexor-pronator) compartment**, served by the **median nerve** except **FCU and the medial half of FDP (ulnar)**, and a **posterior (extensor-supinator) compartment**, served by the **radial nerve/posterior interosseous nerve**.',
    'Three layers. **Superficial:** pronator teres, FCR, palmaris longus, FCU, all from the **common flexor origin (medial epicondyle)**. **Intermediate:** FDS. **Deep:** FDP, FPL, pronator quadratus. The **neurovascular plane** lies between the intermediate and deep layers.',
    '**Median nerve** enters between the **two heads of pronator teres**, runs under the **FDS arch** stuck to its deep surface, surfaces between **PL and FCR** above the wrist, and enters the **carpal tunnel**. **AIN** (pure motor) → **FPL, lateral FDP, pronator quadratus**: no "OK" sign and no sensory loss. The **palmar cutaneous branch** leaves above the retinaculum and passes superficial to it.',
    '**Ulnar nerve** enters between the **two heads of FCU** (cubital tunnel), runs under FCU with the **ulnar artery on its lateral side**, and passes **superficial to the retinaculum through the Guyon canal**. Its palmar and dorsal cutaneous branches arise in the forearm. **Ulnar paradox:** clawing is **worse with distal lesions** because FDP still works.',
    '**Radial artery** (smaller) lies **lateral to the FCR tendon** on the radius, where the pulse is taken; then it crosses the **anatomical snuffbox**. **Ulnar artery** (larger) gives the **common interosseous**. Elbow anastomosis: **S-I-M-R collaterals ↔ P-A-I-R recurrents**. **Radial nerve palsy weakens grip** because the finger flexors need the **wrist extensors as synergists**.',
  ],

  sections: [
    {
      id: 'compartments',
      title: 'Cutaneous nerves and compartments',
      nodes: [
        {
          type: 'table',
          head: ['Nerve', 'Source', 'Area'],
          rows: [
            ['**Lateral antebrachial cutaneous n.**', 'Continuation of the **musculocutaneous** n.', 'Lateral anterior forearm'],
            ['**Medial antebrachial cutaneous n.**', '**Medial cord**', 'Medial anterior forearm'],
            ['**Posterior antebrachial cutaneous n.** and **superficial radial n.**', '**Radial** n.', 'Posterior forearm (superficial radial also covers the dorsal lateral hand)'],
          ],
        },
        {
          type: 'list',
          title: 'How the forearm is divided',
          items: [
            'Radius and ulna are joined by the **interosseous membrane**.',
            'Deep fascia surrounds the forearm like a sleeve and attaches to the **posterior (subcutaneous) border of the ulna**.',
            'Anterior and posterior compartments are separated by the **lateral intermuscular septum** (to the anterior border of the radius) and the **interosseous membrane**.',
            '**Anterior compartment:** flexors and pronators. **Median nerve**, except **FCU and the medial half of FDP (ulnar nerve)**.',
            '**Posterior compartment:** extensors and supinator. **Radial nerve** directly or via its deep branch, the **posterior interosseous nerve**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Cross-section of the forearm showing the septum, interosseous membrane and compartments.', identify: ['Lateral intermuscular septum', 'Interosseous membrane', 'Deep fascia attached to the posterior border of the ulna'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Muscles of the anterior compartment',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Pronator teres** (superficial)', 'Humeral head: common flexor origin. Ulnar head: medial coronoid process', 'Middle of the lateral surface of the radius', 'Median', 'Pronation (+ elbow flexion)'],
            ['**Flexor carpi radialis** (superficial)', 'Common flexor origin', 'Base of the **2nd metacarpal** (tendon passes deep to the retinaculum in its own groove)', 'Median', 'Flexes and **abducts** the wrist'],
            ['**Palmaris longus** (superficial)', 'Common flexor origin', 'Flexor retinaculum and apex of the palmar aponeurosis (passes **superficial** to the retinaculum)', 'Median', 'Tenses the palmar aponeurosis, assists wrist flexion. **Absent in 14%**'],
            ['**Flexor carpi ulnaris** (superficial)', 'Humeral head: common flexor origin. Ulnar head: medial olecranon and posterior border of ulna', '**Pisiform** (a sesamoid in its tendon), hook of hamate, base of the 5th metacarpal', '**Ulnar**', 'Flexes and **adducts** the wrist'],
            ['**Flexor digitorum superficialis** (intermediate)', 'Humero-ulnar head: common flexor origin + coronoid. Radial head: anterior oblique line. A **fibrous arch** joins them', '4 tendons, each splitting into 2 slips on the sides of the **middle phalanges** of digits 2–5', 'Median', 'Flexes the **PIP** joints; assists MCP and wrist flexion'],
            ['**Flexor digitorum profundus** (deep; functionally two parts)', 'Proximal ¾ of anterior and medial ulna + interosseous membrane', 'Tendons pass **through the split FDS slips** to the base of the **distal phalanx** of digits 2–5', '**Medial half: ulnar. Lateral half: AIN (median)**', 'Flexes the **DIP** joints; assists the other finger joints and the wrist. **Chief gripping muscle**'],
            ['**Flexor pollicis longus** (deep)', 'Anterior radius + interosseous membrane', 'Base of the **distal phalanx of the thumb**', '**AIN**', 'Flexes the thumb IP (and MCP, wrist)'],
            ['**Pronator quadratus** (deep)', 'Distal ¼ of anterior ulna', 'Distal ¼ of anterior radius', '**AIN**', 'Superficial fibers pronate; deep fibers bind the distal radius and ulna'],
          ],
        },
        {
          type: 'list',
          items: [
            'The **median nerve** leaves the cubital fossa **between the two heads of pronator teres**; the **ulnar artery** passes **deep to both heads**.',
            'The **ulnar nerve** enters the anterior compartment **between the two heads of FCU**.',
            'The fascial plane between the **intermediate and deep layers** is the **primary neurovascular plane**; the compartment\'s own neurovascular bundle runs in it.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why radial nerve palsy weakens grip',
          text:
            'FDP is the chief gripping muscle, but it **needs the wrist extensors working with it**. The long flexor tendons cross the wrist. If the wrist drops into flexion (radial palsy), they are already shortened before they reach the fingers, so they can\'t generate full tension (**active insufficiency**). Hold the wrist in extension (a splint, or the examiner\'s hand) and grip strength comes back. That shows the median/ulnar flexors are intact.',
        },
        { type: 'slide', n: 13, caption: 'FDP in the deep layer and its tendons passing through the split FDS tendons.', identify: ['FDP origin from the ulna and interosseous membrane', 'FDS slips splitting around FDP at the proximal phalanx'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Medial epicondylitis ("golfer\'s elbow")** = overuse of the **common flexor origin**. Pain at the medial epicondyle with **resisted wrist flexion and pronation**. The ulnar nerve right behind it may also be irritated.',
            'Testing FDS vs FDP: hold the other fingers in extension and ask for PIP flexion (FDS); stabilize the middle phalanx and ask for DIP flexion (FDP).',
          ],
        },
      ],
    },

    {
      id: 'arteries',
      title: 'Radial and ulnar arteries; elbow anastomosis',
      nodes: [
        {
          type: 'table',
          head: ['', 'Radial artery', 'Ulnar artery'],
          rows: [
            ['Origin', '**Smaller** terminal branch of the brachial (looks like its continuation)', '**Larger** terminal branch of the brachial'],
            ['Course', 'Under brachioradialis, then medial to its tendon. Mid-forearm: **superficial radial nerve on its lateral side**. Distal forearm: **lateral to the FCR tendon**, on the anterior radius under skin and fascia', 'Inferomedially **deep to the superficial and intermediate layers**. Lower third: vertical, then **superficial to the flexor retinaculum (Guyon canal)** with the **ulnar nerve on its medial side**'],
            ['Wrist / hand', 'Winds around the lateral radius, **crosses the anatomical snuffbox**, pierces the first dorsal interosseous', 'Forms the superficial palmar arch'],
            ['Branches', '**Radial recurrent** (→ radial collateral), palmar and dorsal carpal branches, **superficial palmar branch** (through the thenar muscles to complete the superficial arch), muscular', '**Anterior and posterior ulnar recurrent** (→ inferior and superior ulnar collaterals); **common interosseous** (~1 cm) → **anterior interosseous** (deep muscles, nutrient arteries, branch to the median nerve) and **posterior interosseous** (gives the **interosseous recurrent** → middle collateral); muscular'],
            ['Clinical', '**Radial pulse** taken against the radius lateral to FCR; site for **ABG and cardiac cath**; superficial cuts can transect it', 'Very superficial above the wrist; cuts can transect it'],
          ],
        },
        {
          type: 'table',
          title: 'Anastomosis around the elbow',
          head: ['From the arm (collateral)', 'From the forearm (recurrent)'],
          rows: [
            ['**Superior ulnar collateral** (brachial)', '**Posterior ulnar recurrent** (ulnar)'],
            ['**Inferior ulnar collateral** (brachial)', '**Anterior ulnar recurrent** (ulnar)'],
            ['**Middle collateral** (profunda brachii)', '**Interosseous recurrent** (posterior interosseous)'],
            ['**Radial collateral** (profunda brachii)', '**Radial recurrent** (radial)'],
          ],
          caption: 'Lecture mnemonic: **S I M R** collaterals pair with **P A I R** recurrents, in order.',
        },
        { type: 'slide', n: 20, caption: 'Arterial anastomosis around the elbow.', identify: ['Superior/inferior ulnar collaterals meeting the posterior/anterior ulnar recurrents', 'Middle collateral meeting the interosseous recurrent', 'Radial collateral meeting the radial recurrent'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Brachial artery trauma',
          items: [
            'Penetrating or blunt trauma; associated with **distal-third humerus fractures** near the elbow.',
            '**Puncture during an ABG attempt or IV line** → hematoma compresses the artery; spasm may follow.',
            'If the elbow anastomosis is **inadequate**, sudden obstruction can be **catastrophic**: ischemia and loss of forearm and hand function (see Volkmann in *Arm & Cubital Fossa*).',
          ],
        },
        { type: 'slide', n: 16, caption: 'Radial artery course in the forearm and its position lateral to the FCR tendon at the wrist.', identify: ['Radial artery under brachioradialis', 'Radial pulse site lateral to the FCR tendon', 'Superficial radial nerve beside the artery'] },
      ],
    },

    {
      id: 'median',
      title: 'Median nerve in the forearm',
      nodes: [
        {
          type: 'list',
          title: 'Course',
          ordered: true,
          items: [
            'Leaves the cubital fossa **between the two heads of pronator teres**.',
            'Passes **deep to the fibrous arch of FDS** and runs distally **stuck to the deep surface of FDS**.',
            'Above the wrist it becomes superficial **between the tendons of palmaris longus and FCR**.',
            'Leaves through the **carpal tunnel**, deep to the flexor retinaculum.',
          ],
        },
        {
          type: 'list',
          title: 'Branches',
          items: [
            'Muscular branches to the **superficial and intermediate layers (except FCU)**.',
            '**Anterior interosseous nerve (AIN):** arises deep to FDS, runs with the anterior interosseous artery, supplies **lateral half of FDP** (index and middle), **FPL** and **pronator quadratus**. **Pure motor.**',
            '**Palmar cutaneous branch:** arises **proximal to the flexor retinaculum** and passes **superficial** to it, supplying the skin over the thenar eminence.',
          ],
        },
        { type: 'svg', title: 'Where the median and ulnar nerves get injured', svg: entrapSvg, caption: 'Sites from this lecture, with Guyon canal and carpal tunnel from the Palm lecture.' },
        {
          type: 'table',
          title: 'Median nerve syndromes in the forearm',
          head: ['', 'Pronator syndrome', 'AIN syndrome (Kiloh–Nevin)'],
          rows: [
            ['Site', 'Between the **two heads of pronator teres**', 'AIN branch: forearm fractures, **FDS fibrous arch**, fascial bands of the deep head of pronator teres, aberrant muscles'],
            ['Cause', 'Muscle trauma, **hypertrophy**, fibrous bands', '~**1%** of upper-limb nerve palsies'],
            ['Pain', '**Proximal anterior forearm**', 'Often vague forearm ache'],
            ['Sensory', '**Impaired** over the palmar lateral 3½ digits **and the adjacent palm**', '**None** (pure motor)'],
            ['Motor', 'Median-innervated muscles may be weak', '**FPL, lateral FDP, PQ** → can\'t flex the thumb IP or index DIP'],
            ['Key sign', 'Worse with **repetitive pronation**', '**Can\'t make the "OK" sign** (pinch becomes flat pulp-to-pulp)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Palm numbness separates pronator syndrome from carpal tunnel syndrome.** The palmar cutaneous branch leaves *above* the retinaculum, so CTS spares the palm, while a lesion at pronator teres catches it.',
            'Test pronator quadratus apart from pronator teres by resisting pronation **with the elbow fully flexed** (which slackens pronator teres).',
          ],
        },
        {
          type: 'table',
          title: 'Median nerve injury in the forearm (lecture)',
          head: ['', 'Finding'],
          rows: [
            ['Long flexors', 'FDS, FPL, lateral FDP and the 1st and 2nd lumbricals paralyzed → can\'t flex the index and middle fingers. **On attempting a fist, index and middle stay extended = hand of benediction**'],
            ['Thenar', 'Thumb **laterally rotated and adducted**, **no opposition**, **thenar wasting** = **ape-like thumb**'],
            ['Sensory loss', 'Radial side of the palm; palmar lateral 3½ fingers; distal dorsal lateral 3½ fingers'],
            ['Cut just above the wrist', 'The nerve is **very superficial** here (between PL and FCR); long-flexor branches are already given off, so only **thenar + lateral lumbricals + sensation** are lost'],
          ],
        },
        { type: 'slide', n: 24, caption: 'AIN syndrome: the failed "OK" sign.', identify: ['Flattened thumb IP and index DIP during pinch'] },
        { type: 'slide', n: 23, caption: 'Pronator syndrome: compression between the heads of pronator teres and the provocative maneuver.', identify: ['Median nerve between the humeral and ulnar heads of pronator teres', 'Pain in the proximal forearm; sensory area including the palm'] },
        { type: 'slide', n: 25, caption: 'Hand of benediction and median sensory loss.', identify: ['Index and middle fingers extended during an attempted fist'] },
      ],
    },

    {
      id: 'ulnar',
      title: 'Ulnar nerve in the forearm',
      nodes: [
        {
          type: 'list',
          title: 'Course and branches',
          items: [
            'Enters the forearm **between the two heads of FCU**.',
            'Descends **under cover of FCU** with the **ulnar artery on its lateral side** along the distal ⅔ of the forearm.',
            'Above the wrist the ulnar neurovascular bundle emerges **lateral to the FCU tendon** and crosses **superficial to the flexor retinaculum** through the **ulnar (Guyon) canal, lateral to the pisiform**.',
            'Muscular branches to **FCU** and the **medial half of FDP** (ring and little fingers).',
            '**Palmar and dorsal cutaneous branches arise in the forearm** and supply the skin of the medial hand and medial 1½ digits.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Slide typo',
          text: 'Slide 26 says the ulnar nerve supplies the medial half of FDP "to little and **index** fingers." The medial half of FDP goes to the **ring and little** fingers; the AIN supplies the index and middle.',
        },
        {
          type: 'table',
          title: 'Where the ulnar nerve is injured (elbow and forearm)',
          head: ['Site', 'Detail'],
          rows: [
            ['**Behind the medial epicondyle**', 'Fracture of the medial epicondyle'],
            ['**Cubital tunnel**', 'Fibro-osseous tunnel: a ~4-mm retinaculum from the medial epicondyle to the tip of the olecranon, merging distally with the **aponeurotic arch between the two heads of FCU**. **Elbow flexion stretches the aponeurosis**, changing the tunnel from round to **flattened and triangular** and squeezing the nerve'],
            ['**Arcade of Struthers**', 'Fascial band **~8 cm above the medial epicondyle**, from the medial head of triceps to the medial intermuscular septum'],
            ['**Just above the wrist**', 'Very superficial; cuts can transect it'],
          ],
        },
        {
          type: 'table',
          title: 'Ulnar nerve injury in the forearm (lecture)',
          head: ['', 'Finding'],
          rows: [
            ['Paralyzed', 'Hypothenar muscles, **all interossei**, **medial two lumbricals (3rd, 4th)**, **adductor pollicis**'],
            ['Effects', 'Flat hypothenar eminence; **loss of finger abduction and adduction**; **loss of thumb adduction**; dorsal hollowing from wasted dorsal interossei'],
            ['Deformity', 'Ring and little fingers: **MCP hyperextended, IP flexed = ulnar claw**'],
            ['**Ulnar paradox**', 'The claw is **more obvious with a lesion in the lower forearm**, because **FDP is not paralyzed** and still pulls the IP joints into flexion'],
            ['Sensory', 'Front and back of the **medial ⅓ of the hand and medial 1½ fingers**'],
            ['Vasomotor', 'Loss of sympathetic control → **warmer, drier** skin'],
          ],
        },
        { type: 'slide', n: 27, caption: 'Ulnar nerve at the elbow: medial epicondyle, cubital tunnel geometry, arcade of Struthers.', identify: ['Aponeurotic arch between the FCU heads', 'Tunnel shape change in elbow flexion', 'Arcade of Struthers above the elbow'] },
        { type: 'slide', n: 28, caption: 'Ulnar claw hand and ulnar sensory loss.', identify: ['MCP hyperextension and IP flexion of ring and little fingers', 'Hypothenar and first dorsal interosseous wasting'] },
      ],
    },

    {
      id: 'radial',
      title: 'Radial nerve in the forearm',
      nodes: [
        {
          type: 'list',
          items: [
            'In the cubital fossa, **anterior to the lateral epicondyle**, it divides into **superficial and deep branches**.',
            '**Deep branch** passes **between the two heads of supinator** into the posterior compartment, where it is called the **posterior interosseous nerve (PIN)**.',
            '**Superficial branch (pure sensory)** runs deep to brachioradialis **with the radial artery**; distally it passes deep to the brachioradialis tendon and **crosses the roof of the anatomical snuffbox**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**PIN palsy** (supinator arcade of Frohse, radial head fracture or dislocation, ganglion or lipoma): **finger and thumb drop at the MCPs, but the wrist still extends**, with **radial deviation** (ECRL is innervated before the nerve enters supinator, while ECU is lost). **No sensory loss.**',
            '**Superficial radial neuropathy** ("handcuff neuropathy", Wartenberg syndrome): numbness of the dorsal lateral hand with no weakness.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Division of the radial nerve at the elbow; deep branch entering supinator; superficial branch with the radial artery.', identify: ['Deep branch (PIN) between the supinator heads', 'Superficial branch under brachioradialis', 'Superficial branch over the snuffbox'] },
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
            '**Pronator teres hypertonicity** can mimic or feed pronator syndrome. Treat with counterstrain or soft tissue to pronator teres and correct any radial head or elbow somatic dysfunction.',
            '**Interosseous membrane** restriction after forearm fractures limits pronation and supination. Use forearm MFR (interosseous membrane release).',
            'Medial and lateral epicondylitis: soft tissue/MFR to the common flexor or extensor origins, counterstrain tender points, and look for **cervical (C5–C8) and upper thoracic (T2–T7)** contributions.',
            'Check the whole path (cervical spine → thoracic inlet → elbow → wrist) in any distal nerve complaint. A proximal problem can make a distal entrapment symptomatic (**double crush**).',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The primary neurovascular plane of the anterior forearm compartment lies between which layers?',
      choices: [
        { text: 'Skin and superficial layer', why: 'Superficial veins and cutaneous nerves run there, not the compartment\'s main bundle.' },
        { text: 'Superficial and intermediate layers', why: 'Not the plane the lecture names.' },
        { text: 'Intermediate and deep layers', why: 'Correct. Between FDS and FDP/FPL.' },
        { text: 'Deep layer and the interosseous membrane', why: 'The anterior interosseous bundle runs here, but it isn\'t the primary plane.' },
        { text: 'Interosseous membrane and posterior compartment', why: 'This is outside the anterior compartment.' },
      ],
      answer: 2,
      explanation: 'The fascial plane **between the intermediate (FDS) and deep (FDP, FPL, PQ) layers** is the primary neurovascular plane. The median nerve runs stuck to the deep surface of FDS.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The median nerve leaves the cubital fossa by passing:',
      choices: [
        { text: 'Between the two heads of FCU', why: 'That is how the ulnar nerve enters the forearm.' },
        { text: 'Between the two heads of pronator teres', why: 'Correct. The ulnar artery passes deep to both heads.' },
        { text: 'Between the two heads of supinator', why: 'That is the deep branch of the radial nerve.' },
        { text: 'Deep to brachioradialis', why: 'That is the superficial radial nerve and the radial artery.' },
        { text: 'Superficial to the bicipital aponeurosis', why: 'Only the superficial veins and cutaneous nerves lie there.' },
      ],
      answer: 1,
      explanation: 'Median nerve: **between the humeral and ulnar heads of pronator teres** → deep to the FDS arch. This is the site of **pronator syndrome**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'How is flexor digitorum profundus innervated?',
      choices: [
        { text: 'Entirely by the median nerve', why: 'Only the lateral half is median (via AIN).' },
        { text: 'Entirely by the ulnar nerve', why: 'Only the medial half is ulnar.' },
        { text: 'Medial half by the ulnar nerve; lateral half by the anterior interosseous nerve', why: 'Correct.' },
        { text: 'Medial half by the AIN; lateral half by the ulnar nerve', why: 'Reversed.' },
        { text: 'By the posterior interosseous nerve', why: 'PIN supplies the extensors.' },
      ],
      answer: 2,
      explanation: 'FDP is "functionally two parts": **medial half (ring, little) = ulnar**; **lateral half (index, middle) = AIN** (median).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which group of muscles does the anterior interosseous nerve supply?',
      choices: [
        { text: 'Pronator teres, FCR, palmaris longus', why: 'Supplied directly by median-nerve branches.' },
        { text: 'FPL, lateral half of FDP, pronator quadratus', why: 'Correct.' },
        { text: 'Thenar muscles and lateral two lumbricals', why: 'Supplied in the hand by the recurrent and digital branches.' },
        { text: 'FCU and medial half of FDP', why: 'Ulnar nerve.' },
        { text: 'FDS and FPL', why: 'FDS gets direct median branches.' },
      ],
      answer: 1,
      explanation: 'AIN = pure motor to the three deep muscles: **FPL, PQ, lateral (radial) half of FDP**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Where does flexor digitorum superficialis insert?',
      choices: [
        { text: 'Base of the distal phalanges of digits 2–5', why: 'FDP.' },
        { text: 'Sides of the middle phalanges of digits 2–5', why: 'Correct. Each tendon splits into two slips.' },
        { text: 'Base of the proximal phalanges of digits 2–5', why: 'Interossei and extensor expansions.' },
        { text: 'Base of the 2nd metacarpal', why: 'FCR.' },
        { text: 'Pisiform and hook of hamate', why: 'FCU.' },
      ],
      answer: 1,
      explanation: 'FDS → **sides of the middle phalanges** (two slips). FDP tendons pass through the split to the **distal phalanges**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which tendon passes superficial to the flexor retinaculum?',
      choices: [
        { text: 'Flexor pollicis longus', why: 'In the carpal tunnel.' },
        { text: 'Flexor carpi radialis', why: 'Deep to the retinaculum, in its own groove on the trapezium.' },
        { text: 'Palmaris longus', why: 'Correct. Attaches to the retinaculum and palmar aponeurosis; absent in ~14%.' },
        { text: 'Flexor digitorum superficialis', why: 'In the carpal tunnel.' },
        { text: 'Flexor digitorum profundus', why: 'In the carpal tunnel.' },
      ],
      answer: 2,
      explanation: '**Palmaris longus** passes **superficial** to the retinaculum and inserts into it and the palmar aponeurosis.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Flexor carpi ulnaris inserts into which structures?',
      choices: [
        { text: 'Base of the 2nd metacarpal', why: 'FCR.' },
        { text: 'Pisiform, hook of hamate and base of the 5th metacarpal', why: 'Correct. The pisiform is a sesamoid in its tendon.' },
        { text: 'Scaphoid tubercle and trapezium', why: 'Lateral attachments of the flexor retinaculum.' },
        { text: 'Lateral surface of the radius', why: 'Pronator teres.' },
        { text: 'Distal ¼ of the radius', why: 'Pronator quadratus.' },
      ],
      answer: 1,
      explanation: 'FCU → **pisiform** (sesamoid), **hook of hamate**, **base of 5th metacarpal**; ulnar nerve; flexes and adducts the wrist.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where is the radial pulse felt at the wrist?',
      choices: [
        { text: 'Medial to the FCU tendon over the pisiform', why: 'The ulnar artery is lateral to FCU, at Guyon canal.' },
        { text: 'Between palmaris longus and FCR', why: 'The median nerve lies here.' },
        { text: 'Lateral to the FCR tendon, against the anterior radius', why: 'Correct.' },
        { text: 'Over the dorsum of the 2nd metacarpal', why: 'The artery is in the first interosseous space only after crossing the snuffbox.' },
        { text: 'Deep to the flexor retinaculum', why: 'The radial artery doesn\'t pass through the carpal tunnel.' },
      ],
      answer: 2,
      explanation: 'Distal forearm: the radial artery lies **lateral to the FCR tendon** on the anterior radius, covered only by skin and fascia. This is the radial pulse and ABG site.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The common interosseous artery is a branch of which artery?',
      choices: [
        { text: 'Radial artery', why: 'Gives the radial recurrent, carpal and superficial palmar branches.' },
        { text: 'Ulnar artery', why: 'Correct. Divides into anterior and posterior interosseous arteries.' },
        { text: 'Brachial artery', why: 'Divides into radial and ulnar arteries.' },
        { text: 'Profunda brachii', why: 'Ends as the radial and middle collaterals.' },
        { text: 'Anterior interosseous artery', why: 'A branch of the common interosseous.' },
      ],
      answer: 1,
      explanation: 'Ulnar artery → **common interosseous** (~1 cm) → **anterior interosseous** (deep muscles, nutrient, branch to median n.) + **posterior interosseous** (interosseous recurrent).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In the anastomosis around the elbow, the middle collateral artery joins which artery?',
      choices: [
        { text: 'Radial recurrent', why: 'Joins the radial collateral.' },
        { text: 'Anterior ulnar recurrent', why: 'Joins the inferior ulnar collateral.' },
        { text: 'Interosseous recurrent', why: 'Correct.' },
        { text: 'Posterior ulnar recurrent', why: 'Joins the superior ulnar collateral.' },
        { text: 'Anterior interosseous', why: 'Not part of the elbow ring.' },
      ],
      answer: 2,
      explanation: '**S-I-M-R / P-A-I-R:** Superior ulnar collateral–Posterior ulnar recurrent; Inferior ulnar collateral–Anterior ulnar recurrent; **Middle collateral–Interosseous recurrent**; Radial collateral–Radial recurrent.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The deep branch of the radial nerve reaches the posterior compartment by passing:',
      choices: [
        { text: 'Between the two heads of pronator teres', why: 'Median nerve.' },
        { text: 'Between the two heads of supinator', why: 'Correct. It becomes the posterior interosseous nerve.' },
        { text: 'Through the triangular interval', why: 'This is in the arm, where the main radial nerve enters the back of the arm.' },
        { text: 'Through the anatomical snuffbox', why: 'The superficial branch crosses its roof.' },
        { text: 'Deep to the FDS arch', why: 'Median nerve.' },
      ],
      answer: 1,
      explanation: 'Radial nerve divides anterior to the lateral epicondyle; **deep branch passes between the heads of supinator = PIN**; superficial branch is pure sensory.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about the palmar cutaneous branch of the median nerve is correct?',
      choices: [
        { text: 'It arises in the palm and passes through the carpal tunnel', why: 'It arises proximal to the retinaculum and stays superficial to it.' },
        { text: 'It arises proximal to the flexor retinaculum and passes superficial to it', why: 'Correct. Supplies skin over the thenar eminence.' },
        { text: 'It is a branch of the anterior interosseous nerve', why: 'AIN is pure motor.' },
        { text: 'It supplies the thenar muscles', why: 'The recurrent branch supplies the thenar muscles.' },
        { text: 'It supplies the medial palm', why: 'Ulnar territory.' },
      ],
      answer: 1,
      explanation: 'The **palmar cutaneous branch** leaves the median nerve **above the retinaculum** and passes **superficial** to it to supply the thenar skin. That is why carpal tunnel syndrome spares the palm.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 34-year-old man had a closed forearm fracture fixed 6 weeks ago. Vitals are normal. He can\'t make a circle with his thumb and index finger; instead the pads meet flat. He can\'t flex the IP joint of the thumb or the DIP of the index finger. Sensation in the hand is normal. Resisted pronation is weak with the elbow fully flexed. Which nerve is injured?',
      choices: [
        { text: 'Median nerve at the carpal tunnel', why: 'This would cause sensory loss and thenar weakness, not FPL/FDP loss.' },
        { text: 'Anterior interosseous nerve', why: 'Correct. Pure motor to FPL, lateral FDP and PQ.' },
        { text: 'Ulnar nerve at the cubital tunnel', why: 'This affects the ring/little FDP and intrinsics, with medial hand numbness.' },
        { text: 'Posterior interosseous nerve', why: 'This causes finger extension weakness.' },
        { text: 'Median nerve at pronator teres', why: 'This usually adds palm and lateral finger numbness.' },
      ],
      answer: 1,
      explanation:
        'Failed **OK sign** (FPL + index FDP) + weak pronation with the elbow flexed (pronator quadratus isolated) + **no sensory loss** = **AIN syndrome (Kiloh–Nevin)**. Forearm fracture is one of the causes the lecture lists.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 41-year-old carpenter who uses a screwdriver all day has 3 months of aching in the proximal anterior forearm and numbness of the thumb, index and middle fingers and the lateral palm. Vitals are normal. Symptoms worsen with repeated forearm pronation. Tinel sign is positive over the proximal forearm and negative at the wrist. Phalen test is negative. What is the most likely diagnosis?',
      choices: [
        { text: 'Carpal tunnel syndrome', why: 'CTS spares the palm, has a positive wrist Tinel/Phalen, and doesn\'t cause proximal forearm pain.' },
        { text: 'Pronator syndrome', why: 'Correct. Median compression between the heads of pronator teres.' },
        { text: 'AIN syndrome', why: 'AIN is pure motor, with no numbness.' },
        { text: 'C6 radiculopathy', why: 'This would follow a dermatome (lateral forearm, thumb) with reflex change, not be triggered by pronation.' },
        { text: 'Cubital tunnel syndrome', why: 'This is ulnar (medial fingers).' },
      ],
      answer: 1,
      explanation:
        'Lecture: pronator syndrome → **proximal anterior forearm pain** + impaired sensation of the lateral 3½ digits **and adjacent palm**, **worse with pronation**. Palm numbness means the lesion is proximal to where the palmar cutaneous branch leaves, which excludes CTS.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 26-year-old woman put her hand through a glass window and has a 3-cm transverse laceration just proximal to the wrist crease, between the palmaris longus and FCR tendons. BP 118/74 mm Hg, pulse 96/min. She can\'t oppose the thumb, and the lateral 3½ fingers are numb. Which function is most likely preserved?',
      choices: [
        { text: 'Abduction of the thumb by abductor pollicis brevis', why: 'Thenar (recurrent branch), lost with a cut at the wrist.' },
        { text: 'Flexion of the index finger DIP joint', why: 'Correct. FDP (AIN) branches leave far proximal to the wrist.' },
        { text: 'Sensation of the palmar index fingertip', why: 'Digital branches are cut.' },
        { text: 'Flexion of the MCP of the index by the 1st lumbrical', why: 'Lateral lumbricals come from the distal median nerve.' },
        { text: 'Opposition of the thumb', why: 'The stem says this is lost.' },
      ],
      answer: 1,
      explanation:
        'Above the wrist the median nerve is **superficial between PL and FCR** (lecture). Forearm branches (FDS, AIN to FDP/FPL/PQ) are given off proximally, so **long-flexor function survives**. Lost: thenar muscles, lateral lumbricals, and digital sensation.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old software developer has numbness of the right ring and little fingers that wakes him at night. He sleeps with his elbows bent and leans on them at his desk. Vitals are normal. Tinel sign is positive just distal to the medial epicondyle, and the elbow-flexion test reproduces his symptoms. Which anatomical change best explains why elbow flexion worsens his symptoms?',
      choices: [
        { text: 'Flexion widens the Guyon canal', why: 'Guyon canal is at the wrist, and widening wouldn\'t compress the nerve.' },
        { text: 'Flexion stretches the aponeurotic arch between the FCU heads, flattening the cubital tunnel into a triangle', why: 'Correct.' },
        { text: 'Flexion tightens the arcade of Struthers 8 cm above the elbow', why: 'Struthers compression is proximal, and Tinel is at the tunnel here.' },
        { text: 'Flexion compresses the nerve between the heads of pronator teres', why: 'That is the median nerve.' },
        { text: 'Flexion slackens the ulnar collateral artery, causing nerve ischemia', why: 'Not the described mechanism.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the cubital tunnel\'s retinaculum merges with the **aponeurotic arch between the two heads of FCU**. With elbow flexion the aponeurosis **stretches**, changing the tunnel\'s cross-section **from round to flattened and triangular**. The nerve is also stretched around the epicondyle.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 30-year-old chef cut the medial side of his left forearm 4 cm above the wrist crease with a knife; the ulnar nerve was transected and repaired. BP 124/78 mm Hg. Six weeks later, compared with a patient whose ulnar nerve was injured at the medial epicondyle, which finding would be more pronounced?',
      choices: [
        { text: 'Weakness of wrist flexion and adduction', why: 'FCU is supplied near the elbow, so it is spared in a distal lesion.' },
        { text: 'Clawing of the ring and little fingers', why: 'Correct. The ulnar paradox: FDP is intact and flexes the IPs.' },
        { text: 'Loss of DIP flexion of the ring and little fingers', why: 'Medial FDP is spared in a distal lesion.' },
        { text: 'Numbness of the dorsal medial hand', why: 'The dorsal cutaneous branch arises proximally and is usually spared this far distally.' },
        { text: 'Weakness of thumb opposition', why: 'Median (thenar).' },
      ],
      answer: 1,
      explanation:
        'Lecture (**ulnar paradox**): the claw is **more obvious with lesions in the lower forearm**, because **FDP is not paralyzed** and pulls the IP joints into flexion while the lumbricals and interossei are lost. MCPs hyperextend via the extensors.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old man has a right wrist drop after a humeral shaft fracture. Vitals are normal. Median- and ulnar-innervated finger flexors test 5/5 individually, yet his grip on the dynamometer is markedly weak. When the examiner holds his wrist in 30° of extension, grip strength nearly normalizes. What best explains this?',
      choices: [
        { text: 'The radial nerve supplies FDP', why: 'FDP is median (AIN) and ulnar.' },
        { text: 'Finger flexors need the wrist extensors as synergists; with the wrist flexed they are too short to generate full force', why: 'Correct.' },
        { text: 'Brachioradialis is the main gripping muscle', why: 'Brachioradialis flexes the elbow.' },
        { text: 'Pain from the fracture inhibits grip', why: 'Doesn\'t explain the improvement with wrist support.' },
        { text: 'The ulnar nerve was also injured in the arm', why: 'Ulnar flexors test normal.' },
      ],
      answer: 1,
      explanation:
        'Lecture objective: radial nerve injury at or above the elbow **decreases grip** because FDP, the chief gripper, **requires synergistic wrist extension**. Splinting the wrist in extension restores the flexors\' length-tension relationship.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 63-year-old woman in the ICU had several failed attempts at an arterial blood gas from the right antecubital fossa. Two hours later the right hand is cool and pale with a faint radial pulse; a tense hematoma is present at the elbow. BP 108/64 mm Hg, pulse 104/min. Which statement best explains her risk?',
      choices: [
        { text: 'The radial artery has no branches proximal to the wrist', why: 'It gives the radial recurrent and muscular branches.' },
        { text: 'The anastomosis around the elbow may be inadequate, so brachial compression or spasm can cause forearm and hand ischemia', why: 'Correct.' },
        { text: 'The profunda brachii fully supplies the forearm when the brachial is blocked', why: 'It contributes collaterals only.' },
        { text: 'Hematoma at the elbow can\'t compress the artery because of the bicipital aponeurosis', why: 'The aponeurosis lies over the artery and can trap a hematoma against it.' },
        { text: 'The ulnar artery arises from the axillary artery', why: 'It is a terminal branch of the brachial.' },
      ],
      answer: 1,
      explanation:
        'Lecture: brachial puncture during an ABG or IV attempt → **hematoma compresses the artery**, with possible **spasm**. **If the elbow anastomosis is inadequate**, the result can be catastrophic ischemia of the forearm and hand. Decompress urgently.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 47-year-old recreational golfer has 6 weeks of pain at the medial elbow. Vitals are normal. There is tenderness just anterior to the right medial epicondyle, reproduced by resisted wrist flexion and resisted forearm pronation. Grip is mildly painful. Sensation is normal. Which structure is the source?',
      choices: [
        { text: 'Common extensor origin', why: 'Lateral epicondyle (tennis elbow); pain with resisted wrist extension.' },
        { text: 'Common flexor origin', why: 'Correct. Pronator teres, FCR, PL, FCU, FDS (medial epicondylitis).' },
        { text: 'Ulnar collateral artery', why: 'Not a pain generator here.' },
        { text: 'Biceps insertion on the radial tuberosity', why: 'That is the anterior elbow, with pain on resisted supination.' },
        { text: 'Anconeus', why: 'Posterolateral elbow.' },
      ],
      answer: 1,
      explanation:
        'The **common flexor origin** on the front of the medial epicondyle gives rise to **PT, FCR, PL, FCU and FDS**. Overuse → **medial epicondylitis**, provoked by resisted wrist flexion and pronation. Watch for ulnar nerve irritation behind the epicondyle.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 38-year-old man has 2 months of weakness in the right hand after a radial head fracture. Vitals are normal. He can\'t extend his fingers or thumb at the MCP joints, but he can extend his wrist, which deviates radially as he does. Sensation over the dorsal hand is normal. Which nerve is involved?',
      choices: [
        { text: 'Radial nerve in the spiral groove', why: 'This would also cause wrist drop and dorsal hand numbness.' },
        { text: 'Posterior interosseous nerve (deep branch of radial)', why: 'Correct. Motor only; ECRL spared → radial deviation.' },
        { text: 'Superficial branch of the radial nerve', why: 'Pure sensory.' },
        { text: 'Anterior interosseous nerve', why: 'This affects flexors (OK sign).' },
        { text: 'Ulnar nerve', why: 'Doesn\'t supply finger extensors.' },
      ],
      answer: 1,
      explanation:
        'The deep radial branch passes **between the heads of supinator** as the **PIN** (lecture). PIN lesions → **finger/thumb drop with preserved, radially deviated wrist extension** (ECRL innervated proximally, ECU lost), and **no sensory loss**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c10',
      stem:
        'A 22-year-old man has a deep laceration of the lateral mid-forearm from a box cutter. BP 112/70 mm Hg, pulse 108/min. There is brisk bleeding from an artery beneath brachioradialis. After control, he has numbness over the dorsal lateral hand but full strength. Which nerve, lying alongside the injured artery, was cut?',
      choices: [
        { text: 'Lateral antebrachial cutaneous nerve', why: 'Supplies the lateral forearm skin, not the dorsal hand.' },
        { text: 'Superficial branch of the radial nerve', why: 'Correct. Runs with the radial artery on its lateral side in mid-forearm.' },
        { text: 'Posterior interosseous nerve', why: 'Motor; deep in the posterior compartment.' },
        { text: 'Median nerve', why: 'Runs centrally under FDS.' },
        { text: 'Dorsal cutaneous branch of the ulnar nerve', why: 'Medial dorsal hand.' },
      ],
      answer: 1,
      explanation:
        'Lecture: in mid-forearm the **radial artery** has the **superficial branch of the radial nerve on its lateral side**, both under brachioradialis. The superficial branch is pure sensory to the dorsal lateral hand.',
      omm: false,
    },
  ],
}
