// Source: ANATOMY/11_Ankle&FootJoints (with voiceover).pptx — Kamal Abouzaid, MD, PhD (29 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const sprainSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ankle ligaments and sprains: inversion tears the lateral ligaments, eversion tears the deltoid">
<style>
.sp-t{fill:var(--ink);font-size:13px;font-weight:700}
.sp-s{fill:var(--muted);font-size:11px}
.sp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="320" height="280" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="sp-t" x="170" y="34" text-anchor="middle" fill="var(--c1)">INVERSION sprain (common)</text>
<text class="sp-s" x="170" y="52" text-anchor="middle">forced inversion of the PLANTARFLEXED foot</text>
<circle cx="170" cy="100" r="18" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<text class="sp-s" x="170" y="76" text-anchor="middle">lateral malleolus</text>
<line x1="156" y1="112" x2="100" y2="150" stroke="var(--c2)" stroke-width="5" stroke-linecap="round"/>
<line x1="170" y1="118" x2="170" y2="170" stroke="var(--c6)" stroke-width="5" stroke-linecap="round"/>
<line x1="184" y1="112" x2="240" y2="150" stroke="var(--c3)" stroke-width="5" stroke-linecap="round"/>
<text class="sp-b" x="90" y="168" text-anchor="middle" fill="var(--c2)">ATFL</text>
<text class="sp-s" x="90" y="182" text-anchor="middle">to talus (front)</text>
<text class="sp-b" x="170" y="188" text-anchor="middle" fill="var(--c6)">CFL</text>
<text class="sp-s" x="170" y="202" text-anchor="middle">to calcaneus</text>
<text class="sp-b" x="250" y="168" text-anchor="middle" fill="var(--c3)">PTFL</text>
<text class="sp-s" x="250" y="182" text-anchor="middle">to talus (back)</text>
<text class="sp-b" x="170" y="232" text-anchor="middle">1st: ATFL ("Always Tears First")</text>
<text class="sp-s" x="170" y="250" text-anchor="middle">2nd: calcaneofibular</text>
<text class="sp-s" x="170" y="268" text-anchor="middle">severe → lateral malleolus fracture</text>
</g>
<g>
<rect x="350" y="10" width="320" height="280" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="sp-t" x="510" y="34" text-anchor="middle" fill="var(--c3)">EVERSION sprain (less common)</text>
<text class="sp-s" x="510" y="52" text-anchor="middle">forced eversion</text>
<circle cx="510" cy="100" r="18" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<text class="sp-s" x="510" y="76" text-anchor="middle">medial malleolus</text>
<path d="M492,112 L430,170 L590,170 L528,112 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="sp-b" x="510" y="156" text-anchor="middle">DELTOID (medial) lig.</text>
<text class="sp-s" x="510" y="190" text-anchor="middle">talus · sustentaculum · spring lig. · navicular</text>
<text class="sp-b" x="510" y="222" text-anchor="middle">Strong: often AVULSES the</text>
<text class="sp-b" x="510" y="238" text-anchor="middle">medial malleolus instead</text>
<text class="sp-s" x="510" y="260" text-anchor="middle">→ talus shifts laterally → fibula breaks</text>
<text class="sp-s" x="510" y="276" text-anchor="middle">= bimalleolar (Pott) fracture</text>
</g>
</svg>`

const toesSvg = `
<svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hammer toe vs claw toe joint positions">
<style>
.to-t{fill:var(--ink);font-size:13px;font-weight:700}
.to-s{fill:var(--muted);font-size:11px}
.to-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.to-bone{fill:none;stroke:var(--ink);stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
</style>
<line x1="10" y1="170" x2="670" y2="170" stroke="var(--line)" stroke-width="2"/>
<text class="to-s" x="16" y="186">ground</text>
<g>
<text class="to-t" x="120" y="22" text-anchor="middle">NORMAL</text>
<path class="to-bone" d="M30,150 L100,150 L140,152 L170,156 L192,162"/>
<text class="to-s" x="120" y="210" text-anchor="middle">all joints near neutral</text>
</g>
<g>
<text class="to-t" x="340" y="22" text-anchor="middle" fill="var(--c2)">HAMMER TOE</text>
<path class="to-bone" d="M250,150 L320,130 L350,92 L372,124 L396,126"/>
<circle cx="320" cy="130" r="6" fill="var(--c2)"/>
<circle cx="350" cy="92" r="6" fill="var(--c2)"/>
<circle cx="372" cy="124" r="6" fill="var(--c2)"/>
<text class="to-b" x="340" y="204" text-anchor="middle">MTP: hyperextended</text>
<text class="to-b" x="340" y="220" text-anchor="middle">PIP: FLEXED</text>
<text class="to-b" x="340" y="236" text-anchor="middle">DIP: hyperEXTENDED</text>
<text class="to-s" x="340" y="252" text-anchor="middle">usually the 2nd toe; dorsal callus over PIP</text>
<text class="to-s" x="362" y="84">callus</text>
</g>
<g>
<text class="to-t" x="560" y="22" text-anchor="middle" fill="var(--c6)">CLAW TOE</text>
<path class="to-bone" d="M470,150 L540,118 L564,140 L578,160"/>
<circle cx="540" cy="118" r="6" fill="var(--c6)"/>
<circle cx="564" cy="140" r="6" fill="var(--c6)"/>
<text class="to-b" x="560" y="204" text-anchor="middle">MTP: hyperextended</text>
<text class="to-b" x="560" y="220" text-anchor="middle">PIP + DIP: FLEXED</text>
<text class="to-s" x="560" y="236" text-anchor="middle">lateral four toes; neuropathy</text>
<text class="to-s" x="560" y="252" text-anchor="middle">(diabetes, stroke, alcohol)</text>
</g>
</svg>`

export default {
  summary: [
    '**Ankle (talocrural) joint:** synovial **modified hinge**; a **mortise** (tibia + both malleoli) gripping the **tenon** (talar trochlea). Weight passes through the **tibia and upper trochlea**; the malleoli **stabilize**. Dorsiflexion: **tibialis anterior** (+ EHL, EDL, fibularis tertius). Plantarflexion: **gastrocnemius and soleus** (+ tibialis posterior, FHL, FDL). The trochlea is **wider in front**, so the ankle is **least stable in plantarflexion**, the position in which most injuries happen.',
    '**Ligaments:** **deltoid (medial)**: strong, triangular, medial malleolus → talus, sustentaculum, spring ligament, navicular. **Lateral**: **anterior talofibular**, **calcaneofibular**, **posterior talofibular**. **Inversion sprain** (most common; plantarflexed foot rolls in): **ATFL "Always Tears First,"** then calcaneofibular; severe → lateral malleolus fracture. **Eversion sprain** (less common) → deltoid rupture or medial malleolus fracture. The **distal tibiofibular syndesmosis** (AITFL, PITFL, transverse ligament) holds the mortise; pure syndesmotic ("high") sprains come from **external rotation or forced dorsiflexion**.',
    '**Bimalleolar (Pott) fracture:** forced **eversion** → the deltoid **avulses the medial malleolus**, the talus shifts laterally and **breaks the lateral malleolus** (or the fibula above the syndesmosis). If the tibia also slides forward, the talus shears off the **posterior lip of the tibia** → **trimalleolar** fracture.',
    '**Subtalar and midtarsal joints:** **talocalcaneal** (interosseous ligament) and **talocalcaneonavicular** (ball = talar head; socket = navicular, calcaneus and the **fibrocartilaginous spring ligament**) produce **inversion/eversion**. **Calcaneocuboid** (saddle; long and short plantar + bifurcate ligaments) + talonavicular = **transverse tarsal (midtarsal) joint**. **Long plantar ligament** roofs the fibularis longus groove; **short plantar** lies deep to it; the **spring ligament** (sustentaculum → navicular) cradles the talar head and is **not elastic**.',
    '**Avulsions:** **navicular tuberosity** (tibialis posterior; sudden change of direction with an everted foot) and **5th MT tuberosity** (fibularis brevis; forced inversion). **Hallux valgus**: great toe deviates laterally (women); friction → **bunion** bursitis. **Hammer toe** (usually 2nd): MTP extended, **PIP flexed**, **DIP extended**. **Claw toe** (lateral four; neuropathy: diabetes, stroke, alcohol): MTP extended, **PIP and DIP flexed**. **Clubfoot (talipes equinovarus)**: boys 2:1, often bilateral; **plantarflexed ankle (equinus), inverted subtalar (varus), adducted forefoot**.',
  ],

  sections: [
    {
      id: 'ankle',
      title: 'Ankle (talocrural) joint',
      nodes: [
        {
          type: 'list',
          items: [
            'Synovial joint of the **modified hinge** variety, built like a carpenter\'s **mortise and tenon**.',
            'Weight-bearing surfaces: **upper trochlear facet of the talus** and the **inferior tibia**. Stabilizing surfaces: the **medial and lateral malleoli** gripping the sides of the talus.',
            'Capsule attaches to the articular margins of all three bones, except in front, where it reaches the **neck of the talus**.',
            'Axis is **transverse**: dorsiflexion and plantarflexion.',
            'Blood: **anterior tibial, posterior tibial, fibular** arteries. Nerves: **deep fibular and tibial**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the ankle is weakest in plantarflexion',
          items: [
            'The talar trochlea is **wider in front than behind**.',
            'In **dorsiflexion** the wide front part is wedged into the mortise: **close-packed and stable**.',
            'In **plantarflexion** the narrow back part sits in the mortise, leaving room to **rock into inversion**. So most sprains happen with the foot pointed (stepping on uneven ground, landing from a jump).',
          ],
        },
        {
          type: 'table',
          title: 'Ligaments',
          head: ['Ligament', 'Attachments', 'Notes'],
          rows: [
            ['**Medial (deltoid)**', 'Apex: **medial malleolus**; base: medial tubercle of the **talus**, edge of the **sustentaculum tali**, **spring ligament**, tuberosity of the **navicular**', 'Strong, triangular; torn only in eversion injuries (or it avulses the malleolus)'],
            ['**Anterior talofibular (ATFL)**', 'Lateral malleolus → **talus** (front)', '**Most commonly torn**'],
            ['**Calcaneofibular (CFL)**', 'Lateral malleolus → **calcaneus**', 'Second most commonly torn'],
            ['**Posterior talofibular (PTFL)**', 'Lateral malleolus → **talus** (back)', 'Strongest lateral band; rarely torn'],
            ['**Distal tibiofibular syndesmosis**', '**AITFL**, **PITFL**, **transverse tibiofibular ligament** (+ interosseous membrane)', 'Fibrous joint; keeps the **mortise** tight around the talus'],
          ],
        },
        { type: 'svg', title: 'Inversion vs eversion sprains', svg: sprainSvg },
        {
          type: 'table',
          title: 'Ankle injuries',
          head: ['Injury', 'Mechanism', 'Result'],
          rows: [
            ['**Inversion sprain**', 'Forced **inversion of the plantarflexed** foot (uneven ground; running/jumping sports, especially **basketball**)', '**ATFL** first, then **CFL**; severe → **lateral malleolus fracture**'],
            ['**Eversion sprain**', 'Forced eversion; less common', '**Deltoid** rupture; severe → **medial malleolus fracture**'],
            ['**Bimalleolar (Pott) fracture**', 'Forced **eversion**', 'Deltoid **avulses the medial malleolus** → talus moves laterally → **lateral malleolus** or fibula above the syndesmosis breaks'],
            ['**Trimalleolar fracture**', 'As above + the tibia moves **anteriorly**', 'Talus shears off the **posterior margin of the distal tibia** ("third malleolus")'],
            ['**Syndesmotic injury ("high ankle sprain")**', '**External rotation** or **forced dorsiflexion**; often with fractures', '**Diastasis** (widening) of the distal tibiofibular joint → unstable mortise'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Ankle injury exam pearls',
          beyondLecture: true,
          items: [
            '**Anterior drawer test of the ankle** = ATFL; **talar tilt (inversion stress)** = CFL.',
            '**Ottawa ankle rules**: X-ray if bony tenderness at the posterior edge/tip of either malleolus, the base of MT 5, or the navicular, or if the patient can\'t bear weight for 4 steps.',
            'High ankle sprain: pain above the joint, positive **squeeze test** (squeezing tibia and fibula mid-calf) and **external rotation test**; slower recovery.',
            'A **Maisonneuve fracture** = syndesmosis + deltoid tear with a **proximal fibular** fracture: always palpate the fibular neck.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Ankle (talocrural) joint: mortise and tenon.', identify: ['Tibial plafond and malleoli (mortise)', 'Talar trochlea (tenon)', 'Capsule attachment on the talar neck'] },
        { type: 'slide', n: 5, caption: 'Medial (deltoid) and lateral ligaments.', identify: ['Deltoid ligament', 'Anterior talofibular', 'Calcaneofibular', 'Posterior talofibular'] },
        { type: 'slide', n: 6, caption: 'Distal tibiofibular syndesmosis.', identify: ['Anterior inferior tibiofibular ligament', 'Posterior inferior tibiofibular ligament', 'Transverse tibiofibular ligament'] },
        { type: 'slide', n: 8, caption: 'Inversion and eversion sprains.', identify: ['Lateral ligament tear in inversion', 'Deltoid tear in eversion'] },
        { type: 'slide', n: 9, caption: 'Bimalleolar and trimalleolar fractures.', identify: ['Avulsed medial malleolus', 'Fractured lateral malleolus/fibula', 'Posterior tibial margin'] },
      ],
    },

    {
      id: 'tarsal',
      title: 'Subtalar, midtarsal and forefoot joints',
      nodes: [
        {
          type: 'table',
          head: ['Joint', 'Type / surfaces', 'Ligaments', 'Movement'],
          rows: [
            ['**Talocalcaneal (subtalar)**', 'Concave undersurface of the talar body on the convex upper calcaneal facet', '**Interosseous talocalcaneal**', '**Inversion and eversion**'],
            ['**Talocalcaneonavicular**', '**Ball-and-socket**: talar head in a socket of **navicular + calcaneus + spring ligament** (fibrocartilaginous upper surface)', 'Talonavicular; **spring (plantar calcaneonavicular)**', '**Inversion and eversion**'],
            ['**Calcaneocuboid**', '**Saddle**: front of the calcaneus and back of the cuboid', '**Long and short plantar**, **bifurcate**', 'Part of the midtarsal joint'],
            ['**Transverse tarsal (midtarsal)**', '**Calcaneocuboid + talonavicular** together', '—', 'Adds inversion/eversion of the forefoot'],
            ['**Tarsometatarsal**', 'MT 1–3 with the **three cuneiforms**; MT 4–5 with the **cuboid**', '—', 'Small gliding'],
            ['**MTP and IP**', 'MT heads with proximal phalanges; IPs like the hand (capsule + collateral ligaments)', '—', 'Flexion/extension (MTP also ab/adduction)'],
          ],
        },
        {
          type: 'table',
          title: 'Plantar ligaments',
          head: ['Ligament', 'Attachments', 'Notes'],
          rows: [
            ['**Long plantar**', 'Plantar calcaneus → over the cuboid groove → **bases of the metatarsals**', 'Long and strong; covers the short plantar ligament; **roofs the fibularis longus tunnel**'],
            ['**Short plantar (plantar calcaneocuboid)**', 'Anterior calcaneal tubercle → plantar cuboid', 'Deep to the long plantar'],
            ['**Spring (plantar calcaneonavicular)**', 'Front edge of the **sustentaculum tali** → plantar **navicular**', 'Supports the **talar head**; despite the name, **not elastic**'],
          ],
          caption: 'Together with the plantar aponeurosis, these tie-beams hold up the longitudinal arches.',
        },
        {
          type: 'list',
          title: 'Muscles of inversion and eversion',
          items: [
            '**Inversion:** **tibialis anterior** and **tibialis posterior** (± EHL, FHL).',
            '**Eversion:** **fibularis longus, brevis and tertius**.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Subtalar (talocalcaneal) and talocalcaneonavicular joints.', identify: ['Interosseous talocalcaneal ligament', 'Talar head', 'Spring ligament as part of the socket'] },
        { type: 'slide', n: 13, caption: 'Long plantar, short plantar and spring ligaments.', identify: ['Long plantar ligament', 'Short plantar ligament', 'Spring ligament under the talar head'] },
      ],
    },

    {
      id: 'deformities',
      title: 'Avulsion fractures and foot deformities',
      nodes: [
        {
          type: 'table',
          title: 'Avulsion fractures',
          head: ['Site', 'Tendon', 'Mechanism', 'Findings'],
          rows: [
            ['**Navicular tuberosity**', '**Tibialis posterior**', 'Running sports with a **sudden change of direction** (foot everted)', 'Medial midfoot pain'],
            ['**Tuberosity of MT 5**', '**Fibularis brevis**', '**Forced inversion**/rolling in of the foot and ankle', 'Tenderness at the base of MT 5, bruising, swelling'],
          ],
        },
        { type: 'svg', title: 'Hammer toe vs claw toe', svg: toesSvg },
        {
          type: 'table',
          head: ['Deformity', 'Description', 'Notes'],
          rows: [
            ['**Hallux valgus**', '**Lateral deviation of the great toe**; may overlap the 2nd toe', 'More common in **women**; swelling and shoe friction over the 1st MTP form a **subcutaneous bursa** → **bunion** when inflamed'],
            ['**Hammer toe**', 'Toes 2–4 (**usually the 2nd**): **MTP hyperextended, PIP flexed, DIP hyperextended**', 'Imbalance of muscles/tendons/ligaments; painful **dorsal callus** over the PIP'],
            ['**Claw toe**', '**Lateral four toes**: **MTP hyperextended, PIP and DIP flexed**', 'From **nerve damage**: **diabetes, stroke, alcoholism**; painful calluses'],
            ['**Clubfoot (talipes equinovarus)**', '**Equinus** (ankle plantarflexed, like a horse\'s hoof) + **varus** (subtalar inverted) + **forefoot adducted**', '**Boys 2:1**, often **bilateral**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Hammer vs claw: what differs is the DIP',
          items: [
            'Both have a **hyperextended MTP** and a **flexed PIP**.',
            '**Hammer toe**: the **DIP is extended** (the toe tip points down to the ground like a hammer head). Usually **one toe** (2nd) from mechanical imbalance (tight shoes, long 2nd toe).',
            '**Claw toe**: the **DIP is also flexed**, so the whole toe curls. Usually **all four lesser toes** from **neuropathy**: weak intrinsics (lumbricals/interossei) can no longer hold the IPs extended against the long flexors and extensors.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Clubfoot extras',
          beyondLecture: true,
          items: [
            'Mnemonic for the deformity: **CAVE** (Cavus, Adductus, Varus, Equinus).',
            'Treated first with the **Ponseti method** (serial casting ± Achilles tenotomy).',
            'Associated with **oligohydramnios**, neuromuscular disease (e.g., **spina bifida**), and arthrogryposis.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Avulsion fractures of the navicular and 5th metatarsal.', identify: ['Navicular tuberosity (tibialis posterior)', 'Base of the 5th metatarsal (fibularis brevis)'] },
        { type: 'slide', n: 16, caption: 'Hallux valgus and bunion.', identify: ['Lateral deviation of the great toe', 'Bunion over the 1st MTP'] },
        { type: 'slide', n: 17, caption: 'Hammer toe and claw toe.', identify: ['Hammer toe: DIP extended', 'Claw toe: PIP and DIP flexed'] },
        { type: 'slide', n: 18, caption: 'Clubfoot (talipes equinovarus).', identify: ['Plantarflexed ankle', 'Inverted heel', 'Adducted forefoot'] },
        { type: 'slide', n: 24, caption: 'Radiologic anatomy of the ankle and subtalar joints.', identify: ['Anterior talofibular', 'Posterior talofibular', 'Calcaneofibular'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The ankle (talocrural) joint is best described as a:',
      choices: [
        { text: 'Ball-and-socket joint', why: 'Talocalcaneonavicular.' },
        { text: 'Synovial modified hinge (mortise and tenon)', why: 'Correct.' },
        { text: 'Saddle joint', why: 'Calcaneocuboid.' },
        { text: 'Fibrous syndesmosis', why: 'Distal tibiofibular joint.' },
        { text: 'Plane joint', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Talocrural: **modified hinge**; tibia and malleoli form a mortise around the talus.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which ligament is most commonly torn in an inversion ankle sprain?',
      choices: [
        { text: 'Calcaneofibular', why: 'Second.' },
        { text: 'Anterior talofibular', why: 'Correct.' },
        { text: 'Posterior talofibular', why: 'Rarely.' },
        { text: 'Deltoid', why: 'Eversion.' },
        { text: 'Spring ligament', why: 'No.' },
      ],
      answer: 1,
      explanation: '**ATFL: "Always Tears First."** Then calcaneofibular.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'In which position is the ankle least stable?',
      choices: [
        { text: 'Dorsiflexion', why: 'Wide front of the trochlea is wedged in: stable.' },
        { text: 'Plantarflexion', why: 'Correct.' },
        { text: 'Neutral standing', why: 'Stable.' },
        { text: 'Eversion only', why: 'Not the answer.' },
        { text: 'It is equally stable in all positions', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The talar trochlea is narrower behind; in **plantarflexion** it sits loosely in the mortise.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which ligament is damaged in an eversion sprain?',
      choices: [
        { text: 'ATFL', why: 'Inversion.' },
        { text: 'Deltoid (medial) ligament', why: 'Correct.' },
        { text: 'Calcaneofibular', why: 'Inversion.' },
        { text: 'Long plantar', why: 'No.' },
        { text: 'Bifurcate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Eversion → **deltoid**, or avulsion of the medial malleolus.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The distal tibiofibular syndesmosis includes all EXCEPT:',
      choices: [
        { text: 'Anterior inferior tibiofibular ligament', why: 'Included.' },
        { text: 'Posterior inferior tibiofibular ligament', why: 'Included.' },
        { text: 'Transverse tibiofibular ligament', why: 'Included.' },
        { text: 'Calcaneofibular ligament', why: 'Correct: lateral ankle ligament.' },
        { text: 'Distal tibia and fibula', why: 'Bony part.' },
      ],
      answer: 3,
      explanation: 'Syndesmosis: **AITFL, PITFL, transverse TFL** (+ the bones). CFL is a lateral collateral band.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which mechanism most commonly injures the syndesmosis alone?',
      choices: [
        { text: 'Inversion in plantarflexion', why: 'Lateral sprain.' },
        { text: 'External rotation or forced dorsiflexion', why: 'Correct.' },
        { text: 'Axial loading and knee rotation', why: 'Meniscus.' },
        { text: 'Hyperextension of the toe', why: 'Turf toe.' },
        { text: 'Direct blow to the heel', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: syndesmotic injuries from **external rotation** or **forced dorsiflexion**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which joint\'s socket includes the spring ligament?',
      choices: [
        { text: 'Talocrural', why: 'Mortise.' },
        { text: 'Talocalcaneonavicular', why: 'Correct.' },
        { text: 'Calcaneocuboid', why: 'Saddle.' },
        { text: 'First MTP', why: 'No.' },
        { text: 'Tarsometatarsal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ball = talar head; socket = **navicular, calcaneus, spring ligament**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The transverse tarsal (midtarsal) joint consists of:',
      choices: [
        { text: 'Talocalcaneal and calcaneocuboid joints', why: 'No.' },
        { text: 'Calcaneocuboid and talonavicular joints', why: 'Correct.' },
        { text: 'Talocrural and subtalar joints', why: 'No.' },
        { text: 'Tarsometatarsal joints', why: 'No.' },
        { text: 'Cuneonavicular joints', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Calcaneocuboid + talonavicular** = midtarsal joint.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which muscle is the prime dorsiflexor of the ankle?',
      choices: [
        { text: 'EHL', why: 'Assists.' },
        { text: 'Tibialis anterior', why: 'Correct.' },
        { text: 'Fibularis longus', why: 'Everter/plantarflexor.' },
        { text: 'Tibialis posterior', why: 'Plantarflexor/inverter.' },
        { text: 'Soleus', why: 'Plantarflexor.' },
      ],
      answer: 1,
      explanation: 'Dorsiflexion: **tibialis anterior** (+ EHL, EDL, fibularis tertius).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A hammer toe has which joint positions?',
      choices: [
        { text: 'MTP flexed, PIP extended, DIP flexed', why: 'No.' },
        { text: 'MTP hyperextended, PIP flexed, DIP hyperextended', why: 'Correct.' },
        { text: 'MTP hyperextended, PIP and DIP flexed', why: 'Claw toe.' },
        { text: 'All joints flexed', why: 'No.' },
        { text: 'All joints extended', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hammer: **DIP extended**; claw: **DIP flexed**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which tendon causes avulsion of the navicular tuberosity?',
      choices: [
        { text: 'Tibialis anterior', why: 'Medial cuneiform/MT 1.' },
        { text: 'Tibialis posterior', why: 'Correct.' },
        { text: 'Fibularis brevis', why: 'MT 5.' },
        { text: 'FHL', why: 'Great toe.' },
        { text: 'Achilles', why: 'Calcaneus.' },
      ],
      answer: 1,
      explanation: '**Tibialis posterior** inserts on the navicular tuberosity.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Clubfoot (talipes equinovarus) consists of:',
      choices: [
        { text: 'Dorsiflexed ankle, everted heel, abducted forefoot', why: 'Opposite (calcaneovalgus).' },
        { text: 'Plantarflexed ankle, inverted subtalar joint, adducted forefoot', why: 'Correct.' },
        { text: 'Flat foot with heel valgus', why: 'Pes planus.' },
        { text: 'High arch only', why: 'Pes cavus.' },
        { text: 'Lateral deviation of the great toe', why: 'Hallux valgus.' },
      ],
      answer: 1,
      explanation: '**Equinus** (plantarflexion) + **varus** (inversion) + **forefoot adduction**; boys 2:1, often bilateral.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 20-year-old basketball player lands on another player\'s foot and rolls his ankle inward. He has swelling and tenderness just anterior and inferior to the lateral malleolus; the anterior drawer of the ankle is lax. Which ligament is torn?',
      choices: [
        { text: 'Deltoid', why: 'Medial; eversion.' },
        { text: 'Anterior talofibular', why: 'Correct.' },
        { text: 'Posterior talofibular', why: 'Rarely.' },
        { text: 'Spring ligament', why: 'Medial arch.' },
        { text: 'AITFL only', why: 'High ankle sprain; different mechanism.' },
      ],
      answer: 1,
      explanation: 'Inversion in plantarflexion → **ATFL** first; anterior drawer tests it.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 45-year-old falls with her foot forcibly everted. X-ray shows a transverse fracture of the medial malleolus and an oblique fracture of the lateral malleolus. What is the mechanism?',
      choices: [
        { text: 'The ATFL pulled off the lateral malleolus first', why: 'Inversion.' },
        { text: 'The deltoid ligament avulsed the medial malleolus, then the talus shifted laterally and fractured the lateral malleolus (bimalleolar/Pott fracture)', why: 'Correct.' },
        { text: 'Axial load on the tibial plafond', why: 'Pilon fracture.' },
        { text: 'Achilles traction', why: 'No.' },
        { text: 'Stress fracture', why: 'Acute.' },
      ],
      answer: 1,
      explanation: 'Forced **eversion** → deltoid pull → medial malleolus avulsion → lateral talar shift → lateral malleolus fracture.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A football player\'s planted foot is forced into external rotation. He has pain above the ankle joint between the tibia and fibula; squeezing the mid-calf reproduces the pain. X-ray shows widening between the distal tibia and fibula. What is injured?',
      choices: [
        { text: 'Lateral ankle ligaments', why: 'Below the joint.' },
        { text: 'Distal tibiofibular syndesmosis (diastasis)', why: 'Correct.' },
        { text: 'Achilles tendon', why: 'No.' },
        { text: 'Spring ligament', why: 'No.' },
        { text: 'Calcaneocuboid joint', why: 'No.' },
      ],
      answer: 1,
      explanation: '**External rotation** injury of the **syndesmosis** → diastasis; unstable mortise.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 62-year-old with long-standing diabetes and peripheral neuropathy has all four lesser toes curled with MTP hyperextension and both IP joints flexed, with calluses on the toe tips. What is this?',
      choices: [
        { text: 'Hammer toes', why: 'DIP would be extended; usually one toe.' },
        { text: 'Claw toes', why: 'Correct.' },
        { text: 'Hallux valgus', why: 'Great toe.' },
        { text: 'Clubfoot', why: 'Congenital.' },
        { text: 'Morton neuroma', why: 'Nerve.' },
      ],
      answer: 1,
      explanation: '**Claw toes**: MTP extended, **PIP and DIP flexed**; lateral four toes; **neuropathy**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 55-year-old woman who wears narrow pointed shoes has a red, tender swelling over the medial 1st MTP joint, and her great toe angles toward the second toe. What is the swelling?',
      choices: [
        { text: 'Gout tophus only', why: 'Possible elsewhere; not the anatomy described.' },
        { text: 'Bunion: an inflamed subcutaneous bursa over the 1st MTP with hallux valgus', why: 'Correct.' },
        { text: 'Morton neuroma', why: '3rd web space.' },
        { text: 'Navicular avulsion', why: 'Midfoot.' },
        { text: 'Claw toe callus', why: 'Lesser toes.' },
      ],
      answer: 1,
      explanation: '**Hallux valgus** with friction → subcutaneous bursa → **bunion bursitis**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A newborn boy has both feet pointing down and turned inward with the forefeet curved toward the midline; the deformity can\'t be passively corrected to neutral. What is the diagnosis?',
      choices: [
        { text: 'Metatarsus adductus only', why: 'Forefoot only; no equinus.' },
        { text: 'Talipes equinovarus (clubfoot)', why: 'Correct.' },
        { text: 'Pes planus', why: 'Flat foot.' },
        { text: 'Calcaneovalgus', why: 'Opposite.' },
        { text: 'Developmental hip dysplasia', why: 'Hip.' },
      ],
      answer: 1,
      explanation: '**Equinus + varus + adducted forefoot**; boys, often **bilateral**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A soccer player cutting sharply with an everted foot feels pain on the medial midfoot. X-ray shows a small fragment off the navicular tuberosity. Which tendon pulled it?',
      choices: [
        { text: 'Fibularis brevis', why: 'MT 5.' },
        { text: 'Tibialis posterior', why: 'Correct.' },
        { text: 'Tibialis anterior', why: 'Cuneiform/MT 1.' },
        { text: 'FDL', why: 'Toes.' },
        { text: 'Spring ligament', why: 'Ligament, not tendon.' },
      ],
      answer: 1,
      explanation: 'Lecture: navicular avulsion by **tibialis posterior** with sudden direction change (foot everted).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'After a high-energy eversion injury, X-ray shows medial and lateral malleolar fractures plus a fragment from the posterior lip of the distal tibia. What is this called, and what extra movement produced the third fracture?',
      choices: [
        { text: 'Bimalleolar fracture; inversion', why: 'Only two fragments.' },
        { text: 'Trimalleolar fracture; the tibia moved anteriorly, so the talus sheared off its posterior margin', why: 'Correct.' },
        { text: 'Maisonneuve fracture; axial load', why: 'Proximal fibula.' },
        { text: 'Jones fracture; inversion', why: '5th MT.' },
        { text: 'Pilon fracture; rotation', why: 'Axial load on the plafond.' },
      ],
      answer: 1,
      explanation: 'Lecture: if the tibia moves **anteriorly**, the talus shears off the **posterior tibial margin** → **trimalleolar**.',
      omm: false,
    },
  ],
}
