// Source: ANATOMY/09_Hip Joint (with voiceover).pptx — Kamal Abouzaid, MD, PhD (23 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const anglesSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Angle of inclination: coxa vara, normal, coxa valga">
<style>
.an-t{fill:var(--ink);font-size:13px;font-weight:700}
.an-s{fill:var(--muted);font-size:11px}
.an-b{fill:var(--ink);font-size:12px;font-weight:700}
.an-bone{fill:var(--fill1);stroke:var(--ink);stroke-width:2;stroke-linejoin:round}
</style>
<text class="an-t" x="340" y="20" text-anchor="middle">Right femur, anterior view: angle between the NECK and the SHAFT</text>
<g>
<path d="M110,250 L110,128 L72,112 M130,250 L130,134 L88,104" fill="none" stroke="var(--ink)" stroke-width="2"/>
<circle cx="64" cy="100" r="22" class="an-bone"/>
<path d="M120,180 A40,40 0 0 0 92,118" fill="none" stroke="var(--c2)" stroke-width="2.5"/>
<text class="an-b" x="140" y="160" fill="var(--c2)">&lt;125°</text>
<text class="an-t" x="100" y="276" text-anchor="middle" fill="var(--c2)">COXA VARA</text>
<text class="an-s" x="100" y="292" text-anchor="middle">shaft deviates toward midline</text>
</g>
<g>
<path d="M330,250 L330,130 L280,90 M350,250 L350,134 L292,80" fill="none" stroke="var(--ink)" stroke-width="2"/>
<circle cx="276" cy="74" r="22" class="an-bone"/>
<path d="M340,180 A46,46 0 0 0 304,106" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<text class="an-b" x="360" y="160" fill="var(--c3)">~125°</text>
<text class="an-t" x="320" y="276" text-anchor="middle" fill="var(--c3)">NORMAL ADULT</text>
<text class="an-s" x="320" y="292" text-anchor="middle">135° at birth → ~125° (less in women)</text>
</g>
<g>
<path d="M560,250 L560,130 L530,70 M580,250 L580,134 L546,62" fill="none" stroke="var(--ink)" stroke-width="2"/>
<circle cx="532" cy="52" r="22" class="an-bone"/>
<path d="M570,180 A50,50 0 0 0 548,98" fill="none" stroke="var(--c6)" stroke-width="2.5"/>
<text class="an-b" x="590" y="160" fill="var(--c6)">&gt;125°</text>
<text class="an-t" x="560" y="276" text-anchor="middle" fill="var(--c6)">COXA VALGA</text>
<text class="an-s" x="560" y="292" text-anchor="middle">shaft deviates away from midline</text>
</g>
</svg>`

const bloodSvg = `
<svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blood supply of the femoral head in children vs adults">
<style>
.bl-t{fill:var(--ink);font-size:13px;font-weight:700}
.bl-s{fill:var(--muted);font-size:11px}
.bl-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="320" height="240" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="bl-t" x="170" y="34" text-anchor="middle" fill="var(--c1)">CHILD (before ~7 years)</text>
<circle cx="110" cy="110" r="40" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<line x1="72" y1="128" x2="148" y2="92" stroke="var(--c6)" stroke-width="3" stroke-dasharray="5 3"/>
<text class="bl-s" x="110" y="170" text-anchor="middle">growth plate (dashed)</text>
<path d="M60,100 L84,104" stroke="var(--c2)" stroke-width="3"/>
<circle cx="86" cy="104" r="4" fill="var(--c2)"/>
<text class="bl-s" x="166" y="76">artery of the LIGAMENT</text>
<text class="bl-s" x="166" y="90">OF THE HEAD (obturator a.,</text>
<text class="bl-s" x="166" y="104">posterior branch) → epiphysis</text>
<text class="bl-s" x="166" y="128">+ retinacular arteries</text>
<text class="bl-s" x="166" y="142">(medial circumflex)</text>
<text class="bl-b" x="170" y="208" text-anchor="middle">Ligamentum teres artery matters</text>
<text class="bl-s" x="170" y="226" text-anchor="middle">usually atrophied by ~7 years</text>
</g>
<g>
<rect x="350" y="10" width="320" height="240" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="bl-t" x="510" y="34" text-anchor="middle" fill="var(--c3)">ADULT</text>
<circle cx="450" cy="110" r="40" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<path d="M480,140 Q520,160 560,150" fill="none" stroke="var(--ink)" stroke-width="2"/>
<path d="M470,146 Q500,128 484,104" fill="none" stroke="var(--c2)" stroke-width="3"/>
<path d="M486,150 Q522,130 488,92" fill="none" stroke="var(--c2)" stroke-width="3"/>
<text class="bl-s" x="506" y="76">RETINACULAR arteries run up</text>
<text class="bl-s" x="506" y="90">the neck under the capsule's</text>
<text class="bl-s" x="506" y="104">reflected (retinacular) fibers</text>
<text class="bl-s" x="506" y="128">from the arterial ring of the</text>
<text class="bl-s" x="506" y="142">TROCHANTERIC anastomosis</text>
<text class="bl-b" x="510" y="196" text-anchor="middle">Main source: MEDIAL circumflex femoral</text>
<text class="bl-s" x="510" y="216" text-anchor="middle">femoral NECK fracture tears them</text>
<text class="bl-s" x="510" y="232" text-anchor="middle">→ nonunion + AVASCULAR NECROSIS</text>
</g>
</svg>`

export default {
  summary: [
    '**Neck–shaft angles:** **angle of inclination** 115–135° (135° at birth → ~**125°** in adult men; **less in women** with their wider pelvis). **Coxa vara** (<125°): mild **shortening**, **limited abduction**, **Trendelenburg** sign; bilateral → **waddling gait**. **Coxa valga** (>125°). **Angle of torsion** ~**15°** (anteversion): ↑ anteversion → **toe-in (pigeon-toed)** gait; retroversion → **toe-out**.',
    '**SCFE** (ages **10–17**): the capital epiphysis slips off the neck through an injured growth plate, from acute trauma or repetitive shear, especially with **abduction and lateral rotation**; often a **slow slip → progressive coxa vara**; risk of **AVN**. First symptom is often hip discomfort **referred to the knee** (obturator and femoral nerves supply both).',
    '**The joint:** multiaxial **ball-and-socket** synovial joint. The C-shaped (lunate) articular surface is broadest **above**, where weight passes; the **acetabular labrum** deepens it and continues as the **transverse ligament**. The capsule attaches to the **intertrochanteric line in front** but only **halfway along the neck behind**; its reflected **retinacular fibers** carry the head\'s arteries. Ligaments: **iliofemoral** (inverted **Y**, AIIS → intertrochanteric line; **strongest**; limits **extension**), **pubofemoral** (inferomedial), **ischiofemoral** (**weakest**). **Least stable: flexed, adducted, medially rotated.**',
    '**Blood supply:** the head and intracapsular neck get blood from the **trochanteric anastomosis**; the **retinacular arteries** come mainly from the **medial circumflex femoral** (main adult supply). The **artery of the ligament of the head** (obturator) matters in **young children** and usually **atrophies by ~7 years**. Nerves: **femoral, obturator, nerve to quadratus femoris, sciatic** (Hilton\'s law); hip pain may be **referred to the knee**.',
    '**Injuries:** **femoral neck fracture** (>65, women, osteoporosis): leg **shortened and laterally rotated** (iliopsoas pull); retinacular vessels torn → **nonunion/AVN**. **Intertrochanteric fracture** (line between the trochanters; outside the capsule). **Posterior hip dislocation** (most common; **knee hits the dashboard**): limb **shortened and medially rotated** (flexed, adducted); **sciatic nerve** at risk. **Developmental dysplasia (CDH):** girls; **can\'t abduct**; affected limb shorter with **extra thigh skin folds**; Trendelenburg, lurching/waddling gait.',
  ],

  sections: [
    {
      id: 'angles',
      title: 'Femoral neck–shaft angles and their disorders',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the angle matters',
          items: [
            'The femoral neck is a **lever** that holds the shaft away from the pelvis, giving the **abductors** (gluteus medius and minimus) a good line of pull on the greater trochanter.',
            'A **smaller** angle (**coxa vara**) moves the trochanter up toward the ilium: the abductors become **slack and weak** (Trendelenburg sign) and the limb is **shorter**; abduction is limited because the trochanter hits the pelvis.',
            'The angle is **widest at birth** and falls as walking loads the neck; women have a smaller angle because of the **wider pelvis** and more oblique femoral shaft.',
          ],
        },
        { type: 'svg', title: 'Angle of inclination', svg: anglesSvg },
        {
          type: 'table',
          head: ['Term', 'Definition', 'Clinical'],
          rows: [
            ['**Angle of inclination**', 'Neck vs shaft; **115–135°**; **~125°** adult male; 135° at birth', '—'],
            ['**Coxa vara**', 'Angle **<125°**; shaft deviates **toward** midline', '**Mild shortening**, **limited abduction**, **Trendelenburg**; bilateral → **waddling gait** (like bilateral CDH)'],
            ['**Coxa valga**', 'Angle **>125°**; shaft deviates **away** from midline', '—'],
            ['**Angle of torsion**', 'Neck axis vs a line across the posterior femoral condyles; **~15°** in adults (neck tilted forward)', '↑ (**anteversion**) → **toe-in gait (pigeon toes)**; ↓ (**retroversion**) → **toe-out gait (duck feet)**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Slipped capital femoral epiphysis (SCFE)',
          items: [
            'Age **10–17**; the femoral head epiphysis **slips off the neck** through an injured growth plate.',
            'Cause: **acute trauma** or **repetitive microtrauma** that shears the epiphysis, especially with the thigh **abducted and laterally rotated**.',
            'Usually a **slow slip**, producing a **progressive coxa vara**.',
            'Can cause **post-traumatic AVN** of the head.',
            'Common first symptom: **hip discomfort referred to the knee**.',
            { text: 'Classic vignette: an **obese adolescent boy** with a limp and knee pain; hip internal rotation is limited and the thigh **externally rotates on passive flexion**. X-ray shows the "ice cream slipping off the cone." Treat with surgical pinning; avoid weight-bearing.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 3, caption: 'Angle of inclination and angle of torsion.', identify: ['Neck–shaft angle', 'Angle of torsion relative to the condylar axis'] },
        { type: 'slide', n: 4, caption: 'Coxa vara and coxa valga.', identify: ['Decreased angle (coxa vara)', 'Increased angle (coxa valga)'] },
        { type: 'slide', n: 6, caption: 'Slipped capital femoral epiphysis.', identify: ['Stable vs unstable slip', 'Epiphysis displaced from the neck'] },
        { type: 'slide', n: 7, caption: 'Femoral anteversion and retroversion.', identify: ['Toe-in gait (anteversion)', 'Toe-out gait (retroversion)'] },
      ],
    },

    {
      id: 'joint',
      title: 'The hip joint: surfaces, capsule and ligaments',
      nodes: [
        {
          type: 'list',
          title: 'Articular surfaces',
          items: [
            '**Acetabulum**: formed by the fused **ilium, ischium and pubis**. Its hyaline-covered articular surface is **C-shaped (lunate)**, **broadest above** where body weight passes; the central non-articular fossa holds a **fat pad**.',
            '**Acetabular labrum** (fibrocartilage) deepens the rim and bridges the acetabular notch as the **transverse acetabular ligament**.',
            '**Femoral head**: spherical, hyaline-covered except the **fovea capitis**, where the **ligament of the head (ligamentum teres)** attaches; its other end attaches to the transverse ligament and the notch margins.',
          ],
        },
        {
          type: 'list',
          title: 'Capsule and synovium',
          items: [
            'Attached around the labrum and transverse ligament.',
            'On the femur: **anteriorly to the intertrochanteric line**, but **posteriorly only halfway along the neck**. So the whole front of the neck is intracapsular, but the lateral back half is not.',
            'Fibers turn back up the neck to the head as the **retinacular fibers**, which bind down the **arteries supplying the head**.',
            'Synovium lines the capsule, covers the intracapsular neck, both sides of the labrum, the fat pad and the ligament of the head.',
            'The joint cavity often communicates with the **bursa deep to the iliopsoas tendon**.',
          ],
        },
        {
          type: 'table',
          title: 'Ligaments',
          head: ['Ligament', 'Attachments', 'Role'],
          rows: [
            ['**Iliofemoral** (Y ligament of Bigelow)', 'Apex: **AIIS**; base: **intertrochanteric line**; thick margins → **inverted V/Y**', '**Strongest**; limits **extension** (lets you stand with little muscle effort)'],
            ['**Pubofemoral**', 'Superior pubic ramus and obturator crest; deep to the iliofemoral, blends with the capsule', 'Supports the joint **inferomedially**; limits abduction'],
            ['**Ischiofemoral**', 'Posteroinferior acetabular margin; fibers twist laterally into the capsule', '**Weakest** of the three'],
          ],
          caption: 'Stability comes from (1) the **deep acetabulum narrowed by the labrum**, (2) **strong ligaments**, (3) **strong surrounding muscles** (the short rotators).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the hip is least stable flexed, adducted and medially rotated',
          items: [
            'All three ligaments **spiral** around the neck; **extension** winds them tight and screws the head into the socket.',
            'In **flexion** they unwind and slacken. Adding **adduction and medial rotation** points the head toward the thin **posterior** rim and capsule.',
            'That is exactly the position of the knee and hip when a seated passenger\'s knee hits the dashboard → **posterior dislocation**.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Acetabulum: lunate surface, labrum and transverse ligament.', identify: ['Lunate (articular) surface', 'Acetabular labrum', 'Transverse acetabular ligament', 'Acetabular fossa fat pad'] },
        { type: 'slide', n: 10, caption: 'Capsule, retinacular fibers and synovial membrane.', identify: ['Capsule on the intertrochanteric line', 'Retinacular fibers along the neck', 'Ligament of the head'] },
        { type: 'slide', n: 11, caption: 'Iliofemoral ligament (inverted Y).', identify: ['AIIS attachment', 'Intertrochanteric line attachment'] },
        { type: 'slide', n: 12, caption: 'Pubofemoral and ischiofemoral ligaments.', identify: ['Pubofemoral ligament (inferomedial)', 'Ischiofemoral ligament (posterior)'] },
      ],
    },

    {
      id: 'supply',
      title: 'Blood supply, nerves and movements',
      nodes: [
        { type: 'svg', title: 'Femoral head blood supply: child vs adult', svg: bloodSvg },
        {
          type: 'list',
          title: 'Blood supply',
          items: [
            'The head and intracapsular neck are supplied from the **trochanteric anastomosis**.',
            'The **medial and lateral circumflex femoral** arteries form an **arterial ring** around the capsular attachment on the neck.',
            '**Retinacular arteries** rise from this ring, **mainly from the medial circumflex femoral**, and run under the retinacular fibers to the head.',
            'The **artery in the ligament of the head** (obturator artery) is important in **young children** and is usually **atrophied by about 7 years**.',
          ],
        },
        {
          type: 'list',
          title: 'Nerve supply',
          items: [
            '**Femoral**, **obturator**, **nerve to quadratus femoris** and **sciatic** nerves.',
            'The femoral, obturator and sciatic nerves **also supply the knee**, so **hip pain may be referred to the knee**.',
          ],
        },
        {
          type: 'table',
          title: 'Movements',
          head: ['Movement', 'Axis', 'Prime movers', 'Assisted by'],
          rows: [
            ['**Flexion**', 'Transverse (through both acetabula)', '**Iliopsoas**', 'Rectus femoris, sartorius, pectineus'],
            ['**Extension**', 'Transverse', '**Gluteus maximus**, hamstrings', '—'],
            ['**Adduction**', 'AP', '**Adductor longus, brevis, magnus**', 'Gracilis, pectineus'],
            ['**Abduction**', 'AP', '**Gluteus medius and minimus**', 'TFL, sartorius'],
            ['**Medial rotation**', 'Vertical (through the head)', '**TFL**, **anterior fibers of gluteus medius and minimus**', '—'],
            ['**Lateral rotation**', 'Vertical', '**Six short lateral rotators**', 'Gluteus maximus, sartorius'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Blood supply of the head and neck of the femur.', identify: ['Medial and lateral circumflex femoral arteries', 'Retinacular arteries', 'Artery of the ligament of the head'] },
      ],
    },

    {
      id: 'injuries',
      title: 'Fractures, dislocations and dysplasia',
      nodes: [
        {
          type: 'table',
          head: ['Condition', 'Who / mechanism', 'Limb position and key facts'],
          rows: [
            ['**Femoral neck fracture** ("hip fracture")', '**>65**, more often **women** (osteoporosis); often a simple fall', 'Limb **shortened** and **laterally (externally) rotated** (iliopsoas pulls on the shaft). Retinacular vessels torn → **nonunion, AVN of the head**'],
            ['**Intertrochanteric fracture**', '>65, women, osteoporosis', 'Fracture line joins the greater and lesser trochanters; **extracapsular**, so the head\'s blood supply is usually preserved'],
            ['**Posterior hip dislocation**', '**Most common** type; violent force, e.g., **knee hits the dashboard** with the hip flexed', 'Capsule tears **posteroinferiorly**; head passes over the posterior acetabular rim. Limb **medially (internally) rotated** (± shortened, flexed, adducted). **Sciatic nerve** stretched/compressed'],
            ['**Congenital dislocation (developmental dysplasia) of the hip**', 'More common in **girls**; uni- or bilateral', '**Inability to abduct** is characteristic; affected limb **shorter**; lurching or waddling gait; **positive Trendelenburg**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a neck fracture causes AVN but an intertrochanteric fracture usually doesn\'t',
          items: [
            'The adult head depends on **retinacular arteries** running up the **intracapsular neck**.',
            'A neck fracture (especially **subcapital and displaced**) **tears the retinacular fibers and their vessels**, starving the head → **nonunion and avascular necrosis**.',
            'An intertrochanteric fracture is **outside the capsule**, below the arterial ring, so the retinacular vessels usually survive.',
            { text: 'That is why displaced neck fractures in older adults are usually treated with **hemiarthroplasty/total hip replacement**, while intertrochanteric fractures are fixed.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Limb position cheat-sheet',
          items: [
            '**Neck fracture:** shortened + **externally** rotated.',
            '**Posterior dislocation:** shortened + **internally** rotated, flexed, adducted; check the **sciatic nerve** (foot drop from the common fibular part).',
            { text: '**Anterior dislocation** (rare): externally rotated, abducted, extended; femoral vessels/nerve at risk.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Developmental dysplasia: exam findings',
          items: [
            'Asymmetric or **extra skin folds** on the affected thigh: the femur rides up, so the thigh is shorter and its skin bunches.',
            '**Limited abduction** of the flexed hip.',
            { text: 'Newborn screening: **Barlow** (dislocates a reducible hip: adduct + posterior push) and **Ortolani** (reduces it with a "clunk": abduct + lift the greater trochanter); **Galeazzi** sign (uneven knee heights). Ultrasound before ~4–6 months. Risk factors: **female, breech, firstborn, family history**.', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 15, caption: 'Femoral neck fracture: shortened, externally rotated limb.', identify: ['Fracture line across the neck', 'Externally rotated limb'] },
        { type: 'slide', n: 16, caption: 'Intertrochanteric fracture.', identify: ['Fracture between the greater and lesser trochanters'] },
        { type: 'slide', n: 17, caption: 'Posterior dislocation of the hip.', identify: ['Femoral head behind the acetabulum', 'Internally rotated, shortened limb'] },
        { type: 'slide', n: 18, caption: 'Congenital dislocation (dysplasia) of the hip.', identify: ['Asymmetric thigh skin folds', 'Shortened limb', 'Limited abduction'] },
        { type: 'slide', n: 20, caption: 'Pelvis and hip radiograph for landmark identification.', identify: ['Femoral head and neck', 'Greater and lesser trochanters', 'Obturator foramen', 'Sacroiliac joints'] },
        { type: 'slide', n: 23, caption: 'Thigh MRI (T1 axial) at the level of the hip.', identify: ['Tensor fasciae latae', 'Rectus femoris and sartorius', 'Iliopsoas and pectineus', 'Obturator externus and internus', 'Gluteus maximus'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'What is the typical angle of inclination of the femoral neck in an adult male?',
      choices: [
        { text: '~95°', why: 'Severe coxa vara.' },
        { text: '~115°', why: 'Lower limit of the range.' },
        { text: '~125°', why: 'Correct.' },
        { text: '~145°', why: 'Coxa valga.' },
        { text: '~15°', why: 'That is the angle of torsion.' },
      ],
      answer: 2,
      explanation: 'Range **115–135°**; **~125°** in adult males; **135° at birth**; less in women.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Coxa vara is defined as an angle of inclination:',
      choices: [
        { text: 'Greater than 125°', why: 'Coxa valga.' },
        { text: 'Less than 125°, with the shaft deviating toward the midline', why: 'Correct.' },
        { text: 'Greater than 15° of torsion', why: 'Anteversion.' },
        { text: 'Exactly 135°', why: 'Normal at birth.' },
        { text: 'Less than 15° of torsion', why: 'Retroversion.' },
      ],
      answer: 1,
      explanation: '**Varus**: distal segment deviates **toward** the midline → angle **<125°**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Increased femoral anteversion (angle of torsion) produces which gait?',
      choices: [
        { text: 'Toe-out (duck feet)', why: 'Retroversion.' },
        { text: 'Toe-in (pigeon toes)', why: 'Correct.' },
        { text: 'Trendelenburg gait', why: 'Abductor weakness.' },
        { text: 'Steppage gait', why: 'Foot drop.' },
        { text: 'Gluteus maximus lurch', why: 'Inferior gluteal nerve.' },
      ],
      answer: 1,
      explanation: '↑ anteversion → **toe-in**; retroversion → **toe-out**. Normal torsion ~**15°**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which hip ligament is the strongest and limits extension?',
      choices: [
        { text: 'Ischiofemoral', why: 'Weakest.' },
        { text: 'Pubofemoral', why: 'Inferomedial support.' },
        { text: 'Iliofemoral', why: 'Correct.' },
        { text: 'Ligament of the head of the femur', why: 'Carries a small artery; little mechanical role.' },
        { text: 'Transverse acetabular ligament', why: 'Bridges the notch.' },
      ],
      answer: 2,
      explanation: '**Iliofemoral** (inverted Y, AIIS → intertrochanteric line): strongest; limits **extension**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In which position is the hip joint least stable?',
      choices: [
        { text: 'Extended, abducted, laterally rotated', why: 'Close-packed and stable.' },
        { text: 'Flexed, adducted, medially rotated', why: 'Correct.' },
        { text: 'Flexed, abducted, laterally rotated', why: 'Not the least stable.' },
        { text: 'Neutral standing', why: 'Stable.' },
        { text: 'Extended and adducted only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ligaments slacken in flexion; adduction + medial rotation aim the head at the thin posterior capsule.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What is the main source of blood to the femoral head in an adult?',
      choices: [
        { text: 'Artery of the ligament of the head (obturator)', why: 'Important in young children only.' },
        { text: 'Retinacular branches, mainly from the medial circumflex femoral artery', why: 'Correct.' },
        { text: 'Superior gluteal artery directly', why: 'Contributes to the anastomosis, not the main supply.' },
        { text: 'First perforating artery', why: 'Cruciate anastomosis.' },
        { text: 'Nutrient artery of the femur', why: 'Shaft.' },
      ],
      answer: 1,
      explanation: '**Retinacular arteries** from the trochanteric anastomosis, mainly the **medial circumflex femoral**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'By about what age does the artery of the ligament of the head usually atrophy?',
      choices: [
        { text: 'Birth', why: 'Still present.' },
        { text: '7 years', why: 'Correct (lecture).' },
        { text: '20 years', why: 'No.' },
        { text: '50 years', why: 'No.' },
        { text: 'It never atrophies', why: 'It usually does.' },
      ],
      answer: 1,
      explanation: 'Important in young children; usually **atrophied by ~7 years**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where does the hip joint capsule attach on the posterior femoral neck?',
      choices: [
        { text: 'Intertrochanteric line', why: 'That is the anterior attachment.' },
        { text: 'Halfway along the neck', why: 'Correct.' },
        { text: 'Intertrochanteric crest', why: 'No.' },
        { text: 'Lesser trochanter', why: 'No.' },
        { text: 'Head–neck junction only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Anterior: **intertrochanteric line**; posterior: **halfway along the neck**. Reflected **retinacular fibers** carry the head\'s vessels.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which muscle is the prime flexor of the hip?',
      choices: [
        { text: 'Rectus femoris', why: 'Assists.' },
        { text: 'Iliopsoas', why: 'Correct.' },
        { text: 'Sartorius', why: 'Assists.' },
        { text: 'Gluteus maximus', why: 'Extensor.' },
        { text: 'Adductor magnus', why: 'Adductor/extensor.' },
      ],
      answer: 1,
      explanation: 'Flexion: **iliopsoas**, assisted by rectus femoris, sartorius, pectineus.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which muscles are the main medial rotators of the hip?',
      choices: [
        { text: 'The six short lateral rotators', why: 'Lateral rotators.' },
        { text: 'TFL and the anterior fibers of gluteus medius and minimus', why: 'Correct.' },
        { text: 'Gluteus maximus', why: 'Extensor, lateral rotator.' },
        { text: 'Sartorius', why: 'Lateral rotation at the hip.' },
        { text: 'Adductor longus', why: 'Adductor.' },
      ],
      answer: 1,
      explanation: 'Medial rotation: **TFL** + **anterior fibers of medius/minimus**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A femoral neck fracture causes the limb to be:',
      choices: [
        { text: 'Lengthened and internally rotated', why: 'No.' },
        { text: 'Shortened and laterally (externally) rotated', why: 'Correct.' },
        { text: 'Shortened and internally rotated', why: 'Posterior dislocation.' },
        { text: 'Normal length, abducted', why: 'No.' },
        { text: 'Lengthened and abducted', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Neck fracture: **shortened, externally rotated** (iliopsoas pulls the shaft).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which nerve is most at risk in a posterior hip dislocation?',
      choices: [
        { text: 'Femoral', why: 'Anterior dislocation.' },
        { text: 'Obturator', why: 'Less likely.' },
        { text: 'Sciatic', why: 'Correct.' },
        { text: 'Superior gluteal', why: 'Less likely.' },
        { text: 'Lateral femoral cutaneous', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The **sciatic nerve** lies directly behind the hip and is stretched/compressed by the displaced head.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'An 82-year-old woman with osteoporosis falls at home and can\'t bear weight. Her right leg is shortened and externally rotated. X-ray shows a displaced subcapital fracture. Why is she at high risk of avascular necrosis?',
      choices: [
        { text: 'The obturator artery is torn', why: 'Minor contributor in adults.' },
        { text: 'The fracture tears the retinacular arteries (mainly from the medial circumflex femoral) running along the intracapsular neck', why: 'Correct.' },
        { text: 'The femoral artery is occluded', why: 'No.' },
        { text: 'The iliofemoral ligament compresses the head', why: 'No.' },
        { text: 'Osteoporosis alone causes AVN', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Neck fractures rupture the **retinacular fibers and vessels** → **nonunion/AVN**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old front-seat passenger hits his knee on the dashboard in a crash. His right leg is shortened, flexed, adducted and internally rotated, and he can\'t dorsiflex his foot. What is the injury?',
      choices: [
        { text: 'Femoral neck fracture', why: 'External rotation.' },
        { text: 'Posterior hip dislocation with sciatic nerve injury', why: 'Correct.' },
        { text: 'Anterior hip dislocation', why: 'External rotation, abduction.' },
        { text: 'Patellar fracture only', why: 'Doesn\'t explain hip position.' },
        { text: 'SCFE', why: 'Adolescents.' },
      ],
      answer: 1,
      explanation: 'Dashboard injury → **posterior dislocation**; limb **internally rotated**; **sciatic** (common fibular part) injury → foot drop.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 13-year-old overweight boy has had a limp and left knee pain for 6 weeks. The knee exam is normal. When his left hip is flexed passively, the thigh rolls into external rotation; internal rotation is limited. What is the most likely diagnosis and why does the knee hurt?',
      choices: [
        { text: 'Osgood-Schlatter; tibial tuberosity traction', why: 'Knee exam normal.' },
        { text: 'SCFE; hip pain is referred to the knee via nerves supplying both joints', why: 'Correct.' },
        { text: 'Legg-Calvé-Perthes; ligamentum teres torn', why: 'Younger children (4–8).' },
        { text: 'Developmental dysplasia; infants', why: 'Wrong age.' },
        { text: 'Meniscal tear', why: 'Knee exam normal.' },
      ],
      answer: 1,
      explanation: '**SCFE** (10–17): first symptom often **knee pain**; femoral, obturator and sciatic nerves supply hip and knee.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A newborn girl born breech has asymmetric thigh skin folds; the left leg looks shorter and the left hip can\'t be fully abducted when flexed. What is the most likely diagnosis?',
      choices: [
        { text: 'Coxa valga', why: 'Not this presentation.' },
        { text: 'Developmental (congenital) dysplasia of the left hip', why: 'Correct.' },
        { text: 'SCFE', why: 'Adolescents.' },
        { text: 'Femoral neck fracture', why: 'No trauma.' },
        { text: 'Clubfoot', why: 'Foot.' },
      ],
      answer: 1,
      explanation: 'DDH: girls, **limited abduction**, shorter limb, **extra thigh skin folds**; breech is a risk factor.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 9-year-old with bilateral coxa vara walks with a waddling gait. Why does coxa vara cause a positive Trendelenburg sign?',
      choices: [
        { text: 'It paralyzes the superior gluteal nerve', why: 'Mechanical, not neural.' },
        { text: 'The smaller neck–shaft angle brings the greater trochanter closer to the ilium, so the abductors are slack and weak', why: 'Correct.' },
        { text: 'It tightens the iliofemoral ligament', why: 'No.' },
        { text: 'It lengthens the limb', why: 'It shortens it.' },
        { text: 'It causes adductor spasm', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Coxa vara → trochanter rides up, **abductor lever** is lost → Trendelenburg; bilateral → **waddling**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 6-year-old child is noted to walk with the feet turned inward (pigeon-toed). Hip internal rotation is excessive, external rotation reduced. What femoral variation is most likely?',
      choices: [
        { text: 'Femoral retroversion', why: 'Toe-out.' },
        { text: 'Increased femoral anteversion', why: 'Correct.' },
        { text: 'Coxa valga only', why: 'Inclination, not torsion.' },
        { text: 'SCFE', why: 'Older.' },
        { text: 'Posterior dislocation', why: 'No.' },
      ],
      answer: 1,
      explanation: '↑ **angle of torsion (anteversion)** → **toe-in** gait.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 74-year-old man falls and can\'t walk. X-ray shows a fracture line running from the greater to the lesser trochanter. Compared with a subcapital fracture, what is the main implication?',
      choices: [
        { text: 'Higher risk of AVN', why: 'Lower: extracapsular.' },
        { text: 'It is extracapsular, so the retinacular blood supply to the head is usually preserved', why: 'Correct.' },
        { text: 'The sciatic nerve is always injured', why: 'No.' },
        { text: 'It occurs only in adolescents', why: '>65.' },
        { text: 'It can\'t be fixed surgically', why: 'Usually fixed.' },
      ],
      answer: 1,
      explanation: '**Intertrochanteric** = extracapsular; head perfusion is usually maintained, unlike neck fractures.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old with hip osteoarthritis complains mainly of anterior thigh and medial knee pain; the knee exam is normal. Why?',
      choices: [
        { text: 'The femoral and obturator nerves supply both the hip and the knee, so hip pain is referred', why: 'Correct.' },
        { text: 'The sciatic nerve is compressed', why: 'Posterior pain.' },
        { text: 'Lymph from the hip drains to the knee', why: 'No.' },
        { text: 'Meralgia paresthetica', why: 'Lateral thigh, sensory.' },
        { text: 'The pubofemoral ligament inserts at the knee', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hilton\'s law: nerves to a joint also supply the muscles and skin over it; **femoral, obturator, sciatic** supply both hip and knee.',
      omm: false,
    },
  ],
}
