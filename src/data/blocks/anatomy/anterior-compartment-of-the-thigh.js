// Source: ANATOMY/02_Anterior Compartment of The Thigh (with voiceover).pptx — Kamal Abouzaid, MD, PhD (27 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const triangleSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Femoral triangle boundaries and contents (NAVEL) and the femoral ring">
<style>
.ft-t{fill:var(--ink);font-size:13px;font-weight:700}
.ft-s{fill:var(--muted);font-size:11px}
.ft-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<g>
<text class="ft-t" x="170" y="20" text-anchor="middle">Right femoral triangle (anterior view)</text>
<path d="M40,60 L300,60 L180,300 Z" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="30" y1="60" x2="310" y2="60" stroke="var(--c5)" stroke-width="5" stroke-linecap="round"/>
<text class="ft-s" x="170" y="50" text-anchor="middle" fill="var(--c5)">inguinal ligament (base, superior)</text>
<line x1="40" y1="60" x2="180" y2="300" stroke="var(--c6)" stroke-width="5" stroke-linecap="round"/>
<text class="ft-s" x="62" y="190" text-anchor="end" fill="var(--c6)">sartorius</text>
<text class="ft-s" x="62" y="204" text-anchor="end">(lateral)</text>
<line x1="300" y1="60" x2="180" y2="300" stroke="var(--c3)" stroke-width="5" stroke-linecap="round"/>
<text class="ft-s" x="246" y="190" fill="var(--c3)">adductor longus</text>
<text class="ft-s" x="246" y="204">(medial border)</text>
<text class="ft-s" x="180" y="318" text-anchor="middle">apex → adductor canal</text>
<g>
<rect x="88" y="72" width="34" height="80" rx="6" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="ft-b" x="105" y="168" text-anchor="middle">N</text>
<rect x="138" y="72" width="40" height="110" rx="4" fill="none" stroke="var(--muted)" stroke-dasharray="4 3"/>
<circle cx="148" cy="96" r="8" fill="var(--c1)"/>
<text class="ft-b" x="148" y="196" text-anchor="middle">A</text>
<circle cx="168" cy="96" r="9" fill="var(--c4)"/>
<text class="ft-b" x="168" y="196" text-anchor="middle">V</text>
<rect x="182" y="78" width="22" height="38" rx="4" fill="none" stroke="var(--c5)" stroke-dasharray="3 2"/>
<text class="ft-b" x="193" y="132" text-anchor="middle">E</text>
<path d="M210,64 L232,64 L212,92 Z" fill="var(--c5)"/>
<text class="ft-b" x="222" y="110" text-anchor="middle">L</text>
<text class="ft-s" x="176" y="214" text-anchor="middle">sheath (dashed)</text>
</g>
</g>
<g>
<rect x="350" y="14" width="320" height="150" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="ft-t" x="510" y="38" text-anchor="middle">NAVEL (lateral → medial)</text>
<text class="ft-s" x="366" y="62"><tspan font-weight="700" fill="var(--ink)">N</tspan>erve: femoral, OUTSIDE the sheath</text>
<text class="ft-s" x="366" y="82"><tspan font-weight="700" fill="var(--ink)">A</tspan>rtery: lateral compartment of sheath</text>
<text class="ft-s" x="366" y="102"><tspan font-weight="700" fill="var(--ink)">V</tspan>ein: intermediate compartment</text>
<text class="ft-s" x="366" y="122"><tspan font-weight="700" fill="var(--ink)">E</tspan>mpty space: femoral canal (Cloquet node)</text>
<text class="ft-s" x="366" y="142"><tspan font-weight="700" fill="var(--ink)">L</tspan>acunar ligament (medial edge of the ring)</text>
</g>
<g>
<rect x="350" y="176" width="320" height="156" rx="12" fill="var(--paper)" stroke="var(--c2)" stroke-width="2"/>
<text class="ft-t" x="510" y="200" text-anchor="middle">Femoral RING (mouth of the canal)</text>
<rect x="455" y="226" width="110" height="64" rx="6" fill="var(--fill1)" stroke="var(--ink)"/>
<text class="ft-s" x="510" y="262" text-anchor="middle">femoral septum</text>
<text class="ft-s" x="510" y="220" text-anchor="middle">ANTERIOR: inguinal lig.</text>
<text class="ft-s" x="510" y="306" text-anchor="middle">POSTERIOR: pectineal lig.</text>
<text class="ft-s" x="448" y="262" text-anchor="end">LATERAL:</text>
<text class="ft-s" x="448" y="276" text-anchor="end">femoral vein</text>
<text class="ft-s" x="572" y="262">MEDIAL:</text>
<text class="ft-s" x="572" y="276">lacunar lig.</text>
<text class="ft-s" x="510" y="324" text-anchor="middle" fill="var(--c2)">corona mortis may cross the medial edge</text>
</g>
</svg>`

const patellaSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Why the patella tends to dislocate laterally and what holds it medially">
<style>
.pt-t{fill:var(--ink);font-size:13px;font-weight:700}
.pt-s{fill:var(--muted);font-size:11px}
.pt-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<defs>
<marker id="pt-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
<marker id="pt-ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c3)"/></marker>
</defs>
<text class="pt-t" x="170" y="20" text-anchor="middle">Right knee, anterior view</text>
<line x1="90" y1="34" x2="158" y2="150" stroke="var(--line)" stroke-width="22" stroke-linecap="round"/>
<text class="pt-s" x="70" y="60" text-anchor="end">femoral shaft</text>
<text class="pt-s" x="70" y="74" text-anchor="end">(oblique)</text>
<ellipse cx="170" cy="168" rx="26" ry="32" fill="var(--fill1)" stroke="var(--ink)" stroke-width="2"/>
<text class="pt-s" x="170" y="172" text-anchor="middle">patella</text>
<line x1="170" y1="200" x2="170" y2="256" stroke="var(--ink)" stroke-width="6"/>
<text class="pt-s" x="180" y="244">patellar lig. (vertical)</text>
<line x1="150" y1="136" x2="104" y2="56" stroke="var(--c2)" stroke-width="3" marker-end="url(#pt-ar)"/>
<text class="pt-b" x="112" y="112" text-anchor="end" fill="var(--c2)">quadriceps pull</text>
<line x1="140" y1="170" x2="92" y2="170" stroke="var(--c2)" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#pt-ar)"/>
<text class="pt-b" x="88" y="160" text-anchor="end" fill="var(--c2)">net LATERAL</text>
<text class="pt-s" x="88" y="186" text-anchor="end">lateral ←</text>
<line x1="204" y1="168" x2="262" y2="168" stroke="var(--c3)" stroke-width="3" marker-end="url(#pt-ag)"/>
<text class="pt-s" x="268" y="186">→ medial</text>
<g>
<rect x="340" y="20" width="330" height="236" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="pt-t" x="505" y="44" text-anchor="middle" fill="var(--c3)">What stops lateral dislocation</text>
<text class="pt-b" x="358" y="78">1. BONY</text>
<text class="pt-s" x="372" y="96">forward prominence of the LATERAL</text>
<text class="pt-s" x="372" y="110">femoral condyle (a wall on the lateral side)</text>
<text class="pt-b" x="358" y="142">2. LIGAMENTOUS</text>
<text class="pt-s" x="372" y="160">strong MEDIAL patellar retinaculum</text>
<text class="pt-b" x="358" y="192">3. MUSCULAR</text>
<text class="pt-s" x="372" y="210">nearly HORIZONTAL lower fibers of</text>
<text class="pt-s" x="372" y="224">vastus medialis pull it medially</text>
<text class="pt-s" x="372" y="238">as the quadriceps contracts</text>
</g>
</svg>`

export default {
  summary: [
    '**Femoral triangle:** **inguinal ligament** (base), **sartorius** (lateral), **medial border of adductor longus** (medial); floor **iliopsoas** (lateral) and **pectineus** (medial); apex continues into the **adductor canal**. Contents lateral → medial = **NAVEL**: **femoral Nerve** (outside the sheath), **Artery**, **Vein**, **Empty space** (femoral canal), **Lacunar ligament**.',
    '**Femoral sheath** = funnel of **transversalis fascia (front)** and **psoas fascia (back)** around the femoral vessels, fusing with their adventitia ~3 cm below the ligament: lateral (artery), intermediate (vein), medial = **femoral canal** (lymph **node of Cloquet**). **Femoral ring** boundaries: **inguinal lig (anterior), lacunar lig (medial), pectineal lig (posterior), femoral vein (lateral)**. **Femoral hernias** are more common in **women** (wider pelvis), present **inferolateral to the pubic tubercle**, and an aberrant obturator artery (**corona mortis**) at the medial edge can bleed if the lacunar ligament is cut.',
    '**Muscles (all femoral nerve except psoas major):** **sartorius** (ASIS → pes anserinus; flexes, abducts, laterally rotates hip; flexes knee); **iliopsoas** (chief **hip flexor**, lesser trochanter; psoas by **L1–3 ventral rami**); **pectineus** (flexes/adducts; may get an obturator twig); **quadriceps** = rectus femoris (**AIIS** + above the acetabulum; also flexes hip) and three vasti; **main knee extensor**. **Psoas abscess** (TB spine) can track to the groin and mimic a hernia or nodes.',
    '**Patella:** a sesamoid in the quadriceps tendon. The quadriceps pulls along the oblique femoral shaft while the patellar ligament is vertical, so contraction draws the patella **laterally**. Held by: **prominent lateral femoral condyle** (bone), **medial retinaculum** (ligament), **horizontal lower vastus medialis fibers** (muscle). A violent quadriceps contraction → **transverse patellar fracture** (proximal fragment pulled up). **Osgood-Schlatter**: traction apophysitis of the **tibial tuberosity** in young jumpers/runners; resolves when the growth plate ossifies.',
    '**Neurovascular:** **femoral artery** enters at the **midinguinal point** (midway ASIS–pubic symphysis): pulse, compression point, and the **second most common arterial-line site** after the radial. **Profunda femoris** (chief artery of the thigh) → **lateral and medial circumflex femoral** + **4 perforating** arteries. **Femoral nerve** (**L2–4, posterior divisions**) lies between iliacus and psoas, **lateral to the artery outside the sheath**, splits ~2.5 cm below the ligament; cutaneous = medial, intermediate, **saphenous**. **Nerve block: 1 inch below the inguinal ligament, 1 inch lateral to the artery**. **Meralgia paresthetica** = LFCN trapped under the inguinal ligament near the ASIS.',
  ],

  sections: [
    {
      id: 'cutaneous',
      title: 'Cutaneous innervation of the front of the thigh',
      nodes: [
        {
          type: 'table',
          head: ['Nerve', 'Course', 'Skin supplied'],
          rows: [
            ['**Ilioinguinal** (L1)', 'Emerges in front of the spermatic cord/round ligament through the **superficial inguinal ring**', 'Root of the penis, anterior scrotum (labia), small area of thigh below the medial inguinal ligament'],
            ['**Femoral branch of genitofemoral** (L1–2)', 'Under the inguinal ligament **into the femoral sheath**; pierces it', 'Skin over the **femoral triangle**'],
            ['**Lateral femoral cutaneous** (L2–3)', 'Deep to the inguinal ligament **2–3 cm medial to the ASIS**; anterior and posterior branches', 'Anterior and **lateral thigh**'],
            ['**Anterior cutaneous branches of femoral**', 'Intermediate (vertical to the knee) and medial femoral cutaneous nerves', 'Front and medial thigh'],
            ['**Saphenous** (femoral)', 'Continues into the leg with the great saphenous vein', 'Medial leg and foot'],
          ],
          caption: 'The front and sides of the thigh are supplied by branches of the lumbar plexus from the **first three lumbar nerves**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Meralgia paresthetica',
          items: [
            'Compression of the **lateral femoral cutaneous nerve** by the **inguinal ligament** near the ASIS → burning pain, numbness or paresthesia over the **lateral thigh**, with **no motor deficit or reflex change** (purely sensory).',
            'Seen in **obesity, diabetes, pregnancy**.',
            { text: 'Also tight belts, tool belts, low-rise jeans; distinguish from L2–3 radiculopathy by the absence of weakness.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 5, caption: 'Lateral femoral cutaneous nerve passing under the inguinal ligament near the ASIS.', identify: ['ASIS', 'Lateral femoral cutaneous nerve', 'Inguinal ligament'] },
      ],
    },

    {
      id: 'triangle',
      title: 'Femoral triangle, sheath and canal',
      nodes: [
        { type: 'svg', title: 'Femoral triangle, NAVEL and the femoral ring', svg: triangleSvg },
        {
          type: 'table',
          title: 'Femoral triangle',
          head: ['Part', 'Formed by'],
          rows: [
            ['**Superior (base)**', '**Inguinal ligament**'],
            ['**Lateral**', '**Sartorius**'],
            ['**Medial**', '**Lateral border of adductor longus**'],
            ['**Apex**', 'Where sartorius crosses adductor longus; continuous with the **adductor canal**'],
            ['**Floor**', '**Iliopsoas** (lateral), **pectineus** (medial)'],
            ['**Roof**', 'Fascia lata, **cribriform fascia**, subcutaneous tissue, skin'],
          ],
          caption: 'Best seen with the thigh **flexed, abducted and laterally rotated**. Mnemonic for the borders: "**So I May Always Love Sally**": **S**uperior inguinal ligament, **M**edial adductor **L**ongus, **L**ateral **S**artorius.',
        },
        {
          type: 'list',
          title: 'Femoral sheath',
          items: [
            'The femoral vessels drag a **funnel of transversalis fascia (front) and psoas fascia (back)** under the inguinal ligament.',
            'It **fuses with the adventitia** of the femoral artery and vein about **3 cm** below the ligament.',
            'Three compartments: **lateral** = femoral artery; **intermediate** = femoral vein; **medial (smallest)** = **femoral canal**.',
            'The **femoral nerve is NOT in the sheath**; it lies lateral to it.',
          ],
        },
        {
          type: 'list',
          title: 'Femoral canal',
          items: [
            'Conical; contains **lymphatics and the lymph node of Cloquet (Rosenmüller)**, which drains the **glans penis/clitoris**.',
            'Its upper opening, the **femoral ring**, is bounded by the **inguinal ligament (anterior)**, **crescentic edge of the lacunar ligament (medial)**, **pectineal ligament (posterior)** and **femoral vein (lateral)**.',
            'The ring is closed by extraperitoneal tissue, the **femoral septum**.',
            { text: 'Why the empty space exists: it lets the **femoral vein expand** when venous return rises (e.g., exercise).', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Femoral hernia and corona mortis',
          items: [
            'The femoral ring is a **weak point**: a viscus can enter the femoral canal, forming a **femoral hernia**.',
            'More common in **females** (wider pelvis).',
            'Appears as an often **tender mass in the femoral triangle, inferolateral to the pubic tubercle**; it may pass down through the **saphenous opening** into subcutaneous tissue.',
            'The obturator artery\'s anastomosis with the **pubic branch of the inferior epigastric** is sometimes large enough that the obturator artery arises from the inferior epigastric. If this **abnormal obturator artery runs medial to the ring** (**corona mortis**), cutting the **lacunar ligament** to free the hernia can sever it → **intra-abdominal hemorrhage**.',
            { text: 'Femoral hernias lie **below and lateral to the pubic tubercle**; inguinal hernias lie **above and medial**. The narrow, rigid ring makes femoral hernias the most likely to **incarcerate/strangulate**.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 7, caption: 'Femoral triangle boundaries.', identify: ['Inguinal ligament', 'Sartorius', 'Adductor longus'] },
        { type: 'slide', n: 9, caption: 'Femoral sheath with its three compartments.', identify: ['Femoral artery (lateral compartment)', 'Femoral vein (intermediate)', 'Femoral canal (medial)', 'Femoral nerve outside the sheath'] },
        { type: 'slide', n: 10, caption: 'Femoral canal and the boundaries of the femoral ring.', identify: ['Lacunar ligament', 'Pectineal ligament', 'Femoral vein', 'Node of Cloquet'] },
        { type: 'slide', n: 11, caption: 'Femoral hernia and the corona mortis.', identify: ['Hernia sac below the inguinal ligament', 'Abnormal obturator artery', 'Inferior epigastric artery'] },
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
            ['**Sartorius**', '**ASIS** and the notch below', 'Upper medial tibia (**pes anserinus**, in front of gracilis and semitendinosus)', 'Femoral', 'Hip **flexion, abduction, lateral rotation**; knee flexion; medial rotation of the leg'],
            ['**Iliopsoas** (psoas major + iliacus)', 'Psoas: lumbar vertebrae; iliacus: iliac fossa', '**Lesser trochanter**', 'Psoas: **ventral rami L1–3**; iliacus: **femoral**', '**Chief hip flexor**'],
            ['**Pectineus**', 'Pectineal line of the pubis', 'Line below the lesser trochanter', 'Femoral (± obturator twig)', 'Hip flexion and adduction'],
            ['**Rectus femoris**', 'Straight head: **AIIS**; reflected head: groove **above the acetabulum**', 'Base of the patella (superficial)', 'Femoral', 'Knee extension; **assists hip flexion** (crosses both joints)'],
            ['**Vastus lateralis**', 'Upper intertrochanteric line, greater trochanter, **lateral lip of linea aspera**', 'Lateral base/border of patella; expansion to the capsule', 'Femoral', 'Knee extension'],
            ['**Vastus medialis**', 'Lower intertrochanteric line, **medial lip of linea aspera**', 'Medial base/border of patella (**nearly horizontal lower fibers**)', 'Femoral', 'Knee extension; holds patella medially'],
            ['**Vastus intermedius**', 'Anterior and lateral **upper 2/3 of the femoral shaft**', 'Base of the patella', 'Femoral', 'Knee extension'],
            ['**Articularis genu**', 'Anterior femur deep to vastus intermedius', '**Suprapatellar bursa**', 'Femoral', 'Pulls the synovium up during extension so it isn\'t pinched'],
          ],
          caption: 'Each part of the quadriceps has its own femoral nerve branch. The quadriceps tendon continues as the **patellar ligament** to the tibial tuberosity; the **patellar retinacula** link the patella\'s sides to the tibia and collateral ligaments.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Psoas abscess',
          items: [
            'Classic cause: **tuberculosis of the lumbar spine (Pott disease)**.',
            'Pus tracks **inside the psoas sheath** under the inguinal ligament into the groin and proximal thigh.',
            'It can be mistaken for an **indirect inguinal hernia, a femoral hernia or enlarged inguinal nodes**.',
            { text: 'Exam clue: **psoas sign** (pain on hip extension) and a hip held flexed.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 12, caption: 'Sartorius: ASIS to the pes anserinus.', identify: ['ASIS origin', 'Pes anserinus insertion'] },
        { type: 'slide', n: 14, caption: 'Psoas abscess tracking into the groin.', identify: ['Psoas sheath', 'Groin swelling below the inguinal ligament'] },
        { type: 'slide', n: 16, caption: 'Quadriceps femoris: rectus femoris origins.', identify: ['AIIS (straight head)', 'Groove above the acetabulum (reflected head)'] },
      ],
    },

    {
      id: 'patella',
      title: 'Patella: stability and clinical problems',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the patella dislocates laterally',
          items: [
            'The patella is a **sesamoid** in the quadriceps tendon, mobile side to side.',
            'The **patellar ligament is vertical**, but the quadriceps pulls **along the oblique femoral shaft** (angled inward from the hip).',
            'The two lines meet at an angle, so contraction produces a **net lateral pull** on the patella.',
          ],
        },
        { type: 'svg', title: 'Lateral pull and the three stabilizers', svg: patellaSvg },
        {
          type: 'table',
          head: ['Condition', 'Mechanism', 'Key points'],
          rows: [
            ['**Transverse patellar fracture**', '**Violent sudden quadriceps contraction** (e.g., slipping and trying to stop a backward fall)', '**Proximal fragment pulled up** with the quadriceps tendon; distal fragment stays with the patellar ligament'],
            ['**Chondromalacia patellae ("runner\'s knee")**', 'Over-stress in running sports, a blow, or extreme flexion', 'Aching **around or deep to the patella**'],
            ['**Osgood-Schlatter disease**', 'Repetitive pull of the patellar ligament disrupts the **tibial tuberosity growth plate**', 'Young athletes (running, jumping); tender swelling at the tuberosity; **resolves when the apophysis ossifies**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Risk factors for patellar dislocation',
          beyondLecture: true,
          items: [
            'Increased **Q angle** (wider pelvis, genu valgum): typical in **adolescent females**.',
            'Weak or atrophied **vastus medialis obliquus**, a flat (hypoplastic) **lateral femoral condyle**, patella alta.',
            'Classic history: knee gives way on a twisting move; patella displaced **laterally**; medial retinaculum/MPFL torn.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Stability of the patella.', identify: ['Oblique quadriceps pull vs vertical patellar ligament', 'Prominent lateral femoral condyle', 'Horizontal vastus medialis fibers'] },
        { type: 'slide', n: 22, caption: 'Transverse patellar fracture.', identify: ['Proximal fragment pulled up by the quadriceps', 'Distal fragment attached to the patellar ligament'] },
        { type: 'slide', n: 23, caption: 'Osgood-Schlatter disease at the tibial tuberosity.', identify: ['Tibial tuberosity apophysis', 'Patellar ligament insertion'] },
      ],
    },

    {
      id: 'neurovascular',
      title: 'Femoral artery, vein and nerve',
      nodes: [
        {
          type: 'list',
          title: 'Femoral artery',
          items: [
            'Continuation of the **external iliac artery** beyond the inguinal ligament.',
            'Enters at the **midinguinal point** (midway between the **ASIS and pubic symphysis**), in the **lateral compartment** of the sheath.',
            'Leaves the sheath and descends to enter the **adductor canal deep to sartorius**.',
            'Gives **four small superficial branches** just below the ligament (superficial circumflex iliac, superficial epigastric, superficial and deep external pudendal), then the large **profunda femoris**.',
            'Second only to the **radial artery** as an **arterial line** site. The **femoral pulse** can be felt and **compressed at the midinguinal point** for proximal control of distal limb bleeding.',
          ],
        },
        {
          type: 'table',
          title: 'Profunda femoris (deep artery of the thigh)',
          head: ['Branch', 'Course', 'Divisions'],
          rows: [
            ['**Lateral circumflex femoral**', 'Laterally, deep to sartorius and rectus femoris', 'Ascending, transverse, descending'],
            ['**Medial circumflex femoral**', 'Backward between pectineus and iliopsoas, then between adductor brevis and obturator externus to the gluteal region', 'Acetabular branch; ascending, transverse, descending'],
            ['**Four perforating arteries**', 'Through the adductors', 'Supply the **adductors and hamstrings**'],
          ],
          caption: 'Profunda arises from the **lateral** side of the femoral artery and passes deep between pectineus and adductor longus. It is the **chief artery of the thigh**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Femoral head blood supply',
          beyondLecture: true,
          text: 'The **medial circumflex femoral artery** is the main supply to the **femoral head and neck** (retinacular branches). **Displaced femoral neck fractures** tear it → **avascular necrosis** of the head.',
        },
        {
          type: 'list',
          title: 'Femoral vein',
          items: [
            'Continuation of the **popliteal vein** at the lower end of the adductor canal; becomes the **external iliac vein** behind the inguinal ligament.',
            'Lies **medial to the femoral artery** in the sheath.',
            'Tributaries: **great saphenous vein**, veins with the deep branches of the femoral artery, muscular veins.',
            { text: 'Central line access: **just medial to the femoral pulse** ("NAVEL").', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Femoral nerve',
          items: [
            'Chief nerve of the extensor compartment; **lumbar plexus, posterior divisions of L2, L3, L4**.',
            'Lies in the groove **between iliacus and psoas major**; enters the triangle **deep to the inguinal ligament, lateral to the femoral artery, outside the sheath**.',
            'Divides about **2.5 cm below** the inguinal ligament.',
            '**Muscular branches** to all anterior compartment muscles **except psoas major**; **cutaneous**: medial and intermediate femoral cutaneous nerves and the **saphenous nerve**.',
            '**Femoral nerve block:** about **1 inch below the inguinal ligament** and **1 inch lateral to the femoral artery**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Femoral nerve injury',
          beyondLecture: true,
          items: [
            'Weak **knee extension** (and some hip flexion), **decreased patellar reflex (L4)**, numb anterior thigh and **medial leg** (saphenous).',
            'Causes: retroperitoneal hematoma in the iliopsoas (anticoagulation), pelvic surgery retraction, femoral catheterization.',
          ],
        },
        {
          type: 'table',
          title: 'Adductor canal (Hunter\'s canal)',
          beyondLecture: true,
          head: ['Feature', 'Details'],
          rows: [
            ['**Course**', 'From the apex of the femoral triangle to the **adductor hiatus** in adductor magnus'],
            ['**Walls**', 'Anterolateral: **vastus medialis**; posterior: **adductor longus and magnus**; roof: **sartorius**'],
            ['**Contents**', '**Femoral artery and vein**, **saphenous nerve**, nerve to vastus medialis'],
            ['**Clinical**', 'Adductor canal block (saphenous nerve) for knee surgery with less quadriceps weakness than a femoral block'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Profunda femoris and its branches.', identify: ['Lateral circumflex femoral artery', 'Medial circumflex femoral artery', 'Perforating arteries'] },
        { type: 'slide', n: 27, caption: 'Femoral nerve and its branches.', identify: ['Femoral nerve lateral to the artery', 'Muscular branches', 'Saphenous nerve'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'What forms the medial boundary of the femoral triangle?',
      choices: [
        { text: 'Sartorius', why: 'Lateral boundary.' },
        { text: 'Lateral border of adductor longus', why: 'Correct.' },
        { text: 'Pectineus', why: 'Floor.' },
        { text: 'Gracilis', why: 'No.' },
        { text: 'Inguinal ligament', why: 'Base (superior).' },
      ],
      answer: 1,
      explanation: 'Femoral triangle: inguinal ligament (superior), **adductor longus (medial)**, sartorius (lateral); floor iliopsoas and pectineus.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'From lateral to medial, the structures in the femoral triangle are:',
      choices: [
        { text: 'Artery, vein, nerve, canal', why: 'No.' },
        { text: 'Nerve, artery, vein, femoral canal', why: 'Correct: NAVEL.' },
        { text: 'Vein, artery, nerve', why: 'Reversed.' },
        { text: 'Nerve, vein, artery', why: 'No.' },
        { text: 'Canal, vein, artery, nerve', why: 'Medial to lateral.' },
      ],
      answer: 1,
      explanation: '**NAVEL**: Nerve, Artery, Vein, Empty space (canal), Lacunar ligament.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structure is NOT inside the femoral sheath?',
      choices: [
        { text: 'Femoral artery', why: 'Lateral compartment.' },
        { text: 'Femoral vein', why: 'Intermediate compartment.' },
        { text: 'Femoral nerve', why: 'Correct: it lies lateral to the sheath.' },
        { text: 'Deep inguinal lymph node', why: 'In the femoral canal.' },
        { text: 'Femoral branch of the genitofemoral nerve', why: 'It enters the sheath before piercing it.' },
      ],
      answer: 2,
      explanation: 'The **femoral nerve lies outside** the sheath. The sheath is transversalis fascia in front and psoas fascia behind.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The medial boundary of the femoral ring is the:',
      choices: [
        { text: 'Femoral vein', why: 'Lateral.' },
        { text: 'Lacunar ligament', why: 'Correct.' },
        { text: 'Pectineal ligament', why: 'Posterior.' },
        { text: 'Inguinal ligament', why: 'Anterior.' },
        { text: 'Adductor longus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ring: **anterior** inguinal lig, **medial** lacunar lig, **posterior** pectineal lig, **lateral** femoral vein.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What does the femoral canal normally contain?',
      choices: [
        { text: 'The femoral artery', why: 'Lateral compartment.' },
        { text: 'Lymphatics and the node of Cloquet', why: 'Correct.' },
        { text: 'The femoral nerve', why: 'Outside the sheath.' },
        { text: 'The great saphenous vein', why: 'Enters the femoral vein.' },
        { text: 'The obturator artery', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The canal holds lymphatics and the **node of Cloquet (Rosenmüller)**, which drains the glans.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The term "corona mortis" refers to:',
      choices: [
        { text: 'A ring of femoral nerve branches', why: 'No.' },
        { text: 'An abnormal obturator artery running medial to the femoral ring, at risk when the lacunar ligament is cut', why: 'Correct.' },
        { text: 'The femoral septum', why: 'No.' },
        { text: 'A venous ring around the saphenous opening', why: 'No.' },
        { text: 'The tendinous arch of the psoas', why: 'No.' },
      ],
      answer: 1,
      explanation: 'An enlarged obturator–inferior epigastric anastomosis; if it lies **medial to the ring**, cutting the lacunar ligament can cause **hemorrhage**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which muscle of the anterior thigh compartment is NOT supplied by the femoral nerve?',
      choices: [
        { text: 'Sartorius', why: 'Femoral.' },
        { text: 'Iliacus', why: 'Femoral, in the iliac fossa.' },
        { text: 'Psoas major', why: 'Correct: ventral rami of L1–3.' },
        { text: 'Vastus medialis', why: 'Femoral.' },
        { text: 'Rectus femoris', why: 'Femoral.' },
      ],
      answer: 2,
      explanation: '**Psoas major** is supplied directly by the **ventral rami of L1–3**; the femoral nerve supplies the rest.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The straight head of rectus femoris arises from the:',
      choices: [
        { text: 'ASIS', why: 'Sartorius.' },
        { text: 'AIIS', why: 'Correct.' },
        { text: 'Lesser trochanter', why: 'Iliopsoas insertion.' },
        { text: 'Linea aspera', why: 'Vasti.' },
        { text: 'Pubic tubercle', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Rectus femoris: straight head **AIIS**, reflected head from the groove **above the acetabulum**. It crosses both hip and knee.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which factor helps prevent lateral dislocation of the patella?',
      choices: [
        { text: 'Weak vastus medialis', why: 'Promotes dislocation.' },
        { text: 'Forward prominence of the lateral femoral condyle', why: 'Correct (bony factor).' },
        { text: 'Lateral patellar retinaculum', why: 'The medial retinaculum is the stabilizer.' },
        { text: 'Oblique pull of the quadriceps', why: 'Causes the lateral tendency.' },
        { text: 'Vertical vastus lateralis fibers', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Stabilizers: **lateral condyle prominence** (bone), **medial retinaculum** (ligament), **horizontal lower vastus medialis fibers** (muscle).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The femoral artery enters the thigh at which surface landmark?',
      choices: [
        { text: 'Midpoint of the inguinal ligament', why: 'Close, but the lecture landmark is the midinguinal point.' },
        { text: 'Midinguinal point, midway between the ASIS and the pubic symphysis', why: 'Correct.' },
        { text: '2–3 cm medial to the ASIS', why: 'Lateral femoral cutaneous nerve.' },
        { text: 'Pubic tubercle', why: 'Too medial.' },
        { text: 'Saphenous opening', why: 'Below and medial.' },
      ],
      answer: 1,
      explanation: '**Midinguinal point** = midway ASIS ↔ **pubic symphysis**: palpate and compress the femoral pulse here.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which nerve roots form the femoral nerve?',
      choices: [
        { text: 'L1–L2', why: 'Too high.' },
        { text: 'L2–L4, posterior divisions', why: 'Correct.' },
        { text: 'L2–L4, anterior divisions', why: 'Obturator nerve.' },
        { text: 'L4–S3', why: 'Sciatic.' },
        { text: 'L5–S1', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Femoral = **posterior divisions of L2–4**. (Obturator = anterior divisions of L2–4.)',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What is the function of the articularis genu?',
      choices: [
        { text: 'Flexes the knee', why: 'No.' },
        { text: 'Pulls the suprapatellar bursa upward during knee extension so the synovium isn\'t pinched', why: 'Correct.' },
        { text: 'Rotates the tibia', why: 'No.' },
        { text: 'Stabilizes the patella medially', why: 'Vastus medialis.' },
        { text: 'Flexes the hip', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Articularis genu (deep to vastus intermedius) → **suprapatellar bursa**; it retracts the synovium in extension.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 31-year-old woman at 34 weeks\' gestation has burning pain and numbness over the anterolateral thigh. Strength, reflexes and the femoral pulse are normal. What is the most likely diagnosis?',
      choices: [
        { text: 'L4 radiculopathy', why: 'Would change the patellar reflex/strength.' },
        { text: 'Meralgia paresthetica (lateral femoral cutaneous nerve entrapment)', why: 'Correct.' },
        { text: 'Femoral nerve injury', why: 'Would weaken knee extension.' },
        { text: 'Obturator nerve injury', why: 'Medial thigh.' },
        { text: 'Femoral hernia', why: 'Groin mass.' },
      ],
      answer: 1,
      explanation: 'LFCN trapped under the inguinal ligament near the ASIS → **purely sensory** lateral thigh symptoms; common in **pregnancy, obesity, diabetes**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 72-year-old woman has a tender, irreducible lump in the groin below and lateral to the pubic tubercle, with nausea and vomiting. During surgery, the surgeon prepares to incise the lacunar ligament to free the sac. Which vessel is at risk?',
      choices: [
        { text: 'Femoral artery', why: 'Lateral.' },
        { text: 'Aberrant obturator artery (corona mortis)', why: 'Correct.' },
        { text: 'Great saphenous vein', why: 'Not at the lacunar ligament.' },
        { text: 'Profunda femoris', why: 'Distal.' },
        { text: 'Superficial epigastric artery', why: 'Superficial.' },
      ],
      answer: 1,
      explanation: 'An abnormal obturator artery from the inferior epigastric that runs **medial to the femoral ring** can be cut → **intra-abdominal hemorrhage**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 28-year-old man from an area with endemic tuberculosis has low back pain, night sweats and a soft swelling in the right groin below the inguinal ligament. He holds his hip slightly flexed. What is the most likely explanation?',
      choices: [
        { text: 'Indirect inguinal hernia', why: 'Above the ligament; no systemic symptoms.' },
        { text: 'Psoas abscess from tuberculous spondylitis tracking along the psoas sheath', why: 'Correct.' },
        { text: 'Femoral artery aneurysm', why: 'Pulsatile.' },
        { text: 'Meralgia paresthetica', why: 'Sensory only.' },
        { text: 'Varicose great saphenous vein', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Pott disease** → pus inside the psoas fascia → groin/proximal thigh swelling, mimicking hernia or lymphadenopathy.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 13-year-old basketball player has 2 months of pain and a tender bony bump just below the patella, worse with jumping. X-ray shows fragmentation of the tibial tuberosity. What is the diagnosis and prognosis?',
      choices: [
        { text: 'Patellar fracture; surgery required', why: 'No.' },
        { text: 'Osgood-Schlatter disease; symptoms usually resolve when the growth plate ossifies', why: 'Correct.' },
        { text: 'Chondromalacia patellae', why: 'Pain behind the patella.' },
        { text: 'Lateral patellar dislocation', why: 'No.' },
        { text: 'Osteosarcoma', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Traction on the **tibial tuberosity apophysis** by the patellar ligament; self-limited after ossification.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 16-year-old female dancer felt her right kneecap "pop out" laterally during a pivot. She has an increased Q angle and a thin vastus medialis. Which structure most likely tore, and which muscle should rehab strengthen?',
      choices: [
        { text: 'Lateral retinaculum; vastus lateralis', why: 'Opposite.' },
        { text: 'Medial patellar retinaculum; the horizontal lower fibers of vastus medialis', why: 'Correct.' },
        { text: 'ACL; hamstrings', why: 'Not this mechanism.' },
        { text: 'Patellar ligament; rectus femoris', why: 'No.' },
        { text: 'IT band; TFL', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lateral pull of the oblique quadriceps; the **medial retinaculum** tears and **vastus medialis** (horizontal fibers) is the dynamic medial stabilizer.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old slips on ice and, trying not to fall backward, feels a snap at the knee and can\'t extend it. X-ray shows a transverse patellar fracture with the fragments widely separated. Why are they separated?',
      choices: [
        { text: 'The hamstrings pull both fragments downward', why: 'No.' },
        { text: 'The quadriceps pulls the proximal fragment up while the patellar ligament holds the distal fragment', why: 'Correct.' },
        { text: 'The IT band rotates them', why: 'No.' },
        { text: 'Gravity alone', why: 'No.' },
        { text: 'The sartorius pulls the distal fragment medially', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Violent quadriceps contraction → transverse fracture; **proximal fragment pulled superiorly**, distal fragment stays with the patellar ligament.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An anesthesiologist plans a femoral nerve block for knee surgery. With the femoral pulse palpated below the inguinal ligament, where should the needle go?',
      choices: [
        { text: '1 inch medial to the femoral artery', why: 'That is the femoral vein.' },
        { text: 'About 1 inch below the inguinal ligament and about 1 inch lateral to the femoral artery', why: 'Correct.' },
        { text: 'Directly into the femoral canal', why: 'Medial.' },
        { text: '2–3 cm medial to the ASIS above the ligament', why: 'LFCN region, above the ligament.' },
        { text: 'At the pubic tubercle', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Femoral nerve: **lateral to the artery, outside the sheath**. Block ~1 inch below the ligament, ~1 inch lateral to the artery.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 70-year-old on warfarin develops a large right retroperitoneal (iliopsoas) hematoma. He now cannot extend the right knee against gravity and has numbness of the anterior thigh and medial leg. The patellar reflex is absent. Which nerve is compressed?',
      choices: [
        { text: 'Obturator', why: 'Adductors/medial thigh.' },
        { text: 'Femoral', why: 'Correct.' },
        { text: 'Sciatic', why: 'Posterior thigh and below the knee.' },
        { text: 'Lateral femoral cutaneous', why: 'Sensory only.' },
        { text: 'Genitofemoral', why: 'Groin sensation, cremaster.' },
      ],
      answer: 1,
      explanation: 'The femoral nerve runs **between iliacus and psoas**: a hematoma there compresses it → weak quadriceps, lost patellar reflex, numb anterior thigh and medial leg (saphenous).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A trauma patient has brisk bleeding from a deep laceration of the distal thigh. Where can proximal pressure be applied to control arterial inflow?',
      choices: [
        { text: 'Over the femoral artery at the midinguinal point', why: 'Correct.' },
        { text: 'Over the pubic tubercle', why: 'Too medial.' },
        { text: 'At the ASIS', why: 'Too lateral.' },
        { text: 'Over the popliteal fossa', why: 'Distal to a thigh wound.' },
        { text: 'Over the saphenous opening', why: 'Venous; not the artery.' },
      ],
      answer: 0,
      explanation: 'The femoral pulse can be **felt and compressed at the midinguinal point** (midway ASIS–pubic symphysis) for proximal control.',
      omm: false,
    },
    {
      id: 'c10',
      stem:
        'A 79-year-old woman falls and has a displaced subcapital femoral neck fracture. The orthopedist recommends hip replacement rather than fixation because of the risk of avascular necrosis. Which artery\'s branches are most likely disrupted?',
      choices: [
        { text: 'Lateral circumflex femoral', why: 'Contributes less to the head.' },
        { text: 'Medial circumflex femoral', why: 'Correct.' },
        { text: 'Superficial epigastric', why: 'No.' },
        { text: 'Third perforating', why: 'No.' },
        { text: 'Obturator only', why: 'Artery of the ligamentum teres contributes little in adults.' },
      ],
      answer: 1,
      explanation: 'The **medial circumflex femoral** (from profunda femoris) supplies most of the femoral head through retinacular branches; displaced neck fractures tear them → **AVN**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
