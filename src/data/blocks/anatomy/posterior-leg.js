// Source: ANATOMY/06_PosteriorLeg (with voiceover).pptx — Kamal Abouzaid, MD, PhD (22 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const tunnelSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structures under the flexor retinaculum (tarsal tunnel), anteromedial to posterolateral">
<style>
.tt-t{fill:var(--ink);font-size:13px;font-weight:700}
.tt-s{fill:var(--muted);font-size:11px}
.tt-b{fill:var(--ink);font-size:12px;font-weight:700}
.tt-l{fill:var(--paper);font-size:13px;font-weight:700}
</style>
<text class="tt-t" x="340" y="20" text-anchor="middle">Right ankle, medial view: behind the medial malleolus, under the flexor retinaculum</text>
<ellipse cx="80" cy="140" rx="50" ry="60" fill="var(--fill1)" stroke="var(--ink)" stroke-width="2"/>
<text class="tt-b" x="80" y="136" text-anchor="middle">medial</text>
<text class="tt-b" x="80" y="152" text-anchor="middle">malleolus</text>
<ellipse cx="610" cy="170" rx="56" ry="38" fill="var(--fill1)" stroke="var(--ink)" stroke-width="2"/>
<text class="tt-b" x="610" y="166" text-anchor="middle">calcaneus</text>
<text class="tt-s" x="610" y="182" text-anchor="middle">(medial tubercle)</text>
<path d="M120,96 Q350,50 574,140" fill="none" stroke="var(--c5)" stroke-width="5" stroke-linecap="round"/>
<text class="tt-s" x="350" y="54" text-anchor="middle" fill="var(--c5)">flexor retinaculum (roof)</text>
<g>
<circle cx="170" cy="132" r="22" fill="var(--c1)"/><text class="tt-l" x="170" y="137" text-anchor="middle">T</text>
<text class="tt-s" x="170" y="172" text-anchor="middle">Tibialis</text><text class="tt-s" x="170" y="186" text-anchor="middle">posterior</text>
<circle cx="240" cy="132" r="22" fill="var(--c1)"/><text class="tt-l" x="240" y="137" text-anchor="middle">D</text>
<text class="tt-s" x="240" y="172" text-anchor="middle">flexor</text><text class="tt-s" x="240" y="186" text-anchor="middle">Digitorum L.</text>
<circle cx="310" cy="132" r="18" fill="var(--c2)"/><text class="tt-l" x="310" y="137" text-anchor="middle">A</text>
<text class="tt-s" x="310" y="172" text-anchor="middle">posterior</text><text class="tt-s" x="310" y="186" text-anchor="middle">tibial Artery</text>
<circle cx="370" cy="132" r="18" fill="var(--c4)"/><text class="tt-l" x="370" y="137" text-anchor="middle">V</text>
<text class="tt-s" x="370" y="172" text-anchor="middle">Veins</text>
<circle cx="430" cy="132" r="18" fill="var(--c5)"/><text class="tt-l" x="430" y="137" text-anchor="middle">N</text>
<text class="tt-s" x="430" y="172" text-anchor="middle">tibial</text><text class="tt-s" x="430" y="186" text-anchor="middle">Nerve</text>
<circle cx="500" cy="132" r="22" fill="var(--c1)"/><text class="tt-l" x="500" y="137" text-anchor="middle">H</text>
<text class="tt-s" x="500" y="172" text-anchor="middle">flexor</text><text class="tt-s" x="500" y="186" text-anchor="middle">Hallucis L.</text>
</g>
<text class="tt-b" x="340" y="230" text-anchor="middle">"Tom, Dick, And Very Nervous Harry": anteromedial → posterolateral</text>
<text class="tt-s" x="340" y="250" text-anchor="middle">Posterior tibial pulse: behind the medial malleolus, ~1 inch in front of the medial border of the calcaneal tendon.</text>
<text class="tt-s" x="340" y="268" text-anchor="middle">Tarsal tunnel syndrome: tibial nerve compression → burning/tingling of the sole and toes (incl. nail beds); flat feet stretch the nerve.</text>
</svg>`

const moversSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Who moves the ankle and subtalar joint, by compartment">
<style>
.mv-t{fill:var(--ink);font-size:13px;font-weight:700}
.mv-s{fill:var(--muted);font-size:11px}
.mv-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="320" height="118" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="mv-t" x="170" y="34" text-anchor="middle" fill="var(--c1)">DORSIFLEXION (ankle)</text>
<text class="mv-b" x="170" y="56" text-anchor="middle">ANTERIOR compartment · deep fibular n.</text>
<text class="mv-s" x="170" y="78" text-anchor="middle">tibialis anterior, EHL, EDL, fibularis tertius</text>
<text class="mv-s" x="170" y="104" text-anchor="middle">loss → FOOT DROP</text>
</g>
<g>
<rect x="350" y="10" width="320" height="118" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="mv-t" x="510" y="34" text-anchor="middle" fill="var(--c3)">PLANTARFLEXION (ankle)</text>
<text class="mv-b" x="510" y="56" text-anchor="middle">POSTERIOR compartment · tibial n.</text>
<text class="mv-s" x="510" y="78" text-anchor="middle">gastrocnemius, soleus (plantaris);</text>
<text class="mv-s" x="510" y="94" text-anchor="middle">helped by FHL, FDL, tibialis posterior</text>
<text class="mv-s" x="510" y="114" text-anchor="middle">loss → can't push off / stand on tiptoe</text>
</g>
<g>
<rect x="10" y="142" width="320" height="118" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="mv-t" x="170" y="166" text-anchor="middle" fill="var(--c6)">INVERSION (subtalar)</text>
<text class="mv-b" x="170" y="188" text-anchor="middle">tendons attaching MEDIALLY on the foot</text>
<text class="mv-s" x="170" y="210" text-anchor="middle">tibialis anterior + tibialis POSTERIOR,</text>
<text class="mv-s" x="170" y="226" text-anchor="middle">EHL, FHL</text>
<text class="mv-s" x="170" y="246" text-anchor="middle">tibial + deep fibular nerves</text>
</g>
<g>
<rect x="350" y="142" width="320" height="118" rx="12" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="mv-t" x="510" y="166" text-anchor="middle" fill="var(--c5)">EVERSION (subtalar)</text>
<text class="mv-b" x="510" y="188" text-anchor="middle">tendons attaching LATERALLY on the foot</text>
<text class="mv-s" x="510" y="210" text-anchor="middle">fibularis longus, brevis (lateral compartment,</text>
<text class="mv-s" x="510" y="226" text-anchor="middle">superficial fibular n.) + fibularis tertius</text>
<text class="mv-s" x="510" y="246" text-anchor="middle">loss → foot inverts (with foot drop: equinovarus)</text>
</g>
</svg>`

export default {
  summary: [
    '**Calf = posterior (flexor) compartment, tibial nerve, posterior tibial + fibular arteries.** Superficial group: **gastrocnemius, soleus, plantaris** → **calcaneal (Achilles) tendon**: chief **plantarflexors**. Deep group (separated by the **deep transverse fascia**): **popliteus** plus **tibialis posterior, flexor digitorum longus, flexor hallucis longus**, whose tendons pass **under the flexor retinaculum** into the sole. **Calf compartment syndrome** needs incision of **both** the crural fascia and the deep transverse fascia.',
    '**Gastrocnemius** (two heads from the femoral condyles) crosses the knee: **fast** plantarflexion for running and leaping, and knee flexion. **Soleus** (fibula, soleal line, tendinous arch) is a **slow, powerful antigravity** muscle; its venous plexuses are pumped empty with each contraction: the **"peripheral heart"**. **Plantaris** is absent in 10–20% and can be harvested as a **tendon graft**. **Popliteus** **unlocks the knee** by laterally rotating the femur on the fixed tibia (its tendon is **intracapsular**, attached to the lateral meniscus).',
    '**Achilles injuries:** **tendinitis** (sudden increase in running; tiny tears in the mid-tendon; may calcify into spurs at the insertion); **rupture** (men in their **30s–40s**, sudden push-off with the **knee extended**; **audible snap**, palpable **gap**, **positive Thompson test**); **tennis leg** (partial tear of the **medial head of gastrocnemius** at its musculotendinous junction, usually over 40, from knee extension + ankle dorsiflexion).',
    '**Deep muscles:** **FHL** (fibula; the strongest; grooves the back of the talus and under the **sustentaculum tali**; "take-off" toe and major support of the **medial arch**). **FDL** (tibia; crosses tibialis posterior in the leg and FHL in the sole; receives **quadratus plantae**, gives origin to the **lumbricals**). **Tibialis posterior** (interosseous membrane; grooves the medial malleolus → **navicular tuberosity** + other tarsals except the talus): **inversion**, plantarflexion, medial arch support.',
    '**Tarsal tunnel (flexor retinaculum, medial malleolus → medial calcaneal tubercle)**, anteromedial → posterolateral: **"Tom, Dick, And Very Nervous Harry"** = **T**ibialis posterior, flexor **D**igitorum longus, posterior tibial **A**rtery, **V**eins, tibial **N**erve, flexor **H**allucis longus. **Posterior tibial pulse**: behind the medial malleolus, ~1 inch in front of the Achilles. **Tarsal tunnel syndrome**: tibial nerve compression → burning and tingling of the **sole and toes**; risk ↑ with **flat feet**. **Shin splints** = pain in the **distal two-thirds of the tibia** from muscle pull on the periosteum after training increases too fast.',
  ],

  sections: [
    {
      id: 'overview',
      title: 'Leg overview: veins, cutaneous nerves, fascia, movements',
      nodes: [
        {
          type: 'table',
          title: 'Cutaneous nerves of the leg',
          head: ['Nerve', 'Source', 'Territory'],
          rows: [
            ['**Saphenous**', 'Femoral; leaves the adductor canal, pierces fascia at the medial knee, runs with the **great saphenous vein**', '**Medial leg** and **medial border of the foot to the 1st MTP ("bunion")**; **infrapatellar** branch over the patellar ligament'],
            ['**Lateral cutaneous nerve of the calf (lateral sural)**', 'Common fibular', 'Upper anterior and lateral (fibular) compartments'],
            ['**Superficial fibular**', 'Common fibular', 'Lower lateral leg and most of the dorsum of the foot'],
            ['**Posterior femoral cutaneous**', 'Sacral plexus', 'Back of the calf down to its middle'],
            ['**Sural (medial sural)**', '**Tibial**; pierces fascia mid-calf, runs with the **small saphenous vein**', '**Lower calf** and the **whole lateral border of the foot to the little toe tip**'],
            ['**Sural communicating**', 'Common fibular', 'Back and lateral calf (joins the sural)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Saphenous nerve at risk',
          items: [
            'It can be **entrapped as it leaves the adductor canal**: pain in its territory (medial knee/leg).',
            'During **venesection (cutdown) of the great saphenous vein** in front of the medial malleolus, take care not to injure it.',
            'Surgeons use the **small saphenous vein and sural nerve** as guides when approaching the popliteal fossa.',
          ],
        },
        {
          type: 'list',
          title: 'Crural fascia and compartments',
          items: [
            'Deep fascia surrounds the leg, attaches to the **anterior and medial borders of the tibia** (adherent to the periosteum of the **subcutaneous medial surface**), and continues with the fascia lata.',
            'Thickened into **retinacula** (extensor, flexor, fibular) that stop tendons **bowstringing** at the ankle.',
            'Two septa to the fibula + the interosseous membrane → **anterior, lateral, posterior** compartments; the posterior is further split by the **deep transverse fascia** into superficial and deep parts.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Shin splints (medial tibial stress syndrome)',
          items: [
            'Pain and edema over the **distal two-thirds of the tibia**.',
            'Cause: **increasing training too fast** or strenuous activity without preparation; leg muscles **pull on the periosteum** (or crural fascia) of the tibia ("traction periostitis").',
            { text: 'Distinguish from a **tibial stress fracture** (focal point tenderness, positive MRI/bone scan) and **exertional compartment syndrome** (pain that builds with exercise and resolves with rest).', beyondLecture: true },
          ],
        },
        { type: 'svg', title: 'Who moves the ankle and subtalar joint', svg: moversSvg, caption: 'Ankle (talocrural) = dorsiflexion/plantarflexion; subtalar = inversion/eversion. Plantarflexion also happens "from below" when standing on tiptoe.' },
        { type: 'slide', n: 4, caption: 'Saphenous nerve and the great saphenous vein in the leg.', identify: ['Saphenous nerve beside the great saphenous vein', 'Infrapatellar branch', 'Territory to the medial foot'] },
        { type: 'slide', n: 7, caption: 'Crural fascia, compartments and shin splints.', identify: ['Anterior, lateral and posterior compartments', 'Distal two-thirds of the tibia (shin splints)'] },
      ],
    },

    {
      id: 'superficial',
      title: 'Superficial calf muscles and the Achilles tendon',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Key points'],
          rows: [
            ['**Gastrocnemius**', 'Lateral head: lateral surface of the **lateral femoral condyle**; medial head: back of the **medial condyle** behind the adductor tubercle', 'Calcaneus via the **tendo calcaneus**', '**Fast** plantarflexion (fast walking, running, leaping); **flexes the knee**. Bursa under each head (medial one may communicate with the knee joint and semimembranosus bursa). Inconstant sesamoid **fabella** in the lateral head'],
            ['**Soleus**', 'Upper quarter of the back of the **fibula**, **soleal line** of the tibia, the **tendinous arch** between them', 'Calcaneus via the tendo calcaneus', '**Strong but slow** plantarflexor; **antigravity** posture muscle; "**peripheral heart**"'],
            ['**Plantaris**', 'Lower **lateral supracondylar line** of the femur', 'Slender tendon along the medial Achilles, fusing with it', '**Vestigial**; absent in **10–20%**; usable as a **tendon graft**'],
          ],
          caption: 'All three: **tibial nerve** (gastrocnemius is supplied in the popliteal fossa).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why soleus is the "peripheral heart"',
          items: [
            '**Perforating veins** from the great saphenous system enter the substance of soleus, which contains large **venous plexuses (sinuses)**.',
            'Each contraction **squeezes these plexuses empty** toward the popliteal and femoral veins; valves prevent backflow.',
            'This musculovenous pump is why **immobility** (long flights, bed rest, surgery) → stasis → **DVT**, which often starts in the **soleal sinuses**.',
          ],
        },
        {
          type: 'table',
          title: 'Calf injuries',
          head: ['Condition', 'Who / mechanism', 'Findings'],
          rows: [
            ['**Achilles tendinitis**', 'Common running injury after a **sudden increase** in amount or intensity of exercise', 'Tiny tears in the **mid-portion** of the tendon; degenerated fibers may **calcify** → spurs at the insertion'],
            ['**Achilles rupture**', '**Men in their 30s–40s**, often with prior tendinitis; sudden acceleration/change of direction (basketball, tennis, soccer); **forceful push-off with the knee extended**', '**Audible snap**, sharp heel pain, **palpable gap**, **positive Thompson test**'],
            ['**Tennis leg** (calf strain)', 'Usually **>40**; overstretch with **full knee extension + ankle dorsiflexion**', 'Partial tear of the **medial head of gastrocnemius** at its musculotendinous junction; sudden sharp/burning pain, sometimes a sound; can\'t continue playing'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Thompson test',
          beyondLecture: true,
          text: 'Patient prone with the foot off the table: **squeeze the calf**. Normally the foot **plantarflexes**; **no movement = complete Achilles rupture**. (Some plantarflexion can persist through the long toe flexors, so weak active plantarflexion alone doesn\'t exclude it.)',
        },
        { type: 'slide', n: 10, caption: 'Gastrocnemius and plantaris.', identify: ['Medial and lateral heads of gastrocnemius', 'Plantaris', 'Tendo calcaneus'] },
        { type: 'slide', n: 11, caption: 'Soleus, the "peripheral heart".', identify: ['Fibular and tibial origins', 'Tendinous arch of soleus', 'Venous plexuses'] },
        { type: 'slide', n: 14, caption: 'Achilles tendon rupture and the Thompson test.', identify: ['Visible gap in the tendon', 'Calf squeeze (Thompson test)'] },
        { type: 'slide', n: 15, caption: 'Tennis leg: tear of the medial head of gastrocnemius.', identify: ['Medial head of gastrocnemius', 'Musculotendinous junction'] },
      ],
    },

    {
      id: 'deep',
      title: 'Deep calf muscles',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Action'],
          rows: [
            ['**Popliteus**', 'Pit on the lateral surface of the **lateral femoral condyle** (tendon **inside the capsule**); capsule and **lateral meniscus**', 'Back of the tibia **above the soleal line**', '**Unlocks the knee** at the start of flexion: **laterally rotates the femur on the fixed tibia**'],
            ['**Flexor digitorum longus**', 'Back of the **tibia** below the soleal line', 'Distal phalanges of the **lateral four toes** (perforating FDB tendons)', 'Flexes lateral four toes; plantarflexes; supports the arches'],
            ['**Flexor hallucis longus**', 'Back of the **fibula** + interosseous membrane', 'Distal phalanx of the **great toe**', 'Flexes the great toe ("**take-off**" point); plantarflexes; key **medial arch** support'],
            ['**Tibialis posterior**', 'Interosseous membrane and both bones below soleus', 'Mainly the **navicular tuberosity**; slips to other tarsals (**not the talus**) and middle three metatarsals', '**Inversion**, plantarflexion, **medial arch** support'],
          ],
          caption: 'All deep muscles: **tibial nerve**. The deep tendons cross: **FDL crosses tibialis posterior** in the lower leg, then **crosses FHL** under the flexor retinaculum/in the sole. FHL **grooves the posterior talus and the underside of the sustentaculum tali**.',
        },
        {
          type: 'list',
          title: 'Structures attached to the FDL tendon',
          items: [
            '**Quadratus plantae (flexor accessorius)** inserts into it and **straightens its oblique pull**.',
            'The four **lumbricals** arise from its slips.',
            'Its slips **perforate** the flexor digitorum brevis tendons to reach the distal phalanges.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Popliteus: the muscle that unlocks the knee.', identify: ['Tendon from the lateral femoral condyle', 'Attachment to the lateral meniscus', 'Insertion above the soleal line'] },
        { type: 'slide', n: 18, caption: 'Flexor hallucis longus.', identify: ['Origin from the fibula', 'Groove on the posterior talus', 'Under the sustentaculum tali'] },
        { type: 'slide', n: 19, caption: 'Tibialis posterior.', identify: ['Groove behind the medial malleolus', 'Navicular tuberosity insertion'] },
      ],
    },

    {
      id: 'neurovascular',
      title: 'Posterior tibial artery, tibial nerve and the tarsal tunnel',
      nodes: [
        {
          type: 'list',
          title: 'Posterior tibial artery',
          items: [
            'Terminal branch of the **popliteal** at the lower border of **popliteus**; passes under the **soleal arch** and down on tibialis posterior, **between FDL and FHL**.',
            'Ends **under the flexor retinaculum** → **medial and lateral plantar arteries**.',
            '**Fibular (peroneal) artery**: arises ~1 inch below popliteus, runs toward the fibula, supplies the **posterior and lateral compartments**, a nutrient artery to the **fibula**, and ends in calcaneal branches.',
            '**Circumflex fibular artery** (around the fibular neck, knee anastomosis); muscular branches; **nutrient artery of the tibia**.',
            '**Pulse:** behind the medial malleolus, **1 inch in front of the medial border of the calcaneal tendon**.',
          ],
        },
        {
          type: 'list',
          title: 'Tibial nerve in the leg',
          items: [
            'Straight down the midline of the calf **deep to soleus**; ends under the flexor retinaculum → **medial and lateral plantar nerves**.',
            'Muscular: **tibialis posterior, FDL, FHL, soleus** (gastrocnemius already supplied in the popliteal fossa).',
            'Cutaneous: **medial calcaneal branches** (back and underside of the heel).',
          ],
        },
        { type: 'svg', title: 'Tarsal tunnel contents', svg: tunnelSvg },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Tarsal tunnel syndrome',
          items: [
            'Entrapment of the **tibial nerve or its plantar branches** under the flexor retinaculum.',
            '**Burning pain, pins and needles in the sole and toes** (including the nail beds).',
            '**Severe flat feet (pes planus)** increase risk: the fallen arch **stretches** the nerve.',
            { text: 'Positive **Tinel sign** behind the medial malleolus; the **heel** is often spared because the medial calcaneal branch may arise above the retinaculum.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Calf compartment syndrome',
          items: [
            'Decompression must open **both** the superficial and deep posterior compartments: incise the **crural fascia and the deep transverse fascia**.',
            'Signs (lecture list): **pain**, **paresthesia**, **decreased motor function**, **cool limb**, **weak pulse** (pulseless when severe). **Paralysis means permanent tissue damage.**',
            { text: 'Classic early sign: **pain out of proportion** and **pain on passive stretch** (passive dorsiflexion stretches the posterior muscles).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 20, caption: 'Posterior tibial artery and its fibular branch.', identify: ['Origin at the lower border of popliteus', 'Fibular artery', 'Division under the flexor retinaculum'] },
        { type: 'slide', n: 22, caption: 'Flexor retinaculum and the tarsal tunnel.', identify: ['Tibialis posterior and FDL tendons', 'Posterior tibial vessels and tibial nerve', 'FHL tendon'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nerve supplies all muscles of the posterior compartment of the leg?',
      choices: [
        { text: 'Deep fibular', why: 'Anterior compartment.' },
        { text: 'Superficial fibular', why: 'Lateral compartment.' },
        { text: 'Tibial', why: 'Correct.' },
        { text: 'Sural', why: 'Cutaneous only.' },
        { text: 'Saphenous', why: 'Cutaneous only.' },
      ],
      answer: 2,
      explanation: 'Posterior compartment: **tibial nerve**; arteries: posterior tibial + fibular.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why is soleus called the "peripheral heart"?',
      choices: [
        { text: 'It contains cardiac muscle fibers', why: 'No.' },
        { text: 'Its venous plexuses are pumped empty by contraction, aiding venous return', why: 'Correct.' },
        { text: 'It is supplied by the vagus', why: 'No.' },
        { text: 'It receives the posterior tibial artery', why: 'Not the reason.' },
        { text: 'It beats rhythmically', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Perforators enter soleus; its **venous plexuses** are squeezed empty with each contraction.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which calf muscle provides rapid plantarflexion for running and leaping and also flexes the knee?',
      choices: [
        { text: 'Soleus', why: 'Slow, antigravity; doesn\'t cross the knee.' },
        { text: 'Gastrocnemius', why: 'Correct.' },
        { text: 'Tibialis posterior', why: 'Inverter.' },
        { text: 'Popliteus', why: 'Unlocks the knee.' },
        { text: 'FHL', why: 'Toe flexor.' },
      ],
      answer: 1,
      explanation: '**Gastrocnemius**: fast propulsion; crosses the knee. **Soleus**: strong, slow, antigravity.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Popliteus "unlocks" the extended knee by:',
      choices: [
        { text: 'Medially rotating the femur on the tibia', why: 'Lateral rotation.' },
        { text: 'Laterally rotating the femur on the fixed tibia', why: 'Correct.' },
        { text: 'Extending the knee', why: 'Opposite.' },
        { text: 'Abducting the tibia', why: 'No.' },
        { text: 'Plantarflexing the ankle', why: 'No.' },
      ],
      answer: 1,
      explanation: 'With the foot planted, popliteus **laterally rotates the femur** (acting from below) to start flexion.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which muscle is the strongest of the deep calf group and gives the final "take-off" in gait?',
      choices: [
        { text: 'Flexor digitorum longus', why: 'Lateral four toes.' },
        { text: 'Flexor hallucis longus', why: 'Correct.' },
        { text: 'Tibialis posterior', why: 'Inverter.' },
        { text: 'Popliteus', why: 'No.' },
        { text: 'Plantaris', why: 'Superficial, vestigial.' },
      ],
      answer: 1,
      explanation: '**FHL**: bulkiest deep muscle; flexes the great toe, the last part to leave the ground; supports the medial arch.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Tibialis posterior inserts mainly into the:',
      choices: [
        { text: 'Base of the first metatarsal', why: 'Fibularis longus/tibialis anterior.' },
        { text: 'Tuberosity of the navicular', why: 'Correct.' },
        { text: 'Base of the fifth metatarsal', why: 'Fibularis brevis.' },
        { text: 'Talus', why: 'Specifically excluded.' },
        { text: 'Calcaneal tuberosity', why: 'Achilles.' },
      ],
      answer: 1,
      explanation: '**Navicular tuberosity**, with slips to other tarsals (not the talus) and middle metatarsals.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which structure lies most posterolateral under the flexor retinaculum?',
      choices: [
        { text: 'Tibialis posterior tendon', why: 'Most anteromedial.' },
        { text: 'FDL tendon', why: 'Second.' },
        { text: 'Posterior tibial artery', why: 'Middle.' },
        { text: 'Tibial nerve', why: 'Just before FHL.' },
        { text: 'FHL tendon', why: 'Correct.' },
      ],
      answer: 4,
      explanation: '"Tom, Dick, And Very Nervous **Harry**": FHL is last (posterolateral).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where is the posterior tibial pulse palpated?',
      choices: [
        { text: 'Lateral to the EHL tendon on the dorsum of the foot', why: 'Dorsalis pedis.' },
        { text: 'Behind the medial malleolus, ~1 inch in front of the medial border of the Achilles', why: 'Correct.' },
        { text: 'In the popliteal fossa', why: 'Popliteal.' },
        { text: 'Behind the lateral malleolus', why: 'No major pulse there.' },
        { text: 'At the midinguinal point', why: 'Femoral.' },
      ],
      answer: 1,
      explanation: 'Posterior tibial pulse: **behind the medial malleolus**, 1 inch in front of the calcaneal tendon.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The sural nerve supplies the skin of:',
      choices: [
        { text: 'The medial border of the foot', why: 'Saphenous.' },
        { text: 'The first web space', why: 'Deep fibular.' },
        { text: 'The lower calf and lateral border of the foot to the little toe', why: 'Correct.' },
        { text: 'The sole', why: 'Plantar nerves.' },
        { text: 'The anterior thigh', why: 'Femoral branches.' },
      ],
      answer: 2,
      explanation: 'Sural (tibial branch, with the small saphenous vein): lower calf + **lateral border of the foot**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which muscle inserts into the FDL tendon and straightens its pull?',
      choices: [
        { text: 'Lumbricals', why: 'They arise from it.' },
        { text: 'Quadratus plantae (flexor accessorius)', why: 'Correct.' },
        { text: 'Flexor digitorum brevis', why: 'Perforated by FDL.' },
        { text: 'Plantar interossei', why: 'No.' },
        { text: 'Abductor hallucis', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Quadratus plantae** inserts into FDL; **lumbricals** arise from it.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which is absent in 10–20% of people and can be harvested as a tendon graft?',
      choices: [
        { text: 'Soleus', why: 'No.' },
        { text: 'Plantaris', why: 'Correct.' },
        { text: 'Popliteus', why: 'No.' },
        { text: 'Tibialis posterior', why: 'No.' },
        { text: 'Gastrocnemius medial head', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Plantaris**: vestigial, often absent; long slender tendon used for grafts.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Shin splints (medial tibial stress syndrome) cause pain in the:',
      choices: [
        { text: 'Proximal fibula', why: 'No.' },
        { text: 'Distal two-thirds of the tibia', why: 'Correct.' },
        { text: 'Popliteal fossa', why: 'No.' },
        { text: 'Calcaneal tuberosity', why: 'No.' },
        { text: 'Lateral malleolus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pain/edema in the **distal two-thirds of the tibia**, from muscles pulling on the periosteum.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 38-year-old man playing recreational basketball pushes off hard, hears a "pop" at the back of his ankle and feels like he was kicked. He can walk with a limp. A gap is palpable 4 cm above the calcaneus; squeezing the calf while he lies prone produces no foot movement. What is the diagnosis?',
      choices: [
        { text: 'Tennis leg', why: 'Medial gastrocnemius belly; Thompson normal.' },
        { text: 'Complete Achilles tendon rupture', why: 'Correct.' },
        { text: 'Achilles tendinitis', why: 'No gap or snap.' },
        { text: 'Ankle sprain', why: 'Lateral ligaments.' },
        { text: 'Plantaris rupture alone', why: 'Thompson would be normal.' },
      ],
      answer: 1,
      explanation: 'Classic: man in his 30s–40s, push-off with the knee extended, **audible snap**, **gap**, **positive Thompson**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 52-year-old tennis player lunges for a ball with his knee straight and foot dorsiflexed, feels a sudden sharp pain in the medial calf and can\'t continue. There is tenderness and bruising in the medial mid-calf; the Thompson test is normal. What is injured?',
      choices: [
        { text: 'Achilles tendon', why: 'Thompson normal.' },
        { text: 'Medial head of gastrocnemius at its musculotendinous junction ("tennis leg")', why: 'Correct.' },
        { text: 'Tibialis posterior', why: 'Deep, medial ankle.' },
        { text: 'Soleus origin', why: 'Less typical.' },
        { text: 'Popliteus', why: 'Posterolateral knee.' },
      ],
      answer: 1,
      explanation: 'Tennis leg: partial tear of the **medial gastrocnemius** from **knee extension + dorsiflexion** overstretch, usually >40.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman with severe flat feet has burning pain and tingling over the sole and toes, worse after standing all day. Tapping just behind the medial malleolus reproduces the tingling. Which structure is compressed?',
      choices: [
        { text: 'Deep fibular nerve under the extensor retinaculum', why: 'Dorsal first web space.' },
        { text: 'Tibial nerve in the tarsal tunnel', why: 'Correct.' },
        { text: 'Sural nerve', why: 'Lateral foot.' },
        { text: 'Saphenous nerve', why: 'Medial border, not the sole.' },
        { text: 'Superficial fibular nerve', why: 'Dorsum.' },
      ],
      answer: 1,
      explanation: '**Tarsal tunnel syndrome**: tibial nerve under the flexor retinaculum; **pes planus** stretches the nerve.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 22-year-old military recruit has diffuse aching along the lower inner shin after doubling his running mileage in two weeks. Tenderness runs along the distal posteromedial tibial border; X-ray is normal. What is the most likely diagnosis?',
      choices: [
        { text: 'Achilles rupture', why: 'No.' },
        { text: 'Shin splints (medial tibial stress syndrome)', why: 'Correct.' },
        { text: 'Anterior compartment syndrome', why: 'Tense anterior compartment, neuro signs.' },
        { text: 'Tarsal tunnel syndrome', why: 'Sole symptoms.' },
        { text: 'Popliteal aneurysm', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Shin splints**: distal two-thirds of the tibia, after training increases too quickly; muscles pull on the periosteum.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 35-year-old has a crush injury of the calf. Six hours later he has severe pain, worse with passive ankle dorsiflexion, tense calf, paresthesia of the sole, and weakened plantarflexion. Pedal pulses are weak. For fasciotomy, which layers must be opened?',
      choices: [
        { text: 'Only the crural fascia', why: 'Leaves the deep posterior compartment closed.' },
        { text: 'Both the crural fascia and the deep transverse fascia', why: 'Correct.' },
        { text: 'Only the anterior compartment', why: 'This is the posterior compartment.' },
        { text: 'Flexor retinaculum only', why: 'Ankle level.' },
        { text: 'No surgery: elevate', why: 'Emergency fasciotomy.' },
      ],
      answer: 1,
      explanation: 'Lecture: calf compartment syndrome requires decompression of **superficial and deep** compartments.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old woman 4 days after hip surgery develops unilateral calf swelling and tenderness. Which anatomic factor makes the calf a common origin for DVT?',
      choices: [
        { text: 'Popliteal artery compression', why: 'No.' },
        { text: 'Immobility halts the soleus "peripheral heart," so blood stagnates in its venous plexuses', why: 'Correct.' },
        { text: 'The small saphenous vein lacks valves', why: 'No.' },
        { text: 'The tibial nerve compresses the veins', why: 'No.' },
        { text: 'Plantaris absence', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Soleal venous plexuses rely on contraction to empty; immobility → stasis → thrombosis.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 58-year-old woman has progressive flattening of the right medial arch, pain along the medial ankle, and can\'t do a single-leg heel raise on the right. The heel drifts into valgus. Which tendon has most likely failed?',
      choices: [
        { text: 'Tibialis anterior', why: 'Dorsiflexor; less likely.' },
        { text: 'Tibialis posterior', why: 'Correct: dynamic support of the medial arch and inverter.' },
        { text: 'Fibularis longus', why: 'Lateral/transverse arch.' },
        { text: 'Achilles', why: 'Heel raise affected but not arch collapse.' },
        { text: 'Plantaris', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Tibialis posterior dysfunction**: loss of dynamic medial arch support → acquired (rigid) flatfoot; the talar head drops inferomedially.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'During a varicose vein procedure, the great saphenous vein is stripped from the ankle to the knee. Afterward the patient has numbness of the medial leg and medial border of the foot. Which nerve was injured?',
      choices: [
        { text: 'Sural', why: 'Lateral foot, small saphenous.' },
        { text: 'Saphenous', why: 'Correct.' },
        { text: 'Superficial fibular', why: 'Dorsum.' },
        { text: 'Tibial', why: 'Sole.' },
        { text: 'Obturator', why: 'Thigh.' },
      ],
      answer: 1,
      explanation: 'The **saphenous nerve** runs with the great saphenous vein; it supplies the medial leg and foot to the 1st MTP.',
      omm: false,
    },
  ],
}
