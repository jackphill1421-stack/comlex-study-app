// Source: ANATOMY/01_LowerLimbOrganization (with voiceover) (1).pptx — Kamal Abouzaid, MD, PhD (23 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const veinsSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Superficial veins and lymphatics of the lower limb and where they drain">
<style>
.lv-t{fill:var(--ink);font-size:13px;font-weight:700}
.lv-s{fill:var(--muted);font-size:11px}
.lv-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<defs>
<marker id="lv-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker>
</defs>
<g>
<rect x="10" y="10" width="320" height="310" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="lv-t" x="170" y="34" text-anchor="middle" fill="var(--c3)">GREAT saphenous vein (medial)</text>
<rect x="40" y="52" width="260" height="30" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lv-s" x="170" y="72" text-anchor="middle">MEDIAL end of the dorsal venous arch</text>
<line x1="170" y1="82" x2="170" y2="96" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="40" y="98" width="260" height="30" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lv-s" x="170" y="118" text-anchor="middle">ANTERIOR to the medial malleolus</text>
<line x1="170" y1="128" x2="170" y2="142" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="40" y="144" width="260" height="30" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lv-s" x="170" y="164" text-anchor="middle">medial leg → BEHIND the knee (medially)</text>
<line x1="170" y1="174" x2="170" y2="188" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="40" y="190" width="260" height="44" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lv-s" x="170" y="208" text-anchor="middle">thigh → SAPHENOUS OPENING; pierces the</text>
<text class="lv-s" x="170" y="224" text-anchor="middle">cribriform fascia (4 named tributaries)</text>
<line x1="170" y1="234" x2="170" y2="248" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="40" y="250" width="260" height="30" rx="6" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lv-b" x="170" y="270" text-anchor="middle">→ FEMORAL vein</text>
<text class="lv-s" x="170" y="304" text-anchor="middle">Lymph alongside → VERTICAL superficial inguinal nodes</text>
</g>
<g>
<rect x="350" y="10" width="320" height="310" rx="12" fill="var(--paper)" stroke="var(--c6)" stroke-width="2"/>
<text class="lv-t" x="510" y="34" text-anchor="middle" fill="var(--c6)">SMALL saphenous vein (lateral)</text>
<rect x="380" y="52" width="260" height="30" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lv-s" x="510" y="72" text-anchor="middle">LATERAL end of the dorsal venous arch</text>
<line x1="510" y1="82" x2="510" y2="96" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="380" y="98" width="260" height="30" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lv-s" x="510" y="118" text-anchor="middle">POSTERIOR to the lateral malleolus</text>
<line x1="510" y1="128" x2="510" y2="142" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="380" y="144" width="260" height="30" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lv-s" x="510" y="164" text-anchor="middle">lateral border of the calcaneal tendon</text>
<line x1="510" y1="174" x2="510" y2="188" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="380" y="190" width="260" height="44" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lv-s" x="510" y="208" text-anchor="middle">to midline; pierces deep (popliteal) fascia;</text>
<text class="lv-s" x="510" y="224" text-anchor="middle">between the heads of gastrocnemius</text>
<line x1="510" y1="234" x2="510" y2="248" stroke="var(--muted)" stroke-width="2" marker-end="url(#lv-ar)"/>
<rect x="380" y="250" width="260" height="30" rx="6" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lv-b" x="510" y="270" text-anchor="middle">→ POPLITEAL vein</text>
<text class="lv-s" x="510" y="304" text-anchor="middle">Lymph alongside → POPLITEAL nodes</text>
</g>
</svg>`

const compartmentsSvg = `
<svg viewBox="0 0 680 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fascial compartments of the thigh and leg in cross-section">
<style>
.cp-t{fill:var(--ink);font-size:13px;font-weight:700}
.cp-s{fill:var(--muted);font-size:10.5px}
.cp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cp-bone{fill:var(--paper);stroke:var(--ink);stroke-width:2}
</style>
<g>
<text class="cp-t" x="170" y="20" text-anchor="middle">THIGH (right, from above)</text>
<text class="cp-s" x="170" y="36" text-anchor="middle">anterior ↑ · lateral ←</text>
<path d="M64,190 A110,110 0 1 1 270,200 L170,170 Z" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<path d="M64,190 A110,110 0 0 0 190,278 L170,170 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<path d="M190,278 A110,110 0 0 0 270,200 L170,170 Z" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<circle class="cp-bone" cx="170" cy="170" r="20"/>
<text class="cp-s" x="170" y="174" text-anchor="middle">femur</text>
<line x1="64" y1="190" x2="150" y2="174" stroke="var(--ink)" stroke-width="3.5"/>
<line x1="270" y1="200" x2="188" y2="176" stroke="var(--ink)" stroke-width="2.5"/>
<line x1="190" y1="278" x2="176" y2="190" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text class="cp-b" x="170" y="112" text-anchor="middle">ANTERIOR</text>
<text class="cp-s" x="170" y="126" text-anchor="middle">extensors · femoral n.</text>
<text class="cp-b" x="108" y="232" text-anchor="middle">POSTERIOR</text>
<text class="cp-s" x="108" y="246" text-anchor="middle">flexors · sciatic n.</text>
<text class="cp-b" x="248" y="226" text-anchor="middle">MEDIAL</text>
<text class="cp-s" x="248" y="240" text-anchor="middle">adductors</text>
<text class="cp-s" x="248" y="254" text-anchor="middle">obturator n.</text>
</g>
<g>
<text class="cp-t" x="520" y="20" text-anchor="middle">LEG (right, from above)</text>
<text class="cp-s" x="520" y="36" text-anchor="middle">anterior ↑ · lateral ←</text>
<path d="M520,70 A100,100 0 0 0 424,150 L470,160 L540,150 Z" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<path d="M424,150 A100,100 0 0 0 432,210 L470,160 Z" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<path d="M432,210 A100,100 0 0 0 616,186 L540,150 L470,160 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<path d="M520,70 A100,100 0 0 1 616,186 L540,150 Z" fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"/>
<circle class="cp-bone" cx="548" cy="140" r="22"/>
<text class="cp-s" x="548" y="144" text-anchor="middle">tibia</text>
<circle class="cp-bone" cx="466" cy="162" r="10"/>
<text class="cp-s" x="466" y="186" text-anchor="middle">fibula</text>
<line x1="476" y1="160" x2="528" y2="150" stroke="var(--ink)" stroke-width="2.5"/>
<text class="cp-b" x="486" y="112" text-anchor="middle">ANTERIOR</text>
<text class="cp-s" x="486" y="126" text-anchor="middle">extensors</text>
<text class="cp-b" x="420" y="246" text-anchor="end">LATERAL</text>
<text class="cp-s" x="420" y="260" text-anchor="end">fibularis</text>
<line x1="422" y1="244" x2="434" y2="190" stroke="var(--line)"/>
<text class="cp-b" x="540" y="232" text-anchor="middle">POSTERIOR</text>
<text class="cp-s" x="540" y="246" text-anchor="middle">flexors</text>
<text class="cp-s" x="600" y="110" text-anchor="start">subcutaneous</text>
<text class="cp-s" x="600" y="124" text-anchor="start">medial tibia</text>
<text class="cp-s" x="10" y="306">Thigh: THICK line = lateral septum (thickest; IT tract → lateral linea aspera); medium line = medial septum</text>
<text class="cp-s" x="10" y="322">(medial linea aspera); dashed = posterior septum (poorly defined).</text>
<text class="cp-s" x="10" y="340">Leg: anterior + posterior intermuscular septa attach to the fibula; the interosseous membrane completes the three compartments.</text>
</g>
</svg>`

export default {
  summary: [
    '**Lower vs upper limb:** same basic plan, but the lower limb is built for **weight bearing, locomotion and balance**: it gains **stability at the cost of mobility**. During development the **lower limb bud rotates MEDIALLY 90°** (the upper limb rotates laterally), so the **preaxial (tibial) border faces medially** and the **extensor surface faces anteriorly**. That torsion is why lower-limb **dermatomes spiral**. Antigravity muscles are large: **gluteus maximus** (hip extension), **quadriceps** (knee extension), **gastrocnemius/soleus** (plantarflexion).',
    '**Superficial veins:** the **great saphenous vein** starts at the **medial** dorsal venous arch, passes **anterior to the medial malleolus**, up the medial leg and behind the knee, and enters the **femoral vein** through the **saphenous opening** (cribriform fascia). The **small saphenous vein** starts **laterally**, passes **posterior to the lateral malleolus**, along the calcaneal tendon, between the gastrocnemius heads, into the **popliteal vein**.',
    '**Perforating veins** run **superficial → deep only** (valves) and pass **obliquely** through deep fascia so muscle contraction squeezes them shut. **Incompetent perforator valves → varicose veins** (usually the great saphenous system; may cause secondary saphenofemoral valve failure; stagnation → thrombophlebitis). **Musculovenous pump**: contracting muscles inside unyielding deep fascia squeeze deep veins toward the heart; immobility or prolonged anesthesia with muscle relaxants → **DVT** risk.',
    '**Lymph:** superficial vessels follow the **great saphenous** to the **vertical superficial inguinal nodes**; the **lateral foot and posterolateral calf** follow the **small saphenous** to the **popliteal nodes**. Superficial inguinal nodes are **T-shaped**: horizontal lateral (buttock, flank, back below the waist), horizontal medial (**abdominal wall below the umbilicus, external genitalia except testes, lower vagina, lower anal canal**), vertical (most of the limb) → **external iliac** nodes. **Deep inguinal** nodes (3–4) lie **medial to the femoral vein**, one in the femoral canal; they also drain the **glans**.',
    '**Fascia:** the **fascia lata** stockings the thigh; the **iliotibial tract** (iliac tubercle → **Gerdy\'s tubercle**) is the shared insertion of **TFL and gluteus maximus**. The **saphenous opening** sits **~4 cm inferolateral to the pubic tubercle**, edged by the **falciform margin** and covered by **cribriform fascia**. **Three septa → three thigh compartments** (anterior, medial, posterior; the lateral septum is thickest). In the leg, **two septa + the interosseous membrane → anterior, lateral, posterior** compartments.',
  ],

  sections: [
    {
      id: 'overview',
      title: 'Conceptual overview',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the leg is "inside-out" compared with the arm',
          items: [
            'Both limb buds start with the same orientation: flexor surface ventral, preaxial border cranial.',
            'The **upper limb rotates laterally 90°**: thumb (preaxial, radial) border ends up **lateral** and extensors **posterior**.',
            'The **lower limb rotates medially 90°**: big toe (preaxial, tibial) border ends up **medial** and extensors **anterior**. That is why the knee extensors (quadriceps) are in front while the elbow extensor (triceps) is behind.',
            'The same twist **spirals the dermatomes** around the leg.',
          ],
        },
        {
          type: 'list',
          items: [
            'Lower limb: **weight support, locomotion, balance**. It attains **stability at the cost of some mobility**.',
            '**Antigravity muscles** are especially well developed: **gluteus maximus** (hip extensor), **quadriceps femoris** (knee extensor), **gastrocnemius and soleus** (ankle plantarflexors).',
            '**Action from above vs below:** with the foot off the ground, the insertion moves. With the foot planted, the muscles act **from below** (origin moves toward insertion), e.g., **rising from a chair**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Limb rotation during development: the lower limb rotates medially.', identify: ['Upper limb: lateral rotation, preaxial border lateral', 'Lower limb: medial rotation, preaxial (tibial) border medial'] },
      ],
    },

    {
      id: 'dermatomes',
      title: 'Dermatomes and cutaneous supply',
      nodes: [
        {
          type: 'list',
          items: [
            'Dermatomes are **distorted by limb lengthening and medial torsion** during development.',
            'Adjacent dermatomes **overlap**, except at the **axial line**, where dermatomes from **discontinuous** spinal levels meet (no overlap there).',
            'Four **superficial branches of the femoral artery** (each with a matching vein draining into the great saphenous): **superficial circumflex iliac**, **superficial epigastric**, **superficial external pudendal**, **deep external pudendal**.',
          ],
        },
        {
          type: 'table',
          title: 'High-yield lower-limb dermatomes',
          beyondLecture: true,
          head: ['Level', 'Key area', 'Paired reflex/motor'],
          rows: [
            ['**L1**', 'Inguinal region', '—'],
            ['**L3**', 'Anterior thigh down to the medial knee', 'Hip flexion/knee extension'],
            ['**L4**', '**Medial leg and medial malleolus**', '**Patellar reflex (L4)**; ankle dorsiflexion'],
            ['**L5**', '**Dorsum of the foot, big toe**, lateral leg', '**Big-toe extension (EHL)**; no reliable reflex'],
            ['**S1**', '**Lateral foot, little toe, sole**', '**Achilles reflex (S1)**; plantarflexion/eversion'],
            ['**S2**', 'Posterior thigh and calf strip', '—'],
            ['**S3–S5**', 'Perineum (saddle)', 'Anal wink; cauda equina'],
          ],
          caption: 'Classic boards links: L4 disc (L3–4) → medial leg; L5 (L4–5 disc) → big toe/dorsum; S1 (L5–S1 disc) → lateral foot, absent ankle jerk.',
        },
        { type: 'slide', n: 6, caption: 'Dermatomes of the lower limb, showing the developmental twist and the axial line.', identify: ['L4 on the medial leg', 'L5 on the dorsum of the foot', 'S1 on the lateral foot', 'Axial line on the posterior thigh'] },
      ],
    },

    {
      id: 'veins',
      title: 'Venous drainage',
      nodes: [
        { type: 'svg', title: 'Superficial veins and where they go', svg: veinsSvg },
        {
          type: 'list',
          title: 'Deep and perforating veins',
          items: [
            '**Deep veins** accompany all major arteries as paired **venae comitantes** in a **shared vascular sheath**; the artery\'s pulsation helps push venous blood.',
            '**Perforating veins** pierce the deep fascia to connect superficial and deep veins. **Valves allow flow only superficial → deep.**',
            'They cross the deep fascia **obliquely**, so when muscles contract and pressure rises inside the fascia, the perforators are **compressed shut**, stopping backflow to the surface.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The musculovenous pump and why varicose veins form',
          items: [
            'Contracting muscle bellies **expand outward**, but the deep fascia limits them, so they **squeeze the deep veins**. Valves let blood go only **toward the heart**.',
            'If **perforator valves fail**, each contraction drives deep venous blood **outward** into the superficial system at high pressure.',
            'The superficial veins (usually the **great saphenous** and tributaries) **dilate**, their own valve cusps no longer meet, and the saphenofemoral valve may fail **secondarily** → **varicose veins**.',
            'Stagnant blood predisposes to **thrombosis and thrombophlebitis**.',
            'The pump explains **DVT** risk: when muscles don\'t contract (long immobility, **prolonged general anesthesia with muscle relaxants**), deep venous blood pools and clots.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Saphenous clinical pearls',
          beyondLecture: true,
          items: [
            'The **great saphenous vein** is the classic **CABG graft** and the site of a **venous cutdown anterior to the medial malleolus**.',
            'The **saphenous nerve** runs with the great saphenous vein in the leg; it can be injured during harvest or cutdown → numbness of the **medial leg and foot**.',
            '**DVT** (Virchow triad: stasis, endothelial injury, hypercoagulability) can embolize to the lungs; calf pain, unilateral swelling.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Great saphenous vein: from the medial dorsal arch to the saphenous opening.', identify: ['Medial end of the dorsal venous arch', 'Anterior to the medial malleolus', 'Saphenous opening'] },
        { type: 'slide', n: 9, caption: 'Small saphenous vein: from the lateral dorsal arch to the popliteal vein.', identify: ['Posterior to the lateral malleolus', 'Between the heads of gastrocnemius', 'Junction with the popliteal vein'] },
        { type: 'slide', n: 11, caption: 'Perforating veins connect superficial to deep.', identify: ['Oblique course through deep fascia', 'One-way valves'] },
        { type: 'slide', n: 12, caption: 'Varicose veins from incompetent valves.', identify: ['Dilated great saphenous tributaries', 'Valve cusps that no longer close'] },
      ],
    },

    {
      id: 'lymph',
      title: 'Lymphatic drainage',
      nodes: [
        {
          type: 'table',
          title: 'Superficial inguinal nodes (T-shaped)',
          head: ['Group', 'Position', 'Receives lymph from'],
          rows: [
            ['**Horizontal, lateral**', 'Just below the lateral inguinal ligament', '**Buttock, flank, back below the waist**'],
            ['**Horizontal, medial**', 'Just below the medial inguinal ligament', '**Anterior abdominal wall below the umbilicus, external genitalia (not testes), lower vagina, lower anal canal**'],
            ['**Vertical**', 'Along the end of the great saphenous vein', '**Most of the superficial lymphatics of the lower limb**'],
          ],
          caption: 'Efferents → mainly the **external iliac** nodes (passing through the cribriform fascia).',
        },
        {
          type: 'list',
          items: [
            'Lymph vessels **follow the veins**: medial foot, most of the leg and thigh → with the **great saphenous** → vertical superficial inguinal nodes.',
            '**Lateral foot and posterolateral calf** → with the **small saphenous** → **popliteal nodes**.',
            '**Deep inguinal nodes** (3–4) lie **medial to the femoral vein**, one or two in the **femoral canal**. They receive deep lymphatics with the deep veins and the **glans penis/clitoris**, and drain to the **external iliac** nodes.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Enlarged inguinal node? Search here',
          items: [
            'Check the whole territory: **foot and leg**, **gluteal region and lower back**, **lower abdominal wall**, **external genitalia** (scrotal skin, vulva), **lower vagina**, **anal canal below the pectinate line**.',
            '**Testes are NOT included**: they drain to the **para-aortic (lumbar) nodes** because they descended from the abdomen.',
            'A **heel blister on the lateral foot** that drains to **popliteal** nodes may skip the groin.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Superficial lymphatics and inguinal node groups.', identify: ['Horizontal (lateral and medial) groups', 'Vertical group along the great saphenous vein', 'Popliteal nodes'] },
      ],
    },

    {
      id: 'fascia',
      title: 'Deep fascia, special openings and compartments',
      nodes: [
        {
          type: 'list',
          title: 'Fascia lata',
          items: [
            'Tough sheath enclosing the thigh **like a stocking**.',
            'Attached above: **inguinal ligament, pubic tubercle and body** (front); **iliac crest** (side; splits around **TFL** and **gluteus maximus**); **sacrum and sacrotuberous ligament** (back); **ischiopubic ramus** (medial).',
            'Attached below to bony prominences around the knee; posteriorly it becomes the strong **popliteal fascia**.',
            'Because it attaches to the inguinal ligament, **hip extension tenses the lower abdominal wall**. To relax the abdomen for palpation, **flex the patient\'s hips**.',
          ],
        },
        {
          type: 'table',
          head: ['Specialization', 'Details'],
          rows: [
            ['**Iliotibial tract (IT band)**', 'Lateral thickening from the **tubercle of the iliac crest** to the **lateral tibial (Gerdy\'s) tubercle**; the shared aponeurotic insertion of **TFL and gluteus maximus**'],
            ['**Saphenous opening**', 'Gap below the medial inguinal ligament, **~4 cm inferolateral to the pubic tubercle**; smooth medial margin, sharp **falciform margin** superior/lateral/inferior; covered by **cribriform fascia** (pierced by the great saphenous vein and lymphatics: "sieve-like")'],
            ['**Popliteal fascia**', 'Continuous with the fascia lata above and crural fascia below; protects neurovascular structures in the popliteal fossa; pierced by the **small saphenous vein** and cutaneous nerves'],
            ['**Crural fascia (leg)**', 'Attached to the **anterior and medial tibial borders**; thickened into **retinacula** (extensor, flexor, fibular) that stop tendons **bowstringing** at the ankle'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a femoral hernia stays small',
          items: [
            'The **membranous layer of superficial abdominal fascia (Scarpa\'s)** continues into the thigh and **fuses with the fascia lata** along a line from the pubic tubercle laterally, just below the inguinal ligament (at the hip flexure crease).',
            'The saphenous opening lies **below** that line, so a femoral hernia coming through it can **never get deep to Scarpa\'s fascia**.',
            'It emerges into ordinary subcutaneous fat and **does not become very large**.',
            { text: 'The same fusion line stops **extravasated urine** (ruptured spongy urethra) deep to the membranous layer from spreading into the thigh.', beyondLecture: true },
          ],
        },
        { type: 'svg', title: 'Compartments of the thigh and leg', svg: compartmentsSvg, caption: 'Compartment nerves are added from standard anatomy (the slides name the compartments and septa).' },
        {
          type: 'table',
          title: 'Thigh septa',
          head: ['Septum', 'Attachment', 'Separates'],
          rows: [
            ['**Lateral** (thickest)', 'IT tract → **lateral lip of the linea aspera**', 'Anterior (extensor) from posterior (flexor)'],
            ['**Medial**', '**Medial lip of the linea aspera**', 'Anterior (extensor) from medial (adductor)'],
            ['**Posterior** (poorly defined)', '—', 'Medial (adductor) from posterior (flexor)'],
          ],
        },
        {
          type: 'table',
          title: 'Compartments and their nerves',
          beyondLecture: true,
          head: ['Compartment', 'Main action', 'Nerve'],
          rows: [
            ['Thigh: anterior', 'Knee extension, hip flexion', '**Femoral**'],
            ['Thigh: medial', 'Hip adduction', '**Obturator**'],
            ['Thigh: posterior', 'Hip extension, knee flexion', '**Sciatic (tibial part)**; short head of biceps: common fibular'],
            ['Leg: anterior', 'Dorsiflexion, toe extension', '**Deep fibular (peroneal)**'],
            ['Leg: lateral', 'Eversion', '**Superficial fibular**'],
            ['Leg: posterior', 'Plantarflexion, toe flexion, inversion', '**Tibial**'],
          ],
          caption: 'Muscles of each compartment share function and innervation (lecture). **Anterior compartment syndrome** of the leg (e.g., after tibial fracture) is the classic case: pain out of proportion, pain on passive stretch, then foot drop and first web-space numbness (deep fibular).',
        },
        { type: 'slide', n: 16, caption: 'Fascia lata and its attachments.', identify: ['Inguinal ligament attachment', 'Splitting around TFL and gluteus maximus', 'Popliteal fascia'] },
        { type: 'slide', n: 18, caption: 'Saphenous opening with its falciform margin and cribriform fascia.', identify: ['Falciform margin', 'Great saphenous vein entering the femoral vein', 'Cribriform fascia'] },
        { type: 'slide', n: 20, caption: 'Intermuscular septa and the three thigh compartments.', identify: ['Lateral intermuscular septum', 'Medial intermuscular septum', 'Anterior, medial and posterior compartments'] },
        { type: 'slide', n: 23, caption: 'Leg compartments: anterior, lateral (fibular) and posterior.', identify: ['Anterior and posterior intermuscular septa', 'Interosseous membrane', 'Three compartments'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'During development, the lower limb bud rotates:',
      choices: [
        { text: 'Laterally 90°, placing the preaxial border laterally', why: 'That is the upper limb.' },
        { text: 'Medially 90°, placing the preaxial (tibial) border medially and the extensor surface anteriorly', why: 'Correct.' },
        { text: 'Medially 180°', why: 'No.' },
        { text: 'Not at all', why: 'It rotates.' },
        { text: 'Laterally 45°', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lower limb: **medial 90°** → big-toe (tibial) side medial, extensors in front. Upper limb: lateral 90°.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The great saphenous vein passes in which relation to the medial malleolus?',
      choices: [
        { text: 'Posterior', why: 'The small saphenous is posterior to the lateral malleolus.' },
        { text: 'Anterior', why: 'Correct.' },
        { text: 'Inferior', why: 'No.' },
        { text: 'Deep to the flexor retinaculum', why: 'That is the tibial nerve/posterior tibial vessels.' },
        { text: 'It doesn\'t pass the medial malleolus', why: 'It does.' },
      ],
      answer: 1,
      explanation: 'GSV: medial dorsal arch → **anterior to the medial malleolus** → medial leg → behind the knee → saphenous opening → femoral vein.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The small saphenous vein usually terminates in the:',
      choices: [
        { text: 'Femoral vein', why: 'GSV.' },
        { text: 'Popliteal vein', why: 'Correct.' },
        { text: 'Great saphenous vein at the ankle', why: 'No.' },
        { text: 'Anterior tibial vein', why: 'No.' },
        { text: 'External iliac vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'SSV: lateral arch → behind the lateral malleolus → between the gastrocnemius heads → **popliteal vein**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Blood in normal perforating veins of the leg flows:',
      choices: [
        { text: 'From deep to superficial', why: 'That is what happens when valves fail.' },
        { text: 'From superficial to deep', why: 'Correct.' },
        { text: 'In both directions equally', why: 'Valves prevent that.' },
        { text: 'Only during sleep', why: 'No.' },
        { text: 'Only from artery to vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Perforator valves allow **superficial → deep** only; the oblique course lets muscle contraction compress them.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Varicose veins of the lower limb primarily result from:',
      choices: [
        { text: 'Arterial occlusion', why: 'No.' },
        { text: 'Absent or faulty valves in the perforating veins', why: 'Correct.' },
        { text: 'Excess muscle contraction', why: 'No.' },
        { text: 'Lymphatic obstruction', why: 'Causes lymphedema.' },
        { text: 'Deep fascia thickening', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Incompetent **perforator valves** let deep pressure reach superficial veins → dilation (usually the GSV); secondary saphenofemoral failure may follow.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which nodes receive lymph from the lateral side of the foot and posterolateral calf?',
      choices: [
        { text: 'Vertical superficial inguinal nodes', why: 'Medial/most of the limb via the GSV.' },
        { text: 'Popliteal nodes', why: 'Correct: they follow the small saphenous vein.' },
        { text: 'Para-aortic nodes', why: 'Testes.' },
        { text: 'Internal iliac nodes', why: 'No.' },
        { text: 'Deep inguinal nodes directly', why: 'Popliteal first.' },
      ],
      answer: 1,
      explanation: 'Lateral foot/posterolateral calf → with the **small saphenous** → **popliteal nodes**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The medial horizontal group of superficial inguinal nodes drains all of the following EXCEPT:',
      choices: [
        { text: 'Anterior abdominal wall below the umbilicus', why: 'Drained.' },
        { text: 'Lower vagina', why: 'Drained.' },
        { text: 'Lower anal canal', why: 'Drained.' },
        { text: 'Testes', why: 'Correct: testes drain to para-aortic nodes.' },
        { text: 'External genitalia skin', why: 'Drained.' },
      ],
      answer: 3,
      explanation: 'Medial nodes: lower abdominal wall, **external genitalia excluding testes**, lower vagina, lower anal canal.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The iliotibial tract inserts on the:',
      choices: [
        { text: 'Tibial tuberosity', why: 'Patellar ligament.' },
        { text: 'Lateral tibial (Gerdy\'s) tubercle', why: 'Correct.' },
        { text: 'Head of the fibula', why: 'Biceps femoris.' },
        { text: 'Medial tibial condyle', why: 'No.' },
        { text: 'Lateral femoral epicondyle', why: 'It passes over it.' },
      ],
      answer: 1,
      explanation: 'IT tract: **iliac tubercle → Gerdy\'s tubercle**; shared insertion of **TFL and gluteus maximus**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The saphenous opening lies about 4 cm in which direction from the pubic tubercle?',
      choices: [
        { text: 'Superomedial', why: 'No.' },
        { text: 'Inferolateral', why: 'Correct.' },
        { text: 'Directly superior', why: 'No.' },
        { text: 'Posterior', why: 'No.' },
        { text: 'Inferomedial', why: 'No.' },
      ],
      answer: 1,
      explanation: '**~4 cm inferolateral** to the pubic tubercle, below the medial inguinal ligament; covered by cribriform fascia.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which intermuscular septum of the thigh is the thickest?',
      choices: [
        { text: 'Medial', why: 'No.' },
        { text: 'Lateral', why: 'Correct.' },
        { text: 'Posterior', why: 'Poorly defined.' },
        { text: 'Anterior', why: 'Not one of the three.' },
        { text: 'They are equal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **lateral** septum (IT tract → lateral linea aspera) is thickest and separates anterior from posterior.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The leg\'s three fascial compartments are formed by the crural fascia, the interosseous membrane and:',
      choices: [
        { text: 'Medial and lateral septa attached to the tibia', why: 'Septa attach to the fibula.' },
        { text: 'Anterior and posterior intermuscular septa attached to the fibula', why: 'Correct.' },
        { text: 'The IT tract', why: 'Thigh.' },
        { text: 'Three septa from the femur', why: 'Thigh.' },
        { text: 'The popliteal fascia', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Anterior and posterior septa → fibula** + interosseous membrane → anterior, lateral, posterior compartments.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Why should a patient\'s hips be flexed when palpating the abdomen?',
      choices: [
        { text: 'It compresses the femoral vein', why: 'No.' },
        { text: 'The fascia lata attaches to the inguinal ligament; hip extension tenses the lower abdominal wall', why: 'Correct.' },
        { text: 'It opens the saphenous opening', why: 'No.' },
        { text: 'It relaxes the IT band only', why: 'No.' },
        { text: 'It stretches the psoas', why: 'Flexion shortens psoas, but the lecture reason is the fascia lata.' },
      ],
      answer: 1,
      explanation: 'Fascia lata → inguinal ligament. **Extension pulls the abdominal wall down and tight**; flexing the thighs relaxes it.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old hairstylist who stands all day has tortuous, dilated veins along the medial leg and thigh, with aching worse by evening. Duplex ultrasound shows reflux from deep to superficial veins through incompetent calf perforators. Which mechanism explains her varicosities?',
      choices: [
        { text: 'Arterial insufficiency', why: 'No.' },
        { text: 'Perforator valve failure lets the musculovenous pump drive deep blood into the great saphenous system', why: 'Correct.' },
        { text: 'Lymphatic obstruction at the inguinal nodes', why: 'Causes lymphedema.' },
        { text: 'Small saphenous vein compression', why: 'Medial distribution = great saphenous.' },
        { text: 'Deep fascia rupture', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Incompetent **perforators** reverse flow during muscle contraction; the **GSV** and tributaries dilate.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 66-year-old man is 3 days after a 6-hour hip replacement under general anesthesia. He has unilateral calf swelling, warmth and tenderness. HR 96, SpO2 97%. Which anatomic mechanism most contributed to this condition?',
      choices: [
        { text: 'Loss of the musculovenous pump during prolonged anesthesia/immobility, causing deep venous stasis', why: 'Correct: DVT.' },
        { text: 'Superficial perforator incompetence only', why: 'Varicose veins.' },
        { text: 'Lymph node removal', why: 'No.' },
        { text: 'Arterial embolism', why: 'Would be a cold, pale limb.' },
        { text: 'IT band friction', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture: prolonged general anesthesia with muscle relaxants slows deep venous flow → pooling → **DVT**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old woman has a tender, enlarged lymph node in the vertical group of superficial inguinal nodes. Where is the primary lesion most likely?',
      choices: [
        { text: 'Lateral side of the foot', why: 'Would drain to popliteal nodes first.' },
        { text: 'Medial side of the foot or leg', why: 'Correct.' },
        { text: 'Ovary', why: 'Para-aortic nodes.' },
        { text: 'Upper vagina', why: 'Internal/external iliac.' },
        { text: 'Glans clitoris', why: 'Deep inguinal nodes.' },
      ],
      answer: 1,
      explanation: 'The **vertical group** receives most superficial lymph of the limb, following the **great saphenous** from the **medial foot and leg**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old man has painless enlargement of the medial horizontal superficial inguinal nodes. Which area should be examined for a primary lesion?',
      choices: [
        { text: 'The testes', why: 'Testes drain to para-aortic nodes.' },
        { text: 'Scrotal skin, penis, lower anal canal and anterior abdominal wall below the umbilicus', why: 'Correct.' },
        { text: 'The buttock only', why: 'Lateral horizontal group.' },
        { text: 'The lateral foot', why: 'Popliteal nodes.' },
        { text: 'The prostate', why: 'Internal iliac.' },
      ],
      answer: 1,
      explanation: 'Medial horizontal nodes: lower abdominal wall, **external genitalia (not testes)**, lower vagina, **lower anal canal**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 58-year-old has a small, soft bulge inferolateral to the pubic tubercle that has stayed small for months. Why might a femoral hernia here not enlarge greatly?',
      choices: [
        { text: 'It lies deep to Scarpa\'s fascia, which compresses it', why: 'It can\'t get deep to Scarpa\'s.' },
        { text: 'It emerges through the saphenous opening below the line where Scarpa\'s fascia fuses with the fascia lata, so it stays in subcutaneous fat', why: 'Correct.' },
        { text: 'The femoral ring is too wide', why: 'It is narrow, which causes strangulation.' },
        { text: 'The iliotibial tract blocks it', why: 'Lateral thigh.' },
        { text: 'It passes into the scrotum', why: 'Inguinal hernias do.' },
      ],
      answer: 1,
      explanation: 'Scarpa\'s fascia fuses with the fascia lata just below the inguinal ligament; the saphenous opening lies **below** that line.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 20-year-old soccer player sustains a closed tibial shaft fracture. Six hours later he has severe pain out of proportion, pain on passive toe flexion, a tense anterior leg and numbness of the first dorsal web space. Pulses are present. What is the diagnosis?',
      choices: [
        { text: 'DVT', why: 'Not this picture.' },
        { text: 'Anterior compartment syndrome of the leg', why: 'Correct.' },
        { text: 'Varicose veins', why: 'No.' },
        { text: 'Popliteal lymphadenitis', why: 'No.' },
        { text: 'IT band syndrome', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tight fascial compartments: rising pressure compresses vessels and the **deep fibular nerve** (first web space). Pulses persist until late. Treat with **fasciotomy**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'During coronary bypass, the great saphenous vein is harvested from the medial leg. Postoperatively the patient has numbness along the medial leg and foot. Which nerve was injured?',
      choices: [
        { text: 'Sural nerve', why: 'Runs with the small saphenous vein.' },
        { text: 'Saphenous nerve', why: 'Correct.' },
        { text: 'Superficial fibular nerve', why: 'Dorsum of foot/lateral leg.' },
        { text: 'Obturator nerve', why: 'Medial thigh.' },
        { text: 'Tibial nerve', why: 'Sole.' },
      ],
      answer: 1,
      explanation: 'The **saphenous nerve** (femoral branch) accompanies the GSV in the leg; injury → medial leg/foot numbness.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'An elderly patient struggles to stand up from a low chair. Which statement about lower-limb muscle action during this movement is correct?',
      choices: [
        { text: 'Muscles act "from above": insertions move toward origins', why: 'That is with the foot off the ground.' },
        { text: 'With the feet planted, muscles act "from below": origins move toward insertions (e.g., gluteus maximus and quadriceps lift the trunk)', why: 'Correct.' },
        { text: 'Only the hamstrings are active', why: 'No.' },
        { text: 'Antigravity muscles are inactive', why: 'They are the prime movers.' },
        { text: 'Hip flexors extend the knee', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Feet supporting the body → **action from below**. Antigravity muscles: **gluteus maximus, quadriceps, gastrocnemius/soleus**.',
      omm: false,
    },
  ],
}
