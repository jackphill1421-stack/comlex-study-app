// Source: ANATOMY/05_PosteriorThighPoplitealFossa (with voiceover).pptx — Kamal Abouzaid, MD, PhD (17 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const fossaSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right popliteal fossa: boundaries and contents from superficial to deep">
<style>
.pp-t{fill:var(--ink);font-size:13px;font-weight:700}
.pp-s{fill:var(--muted);font-size:11px}
.pp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="pp-t" x="190" y="20" text-anchor="middle">Right popliteal fossa (posterior view)</text>
<text class="pp-s" x="190" y="36" text-anchor="middle">medial ← → lateral</text>
<path d="M190,50 L290,180 L190,330 L90,180 Z" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="190" y1="50" x2="90" y2="180" stroke="var(--c3)" stroke-width="6" stroke-linecap="round"/>
<line x1="190" y1="50" x2="290" y2="180" stroke="var(--c1)" stroke-width="6" stroke-linecap="round"/>
<line x1="90" y1="180" x2="190" y2="330" stroke="var(--c6)" stroke-width="6" stroke-linecap="round"/>
<line x1="290" y1="180" x2="190" y2="330" stroke="var(--c6)" stroke-width="6" stroke-linecap="round"/>
<text class="pp-s" x="120" y="100" text-anchor="end" fill="var(--c3)">semimembranosus</text>
<text class="pp-s" x="120" y="114" text-anchor="end" fill="var(--c3)">+ semitendinosus</text>
<text class="pp-s" x="120" y="128" text-anchor="end">(superomedial)</text>
<text class="pp-s" x="262" y="100" fill="var(--c1)">biceps femoris</text>
<text class="pp-s" x="262" y="114">(superolateral)</text>
<text class="pp-s" x="118" y="268" text-anchor="end" fill="var(--c6)">medial head of</text>
<text class="pp-s" x="118" y="282" text-anchor="end" fill="var(--c6)">gastrocnemius</text>
<text class="pp-s" x="262" y="268" fill="var(--c6)">lateral head of</text>
<text class="pp-s" x="262" y="282" fill="var(--c6)">gastrocnemius</text>
<text class="pp-s" x="262" y="296">(+ plantaris)</text>
<line x1="190" y1="58" x2="190" y2="322" stroke="var(--c5)" stroke-width="5"/>
<line x1="176" y1="64" x2="176" y2="316" stroke="var(--c4)" stroke-width="6"/>
<line x1="164" y1="70" x2="164" y2="310" stroke="var(--c2)" stroke-width="5"/>
<path d="M200,66 Q240,110 262,176" fill="none" stroke="var(--c5)" stroke-width="4"/>
<text class="pp-s" x="298" y="150" fill="var(--c5)">common fibular</text>
<text class="pp-s" x="298" y="164" fill="var(--c5)">(along biceps)</text>
<g>
<rect x="390" y="30" width="280" height="190" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="pp-t" x="530" y="52" text-anchor="middle">Contents: superficial → deep</text>
<rect x="406" y="66" width="14" height="14" fill="var(--c5)"/><text class="pp-b" x="428" y="78">1. TIBIAL nerve</text>
<text class="pp-s" x="428" y="94">midline, most superficial</text>
<rect x="406" y="106" width="14" height="14" fill="var(--c4)"/><text class="pp-b" x="428" y="118">2. POPLITEAL vein</text>
<text class="pp-s" x="428" y="134">receives the small saphenous vein</text>
<rect x="406" y="146" width="14" height="14" fill="var(--c2)"/><text class="pp-b" x="428" y="158">3. POPLITEAL artery</text>
<text class="pp-s" x="428" y="174">DEEPEST; on the femur and capsule</text>
<text class="pp-s" x="406" y="198">(artery enters medial to the nerve and ends</text>
<text class="pp-s" x="406" y="212">lateral to it, at the lower border of popliteus)</text>
</g>
<g>
<rect x="390" y="232" width="280" height="118" rx="12" fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"/>
<text class="pp-t" x="530" y="254" text-anchor="middle">Also in the fossa</text>
<text class="pp-s" x="406" y="276">• common fibular nerve (superolateral edge)</text>
<text class="pp-s" x="406" y="294">• popliteal lymph nodes (near the SSV)</text>
<text class="pp-s" x="406" y="312">• posterior femoral cutaneous n. (upper half)</text>
<text class="pp-s" x="406" y="330">• genicular branch of obturator n. (to knee)</text>
</g>
</svg>`

const pesSvg = `
<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pes anserinus: sartorius, gracilis, semitendinosus from anterior to posterior">
<style>
.pa-t{fill:var(--ink);font-size:13px;font-weight:700}
.pa-s{fill:var(--muted);font-size:11px}
.pa-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="pa-t" x="340" y="20" text-anchor="middle">Pes anserinus ("goose foot") on the upper medial tibia: "SGT", front to back</text>
<g>
<rect x="20" y="40" width="200" height="110" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="pa-b" x="120" y="64" text-anchor="middle" fill="var(--c1)">S · SARTORIUS</text>
<text class="pa-s" x="120" y="84" text-anchor="middle">ANTERIOR compartment</text>
<text class="pa-s" x="120" y="100" text-anchor="middle">femoral nerve</text>
<text class="pa-s" x="120" y="124" text-anchor="middle">most ANTERIOR</text>
</g>
<g>
<rect x="240" y="40" width="200" height="110" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="pa-b" x="340" y="64" text-anchor="middle" fill="var(--c3)">G · GRACILIS</text>
<text class="pa-s" x="340" y="84" text-anchor="middle">MEDIAL compartment</text>
<text class="pa-s" x="340" y="100" text-anchor="middle">obturator nerve</text>
<text class="pa-s" x="340" y="124" text-anchor="middle">MIDDLE</text>
</g>
<g>
<rect x="460" y="40" width="200" height="110" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="pa-b" x="560" y="64" text-anchor="middle" fill="var(--c6)">T · SEMITENDINOSUS</text>
<text class="pa-s" x="560" y="84" text-anchor="middle">POSTERIOR compartment</text>
<text class="pa-s" x="560" y="100" text-anchor="middle">tibial (sciatic)</text>
<text class="pa-s" x="560" y="124" text-anchor="middle">most POSTERIOR</text>
</g>
<text class="pa-s" x="340" y="176" text-anchor="middle">One muscle from each thigh compartment, each with a different nerve. A BURSA lies between the three tendons and the tibia.</text>
<text class="pa-s" x="340" y="194" text-anchor="middle">Pes anserine bursitis: medial knee pain BELOW the joint line, worse with repeated flexion/extension.</text>
</svg>`

export default {
  summary: [
    '**True hamstrings** share three features: **origin from the ischial tuberosity**, **insertion on a leg bone (tibia or fibula)**, and supply by the **tibial division of the sciatic nerve**; they cross both joints (**extend hip, flex knee**). They are **semimembranosus, semitendinosus, long head of biceps femoris** and the **hamstring (ischial) part of adductor magnus**. The **short head of biceps** is not a true hamstring: it arises from the **femur** (linea aspera) and is supplied by the **common fibular** division.',
    '**Insertions:** **semimembranosus** → back of the **medial tibial condyle**, with expansions under the tibial collateral ligament, the **oblique popliteal ligament** and the fascia over popliteus; **semitendinosus** → **pes anserinus**; **biceps** → **head of the fibula**. With the knee flexed, biceps **laterally rotates** the tibia, the "semi" muscles **medially rotate** it. **Pes anserinus = Sartorius, Gracilis, semiTendinosus** (anterior → posterior); **pes anserine bursitis** = medial knee pain **below the joint line**.',
    '**Hamstring injuries:** proximal tendinitis (pain at the ischial tuberosity on hip flexion or **sitting**); distal tendinitis (gradual pain at the back of the knee). **Avulsion of the ischial tuberosity** (biceps/semitendinosus) from **forcible hip flexion with the knee extended** (sprinting, kicking, jumping): severe pain and bruising. **Sciatic nerve** runs deep to the long head of biceps on adductor magnus and divides at the **apex of the popliteal fossa** (sometimes higher). Blood: mainly the **perforating branches of profunda femoris**.',
    '**Popliteal fossa** (diamond): **biceps** (superolateral), **semimembranosus/semitendinosus** (superomedial), **lateral head of gastrocnemius + plantaris** (inferolateral), **medial head** (inferomedial); roof = **popliteal fascia** (pierced by the small saphenous vein). Contents **superficial → deep: tibial nerve → popliteal vein → popliteal artery** (deepest, from the adductor hiatus to the lower border of popliteus, where it splits into **anterior and posterior tibial**; **5 genicular** branches).',
    '**Nerves:** **tibial** (larger; midline, superficial) → 3 genicular, **one cutaneous (medial sural)**, muscular; the **small saphenous vein guides you to the sural nerve**. **Common fibular** runs along **biceps** to wind around the **fibular neck** and divides into superficial and deep fibular; branches: 3 genicular, **lateral sural cutaneous** and **sural communicating**. **Popliteal artery aneurysm**: popliteal swelling and pain ± **tibial nerve compression**. **Popliteal nodes** (near the SSV termination) drain the **lateral foot and back of the leg** → **deep inguinal** nodes.',
  ],

  sections: [
    {
      id: 'hamstrings',
      title: 'Hamstring muscles',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Notes'],
          rows: [
            ['**Semimembranosus**', '**Lateral** part of the ischial tuberosity (long flat tendon)', 'Back of the **medial tibial condyle**; 3 expansions: deep to the **tibial collateral ligament** (bursa), **oblique popliteal ligament**, fascia over **popliteus**', 'Tibial (sciatic)', 'Medial rotation of the flexed knee'],
            ['**Semitendinosus**', '**Medial** part of the ischial tuberosity (with long head of biceps)', 'Upper medial tibia **behind gracilis** (pes anserinus), cord-like tendon', 'Tibial (sciatic)', 'Medial rotation of the flexed knee'],
            ['**Biceps femoris, long head**', 'Ischial tuberosity (with semitendinosus)', '**Head of the fibula** (common tendon)', '**Tibial** (sciatic)', 'Lateral rotation of the flexed knee'],
            ['**Biceps femoris, short head**', '**Linea aspera** + upper lateral supracondylar line', 'Head of the fibula', '**Common fibular** (sciatic)', '**Not a true hamstring**: doesn\'t cross the hip'],
            ['**Adductor magnus, hamstring part**', 'Ischial tuberosity', '**Adductor tubercle**', 'Tibial (sciatic)', 'Hip extension (covered with the medial compartment)'],
          ],
          caption: 'Skin over the back of the thigh: **posterior femoral cutaneous nerve**. Rotation actions apply to the tibia on the femur with the knee flexed and the foot off the ground.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'What makes a muscle a "true" hamstring',
          items: [
            '**Origin from the ischial tuberosity**, **insertion into a leg bone**, and **tibial division of the sciatic** nerve.',
            'Because they span **both hip and knee**, they extend the hip and flex the knee, and their tension depends on both joints (tight hamstrings limit a straight-leg raise).',
            'The **short head of biceps fails two tests**: it starts on the **femur** (so it doesn\'t cross the hip) and is supplied by the **common fibular** division.',
          ],
        },
        { type: 'svg', title: 'Pes anserinus', svg: pesSvg },
        {
          type: 'table',
          title: 'Hamstring injuries',
          head: ['Condition', 'Features'],
          rows: [
            ['**Proximal hamstring tendinitis**', 'Pain in the hamstrings or over the **ischial tuberosity** on hip flexion or when **sitting**'],
            ['**Distal hamstring tendinitis**', 'Pain developing **gradually** at the medial or lateral back of the knee'],
            ['**Avulsion of the ischial tuberosity**', 'At the biceps/semitendinosus attachment; **severe pain and bruising**; from **forcible hip flexion with the knee extended** (jumping, running, kicking)'],
            ['**Pes anserine bursitis**', 'Overuse inflammation of the bursa between the SGT tendons and the tibia: spontaneous **medial knee pain below the joint line**, at rest and worse with motion; **repetitive knee flexion/extension** provokes it'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why avulsion happens in adolescents',
          beyondLecture: true,
          text: 'Before the **ischial apophysis** fuses (mid-to-late teens), the tendon–bone junction is weaker than the tendon, so a violent hamstring contraction pulls off a fragment of bone rather than tearing the muscle (sprinters, hurdlers, cheerleaders doing splits).',
        },
        { type: 'slide', n: 3, caption: 'Hamstring muscles and their shared features.', identify: ['Ischial tuberosity origin', 'Semimembranosus, semitendinosus, biceps femoris', 'Posterior femoral cutaneous nerve'] },
        { type: 'slide', n: 6, caption: 'Pes anserinus and pes anserine bursitis.', identify: ['Sartorius (anterior)', 'Gracilis (middle)', 'Semitendinosus (posterior)', 'Bursa beneath the tendons'] },
        { type: 'slide', n: 7, caption: 'Biceps femoris: long and short heads.', identify: ['Long head from the ischial tuberosity', 'Short head from the linea aspera', 'Insertion on the fibular head'] },
        { type: 'slide', n: 8, caption: 'Hamstring tendinitis and ischial tuberosity avulsion.', identify: ['Ischial tuberosity', 'Avulsed bone fragment'] },
      ],
    },

    {
      id: 'sciatic',
      title: 'Sciatic nerve and blood supply in the thigh',
      nodes: [
        {
          type: 'list',
          items: [
            'The **sciatic nerve** descends vertically through the hamstring compartment, **deep to the long head of biceps**, between it and **adductor magnus**.',
            'It divides into **tibial and common fibular** components at the **apex of the popliteal fossa** (the division may be higher).',
            'Branches supply the posterior compartment muscles, including the **hamstring part of adductor magnus**. (The short head of biceps comes from the common fibular part.)',
            '**Blood supply:** mainly the **perforating branches of profunda femoris**; the upper part from the **inferior gluteal**, the lower part from the **popliteal** arteries.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Popliteal fossa boundaries and the roof.', identify: ['Biceps femoris (superolateral)', 'Semimembranosus and semitendinosus (superomedial)', 'Heads of gastrocnemius (inferior)', 'Small saphenous vein in the roof'] },
      ],
    },

    {
      id: 'fossa',
      title: 'Popliteal fossa',
      nodes: [
        { type: 'svg', title: 'Popliteal fossa: boundaries and layers', svg: fossaSvg },
        {
          type: 'table',
          title: 'Boundaries',
          head: ['Boundary', 'Structure'],
          rows: [
            ['**Superolateral**', '**Biceps femoris**'],
            ['**Superomedial**', '**Semimembranosus and semitendinosus**'],
            ['**Inferolateral**', '**Lateral head of gastrocnemius** (and plantaris)'],
            ['**Inferomedial**', '**Medial head of gastrocnemius**'],
            ['**Roof**', '**Popliteal fascia**; in the superficial fascia over it: **small saphenous vein**, end of the **posterior femoral cutaneous nerve**, posterior branch of the medial cutaneous nerve of the thigh, **sural communicating nerve**'],
            ['**Floor**', 'Back of the femur (popliteal surface), knee capsule (oblique popliteal ligament), popliteus fascia'],
          ],
          caption: 'A diamond-shaped, **fat-filled** space behind the knee. (Floor from standard anatomy.)',
        },
        {
          type: 'table',
          title: 'Popliteal vessels',
          head: ['', 'Popliteal artery', 'Popliteal vein'],
          rows: [
            ['**Begins**', 'Continuation of the **femoral artery** at the **adductor hiatus**', 'At the **lower border of popliteus** (union of the venae comitantes of the anterior and posterior tibial arteries)'],
            ['**Course**', '**Deepest** structure; enters **deep and medial** to the sciatic/tibial nerve, ends **deep and lateral** to it', 'Between the artery and the nerve; **receives the small saphenous vein**'],
            ['**Ends**', '**Lower border of popliteus** (fibrous arch of soleus) → **anterior and posterior tibial arteries**', 'Becomes the **femoral vein** at the adductor hiatus'],
            ['**Branches/tributaries**', 'Muscular, cutaneous, **5 genicular** (2 superior, 2 inferior, 1 middle)', 'Veins accompanying the artery\'s branches'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the popliteal artery is so exposed',
          items: [
            'It lies **directly on the femur and knee capsule**, the deepest structure in the fossa, tethered above at the adductor hiatus and below at the soleus arch.',
            'So **knee dislocations** and **supracondylar femur fractures** can tear or compress it, and its pulse is **hard to feel** (palpate with the knee flexed to relax the fascia).',
            'The **genicular anastomosis** around the knee provides collateral flow but is often not enough after an acute block.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Popliteal artery aneurysm',
          items: [
            'Usually causes **swelling and pain in the popliteal fossa**, sometimes a **pulsatile mass**.',
            'The aneurysm presses on the **tibial nerve** (superficial to it): pain/paresthesia in the calf and sole, weak plantarflexion.',
            'Diagnosed by **MRI or arteriography**.',
            { text: 'The most common **peripheral** arterial aneurysm; often **bilateral** and associated with **abdominal aortic aneurysm**; complications are distal embolism and acute thrombosis.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 11, caption: 'Popliteal artery course through the fossa.', identify: ['Adductor hiatus', 'Popliteal artery deep to the tibial nerve', 'Division at the lower border of popliteus'] },
        { type: 'slide', n: 12, caption: 'Genicular branches of the popliteal artery.', identify: ['Superior medial and lateral genicular', 'Middle genicular', 'Inferior medial and lateral genicular'] },
        { type: 'slide', n: 13, caption: 'Popliteal artery aneurysm on MRI and arteriography.', identify: ['Dilated popliteal artery', 'Relation to the tibial nerve'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Tibial and common fibular nerves, lymph nodes',
      nodes: [
        {
          type: 'table',
          head: ['', 'Tibial nerve', 'Common fibular (peroneal) nerve'],
          rows: [
            ['**Size**', 'Larger terminal branch', 'Smaller terminal branch'],
            ['**Course**', '**Vertically down the middle**, **superficial** to the popliteal vessels; disappears between the gastrocnemius heads and under the **soleus arch**', 'From the superior angle to the **lateral angle**, under cover of **biceps femoris**; winds around the **posterolateral neck of the fibula**; pierces fibularis longus → **superficial and deep fibular** nerves'],
            ['**Genicular branches**', 'Three: superior medial, middle, inferior medial', 'Three: superior lateral, inferior lateral, recurrent'],
            ['**Cutaneous**', '**Only one: medial sural nerve**', 'Two: **lateral sural cutaneous** (lateral calf) and **sural communicating**'],
            ['**Muscular**', 'Gastrocnemius, soleus, plantaris, popliteus (and deep calf)', 'May supply the **short head of biceps** in the fossa'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Surgical and clinical pearls',
          items: [
            'The **sural nerve** always runs close to the **small saphenous vein**, so the vein is a guide to the nerve in surgical approaches to the fossa (and for **sural nerve biopsy/graft**).',
            { text: '**Tibial nerve lesion in the fossa:** loss of plantarflexion and toe flexion, weak inversion, **sensory loss on the sole**; the foot may assume a dorsiflexed, everted position (**calcaneovalgus**) and the patient can\'t stand on tiptoe.', beyondLecture: true },
            { text: '**Common fibular nerve** at the fibular neck is the **most frequently injured nerve in the lower limb** (fibular neck fracture, tight cast, crossed legs): **foot drop**, steppage gait, numb dorsum of foot.', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Other contents',
          items: [
            '**Popliteal lymph nodes:** a few scattered nodes **deep to the fascia** near the termination of the **small saphenous vein**. Afferents: superficial lymph from the **lateral foot and back of the leg** (with the SSV) and deep lymph from the **sole** and back of the leg. Efferents → **deep inguinal** nodes.',
            '**Posterior femoral cutaneous nerve:** in the upper half of the fossa; pierces the deep fascia about mid-fossa and supplies skin down to the **middle of the back of the leg**.',
            '**Genicular branch of the obturator nerve:** continuation of the posterior division; runs with the popliteal artery to the **knee capsule**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Tibial nerve in the popliteal fossa.', identify: ['Tibial nerve superficial to the vessels', 'Medial sural cutaneous nerve', 'Small saphenous vein beside the sural nerve'] },
        { type: 'slide', n: 16, caption: 'Common fibular nerve along biceps and around the fibular neck.', identify: ['Common fibular nerve under biceps', 'Neck of the fibula', 'Lateral sural cutaneous nerve'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which muscle is NOT considered a true hamstring?',
      choices: [
        { text: 'Semimembranosus', why: 'True hamstring.' },
        { text: 'Semitendinosus', why: 'True hamstring.' },
        { text: 'Long head of biceps femoris', why: 'True hamstring.' },
        { text: 'Short head of biceps femoris', why: 'Correct: femoral origin, common fibular nerve.' },
        { text: 'Hamstring part of adductor magnus', why: 'Counted with the hamstrings.' },
      ],
      answer: 3,
      explanation: 'True hamstrings: ischial tuberosity origin, leg-bone insertion, tibial nerve. The **short head** arises from the **linea aspera** and gets the **common fibular** nerve.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The short head of biceps femoris is supplied by:',
      choices: [
        { text: 'Tibial division of the sciatic nerve', why: 'Long head.' },
        { text: 'Common fibular division of the sciatic nerve', why: 'Correct.' },
        { text: 'Obturator nerve', why: 'No.' },
        { text: 'Femoral nerve', why: 'No.' },
        { text: 'Inferior gluteal nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Short head = **common fibular** component; all true hamstrings = **tibial** component.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which expansion of the semimembranosus tendon forms a ligament of the knee capsule?',
      choices: [
        { text: 'Patellar ligament', why: 'Quadriceps.' },
        { text: 'Oblique popliteal ligament', why: 'Correct.' },
        { text: 'Arcuate popliteal ligament', why: 'Lateral; not from semimembranosus.' },
        { text: 'Anterior cruciate ligament', why: 'No.' },
        { text: 'Fibular collateral ligament', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Semimembranosus → medial tibial condyle with expansions under the tibial collateral ligament, as the **oblique popliteal ligament**, and over popliteus.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The pes anserinus is formed by the tendons of:',
      choices: [
        { text: 'Semimembranosus, gracilis, sartorius', why: 'Semimembranosus inserts on the medial condyle.' },
        { text: 'Sartorius, gracilis, semitendinosus', why: 'Correct.' },
        { text: 'Biceps, gracilis, sartorius', why: 'Biceps → fibula.' },
        { text: 'Gracilis, adductor magnus, semitendinosus', why: 'No.' },
        { text: 'Sartorius, rectus femoris, gracilis', why: 'No.' },
      ],
      answer: 1,
      explanation: '**SGT**: Sartorius (anterior), Gracilis (middle), semiTendinosus (posterior); one from each compartment.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which is the superolateral boundary of the popliteal fossa?',
      choices: [
        { text: 'Semimembranosus', why: 'Superomedial.' },
        { text: 'Biceps femoris', why: 'Correct.' },
        { text: 'Lateral head of gastrocnemius', why: 'Inferolateral.' },
        { text: 'Popliteus', why: 'Floor.' },
        { text: 'Medial head of gastrocnemius', why: 'Inferomedial.' },
      ],
      answer: 1,
      explanation: 'Superolateral **biceps**; superomedial semimembranosus/semitendinosus; inferior the two gastrocnemius heads (+ plantaris laterally).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What is the deepest structure in the popliteal fossa?',
      choices: [
        { text: 'Tibial nerve', why: 'Most superficial of the three.' },
        { text: 'Popliteal vein', why: 'Intermediate.' },
        { text: 'Popliteal artery', why: 'Correct.' },
        { text: 'Small saphenous vein', why: 'In the roof.' },
        { text: 'Common fibular nerve', why: 'Superolateral.' },
      ],
      answer: 2,
      explanation: 'Superficial → deep: **tibial nerve → popliteal vein → popliteal artery**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The popliteal artery ends by dividing into the anterior and posterior tibial arteries at:',
      choices: [
        { text: 'The adductor hiatus', why: 'Where it begins.' },
        { text: 'The lower border of popliteus', why: 'Correct.' },
        { text: 'The knee joint line', why: 'Too high.' },
        { text: 'The medial malleolus', why: 'Far too low.' },
        { text: 'The fibular neck', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Popliteal artery: adductor hiatus → **lower border of popliteus** (soleus arch) → anterior + posterior tibial.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'How many genicular branches does the popliteal artery give?',
      choices: [
        { text: 'Two', why: 'No.' },
        { text: 'Three', why: 'No.' },
        { text: 'Four', why: 'Missing the middle.' },
        { text: 'Five', why: 'Correct: 2 superior, 2 inferior, 1 middle.' },
        { text: 'Six', why: 'No.' },
      ],
      answer: 3,
      explanation: '**Five**: superior medial/lateral, inferior medial/lateral, middle.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The only cutaneous branch of the tibial nerve in the popliteal fossa is the:',
      choices: [
        { text: 'Lateral sural cutaneous nerve', why: 'Common fibular.' },
        { text: 'Sural communicating nerve', why: 'Common fibular.' },
        { text: 'Medial sural cutaneous (sural) nerve', why: 'Correct.' },
        { text: 'Saphenous nerve', why: 'Femoral.' },
        { text: 'Posterior femoral cutaneous nerve', why: 'Sacral plexus.' },
      ],
      answer: 2,
      explanation: 'Tibial: **one** cutaneous branch (medial sural). Common fibular: lateral sural cutaneous + sural communicating.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which vein is a useful surgical guide to the sural nerve?',
      choices: [
        { text: 'Great saphenous vein', why: 'Runs with the saphenous nerve.' },
        { text: 'Small saphenous vein', why: 'Correct.' },
        { text: 'Popliteal vein', why: 'Deep.' },
        { text: 'Femoral vein', why: 'No.' },
        { text: 'Anterior tibial vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **sural nerve** stays close to the **small saphenous vein**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Efferent lymphatics from the popliteal nodes drain to:',
      choices: [
        { text: 'Superficial inguinal, horizontal group', why: 'No.' },
        { text: 'Deep inguinal nodes', why: 'Correct.' },
        { text: 'Para-aortic nodes', why: 'No.' },
        { text: 'Internal iliac nodes', why: 'No.' },
        { text: 'Axillary nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Popliteal nodes (lateral foot, back of leg, sole) → **deep inguinal** nodes.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'With the knee flexed, which muscle laterally rotates the tibia on the femur?',
      choices: [
        { text: 'Semimembranosus', why: 'Medial rotator.' },
        { text: 'Semitendinosus', why: 'Medial rotator.' },
        { text: 'Biceps femoris', why: 'Correct.' },
        { text: 'Gracilis', why: 'Medial rotator.' },
        { text: 'Sartorius', why: 'Medial rotation of the leg.' },
      ],
      answer: 2,
      explanation: 'With the knee flexed: **biceps → lateral rotation**; semimembranosus/semitendinosus → medial rotation.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 15-year-old sprinter felt a pop in the right buttock while leaving the blocks. He has severe pain at the ischial tuberosity, bruising on the posterior thigh, and pain when sitting. X-ray shows a displaced bone fragment from the ischial tuberosity. What happened?',
      choices: [
        { text: 'Piriformis syndrome', why: 'Not traumatic avulsion.' },
        { text: 'Avulsion of the hamstring origin (ischial tuberosity) from forcible hip flexion with the knee extended', why: 'Correct.' },
        { text: 'Gluteus medius tear', why: 'Lateral hip.' },
        { text: 'Adductor longus strain', why: 'Groin.' },
        { text: 'Femoral neck fracture', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Ischial tuberosity avulsion** at the biceps/semitendinosus origin; forcible hip flexion with knee extended (sprinting, kicking).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old overweight woman with knee osteoarthritis has pain and tenderness on the medial knee about 4 cm below the joint line, worse climbing stairs. The joint line itself is not tender. What is the diagnosis?',
      choices: [
        { text: 'Medial meniscus tear', why: 'Joint-line tenderness.' },
        { text: 'Pes anserine bursitis', why: 'Correct.' },
        { text: 'Prepatellar bursitis', why: 'Anterior.' },
        { text: 'Popliteal (Baker) cyst', why: 'Posterior.' },
        { text: 'Osgood-Schlatter', why: 'Tibial tuberosity, adolescents.' },
      ],
      answer: 1,
      explanation: 'Bursa under **sartorius, gracilis, semitendinosus**: medial knee pain **below the joint line**, worse with repeated flexion/extension.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 72-year-old man has a pulsatile mass behind the right knee with calf pain and tingling on the sole. Ultrasound of the abdomen also shows a 4.5-cm aortic aneurysm. What best explains his sole symptoms?',
      choices: [
        { text: 'Common fibular nerve compression', why: 'Dorsum of the foot/lateral leg.' },
        { text: 'Popliteal artery aneurysm compressing the tibial nerve', why: 'Correct.' },
        { text: 'Saphenous nerve entrapment', why: 'Medial leg.' },
        { text: 'L4 radiculopathy', why: 'Medial leg.' },
        { text: 'Sural nerve compression only', why: 'Lateral foot only.' },
      ],
      answer: 1,
      explanation: 'Popliteal aneurysm → swelling/pain ± **tibial nerve compression** (sole). Often coexists with AAA.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old motorcyclist has a posterior knee dislocation that was reduced in the field. The foot is cool with absent dorsalis pedis and posterior tibial pulses. Which vessel is most likely injured, and why?',
      choices: [
        { text: 'Femoral artery; it lies in the femoral triangle', why: 'Too proximal.' },
        { text: 'Popliteal artery; it is the deepest structure, tethered against the femur and capsule', why: 'Correct.' },
        { text: 'Great saphenous vein; it is superficial', why: 'Venous; wouldn\'t cause absent pulses.' },
        { text: 'Anterior tibial artery only', why: 'Both distal pulses absent.' },
        { text: 'Profunda femoris', why: 'Thigh.' },
      ],
      answer: 1,
      explanation: 'The **popliteal artery** lies directly on the femur/capsule and is fixed at the hiatus and soleus arch, so dislocation can tear it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 45-year-old has a stab wound in the upper lateral popliteal fossa along the biceps tendon. He now has foot drop and numbness of the lateral leg and dorsum of the foot. Which nerve is injured?',
      choices: [
        { text: 'Tibial nerve', why: 'Plantarflexion and sole.' },
        { text: 'Common fibular nerve', why: 'Correct.' },
        { text: 'Saphenous nerve', why: 'Medial leg.' },
        { text: 'Obturator nerve', why: 'Thigh.' },
        { text: 'Femoral nerve', why: 'Knee extension.' },
      ],
      answer: 1,
      explanation: 'The **common fibular nerve** runs along the medial border of **biceps** to the fibular neck: foot drop and dorsal/lateral numbness.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A patient has an infected blister on the lateral side of the right heel. Which lymph nodes would enlarge first?',
      choices: [
        { text: 'Vertical superficial inguinal', why: 'Medial foot/leg via the GSV.' },
        { text: 'Popliteal nodes', why: 'Correct.' },
        { text: 'Horizontal medial inguinal', why: 'Perineum, lower abdomen.' },
        { text: 'External iliac', why: 'Later.' },
        { text: 'Para-aortic', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lateral foot lymph follows the **small saphenous vein** → **popliteal nodes** → deep inguinal.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 28-year-old soccer player has gradually worsening pain at the back of the knee on the lateral side after increasing his training. There is no swelling in the fossa and the knee is stable. Tenderness is along the tendon running to the fibular head. What is the likely diagnosis?',
      choices: [
        { text: 'Proximal hamstring tendinitis', why: 'Ischial tuberosity.' },
        { text: 'Distal hamstring (biceps femoris) tendinitis', why: 'Correct.' },
        { text: 'Popliteal artery aneurysm', why: 'Older patients, swelling.' },
        { text: 'Pes anserine bursitis', why: 'Medial.' },
        { text: 'ACL tear', why: 'Knee is stable.' },
      ],
      answer: 1,
      explanation: '**Distal hamstring tendinitis**: pain develops gradually at the medial or lateral back of the knee; biceps → fibular head.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A surgeon approaching the popliteal fossa from behind wants to identify and protect the sural nerve. Which superficial landmark should be traced?',
      choices: [
        { text: 'Great saphenous vein', why: 'Medial; saphenous nerve.' },
        { text: 'Small saphenous vein', why: 'Correct.' },
        { text: 'Biceps tendon', why: 'Guide to the common fibular nerve.' },
        { text: 'Semitendinosus tendon', why: 'No.' },
        { text: 'Popliteal artery', why: 'Deepest structure.' },
      ],
      answer: 1,
      explanation: 'The **sural (medial sural) nerve** is always close to the **small saphenous vein**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 40-year-old has a tibial nerve injury in the popliteal fossa from a crush injury. Which finding is expected?',
      choices: [
        { text: 'Foot drop with numb dorsum of the foot', why: 'Common fibular.' },
        { text: 'Inability to plantarflex and stand on tiptoe, with sensory loss on the sole', why: 'Correct.' },
        { text: 'Weak knee extension', why: 'Femoral.' },
        { text: 'Weak hip abduction', why: 'Superior gluteal.' },
        { text: 'Numb medial leg only', why: 'Saphenous.' },
      ],
      answer: 1,
      explanation: 'Tibial nerve → calf muscles (plantarflexion), deep flexors, and the **sole** via plantar nerves.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
