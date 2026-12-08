// Source: ANATOMY/04_Gluteal Region (with voiceover).pptx — Kamal Abouzaid, MD, PhD (25 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const piriformisSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structures passing above and below piriformis through the greater sciatic foramen, and through the lesser sciatic foramen">
<style>
.pf-t{fill:var(--ink);font-size:13px;font-weight:700}
.pf-s{fill:var(--muted);font-size:11px}
.pf-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<rect x="160" y="126" width="360" height="40" rx="20" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="pf-t" x="340" y="151" text-anchor="middle" fill="var(--c6)">PIRIFORMIS (the key muscle)</text>
<text class="pf-s" x="340" y="182" text-anchor="middle">sacrum → greater sciatic notch → greater trochanter · S1–S2</text>
<g>
<rect x="160" y="20" width="360" height="92" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="pf-t" x="340" y="42" text-anchor="middle" fill="var(--c1)">ABOVE piriformis</text>
<text class="pf-b" x="340" y="66" text-anchor="middle">SUPERIOR gluteal nerve + vessels</text>
<text class="pf-s" x="340" y="86" text-anchor="middle">nerve → gluteus medius, minimus, TFL (no skin)</text>
<text class="pf-s" x="340" y="102" text-anchor="middle">(a high-division common fibular may also pass above or through)</text>
</g>
<g>
<rect x="160" y="196" width="360" height="114" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="pf-t" x="340" y="218" text-anchor="middle" fill="var(--c3)">BELOW piriformis</text>
<text class="pf-s" x="176" y="240">• INFERIOR gluteal nerve + vessels (gluteus maximus)</text>
<text class="pf-s" x="176" y="256">• SCIATIC nerve · posterior femoral cutaneous nerve</text>
<text class="pf-s" x="176" y="272">• nerve to quadratus femoris</text>
<text class="pf-b" x="176" y="292">• PIN: Pudendal n., Internal pudendal vessels,</text>
<text class="pf-b" x="190" y="306">Nerve to obturator internus</text>
</g>
<g>
<rect x="540" y="196" width="134" height="114" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="pf-t" x="607" y="218" text-anchor="middle" fill="var(--c5)">LESSER sciatic</text>
<text class="pf-t" x="607" y="234" text-anchor="middle" fill="var(--c5)">foramen</text>
<text class="pf-s" x="552" y="256">PIN re-enter the</text>
<text class="pf-s" x="552" y="270">perineum here</text>
<text class="pf-s" x="552" y="290">+ obturator internus</text>
<text class="pf-s" x="552" y="304">tendon exits</text>
</g>
<line x1="520" y1="296" x2="540" y2="296" stroke="var(--c5)" stroke-width="2"/>
<g>
<rect x="6" y="20" width="140" height="290" rx="12" fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"/>
<text class="pf-t" x="76" y="42" text-anchor="middle">Sciatic nerve</text>
<text class="pf-s" x="76" y="62" text-anchor="middle">L4–S3</text>
<text class="pf-s" x="76" y="86" text-anchor="middle">below piriformis,</text>
<text class="pf-s" x="76" y="100" text-anchor="middle">under gluteus max</text>
<text class="pf-s" x="76" y="124" text-anchor="middle">on ischium →</text>
<text class="pf-s" x="76" y="138" text-anchor="middle">obturator internus,</text>
<text class="pf-s" x="76" y="152" text-anchor="middle">gemelli, quadratus</text>
<text class="pf-s" x="76" y="166" text-anchor="middle">femoris</text>
<text class="pf-b" x="76" y="194" text-anchor="middle">MIDPOINT between</text>
<text class="pf-b" x="76" y="210" text-anchor="middle">ischial tuberosity</text>
<text class="pf-b" x="76" y="226" text-anchor="middle">and greater</text>
<text class="pf-b" x="76" y="242" text-anchor="middle">trochanter</text>
<text class="pf-s" x="76" y="268" text-anchor="middle">divides into tibial +</text>
<text class="pf-s" x="76" y="282" text-anchor="middle">common fibular at the</text>
<text class="pf-s" x="76" y="296" text-anchor="middle">popliteal apex</text>
</g>
</svg>`

const trendSvg = `
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trendelenburg test: normal vs positive with a right superior gluteal nerve lesion">
<style>
.tg-t{fill:var(--ink);font-size:13px;font-weight:700}
.tg-s{fill:var(--muted);font-size:11px}
.tg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.tg-p{fill:var(--fill1);stroke:var(--ink);stroke-width:2}
</style>
<defs>
<marker id="tg-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>
<g>
<text class="tg-t" x="170" y="22" text-anchor="middle">NORMAL: stand on the RIGHT leg</text>
<text class="tg-s" x="170" y="38" text-anchor="middle">posterior view (patient's right on the right)</text>
<rect class="tg-p" x="90" y="80" width="160" height="34" rx="12"/>
<text class="tg-s" x="170" y="101" text-anchor="middle">pelvis level</text>
<line x1="220" y1="114" x2="220" y2="250" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>
<line x1="120" y1="114" x2="110" y2="210" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/>
<text class="tg-s" x="104" y="232" text-anchor="middle">left foot up</text>
<text class="tg-s" x="230" y="264" text-anchor="middle">stance leg</text>
<path d="M244,86 Q264,110 236,138" fill="none" stroke="var(--c3)" stroke-width="3"/>
<text class="tg-b" x="270" y="118" fill="var(--c3)">R gluteus</text>
<text class="tg-b" x="270" y="132" fill="var(--c3)">medius/minimus</text>
<text class="tg-s" x="270" y="146">hold the left side up</text>
</g>
<g>
<text class="tg-t" x="510" y="22" text-anchor="middle">POSITIVE: right sup. gluteal nerve injury</text>
<text class="tg-s" x="510" y="38" text-anchor="middle">stand on the RIGHT leg → LEFT side drops</text>
<g transform="rotate(14 510 97)"><rect class="tg-p" x="430" y="80" width="160" height="34" rx="12"/></g>
<text class="tg-s" x="510" y="101" text-anchor="middle">pelvis sags</text>
<line x1="560" y1="114" x2="560" y2="250" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>
<line x1="456" y1="96" x2="446" y2="200" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/>
<line x1="430" y1="60" x2="430" y2="96" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#tg-ar)"/>
<text class="tg-b" x="410" y="56" text-anchor="end" fill="var(--c2)">L side drops</text>
<text class="tg-s" x="570" y="264" text-anchor="middle">weak R abductors</text>
<text class="tg-s" x="600" y="150">Compensation:</text>
<text class="tg-s" x="600" y="164">lurch trunk</text>
<text class="tg-s" x="600" y="178">toward the</text>
<text class="tg-s" x="600" y="192">RIGHT (stance)</text>
<text class="tg-s" x="600" y="206">side</text>
</g>
</svg>`

const injectionSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gluteal quadrants: the upper lateral quadrant is the safe injection site">
<style>
.ij-t{fill:var(--ink);font-size:13px;font-weight:700}
.ij-s{fill:var(--muted);font-size:11px}
.ij-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="ij-t" x="200" y="20" text-anchor="middle">Right buttock, posterior view</text>
<path d="M80,40 Q200,20 320,50 L330,200 Q200,240 80,210 Z" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="205" y1="34" x2="205" y2="228" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="80" y1="125" x2="328" y2="125" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M207,36 Q265,34 320,50 L325,123 L207,123 Z" fill="var(--fill3)" opacity="0.9"/>
<text class="ij-b" x="266" y="82" text-anchor="middle" fill="var(--c3)">SAFE</text>
<text class="ij-s" x="266" y="98" text-anchor="middle">upper LATERAL</text>
<text class="ij-s" x="140" y="90" text-anchor="middle">upper medial:</text>
<text class="ij-s" x="140" y="104" text-anchor="middle">superior gluteal n./a.</text>
<text class="ij-s" x="140" y="170" text-anchor="middle">lower medial:</text>
<text class="ij-b" x="140" y="186" text-anchor="middle" fill="var(--c2)">SCIATIC nerve</text>
<text class="ij-s" x="266" y="170" text-anchor="middle">lower lateral</text>
<text class="ij-s" x="210" y="244" text-anchor="middle">medial ← → lateral</text>
<g>
<rect x="370" y="30" width="300" height="200" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="ij-t" x="520" y="54" text-anchor="middle" fill="var(--c3)">Finding the safe zone</text>
<text class="ij-s" x="386" y="80">Quadrants: a vertical line from the iliac</text>
<text class="ij-s" x="386" y="96">crest to the greater trochanter crosses a</text>
<text class="ij-s" x="386" y="112">horizontal line (ASIS level ↔ posterior).</text>
<text class="ij-b" x="386" y="140">Quick hand method (right side):</text>
<text class="ij-s" x="386" y="160">palm of the right hand on the greater</text>
<text class="ij-s" x="386" y="176">trochanter, index finger up to the iliac</text>
<text class="ij-s" x="386" y="192">crest, middle finger spread to the ASIS;</text>
<text class="ij-s" x="386" y="208">inject in the "V" between them.</text>
</g>
</svg>`

export default {
  summary: [
    '**Piriformis is the key to the gluteal region.** Through the **greater sciatic foramen**: **above** it only the **superior gluteal nerve and vessels**; **below** it the **inferior gluteal nerve and vessels, sciatic nerve, posterior femoral cutaneous nerve, nerve to quadratus femoris** and the **"PIN"** group (**P**udendal nerve, **I**nternal pudendal vessels, **N**erve to obturator internus), which hook around the ischial spine into the **lesser sciatic foramen** (with the obturator internus tendon).',
    '**Gluteus maximus** (inferior gluteal nerve): chief **hip extensor** and lateral rotator; most of it inserts into the **IT tract**, the rest into the gluteal tuberosity. Used at the extremes: **standing up, climbing stairs, running**. Paralysis → can\'t rise from a chair without "**climbing up the thighs**" with the hands; **backward trunk lurch** in stance (gluteus maximus gait).',
    '**Gluteus medius and minimus + TFL** (superior gluteal nerve): **abductors** (anterior fibers medially rotate). In walking they act **from below**, holding the pelvis level when the opposite foot is lifted. **Superior gluteal nerve injury** → **positive Trendelenburg**: standing on the affected leg, the **unsupported (opposite) side drops**. The patient compensates by leaning the trunk **over the stance leg** = **lurching (Duchenne) gait**; bilateral = **waddling gait**.',
    '**Short lateral rotators:** piriformis (S1–2), obturator internus and **superior gemellus** (nerve to obturator internus), **inferior gemellus and quadratus femoris** (nerve to quadratus femoris), obturator externus (obturator). **Sciatic nerve (L4–S3)** lies at the **midpoint between the ischial tuberosity and greater trochanter**. **Piriformis syndrome**: spasm/hypertrophy compresses it → buttock pain radiating down the back of the thigh, reproduced by passive **adduction + medial rotation** (stretch); mimics an L4–5/L5–S1 disc.',
    '**IM injections go in the upper lateral (anterosuperior) quadrant**, away from the **sciatic** (lower medial) and **superior gluteal** nerves. **Trochanteric anastomosis** (descending superior gluteal + ascending branches of both circumflex femorals ± inferior gluteal) is the main supply to the **femoral head** via retinacular vessels. **Cruciate anastomosis** (lesser trochanter level: transverse circumflex branches + first perforator + inferior gluteal) links internal and external iliac systems. **Sciatic block**: a few cm below the midpoint of the PSIS–greater trochanter line.',
  ],

  sections: [
    {
      id: 'cutaneous',
      title: 'Skin, fascia and cluneal nerves',
      nodes: [
        {
          type: 'table',
          title: 'Cutaneous innervation of the buttock',
          head: ['Area', 'Nerves'],
          rows: [
            ['Upper, anterior', '**Subcostal (T12)** and **iliohypogastric (L1)** lateral branches'],
            ['Upper, posterior', '**Superior cluneal** (posterior rami L1–3) and middle cluneal (posterior rami S1–3)'],
            ['Lower, anterior', 'Posterior branch of the **lateral femoral cutaneous** nerve (L2–3)'],
            ['Lower, posterior', '**Inferior cluneal** (from the posterior femoral cutaneous, S1–3) and perforating branches of S2–3'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Superior cluneal nerve entrapment',
          items: [
            'The nerves cross the iliac crest through a **fibro-osseous tunnel**: bone = **iliac crest**, fibrous roof = **thoracolumbar fascia**.',
            'Entrapment causes **low back pain extending into the upper buttock**, easily mistaken for lumbar disc pain.',
            'A **cluneal nerve block** (anesthetic ± steroid) is both **diagnostic and therapeutic**.',
          ],
        },
        {
          type: 'list',
          title: 'Deep fascia',
          items: [
            'Over **gluteus maximus**: thin and transparent; it **splits to enclose** the muscle.',
            'Above and in front of maximus (over **gluteus medius**): thick, dense and opaque (the "gluteal aponeurosis").',
          ],
        },
        { type: 'slide', n: 3, caption: 'Cutaneous nerves of the gluteal region.', identify: ['Superior cluneal nerves crossing the iliac crest', 'Middle and inferior cluneal nerves', 'Iliohypogastric and subcostal branches'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Gluteal muscles',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Gluteus maximus**', 'Ilium behind the **posterior gluteal line**, lumbar fascia, lower sacrum, **sacrotuberous ligament**', '**3/4 into the IT tract**; deep lower part into the **gluteal tuberosity**', '**Inferior gluteal**', '**Chief extensor** and lateral rotator of the hip; via the IT tract supports the extended knee'],
            ['**Gluteus medius**', 'Ilium between **middle and posterior** gluteal lines', '**Lateral** surface of the greater trochanter (bursa)', '**Superior gluteal**', '**Abduction**; anterior fibers medially rotate'],
            ['**Gluteus minimus**', 'Ilium between **middle and inferior** gluteal lines (deep to medius)', '**Anterior** surface of the greater trochanter', '**Superior gluteal**', '**Abduction**; medial rotation'],
            ['**Tensor fasciae latae**', 'Outer lip of the iliac crest between ASIS and the tubercle', '**IT tract**', '**Superior gluteal**', 'Abduction, medial rotation; stabilizes the extended knee'],
            ['**Piriformis**', 'Front of the **middle three sacral segments** (inside the pelvis); fills the greater sciatic notch', 'Upper (medial surface of) the greater trochanter', '**Anterior rami S1, S2**', 'Lateral rotation (extended hip); abduction (flexed hip)'],
            ['**Obturator internus**', 'Inner lateral pelvic wall, deep obturator membrane; turns **90° around the lesser sciatic notch**', 'Medial greater trochanter, above the trochanteric fossa', '**Nerve to obturator internus**', 'Lateral rotation'],
            ['**Superior gemellus**', '**Ischial spine**', 'Blends with obturator internus tendon', '**Nerve to obturator internus**', 'Lateral rotation'],
            ['**Inferior gemellus**', 'Upper **ischial tuberosity**', 'Blends with obturator internus tendon', '**Nerve to quadratus femoris**', 'Lateral rotation'],
            ['**Quadratus femoris**', 'Ischial tuberosity', '**Quadrate tubercle** of the femur', '**Nerve to quadratus femoris**', 'Lateral rotation'],
          ],
          caption: 'Six short lateral rotators: piriformis, obturator internus, superior and inferior gemelli, quadratus femoris, **obturator externus** (obturator nerve). Together they adjust and stabilize the hip; they **rotate laterally with the hip extended** and **abduct with the hip flexed**. Obturator internus + gemelli = "**triceps coxae**". Three **bursae** under gluteus maximus: over the ischial tuberosity, the greater trochanter and vastus lateralis.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the abductors work "from below" in walking',
          items: [
            'When you lift the left foot, the body\'s weight hangs on the right hip, and gravity tries to drop the **unsupported left side** of the pelvis.',
            'The **right** gluteus medius and minimus contract with the femur fixed, pulling the **pelvis toward the femur**: abduction of the pelvis on the femur.',
            'So each stance-side abductor keeps the **opposite** side of the pelvis level.',
          ],
        },
        { type: 'svg', title: 'Trendelenburg test', svg: trendSvg },
        {
          type: 'table',
          title: 'Gait abnormalities',
          head: ['Lesion', 'Gait', 'Mechanism'],
          rows: [
            ['**Superior gluteal nerve** (gluteus medius/minimus)', '**Lurching gait / Duchenne limp**; bilateral = **waddling gait**; **positive Trendelenburg**', 'Pelvis sags to the unsupported side; patient bends the trunk **over the supporting limb** to keep the center of gravity there and clear the opposite foot'],
            ['**Inferior gluteal nerve** (gluteus maximus)', '**Gluteus maximus gait**: backward trunk lurch in stance', 'Trunk thrown back to keep the center of mass **behind the hip axis**, locking the hip in extension; hamstrings may compensate. Can\'t rise from sitting without pushing on knees and thighs ("climbing up themselves")'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Which side is the lesion?',
          items: [
            'Trendelenburg: the **lesion is on the stance side**; the **opposite** hip drops.',
            'Example: **right** superior gluteal nerve injury → stand on the **right** leg → **left** pelvis drops.',
            'The trunk lurches **toward the side of the lesion** during its stance phase.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Gluteus maximus: attachments.', identify: ['Origin behind the posterior gluteal line and from the sacrotuberous ligament', 'Insertion into the IT tract and gluteal tuberosity'] },
        { type: 'slide', n: 7, caption: 'Gluteus medius and minimus.', identify: ['Gluteus medius on the lateral greater trochanter', 'Gluteus minimus on the anterior greater trochanter'] },
        { type: 'slide', n: 10, caption: 'Lurching gait and the Trendelenburg test.', identify: ['Pelvis sags toward the swing leg', 'Trunk shifted over the stance leg (Duchenne limp)', 'Positive Trendelenburg sign'] },
        { type: 'slide', n: 12, caption: 'Piriformis and the short lateral rotators.', identify: ['Piriformis filling the greater sciatic notch', 'Obturator internus and gemelli', 'Quadratus femoris'] },
      ],
    },

    {
      id: 'injection',
      title: 'Gluteal intramuscular injections',
      nodes: [
        { type: 'svg', title: 'Safe and unsafe injection areas', svg: injectionSvg },
        {
          type: 'list',
          items: [
            'The **upper lateral (anterosuperior) quadrant** is used because the muscles there are thick and large, giving a good volume for absorption by intramuscular veins, and it is away from the main nerves.',
            'Know the true extent of the gluteal region (up to the iliac crest) to avoid the **sciatic nerve** (lower medial) and the **superior gluteal nerve** (upper medial area between medius and minimus).',
            { text: 'An injection injuring the **sciatic nerve** can cause foot drop (common fibular component is most vulnerable); one hitting the **superior gluteal nerve** causes a Trendelenburg gait.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 9, caption: 'Gluteal quadrants and the safe zone for IM injections.', identify: ['Upper lateral quadrant', 'Course of the sciatic nerve', 'Hand method for locating the safe zone'] },
      ],
    },

    {
      id: 'neurovascular',
      title: 'Nerves and vessels of the gluteal region',
      nodes: [
        { type: 'svg', title: 'The piriformis key', svg: piriformisSvg },
        {
          type: 'table',
          head: ['Structure', 'Path', 'Supplies'],
          rows: [
            ['**Superior gluteal nerve**', '**Above** piriformis; forward **between gluteus medius and minimus**', 'Gluteus **medius, minimus, TFL**. **No cutaneous** branch'],
            ['**Superior gluteal artery**', 'Above piriformis; **superficial** branch (gluteus maximus, skin) and **deep** branch (with the nerve between medius and minimus → upper and lower branches)', 'Medius/minimus; lower branch joins the **trochanteric anastomosis**'],
            ['**Inferior gluteal nerve**', 'Lower border of piriformis, on the back of the sciatic nerve', '**Gluteus maximus** only. **No cutaneous** branch'],
            ['**Inferior gluteal artery**', 'Between piriformis and superior gemellus', 'Gluteus maximus, skin; branches to both anastomoses; **a branch to the sciatic nerve**'],
            ['**Posterior femoral cutaneous nerve**', 'Below piriformis, on the sciatic nerve under gluteus maximus; then down the midline of the back of the thigh under the fascia lata', 'Inferior cluneal branches (buttock skin), **long perineal branch** (posterior scrotum/labia), back of the thigh'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why pelvic disease can hurt in the back of the thigh',
          text: 'The posterior femoral cutaneous nerve carries **S2–3**, the same segments as the **pelvic parasympathetic (pelvic splanchnic) nerves**. Visceral pain from pelvic organs can therefore be **referred along the back of the thigh and upper calf**.',
        },
        {
          type: 'table',
          title: 'Hip anastomoses',
          head: ['', 'Trochanteric anastomosis', 'Cruciate anastomosis'],
          rows: [
            ['**Location**', 'Near the **trochanteric fossa**', 'At the level of the **lesser trochanter**'],
            ['**Members**', '**Descending branch of superior gluteal**; **ascending branches of medial and lateral circumflex femoral**; usually inferior gluteal', '**Transverse branches of medial and lateral circumflex femoral**; **ascending branch of the 1st perforator**; **descending branch of inferior gluteal**'],
            ['**Significance**', '**Main source of blood to the femoral head**: branches run up the neck with the capsule\'s **retinacular fibers**', 'Links **internal iliac** (inferior gluteal) with **external iliac** (femoral) systems: a collateral route around a femoral block'],
          ],
        },
        {
          type: 'list',
          title: 'Sciatic nerve (L4, L5, S1–S3)',
          items: [
            'Main continuation of the **sacral plexus**; exits the greater sciatic foramen **below piriformis**, under cover of gluteus maximus.',
            'Lies on the **ischium**, then crosses **obturator internus, the gemelli and quadratus femoris**, and descends into the hamstring compartment.',
            'In the buttock it lies at the **midpoint between the ischial tuberosity and the greater trochanter**.',
            'Tibial and common fibular parts usually separate at the **upper popliteal fossa**. In a **high division**, they leave the pelvis separately: the **common fibular pierces or passes above piriformis** and the **tibial passes below**.',
            '**Complete section** (penetrating wound): weak **hip extension and knee flexion**, and **all ankle and foot movements lost**. **Incomplete** lesions depend on the component cut and may involve the inferior gluteal and posterior femoral cutaneous nerves. Recovery is **slow and usually incomplete**.',
            '**Sciatic nerve block:** inject a few centimeters **inferior to the midpoint of a line from the PSIS to the greater trochanter**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Piriformis syndrome',
          items: [
            '**Hypertrophy or spasm** of piriformis (overuse, repetitive lateral rotation) compresses the **sciatic nerve** (± inferior gluteal nerve) in the greater sciatic foramen.',
            'Sensory: **buttock pain radiating to the posterior thigh and/or calf**. Motor: weak hip extension.',
            'Deep pressure over the sciatic nerve reproduces the pain; so does **stretching piriformis by passive medial rotation and adduction** of the hip.',
            'Mimics a **herniated L4–5 or L5–S1 disc**; rule out disc disease with **imaging**.',
            { text: 'OMM: the piriformis counterstrain tender point lies about midway between the **inferior lateral angle of the sacrum and the greater trochanter**; piriformis hypertonicity is often found with **sacral somatic dysfunction**.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 15, caption: 'Structures passing through the greater sciatic foramen above and below piriformis.', identify: ['Superior gluteal nerve and vessels above piriformis', 'Sciatic nerve below piriformis', 'Pudendal nerve and internal pudendal vessels'] },
        { type: 'slide', n: 19, caption: 'Trochanteric anastomosis supplying the femoral head.', identify: ['Descending branch of superior gluteal artery', 'Medial and lateral circumflex femoral arteries', 'Retinacular branches along the neck'] },
        { type: 'slide', n: 20, caption: 'Cruciate anastomosis at the lesser trochanter.', identify: ['Inferior gluteal artery', 'Transverse circumflex branches', 'First perforating artery'] },
        { type: 'slide', n: 21, caption: 'Sciatic nerve in the gluteal region.', identify: ['Exit below piriformis', 'Course over the short rotators', 'Midpoint between ischial tuberosity and greater trochanter'] },
        { type: 'slide', n: 22, caption: 'Piriformis syndrome.', identify: ['Piriformis over the sciatic nerve', 'Stretch with medial rotation and adduction'] },
        { type: 'slide', n: 24, caption: 'Sciatic nerve block landmarks.', identify: ['PSIS', 'Greater trochanter', 'Injection point below the midpoint of the line'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which structure passes through the greater sciatic foramen ABOVE the piriformis?',
      choices: [
        { text: 'Sciatic nerve', why: 'Below.' },
        { text: 'Superior gluteal nerve and vessels', why: 'Correct.' },
        { text: 'Inferior gluteal nerve', why: 'Below.' },
        { text: 'Pudendal nerve', why: 'Below.' },
        { text: 'Posterior femoral cutaneous nerve', why: 'Below.' },
      ],
      answer: 1,
      explanation: 'Only the **superior gluteal nerve and vessels** pass above piriformis.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which structures pass through BOTH the greater and lesser sciatic foramina?',
      choices: [
        { text: 'Sciatic nerve and inferior gluteal artery', why: 'Greater only.' },
        { text: 'Pudendal nerve, internal pudendal vessels, nerve to obturator internus', why: 'Correct ("PIN").' },
        { text: 'Superior gluteal vessels', why: 'Greater only.' },
        { text: 'Obturator nerve', why: 'Obturator foramen.' },
        { text: 'Posterior femoral cutaneous nerve', why: 'Greater only.' },
      ],
      answer: 1,
      explanation: '**PIN** exit the greater foramen below piriformis, hook around the ischial spine and enter the **lesser** foramen (with the obturator internus tendon).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Gluteus maximus is innervated by:',
      choices: [
        { text: 'Superior gluteal nerve', why: 'Medius, minimus, TFL.' },
        { text: 'Inferior gluteal nerve', why: 'Correct.' },
        { text: 'Sciatic nerve', why: 'No.' },
        { text: 'Nerve to quadratus femoris', why: 'No.' },
        { text: 'Femoral nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Inferior gluteal nerve** (below piriformis) → gluteus maximus only; no skin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Where does most of gluteus maximus insert?',
      choices: [
        { text: 'Greater trochanter', why: 'Medius/minimus.' },
        { text: 'Iliotibial tract', why: 'Correct (about three-quarters).' },
        { text: 'Lesser trochanter', why: 'Iliopsoas.' },
        { text: 'Linea aspera only', why: 'Only the deep lower part → gluteal tuberosity.' },
        { text: 'Ischial tuberosity', why: 'Origin of hamstrings.' },
      ],
      answer: 1,
      explanation: '**~3/4 into the IT tract**; deep lower part to the **gluteal tuberosity**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which nerve supplies the inferior gemellus?',
      choices: [
        { text: 'Nerve to obturator internus', why: 'Superior gemellus and obturator internus.' },
        { text: 'Nerve to quadratus femoris', why: 'Correct.' },
        { text: 'Superior gluteal nerve', why: 'No.' },
        { text: 'Obturator nerve', why: 'Obturator externus.' },
        { text: 'S1–S2 anterior rami directly', why: 'Piriformis.' },
      ],
      answer: 1,
      explanation: '"Superior with internus, inferior with quadratus": **superior gemellus** = nerve to obturator internus; **inferior gemellus** = nerve to quadratus femoris.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A positive Trendelenburg sign when standing on the right leg indicates weakness of:',
      choices: [
        { text: 'Left gluteus medius', why: 'The stance side abductors are tested.' },
        { text: 'Right gluteus medius and minimus (right superior gluteal nerve)', why: 'Correct.' },
        { text: 'Right gluteus maximus', why: 'Extensor.' },
        { text: 'Left adductors', why: 'No.' },
        { text: 'Right hamstrings', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Standing on the right, the **right abductors** hold the left pelvis up. If weak, the **left side drops**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Where is the safest site for an IM gluteal injection?',
      choices: [
        { text: 'Lower medial quadrant', why: 'Sciatic nerve.' },
        { text: 'Upper medial quadrant', why: 'Superior gluteal vessels/nerve.' },
        { text: 'Upper lateral (anterosuperior) quadrant', why: 'Correct.' },
        { text: 'Directly over the ischial tuberosity', why: 'No.' },
        { text: 'Lower lateral quadrant', why: 'Near the sciatic path and trochanter.' },
      ],
      answer: 2,
      explanation: '**Upper lateral quadrant**: thick muscle, away from the sciatic and superior gluteal nerves.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The trochanteric anastomosis includes all of the following EXCEPT:',
      choices: [
        { text: 'Descending branch of superior gluteal artery', why: 'Included.' },
        { text: 'Ascending branch of medial circumflex femoral', why: 'Included.' },
        { text: 'Ascending branch of lateral circumflex femoral', why: 'Included.' },
        { text: 'Ascending branch of the first perforating artery', why: 'Correct: that belongs to the cruciate anastomosis.' },
        { text: 'Inferior gluteal artery (usually)', why: 'Usually joins.' },
      ],
      answer: 3,
      explanation: 'The **first perforator** is part of the **cruciate** anastomosis (lesser trochanter level).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In the buttock, the sciatic nerve lies at the midpoint between:',
      choices: [
        { text: 'ASIS and greater trochanter', why: 'No.' },
        { text: 'PSIS and ischial tuberosity', why: 'No.' },
        { text: 'Ischial tuberosity and greater trochanter', why: 'Correct.' },
        { text: 'Iliac crest and coccyx', why: 'No.' },
        { text: 'Pubic tubercle and ASIS', why: 'Front.' },
      ],
      answer: 2,
      explanation: 'Sciatic nerve: **midway between the ischial tuberosity and greater trochanter**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Piriformis is supplied by:',
      choices: [
        { text: 'Inferior gluteal nerve', why: 'No.' },
        { text: 'Anterior rami of S1, S2', why: 'Correct.' },
        { text: 'Superior gluteal nerve', why: 'No.' },
        { text: 'Nerve to obturator internus', why: 'No.' },
        { text: 'Obturator nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Piriformis: from the front of the sacrum, **S1–S2 anterior rami**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Why can pelvic visceral disease cause pain over the back of the thigh?',
      choices: [
        { text: 'The sciatic nerve supplies pelvic organs', why: 'No.' },
        { text: 'The posterior femoral cutaneous nerve shares S2–3 with the pelvic parasympathetic nerves', why: 'Correct.' },
        { text: 'The obturator nerve supplies the bladder', why: 'No.' },
        { text: 'The superior gluteal nerve has skin branches', why: 'It doesn\'t.' },
        { text: 'Lymph from the pelvis drains to the thigh', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Same spinal segments (**S2–3**) → **referred pain** along the posterior femoral cutaneous nerve.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Superior cluneal nerve entrapment occurs in a fibro-osseous tunnel formed by:',
      choices: [
        { text: 'Inguinal ligament and ASIS', why: 'Meralgia paresthetica.' },
        { text: 'Iliac crest and thoracolumbar fascia', why: 'Correct.' },
        { text: 'Sacrotuberous ligament and sacrum', why: 'No.' },
        { text: 'Piriformis and greater sciatic notch', why: 'Piriformis syndrome.' },
        { text: 'Obturator membrane', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bone = **iliac crest**; fibrous roof = **thoracolumbar fascia** → low back/upper buttock pain.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 40-year-old received an IM injection in the left buttock last week. Now when he stands on his left leg, his right pelvis drops, and while walking he leans his trunk to the left during left stance. Which nerve was injured?',
      choices: [
        { text: 'Left sciatic nerve', why: 'Would cause foot drop/hamstring weakness.' },
        { text: 'Left superior gluteal nerve', why: 'Correct.' },
        { text: 'Right superior gluteal nerve', why: 'The stance (left) side is affected.' },
        { text: 'Left inferior gluteal nerve', why: 'Gluteus maximus gait.' },
        { text: 'Left obturator nerve', why: 'Adductors.' },
      ],
      answer: 1,
      explanation: 'Weak **left** abductors → **right** side drops on left stance (positive Trendelenburg); lurch toward the left. Injection likely in the upper medial area.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 55-year-old can walk on level ground but cannot rise from a chair or climb stairs without pushing on his thighs with his hands. When walking he throws his trunk backward during stance on the right. Which nerve is affected?',
      choices: [
        { text: 'Right superior gluteal nerve', why: 'Lateral lurch, Trendelenburg.' },
        { text: 'Right inferior gluteal nerve', why: 'Correct.' },
        { text: 'Right femoral nerve', why: 'Knee buckling.' },
        { text: 'Right obturator nerve', why: 'Adduction.' },
        { text: 'Right common fibular nerve', why: 'Foot drop.' },
      ],
      answer: 1,
      explanation: 'Gluteus maximus paralysis (inferior gluteal nerve) → can\'t extend the hip at its extremes (rising, stairs); **backward lurch** keeps the center of mass behind the hip.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 38-year-old marathon runner has deep right buttock pain radiating down the back of the thigh. MRI of the lumbar spine is normal. Pain is reproduced by passive adduction and internal rotation of the flexed hip and by deep pressure in the mid-buttock. What is the diagnosis?',
      choices: [
        { text: 'L5–S1 disc herniation', why: 'MRI is normal.' },
        { text: 'Piriformis syndrome', why: 'Correct.' },
        { text: 'Meralgia paresthetica', why: 'Lateral thigh.' },
        { text: 'Superior cluneal entrapment', why: 'Upper buttock/low back.' },
        { text: 'Hamstring avulsion', why: 'Acute trauma, bruising.' },
      ],
      answer: 1,
      explanation: 'Piriformis spasm compresses the sciatic nerve; **stretch (medial rotation + adduction)** reproduces pain; imaging excludes a disc.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old with a gunshot wound to the buttock has paralysis of all muscles below the knee and weak knee flexion; sensation is lost below the knee except the medial leg and foot. Which nerve is completely severed?',
      choices: [
        { text: 'Common fibular nerve', why: 'Would spare plantarflexion and knee flexion.' },
        { text: 'Sciatic nerve', why: 'Correct.' },
        { text: 'Tibial nerve', why: 'Would spare dorsiflexion.' },
        { text: 'Femoral nerve', why: 'Anterior thigh.' },
        { text: 'Inferior gluteal nerve', why: 'Gluteus maximus only.' },
      ],
      answer: 1,
      explanation: 'Complete sciatic section: weak hip extension and knee flexion, **all ankle/foot movement lost**. The medial leg is spared because it is **saphenous** (femoral).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An anesthesiologist plans a sciatic nerve block in the buttock. Where should the needle be placed?',
      choices: [
        { text: 'At the ASIS', why: 'No.' },
        { text: 'A few cm below the midpoint of a line between the PSIS and greater trochanter', why: 'Correct.' },
        { text: 'Upper lateral quadrant', why: 'The safe injection zone avoids the nerve.' },
        { text: 'Directly over the ischial tuberosity', why: 'Medial.' },
        { text: 'At the iliac crest', why: 'Superior cluneal nerves.' },
      ],
      answer: 1,
      explanation: 'Lecture landmark: **a few cm inferior to the midpoint of the PSIS–greater trochanter line**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old woman has chronic low back pain that extends into the upper buttock, with a tender point just over the posterior iliac crest about 7 cm from midline. Lumbar MRI shows only mild degeneration. An injection at that point relieves the pain completely. Which nerve was involved?',
      choices: [
        { text: 'Sciatic', why: 'Lower.' },
        { text: 'Superior cluneal', why: 'Correct.' },
        { text: 'Lateral femoral cutaneous', why: 'Near the ASIS.' },
        { text: 'Pudendal', why: 'Perineum.' },
        { text: 'Inferior gluteal', why: 'No skin branches.' },
      ],
      answer: 1,
      explanation: '**Superior cluneal entrapment** at the iliac crest/thoracolumbar fascia; the block is diagnostic and therapeutic.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 78-year-old woman has a displaced femoral neck fracture. Which arterial network is primarily at risk, leading to concern for femoral head necrosis?',
      choices: [
        { text: 'Cruciate anastomosis', why: 'At the lesser trochanter.' },
        { text: 'Trochanteric anastomosis (retinacular branches along the neck)', why: 'Correct.' },
        { text: 'Genicular anastomosis', why: 'Knee.' },
        { text: 'Obturator artery only', why: 'Minor in adults.' },
        { text: 'Superior gluteal superficial branch', why: 'Gluteus maximus.' },
      ],
      answer: 1,
      explanation: 'The **trochanteric anastomosis** provides the **main supply to the femoral head** via retinacular branches along the neck.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old woman with endometriosis has cyclic pelvic pain that also radiates down the back of the thigh to the upper calf. Neuro exam of the leg is normal. What best explains the thigh pain?',
      choices: [
        { text: 'Sciatic nerve compression by piriformis', why: 'Neuro exam normal; cyclic pelvic link.' },
        { text: 'Referred pain via S2–3, shared by pelvic parasympathetics and the posterior femoral cutaneous nerve', why: 'Correct.' },
        { text: 'L4 radiculopathy', why: 'Anterior/medial leg.' },
        { text: 'Superior gluteal nerve injury', why: 'Motor.' },
        { text: 'Obturator nerve compression', why: 'Medial thigh.' },
      ],
      answer: 1,
      explanation: 'Lecture: pelvic disease pain may be referred over the **posterior femoral cutaneous** distribution because both use **S2–3**.',
      omm: false,
    },
  ],
}
