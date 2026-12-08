// Source: ANATOMY/UE 09_Palm (with voiceover).pptx — Kamal Abouzaid, MD, PhD (24 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const interosseiSvg = `
<svg viewBox="0 0 700 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Palmar adduct, dorsal abduct">
<style>
.io-t{fill:var(--ink);font-size:13px;font-weight:700}
.io-s{fill:var(--muted);font-size:11px}
.io-f{fill:var(--fill2);stroke:var(--line);stroke-width:2}
</style>
<defs>
<marker id="io-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c3)"/></marker>
<marker id="io-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c5)"/></marker>
</defs>
<rect class="io-f" x="155" y="70" width="56" height="210" rx="26"/>
<rect class="io-f" x="265" y="40" width="56" height="240" rx="26"/>
<rect class="io-f" x="375" y="60" width="56" height="220" rx="26"/>
<rect class="io-f" x="485" y="110" width="50" height="170" rx="24"/>
<rect class="io-f" x="40" y="180" width="56" height="140" rx="26" transform="rotate(-25 68 250)"/>
<line x1="293" y1="20" x2="293" y2="300" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 5"/>
<text class="io-s" x="300" y="22">axis = middle finger</text>
<text class="io-t" x="183" y="300" text-anchor="middle">Index</text>
<text class="io-t" x="293" y="300" text-anchor="middle">Middle</text>
<text class="io-t" x="403" y="300" text-anchor="middle">Ring</text>
<text class="io-t" x="510" y="300" text-anchor="middle">Little</text>
<text class="io-t" x="60" y="336" text-anchor="middle">Thumb</text>

<!-- dorsal: away from axis -->
<line x1="155" y1="130" x2="118" y2="130" stroke="var(--c5)" stroke-width="5" marker-end="url(#io-o)"/>
<line x1="265" y1="110" x2="228" y2="110" stroke="var(--c5)" stroke-width="5" marker-end="url(#io-o)"/>
<line x1="321" y1="110" x2="358" y2="110" stroke="var(--c5)" stroke-width="5" marker-end="url(#io-o)"/>
<line x1="431" y1="130" x2="468" y2="130" stroke="var(--c5)" stroke-width="5" marker-end="url(#io-o)"/>
<text class="io-s" x="104" y="122" text-anchor="end">D1</text><text class="io-s" x="230" y="100">D2</text><text class="io-s" x="340" y="100">D3</text><text class="io-s" x="452" y="122">D4</text>

<!-- palmar: toward axis -->
<line x1="211" y1="210" x2="248" y2="210" stroke="var(--c3)" stroke-width="5" marker-end="url(#io-g)"/>
<line x1="375" y1="210" x2="338" y2="210" stroke="var(--c3)" stroke-width="5" marker-end="url(#io-g)"/>
<line x1="485" y1="230" x2="448" y2="230" stroke="var(--c3)" stroke-width="5" marker-end="url(#io-g)"/>
<text class="io-s" x="222" y="200">P1</text><text class="io-s" x="345" y="200">P2</text><text class="io-s" x="455" y="250">P3</text>

<rect x="570" y="80" width="14" height="14" fill="var(--c5)"/><text class="io-t" x="590" y="92">DAB</text>
<text class="io-s" x="570" y="110">Dorsal ABduct</text><text class="io-s" x="570" y="125">(4, bipennate)</text>
<rect x="570" y="180" width="14" height="14" fill="var(--c3)"/><text class="io-t" x="590" y="192">PAD</text>
<text class="io-s" x="570" y="210">Palmar ADduct</text><text class="io-s" x="570" y="225">(3, unipennate)</text>
<text class="io-s" x="20" y="362">Thumb and little finger have their own abductors (no dorsal interosseous).</text>
<text class="io-s" x="20" y="378">The thumb has adductor pollicis; the middle finger has no palmar interosseous.</text>
</svg>`

export default {
  summary: [
    '**Flexor retinaculum** spans the **scaphoid tubercle + trapezium ridge** (lateral) to the **pisiform + hook of hamate** (medial), turning the carpal groove into the **carpal tunnel**: **median nerve + 4 FDS + 4 FDP + FPL** (9 tendons; FCR runs in its own compartment). **Superficial** to it: PL tendon, **palmar cutaneous branches** of median and ulnar, **ulnar nerve and vessels (Guyon canal)**.',
    '**Carpal tunnel syndrome** (anything that shrinks the tunnel or swells its contents: pregnancy, hypothyroidism, overuse): **early sensory** symptoms in the lateral 3½ digits **with the palm spared**, then **late LOAF/thenar weakness** and an ape hand. **Guyon canal (handlebar) syndrome:** medial 1½ digits (palm spared) + intrinsic weakness ± claw.',
    'Median supplies **LOAF** (lateral 2 lumbricals, opponens, APB, FPB superficial head); the **deep branch of ulnar** supplies everything else intrinsic. **Lumbricals** arise from FDP tendons and **flex the MCPs and extend the IPs**. **PAD / DAB** relative to the middle finger.',
    '**Superficial palmar arch** = ulnar artery (± superficial palmar branch of radial). **Deep palmar arch** = radial artery (snuffbox → between heads of 1st dorsal interosseous → between heads of adductor pollicis) + deep ulnar. The **Allen test** checks each artery before radial cannulation, AV fistula or CABG harvest.',
    '**Dupuytren contracture** = fibrosis of the palmar aponeurosis (mostly ring and little fingers). **Trigger finger** = stenosing tenosynovitis with a nodule at the proximal transverse palmar crease. Palm infections spread along the **thenar and midpalmar spaces** and can reach the **space of Parona** in the forearm. **Pulp space** infection can cause bone necrosis.',
  ],

  sections: [
    {
      id: 'skin',
      title: 'Skin and cutaneous innervation',
      nodes: [
        {
          type: 'list',
          items: [
            'Palmar skin has **flexure creases** and **papillary ridges** (fingerprints) that improve grip.',
            '**Palmaris brevis** attaches to the dermis and steadies the ulnar side of the palm; elsewhere the skin is anchored to the palmar aponeurosis.',
            '**Median nerve** (palmar branch + palmar digital branches): **lateral ⅔ of the palm and lateral 3½ digits**.',
            '**Ulnar nerve** (palmar, superficial and palmar digital branches): **medial ⅓ of the palm and medial 1½ digits**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How a nerve supplies "½" a digit',
          text:
            'Each **common palmar digital nerve** runs to a web space and splits into two **proper palmar digital nerves**, one to each **adjacent side** of the neighboring fingers. The median nerve\'s third common digital nerve supplies the lateral side of the ring finger, and the ulnar nerve\'s supplies its medial side. So the **ring finger is split down the middle**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '"Split ring finger" sensory loss means a **peripheral nerve** lesion (median or ulnar). A **C8 root** lesion numbs the whole ring and little finger plus the medial forearm.',
        },
        { type: 'slide', n: 3, caption: 'Cutaneous innervation of the palm.', identify: ['Palmar cutaneous branch of median (lateral palm)', 'Ulnar palmar branch (medial palm)', 'Digital territories splitting the ring finger'] },
      ],
    },

    {
      id: 'carpal-tunnel',
      title: 'Carpal bones, flexor retinaculum and carpal tunnel',
      nodes: [
        {
          type: 'table',
          title: 'Carpal bones (lateral → medial)',
          head: ['Row', 'Bones', 'Landmarks'],
          rows: [
            ['Proximal', '**Scaphoid, lunate, triquetrum, pisiform**', 'Scaphoid tubercle on its palmar surface; pisiform = sesamoid in the FCU tendon'],
            ['Distal', '**Trapezium, trapezoid, capitate, hamate**', 'Trapezium tubercle, grooved medially by the FCR tendon; **hook of hamate grooved by the deep branch of the ulnar nerve**'],
          ],
          caption: 'The palmar carpal bones form a concavity, the **carpal groove**. The thumb has only two phalanges.',
        },
        {
          type: 'list',
          title: 'Flexor retinaculum (transverse carpal ligament)',
          items: [
            'Converts the carpal groove into the **carpal tunnel** (fibro-osseous).',
            'Proximal edge at the **distal, dominant wrist crease**.',
            'Attachments: **scaphoid tubercle + trapezium ridge** laterally; **pisiform + hook of hamate** medially.',
            'Prevents the flexor tendons **bowstringing** during grip.',
            'Two slips: a **lateral deep slip** making a separate tunnel for **FCR** on the trapezium, and a **medial superficial slip (palmar carpal ligament)** to the pisiform roofing the **ulnar (Guyon) canal**.',
          ],
        },
        {
          type: 'table',
          head: ['Superficial to the retinaculum', 'Through the carpal tunnel'],
          rows: [
            ['Palmar cutaneous branch of median n.', '**Median nerve**'],
            ['Tendon of palmaris longus', '**4 tendons of FDS**'],
            ['Palmar cutaneous branch of ulnar n.', '**4 tendons of FDP**'],
            ['Ulnar vessels', '**Tendon of FPL**'],
            ['Ulnar nerve', '**Ulnar bursa** (common sheath of FDS + FDP) and **radial bursa** (sheath of FPL)'],
          ],
          caption: 'FCR has its own synovial sheath and compartment, **outside** the carpal tunnel.',
        },
        { type: 'slide', n: 5, caption: 'Flexor retinaculum attachments and the carpal tunnel vs the ulnar canal.', identify: ['Scaphoid tubercle and trapezium (lateral)', 'Pisiform and hook of hamate (medial)', 'Guyon canal under the palmar carpal ligament'] },
        { type: 'slide', n: 6, caption: 'Cross-section of the carpal tunnel and its contents.', identify: ['Median nerve just under the retinaculum', 'FDS and FDP tendons in the ulnar bursa', 'FPL in the radial bursa', 'FCR in its own compartment'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Scaphoid** = most commonly fractured carpal bone (FOOSH). Look for **anatomical snuffbox tenderness**; the blood supply enters distally, so **proximal-pole AVN** and nonunion follow. Immobilize even if the first X-ray is negative.',
            '**Lunate** = most commonly **dislocated** carpal bone (anteriorly into the carpal tunnel) → acute CTS.',
            '**Hook of hamate** fracture (golf club, bat handle) → ulnar nerve deep branch irritation.',
          ],
        },
      ],
    },

    {
      id: 'aponeurosis',
      title: 'Palmar aponeurosis, fibrous sheaths and Dupuytren contracture',
      nodes: [
        {
          type: 'list',
          items: [
            '**Palmar aponeurosis:** triangular thickening of deep fascia protecting the tendons, vessels and nerves. The **apex** blends with the retinaculum and continues the **palmaris longus** tendon. The **base** divides into **4 slips** continuous with the fibrous digital sheaths; digital vessels and nerves and the lumbrical tendons emerge between the slips.',
            '**Fibrous digital sheaths:** deep fascia of the fingers + cruciate and palmar ligaments; run from the **MCPs to the distal phalanges** as **blind fibro-osseous tunnels** for the long flexor tendons and their synovial sheaths. They stop the tendons bowing.',
            '**Palmaris brevis:** small subcutaneous muscle over the hypothenar eminence; steadies the ulnar skin; **superficial branch of the ulnar nerve**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Dupuytren contracture',
          items: [
            'Gradual **thickening and fibrosis (diffuse fibromatosis) of the palmar aponeurosis** → progressive shortening, chiefly affecting the **4th and 5th digits**.',
            'Over years the fingers can be pulled into fixed flexion (fingertips touching the palm), crippling grasp.',
            'Exam: ask the patient to lay the hand **flat on a table** (tabletop test); palpate the nodular, thickened aponeurosis and its attachment to the skin.',
            'Cause poorly understood; treatment is usually **surgical removal of the palmar aponeurosis**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'Classic patient: **older man of Northern European descent** with **alcohol use, diabetes, smoking or epilepsy medication** use. It\'s painless. Associated with Peyronie disease and plantar fibromatosis (Ledderhose). Contrast with trigger finger (snapping, tender nodule, can still straighten) and ulnar claw (neurologic, MCP **hyper**extension).',
        },
        { type: 'slide', n: 8, caption: 'Dupuytren contracture of the ring and little fingers.', identify: ['Cords in the palmar aponeurosis', 'Fixed MCP flexion of the ring and little fingers'] },
      ],
    },

    {
      id: 'intrinsics',
      title: 'Intrinsic muscles of the hand',
      nodes: [
        {
          type: 'p',
          text:
            'The thumb is **rotated medially 90°**, so its movements happen in planes at right angles to the fingers. **Opposition** = flexion + medial rotation of the thumb across the palm.',
        },
        {
          type: 'table',
          title: 'Thumb muscles (lecture table)',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Abductor pollicis brevis**', 'Scaphoid, trapezium, flexor retinaculum', 'Base of thumb proximal phalanx (radial sesamoid)', '**Median** (recurrent branch)', 'CMC abduction'],
            ['**Flexor pollicis brevis**', 'Superficial head: retinaculum. Deep head: capitate, trapezium', 'Base of thumb proximal phalanx (radial sesamoid)', '**Superficial head median; deep head ulnar**', 'CMC flexion'],
            ['**Opponens pollicis**', 'Trapezium', '**Radial border of the 1st metacarpal**', '**Median**', 'CMC **opposition**'],
            ['**Adductor pollicis** (not a thenar muscle)', 'Transverse head: 3rd metacarpal. Oblique head: capitate, bases of 2nd–3rd metacarpals', 'Base of thumb proximal phalanx (ulnar sesamoid)', '**Ulnar** (deep branch)', 'CMC adduction; MCP flexion'],
          ],
          caption: 'All are C8–T1. The **thenar eminence** = APB, FPB, opponens pollicis, supplied by the **recurrent branch of the median nerve**.',
        },
        {
          type: 'table',
          title: 'Hypothenar muscles (lecture table)',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Opponens digiti minimi**', 'Hook of hamate, flexor retinaculum', '5th metacarpal (ulnar border)', 'Ulnar (C8, T1)', 'Draws the 5th metacarpal forward (opposition)'],
            ['**Flexor digiti minimi brevis**', 'Hook of hamate, flexor retinaculum', 'Base of 5th proximal phalanx', 'Ulnar', 'Flexes the little finger MCP'],
            ['**Abductor digiti minimi**', '**Pisiform**', 'Ulnar base of 5th proximal phalanx + dorsal expansion', 'Ulnar', 'Abducts and flexes the MCP; extends the PIP/DIP'],
            ['**Palmaris brevis**', 'Palmar aponeurosis (ulnar border)', 'Skin of the hypothenar eminence', 'Ulnar (superficial branch)', 'Tightens the skin (protective)'],
          ],
        },
        {
          type: 'table',
          title: 'Lumbricals and interossei',
          head: ['Muscle', 'Origin', 'Nerve', 'Action'],
          rows: [
            ['**Lumbricals 1–2** (unipennate)', 'FDP tendons of index and middle', '**Digital branches of median**', 'Via the extensor expansion: **flex MCPs, extend PIP and DIP**. Main muscles of **precision grip/writing**'],
            ['**Lumbricals 3–4** (bipennate)', 'FDP tendons of ring and little', '**Deep branch of ulnar**', 'Same'],
            ['**Palmar interossei** (3, unipennate)', '1st → medial side of index; 2nd, 3rd → lateral sides of ring and little', '**Deep branch of ulnar**', '**ADduct** toward the middle finger (**PAD**); help flex MCPs and extend IPs'],
            ['**Dorsal interossei** (4, bipennate)', '1st → lateral index; 2nd and 3rd → lateral and medial middle; 4th → medial ring', '**Deep branch of ulnar**', '**ABduct** away from the middle finger (**DAB**); help flex MCPs and extend IPs'],
          ],
          caption: 'Adduction and abduction of the digits are defined relative to the **middle finger**, not the body.',
        },
        { type: 'svg', title: 'PAD and DAB', svg: interosseiSvg, caption: 'Palmar view schematic. Arrows show where each interosseous pulls its finger.' },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '**LOAF** = the median nerve\'s hand muscles: **L**ateral 2 lumbricals, **O**pponens pollicis, **A**bductor pollicis brevis, **F**lexor pollicis brevis (superficial head). Everything else intrinsic is ulnar.',
            '**PAD & DAB** = Palmar ADduct, Dorsal ABduct.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Lumbricals are the only muscles that **arise from a tendon (FDP) and insert into another tendon (extensor expansion)**. When they contract they pull the FDP tendon distally (slackening it) while tightening the extensor expansion. That is how they can flex the MCP and extend the IPs at the same time: the "**intrinsic-plus**" position. Lose them (ulnar or median palsy) and you get the opposite: **MCP hyperextension + IP flexion = claw**.',
        },
        { type: 'slide', n: 12, caption: 'Lumbricals arising from the FDP tendons and inserting into the extensor expansions.', identify: ['Unipennate lateral lumbricals vs bipennate medial lumbricals', 'Insertion into the lateral side of the extensor expansion'] },
      ],
    },

    {
      id: 'arteries',
      title: 'Palmar arches and the Allen test',
      nodes: [
        {
          type: 'table',
          head: ['', 'Superficial palmar arch', 'Deep palmar arch'],
          rows: [
            ['Formed by', 'Continuation of the **ulnar artery** past the retinaculum; often incomplete; completed by the **superficial palmar branch of the radial**', '**Radial artery** + **deep branch of the ulnar artery**'],
            ['Level', 'Superficial in the palm', 'Deep, in the concavity with the **deep branch of the ulnar nerve**'],
            ['Branches', 'Palmar digital artery to the ulnar side of the little finger; **3 common palmar digital arteries** → proper digital arteries at the webs', '**3 palmar metacarpal arteries**, joining the common palmar digitals'],
          ],
        },
        {
          type: 'list',
          title: 'Radial artery in the hand',
          ordered: true,
          items: [
            'Crosses the **anatomical snuffbox** to the dorsum of the hand.',
            'Passes between the **two heads of the 1st dorsal interosseous**. Between it and adductor pollicis it gives the **radialis indicis** (index) and **princeps pollicis** (splits into two palmar digital arteries at the head of the 1st metacarpal).',
            'Passes between the **two heads of adductor pollicis** into the palm to form the **deep palmar arch**.',
          ],
        },
        {
          type: 'list',
          title: 'Allen test (lecture)',
          ordered: true,
          items: [
            'Occlude **both** the radial and ulnar arteries at the wrist with direct pressure.',
            'Patient opens and closes the hand until the palm **blanches**, then opens it.',
            'Release the **ulnar** artery while still occluding the radial; the palm should turn **pink**.',
            'Repeat, releasing the **radial** and occluding the ulnar.',
            'If the palm **doesn\'t pink up**, the **released artery is occluded**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          text:
            'Why it matters: before **radial arterial lines/ABGs**, **AV fistula creation** for dialysis, and **radial artery harvest for CABG**, you need to know the ulnar artery alone can perfuse the hand through the arches.',
        },
        { type: 'slide', n: 16, caption: 'Radial artery entering the palm and forming the deep palmar arch.', identify: ['Radial artery between the heads of the 1st dorsal interosseous', 'Princeps pollicis and radialis indicis', 'Deep palmar arch and palmar metacarpal arteries'] },
        { type: 'slide', n: 17, caption: 'Allen test.', identify: ['Both arteries occluded → palm blanches', 'Ulnar released → refill through the arches'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Median and ulnar nerves in the hand',
      nodes: [
        {
          type: 'table',
          head: ['', 'Ulnar nerve', 'Median nerve'],
          rows: [
            ['Entry', 'Superficial to the retinaculum, **medial to the ulnar artery**, through the **Guyon canal**', '**Through the carpal tunnel**'],
            ['Branches', '**Superficial branch:** palmaris brevis + digital nerves to the medial 1½ fingers. **Deep branch:** grooves the **distal border of the hook of hamate**, arches with the deep palmar arch; motor to **hypothenar muscles, medial 2 lumbricals, all interossei, adductor pollicis**', '**Recurrent branch** curls around the distal edge of the retinaculum to the **thenar muscles**. Then **2 palmar digital nerves**: **lateral 2 lumbricals** + palmar skin of the **lateral 3½ fingers** (incl. dorsal skin over the terminal phalanges)'],
          ],
        },
        {
          type: 'table',
          title: 'Entrapment and injury at the wrist and palm',
          head: ['Lesion', 'Sensory', 'Motor', 'Clues'],
          rows: [
            ['**Carpal tunnel syndrome**', '**Early:** paresthesia → numbness in the lateral 3½ digits. **Palm spared**', '**Late:** LOAF weakness, **thenar wasting**, can\'t oppose (**ape hand**)', 'Causes: anything shrinking the tunnel or swelling its 9 tendons/coverings; **overuse**; **fluid retention (pregnancy, hypothyroidism)**. Treat the cause → **surgical division of the retinaculum** if no improvement'],
            ['**Guyon (ulnar) canal syndrome**', '**Early:** medial 1½ digits. **Palm spared**', 'Ulnar intrinsics weak: hypothenar wasting, **guttering of interosseous spaces**, ± **claw** of 4th–5th', 'Compression between **pisiform and hook of hamate**; **handlebar neuropathy** (cyclists)'],
            ['**Recurrent branch of median** (cut in the proximal palm)', '**None**', '**Thenar paralysis** → no opposition', 'Superficial laceration over the thenar eminence'],
            ['**Deep branch of ulnar**', '**None** (superficial branch intact)', 'Interossei, adductor pollicis, medial lumbricals ± hypothenar (spared if the lesion is beyond their branches)', 'Hook of hamate fracture, ganglion, penetrating wound'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the palm is spared in CTS and Guyon canal syndrome',
          text:
            'The **palmar cutaneous branches** of both the median and ulnar nerves leave **in the forearm** and pass **superficial to the flexor retinaculum**. Neither the carpal tunnel nor the Guyon canal touches them, so **palm sensation stays normal**. Palm numbness means the lesion is **proximal** (e.g., pronator syndrome, cubital tunnel).',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'CTS provocative tests: **Tinel** (tapping over the carpal tunnel) and **Phalen** (sustained wrist flexion). Nocturnal symptoms; shaking the hand ("flick sign") relieves them.',
            'Other CTS associations: **rheumatoid arthritis, diabetes, acromegaly, amyloidosis (dialysis), lunate dislocation**.',
            'The **recurrent branch** is the "**million-dollar nerve**". A small cut over the thenar eminence can disable opposition.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Carpal tunnel syndrome: sensory territory with palm sparing, thenar wasting, ape hand.', identify: ['Lateral 3½ digit sensory area', 'Palmar cutaneous branch territory spared', 'Thenar wasting'] },
        { type: 'slide', n: 19, caption: 'Ulnar (Guyon) canal syndrome and handlebar neuropathy.', identify: ['Ulnar nerve between pisiform and hook of hamate', 'Medial 1½ digit sensory area with palm spared'] },
      ],
    },

    {
      id: 'spaces',
      title: 'Palmar spaces, flexor tendons and trigger finger',
      nodes: [
        {
          type: 'list',
          title: 'Palmar spaces',
          items: [
            'Septa dip from each edge of the palmar aponeurosis. The **ulnar-side septum** goes to the **5th metacarpal**; medial to it is the **hypothenar space**.',
            'The **radial-side septum** runs obliquely to the **3rd metacarpal**, separating the **thenar space** from the **midpalmar space**.',
            'These spaces control the **spread of pus** in hand infections. An untreated midpalmar infection can track proximally **through the carpal tunnel into the forearm, anterior to pronator quadratus (space of Parona)**.',
            '**Web spaces** lie between the bases of the proximal phalanges.',
            '**Pulp spaces** (fingertips): fat divided into compartments by fibrous septa, closed proximally where the skin of the distal crease adheres. **Infection can occlude the terminal digital vessels → necrosis of the distal phalanx.**',
          ],
        },
        {
          type: 'list',
          title: 'Long flexor tendons',
          items: [
            'FDS enters the fibrous sheath **superficial to FDP**, splits into two slips that spiral around FDP and meet deep to it.',
            'In the fibrous sheath both tendons share a **common synovial sheath**; the thumb has only **FPL** in its sheath.',
            'Each tendon gets blood through synovial folds, the **vincula (short and long)**.',
            'The synovial sheaths of the **thumb and little finger are continuous with the carpal-tunnel sheaths** (radial and ulnar bursae).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Because the thumb (radial bursa) and little finger (ulnar bursa) sheaths run up into the wrist, tenosynovitis there spreads into the palm and forearm. If the two bursae connect, a **"horseshoe abscess"** forms. Index, middle and ring sheaths are closed proximally at the MCP level.',
            '**Kanavel signs** of flexor tenosynovitis: finger held flexed, fusiform swelling, tenderness along the sheath, **pain on passive extension**. This is a surgical emergency.',
            'A **felon** (pulp space abscess) needs drainage to prevent distal phalanx osteomyelitis/necrosis.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Trigger finger (stenosing tenosynovitis)',
          items: [
            '**Inflammation and fibrosis of the flexor tendon sheath** narrow the space around the tendon.',
            'A finger catches in flexion, then **straightens with a snap** (active or passive extension); severe cases lock.',
            'A **nodule** is usually palpable at the **proximal transverse palmar crease**.',
            { text: 'The catching happens at the **A1 pulley** over the MCP head. More common in **diabetes** and rheumatoid arthritis. Treated with splinting, steroid injection or A1 release.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 22, caption: 'Palmar spaces: thenar, midpalmar and hypothenar, and the pulp space.', identify: ['Oblique septum to the 3rd metacarpal', 'Midpalmar space deep to the flexor tendons', 'Pulp space septa'] },
        { type: 'slide', n: 24, caption: 'Trigger finger: nodule on the flexor tendon catching at the sheath.', identify: ['Finger locked in flexion', 'Tendon nodule proximal to the sheath entrance'] },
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
            '**Carpal tunnel MFR / "carpal tunnel release" technique:** the physician spreads the thenar and hypothenar eminences apart (widening the retinaculum) with the wrist extended, holding at the barrier until release. Used in conservative CTS care with splinting.',
            'Treat **along the whole nerve**: cervical SD at **C5–T1**, **thoracic inlet/first rib**, elbow and radial head, and **carpal bone SD**. Proximal problems make distal entrapment worse (**double crush**).',
            'For edema-related CTS (pregnancy), **lymphatic techniques** (thoracic inlet first, then the arm) reduce fluid in the tunnel.',
            '**Upper thoracic (T2–T7) sympathetic** treatment for hand vasomotor or sudomotor changes.',
            'Refer for surgery: **thenar atrophy, constant numbness or progressive weakness**. Acute fractures and infections are contraindications to local OMT.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The flexor retinaculum attaches laterally to which bones?',
      choices: [
        { text: 'Pisiform and hook of hamate', why: 'Medial attachments.' },
        { text: 'Tubercle of the scaphoid and ridge of the trapezium', why: 'Correct.' },
        { text: 'Lunate and capitate', why: 'Floor of the carpal groove, not retinaculum attachments.' },
        { text: 'Radial styloid and trapezoid', why: 'Not retinaculum attachments.' },
        { text: 'Triquetrum and pisiform', why: 'The pisiform is medial; the triquetrum isn\'t an attachment.' },
      ],
      answer: 1,
      explanation: 'Retinaculum: **scaphoid tubercle + trapezium ridge (lateral)**; **pisiform + hook of hamate (medial)**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which structure passes SUPERFICIAL to the flexor retinaculum?',
      choices: [
        { text: 'Median nerve', why: 'Deep, in the carpal tunnel.' },
        { text: 'Tendon of flexor pollicis longus', why: 'In the carpal tunnel.' },
        { text: 'Ulnar nerve', why: 'Correct. With the ulnar vessels in the Guyon canal.' },
        { text: 'Tendons of FDP', why: 'In the carpal tunnel.' },
        { text: 'Tendon of FCR', why: 'Deep to the retinaculum, in its own compartment.' },
      ],
      answer: 2,
      explanation: 'Superficial: **palmar cutaneous branches (median and ulnar), palmaris longus, ulnar vessels, ulnar nerve**. Deep (carpal tunnel): median nerve + 9 tendons.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structures pass through the carpal tunnel?',
      choices: [
        { text: 'Median nerve, 4 FDS, 4 FDP, FPL', why: 'Correct.' },
        { text: 'Median nerve, 4 FDS, 4 FDP, FPL, FCR', why: 'FCR is outside, in its own compartment.' },
        { text: 'Median and ulnar nerves with 9 tendons', why: 'The ulnar nerve is in the Guyon canal.' },
        { text: 'Median nerve, FDS, FDP, palmaris longus', why: 'PL is superficial.' },
        { text: 'Median nerve, radial artery, 9 tendons', why: 'The radial artery goes through the snuffbox.' },
      ],
      answer: 0,
      explanation: 'Carpal tunnel: **median nerve + 4 FDS + 4 FDP + 1 FPL** (with ulnar and radial bursae).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The recurrent branch of the median nerve supplies which muscles?',
      choices: [
        { text: 'Lateral two lumbricals', why: 'Supplied by the palmar digital branches.' },
        { text: 'Thenar muscles (APB, FPB, opponens pollicis)', why: 'Correct.' },
        { text: 'Adductor pollicis', why: 'Deep branch of ulnar.' },
        { text: 'Hypothenar muscles', why: 'Ulnar.' },
        { text: 'First dorsal interosseous', why: 'Deep branch of ulnar.' },
      ],
      answer: 1,
      explanation: 'The **recurrent branch** curls around the distal edge of the retinaculum to the **thenar muscles** (FPB deep head is ulnar per the lecture table).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What is the action of the lumbrical muscles?',
      choices: [
        { text: 'Flex the MCP and IP joints', why: 'They extend the IP joints.' },
        { text: 'Flex the MCP joints and extend the IP joints', why: 'Correct. Via the extensor expansion.' },
        { text: 'Extend the MCP and flex the IP joints', why: 'That is the claw posture caused by their loss.' },
        { text: 'Abduct the fingers', why: 'Dorsal interossei.' },
        { text: 'Adduct the fingers', why: 'Palmar interossei.' },
      ],
      answer: 1,
      explanation: 'Lumbricals arise from FDP tendons and insert into the **extensor expansion** → **flex MCPs, extend PIP/DIP** (precision grip).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The 3rd and 4th lumbricals are innervated by:',
      choices: [
        { text: 'Digital branches of the median nerve', why: 'These supply lumbricals 1–2.' },
        { text: 'Deep branch of the ulnar nerve', why: 'Correct.' },
        { text: 'Superficial branch of the ulnar nerve', why: 'Supplies palmaris brevis + skin.' },
        { text: 'Recurrent branch of the median nerve', why: 'Thenar muscles.' },
        { text: 'Anterior interosseous nerve', why: 'FPL, lateral FDP, PQ.' },
      ],
      answer: 1,
      explanation: 'Lumbricals 1–2 (unipennate) = **median digital branches**; 3–4 (bipennate) = **deep branch of ulnar**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The palmar interossei:',
      choices: [
        { text: 'Abduct the fingers away from the middle finger', why: 'Dorsal interossei (DAB).' },
        { text: 'Adduct the fingers toward the middle finger', why: 'Correct (PAD).' },
        { text: 'Are four bipennate muscles', why: 'That describes the dorsal interossei.' },
        { text: 'Include one to the middle finger', why: 'The middle finger has no palmar interosseous.' },
        { text: 'Are supplied by the median nerve', why: 'Deep branch of ulnar.' },
      ],
      answer: 1,
      explanation: '**Palmar interossei (3, unipennate) ADduct** toward the middle finger; deep branch of ulnar.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which dorsal interossei insert on both sides of the middle finger?',
      choices: [
        { text: '1st and 2nd', why: 'The 1st goes to the lateral index.' },
        { text: '2nd and 3rd', why: 'Correct.' },
        { text: '3rd and 4th', why: 'The 4th goes to the medial ring finger.' },
        { text: '1st and 4th', why: 'Index and ring.' },
        { text: 'None; the middle finger has its own abductor', why: 'Only the thumb and little finger have their own abductors.' },
      ],
      answer: 1,
      explanation: 'Dorsal interossei: **1st → lateral index; 2nd and 3rd → lateral and medial middle; 4th → medial ring**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The superficial palmar arch is formed mainly by which artery?',
      choices: [
        { text: 'Radial artery', why: 'Mainly forms the deep arch.' },
        { text: 'Ulnar artery', why: 'Correct. Often completed by the superficial palmar branch of the radial.' },
        { text: 'Anterior interosseous artery', why: 'Ends at the wrist.' },
        { text: 'Princeps pollicis', why: 'A radial branch to the thumb.' },
        { text: 'Deep branch of the ulnar artery', why: 'Helps form the deep arch.' },
      ],
      answer: 1,
      explanation: '**Superficial arch** = continuation of the **ulnar** artery; **deep arch** = **radial** + deep ulnar.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The radial artery enters the palm to form the deep palmar arch by passing between the two heads of which muscle?',
      choices: [
        { text: 'Opponens pollicis', why: 'Single origin from the trapezium.' },
        { text: 'Adductor pollicis', why: 'Correct (after passing between the heads of the 1st dorsal interosseous).' },
        { text: 'Flexor pollicis brevis', why: 'The radial artery passes dorsal to the thenar muscles.' },
        { text: 'Abductor pollicis brevis', why: 'Not on the artery\'s path.' },
        { text: 'Pronator quadratus', why: 'In the forearm.' },
      ],
      answer: 1,
      explanation: 'Snuffbox → **between the heads of the 1st dorsal interosseous** → **between the heads of adductor pollicis** → deep palmar arch.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The distal border of the hook of the hamate is grooved by which structure?',
      choices: [
        { text: 'Median nerve', why: 'In the carpal tunnel.' },
        { text: 'Superficial branch of the ulnar nerve', why: 'Stays superficial.' },
        { text: 'Deep branch of the ulnar nerve', why: 'Correct.' },
        { text: 'FCR tendon', why: 'Grooves the trapezium.' },
        { text: 'Ulnar artery', why: 'Passes lateral to the pisiform in the Guyon canal.' },
      ],
      answer: 2,
      explanation: 'The **deep branch of the ulnar nerve** grooves the hook of hamate, then arches with the deep palmar arch. Hook fractures can injure it.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'According to the lecture table, how is flexor pollicis brevis innervated?',
      choices: [
        { text: 'Entirely by the recurrent branch of the median nerve', why: 'Only its superficial head.' },
        { text: 'Superficial head by the median nerve; deep head by the ulnar nerve', why: 'Correct.' },
        { text: 'Entirely by the deep branch of the ulnar nerve', why: 'Only the deep head.' },
        { text: 'By the anterior interosseous nerve', why: 'AIN supplies FPL, not FPB.' },
        { text: 'By the radial nerve', why: 'The radial nerve has no motor supply in the palm.' },
      ],
      answer: 1,
      explanation: 'FPB: **superficial head = median**, **deep head = ulnar**. This dual supply is why thumb flexion is partly kept in median palsy.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 31-year-old woman at 34 weeks\' gestation has 4 weeks of tingling in the right thumb, index and middle fingers that wakes her at night. BP 122/76 mm Hg, pulse 88/min, with 2+ bilateral ankle edema. Tinel sign at the wrist and Phalen test are positive. Sensation over the thenar eminence and lateral palm is normal. Why is the palm spared?',
      choices: [
        { text: 'The palm is supplied by the radial nerve', why: 'The radial nerve supplies the dorsal hand.' },
        { text: 'The palmar cutaneous branch of the median nerve arises proximal to the retinaculum and passes superficial to it', why: 'Correct.' },
        { text: 'The recurrent branch carries palm sensation', why: 'The recurrent branch is motor to the thenar muscles.' },
        { text: 'Edema compresses only motor fibers', why: 'Sensory symptoms come first in CTS.' },
        { text: 'The ulnar nerve supplies the whole palm', why: 'The ulnar supplies only the medial ⅓.' },
      ],
      answer: 1,
      explanation:
        'Pregnancy → **fluid retention** in the tunnel → median compression (lecture). **Sensory symptoms come first** in the lateral 3½ digits. The **palmar cutaneous branch** leaves in the forearm and passes **superficial** to the retinaculum, so the palm is spared.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old woman with untreated hypothyroidism has years of numb fingers and now trouble buttoning her blouse. TSH is elevated. Pulse 58/min, BP 136/88 mm Hg. The thenar eminence is visibly flattened. Which test is most likely to show weakness?',
      choices: [
        { text: 'Adducting the thumb against the index finger', why: 'Adductor pollicis is ulnar.' },
        { text: 'Abducting the thumb perpendicular to the palm against resistance', why: 'Correct. Abductor pollicis brevis (median, recurrent branch).' },
        { text: 'Spreading the fingers apart', why: 'Dorsal interossei are ulnar.' },
        { text: 'Flexing the DIP of the index finger', why: 'FDP via AIN, which arises in the forearm.' },
        { text: 'Extending the wrist', why: 'Radial nerve.' },
      ],
      answer: 1,
      explanation:
        'Advanced CTS (hypothyroidism → fluid/mucopolysaccharide deposition) → **late motor signs**: **LOAF** weakness and **thenar wasting**. APB abduction is the most sensitive thenar test.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 44-year-old competitive cyclist rides 300 miles a week leaning on drop handlebars. Vitals are normal. He has tingling in the right little finger and medial half of the ring finger and weakness spreading his fingers. Sensation over the medial palm and dorsal medial hand is normal. FCU and ring/little-finger DIP flexion are strong. Where is the lesion?',
      choices: [
        { text: 'Cubital tunnel at the elbow', why: 'This would also numb the dorsal medial hand (dorsal cutaneous branch) and could weaken FCU/FDP.' },
        { text: 'Guyon (ulnar) canal at the wrist', why: 'Correct. Handlebar neuropathy.' },
        { text: 'C8 nerve root', why: 'This would also numb the medial forearm and weaken median C8 muscles.' },
        { text: 'Carpal tunnel', why: 'Median territory.' },
        { text: 'Arcade of Struthers', why: 'Proximal; would affect FCU, FDP and the dorsal branch.' },
      ],
      answer: 1,
      explanation:
        'Lecture: compression between the **pisiform and hook of hamate** → **handlebar neuropathy**. Sensory loss in the **medial 1½ digits with the palm and dorsal hand spared** (palmar and dorsal cutaneous branches leave in the forearm), plus intrinsic weakness. FCU and FDP are spared because their branches are proximal.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 27-year-old chef cut the base of his left thenar eminence just distal to the wrist crease with a paring knife. BP 120/78 mm Hg. Afterward he can\'t bring his thumb across the palm to touch the little finger. Sensation of all fingers and the palm is normal, and the long flexors work. Which nerve was injured?',
      choices: [
        { text: 'Median nerve proximal to the carpal tunnel', why: 'Would also numb the lateral 3½ digits.' },
        { text: 'Recurrent branch of the median nerve', why: 'Correct. Pure motor to the thenar muscles.' },
        { text: 'Deep branch of the ulnar nerve', why: 'This affects adduction and interossei, not opposition.' },
        { text: 'Superficial branch of the radial nerve', why: 'Sensory to the dorsal hand.' },
        { text: 'Anterior interosseous nerve', why: 'Arises in the forearm; FPL/FDP/PQ.' },
      ],
      answer: 1,
      explanation:
        'Just distal to the tunnel, the **recurrent branch** curls proximally around the retinaculum to the thenar muscles. It is superficial and easily cut ("million-dollar nerve"). Result: **loss of opposition without sensory loss**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 66-year-old man with three-vessel coronary disease is being evaluated for CABG using a left radial artery graft. BP 138/82 mm Hg, pulse 70/min. In the Allen test, both arteries are occluded and the hand blanches. When ulnar pressure is released (radial still occluded), the palm stays white for 15 seconds. When radial pressure is released instead, the palm flushes in 3 seconds. What is the correct interpretation?',
      choices: [
        { text: 'Radial artery occlusion; harvest is safe', why: 'Releasing the radial artery restored color, so the radial is patent.' },
        { text: 'Ulnar artery occlusion or inadequate arch; harvesting the radial could make the hand ischemic', why: 'Correct.' },
        { text: 'Normal test; the arches are complete', why: 'A normal test pinks up within ~5–7 s after releasing either artery.' },
        { text: 'Deep palmar arch is absent but the superficial arch is complete', why: 'The test can\'t tell the two arches apart this way.' },
        { text: 'Positive Allen test means the radial can be used for an AV fistula', why: 'The released ulnar didn\'t perfuse the hand, so the hand depends on the radial.' },
      ],
      answer: 1,
      explanation:
        'Lecture: if the palm **doesn\'t turn pink**, the **released artery is occluded**. Here the **ulnar** failed, so the hand depends on the radial. Harvesting it (or cannulating it) risks hand ischemia. That is exactly why the test is done before CABG harvest or an AV fistula.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 67-year-old man of Norwegian descent who drinks 4 beers a day has had slowly progressive bending of the right ring and little fingers over 5 years. It is painless. BP 144/86 mm Hg, pulse 74/min. Firm cords and nodules are palpable in the palm, attached to the skin. He can\'t lay his palm flat on the table. Sensation and intrinsic strength are normal. What is the pathology?',
      choices: [
        { text: 'Stenosing tenosynovitis of the flexor sheath', why: 'Trigger finger snaps and catches; it doesn\'t cause fixed flexion with palmar cords.' },
        { text: 'Fibrosis and shortening of the palmar aponeurosis', why: 'Correct. Dupuytren contracture.' },
        { text: 'Ulnar nerve compression causing claw hand', why: 'Sensation and intrinsics are normal, and claw causes MCP hyperextension.' },
        { text: 'Ischemic necrosis of forearm flexors', why: 'Volkmann follows trauma and affects all fingers and the wrist.' },
        { text: 'Rupture of the FDS tendons', why: 'This causes loss of flexion, not contracture.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **Dupuytren contracture** = gradual **fibrosis of the palmar aponeurosis**, chiefly the **4th and 5th digits**. Positive **tabletop test**; nodules fixed to the skin; treated surgically. Risk factors (beyond lecture): Northern European ancestry, alcohol, diabetes, smoking.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 54-year-old woman with type 2 diabetes (HbA1c 8.4%) says her right middle finger "gets stuck" when she makes a fist in the morning, then pops straight with a painful click. BP 132/80 mm Hg. A tender nodule moves with the tendon at the level of the proximal transverse palmar crease. Which mechanism best explains her symptoms?',
      choices: [
        { text: 'Thickening of the palmar aponeurosis', why: 'Dupuytren: no snapping, painless.' },
        { text: 'Inflammation and fibrosis narrowing the flexor tendon sheath', why: 'Correct. Stenosing tenosynovitis (trigger finger).' },
        { text: 'Median nerve compression in the carpal tunnel', why: 'Sensory, not mechanical catching.' },
        { text: 'Rupture of the vincula', why: 'This would disrupt tendon blood supply, not cause catching.' },
        { text: 'Infection of the pulp space', why: 'Felon: fingertip pain and swelling.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **trigger finger** = inflammation and fibrosis of the **flexor tendon sheath** narrowing the space around the tendon. The finger catches in flexion and **straightens with a snap**, with a **nodule at the proximal transverse palmar crease** (A1 pulley). Diabetes is a common risk factor.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 39-year-old man with a deep puncture wound in the center of the palm 10 days ago didn\'t seek care. Temperature 38.9 °C, pulse 112/min, BP 118/70 mm Hg. The palm is swollen with loss of its concavity, and now there is swelling and tenderness on the front of the distal forearm just above the wrist. Which pathway explains the spread?',
      choices: [
        { text: 'Along the thenar space into the thumb web', why: 'Doesn\'t explain spread into the forearm.' },
        { text: 'From the midpalmar space through the carpal tunnel to the space anterior to pronator quadratus (Parona)', why: 'Correct.' },
        { text: 'Along the cephalic vein lymphatics to the infraclavicular nodes', why: 'That is lymphangitic spread, not a forearm abscess.' },
        { text: 'Through the Guyon canal to the posterior compartment', why: 'The posterior compartment isn\'t reached this way.' },
        { text: 'Along the hypothenar space to the dorsum', why: 'The hypothenar space is closed off by the septum to the 5th metacarpal.' },
      ],
      answer: 1,
      explanation:
        'Lecture: untreated infection can spread **from the midpalmar space through the carpal tunnel into the forearm, anterior to pronator quadratus (space of Parona)**. The midpalmar space sits deep to the flexor tendons under the center of the palm.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 25-year-old woman pricked the tip of her index finger on a rose thorn 4 days ago. Temperature 37.9 °C. The fingertip pad is tense, red and throbbing, with severe pain; the swelling stops at the distal flexion crease. Without drainage, what complication is the specific concern?',
      choices: [
        { text: 'Spread into the carpal tunnel', why: 'The pulp space is closed proximally at the distal crease.' },
        { text: 'Necrosis of the distal phalanx from occlusion of the terminal digital vessels', why: 'Correct.' },
        { text: 'Dupuytren contracture', why: 'Not infectious.' },
        { text: 'Median nerve compression', why: 'The digital nerves are local; the median trunk isn\'t affected.' },
        { text: 'Rupture of the FDS tendon', why: 'FDS inserts on the middle phalanx, outside the pulp.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **pulp spaces** are fat compartments divided by fibrous septa and **sealed at the distal crease**. Pressure from infection can **occlude the terminal digital vessels** → **bone necrosis**. A felon needs drainage.',
      omm: false,
    },
    {
      id: 'c10',
      stem:
        'A 36-year-old office worker has mild carpal tunnel syndrome (nocturnal paresthesias, normal strength, no atrophy) and wants to avoid surgery. Vitals are normal. Structural exam: restricted right wrist extension, decreased carpal mobility, hypertonic right scalenes with a restricted first rib, and C6–C7 somatic dysfunction. Which management plan is most appropriate?',
      choices: [
        { text: 'Immediate surgical release of the flexor retinaculum', why: 'Surgery is for failed conservative care or motor loss.' },
        { text: 'Night splinting in neutral + OMT including carpal tunnel MFR (spreading the retinaculum) and treatment of the cervical spine and thoracic inlet', why: 'Correct.' },
        { text: 'HVLA to the wrist with the joint in maximal flexion', why: 'Wrist flexion raises tunnel pressure (that is what Phalen does).' },
        { text: 'Rib raising at T10–L2 only', why: 'Wrong segmental level for the upper extremity.' },
        { text: 'No treatment; mild CTS never progresses', why: 'It can progress to motor loss.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **treat the cause first**, with surgery if there is no improvement. Osteopathic conservative care: **neutral night splint**, **carpal tunnel MFR** (widening the retinaculum by spreading the thenar and hypothenar eminences), and treating proximal SD along the nerve (**C5–T1**, **thoracic inlet/first rib**) for double-crush contributions.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c11',
      stem:
        'A 29-year-old baseball player felt sharp pain in the left hypothenar region when his bat was jammed. BP 120/76 mm Hg. CT shows a fracture of the hook of the hamate. Three weeks later he has weakness pinching a card between the thumb and index finger and can\'t spread his fingers, but sensation of all fingers and the palm is normal. Why is sensation preserved?',
      choices: [
        { text: 'The superficial (sensory) branch of the ulnar nerve is intact; the deep motor branch is injured at the hook', why: 'Correct.' },
        { text: 'The median nerve supplies the medial 1½ fingers', why: 'Ulnar territory.' },
        { text: 'The ulnar nerve has no sensory fibers in the hand', why: 'The superficial branch carries digital sensation.' },
        { text: 'The palmar cutaneous branch supplies the fingers', why: 'It supplies the palm, not the digits.' },
        { text: 'The radial nerve compensates', why: 'The radial nerve doesn\'t reach the palmar digits.' },
      ],
      answer: 0,
      explanation:
        'Lecture: the **deep branch** of the ulnar nerve **grooves the hook of hamate** and is motor to the interossei, adductor pollicis, medial lumbricals (± hypothenar). The **superficial branch** carries sensation to the medial 1½ digits and isn\'t injured here, so you get **motor loss without sensory loss**.',
      omm: false,
    },
  ],
}
