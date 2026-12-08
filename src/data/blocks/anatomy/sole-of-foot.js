// Source: ANATOMY/07_SoleOfFoot (with voiceover).pptx — Kamal Abouzaid, MD, PhD (20 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const layersSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four muscle layers of the sole and their nerves">
<style>
.ly-t{fill:var(--ink);font-size:13px;font-weight:700}
.ly-s{fill:var(--muted);font-size:11px}
.ly-m{fill:var(--c1);font-weight:700}
.ly-l{fill:var(--c3);font-weight:700}
</style>
<text class="ly-t" x="340" y="18" text-anchor="middle">Sole, superficial (top) → deep (bottom) · <tspan class="ly-m">medial plantar</tspan> vs <tspan class="ly-l">lateral plantar</tspan></text>
<rect x="10" y="28" width="660" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ly-s" x="340" y="46" text-anchor="middle">skin → fibrous fat pad → PLANTAR APONEUROSIS (medial calcaneal tubercle → toes)</text>
<g>
<rect x="10" y="62" width="660" height="56" rx="8" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ly-t" x="24" y="84">1st layer</text>
<text class="ly-s" x="110" y="84"><tspan class="ly-m">abductor hallucis</tspan> · <tspan class="ly-m">flexor digitorum brevis</tspan> · <tspan class="ly-l">abductor digiti minimi</tspan></text>
<text class="ly-s" x="110" y="104">three short muscles side by side, all from the calcaneal tubercles</text>
</g>
<g>
<rect x="10" y="124" width="660" height="56" rx="8" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="ly-t" x="24" y="146">2nd layer</text>
<text class="ly-s" x="110" y="146">FHL + FDL tendons · <tspan class="ly-l">quadratus plantae</tspan> · lumbricals (<tspan class="ly-m">1st</tspan>; <tspan class="ly-l">lateral 3</tspan>)</text>
<text class="ly-s" x="110" y="166">plantar vessels and nerves run between layers 1 and 2</text>
</g>
<g>
<rect x="10" y="186" width="660" height="56" rx="8" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="ly-t" x="24" y="208">3rd layer</text>
<text class="ly-s" x="110" y="208"><tspan class="ly-m">flexor hallucis brevis</tspan> · <tspan class="ly-l">adductor hallucis</tspan> (deep br.) · <tspan class="ly-l">flexor digiti minimi brevis</tspan> (superficial br.)</text>
<text class="ly-s" x="110" y="228">short muscles confined to the metatarsal region</text>
</g>
<g>
<rect x="10" y="248" width="660" height="56" rx="8" fill="var(--fill1)" stroke="var(--c5)" stroke-width="1.5"/>
<text class="ly-t" x="24" y="270">4th layer</text>
<text class="ly-s" x="110" y="270"><tspan class="ly-l">plantar + dorsal interossei</tspan> (PAD/DAB, axis = 2nd toe) · fibularis longus + tibialis posterior tendons</text>
<text class="ly-s" x="110" y="290">fibularis longus in the cuboid groove, roofed by the long plantar ligament</text>
</g>
<text class="ly-s" x="340" y="322" text-anchor="middle">Medial plantar supplies only 4 muscles ("LAFF"): 1st Lumbrical, Abductor hallucis, FDB, FHB; lateral plantar does the rest.</text>
</svg>`

const archSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arches of the foot: bones, keystone and supports">
<style>
.ar-t{fill:var(--ink);font-size:13px;font-weight:700}
.ar-s{fill:var(--muted);font-size:11px}
.ar-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="216" height="280" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ar-t" x="118" y="34" text-anchor="middle" fill="var(--c1)">MEDIAL longitudinal</text>
<path d="M30,120 Q118,50 206,120" fill="none" stroke="var(--c1)" stroke-width="4"/>
<circle cx="118" cy="76" r="8" fill="var(--c5)"/>
<text class="ar-s" x="118" y="126" text-anchor="middle">keystone: TALAR HEAD</text>
<text class="ar-b" x="24" y="140">Bones</text>
<text class="ar-s" x="24" y="156">calcaneus, talus, navicular,</text>
<text class="ar-s" x="24" y="170">3 cuneiforms, metatarsals 1–3</text>
<text class="ar-b" x="24" y="194">Passive</text>
<text class="ar-s" x="24" y="210">PLANTAR APONEUROSIS (most</text>
<text class="ar-s" x="24" y="224">important), SPRING ligament</text>
<text class="ar-b" x="24" y="248">Dynamic</text>
<text class="ar-s" x="24" y="264">FHL, FDL (to toes 2–3), tibialis</text>
<text class="ar-s" x="24" y="278">post. + ant., abductor hallucis</text>
</g>
<g>
<rect x="232" y="10" width="216" height="280" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ar-t" x="340" y="34" text-anchor="middle" fill="var(--c3)">LATERAL longitudinal</text>
<path d="M252,120 Q340,80 428,120" fill="none" stroke="var(--c3)" stroke-width="4"/>
<circle cx="340" cy="99" r="8" fill="var(--c5)"/>
<text class="ar-s" x="340" y="125" text-anchor="middle">keystone: CUBOID</text>
<text class="ar-b" x="246" y="140">Bones</text>
<text class="ar-s" x="246" y="156">calcaneus, cuboid,</text>
<text class="ar-s" x="246" y="170">MT 4–5 (a low arch)</text>
<text class="ar-b" x="246" y="194">Passive</text>
<text class="ar-s" x="246" y="210">lateral plantar aponeurosis,</text>
<text class="ar-s" x="246" y="224">LONG + SHORT plantar ligaments</text>
<text class="ar-b" x="246" y="248">Dynamic</text>
<text class="ar-s" x="246" y="264">FIBULARIS LONGUS (most important),</text>
<text class="ar-s" x="246" y="278">FDL to toes 4–5, abd. digiti minimi</text>
</g>
<g>
<rect x="454" y="10" width="216" height="280" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="ar-t" x="562" y="34" text-anchor="middle" fill="var(--c6)">TRANSVERSE</text>
<path d="M476,120 Q560,70 650,120" fill="none" stroke="var(--c6)" stroke-width="4" stroke-dasharray="0"/>
<text class="ar-s" x="562" y="125" text-anchor="middle">a HALF arch (completed by</text>
<text class="ar-s" x="562" y="139" text-anchor="middle">the other foot)</text>
<text class="ar-b" x="468" y="162">Bones</text>
<text class="ar-s" x="468" y="178">bases of the 5 metatarsals,</text>
<text class="ar-s" x="468" y="192">cuboid, cuneiforms (wedges)</text>
<text class="ar-b" x="468" y="214">Passive</text>
<text class="ar-s" x="468" y="230">tarsometatarsal ligaments</text>
<text class="ar-b" x="468" y="252">Dynamic</text>
<text class="ar-s" x="468" y="268">FIBULARIS LONGUS (most</text>
<text class="ar-s" x="468" y="282">important); adductor hallucis</text>
</g>
</svg>`

export default {
  summary: [
    '**Sole = palm of the foot:** thick, creased skin bound to the **plantar aponeurosis**; septated, pressurized fat makes a **shock-absorbing heel pad**. Skin: **medial plantar** (medial sole, medial **3½** toes incl. nail beds), **lateral plantar** (lateral 1½ toes), **medial calcaneal** (heel), **saphenous** (medial border), **sural** (lateral border and heel). **Plantar fasciitis** = the commonest heel pain: **first-step pain in the morning**, maximal tenderness at the **medial calcaneal tubercle**; a **calcaneal spur** may form there.',
    '**Four muscle layers:** (1) **abductor hallucis, flexor digitorum brevis, abductor digiti minimi**; (2) **FHL and FDL tendons + quadratus plantae + lumbricals**; (3) **flexor hallucis brevis, adductor hallucis, flexor digiti minimi brevis**; (4) **interossei** (**PAD/DAB**, axis = **2nd toe**) + **fibularis longus and tibialis posterior** tendons. **Medial plantar nerve supplies only four ("LAFF")**: 1st **L**umbrical, **A**bductor hallucis, **F**DB, **F**HB; the **lateral plantar** supplies the rest (like the ulnar nerve in the hand).',
    '**Long-tendon helpers:** **quadratus plantae** inserts into FDL and **straightens its oblique pull**; **lumbricals** arise from FDL and keep the IP joints **extended** so toes don\'t buckle when walking. **Plantar vessels and nerves** run **between layers 1 and 2**, the arteries more marginal than the nerves. The **lateral plantar artery** forms the **deep plantar arch**, completed by the **dorsalis pedis** in the 1st intermetatarsal space; the medial plantar forms no arch.',
    '**Morton neuroma:** painful fibroneuroma of a plantar digital nerve, usually in the **3rd web space** (between toes 3 and 4). **Morton syndrome:** inherited **short first metatarsal** → pain at the bases of the first two metatarsals and the **2nd metatarsal head**.',
    '**Arches:** **medial longitudinal** (calcaneus, talus, navicular, cuneiforms, MT 1–3; keystone **talar head**; main weight-bearing/shock-absorbing arch; **plantar aponeurosis** most important passive support, plus spring ligament; dynamic: FHL, FDL, tibialis posterior/anterior). **Lateral longitudinal** (calcaneus, **cuboid** keystone, MT 4–5; **fibularis longus** most important). **Transverse** (MT bases, cuboid, cuneiforms; a half-arch; **fibularis longus** most important). **Flexible flatfoot** (arch disappears only on weight-bearing; lax ligaments) vs **rigid flatfoot** (flat even off-weight; bone deformity or **tibialis posterior** failure → talar head drops inferomedially).',
  ],

  sections: [
    {
      id: 'skin',
      title: 'Skin, aponeurosis and plantar fasciitis',
      nodes: [
        {
          type: 'table',
          title: 'Cutaneous innervation of the sole',
          head: ['Nerve', 'Area'],
          rows: [
            ['**Medial calcaneal branches** (tibial)', 'Medial, posterior and inferior **heel**'],
            ['**Medial plantar**', 'Medial sole and **medial 3½ toes** (to the nail beds)'],
            ['**Lateral plantar**', 'Lateral sole and **lateral 1½ toes** (to the nail beds)'],
            ['**Saphenous**', '**Medial border** of the sole'],
            ['**Sural**', '**Lateral heel and lateral border** of the sole'],
          ],
          caption: 'Same pattern as the hand: medial plantar ≈ median, lateral plantar ≈ ulnar.',
        },
        {
          type: 'list',
          title: 'Plantar aponeurosis',
          items: [
            'Thickened central part of the deep fascia, from the **medial calcaneal tubercle**, fanning to the toes.',
            'Distal bands (one per toe) are linked by **superficial transverse metatarsal ligaments**; slips split for the flexor tendons and blend with the **fibrous flexor sheaths** and **deep transverse metatarsal ligaments**.',
            'Septa from its edges separate **FDB** from the two abductors and attach to the 1st and 5th metatarsals.',
            '**Fibrous flexor sheaths** (deep fascia of the toes) hold the tendons in place during flexion.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Plantar fasciitis and calcaneal spur',
          items: [
            '**Most common cause of heel pain**; middle-aged people, or younger people on their feet a lot (athletes, soldiers), especially with **poor footwear**. Uni- or bilateral.',
            'Repeated strain → tiny tears in the aponeurosis.',
            'Hallmark: **pain with the first steps out of bed** (the fascia tightens overnight).',
            'Maximal tenderness at the **medial tubercle of the calcaneus** (its origin).',
            'A **calcaneal (heel) spur**: calcium deposits where the fascia pulls on the heel → pointed **osteophyte** on X-ray; can occur alone or with fasciitis.',
            { text: 'Treatment: stretching of the fascia and calf, orthotics, night splints; OMT to the plantar fascia, calf and lower extremity chain.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 3, caption: 'Cutaneous innervation of the sole.', identify: ['Medial plantar territory (medial 3½ toes)', 'Lateral plantar territory (lateral 1½ toes)', 'Medial calcaneal branches'] },
        { type: 'slide', n: 4, caption: 'Plantar aponeurosis.', identify: ['Origin at the medial calcaneal tubercle', 'Digital bands', 'Superficial transverse metatarsal ligaments'] },
        { type: 'slide', n: 5, caption: 'Plantar fasciitis and calcaneal spur.', identify: ['Tender point at the medial calcaneal tubercle', 'Calcaneal spur on X-ray'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Muscles of the sole (four layers)',
      nodes: [
        { type: 'svg', title: 'The four layers and their nerves', svg: layersSvg },
        {
          type: 'table',
          head: ['Layer', 'Muscle', 'Attachments', 'Nerve', 'Action'],
          rows: [
            ['1', '**Abductor hallucis**', 'Medial calcaneal tubercle → medial base of proximal phalanx of the great toe', '**Medial plantar**', 'Abducts the great toe; medial arch'],
            ['1', '**Flexor digitorum brevis**', 'Medial calcaneal tubercle → sides of the **middle phalanges** of toes 2–5 (split tendons)', '**Medial plantar**', 'Flexes PIP and MTP joints'],
            ['1', '**Abductor digiti minimi**', 'Medial + lateral calcaneal tubercles → lateral base of proximal phalanx of toe 5', '**Lateral plantar**', 'Abducts the little toe; lateral arch'],
            ['2', '**Quadratus plantae**', 'Medial and lateral calcaneus → **FDL tendon**', '**Lateral plantar**', '**Straightens FDL pull**; flexes toes via it'],
            ['2', '**Lumbricals (4)**', 'From the **FDL tendons** (1st unipennate, others bipennate) → **dorsal digital expansions**', '1st: **medial plantar**; 2–4: **lateral plantar**', 'Keep IP joints **extended** in walking so toes don\'t buckle'],
            ['3', '**Flexor hallucis brevis**', 'Cuboid, lateral cuneiform → both sides of proximal phalanx of the great toe **via sesamoids**', '**Medial plantar**', 'Flexes the 1st MTP'],
            ['3', '**Adductor hallucis**', 'Oblique head: long plantar ligament, MT 2–4 bases; transverse head: deep transverse ligaments', '**Deep branch of lateral plantar**', 'Adducts the great toe; **transverse arch**'],
            ['3', '**Flexor digiti minimi brevis**', 'Base of MT 5 → base of proximal phalanx of toe 5', 'Superficial branch of lateral plantar', 'Flexes the 5th MTP'],
            ['4', '**Plantar interossei (3)**', 'Own metatarsal (3, 4, 5) → **medial** side of toes 3–5', '**Lateral plantar**', '**PAD**: adduct toward the 2nd toe'],
            ['4', '**Dorsal interossei (4)**', 'Two heads from adjacent metatarsals → 2nd toe (both sides), lateral sides of toes 3 and 4', '**Lateral plantar**', '**DAB**: abduct from the 2nd toe'],
          ],
          caption: 'The **axis of abduction/adduction is the 2nd toe** (the 3rd finger in the hand): the 2nd toe has **no plantar interosseous** but **two dorsal** ones. Interossei also flex MTPs and extend IPs via the dorsal expansions.',
        },
        {
          type: 'list',
          title: 'Long tendons in the sole',
          items: [
            '**FHL** runs like a **bowstring under the medial arch**, in a groove between the two **sesamoids** under the 1st metatarsal head, to the distal phalanx of the great toe.',
            '**FDL** splits into four tendons that **perforate** the FDB tendons to reach the distal phalanges.',
            '**Fibularis longus** crosses the sole obliquely in the **groove under the cuboid**, turned into a tunnel by the **long plantar ligament**, to the **base of MT 1 and the medial cuneiform**.',
            '**Tibialis posterior** lies above the **sustentaculum tali and spring ligament**, inserting mainly on the **navicular tuberosity**.',
          ],
        },
        { type: 'slide', n: 6, caption: 'First layer of the sole.', identify: ['Abductor hallucis', 'Flexor digitorum brevis', 'Abductor digiti minimi'] },
        { type: 'slide', n: 9, caption: 'Second layer: quadratus plantae and lumbricals.', identify: ['Quadratus plantae inserting into FDL', 'Lumbricals arising from FDL tendons'] },
        { type: 'slide', n: 11, caption: 'Fourth layer: interossei.', identify: ['Plantar interossei (adduct)', 'Dorsal interossei (abduct)', 'Second toe as the axis'] },
        { type: 'slide', n: 12, caption: 'Fibularis longus and tibialis posterior tendons in the sole.', identify: ['Fibularis longus in the cuboid groove', 'Long plantar ligament', 'Tibialis posterior to the navicular'] },
      ],
    },

    {
      id: 'neurovascular',
      title: 'Plantar vessels and nerves',
      nodes: [
        {
          type: 'table',
          head: ['', 'Medial plantar', 'Lateral plantar'],
          rows: [
            ['**Size**', 'Artery: **smaller**; nerve: **larger**', 'Artery: **larger**; nerve: **smaller**'],
            ['**Course**', 'Along the medial border; nerve between **abductor hallucis and FDB**', 'Obliquely toward the **base of MT 5**, then splits (superficial and deep branches)'],
            ['**Artery\'s fate**', 'Muscular and cutaneous branches; **no plantar arch**', 'Becomes the **deep plantar arch** across MT 4–2 bases, joined by the **dorsalis pedis** in the 1st intermetatarsal space; plantar metatarsal and perforating branches'],
            ['**Nerve roots (lecture)**', '**L5**', '**S1, S2**'],
            ['**Muscles**', '**4: abductor hallucis, FDB, FHB, 1st lumbrical**', 'All others: quadratus plantae, abductor and flexor digiti minimi, lateral 3 lumbricals, all interossei, **adductor hallucis**'],
            ['**Skin**', 'Medial sole, **medial 3½ toes**', 'Lateral sole, **lateral 1½ toes**'],
          ],
          caption: 'Both are terminal branches of the **posterior tibial artery** and **tibial nerve**; they run **between the 1st and 2nd layers**, arteries more marginal than nerves, each with paired venae comitantes.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Morton neuroma vs Morton syndrome',
          items: [
            '**Morton neuroma:** a fibroneuromatous thickening of a plantar digital nerve, most often in the **3rd web space** (toes 3–4); the lecture names the branch of the **medial plantar** there. Burning forefoot pain, numb adjacent toes.',
            '**Morton syndrome** (inherited): **short first metatarsal**, so the 2nd takes extra load → pain and tenderness at the bases of the first two metatarsals and the **2nd metatarsal head**.',
            { text: 'Neuroma clue: tight shoes/high heels; a palpable **click** squeezing the metatarsal heads (Mulder sign).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 14, caption: 'Lateral plantar artery and the deep plantar arch.', identify: ['Lateral plantar artery crossing the sole', 'Deep plantar arch', 'Junction with the dorsalis pedis'] },
        { type: 'slide', n: 15, caption: 'Medial plantar nerve and its four muscles.', identify: ['Medial plantar nerve between abductor hallucis and FDB', 'Digital branches to the medial 3½ toes'] },
        { type: 'slide', n: 16, caption: 'Lateral plantar nerve; Morton neuroma.', identify: ['Superficial and deep branches', 'Digital nerve in the 3rd web space'] },
      ],
    },

    {
      id: 'arches',
      title: 'Arches of the foot and flatfoot',
      nodes: [
        {
          type: 'list',
          items: [
            'The arched, springy foot is **distinctively human**. In standing, the heel, **lateral margin**, ball of the foot and toe pads touch the ground; the **medial margin arches up**.',
            'Arches are present **from birth** but masked by fat in infants.',
            'The **medial longitudinal arch** is the **primary weight-bearing and shock-absorbing** structure.',
          ],
        },
        { type: 'svg', title: 'The three arches', svg: archSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the arches are held up',
          items: [
            '**Bones** (keystones: talar head medially, cuboid laterally; wedge-shaped intermediate and lateral cuneiforms transversely).',
            '**Ligaments = passive tie-beams:** the **plantar aponeurosis** (most important for the medial arch), the **spring (plantar calcaneonavicular) ligament** under the talar head, and the **long and short plantar ligaments** laterally.',
            '**Muscles = dynamic bowstrings** that draw the pillars together: **FHL** and FDL medially; **fibularis longus** laterally and across the transverse arch.',
            'During **brief standing** the ligaments do the work; with **prolonged standing** they "tire" and the long flexors kick in (you press your toe pads down).',
            'The **fibularis longus + tibialis anterior** tendons form a **"stirrup"** under the midfoot that supports all the arches.',
          ],
        },
        {
          type: 'table',
          title: 'Pes planus (flatfoot)',
          head: ['', 'Flexible flatfoot', 'Rigid flatfoot'],
          rows: [
            ['**Appearance**', 'Arch **disappears on weight-bearing**, normal when not', '**Flat even off-weight**'],
            ['**Cause**', '**Loose/degenerated intrinsic ligaments** (inadequate **passive** support); more common', '**Bone deformity** (e.g., tarsal coalition) or **tibialis posterior dysfunction** (inadequate **dynamic** support): trauma, age, denervation'],
            ['**Mechanism**', '—', 'Without dynamic support the spring ligament can\'t hold the **talar head**, which **displaces inferomedially**'],
          ],
          caption: 'A flat-looking sole **before age 3** is normal (thick fat pad).',
        },
        { type: 'slide', n: 18, caption: 'Medial longitudinal arch: bones and supports.', identify: ['Talar head keystone', 'Plantar aponeurosis and spring ligament', 'FHL as a bowstring'] },
        { type: 'slide', n: 20, caption: 'Pes planus.', identify: ['Collapsed medial longitudinal arch', 'Talar head displaced inferomedially'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nerve supplies the skin of the medial 3½ toes on the plantar side?',
      choices: [
        { text: 'Lateral plantar', why: 'Lateral 1½.' },
        { text: 'Medial plantar', why: 'Correct.' },
        { text: 'Saphenous', why: 'Medial border of the foot.' },
        { text: 'Deep fibular', why: 'Dorsal first web.' },
        { text: 'Sural', why: 'Lateral border.' },
      ],
      answer: 1,
      explanation: '**Medial plantar**: medial sole + medial 3½ toes (incl. nail beds), like the median nerve in the hand.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which muscle is supplied by the medial plantar nerve?',
      choices: [
        { text: 'Adductor hallucis', why: 'Deep branch of lateral plantar.' },
        { text: 'Quadratus plantae', why: 'Lateral plantar.' },
        { text: 'Flexor hallucis brevis', why: 'Correct.' },
        { text: 'Abductor digiti minimi', why: 'Lateral plantar.' },
        { text: 'Dorsal interossei', why: 'Lateral plantar.' },
      ],
      answer: 2,
      explanation: 'Medial plantar: **1st lumbrical, abductor hallucis, FDB, FHB** ("LAFF").',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The axis for abduction and adduction of the toes is the:',
      choices: [
        { text: 'Great toe', why: 'No.' },
        { text: 'Second toe', why: 'Correct.' },
        { text: 'Third toe', why: 'That is the hand\'s axis (middle finger).' },
        { text: 'Fourth toe', why: 'No.' },
        { text: 'Fifth toe', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Second toe**: it has two dorsal interossei and no plantar interosseous.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'What is the function of quadratus plantae?',
      choices: [
        { text: 'Abducts the great toe', why: 'Abductor hallucis.' },
        { text: 'Straightens the oblique pull of the FDL tendons', why: 'Correct.' },
        { text: 'Adducts the toes', why: 'Plantar interossei.' },
        { text: 'Everts the foot', why: 'Fibularis.' },
        { text: 'Extends the toes', why: 'Lumbricals/extensors.' },
      ],
      answer: 1,
      explanation: 'Quadratus plantae inserts into FDL and **straightens its pull** (FDL enters the sole obliquely from the medial side).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Plantar fasciitis characteristically causes:',
      choices: [
        { text: 'Night pain in the toes', why: 'No.' },
        { text: 'Heel pain with the first steps in the morning, maximal at the medial calcaneal tubercle', why: 'Correct.' },
        { text: 'Pain over the navicular tuberosity', why: 'Tibialis posterior.' },
        { text: 'Burning between toes 3 and 4', why: 'Morton neuroma.' },
        { text: 'Pain behind the lateral malleolus', why: 'Fibular tendons.' },
      ],
      answer: 1,
      explanation: '**First-step pain** + tenderness at the **medial calcaneal tubercle** (aponeurosis origin).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The keystone of the medial longitudinal arch is the:',
      choices: [
        { text: 'Cuboid', why: 'Lateral arch.' },
        { text: 'Head of the talus', why: 'Correct.' },
        { text: 'Navicular', why: 'Part of the arch, not the keystone.' },
        { text: 'Calcaneus', why: 'Posterior pillar.' },
        { text: 'Medial cuneiform', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Medial arch keystone = **talar head**; lateral arch keystone = **cuboid**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The most important ligamentous support of the medial longitudinal arch is the:',
      choices: [
        { text: 'Long plantar ligament', why: 'Lateral arch.' },
        { text: 'Plantar aponeurosis', why: 'Correct (lecture).' },
        { text: 'Deltoid ligament', why: 'Ankle.' },
        { text: 'Anterior talofibular ligament', why: 'Ankle.' },
        { text: 'Interosseous membrane', why: 'Leg.' },
      ],
      answer: 1,
      explanation: 'Lecture: **plantar aponeurosis** is the most important ligamentous support; the **spring ligament** also supports the talar head.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which tendon is the most important factor maintaining the lateral longitudinal and transverse arches?',
      choices: [
        { text: 'Tibialis posterior', why: 'Medial.' },
        { text: 'FHL', why: 'Medial.' },
        { text: 'Fibularis longus', why: 'Correct.' },
        { text: 'Fibularis brevis', why: 'Inserts at MT 5; not across the sole.' },
        { text: 'EDL', why: 'Dorsal.' },
      ],
      answer: 2,
      explanation: '**Fibularis longus** pulls the cuboid up and approximates the foot borders across the sole.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which artery forms the deep plantar arch?',
      choices: [
        { text: 'Medial plantar artery', why: 'Forms no arch.' },
        { text: 'Lateral plantar artery (completed by the dorsalis pedis)', why: 'Correct.' },
        { text: 'Fibular artery', why: 'Ends at the heel.' },
        { text: 'Anterior tibial artery', why: 'Becomes dorsalis pedis.' },
        { text: 'Arcuate artery', why: 'Dorsum.' },
      ],
      answer: 1,
      explanation: 'Lateral plantar → **deep plantar arch**, joined by the **dorsalis pedis** in the 1st intermetatarsal space.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Morton neuroma most often involves the digital nerve in which web space?',
      choices: [
        { text: 'First', why: 'Deep fibular dorsal web.' },
        { text: 'Second', why: 'Less common.' },
        { text: 'Third', why: 'Correct.' },
        { text: 'Fourth', why: 'Less common.' },
        { text: 'It always involves the sural nerve', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Third web space** (between toes 3 and 4).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'What do the lumbricals of the foot do?',
      choices: [
        { text: 'Flex the IP joints', why: 'They extend them.' },
        { text: 'Keep the IP joints extended during walking so the toes don\'t buckle', why: 'Correct.' },
        { text: 'Abduct the toes', why: 'Dorsal interossei.' },
        { text: 'Invert the foot', why: 'No.' },
        { text: 'Maintain the transverse arch', why: 'Adductor hallucis/fibularis longus.' },
      ],
      answer: 1,
      explanation: 'Lumbricals (from FDL) insert into the dorsal expansions and **keep the IPs extended**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A flatfoot that is flat even when not bearing weight is most likely due to:',
      choices: [
        { text: 'Lax intrinsic ligaments', why: 'Flexible flatfoot.' },
        { text: 'Bone deformity or tibialis posterior dysfunction', why: 'Correct: rigid flatfoot.' },
        { text: 'Normal infant fat pad', why: 'Normal under 3.' },
        { text: 'Strong fibularis longus', why: 'No.' },
        { text: 'Plantar fasciitis', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Rigid** flatfoot: bony deformity or loss of **dynamic** support (tibialis posterior) → talar head drops inferomedially.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old mail carrier has 3 months of sharp heel pain, worst with the first steps out of bed and after sitting, easing as she walks. Tenderness is maximal at the plantar-medial heel. X-ray shows a small inferior calcaneal osteophyte. What is the diagnosis?',
      choices: [
        { text: 'Achilles tendinitis', why: 'Posterior heel.' },
        { text: 'Plantar fasciitis with a calcaneal spur', why: 'Correct.' },
        { text: 'Tarsal tunnel syndrome', why: 'Burning/tingling, not first-step pain.' },
        { text: 'Morton neuroma', why: 'Forefoot.' },
        { text: 'Calcaneal stress fracture', why: 'Squeeze test; no first-step pattern.' },
      ],
      answer: 1,
      explanation: 'First-step pain at the **medial calcaneal tubercle**; spurs can accompany fasciitis.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 40-year-old woman who wears narrow high heels has burning pain in the forefoot radiating to the 3rd and 4th toes, relieved by removing her shoes. Squeezing the metatarsal heads reproduces pain and a click. What is the diagnosis?',
      choices: [
        { text: 'Morton syndrome', why: 'Short 1st metatarsal; pain at the 2nd MT head.' },
        { text: 'Morton neuroma of the 3rd web space', why: 'Correct.' },
        { text: 'Plantar fasciitis', why: 'Heel.' },
        { text: 'Hallux valgus', why: 'Great toe.' },
        { text: 'Tarsal tunnel', why: 'Whole sole.' },
      ],
      answer: 1,
      explanation: 'Fibroneuroma of the **3rd web space** digital nerve; tight shoes compress it.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old has an inherited short first metatarsal and pain and callus under the second metatarsal head. What is this called?',
      choices: [
        { text: 'Morton neuroma', why: 'Nerve.' },
        { text: 'Morton syndrome', why: 'Correct.' },
        { text: 'Pes cavus', why: 'High arch.' },
        { text: 'Hallux rigidus', why: '1st MTP arthritis.' },
        { text: 'Jones fracture', why: '5th MT.' },
      ],
      answer: 1,
      explanation: '**Morton syndrome**: short 1st MT shifts load → pain at the bases of MT 1–2 and the **2nd MT head**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 12-year-old has flat feet when standing, but the arches reappear when he sits with his feet hanging or stands on tiptoe. He has no pain. What is the most likely cause?',
      choices: [
        { text: 'Tarsal coalition', why: 'Rigid flatfoot.' },
        { text: 'Flexible flatfoot from lax intrinsic ligaments', why: 'Correct.' },
        { text: 'Tibialis posterior rupture', why: 'Rigid, adult.' },
        { text: 'Normal infant fat pad', why: 'Not at 12.' },
        { text: 'Fibularis longus paralysis', why: 'Not typical.' },
      ],
      answer: 1,
      explanation: '**Flexible** flatfoot: arch lost only under load; inadequate **passive** (ligamentous) support. More common type.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 65-year-old woman has progressive medial ankle pain and flattening of one foot that stays flat even when sitting. The talar head is palpable medially and inferiorly. Failure of which structures explains this?',
      choices: [
        { text: 'Fibularis longus and long plantar ligament', why: 'Lateral arch.' },
        { text: 'Tibialis posterior (dynamic support) with secondary spring ligament failure', why: 'Correct.' },
        { text: 'Plantar interossei', why: 'No.' },
        { text: 'Extensor digitorum longus', why: 'No.' },
        { text: 'Achilles tendon', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: without tibialis posterior support the **spring ligament** can\'t hold the **talar head**, which drops **inferomedially** (rigid flatfoot).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A patient with a lesion of the lateral plantar nerve would most likely have weakness of:',
      choices: [
        { text: 'Abductor hallucis', why: 'Medial plantar.' },
        { text: 'Flexor hallucis brevis', why: 'Medial plantar.' },
        { text: 'Adduction and abduction of the toes (interossei) and adductor hallucis', why: 'Correct.' },
        { text: 'First lumbrical', why: 'Medial plantar.' },
        { text: 'Flexor digitorum brevis', why: 'Medial plantar.' },
      ],
      answer: 2,
      explanation: 'Lateral plantar supplies **all interossei**, adductor hallucis, quadratus plantae, lateral 3 lumbricals, ADM, FDMB.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A dancer stands for long rehearsals and notices that after a while she presses her toes into the floor to feel steadier. What explains this?',
      choices: [
        { text: 'The interossei are fatigued', why: 'Not the explanation.' },
        { text: 'During prolonged standing the ligaments "tire," and the long toe flexors (FHL, FDL) are recruited to support the arches', why: 'Correct.' },
        { text: 'The plantar aponeurosis lengthens permanently', why: 'No.' },
        { text: 'The tibialis anterior relaxes', why: 'Not the main point.' },
        { text: 'The arches are not needed in standing', why: 'They are.' },
      ],
      answer: 1,
      explanation: 'Lecture note: short standing = ligaments; prolonged standing → ligaments tire → **FHL/FDL** act as bowstrings (pressing the toe pads down).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A diabetic patient has numbness of the medial sole and medial 3½ toes but normal sensation on the lateral sole. Which nerve is affected?',
      choices: [
        { text: 'Lateral plantar', why: 'Lateral 1½ toes.' },
        { text: 'Medial plantar', why: 'Correct.' },
        { text: 'Sural', why: 'Lateral border.' },
        { text: 'Saphenous', why: 'Medial border only.' },
        { text: 'Deep fibular', why: 'Dorsal first web.' },
      ],
      answer: 1,
      explanation: '**Medial plantar** territory (like the median nerve in the hand).',
      omm: false,
    },
  ],
}
