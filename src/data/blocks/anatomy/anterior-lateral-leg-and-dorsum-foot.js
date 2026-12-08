// Source: ANATOMY/08_Anterior&LateralLegAndDorsumFoot (with voiceover).pptx — Kamal Abouzaid, MD, PhD (24 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const retinaSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Order of structures under the superior and inferior extensor retinacula, medial to lateral">
<style>
.rt-t{fill:var(--ink);font-size:13px;font-weight:700}
.rt-s{fill:var(--muted);font-size:10.5px}
.rt-l{fill:var(--paper);font-size:12px;font-weight:700}
</style>
<text class="rt-t" x="340" y="18" text-anchor="middle">Front of the right ankle, MEDIAL → LATERAL</text>
<text class="rt-t" x="18" y="52">Superior extensor retinaculum (lower leg)</text>
<g>
<rect x="18" y="62" width="100" height="34" rx="8" fill="var(--c1)"/><text class="rt-l" x="68" y="84" text-anchor="middle">T. anterior</text>
<rect x="128" y="62" width="120" height="34" rx="8" fill="var(--c2)"/><text class="rt-l" x="188" y="84" text-anchor="middle">ant. tibial a./v.</text>
<rect x="258" y="62" width="110" height="34" rx="8" fill="var(--c5)"/><text class="rt-l" x="313" y="84" text-anchor="middle">deep fibular n.</text>
<rect x="378" y="62" width="80" height="34" rx="8" fill="var(--c3)"/><text class="rt-l" x="418" y="84" text-anchor="middle">EHL</text>
<rect x="468" y="62" width="194" height="34" rx="8" fill="var(--c6)"/><text class="rt-l" x="565" y="84" text-anchor="middle">EDL + fibularis tertius</text>
</g>
<text class="rt-s" x="18" y="114">EHL is still LATERAL to the bundle here; lower down it crosses in front of the bundle to lie on its medial side.</text>
<text class="rt-t" x="18" y="146">Inferior extensor retinaculum / ankle ("Tom Has A Very Nervous Dog")</text>
<g>
<rect x="18" y="156" width="100" height="34" rx="8" fill="var(--c1)"/><text class="rt-l" x="68" y="178" text-anchor="middle">T. anterior</text>
<rect x="128" y="156" width="80" height="34" rx="8" fill="var(--c3)"/><text class="rt-l" x="168" y="178" text-anchor="middle">EHL</text>
<rect x="218" y="156" width="150" height="34" rx="8" fill="var(--c2)"/><text class="rt-l" x="293" y="178" text-anchor="middle">dorsalis pedis a./v.</text>
<rect x="378" y="156" width="110" height="34" rx="8" fill="var(--c5)"/><text class="rt-l" x="433" y="178" text-anchor="middle">deep fibular n.</text>
<rect x="498" y="156" width="164" height="34" rx="8" fill="var(--c6)"/><text class="rt-l" x="580" y="178" text-anchor="middle">EDL + fibularis tertius</text>
</g>
<text class="rt-s" x="18" y="210">Dorsalis pedis pulse: just LATERAL to the EHL tendon, on a line from midway between the malleoli to the 1st toe cleft.</text>
<text class="rt-s" x="18" y="228">Y-shaped inferior retinaculum: stem on the calcaneus; bands to the medial malleolus and plantar aponeurosis.</text>
</svg>`

const fibularSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Common fibular nerve branches and the deficits of each lesion">
<style>
.fb-t{fill:var(--ink);font-size:13px;font-weight:700}
.fb-s{fill:var(--muted);font-size:11px}
.fb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<rect x="210" y="10" width="260" height="72" rx="12" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="fb-t" x="340" y="32" text-anchor="middle">COMMON FIBULAR nerve</text>
<text class="fb-s" x="340" y="50" text-anchor="middle">winds around the NECK of the fibula</text>
<text class="fb-s" x="340" y="66" text-anchor="middle">most commonly injured LE nerve</text>
<line x1="340" y1="82" x2="340" y2="100" stroke="var(--ink)" stroke-width="2"/>
<line x1="170" y1="100" x2="510" y2="100" stroke="var(--ink)" stroke-width="2"/>
<line x1="170" y1="100" x2="170" y2="114" stroke="var(--ink)" stroke-width="2"/>
<line x1="510" y1="100" x2="510" y2="114" stroke="var(--ink)" stroke-width="2"/>
<text class="fb-s" x="352" y="96">splits inside fibularis longus</text>
<g>
<rect x="10" y="114" width="320" height="130" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="fb-t" x="170" y="136" text-anchor="middle" fill="var(--c1)">DEEP fibular</text>
<text class="fb-b" x="26" y="160">Muscles:</text>
<text class="fb-s" x="96" y="160">ANTERIOR compartment (TA, EHL,</text>
<text class="fb-s" x="96" y="174">EDL, fibularis tertius) + EDB</text>
<text class="fb-b" x="26" y="198">Skin:</text>
<text class="fb-s" x="96" y="198">FIRST web space only</text>
<text class="fb-b" x="26" y="222">Lesion:</text>
<text class="fb-s" x="96" y="222">FOOT DROP (no dorsiflexion),</text>
<text class="fb-s" x="96" y="236">numb 1st web; eversion spared</text>
</g>
<g>
<rect x="350" y="114" width="320" height="130" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="fb-t" x="510" y="136" text-anchor="middle" fill="var(--c3)">SUPERFICIAL fibular</text>
<text class="fb-b" x="366" y="160">Muscles:</text>
<text class="fb-s" x="436" y="160">LATERAL compartment</text>
<text class="fb-s" x="436" y="174">(fibularis longus, brevis)</text>
<text class="fb-b" x="366" y="198">Skin:</text>
<text class="fb-s" x="436" y="198">lower lateral leg + most of</text>
<text class="fb-s" x="436" y="212">the DORSUM of the foot</text>
<text class="fb-b" x="366" y="230">Lesion:</text>
<text class="fb-s" x="436" y="230">weak EVERSION, numb dorsum</text>
</g>
<text class="fb-b" x="340" y="268" text-anchor="middle">Common fibular lesion = both: foot drop + inverted foot (equinovarus) + numb anterolateral leg/dorsum</text>
<text class="fb-s" x="340" y="288" text-anchor="middle">Gait: STEPPAGE (lift the hip and knee high to clear the toes); weak (not paralyzed) dorsiflexors → SLAP gait</text>
</svg>`

export default {
  summary: [
    '**Anterior (extensor) compartment = deep fibular nerve + anterior tibial artery:** **tibialis anterior** (tibia → medial cuneiform/1st MT base; **dorsiflexion + inversion**, medial arch), **EHL** (fibula → great toe), **EDL** (lateral four toes), **fibularis tertius** (dorsum of MT 5 base; dorsiflex + **evert**). **Lateral compartment = superficial fibular nerve; blood from perforators of the fibular artery:** **fibularis longus** (under the cuboid to the base of MT 1 + medial cuneiform; eversion, **lateral and transverse arches**) and **fibularis brevis** (grooves the lateral malleolus → **tuberosity of MT 5**; eversion).',
    '**Under the superior extensor retinaculum** (medial → lateral): tibialis anterior, anterior tibial vessels, deep fibular nerve, EHL, EDL + fibularis tertius. Lower down EHL crosses the bundle, so **at the ankle/inferior (Y-shaped) retinaculum**: **"Tom Has A Very Nervous Dog"** = **T**ibialis anterior, **H**allucis (EHL), **A**rtery (dorsalis pedis), **V**ein, **N**erve (deep fibular), **D**igitorum (EDL) + fibularis tertius. **Fibular retinacula**: superior (common sheath for both fibular tendons) and inferior (separate compartments).',
    '**Dorsum of the foot:** **extensor digitorum brevis** (calcaneus → medial four toes; the slip to the great toe = **extensor hallucis brevis**; deep fibular). **Dorsalis pedis** = continuation of the **anterior tibial** midway between the malleoli; branches: lateral and medial tarsal, **arcuate** (dorsal metatarsals 2–4), **1st dorsal metatarsal**; it dips into the sole to complete the **plantar arch**. **Pulse: just lateral to the EHL tendon**. Skin: **superficial fibular** (most of the dorsum), **sural** (lateral edge and 5th toe), **deep fibular** (**1st web space** only), saphenous (medial leg).',
    '**Common fibular nerve** (winds around the **fibular neck**) is the **most commonly injured nerve of the lower limb**: direct blows, fibular neck fracture, knee injury/dislocation. Severance → paralysis of the **anterior and lateral** compartments: **foot drop** (no dorsiflexion), **inverted foot** (no eversion; **equinovarus**), numb anterolateral leg and dorsum. Gait: **steppage** (hip and knee lifted high); weak (not paralyzed) dorsiflexors → **slap gait**.',
    '**Fifth metatarsal:** **avulsion of the tuberosity** (fibularis brevis pull in inversion; "pseudo-Jones"/dancer fracture) vs **Jones fracture** (transverse, **distal to the tuberosity** at the metadiaphyseal junction; less common, harder to heal). **Anterior compartment syndrome** (tight compartment; tibial fracture, surgery, tight cast): **severe pain, worse with stretch (passive plantarflexion)**, sensory loss early, motor loss late, pallor → emergency **fasciotomy**. **Necrotizing fasciitis** spreads rapidly along fascial planes; may require **amputation**.',
  ],

  sections: [
    {
      id: 'anterior',
      title: 'Anterior (extensor) compartment',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Action'],
          rows: [
            ['**Tibialis anterior**', 'Upper 2/3 of the lateral (extensor) surface of the **tibia** + interosseous membrane', '**Medial cuneiform** and base of **MT 1**', '**Dorsiflexion + inversion**; medial arch support'],
            ['**Extensor hallucis longus**', 'Middle half of the **fibula** + interosseous membrane', 'Dorsal base of the distal phalanx of the great toe', 'Extends the great toe (MTP, IP); dorsiflexion'],
            ['**Extensor digitorum longus**', 'Lateral tibial condyle, upper 3/4 of the fibula, interosseous membrane', 'Lateral four toes via the **dorsal extensor expansions**', 'Extends toes 2–5; dorsiflexion'],
            ['**Fibularis (peroneus) tertius**', 'Lower third of the fibula', 'Dorsum of the **base of MT 5**', 'Dorsiflexion + **eversion**'],
          ],
          caption: 'All: **deep fibular nerve**. Blood: **anterior tibial artery** (from the popliteal; through the upper interosseous membrane; becomes the **dorsalis pedis** between the malleoli; anterior recurrent, muscular and malleolar branches).',
        },
        {
          type: 'list',
          title: 'Deep fibular nerve',
          items: [
            'Terminal branch of the common fibular **within fibularis longus over the fibular neck**.',
            'Passes deep to EDL to the interosseous membrane, **lateral to the anterior tibial vessels**; descends between tibialis anterior and EDL, then tibialis anterior and EHL.',
            'In the lower leg **EHL crosses in front of the neurovascular bundle** to its medial side.',
            'On the dorsum: pierces the deep fascia to supply the **1st web space** (adjacent sides of toes 1–2) and sends a lateral branch under **EDB** to that muscle and the joints.',
          ],
        },
        { type: 'svg', title: 'Extensor retinacula: order of structures', svg: retinaSvg },
        {
          type: 'callout',
          variant: 'warn',
          title: 'The two orders differ, and that is expected',
          items: [
            'The slide list for the **superior** retinaculum puts EHL **lateral** to the vessels and nerve.',
            'The lecture\'s mnemonic ("Tom Has Very Nice Dog") puts EHL **second**: that is the order **lower down, at the inferior retinaculum**, after EHL has crossed medially (the inferior-retinaculum slide lists it that way).',
            'For the exam, the "at the ankle" order is the usual one: **TA, EHL, dorsalis pedis, deep fibular n., EDL**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Anterior compartment syndrome',
          items: [
            'The anterior compartment is **tight**: edema or hemorrhage quickly raises pressure above tissue perfusion pressure.',
            '**Severe pain, especially with dorsiflexion** effort or stretch, **sensory impairment** (1st web space: deep fibular), **pallor**; **motor loss is late**.',
            'Causes: **tibial fractures**, leg surgery, **tight casts** (also crush, prolonged exertion).',
            '**Medical emergency → fasciotomy.**',
          ],
        },
        { type: 'slide', n: 5, caption: 'Superior extensor retinaculum and the structures deep to it.', identify: ['Tibialis anterior tendon', 'Anterior tibial vessels and deep fibular nerve', 'EHL and EDL tendons'] },
        { type: 'slide', n: 6, caption: 'Tibialis anterior.', identify: ['Origin from the lateral tibia', 'Insertion on the medial cuneiform and 1st metatarsal'] },
        { type: 'slide', n: 11, caption: 'Anterior tibial artery.', identify: ['Passage through the interosseous membrane', 'Continuation as the dorsalis pedis'] },
        { type: 'slide', n: 23, caption: 'Anterior compartment syndrome.', identify: ['Tense anterior compartment', 'Fasciotomy'] },
      ],
    },

    {
      id: 'dorsum',
      title: 'Dorsum of the foot',
      nodes: [
        {
          type: 'table',
          title: 'Cutaneous supply of the anterior leg and dorsum',
          head: ['Nerve', 'Area'],
          rows: [
            ['**Saphenous** (femoral)', 'Medial side of the front of the leg (and medial foot)'],
            ['**Lateral cutaneous nerve of the calf**', 'Upper anterior and lateral leg'],
            ['**Superficial fibular**', 'Rest of the lower anterolateral leg and **most of the dorsum**'],
            ['**Sural**', '**Lateral dorsum and the 5th toe**'],
            ['**Deep fibular**', '**First web space** (adjacent sides of toes 1–2)'],
          ],
        },
        {
          type: 'list',
          items: [
            'Subcutaneous tissue of the dorsum has **little fat**, so the **dorsal veins are easily seen**.',
            '**Inferior extensor retinaculum**: **Y-shaped**; stem laterally on the superior calcaneus; upper band to the **medial malleolus**; lower band blends with the **plantar aponeurosis**. All extensor tendons here have **synovial sheaths**.',
            '**Extensor digitorum brevis**: superior calcaneus → medial four toes; the great-toe part is the **extensor hallucis brevis** (inserts on the proximal phalanx, no expansion); others join the expansions of toes 2–4. **Deep fibular nerve.** Extends the toes.',
          ],
        },
        {
          type: 'list',
          title: 'Dorsalis pedis artery',
          items: [
            'Continuation of the **anterior tibial**, starting in front of the ankle **midway between the malleoli**; runs to the base of the **1st intermetatarsal space** and dips into the sole to join the **lateral plantar** artery, completing the **plantar arch**.',
            'Branches: **lateral tarsal**, **medial tarsal**, **arcuate** (→ dorsal metatarsals 2–4 → dorsal digitals), and the **1st dorsal metatarsal** (before it dips).',
            '**Pulse: lateral to the EHL tendon** on a line from midway between the malleoli to the 1st toe cleft.',
            { text: 'Congenitally absent or weak in a minority of people, so an absent dorsalis pedis pulse alone does not prove arterial disease; check the posterior tibial too.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 3, caption: 'Cutaneous innervation of the anterior leg and dorsum.', identify: ['Superficial fibular territory', 'Deep fibular: first web space', 'Sural: lateral dorsum'] },
        { type: 'slide', n: 12, caption: 'Inferior extensor retinaculum (Y-shaped).', identify: ['Stem on the calcaneus', 'Upper band to the medial malleolus', 'Lower band to the plantar aponeurosis'] },
        { type: 'slide', n: 15, caption: 'Dorsalis pedis artery and its branches.', identify: ['Dorsalis pedis lateral to EHL', 'Arcuate artery', 'First dorsal metatarsal artery'] },
      ],
    },

    {
      id: 'lateral',
      title: 'Lateral (fibular) compartment',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Action'],
          rows: [
            ['**Fibularis (peroneus) longus**', 'Upper 2/3 of the lateral fibula', 'Through the groove/tunnel under the **cuboid** → **lateral base of MT 1 + medial cuneiform**', '**Eversion**; maintains the **lateral longitudinal and transverse arches**'],
            ['**Fibularis (peroneus) brevis**', 'Lower 2/3 of the lateral fibula (in front of longus in the middle third)', '**Tuberosity (styloid) of MT 5**; its tendon **grooves the lateral malleolus**', '**Eversion**'],
          ],
          caption: 'Nerve: **superficial fibular**. Blood: **perforating branches of the fibular artery** through the posterior intermuscular septum.',
        },
        {
          type: 'list',
          title: 'Superficial fibular nerve',
          items: [
            'Terminal branch of the common fibular **inside fibularis longus**; emerges at its anterior border.',
            'Supplies **both fibular muscles**.',
            'Pierces the deep fascia at the **junction of the middle and lower thirds** of the leg → medial and lateral cutaneous branches to the lower leg and **most of the dorsum** (not the saphenous, sural, deep fibular or plantar territories).',
            { text: 'Its exit point through the fascia is a site of **entrapment** (e.g., after ankle sprains or in fascial defects): numbness over the dorsum.', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Fibular retinacula',
          items: [
            '**Superior:** behind the lateral malleolus, from its posterior border to the lateral calcaneus; both tendons share **one compartment and one synovial sheath**.',
            '**Inferior:** anteroinferior to the lateral malleolus, continuous with the stem of the inferior extensor retinaculum; **each tendon in its own compartment** and sheath extension.',
            { text: 'Tearing the superior retinaculum (forced dorsiflexion of an everted foot, e.g., skiing) lets the tendons **sublux** over the lateral malleolus.', beyondLecture: true },
          ],
        },
        {
          type: 'table',
          title: 'Fifth metatarsal fractures',
          head: ['', 'Avulsion (tuberosity)', 'Jones fracture'],
          rows: [
            ['**Other names**', '**Pseudo-Jones**, **dancer** fracture', '—'],
            ['**Site**', 'Tuberosity/styloid of the base', 'Transverse, **distal to the tuberosity** at the **metadiaphyseal junction**'],
            ['**Mechanism**', 'Inversion; **fibularis brevis** pulls off its attachment', 'Load on the forefoot (stress or acute)'],
            ['**Course**', 'More common; usually heals', '**Less common, harder to treat** (watershed blood supply → nonunion)'],
          ],
        },
        { type: 'slide', n: 18, caption: 'Fibularis longus and its course under the cuboid.', identify: ['Origin on the upper lateral fibula', 'Tunnel under the cuboid', 'Insertion on MT 1 and medial cuneiform'] },
        { type: 'slide', n: 19, caption: 'Fibularis brevis and fifth metatarsal fractures.', identify: ['Insertion on the MT 5 tuberosity', 'Avulsion fracture', 'Jones fracture'] },
        { type: 'slide', n: 20, caption: 'Fibular retinacula.', identify: ['Superior fibular retinaculum', 'Inferior fibular retinaculum', 'Fibularis longus and brevis tendons'] },
      ],
    },

    {
      id: 'nerve-injury',
      title: 'Common fibular nerve injury and other clinical problems',
      nodes: [
        { type: 'svg', title: 'Common fibular nerve: branches and lesions', svg: fibularSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the common fibular nerve is injured so often',
          items: [
            'It lies **superficially** as it winds around the **fibular neck**, held against bone.',
            'So it is hit by **direct trauma**, cut in **fibular neck fractures**, and **stretched** in knee injuries or dislocations.',
            { text: 'Also compressed by **tight casts**, **prolonged leg crossing**, or lying with the knee on a hard surface (e.g., during surgery or after rapid weight loss).', beyondLecture: true },
          ],
        },
        {
          type: 'table',
          head: ['Lesion', 'Motor loss', 'Sensory loss', 'Appearance/gait'],
          rows: [
            ['**Common fibular** (fibular neck)', 'All **anterior + lateral** compartment muscles', 'Anterolateral leg and **dorsum** of the foot', '**Foot drop**, **inverted foot (equinovarus)**, **steppage gait**'],
            ['**Deep fibular** at its origin', 'Anterior compartment (+ EDB)', '**First web space**', 'Foot drop; eversion preserved'],
            ['**Superficial fibular** at its origin', 'Fibularis longus and brevis', 'Lower lateral leg, most of the dorsum', 'Weak eversion; foot tends to invert'],
          ],
          caption: '**Steppage gait**: the patient flexes the hip and knee high (and externally rotates the foot) to clear the dropped toes. **Slap gait**: weak (not paralyzed) dorsiflexors let the foot slap down with each step.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Necrotizing fasciitis',
          items: [
            'A **rapidly spreading** bacterial infection that **follows fascial planes**, causing tissue damage and necrosis.',
            'Predisposing: **surgery, diabetes, fractures, contaminated wounds**.',
            'Hard to treat because it progresses so fast; with very rapid spread, **amputation** may be the treatment of choice.',
            { text: 'Red flags: **pain out of proportion** to the skin findings, rapid spread, crepitus, bullae, systemic toxicity. It is a **surgical emergency** (debridement + broad-spectrum antibiotics).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 22, caption: 'Injury to the common fibular nerve: foot drop and steppage gait.', identify: ['Fibular neck', 'Foot drop', 'Steppage gait'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nerve supplies the muscles of the anterior compartment of the leg?',
      choices: [
        { text: 'Superficial fibular', why: 'Lateral compartment.' },
        { text: 'Deep fibular', why: 'Correct.' },
        { text: 'Tibial', why: 'Posterior.' },
        { text: 'Saphenous', why: 'Cutaneous.' },
        { text: 'Sural', why: 'Cutaneous.' },
      ],
      answer: 1,
      explanation: 'Anterior compartment: **deep fibular nerve**, **anterior tibial artery**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Tibialis anterior produces which combined movement?',
      choices: [
        { text: 'Dorsiflexion and eversion', why: 'Fibularis tertius.' },
        { text: 'Dorsiflexion and inversion', why: 'Correct.' },
        { text: 'Plantarflexion and inversion', why: 'Tibialis posterior.' },
        { text: 'Plantarflexion and eversion', why: 'Fibularis longus/brevis.' },
        { text: 'Toe extension only', why: 'EDL.' },
      ],
      answer: 1,
      explanation: 'Tibialis anterior → medial cuneiform/MT 1: **dorsiflexion + inversion**; supports the medial arch.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which anterior compartment muscle everts the foot?',
      choices: [
        { text: 'Tibialis anterior', why: 'Inverts.' },
        { text: 'EHL', why: 'Great toe.' },
        { text: 'Fibularis tertius', why: 'Correct.' },
        { text: 'EDL', why: 'Toes 2–5.' },
        { text: 'Popliteus', why: 'Posterior.' },
      ],
      answer: 2,
      explanation: '**Fibularis tertius** (dorsum of MT 5 base): dorsiflexion + eversion; deep fibular nerve.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The skin of the first web space on the dorsum of the foot is supplied by the:',
      choices: [
        { text: 'Superficial fibular nerve', why: 'Most of the dorsum, except this.' },
        { text: 'Deep fibular nerve', why: 'Correct.' },
        { text: 'Sural nerve', why: 'Lateral.' },
        { text: 'Saphenous nerve', why: 'Medial.' },
        { text: 'Medial plantar nerve', why: 'Sole.' },
      ],
      answer: 1,
      explanation: '**Deep fibular**: first web space only.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Where is the dorsalis pedis pulse palpated?',
      choices: [
        { text: 'Medial to the tibialis anterior tendon', why: 'No.' },
        { text: 'Lateral to the EHL tendon, on a line from midway between the malleoli to the 1st toe cleft', why: 'Correct.' },
        { text: 'Behind the medial malleolus', why: 'Posterior tibial.' },
        { text: 'Lateral to the fibularis brevis', why: 'No.' },
        { text: 'Over the 5th metatarsal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Dorsalis pedis: **just lateral to EHL**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Fibularis brevis inserts into the:',
      choices: [
        { text: 'Base of MT 1', why: 'Fibularis longus.' },
        { text: 'Tuberosity of MT 5', why: 'Correct.' },
        { text: 'Dorsum of MT 5 base', why: 'Fibularis tertius.' },
        { text: 'Navicular', why: 'Tibialis posterior.' },
        { text: 'Cuboid', why: 'Longus grooves it.' },
      ],
      answer: 1,
      explanation: 'Brevis → **MT 5 tuberosity** (its pull causes avulsion fractures).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which nerve is most commonly injured in the lower limb?',
      choices: [
        { text: 'Tibial', why: 'Deep, protected.' },
        { text: 'Common fibular', why: 'Correct.' },
        { text: 'Femoral', why: 'No.' },
        { text: 'Obturator', why: 'No.' },
        { text: 'Sciatic', why: 'Less often.' },
      ],
      answer: 1,
      explanation: '**Common fibular**: superficial around the **fibular neck**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'At the ankle, which structure lies between the EHL tendon and the deep fibular nerve?',
      choices: [
        { text: 'Tibialis anterior tendon', why: 'Most medial.' },
        { text: 'Dorsalis pedis artery (and vein)', why: 'Correct.' },
        { text: 'EDL tendon', why: 'Most lateral.' },
        { text: 'Saphenous nerve', why: 'Superficial, medial.' },
        { text: 'Fibularis tertius', why: 'Lateral.' },
      ],
      answer: 1,
      explanation: '"Tom Has A Very Nervous Dog": TA, EHL, **Artery**, Vein, Nerve, EDL.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which tendon maintains the lateral longitudinal and transverse arches by running under the cuboid?',
      choices: [
        { text: 'Fibularis brevis', why: 'Stops at MT 5.' },
        { text: 'Fibularis longus', why: 'Correct.' },
        { text: 'Tibialis anterior', why: 'Medial.' },
        { text: 'EDL', why: 'Dorsal.' },
        { text: 'Fibularis tertius', why: 'Dorsal.' },
      ],
      answer: 1,
      explanation: '**Fibularis longus**: cuboid groove → MT 1 base + medial cuneiform.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A Jones fracture is located:',
      choices: [
        { text: 'At the tuberosity of MT 5', why: 'Avulsion (pseudo-Jones).' },
        { text: 'Transversely, distal to the MT 5 tuberosity at the metadiaphyseal junction', why: 'Correct.' },
        { text: 'At the neck of the fibula', why: 'No.' },
        { text: 'At the base of MT 1', why: 'No.' },
        { text: 'In the cuboid', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Jones: **metadiaphyseal junction**, less common, harder to heal than tuberosity avulsions.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Extensor digitorum brevis is supplied by:',
      choices: [
        { text: 'Superficial fibular nerve', why: 'Fibularis muscles.' },
        { text: 'Deep fibular nerve', why: 'Correct.' },
        { text: 'Lateral plantar nerve', why: 'Sole.' },
        { text: 'Sural nerve', why: 'Cutaneous.' },
        { text: 'Tibial nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The deep fibular nerve\'s lateral branch on the dorsum supplies **EDB/EHB**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The lateral compartment of the leg receives its blood supply from:',
      choices: [
        { text: 'Anterior tibial artery', why: 'Anterior compartment.' },
        { text: 'Perforating branches of the fibular artery', why: 'Correct.' },
        { text: 'Dorsalis pedis', why: 'Dorsum.' },
        { text: 'Popliteal artery directly', why: 'No.' },
        { text: 'Lateral plantar artery', why: 'Sole.' },
      ],
      answer: 1,
      explanation: 'Lateral compartment has no main artery: **fibular artery perforators** through the posterior septum.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old soccer player is kicked on the lateral side of the knee and has a fibular neck fracture. He can\'t dorsiflex or evert the right foot, and the dorsum of the foot and lower lateral leg are numb. What gait will he have?',
      choices: [
        { text: 'Trendelenburg gait', why: 'Superior gluteal nerve.' },
        { text: 'Steppage gait from foot drop (common fibular nerve injury)', why: 'Correct.' },
        { text: 'Waddling gait', why: 'Bilateral abductors.' },
        { text: 'Gluteus maximus lurch', why: 'Inferior gluteal.' },
        { text: 'Antalgic gait only', why: 'Doesn\'t explain the deficit.' },
      ],
      answer: 1,
      explanation: 'Common fibular lesion → foot drop + inversion; **steppage** to clear the toes.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 25-year-old has a closed tibial shaft fracture in a long-leg cast. Hours later he has escalating anterior leg pain unrelieved by opioids, severe pain with passive toe flexion, and numbness between the first and second toes. Dorsalis pedis is palpable. What is the next step?',
      choices: [
        { text: 'Elevate and observe; pulses are present', why: 'Pulses persist until late.' },
        { text: 'Remove the cast, measure compartment pressures and perform emergency fasciotomy', why: 'Correct.' },
        { text: 'Increase opioids', why: 'Masks a surgical emergency.' },
        { text: 'MRI the next day', why: 'Delay.' },
        { text: 'Treat as DVT', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Anterior compartment syndrome**: pain out of proportion, pain on stretch, deep fibular numbness (1st web). Emergency **fasciotomy**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old rolls her ankle into inversion stepping off a curb and has tenderness at the base of the fifth metatarsal. X-ray shows a small fragment pulled off the tuberosity. Which muscle\'s pull caused it?',
      choices: [
        { text: 'Fibularis longus', why: 'Inserts on MT 1.' },
        { text: 'Fibularis brevis', why: 'Correct.' },
        { text: 'Fibularis tertius', why: 'Dorsal base, less often.' },
        { text: 'Tibialis anterior', why: 'Medial.' },
        { text: 'Abductor digiti minimi', why: 'Proximal phalanx.' },
      ],
      answer: 1,
      explanation: 'Tuberosity **avulsion (pseudo-Jones/dancer) fracture** by **fibularis brevis** during inversion.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A college basketball player has gradual lateral forefoot pain; X-ray shows a transverse fracture about 2 cm distal to the MT 5 tuberosity at the metadiaphyseal junction. Why is the prognosis more guarded than for a tuberosity avulsion?',
      choices: [
        { text: 'It always involves the joint', why: 'No.' },
        { text: 'It is a Jones fracture in a watershed zone with poorer blood supply, so nonunion is more likely', why: 'Correct.' },
        { text: 'It damages the deep fibular nerve', why: 'No.' },
        { text: 'It tears fibularis longus', why: 'No.' },
        { text: 'It is actually a stress reaction only', why: 'There is a fracture.' },
      ],
      answer: 1,
      explanation: 'Lecture: Jones fractures are **less common and more difficult to treat**; the metadiaphyseal watershed limits healing.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 70-year-old with peripheral arterial disease is examined. Where should you palpate to assess the dorsalis pedis artery?',
      choices: [
        { text: 'Medial to tibialis anterior at the ankle', why: 'No.' },
        { text: 'Just lateral to the EHL tendon on the dorsum of the foot', why: 'Correct.' },
        { text: 'Behind the lateral malleolus', why: 'No.' },
        { text: 'In the first web space on the plantar side', why: 'No.' },
        { text: 'Over the navicular tuberosity', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Dorsalis pedis: **lateral to EHL**, from midway between the malleoli toward the 1st toe cleft.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'After a knee surgery with prolonged lateral positioning, a patient has numbness only in the first web space on the dorsum and can\'t dorsiflex the ankle or extend the toes, but eversion is normal. Which nerve is injured?',
      choices: [
        { text: 'Common fibular', why: 'Would also lose eversion and dorsal sensation.' },
        { text: 'Deep fibular', why: 'Correct.' },
        { text: 'Superficial fibular', why: 'Eversion would be weak.' },
        { text: 'Tibial', why: 'Plantarflexion/sole.' },
        { text: 'Sural', why: 'Lateral foot sensation.' },
      ],
      answer: 1,
      explanation: 'Isolated **deep fibular**: anterior compartment (dorsiflexion, toe extension) + **first web**; eversion spared.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 56-year-old diabetic has a small leg wound that within hours becomes extremely painful with dusky skin, crepitus and fever; the pain is far worse than the skin appearance suggests. What is the concern and why is it dangerous?',
      choices: [
        { text: 'Cellulitis; responds to oral antibiotics', why: 'Underestimates it.' },
        { text: 'Necrotizing fasciitis; it spreads rapidly along fascial planes and may require radical debridement or amputation', why: 'Correct.' },
        { text: 'Anterior compartment syndrome only', why: 'No infection signs.' },
        { text: 'DVT', why: 'No.' },
        { text: 'Gout', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **necrotizing fasciitis** follows fascial planes; risk factors include **diabetes**; rapid spread may require **amputation**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 40-year-old has numbness over most of the dorsum of the foot and weak eversion, but normal dorsiflexion and normal first-web sensation. Where is the lesion?',
      choices: [
        { text: 'Deep fibular nerve', why: 'Dorsiflexion/first web.' },
        { text: 'Superficial fibular nerve', why: 'Correct.' },
        { text: 'Common fibular at the fibular neck', why: 'Would add foot drop.' },
        { text: 'Tibial nerve', why: 'Sole.' },
        { text: 'L5 root', why: 'Would weaken dorsiflexion/EHL too.' },
      ],
      answer: 1,
      explanation: '**Superficial fibular**: fibularis longus and brevis (eversion) + most of the dorsum.',
      omm: false,
    },
  ],
}
