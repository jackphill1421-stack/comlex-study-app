// Source: ANATOMY/03_Medial Compartment of The Thigh (with voiceover).pptx — Kamal Abouzaid, MD, PhD (14 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const obturatorSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Obturator nerve divisions and what each supplies">
<style>
.ob-t{fill:var(--ink);font-size:13px;font-weight:700}
.ob-s{fill:var(--muted);font-size:11px}
.ob-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<rect x="230" y="10" width="220" height="56" rx="10" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="ob-t" x="340" y="32" text-anchor="middle">OBTURATOR NERVE</text>
<text class="ob-s" x="340" y="50" text-anchor="middle">L2–L4, ANTERIOR divisions</text>
<line x1="340" y1="66" x2="340" y2="88" stroke="var(--ink)" stroke-width="2"/>
<text class="ob-s" x="350" y="82">through the obturator foramen; splits in the notch</text>
<line x1="170" y1="88" x2="510" y2="88" stroke="var(--ink)" stroke-width="2"/>
<line x1="170" y1="88" x2="170" y2="104" stroke="var(--ink)" stroke-width="2"/>
<line x1="510" y1="88" x2="510" y2="104" stroke="var(--ink)" stroke-width="2"/>
<g>
<rect x="10" y="104" width="320" height="216" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ob-t" x="170" y="128" text-anchor="middle" fill="var(--c1)">ANTERIOR division</text>
<text class="ob-s" x="170" y="146" text-anchor="middle">ANTERIOR to adductor brevis; deep to</text>
<text class="ob-s" x="170" y="160" text-anchor="middle">pectineus and adductor longus</text>
<text class="ob-b" x="28" y="188">Muscles:</text>
<text class="ob-s" x="96" y="188">adductor longus, adductor brevis,</text>
<text class="ob-s" x="96" y="204">GRACILIS (± pectineus twig)</text>
<text class="ob-b" x="28" y="232">Sensory:</text>
<text class="ob-s" x="96" y="232">HIP joint branch</text>
<text class="ob-s" x="96" y="248">subsartorial plexus → skin of the</text>
<text class="ob-s" x="96" y="264">medial thigh</text>
<text class="ob-s" x="170" y="300" text-anchor="middle" fill="var(--c2)">hip disease → pain on the medial thigh</text>
</g>
<g>
<rect x="350" y="104" width="320" height="216" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ob-t" x="510" y="128" text-anchor="middle" fill="var(--c3)">POSTERIOR division</text>
<text class="ob-s" x="510" y="146" text-anchor="middle">pierces obturator externus; behind adductor</text>
<text class="ob-s" x="510" y="160" text-anchor="middle">brevis, on the front of adductor magnus</text>
<text class="ob-b" x="368" y="188">Muscles:</text>
<text class="ob-s" x="436" y="188">OBTURATOR EXTERNUS,</text>
<text class="ob-s" x="436" y="204">adductor magnus (adductor part),</text>
<text class="ob-s" x="436" y="220">adductor brevis (if not anterior)</text>
<text class="ob-b" x="368" y="248">Sensory:</text>
<text class="ob-s" x="436" y="248">genicular branch through the</text>
<text class="ob-s" x="436" y="264">adductor hiatus → KNEE joint</text>
<text class="ob-s" x="510" y="300" text-anchor="middle" fill="var(--c2)">hip disease → pain referred to the knee</text>
</g>
</svg>`

const canalSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adductor canal: walls and contents in cross-section">
<style>
.ac-t{fill:var(--ink);font-size:13px;font-weight:700}
.ac-s{fill:var(--muted);font-size:11px}
.ac-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ac-t" x="190" y="20" text-anchor="middle">Mid-thigh cross-section (right; medial →)</text>
<path d="M60,70 Q120,40 190,60 L190,250 Q110,250 60,200 Z" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ac-b" x="118" y="140" text-anchor="middle">VASTUS</text>
<text class="ac-b" x="118" y="156" text-anchor="middle">MEDIALIS</text>
<text class="ac-s" x="118" y="172" text-anchor="middle">anterolateral wall</text>
<path d="M190,250 L330,250 Q350,190 320,150 L210,150 Z" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ac-b" x="270" y="206" text-anchor="middle">ADDUCTOR LONGUS</text>
<text class="ac-b" x="270" y="222" text-anchor="middle">+ MAGNUS</text>
<text class="ac-s" x="272" y="238" text-anchor="middle">posterior wall</text>
<path d="M190,60 Q280,40 340,110 L320,150 L210,150 L190,150 Z" fill="var(--fill1)" stroke="var(--line)" stroke-width="1.5"/>
<path d="M200,62 Q290,46 336,108" fill="none" stroke="var(--c5)" stroke-width="3" stroke-dasharray="6 3"/>
<ellipse cx="300" cy="58" rx="48" ry="20" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="ac-b" x="300" y="62" text-anchor="middle">SARTORIUS</text>
<text class="ac-s" x="362" y="94">roof: fascia with the</text>
<text class="ac-s" x="362" y="108">subsartorial plexus</text>
<circle cx="236" cy="112" r="10" fill="var(--c1)"/>
<circle cx="258" cy="126" r="11" fill="var(--c4)"/>
<circle cx="276" cy="96" r="5" fill="var(--c5)"/>
<circle cx="212" cy="100" r="5" fill="var(--c6)"/>
<g>
<rect x="400" y="130" width="270" height="150" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="ac-t" x="535" y="152" text-anchor="middle">Contents</text>
<circle cx="420" cy="172" r="6" fill="var(--c1)"/><text class="ac-s" x="434" y="176">femoral ARTERY (→ descending genicular)</text>
<circle cx="420" cy="194" r="6" fill="var(--c4)"/><text class="ac-s" x="434" y="198">femoral VEIN (posterior to the artery)</text>
<circle cx="420" cy="216" r="5" fill="var(--c5)"/><text class="ac-s" x="434" y="220">SAPHENOUS n. (crosses lateral → medial)</text>
<circle cx="420" cy="238" r="5" fill="var(--c6)"/><text class="ac-s" x="434" y="242">nerve to vastus medialis (lateral)</text>
<text class="ac-s" x="420" y="266">+ terminal posterior obturator branch (knee)</text>
</g>
<text class="ac-s" x="190" y="276" text-anchor="middle">apex of femoral triangle → canal → ADDUCTOR HIATUS</text>
</svg>`

export default {
  summary: [
    '**Medial (adductor) compartment = obturator nerve (L2–4, ANTERIOR divisions)**: **gracilis, adductor longus, adductor brevis, adductor part of adductor magnus, obturator externus** (pectineus is mainly femoral). Main action: **hip adduction**. **Adductor magnus is a composite muscle**: its **adductor part** (ischiopubic ramus → linea aspera) gets the **obturator** nerve; its **hamstring part** (ischial tuberosity → **adductor tubercle**) gets the **tibial division of the sciatic** and **extends the hip**.',
    '**Gracilis**, the most superficial adductor, runs from the inferior pubic and ischial rami to the **pes anserinus** (behind sartorius). It adducts the hip, flexes the knee and medially rotates the leg. Its **segmental blood supply** (medial circumflex, profunda, femoral) and expendability make it a favored **muscle flap** (e.g., perineal reconstruction).',
    '**Adductor longus** (round tendon from the pubic body → middle third of linea aspera): **"rider\'s strain"** at its origin; calcification there is mislabeled "riders\' bones". **Adductor hiatus** (between the two parts of adductor magnus) passes the femoral vessels into the popliteal fossa; four openings along the linea aspera pass the profunda and its perforators.',
    '**Obturator nerve:** anterior division (in front of adductor brevis) → longus, brevis, gracilis, **hip joint** sensory and the subsartorial plexus (medial thigh skin). Posterior division (pierces obturator externus, behind brevis) → obturator externus, adductor magnus, and a **genicular branch to the knee**. So **hip disease can refer pain to the knee and medial thigh**. **Obturator artery** encircles the foramen; its posterior branch sends the **artery of the ligamentum teres** (important to the femoral head epiphysis **in children**).',
    '**Adductor (subsartorial, Hunter\'s) canal:** groove between **vastus medialis** and the **adductors**, roofed by fascia with the **subsartorial plexus** under **sartorius**; continues from the apex of the femoral triangle to the **adductor hiatus**. Contents: **femoral artery** (gives the **descending genicular**), **femoral vein** (behind it), **saphenous nerve** (crosses lateral → medial), **nerve to vastus medialis**. **Adductor canal block** (mid-thigh, ultrasound) numbs the medial and anterior knee. In **spastic paraplegia**, **obturator neurectomy ± adductor tenotomy** relieves scissoring.',
  ],

  sections: [
    {
      id: 'muscles',
      title: 'Muscles of the medial compartment',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Gracilis** (most superficial)', 'Inferior pubic ramus + adjoining ischial ramus', 'Upper medial tibia, **behind sartorius** (**pes anserinus**)', 'Obturator', 'Adducts hip; **flexes knee**; medially rotates leg'],
            ['**Adductor longus**', 'Body of the pubis by a **strong round tendon**', '**Middle third of linea aspera**', 'Obturator', 'Powerful adductor'],
            ['**Adductor brevis**', 'Body and inferior ramus of the pubis, deep to pectineus and adductor longus', '**Upper linea aspera**', 'Obturator', 'Adducts; helps flex the hip'],
            ['**Adductor magnus: adductor part**', '**Ischiopubic ramus**', 'Medial supracondylar line, linea aspera, up to the gluteal tuberosity', '**Obturator**', 'Adducts'],
            ['**Adductor magnus: hamstring part**', '**Ischial tuberosity**', '**Adductor tubercle** (+ medial supracondylar line)', '**Sciatic (tibial division)**', '**Extends the hip**'],
            ['**Obturator externus**', 'Obturator membrane + anterior bony margin of the foramen', 'Passes **behind the femoral neck** to the **trochanteric fossa**', '**Posterior division** of obturator', '**Lateral rotator** of the hip'],
          ],
          caption: 'Adductor magnus is the **largest and deepest** muscle of the compartment. Pectineus (covered with the anterior compartment) is mainly femoral-nerve.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why adductor magnus has two nerves',
          items: [
            'It is a **composite**: an **adductor mass** and a **hamstring mass** fused during development, each keeping its own nerve.',
            'The adductor part belongs to the flexor-adductor (ventral) group → **obturator** nerve.',
            'The vertical hamstring part comes from the ischial tuberosity like the true hamstrings → **tibial division of the sciatic**; so it acts like a hamstring and **extends the hip**.',
            'The gap between the two parts is the **adductor hiatus**, where the femoral vessels pass to become the popliteal vessels.',
          ],
        },
        {
          type: 'list',
          title: 'Clinical points',
          items: [
            '**Gracilis flap:** gracilis gets a **segmental** blood supply (medial circumflex, profunda femoris and femoral arteries, in order down the thigh), and losing it costs little function, so it is used as a **muscle graft** in perineal reconstruction or to replace damaged muscle.',
            '**Rider\'s strain:** strain of the adductor longus **origin** in horseback riders; calcification of the adductor origin is sometimes wrongly called **"riders\' bones"**.',
            { text: 'Adductor ("groin") strains are common in soccer, hockey and other sports with rapid side-to-side movements: pain on resisted adduction near the pubic origin.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 3, caption: 'Gracilis and the pes anserinus.', identify: ['Gracilis', 'Pes anserinus: sartorius, gracilis, semitendinosus'] },
        { type: 'slide', n: 6, caption: 'Adductor magnus: adductor part.', identify: ['Origin from the ischiopubic ramus', 'Insertion along the linea aspera'] },
        { type: 'slide', n: 7, caption: 'Adductor magnus: hamstring part and the adductor hiatus.', identify: ['Origin from the ischial tuberosity', 'Adductor tubercle', 'Adductor hiatus'] },
      ],
    },

    {
      id: 'obturator',
      title: 'Obturator nerve and artery',
      nodes: [
        { type: 'svg', title: 'Obturator nerve divisions', svg: obturatorSvg },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why a sick hip hurts at the knee',
          items: [
            'The obturator nerve supplies the **hip joint** (anterior division) and, via the posterior division\'s genicular branch, the **knee joint**, plus skin of the **medial thigh**.',
            'So hip disease can present as **knee or medial-thigh pain** (referred along the same nerve).',
            { text: 'Classic vignettes: a child with **SCFE** or **Legg-Calvé-Perthes** complaining only of knee pain; always examine the hip in a limping child with knee pain.', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Obturator artery',
          items: [
            'Emerges from the obturator foramen **with the nerve**.',
            'Splits into **anterior and posterior branches** that encircle the foramen between obturator externus and the membrane; they anastomose with each other and with the **medial circumflex femoral**.',
            'The **posterior branch** gives an articular twig into the acetabular notch that runs in the **ligament of the head of the femur**, supplying a small area around the fovea: an important supply to the **femoral head epiphysis in children**.',
            { text: 'In adults this artery of the ligamentum teres contributes little; the **medial circumflex femoral** (retinacular branches) is the main head supply.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Obturator nerve injury',
          beyondLecture: true,
          items: [
            'Causes: pelvic surgery, pelvic fracture, obturator hernia, compression by the fetal head during labor.',
            'Findings: **weak adduction** (leg swings outward when walking) and **numbness of the medial thigh**.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Obturator artery and its branch to the head of the femur.', identify: ['Anterior and posterior branches', 'Artery in the ligament of the head of the femur'] },
        { type: 'slide', n: 10, caption: 'Obturator nerve: anterior and posterior divisions.', identify: ['Anterior division in front of adductor brevis', 'Posterior division behind adductor brevis', 'Branch to the knee joint'] },
        {
          type: 'list',
          title: 'Surgery on the adductors',
          items: [
            '**Spastic paraplegia:** adductor spasm makes the legs **scissor**, which makes perineal hygiene very hard. In intractable cases, **dividing the obturator nerve** (selective neurectomy) relieves the spasm, often combined with **adductor tenotomy**.',
            '**Developmental (congenital) hip dislocation:** if an adductor contracture blocks abduction and reduction, a **percutaneous adductor longus tenotomy** is done before closed or open reduction.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Adductor tenotomy and obturator neurectomy for spastic paraplegia.', identify: ['Scissoring of the legs', 'Percutaneous adductor tenotomy'] },
      ],
    },

    {
      id: 'canal',
      title: 'Adductor canal',
      nodes: [
        { type: 'svg', title: 'Adductor canal walls and contents', svg: canalSvg },
        {
          type: 'list',
          title: 'Boundaries',
          items: [
            'Also called the **subsartorial** or **Hunter\'s canal**.',
            'A gutter-shaped groove **between vastus medialis and the adductor muscles**, below the apex of the femoral triangle.',
            '**Roof:** fascia containing the **subsartorial plexus** (branches of the medial cutaneous nerve of the thigh, the **saphenous nerve** and the **anterior division of the obturator nerve**); **sartorius** lies on the roof.',
            'It is the **continuation of the femoral triangle\'s apex** and ends at the **adductor hiatus**.',
          ],
        },
        {
          type: 'table',
          title: 'Contents',
          head: ['Structure', 'Course in the canal'],
          rows: [
            ['**Femoral artery**', 'From the apex of the femoral triangle to the **adductor hiatus**; gives the **descending genicular artery** just above the hiatus'],
            ['**Femoral vein**', '**Posterior** to the artery here; comes to lie medial to it in the femoral triangle'],
            ['**Saphenous nerve**', '**Crosses the artery from lateral to medial**; leaves by piercing the roof and fascia lata, then descends **behind the great saphenous vein**'],
            ['**Nerve to vastus medialis**', '**Lateral** to the femoral artery'],
            ['**Posterior division of obturator (terminal part)**', 'Accompanies the femoral and popliteal arteries to the **knee joint**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Adductor canal block',
          items: [
            'Easily seen with **ultrasound at mid-thigh**.',
            'Used for **pain control after knee surgery**. It reaches the **saphenous nerve**, possibly the nerve to vastus medialis, the medial femoral cutaneous nerve and obturator articular branches.',
            'Sensory block covers the **medial and anterior knee**, from the superior pole of the patella to the proximal tibia.',
            { text: 'Advantage over a femoral nerve block: it largely **spares quadriceps strength**, so patients can mobilize sooner.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 12, caption: 'Adductor canal: boundaries and the subsartorial plexus.', identify: ['Vastus medialis', 'Adductor longus and magnus', 'Sartorius on the roof'] },
        { type: 'slide', n: 13, caption: 'Adductor canal contents.', identify: ['Femoral artery and vein', 'Saphenous nerve', 'Nerve to vastus medialis', 'Adductor hiatus'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nerve supplies most muscles of the medial compartment of the thigh?',
      choices: [
        { text: 'Femoral nerve', why: 'Anterior compartment.' },
        { text: 'Obturator nerve', why: 'Correct.' },
        { text: 'Sciatic nerve', why: 'Posterior compartment (and the hamstring part of adductor magnus).' },
        { text: 'Superior gluteal nerve', why: 'Gluteus medius/minimus, TFL.' },
        { text: 'Genitofemoral nerve', why: 'No muscles here.' },
      ],
      answer: 1,
      explanation: 'Medial compartment = **obturator nerve (L2–4, anterior divisions)**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The hamstring part of adductor magnus is supplied by:',
      choices: [
        { text: 'Obturator nerve, anterior division', why: 'Adductor longus, brevis, gracilis.' },
        { text: 'Obturator nerve, posterior division', why: 'Adductor part of magnus.' },
        { text: 'Tibial division of the sciatic nerve', why: 'Correct.' },
        { text: 'Common fibular division of the sciatic nerve', why: 'Short head of biceps.' },
        { text: 'Femoral nerve', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Adductor magnus is **composite**: adductor part = obturator; **hamstring part = tibial (sciatic)**, inserts on the adductor tubercle and extends the hip.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which muscle is the most superficial of the medial compartment and inserts into the pes anserinus?',
      choices: [
        { text: 'Adductor longus', why: 'Linea aspera.' },
        { text: 'Gracilis', why: 'Correct.' },
        { text: 'Pectineus', why: 'Below the lesser trochanter.' },
        { text: 'Adductor brevis', why: 'Upper linea aspera.' },
        { text: 'Obturator externus', why: 'Trochanteric fossa.' },
      ],
      answer: 1,
      explanation: 'Gracilis: pubic/ischial rami → **pes anserinus** behind sartorius; adducts hip, flexes knee, medially rotates leg.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why is gracilis a preferred muscle for grafting/flap surgery?',
      choices: [
        { text: 'It has no blood supply', why: 'No.' },
        { text: 'Segmental blood supply (medial circumflex, profunda, femoral) and little functional loss when removed', why: 'Correct.' },
        { text: 'It is the strongest adductor', why: 'Adductor magnus is.' },
        { text: 'It is supplied by the femoral nerve', why: 'Obturator.' },
        { text: 'It crosses only one joint', why: 'It crosses hip and knee.' },
      ],
      answer: 1,
      explanation: 'Its **segmental** arterial supply allows it to be transplanted; used in perineal reconstruction.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What passes through the adductor hiatus?',
      choices: [
        { text: 'Saphenous nerve', why: 'Leaves the canal through the roof.' },
        { text: 'Femoral vessels (becoming popliteal vessels)', why: 'Correct.' },
        { text: 'Obturator artery', why: 'No.' },
        { text: 'Sciatic nerve', why: 'No.' },
        { text: 'Great saphenous vein', why: 'Superficial.' },
      ],
      answer: 1,
      explanation: 'The **adductor hiatus** (between the adductor and hamstring parts of adductor magnus) passes the **femoral vessels** into the popliteal fossa.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Obturator externus is supplied by and acts as:',
      choices: [
        { text: 'Femoral nerve; hip flexor', why: 'No.' },
        { text: 'Posterior division of obturator nerve; lateral rotator of the hip', why: 'Correct.' },
        { text: 'Nerve to obturator internus; medial rotator', why: 'No.' },
        { text: 'Inferior gluteal nerve; extensor', why: 'No.' },
        { text: 'Anterior division of obturator; adductor', why: 'Posterior division.' },
      ],
      answer: 1,
      explanation: 'Obturator externus: membrane → passes behind the femoral neck → **trochanteric fossa**; **posterior division** of obturator; **lateral rotator**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The obturator nerve arises from:',
      choices: [
        { text: 'L2–L4, posterior divisions', why: 'Femoral nerve.' },
        { text: 'L2–L4, anterior divisions', why: 'Correct.' },
        { text: 'L4–S3', why: 'Sciatic.' },
        { text: 'L1 only', why: 'No.' },
        { text: 'S2–S4', why: 'Pudendal.' },
      ],
      answer: 1,
      explanation: 'Obturator = **anterior** divisions of L2–4; femoral = **posterior** divisions of L2–4.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which branch of the obturator nerve supplies the knee joint?',
      choices: [
        { text: 'Anterior division, via the subsartorial plexus', why: 'That supplies the skin of the medial thigh.' },
        { text: 'Terminal branch of the posterior division, through the adductor hiatus', why: 'Correct.' },
        { text: 'Branch to gracilis', why: 'Muscular.' },
        { text: 'Branch to obturator externus', why: 'Muscular.' },
        { text: 'None: only the femoral and sciatic supply the knee', why: 'Obturator contributes.' },
      ],
      answer: 1,
      explanation: 'Posterior division\'s terminal branch runs with the femoral/popliteal artery to the **knee joint**. The anterior division supplies the **hip joint**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which of these is NOT a wall or roof component of the adductor canal?',
      choices: [
        { text: 'Vastus medialis', why: 'Anterolateral wall.' },
        { text: 'Adductor longus/magnus', why: 'Posterior wall.' },
        { text: 'Sartorius over the fascial roof', why: 'Roof.' },
        { text: 'Gluteus medius', why: 'Correct: gluteal region.' },
        { text: 'Fascia with the subsartorial plexus', why: 'Roof.' },
      ],
      answer: 3,
      explanation: 'Canal: between **vastus medialis** and the **adductors**, roofed by fascia (subsartorial plexus) under **sartorius**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In the adductor canal, the saphenous nerve:',
      choices: [
        { text: 'Lies medial throughout and never crosses the artery', why: 'It crosses.' },
        { text: 'Crosses the femoral artery from lateral to medial and exits through the roof', why: 'Correct.' },
        { text: 'Passes through the adductor hiatus', why: 'No.' },
        { text: 'Supplies vastus medialis', why: 'That is the nerve to vastus medialis.' },
        { text: 'Is a branch of the obturator nerve', why: 'Femoral nerve branch.' },
      ],
      answer: 1,
      explanation: 'Saphenous nerve crosses **lateral → medial**, pierces the roof and fascia lata, then descends behind the great saphenous vein.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which artery arises from the femoral artery just above the adductor hiatus?',
      choices: [
        { text: 'Profunda femoris', why: 'Just below the femoral sheath.' },
        { text: 'Descending genicular artery', why: 'Correct.' },
        { text: 'Medial circumflex femoral', why: 'From profunda.' },
        { text: 'Superficial epigastric', why: 'Below the inguinal ligament.' },
        { text: 'Obturator artery', why: 'From internal iliac.' },
      ],
      answer: 1,
      explanation: 'In the canal the femoral artery gives the **descending genicular artery** just above the hiatus.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What clinical condition is associated with strain at the origin of adductor longus?',
      choices: [
        { text: 'Runner\'s knee', why: 'Chondromalacia patellae.' },
        { text: 'Rider\'s strain', why: 'Correct.' },
        { text: 'Housemaid\'s knee', why: 'Prepatellar bursitis.' },
        { text: 'Weaver\'s bottom', why: 'Ischial bursitis.' },
        { text: 'Meralgia paresthetica', why: 'LFCN.' },
      ],
      answer: 1,
      explanation: '**Rider\'s strain** in horseback riders; calcified adductor origins are mislabeled "riders\' bones".',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 7-year-old boy has had a painless limp and intermittent right knee pain for 6 weeks. Knee exam is normal, but internal rotation and abduction of the right hip are limited. X-ray shows flattening of the right femoral head. Why does he feel the pain in his knee?',
      choices: [
        { text: 'The femoral nerve supplies only the knee', why: 'Not the mechanism.' },
        { text: 'The obturator nerve supplies both the hip joint and the knee joint, so hip pain is referred to the knee', why: 'Correct.' },
        { text: 'The sciatic nerve is compressed', why: 'No.' },
        { text: 'The knee is the actual site of disease', why: 'Exam and X-ray point to the hip.' },
        { text: 'The saphenous nerve is entrapped', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: **hip disease may refer pain to the knee and medial thigh** (obturator nerve). Picture fits **Legg-Calvé-Perthes**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 24-year-old man with spastic paraplegia after a spinal cord injury has severe adductor spasm causing scissoring of the legs, making perineal care almost impossible despite medications. Which procedure most directly relieves this?',
      choices: [
        { text: 'Femoral nerve block', why: 'Quadriceps, not adductors.' },
        { text: 'Selective obturator neurectomy, possibly with adductor tenotomy', why: 'Correct.' },
        { text: 'Sciatic neurectomy', why: 'Would paralyze the leg below the knee.' },
        { text: 'Hamstring lengthening only', why: 'Doesn\'t address adduction.' },
        { text: 'Gracilis flap', why: 'Reconstructive, not for spasm.' },
      ],
      answer: 1,
      explanation: 'Dividing the **obturator nerve** relieves adductor spasm; combine with **adductor tenotomy** in intractable cases.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'After total knee replacement, the anesthesiologist wants analgesia of the anterior and medial knee while preserving quadriceps strength for early walking. Which block fits?',
      choices: [
        { text: 'Femoral nerve block at the inguinal ligament', why: 'Weakens the quadriceps.' },
        { text: 'Ultrasound-guided adductor canal block at mid-thigh', why: 'Correct.' },
        { text: 'Obturator nerve block alone', why: 'Incomplete.' },
        { text: 'Sciatic block at the popliteal fossa', why: 'Posterior knee/below.' },
        { text: 'Lateral femoral cutaneous block', why: 'Lateral thigh skin only.' },
      ],
      answer: 1,
      explanation: 'The **adductor canal** carries the **saphenous nerve** and other knee branches; block covers the medial/anterior knee with less motor block.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 35-year-old equestrian has pain high in the medial groin at the pubic attachment, worse with resisted adduction. X-ray shows calcification at the adductor origin. What is the likely problem?',
      choices: [
        { text: 'Femoral hernia', why: 'Lateral to the pubic tubercle, a mass.' },
        { text: 'Adductor longus origin strain ("rider\'s strain") with calcification', why: 'Correct.' },
        { text: 'Meralgia paresthetica', why: 'Lateral thigh sensory.' },
        { text: 'Pes anserine bursitis', why: 'Medial knee.' },
        { text: 'Obturator nerve palsy', why: 'Weakness, not focal tenderness.' },
      ],
      answer: 1,
      explanation: '**Rider\'s strain** at the adductor longus origin; calcification is wrongly called "riders\' bones".',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 6-month-old has developmental dysplasia of the hip; closed reduction fails because the hip can\'t be abducted enough. What procedure is done first?',
      choices: [
        { text: 'Femoral osteotomy', why: 'Not the first step described.' },
        { text: 'Percutaneous adductor longus tenotomy', why: 'Correct.' },
        { text: 'Obturator neurectomy', why: 'For spasticity.' },
        { text: 'Gracilis flap', why: 'No.' },
        { text: 'Hamstring release', why: 'Not the limiting structure.' },
      ],
      answer: 1,
      explanation: 'An **adductor contracture** limiting abduction is released by **percutaneous adductor tenotomy** before closed/open reduction.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'After a difficult pelvic lymph node dissection, a 50-year-old woman has trouble crossing her legs, her leg swings outward when walking, and she has numbness on the medial thigh. Which nerve was injured?',
      choices: [
        { text: 'Femoral', why: 'Knee extension/anterior thigh.' },
        { text: 'Obturator', why: 'Correct.' },
        { text: 'Sciatic', why: 'Posterior.' },
        { text: 'Superior gluteal', why: 'Abduction (Trendelenburg).' },
        { text: 'Genitofemoral', why: 'Groin/scrotal skin.' },
      ],
      answer: 1,
      explanation: '**Obturator** injury → weak adduction (circumducting gait) and medial thigh numbness. It runs on the lateral pelvic wall near pelvic nodes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A surgeon exposing the femoral artery in the mid-thigh incises the fascial roof deep to sartorius. Which nerve, lying in the canal and crossing the artery, is most at risk?',
      choices: [
        { text: 'Femoral nerve trunk', why: 'Branches long before mid-thigh.' },
        { text: 'Saphenous nerve', why: 'Correct.' },
        { text: 'Obturator nerve anterior division', why: 'Contributes to the plexus in the roof, not crossing the artery.' },
        { text: 'Sciatic nerve', why: 'Posterior.' },
        { text: 'Lateral femoral cutaneous', why: 'Lateral thigh.' },
      ],
      answer: 1,
      explanation: 'The **saphenous nerve** crosses the femoral artery lateral → medial in the adductor canal; injury → numb medial leg/foot.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 10-year-old\'s femoral head blood supply is discussed. Which artery runs in the ligament of the head of the femur and is an important epiphyseal supply in children?',
      choices: [
        { text: 'Lateral circumflex femoral', why: 'No.' },
        { text: 'Branch of the posterior division of the obturator artery', why: 'Correct.' },
        { text: 'Descending genicular', why: 'Knee.' },
        { text: 'Superior gluteal', why: 'Gluteal muscles.' },
        { text: 'Profunda perforators', why: 'Posterior thigh.' },
      ],
      answer: 1,
      explanation: 'Obturator artery\'s **posterior branch** → acetabular notch → **ligament of the head** → fovea; important in **children**.',
      omm: false,
    },
  ],
}
