// Source: ANATOMY/UE 10_PosteriorForearmDorsalHand (with voiceover) (1).pptx — Kamal Abouzaid, MD, PhD (30 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const compSvg = `
<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six extensor compartments at the wrist">
<style>
.ec-n{fill:var(--ink);font-size:20px;font-weight:800;text-anchor:middle}
.ec-t{fill:var(--ink);font-size:13px;font-weight:600;text-anchor:middle}
.ec-s{fill:var(--muted);font-size:11px;text-anchor:middle}
.ec-b{fill:var(--fill2);stroke:var(--c2);stroke-width:2}
</style>
<path d="M40 100 Q 380 40 720 100" stroke="var(--c5)" stroke-width="6" fill="none" stroke-linecap="round"/>
<text class="ec-s" x="380" y="52" fill="var(--c5)">Extensor retinaculum</text>
<rect class="ec-b" x="50" y="100" width="95" height="80" rx="10"/><text class="ec-n" x="97" y="128">1</text><text class="ec-t" x="97" y="150">APL</text><text class="ec-t" x="97" y="166">EPB</text>
<rect class="ec-b" x="152" y="90" width="105" height="90" rx="10"/><text class="ec-n" x="204" y="118">2</text><text class="ec-t" x="204" y="140">ECRL</text><text class="ec-t" x="204" y="156">ECRB</text>
<polygon points="262,180 276,128 290,180" fill="var(--c1)" opacity=".8"/>
<rect class="ec-b" x="295" y="88" width="72" height="92" rx="10"/><text class="ec-n" x="331" y="116">3</text><text class="ec-t" x="331" y="140">EPL</text>
<rect class="ec-b" x="374" y="88" width="130" height="92" rx="10"/><text class="ec-n" x="439" y="116">4</text><text class="ec-t" x="439" y="140">ED (×4)</text><text class="ec-t" x="439" y="156">EI</text>
<rect class="ec-b" x="511" y="92" width="70" height="88" rx="10"/><text class="ec-n" x="546" y="120">5</text><text class="ec-t" x="546" y="144">EDM</text>
<rect class="ec-b" x="600" y="100" width="100" height="80" rx="10"/><text class="ec-n" x="650" y="128">6</text><text class="ec-t" x="650" y="152">ECU</text>
<rect x="40" y="188" width="540" height="44" rx="10" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ec-t" x="310" y="215">RADIUS</text>
<rect x="595" y="188" width="125" height="44" rx="10" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ec-t" x="657" y="215">ULNA</text>
<text class="ec-s" x="276" y="250" fill="var(--c1)">Lister (dorsal) tubercle</text>
<text class="ec-s" x="97" y="250">radial styloid</text>
<text class="ec-s" x="546" y="250">over DRUJ</text>
<text class="ec-s" x="650" y="250">ulnar styloid groove</text>
<text class="ec-s" x="97" y="270" fill="var(--c1)">De Quervain</text>
<text class="ec-s" x="331" y="270" fill="var(--c1)">EPL hooks tubercle</text>
<text x="20" y="306" fill="var(--muted)" font-size="12">Lateral (thumb side) → medial. Tendons per compartment: 2 · 2 · 1 · 2 · 1 · 1</text>
</svg>`

export default {
  summary: [
    'The posterior compartment is supplied by the **posterior interosseous nerve (PIN)**, except **brachioradialis and ECRL (radial nerve in the arm)**; the lecture puts ECRB\'s supply in the cubital fossa. **Common extensor origin** (lateral epicondyle) = **ECRB, ED, EDM, ECU**. Artery = **posterior interosseous**, reinforced distally by the anterior interosseous.',
    '**Lateral epicondylitis (tennis elbow)** = microtears of the **ECRB** origin from repeated forceful wrist extension with pronation. It is mostly an occupational problem (painters, plumbers, carpenters), not an athletic one.',
    '**Anatomical snuffbox:** **EPL** medially; **APL + EPB** laterally. Roof: **superficial radial nerve branches + cephalic vein**. Floor: **radial artery**. Bony floor: radial styloid, **scaphoid**, trapezium, base of 1st metacarpal.',
    '**Six extensor compartments** (lateral → medial): **1 APL/EPB** (De Quervain; Finkelstein test) · **2 ECRL/ECRB** · **3 EPL** (around Lister tubercle) · **4 ED/EI** · **5 EDM** · **6 ECU**. A **ganglion** is a synovial cyst; it has nothing to do with nervous tissue.',
    '**PIN palsy:** no extension of the thumb or finger MCPs, weak wrist extension with **radial deviation**, **no sensory loss**. Dorsal hand skin: **superficial radial** (lateral ⅔, lateral 3½ digits) and **dorsal ulnar** (medial ⅓, 1½ digits); **nail beds** by the median and superficial ulnar. **Mallet finger** = extensor avulsed from the base of the distal phalanx.',
  ],

  sections: [
    {
      id: 'organization',
      title: 'Organization of the posterior compartment',
      nodes: [
        {
          type: 'list',
          items: [
            'Upper part: **anconeus** (superficial) and **supinator** (deep).',
            '**Lateral (radialis) group:** brachioradialis, ECRL, ECRB.',
            '**Posterior group:** extensor digitorum, extensor digiti minimi, ECU.',
            'Lower part: three "outcropping" muscles to the thumb emerge between the groups: **APL, EPB, EPL**.',
            '**Extensor indicis** runs deep to the back of the hand.',
            '**Nerve:** posterior interosseous nerve. The main radial nerve supplies **brachioradialis and the carpi radialis extensors in the arm**.',
            '**Artery:** posterior interosseous, reinforced distally by the anterior interosseous.',
            '**Common extensor origin** (smooth area on the front of the lateral epicondyle): fused tendons of **ECRB, ED, EDM, ECU**.',
          ],
        },
        {
          type: 'table',
          title: 'Muscles of the posterior compartment',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Brachioradialis**', 'Upper ⅔ of the lateral supracondylar ridge', 'Base of the radial styloid', 'Radial (in the arm)', 'Flexes the elbow, **strongest in mid-prone**; brings the forearm to mid-prone from either extreme'],
            ['**ECRL**', 'Lower ⅓ of the supracondylar ridge', 'Base of the **2nd** metacarpal', 'Radial (in the arm)', 'Extends and abducts the wrist (weak elbow flexor)'],
            ['**ECRB**', 'Common extensor origin', 'Base of the **3rd** metacarpal', 'Radial (in the cubital fossa)', 'Extends and abducts the wrist'],
            ['**Extensor digitorum**', 'Common extensor origin', '4 tendons (linked by **intertendinous connections**) via the extensor hood to the dorsal bases of the **middle and distal phalanges** of digits 2–5', 'PIN', 'Extends the MCPs and IPs; helps wrist extension'],
            ['**Extensor digiti minimi**', 'Common extensor origin', 'Joins the ED tendon to the little finger', 'PIN', 'Assists little finger and wrist extension'],
            ['**ECU**', 'Common extensor origin + posterior border of ulna (with FCU)', 'Base of the **5th** metacarpal', 'PIN', 'Extends and **adducts** the wrist'],
            ['**Supinator**', 'Superficial: lateral epicondyle, radial collateral and annular ligaments. Deep: supinator crest of ulna', 'Lateral radius above the anterior oblique line', 'Deep branch of radial (PIN), **before** it enters the muscle', '**Prime mover of supination with the elbow fully extended**'],
            ['**APL**', 'Back of both bones + interosseous membrane', 'Lateral base of the **1st metacarpal**', 'PIN', 'Abducts the thumb; also **extends the thumb CMC**; assists wrist abduction'],
            ['**EPB**', 'Back of radius + membrane (below APL)', 'Base of the thumb **proximal** phalanx', 'PIN', 'Extends the thumb MCP and CMC'],
            ['**EPL**', 'Back of ulna + membrane (below APL)', 'Base of the thumb **distal** phalanx; hooks around **Lister (dorsal) tubercle**', 'PIN', 'Extends the thumb IP, MCP and CMC'],
            ['**Extensor indicis**', 'Back of ulna (below EPL)', 'Dorsal expansion of the index', 'PIN', 'Extends the index (pointing)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why biceps supinates with the elbow **flexed** but supinator does it with the elbow **extended**: biceps has its best leverage on the radial tuberosity at 90° and also flexes the elbow, so at full extension it is weak and would move the elbow. **Supinator** wraps around the radius and turns it without crossing the elbow\'s flexion axis, so it works in any elbow position.',
        },
        {
          type: 'p',
          text:
            '**Brachioradialis reflex (radial nerve): reflex center C5–C6.** With the forearm relaxed in pronation, tap just above the radial styloid. Normal response = elbow flexion and forearm supination.',
        },
      ],
    },

    {
      id: 'epicondylitis',
      title: 'Lateral vs medial epicondylitis',
      nodes: [
        {
          type: 'table',
          head: ['', 'Lateral epicondylitis (tennis elbow)', 'Medial epicondylitis (golfer\'s elbow)'],
          rows: [
            ['Tendon / origin', '**Common extensor origin**, most often **ECRB**', '**Common flexor origin** (medial epicondyle)'],
            ['Mechanism', '**Repeated forceful wrist extension with repeated pronation** → microtears at the ECRB attachment → inflammation, possibly spreading to the periosteum', 'Overuse/repetitive strain of the common flexor muscles'],
            ['Who', 'Mostly **workers** (painters, plumbers, carpenters); athletes are the minority ("lateral elbow syndrome")', 'Relatively uncommon'],
            ['Aggravated by', '**Resisted wrist extension**, gripping', 'Elbow **extension with the forearm supinated** (stretching the flexors)'],
          ],
        },
        { type: 'slide', n: 17, caption: 'Lateral epicondylitis: the ECRB origin at the lateral epicondyle.', identify: ['Common extensor origin', 'Point of maximal tenderness just distal to the lateral epicondyle'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Cozen test** (pain at the lateral epicondyle with resisted wrist extension, fist made, forearm pronated) and **Mill test** (passive wrist flexion with the elbow extended) are positive in lateral epicondylitis.',
            'Pain **3–4 cm distal** to the epicondyle with resisted supination or resisted middle-finger extension suggests **radial tunnel syndrome** instead.',
          ],
        },
      ],
    },

    {
      id: 'snuffbox',
      title: 'Anatomical snuffbox',
      nodes: [
        {
          type: 'table',
          head: ['Part', 'Structure'],
          rows: [
            ['When visible', 'Thumb **fully extended** draws the tendons up, leaving a hollow on the radial side of the wrist'],
            ['Medial boundary', '**Extensor pollicis longus**'],
            ['Lateral boundary', '**Abductor pollicis longus + extensor pollicis brevis**'],
            ['Roof', '**Cutaneous branches of the radial nerve** and the **cephalic vein**'],
            ['Floor (content)', '**Radial artery**'],
            ['Bony floor (proximal → distal)', '**Radial styloid, scaphoid, trapezium, base of the 1st metacarpal**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Snuffbox tenderness after a FOOSH = scaphoid fracture until proven otherwise** (see *Upper Limb Joints*).',
            'IV placement in the cephalic vein at the wrist ("intern\'s vein") can injure the **superficial radial nerve** → numb dorsal lateral hand.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Anatomical snuffbox boundaries and contents.', identify: ['EPL (medial)', 'APL and EPB (lateral)', 'Radial artery on the floor', 'Superficial radial nerve and cephalic vein in the roof'] },
      ],
    },

    {
      id: 'nerve-artery',
      title: 'Posterior interosseous nerve and artery',
      nodes: [
        {
          type: 'list',
          title: 'Posterior interosseous nerve',
          items: [
            'Passes **between the two layers of supinator** into the posterior compartment.',
            'Descends over APL, then on the **interosseous membrane** between the muscles to the wrist, ending in a **small nodule** whose branches supply the wrist joint.',
          ],
        },
        {
          type: 'table',
          title: 'Entrapment and injury (lecture)',
          head: ['Condition', 'Site', 'Features'],
          rows: [
            ['**Radial tunnel entrapment**', 'Radial nerve in the **radial tunnel (between brachialis and brachioradialis)**', 'Per the lecture: **motor and sensory** deficits: forearm pain, weak wrist and finger extension, eventual atrophy'],
            ['**PIN syndrome**', 'Between the two heads of supinator; most often at the **proximal tendinous edge of supinator**', 'More common with **repetitive pronation/supination**; gradual weakness of PIN muscles; pain not prominent; **no sensory deficit**; weak finger and wrist extension'],
            ['**Iatrogenic PIN severance**', 'Surgery around the radial head/neck', '**Loss of thumb extension and finger MCP extension**; wrist extension weak, with **radial deviation**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the wrist deviates radially in PIN palsy',
          text:
            '**ECRL** is supplied by the radial nerve **in the arm** (and ECRB near the elbow), before the PIN arises, so they still work. **ECU** is supplied by the PIN and is lost. With only the radial extensors pulling, the wrist extends **toward the radial side**.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs common teaching',
          text:
            'The lecture describes radial tunnel entrapment as causing motor and sensory deficits. Many references define **radial tunnel syndrome** as **pain only** (lateral forearm, 3–4 cm below the epicondyle) **without objective weakness or numbness**, and call the version with weakness PIN syndrome. Know both framings.',
        },
        {
          type: 'list',
          title: 'Blood supply',
          items: [
            '**Posterior interosseous artery** (from the common interosseous) runs with the PIN and supplies the deep extensors.',
            'The **anterior interosseous artery** pierces the interosseous membrane just above **pronator quadratus**, supplements the extensor compartment, and ends in the **dorsal carpal anastomosis**.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Radial nerve at the elbow: radial tunnel, supinator and the PIN.', identify: ['Radial nerve between brachialis and brachioradialis', 'PIN entering supinator at its proximal tendinous edge'] },
      ],
    },

    {
      id: 'retinaculum',
      title: 'Extensor retinaculum, compartments, De Quervain and ganglion',
      nodes: [
        {
          type: 'p',
          text:
            'The **extensor retinaculum** is a band-like thickening of deep fascia lying **obliquely** across the dorsal wrist: laterally to the **anterolateral border of the radius**, medially to the **pisiform and triquetrum**. Septa from its deep surface divide the space into **six compartments** containing the tendons and their synovial sheaths.',
        },
        { type: 'svg', title: 'The six dorsal compartments', svg: compSvg, caption: 'Schematic transverse view of the dorsal wrist. Knowing the compartments tells you which tendon is inflamed.' },
        {
          type: 'table',
          head: ['#', 'Contents', 'Landmark'],
          rows: [
            ['1', '**APL + EPB**', 'Over the **radial styloid**'],
            ['2', '**ECRL + ECRB**', 'Lateral to the dorsal tubercle'],
            ['3', '**EPL**', '**Medial to the dorsal (Lister) tubercle**'],
            ['4', '**ED + extensor indicis** (common sheath)', 'Middle of the dorsal radius'],
            ['5', '**EDM**', 'Over the **radioulnar joint**'],
            ['6', '**ECU**', '**Grooves the ulnar styloid**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'De Quervain tenosynovitis ("texting thumb")',
          items: [
            'Inflammation of **APL and EPB and their synovial sheath** in the **1st dorsal compartment**.',
            'Severe pain moving the thumb; **women more than men**.',
            'Pain is reproduced by **resisted thumb extension** or **adduction across the palm**.',
            '**Finkelstein test:** flex the thumb into the palm and **ulnar-deviate the wrist** → pain over the radial styloid.',
            { text: 'Classic patient: **new mother** repeatedly lifting an infant with her thumbs out; also repetitive phone or tool use.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Ganglion (synovial cyst of the wrist)',
          text:
            'A **non-tender cystic swelling**, most often on the **dorsum of the wrist**, about the size of a small grape. The thin wall holds **clear mucinous fluid**. **Wrist flexion enlarges it** and may make it painful. Despite the name, a ganglion has **nothing to do with nervous tissue**. It comes from a joint capsule or tendon sheath.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**EPL rupture** can follow a (often minimally displaced) **distal radius fracture**: the tendon frays as it turns around **Lister tubercle**. The patient can\'t lift the thumb off a table.',
            'Ganglions **transilluminate**. Volar wrist ganglions can compress the radial artery or the ulnar nerve in the Guyon canal.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Extensor retinaculum and the six compartments.', identify: ['Oblique retinaculum', 'Compartments 1–6 from lateral to medial', 'Dorsal tubercle separating compartments 2 and 3'] },
        { type: 'slide', n: 25, caption: 'De Quervain tenosynovitis of the first compartment.', identify: ['Inflamed APL and EPB sheath over the radial styloid'] },
        { type: 'slide', n: 24, caption: 'Dorsal wrist ganglion arising from the synovial sheaths.', identify: ['Cystic swelling', 'Synovial sheath origin'] },
      ],
    },

    {
      id: 'dorsum',
      title: 'Dorsum of the hand: skin, veins, arteries and the extensor expansion',
      nodes: [
        {
          type: 'table',
          title: 'Cutaneous innervation of the dorsum',
          head: ['Area', 'Nerve'],
          rows: [
            ['Lateral ⅔ of the dorsum + lateral 3½ digits', '**Superficial branch of the radial nerve**'],
            ['Medial ⅓ of the dorsum + medial 1½ digits', '**Dorsal branch of the ulnar nerve**'],
            ['**Nail beds** of the lateral 3½ digits (beyond the DIP)', '**Median nerve**'],
            ['**Nail beds** of the medial 1½ digits', '**Superficial branch of the ulnar nerve**'],
          ],
          caption: 'The dorsal nerves stop at the nail beds (DIP level). The palmar digital nerves wrap around to supply the dorsal fingertips.',
        },
        { type: 'slide', n: 26, caption: 'Cutaneous nerves of the dorsum of the hand.', identify: ['Superficial radial territory', 'Dorsal ulnar territory', 'Median and ulnar territories over the dorsal fingertips'] },
        {
          type: 'list',
          items: [
            '**Dorsal venous network:** dorsal digital veins → 3 dorsal metacarpal veins → a network **superficial to the extensor tendons**, proximal to the metacarpal heads. It drains into the **cephalic vein on the radial side** and the **basilic vein on the ulnar side**.',
            '**Dorsal carpal arch:** an anastomosis of the **radial, ulnar and anterior interosseous** arteries on the back of the carpus. It sends **dorsal metacarpal arteries** distally, deep to the extensor tendons.',
          ],
        },
        { type: 'heading', text: 'Extensor expansion (dorsal hood)' },
        {
          type: 'list',
          items: [
            'Triangular fibrous expansion over the **proximal phalanx**.',
            'The **extensor tendon** blends with its central axis; its **margins** are thickened by the **lumbrical and interosseous** tendons.',
            'Near the PIP it splits into a **middle (central) slip → base of the middle phalanx** and **two collateral slips** that converge on the **base of the distal phalanx**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Mallet (baseball) finger',
          text:
            'A ball or sudden force jams the **DIP into hyperflexion** while the extensor is tensed. This **avulses the tendon\'s attachment (the joined collateral slips) from the base of the distal phalanx**. The fingertip **droops** and can\'t be actively extended, though it can be passively straightened.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Boutonnière:** **central slip** rupture (dorsal PIP laceration or jam) → the lateral bands slip volar to the PIP axis → **PIP flexion + DIP hyperextension**.',
            '**Swan neck:** PIP hyperextension + DIP flexion (volar plate laxity, RA, chronic mallet).',
            '**Mallet:** splint the DIP in extension continuously for 6–8 weeks.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Extensor expansion with the central and collateral slips.', identify: ['Central slip to the middle phalanx', 'Collateral slips joining at the distal phalanx', 'Lumbrical and interosseous attachments to the hood'] },
        { type: 'slide', n: 30, caption: 'Mallet finger: avulsion of the extensor tendon at the distal phalanx.', identify: ['Drooped DIP', 'Ruptured or avulsed tendon at the distal phalanx base'] },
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
            '**Radial head somatic dysfunction:** pronation is coupled with a **posterior radial head**, supination with an **anterior radial head**. Repetitive pronation (tennis elbow) or a FOOSH commonly leaves a **posterior radial head**. Treat with muscle energy (supinate against the barrier) or articulatory technique.',
            'Lateral epicondylitis: counterstrain tender points of the wrist extensors and supinator, MFR of the forearm extensor fascia and interosseous membrane, plus treatment of **C5–C7** and the **upper thoracic** sympathetic levels.',
            'De Quervain: gentle MFR or soft tissue to the first compartment and thenar fascia; splinting and avoiding provocative activity. **Avoid direct forceful techniques over an acutely inflamed sheath.**',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which posterior-compartment muscle is supplied by the main radial nerve in the arm rather than by the posterior interosseous nerve?',
      choices: [
        { text: 'Extensor carpi ulnaris', why: 'PIN.' },
        { text: 'Extensor carpi radialis longus', why: 'Correct (brachioradialis too).' },
        { text: 'Extensor digitorum', why: 'PIN.' },
        { text: 'Extensor indicis', why: 'PIN.' },
        { text: 'Abductor pollicis longus', why: 'PIN.' },
      ],
      answer: 1,
      explanation: '**Brachioradialis and ECRL** are supplied by the radial nerve **in the arm**. ECRB is supplied in the cubital fossa (lecture). Everything else is PIN.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which muscle does NOT arise from the common extensor origin?',
      choices: [
        { text: 'Extensor carpi radialis brevis', why: 'Arises from the common extensor origin.' },
        { text: 'Extensor digitorum', why: 'Arises from the common extensor origin.' },
        { text: 'Extensor carpi radialis longus', why: 'Correct. Lower third of the lateral supracondylar ridge.' },
        { text: 'Extensor digiti minimi', why: 'Arises from the common extensor origin.' },
        { text: 'Extensor carpi ulnaris', why: 'Arises from the common extensor origin (+ ulna).' },
      ],
      answer: 2,
      explanation: 'Common extensor origin = **ECRB, ED, EDM, ECU**. ECRL and brachioradialis arise from the **supracondylar ridge**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Brachioradialis flexes the elbow most powerfully when the forearm is:',
      choices: [
        { text: 'Fully supinated', why: 'Biceps dominates here.' },
        { text: 'Fully pronated', why: 'Not its strongest position.' },
        { text: 'Semi-pronated (mid-prone)', why: 'Correct.' },
        { text: 'Hyperextended at the elbow', why: 'Not a flexion position.' },
        { text: 'In any position equally', why: 'That describes brachialis.' },
      ],
      answer: 2,
      explanation: 'Brachioradialis is strongest in **mid-prone** (the "beer-drinking" position) and rotates the forearm to mid-prone from either extreme.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'With the elbow fully extended, the prime mover for supination is:',
      choices: [
        { text: 'Biceps brachii', why: 'Strongest with the elbow flexed.' },
        { text: 'Supinator', why: 'Correct.' },
        { text: 'Brachioradialis', why: 'Only returns the forearm to mid-prone.' },
        { text: 'Anconeus', why: 'Assists extension.' },
        { text: 'APL', why: 'Thumb abductor.' },
      ],
      answer: 1,
      explanation: 'Lecture: when the elbow is **completely extended**, **supinator** is the prime mover of supination.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which tendon changes direction by hooking around the dorsal (Lister) tubercle of the radius?',
      choices: [
        { text: 'Extensor pollicis brevis', why: '1st compartment.' },
        { text: 'Abductor pollicis longus', why: '1st compartment.' },
        { text: 'Extensor pollicis longus', why: 'Correct (3rd compartment).' },
        { text: 'Extensor carpi radialis brevis', why: '2nd compartment, lateral to the tubercle.' },
        { text: 'Extensor indicis', why: '4th compartment.' },
      ],
      answer: 2,
      explanation: '**EPL** hooks around **Lister tubercle** in the 3rd compartment and inserts on the distal phalanx of the thumb.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What forms the medial boundary of the anatomical snuffbox?',
      choices: [
        { text: 'Abductor pollicis longus', why: 'Lateral boundary.' },
        { text: 'Extensor pollicis brevis', why: 'Lateral boundary.' },
        { text: 'Extensor pollicis longus', why: 'Correct.' },
        { text: 'Extensor carpi radialis longus', why: 'Deep to the box.' },
        { text: 'Radial styloid', why: 'Part of the bony floor.' },
      ],
      answer: 2,
      explanation: 'Snuffbox: **EPL medially**; **APL + EPB laterally**; radial artery on the floor; superficial radial nerve and cephalic vein in the roof.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which structure lies on the floor of the anatomical snuffbox?',
      choices: [
        { text: 'Cephalic vein', why: 'In the roof.' },
        { text: 'Superficial branch of the radial nerve', why: 'In the roof.' },
        { text: 'Radial artery', why: 'Correct.' },
        { text: 'Posterior interosseous nerve', why: 'Ends at the wrist joint deep in the compartment.' },
        { text: 'Ulnar artery', why: 'Medial wrist.' },
      ],
      answer: 2,
      explanation: '**Radial artery** = content of the floor. The bony floor = radial styloid, **scaphoid**, trapezium, base of the 1st metacarpal.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The first dorsal compartment beneath the extensor retinaculum contains:',
      choices: [
        { text: 'ECRL and ECRB', why: '2nd compartment.' },
        { text: 'APL and EPB', why: 'Correct. The De Quervain compartment.' },
        { text: 'EPL', why: '3rd compartment.' },
        { text: 'ED and EI', why: '4th compartment.' },
        { text: 'ECU', why: '6th compartment.' },
      ],
      answer: 1,
      explanation: 'Compartments 1–6: **APL/EPB**, ECRL/ECRB, EPL, ED/EI, EDM, ECU.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which tendon grooves the ulnar styloid in the sixth dorsal compartment?',
      choices: [
        { text: 'Extensor digiti minimi', why: '5th compartment, over the radioulnar joint.' },
        { text: 'Extensor carpi ulnaris', why: 'Correct.' },
        { text: 'Flexor carpi ulnaris', why: 'Volar (anterior) compartment.' },
        { text: 'Extensor indicis', why: '4th compartment.' },
        { text: 'Extensor pollicis longus', why: '3rd compartment.' },
      ],
      answer: 1,
      explanation: '6th compartment = **ECU**, grooving the ulnar styloid.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which nerve supplies the nail bed of the index finger?',
      choices: [
        { text: 'Superficial branch of the radial nerve', why: 'Stops at the DIP level.' },
        { text: 'Median nerve', why: 'Correct. Nail beds of the lateral 3½ digits.' },
        { text: 'Dorsal branch of the ulnar nerve', why: 'Medial dorsum.' },
        { text: 'Posterior interosseous nerve', why: 'Motor plus wrist joint.' },
        { text: 'Lateral antebrachial cutaneous nerve', why: 'Forearm.' },
      ],
      answer: 1,
      explanation: 'Dorsal radial and ulnar branches stop at the nail beds. **Nail beds of the lateral 3½ digits = median**; medial 1½ = superficial ulnar.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The middle (central) slip of the extensor expansion inserts into:',
      choices: [
        { text: 'Base of the proximal phalanx', why: 'Interossei attach here.' },
        { text: 'Base of the middle phalanx', why: 'Correct.' },
        { text: 'Base of the distal phalanx', why: 'The two collateral slips converge here.' },
        { text: 'Metacarpal head', why: 'Not an insertion.' },
        { text: 'Flexor sheath', why: 'Palmar.' },
      ],
      answer: 1,
      explanation: 'Near the PIP the expansion splits: **middle slip → middle phalanx**; **collateral slips → distal phalanx**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The brachioradialis reflex tests which nerve and reflex center?',
      choices: [
        { text: 'Musculocutaneous; C5–C6', why: 'That is the biceps reflex.' },
        { text: 'Radial; C5–C6', why: 'Correct.' },
        { text: 'Radial; C7–C8', why: 'Triceps (per the lecture).' },
        { text: 'Median; C6–C7', why: 'No median stretch reflex is tested here.' },
        { text: 'Ulnar; C8', why: 'Not this reflex.' },
      ],
      answer: 1,
      explanation: 'Brachioradialis reflex = **radial nerve, C5–C6**: tap above the radial styloid → elbow flexion and supination.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 46-year-old house painter has 2 months of lateral elbow pain that worsens when he grips a brush and rolls paint overhead. Vitals are normal. There is point tenderness just distal and anterior to the right lateral epicondyle; resisted wrist extension with the elbow extended reproduces the pain. Sensation and strength are normal. Microtears in which tendon are most likely?',
      choices: [
        { text: 'Extensor carpi radialis longus', why: 'Arises from the supracondylar ridge, not the common origin.' },
        { text: 'Extensor carpi radialis brevis', why: 'Correct. The tendon most commonly involved in lateral epicondylitis.' },
        { text: 'Brachioradialis', why: 'An elbow flexor from the supracondylar ridge.' },
        { text: 'Flexor carpi radialis', why: 'Medial (common flexor origin).' },
        { text: 'Anconeus', why: 'Posterolateral; not the classic tendon.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **lateral epicondylitis** involves the extensors at the lateral epicondyle, **most commonly ECRB**. Mechanism = **repeated forceful wrist extension with pronation**. It is common in **painters, plumbers, carpenters**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 32-year-old woman, 6 weeks postpartum, has severe pain at the radial side of her right wrist when lifting her baby. Vitals are normal. There is swelling and tenderness over the radial styloid. Pain is reproduced when she tucks her thumb into her palm, closes her fingers over it, and the examiner deviates the wrist ulnarly. Which structures are involved?',
      choices: [
        { text: 'ECRL and ECRB in the 2nd compartment', why: 'Intersection syndrome (more proximal dorsal forearm).' },
        { text: 'APL and EPB in the 1st compartment', why: 'Correct. De Quervain tenosynovitis.' },
        { text: 'EPL in the 3rd compartment', why: 'Lister tubercle; different test.' },
        { text: 'Radial artery in the snuffbox', why: 'Doesn\'t cause tenosynovitis.' },
        { text: 'Scaphoid bone', why: 'A fracture would follow trauma.' },
      ],
      answer: 1,
      explanation:
        'Positive **Finkelstein test** (thumb flexion + ulnar deviation) and tenderness over the radial styloid = **De Quervain tenosynovitis** of **APL and EPB** in the **1st dorsal compartment**. Women are affected more often; new mothers classically.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 21-year-old soccer goalkeeper fell on his outstretched right hand. Temperature 36.9 °C, BP 122/74 mm Hg, pulse 84/min. He has tenderness deep in the hollow between the EPL tendon and the APL/EPB tendons when the thumb is extended. Which bone forms part of the floor of this region and is the most likely fracture?',
      choices: [
        { text: 'Lunate', why: 'Central; most often dislocated, not fractured.' },
        { text: 'Scaphoid', why: 'Correct. Snuffbox tenderness after a FOOSH.' },
        { text: 'Hamate', why: 'Medial; golf/bat injuries.' },
        { text: 'Pisiform', why: 'Medial, in the FCU tendon.' },
        { text: 'Capitate', why: 'Not in the snuffbox floor.' },
      ],
      answer: 1,
      explanation:
        'The bony floor of the snuffbox = radial styloid, **scaphoid**, trapezium, base of the 1st metacarpal. Snuffbox tenderness after a FOOSH = **scaphoid fracture**, which risks proximal-pole AVN (see *Upper Limb Joints*).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 44-year-old woman had internal fixation of a radial neck fracture through a dorsal approach. Vitals are normal. Afterward she can\'t extend her thumb or straighten her fingers at the MCP joints. When she extends her wrist it is weak and drifts toward the thumb side. Sensation over the dorsal hand is normal. Why does the wrist deviate radially?',
      choices: [
        { text: 'FCR is overactive because the median nerve is irritated', why: 'FCR would flex, not extend.' },
        { text: 'ECRL (supplied by the radial nerve in the arm) still works while ECU (PIN) is paralyzed', why: 'Correct.' },
        { text: 'The superficial radial nerve supplies ECU', why: 'The superficial branch is sensory.' },
        { text: 'APL is intact and abducts the wrist', why: 'APL is PIN-supplied and paralyzed.' },
        { text: 'The ulnar nerve was injured', why: 'Sensation and ulnar muscles are normal.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **iatrogenic PIN severance** → loss of thumb and finger MCP extension, weak wrist extension **with radial deviation**. The radial carpal extensors (innervated before the PIN arises) work unopposed by the paralyzed **ECU**. The PIN has no cutaneous branches, so there is **no sensory loss**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 17-year-old basketball player jammed his right ring finger on a pass. Vitals are normal. The tip of the finger droops at the DIP joint; he can\'t actively straighten it, but the examiner can passively extend it fully. PIP motion is normal. What is the injury?',
      choices: [
        { text: 'Rupture of the central slip at the middle phalanx', why: 'That is boutonnière (PIP flexion, DIP hyperextension).' },
        { text: 'Avulsion of the extensor tendon from the base of the distal phalanx', why: 'Correct. Mallet (baseball) finger.' },
        { text: 'Avulsion of FDP from the distal phalanx', why: 'Jersey finger: can\'t *flex* the DIP.' },
        { text: 'Dislocation of the MCP joint', why: 'PIP and DIP motion would be different.' },
        { text: 'Stenosing tenosynovitis', why: 'Trigger finger: catching, no trauma.' },
      ],
      answer: 1,
      explanation:
        'Lecture: sudden forced **DIP hyperflexion** with a tensed extensor **avulses the extensor attachment from the base of the distal phalanx** (where the collateral slips insert) = **mallet finger**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 26-year-old pianist has a painless, rubbery 1.5-cm swelling on the back of her left wrist that grows when she flexes the wrist. Vitals are normal. It transilluminates, and aspiration yields clear, thick, jelly-like fluid. She asks if it is a "nerve tumor." What is the correct explanation?',
      choices: [
        { text: 'It is a benign tumor of the superficial radial nerve (neuroma)', why: 'Neuromas are solid and tender, without mucinous fluid.' },
        { text: 'It is a ganglion: a synovial cyst from a joint capsule or tendon sheath, unrelated to nervous tissue', why: 'Correct.' },
        { text: 'It is a schwannoma of the PIN', why: 'Solid nerve-sheath tumor.' },
        { text: 'It is a lipoma', why: 'Fatty, not fluid-filled, and doesn\'t change with wrist flexion.' },
        { text: 'It is De Quervain tenosynovitis', why: 'Tender over the radial styloid, not a cyst.' },
      ],
      answer: 1,
      explanation:
        'Lecture: a **ganglion** = non-tender **synovial cyst**, most often on the **dorsum of the wrist**, with **clear mucinous fluid**, enlarging with **wrist flexion**. It is **not related to nervous tissue**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 35-year-old construction worker has a deep laceration across the dorsal medial hand just distal to the wrist. Vitals are normal. Afterward the skin over the medial third of the back of the hand and the dorsal little finger is numb, but the skin over the little-finger nail bed feels normal. Grip and finger spread are normal. Which nerve was cut?',
      choices: [
        { text: 'Superficial branch of the ulnar nerve', why: 'Supplies the palmar medial digits and the nail bed, which is normal.' },
        { text: 'Dorsal branch of the ulnar nerve', why: 'Correct.' },
        { text: 'Superficial branch of the radial nerve', why: 'Lateral dorsum.' },
        { text: 'Deep branch of the ulnar nerve', why: 'Motor.' },
        { text: 'Median nerve', why: 'Lateral nail beds and palm.' },
      ],
      answer: 1,
      explanation:
        'Lecture: medial ⅓ of the dorsum + medial 1½ digits = **dorsal branch of the ulnar**. The dorsal nerves stop at the DIP. The **nail bed of the medial 1½ digits** is supplied by the **superficial branch of the ulnar** (palmar side), so it is spared.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 59-year-old man had an IV catheter placed in a vein on the radial side of the right wrist, in the hollow at the base of the thumb. BP 128/80 mm Hg. The next day he has burning and numbness over the dorsal lateral hand and the back of the thumb. Strength is normal. Which nerve was injured?',
      choices: [
        { text: 'Posterior interosseous nerve', why: 'Motor; deep.' },
        { text: 'Superficial branch of the radial nerve', why: 'Correct. Lies in the roof of the snuffbox with the cephalic vein.' },
        { text: 'Lateral antebrachial cutaneous nerve', why: 'Forearm skin, more proximal.' },
        { text: 'Median nerve palmar cutaneous branch', why: 'Palmar thenar skin.' },
        { text: 'Dorsal branch of the ulnar nerve', why: 'Medial dorsum.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the **cutaneous branches of the radial nerve and the cephalic vein** lie in the **roof of the snuffbox**. Cannulating the cephalic vein here can injure the **superficial radial nerve** (pure sensory) → dorsal lateral hand numbness.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 66-year-old woman had a minimally displaced distal radius fracture treated in a cast 7 weeks ago. Vitals are normal. Today she suddenly can\'t lift her thumb off the table, and the thumb IP joint can\'t be actively extended. There is a gap along the dorsal wrist just ulnar to a palpable bony prominence. Which tendon has ruptured?',
      choices: [
        { text: 'Extensor pollicis brevis', why: 'Extends the MCP; the IP would still extend via EPL.' },
        { text: 'Abductor pollicis longus', why: 'Abducts; doesn\'t extend the IP.' },
        { text: 'Extensor pollicis longus', why: 'Correct. Frays around Lister tubercle after distal radius fracture.' },
        { text: 'Extensor indicis', why: 'Index finger.' },
        { text: 'Extensor carpi radialis brevis', why: 'Wrist extensor.' },
      ],
      answer: 2,
      explanation:
        '**EPL** inserts on the thumb **distal phalanx** and **hooks around Lister tubercle** (lecture). After a distal radius fracture it can fray against callus or ischemic tendon there and rupture weeks later, so IP extension and "thumb lift" are lost.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c10',
      stem:
        'A 24-year-old cook cut the back of her left middle finger over the PIP joint. Vitals are normal. Two weeks later the PIP is held flexed while the DIP is hyperextended, and she can\'t actively extend the PIP. Which part of the extensor mechanism was divided?',
      choices: [
        { text: 'Collateral slips at the distal phalanx', why: 'Mallet finger (DIP droop).' },
        { text: 'Central (middle) slip at the base of the middle phalanx', why: 'Correct. Boutonnière deformity.' },
        { text: 'Lumbrical tendon', why: 'Wouldn\'t produce this pattern alone.' },
        { text: 'Intertendinous connection', why: 'Links ED tendons on the dorsum of the hand.' },
        { text: 'FDS tendon', why: 'A flexor; its loss wouldn\'t cause PIP flexion.' },
      ],
      answer: 1,
      explanation:
        'The **middle slip** inserts on the **middle phalanx** (lecture). If it is cut, PIP extension is lost and the lateral (collateral) bands slide volar to the PIP axis. They then **flex the PIP and hyperextend the DIP** = **boutonnière**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c11',
      stem:
        'A 38-year-old tennis player with chronic lateral elbow pain has restricted, painful forearm supination. Vitals are normal. On structural exam the right radial head is prominent posteriorly and resists anterior glide; pronation is free. Which statement describes this somatic dysfunction and an appropriate direct approach?',
      choices: [
        { text: 'Anterior radial head; treat by pronating the forearm against the barrier', why: 'An anterior radial head is coupled with supination and restricted pronation.' },
        { text: 'Posterior radial head; treat by supinating the forearm toward the barrier (muscle energy or articulatory)', why: 'Correct.' },
        { text: 'Posterior radial head; treat with HVLA into pronation', why: 'Pronation is the ease direction; a direct technique goes into supination.' },
        { text: 'Ulnar adduction dysfunction; treat with wrist flexion', why: 'Doesn\'t match the radial head findings.' },
        { text: 'No somatic dysfunction; OMT is not indicated', why: 'TART findings are present (restriction, asymmetry, tenderness).' },
      ],
      answer: 1,
      explanation:
        '**Pronation is coupled with posterior glide** of the radial head. A **posterior radial head** moves freely into pronation and is restricted in supination. **Direct** treatment engages the barrier: supinate (muscle energy with the patient pronating against resistance, or articulatory). Repetitive pronation in racquet sports favors this pattern.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
