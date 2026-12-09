// Source: ANATOMY/10_KneeJoint (with voiceover).pptx — Kamal Abouzaid, MD, PhD (34 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const qSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Q-angle, genu varum and genu valgum">
<style>
.q-t{fill:var(--ink);font-size:13px;font-weight:700}
.q-s{fill:var(--muted);font-size:11px}
.q-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="q-t" x="340" y="18" text-anchor="middle">Right lower limb, anterior view (lateral = left)</text>
<g>
<line x1="60" y1="40" x2="110" y2="150" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<line x1="110" y1="150" x2="110" y2="260" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<circle cx="110" cy="150" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<line x1="110" y1="150" x2="110" y2="70" stroke="var(--c5)" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M110,110 A40,40 0 0 0 92,114" fill="none" stroke="var(--c5)" stroke-width="2.5"/>
<text class="q-s" x="52" y="34" text-anchor="middle">ASIS</text>
<text class="q-b" x="130" y="104" fill="var(--c5)">Q-angle</text>
<text class="q-t" x="110" y="276" text-anchor="middle">NORMAL</text>
<text class="q-s" x="110" y="290" text-anchor="middle">♂ 14° · ♀ 17°</text>
</g>
<g>
<line x1="300" y1="40" x2="318" y2="150" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<line x1="318" y1="150" x2="296" y2="260" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<circle cx="318" cy="150" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<path d="M330,140 Q340,150 330,160" fill="none" stroke="var(--c2)" stroke-width="3"/>
<text class="q-b" x="344" y="140" fill="var(--c2)">MEDIAL</text>
<text class="q-b" x="344" y="154" fill="var(--c2)">compartment</text>
<text class="q-s" x="344" y="168">overloaded → OA</text>
<text class="q-t" x="320" y="276" text-anchor="middle" fill="var(--c2)">GENU VARUM (bowleg)</text>
<text class="q-s" x="320" y="290" text-anchor="middle">small Q-angle; femur too vertical</text>
</g>
<g>
<line x1="510" y1="40" x2="580" y2="150" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<line x1="580" y1="150" x2="560" y2="260" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
<circle cx="580" cy="150" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<path d="M568,140 Q558,150 568,160" fill="none" stroke="var(--c6)" stroke-width="3"/>
<text class="q-b" x="550" y="130" text-anchor="end" fill="var(--c6)">LATERAL</text>
<text class="q-b" x="550" y="144" text-anchor="end" fill="var(--c6)">compartment</text>
<text class="q-s" x="550" y="158" text-anchor="end">overloaded → OA</text>
<text class="q-t" x="560" y="276" text-anchor="middle" fill="var(--c6)">GENU VALGUM (knock-knee)</text>
<text class="q-s" x="560" y="290" text-anchor="middle">large Q-angle (&gt;17°)</text>
</g>
</svg>`

const ligSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Knee ligaments: what each prevents, how it tears and how it is tested">
<style>
.lg-t{fill:var(--ink);font-size:13px;font-weight:700}
.lg-s{fill:var(--muted);font-size:11px}
.lg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<g>
<rect x="10" y="10" width="320" height="140" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lg-t" x="170" y="32" text-anchor="middle" fill="var(--c1)">ACL</text>
<text class="lg-s" x="26" y="54">anterior tibia → posteromedial LATERAL femoral condyle</text>
<text class="lg-b" x="26" y="76">Stops: tibia sliding ANTERIOR on femur</text>
<text class="lg-s" x="26" y="96">Tear: non-contact pivot, foot planted, knee</text>
<text class="lg-s" x="26" y="110">slightly flexed; hyperextension</text>
<text class="lg-b" x="26" y="134">Test: ANTERIOR drawer (+ Lachman)</text>
</g>
<g>
<rect x="350" y="10" width="320" height="140" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="lg-t" x="510" y="32" text-anchor="middle" fill="var(--c3)">PCL</text>
<text class="lg-s" x="366" y="54">posterior tibia → anterolateral MEDIAL femoral condyle</text>
<text class="lg-b" x="366" y="76">Stops: tibia sliding POSTERIOR on femur</text>
<text class="lg-s" x="366" y="96">Tear: fall on the FLEXED knee (tibial</text>
<text class="lg-s" x="366" y="110">tuberosity hit); dashboard injury</text>
<text class="lg-b" x="366" y="134">Test: POSTERIOR drawer, posterior sag</text>
</g>
<g>
<rect x="10" y="160" width="320" height="150" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="lg-t" x="170" y="182" text-anchor="middle" fill="var(--c6)">MCL (tibial collateral)</text>
<text class="lg-s" x="26" y="204">flat, broad; FUSED to capsule + MEDIAL MENISCUS</text>
<text class="lg-b" x="26" y="226">Stops: VALGUS (abduction) at the knee</text>
<text class="lg-s" x="26" y="246">Tear: blow to the LATERAL side of the extended</text>
<text class="lg-s" x="26" y="260">knee; often takes the medial meniscus with it</text>
<text class="lg-b" x="26" y="286">Test: VALGUS stress</text>
</g>
<g>
<rect x="350" y="160" width="320" height="150" rx="12" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="lg-t" x="510" y="182" text-anchor="middle" fill="var(--c5)">LCL (fibular collateral)</text>
<text class="lg-s" x="366" y="204">cord-like; NOT attached to capsule or lateral</text>
<text class="lg-s" x="366" y="218">meniscus (popliteus tendon passes between)</text>
<text class="lg-b" x="366" y="240">Stops: VARUS (adduction) at the knee</text>
<text class="lg-s" x="366" y="260">Tear: blow to the MEDIAL side of the knee</text>
<text class="lg-b" x="366" y="286">Test: VARUS stress</text>
</g>
</svg>`

export default {
  summary: [
    '**Q-angle** (ASIS → mid-patella vs patella → tibial tuberosity): **14° in men, 17° in women** (wider pelvis). **Genu varum** (bowleg; small Q-angle) loads the **medial** compartment → medial OA. **Genu valgum** (knock-knee; Q-angle >17°) loads the **lateral** meniscus and condyles → lateral OA. A high Q-angle also drives **chondromalacia patellae** (anterior knee pain on stairs; young adults, women).',
    '**Knee = compound synovial joint:** two condylar femorotibial joints + a saddle femoropatellar joint. Capsule is **deficient above the patella** (suprapatellar bursa continuous with the joint), has a posterolateral gap for **popliteus**, and is firmly attached to the **medial meniscus**. **MCL** (flat; fused to capsule and **medial meniscus**) resists **valgus**; **LCL** (cord-like; **free** of capsule and lateral meniscus) resists **varus**. **ACL** (anterior tibia → lateral condyle) stops **anterior** tibial glide; **PCL** (posterior tibia → medial condyle) stops **posterior** glide. Cruciates are **inside the capsule but outside the synovium**.',
    '**Menisci:** C-shaped **medial** (attached to the MCL → **less mobile → torn more often**) and nearly circular **lateral** (mobile; popliteus attaches to its posterior horn; **meniscofemoral ligaments**). Avascular except the **peripheral** rim (peripheral tears can heal). Mechanism: **axial load + rotation**. **Unhappy triad (O\'Donoghue): ACL + MCL + medial meniscus** from a valgus blow to the flexed, twisting knee.',
    '**Locking ("screw-home"):** in the last **30°** of extension (most in the last 5°), with the foot planted, the shorter lateral condyle finishes first and the femur **medially rotates on the tibia** around the taut ACL (foot off the ground: tibia rotates laterally), driven by the **quadriceps (vastus medialis)**. Locked, the knee stands extended with minimal effort. **Unlocking** = lateral rotation of the femur on the tibia by **popliteus**. Rotation is possible only with the knee **flexed** (collaterals slack): biceps laterally rotates; popliteus, pes anserinus and semimembranosus medially rotate.',
    '**Bursae (about 12):** **prepatellar** ("**housemaid\'s knee**": friction between skin and patella in people working on their knees); **subcutaneous infrapatellar** (skin vs tibial tuberosity; kneelers too); **deep infrapatellar** (patellar tendon overuse); **suprapatellar** (communicates with the joint: thigh fullness = **effusion**; aspirate here). **Baker (popliteal) cyst:** a distended **gastrocnemius or semimembranosus** bursa connected to the joint by a narrow stalk, almost always from **chronic effusion**; a large one can compress the **tibial nerve** (calf/sole symptoms, weak plantarflexion).',
  ],

  sections: [
    {
      id: 'alignment',
      title: 'Q-angle, genu varum and genu valgum',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why there is a Q-angle at all',
          items: [
            'The femur runs **diagonally** in the thigh (hips are wider apart than knees) while the tibia is almost **vertical**.',
            'The angle between them at the knee is the **Q-angle**: measure a line from the **ASIS to the middle of the patella** and a vertical line from the **middle of the patella through the tibial tuberosity**.',
            'Women have a **wider pelvis**, so the femur is more oblique and the Q-angle larger (**17° vs 14°**). A larger angle means a stronger **lateral pull** on the patella.',
          ],
        },
        { type: 'svg', title: 'Q-angle and knee alignment', svg: qSvg },
        {
          type: 'table',
          head: ['', 'Genu varum (bowleg)', 'Genu valgum (knock-knee)'],
          rows: [
            ['**Angulation**', 'Leg angled **medially** relative to the thigh; femur abnormally **vertical**', 'Leg angled **laterally** relative to the thigh'],
            ['**Q-angle**', '**Small**', '**Large (>17°)**'],
            ['**Overloaded side**', '**Medial** compartment', '**Lateral** meniscus and lateral femoral/tibial condyles'],
            ['**Result**', '**Medial compartment OA**', '**Lateral compartment OA**'],
          ],
        },
        { type: 'slide', n: 3, caption: 'Measuring the Q-angle.', identify: ['Line from the ASIS to the middle of the patella', 'Line through the patella and tibial tuberosity'] },
        { type: 'slide', n: 4, caption: 'Genu varum and genu valgum.', identify: ['Bowleg: medial compartment loaded', 'Knock-knee: lateral compartment loaded'] },
      ],
    },

    {
      id: 'structure',
      title: 'Articular surfaces, capsule, ligaments and menisci',
      nodes: [
        {
          type: 'list',
          title: 'Articular surfaces',
          items: [
            'Compound synovial joint: **two condylar femorotibial joints** + one **saddle femoropatellar** joint.',
            'Condyles are **asymmetrical**: the **medial femoral condyle** is narrower, longer and more curved; the medial tibial condyle is **oval**, the lateral one **circular**.',
            'The patella\'s articular surface is split by a vertical ridge into a **large lateral** and **small medial** facet.',
          ],
        },
        {
          type: 'list',
          title: 'Capsule',
          items: [
            'Femur: posteriorly to the condylar margins and intercondylar fossa; medially to the articular margins; laterally to the margins of the **groove for popliteus**; in front it blends with the **patellar retinacula**.',
            '**Deficient above the patella**, so the **suprapatellar bursa** is continuous with the joint cavity.',
            'Tibia: to the condylar margins, with a **posterolateral gap** for the **popliteus tendon**; firmly attached to the **medial meniscus**; deeply to the **coronary ligaments** (meniscotibial).',
          ],
        },
        { type: 'svg', title: 'The four main ligaments', svg: ligSvg },
        {
          type: 'table',
          title: 'Ligaments in detail',
          head: ['Ligament', 'Attachments', 'Function'],
          rows: [
            ['**Tibial collateral (MCL)**', 'Medial femoral epicondyle (just below the adductor tubercle) → upper medial tibia; flat, triangular; posterior part **fused to the capsule and medial meniscus**', 'Prevents excessive **abduction (valgus)**'],
            ['**Fibular collateral (LCL)**', 'Lateral femoral epicondyle (just above popliteus) → **fibular head**, under the biceps tendon (bursa between); cord-like; **not attached to the capsule or lateral meniscus**', 'Prevents excessive **adduction (varus)**'],
            ['**Anterior cruciate (ACL)**', '**Anterior** intercondylar tibia → posteromedial surface of the **lateral** femoral condyle (twisting superolaterally)', 'Prevents **anterior** glide of the tibia on the femur'],
            ['**Posterior cruciate (PCL)**', '**Posterior** intercondylar tibia → anterolateral **medial** femoral condyle', 'Prevents **posterior** glide of the tibia on the femur'],
            ['**Oblique popliteal**', 'Expansion of the **semimembranosus** tendon to the intercondylar fossa/lateral condyle', 'Strengthens the back of the capsule'],
            ['**Arcuate popliteal**', 'From the fibular head, arching over popliteus, to the intercondylar area', 'Posterolateral support'],
          ],
          caption: 'Cruciates are named for their **tibial** attachments; they lie **within the capsule but outside the synovial membrane**.',
        },
        {
          type: 'table',
          title: 'Menisci',
          head: ['', 'Medial meniscus', 'Lateral meniscus'],
          rows: [
            ['**Shape**', 'Almost **semicircular (C)**', 'Almost **circular (O)**'],
            ['**Horns**', 'Anterior horn in front of the ACL; posterior horn in front of the PCL', 'Anterior horn behind the ACL; posterior horn in front of the PCL'],
            ['**Attachments**', '**Firmly adherent to the MCL** (via the capsule)', 'Free of the LCL; **popliteus** fibers attach to its posterior end (controls its motion); **meniscofemoral ligaments** to the medial condyle'],
            ['**Mobility**', '**Less mobile**', '**More mobile**'],
            ['**Injury**', '**Torn more often**; usually with MCL/ACL tears', 'Rarely tears (mobile)'],
          ],
          caption: 'Both: crescentic fibrocartilage, wedge-shaped (thick periphery), **avascular except the peripheral zone**. A **transverse ligament** joins their anterior ends.',
        },
        {
          type: 'list',
          title: 'Synovium, blood and nerves',
          items: [
            'Synovium lines the capsule, is pushed away by the **popliteus tendon and cruciates**, extends up as the **suprapatellar bursa**, and forms the **infrapatellar (median) fold** and **alar folds** around the infrapatellar fat pad.',
            '**Blood (genicular anastomosis):** 5 genicular branches of the popliteal, **descending genicular** (femoral), descending branch of the **lateral circumflex femoral**, **recurrent branches of the anterior tibial**, **circumflex fibular**.',
            '**Nerves:** femoral (branches to the vasti, especially **vastus medialis**), sciatic (**genicular branches of tibial and common fibular**), and the **posterior division of the obturator**.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Tibial and fibular collateral ligaments.', identify: ['MCL fused with the capsule and medial meniscus', 'LCL separate from the capsule', 'Popliteus tendon'] },
        { type: 'slide', n: 8, caption: 'Anterior and posterior cruciate ligaments.', identify: ['ACL from the anterior tibia to the lateral condyle', 'PCL from the posterior tibia to the medial condyle'] },
        { type: 'slide', n: 10, caption: 'Menisci from above.', identify: ['Medial meniscus (C-shaped)', 'Lateral meniscus (O-shaped)', 'Horn attachments around the cruciates'] },
        { type: 'slide', n: 11, caption: 'Lateral meniscus, meniscofemoral ligaments and popliteus attachment.', identify: ['Meniscofemoral ligament', 'Transverse ligament', 'Popliteus attachment'] },
      ],
    },

    {
      id: 'movement',
      title: 'Movements, locking and unlocking',
      nodes: [
        {
          type: 'table',
          head: ['Movement', 'Muscles'],
          rows: [
            ['**Flexion**', '**Hamstrings**; assisted by popliteus, gracilis, sartorius, gastrocnemius'],
            ['**Extension**', '**Quadriceps**; assisted by TFL'],
            ['**Lateral rotation** (knee flexed)', '**Biceps femoris**'],
            ['**Medial rotation** (knee flexed)', '**Popliteus**, **pes anserinus** muscles, **semimembranosus**'],
          ],
          caption: 'Rotation is possible **only with the knee flexed**, when both collateral ligaments are **relaxed**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Locking (screw-home) and unlocking',
          items: [
            'The **medial femoral condyle is longer** than the lateral one.',
            'Foot on the ground, knee extending: the **shorter lateral condyle** completes its roll **~30° short of full extension**. The longer **medial condyle keeps gliding back**, so the femur **rotates medially on the tibia** around the **taut ACL**.',
            'Foot off the ground: the same thing happens as the **tibia rotates laterally** on the fixed femur.',
            'Produced by the **quadriceps**, especially **vastus medialis**. In the locked position the ligaments are taut and you can stand with **little muscle effort** (TFL alone can hold it).',
            '**Unlocking**: reverse the rotation (**lateral rotation of the femur on the tibia**), done by **popliteus acting from below**. Only then can the knee flex.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Bursae around the knee.', identify: ['Prepatellar and infrapatellar bursae', 'Suprapatellar bursa', 'Pes anserine bursa', 'Gastrocnemius and semimembranosus bursae'] },
        { type: 'slide', n: 16, caption: 'Locking and unlocking of the knee.', identify: ['Medial rotation of the femur on the tibia in full extension', 'Popliteus unlocking'] },
      ],
    },

    {
      id: 'injuries',
      title: 'Knee injuries',
      nodes: [
        {
          type: 'table',
          head: ['Injury', 'Mechanism', 'Signs'],
          rows: [
            ['**ACL tear**', '**Sudden acceleration–deceleration + twisting**, often **non-contact**: foot planted, knee slightly flexed, change of direction. Also hyperextension or a strong anterior force on the femur with the knee semiflexed', 'Free tibia slides **anteriorly** under the fixed femur: **anterior drawer sign**'],
            ['**PCL tear**', '**Fall on the flexed knee** (force on the tibial tuberosity); **dashboard** impact on the proximal tibia', '**Posterior drawer sign**; **posterior sag sign**'],
            ['**MCL tear**', '**Blow to the lateral side** of the extended knee (**valgus** stress); twisting the flexed knee while running', '**Positive valgus test**; **McMurray** positive if the medial meniscus is torn too'],
            ['**Unhappy triad (O\'Donoghue)**', 'MCL tears, pulls off the **medial meniscus**, then the **ACL** tears', '"**M And Ms**": **M**CL, **A**CL, **M**edial meniscus'],
            ['**Meniscal tear**', '**Axial loading + rotation**', 'Medial more common (with MCL/ACL tears); peripheral tears may heal; otherwise repair or removal'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the medial meniscus tears more often',
          items: [
            'It is **firmly bound to the MCL and capsule**, so it can\'t slide out of the way when the femur rotates and grinds on it.',
            'A **valgus** blow stretches the MCL, which **drags the medial meniscus** with it.',
            'The lateral meniscus is **free of the LCL** and is pulled back by **popliteus**, so it escapes.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Meniscal rotation pain: lecture vs common texts',
          items: [
            'The slide says **pain on medial rotation** of the tibia indicates a **medial** meniscus tear, and lateral rotation a **lateral** tear.',
            'The standard **McMurray test** pairs it the other way: **external (lateral) rotation** of the tibia (with valgus) loads the **medial** meniscus; **internal (medial) rotation** (with varus) loads the **lateral** meniscus.',
            'For your course exam, use the lecture\'s wording if asked directly; for COMLEX/Step physical-exam questions, use the McMurray convention. Worth confirming with the lecturer.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Board extras',
          beyondLecture: true,
          items: [
            '**Lachman test** (anterior drawer at 20–30° of flexion) is the most sensitive exam for an ACL tear; ACL tears often cause a **pop and rapid hemarthrosis**.',
            'In acute sports injuries, the **lateral** meniscus is actually torn about as often as the medial with an ACL tear; the "triad" teaching is classic, not universal.',
            'Meniscal tear symptoms: **joint-line tenderness**, catching/**locking**, effusion developing over hours.',
          ],
        },
        {
          type: 'table',
          title: 'Bursitis and cysts',
          head: ['Condition', 'Cause / location', 'Clue'],
          rows: [
            ['**Prepatellar bursitis ("housemaid\'s knee")**', 'Friction between **skin and patella**', 'Fluctuant swelling **in front of the patella**; people who work on their knees'],
            ['**Subcutaneous infrapatellar bursitis**', 'Friction between **skin and tibial tuberosity**', 'Swelling over the tuberosity; also kneelers ("clergyman\'s knee")'],
            ['**Deep infrapatellar bursitis**', 'Overuse friction between the **patellar tendon** and structures behind it', 'Pain deep to the patellar ligament'],
            ['**Pes anserine bursitis**', 'Between the SGT tendons and the tibia/MCL', 'Medial knee pain below the joint line'],
            ['**Knee effusion**', 'Suprapatellar bursa communicates with the joint', '**Fullness above the patella**; aspirate here'],
            ['**Baker (popliteal) cyst**', 'Enlarged **gastrocnemius or semimembranosus** bursa connected by a narrow stalk; almost always from **chronic effusion**', 'Popliteal swelling; large ones compress the **tibial nerve** → calf/sole symptoms, weak plantarflexion; may need excision'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Chondromalacia patellae (runner\'s knee)',
          items: [
            'Microtrauma to the **articular cartilage of the patella** → patellofemoral pain.',
            '**Young adults, more in women**; **anterior knee pain on stairs**.',
            'Causes: **high Q-angle** (patellar tracking), **overuse**, **direct blow**.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Chondromalacia patellae.', identify: ['Softened patellar cartilage', 'Patellofemoral joint'] },
        { type: 'slide', n: 18, caption: 'ACL injury and the anterior drawer sign.', identify: ['Non-contact pivot mechanism', 'Anterior drawer'] },
        { type: 'slide', n: 19, caption: 'PCL injury and the posterior drawer/sag sign.', identify: ['Fall on the flexed knee', 'Posterior sag of the tibia'] },
        { type: 'slide', n: 20, caption: 'MCL injury and the unhappy triad.', identify: ['Valgus blow to the lateral knee', 'Medial meniscus detached with the MCL'] },
        { type: 'slide', n: 21, caption: 'Meniscal tears.', identify: ['Peripheral (vascular) zone', 'Medial vs lateral meniscus'] },
        { type: 'slide', n: 22, caption: 'Prepatellar and infrapatellar bursitis; knee effusion.', identify: ['Prepatellar swelling (housemaid\'s knee)', 'Subcutaneous infrapatellar bursitis', 'Suprapatellar fullness from effusion'] },
        { type: 'slide', n: 23, caption: 'Popliteal (Baker) cyst.', identify: ['Cyst in the popliteal fossa', 'Stalk communicating with the joint'] },
        { type: 'slide', n: 28, caption: 'Knee MRI, T1 coronal.', identify: ['ACL and PCL', 'Tibial and fibular collateral ligaments', 'Medial and lateral menisci'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Why is the Q-angle typically larger in women?',
      choices: [
        { text: 'Longer tibia', why: 'Not the reason.' },
        { text: 'Wider pelvis makes the femur more oblique', why: 'Correct.' },
        { text: 'Weaker vastus medialis', why: 'Not the anatomic reason.' },
        { text: 'Larger patella', why: 'No.' },
        { text: 'Shorter femoral neck', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Q-angle: **14° men, 17° women**, from the **wider pelvis**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Genu varum predisposes to osteoarthritis of which compartment?',
      choices: [
        { text: 'Lateral', why: 'Genu valgum.' },
        { text: 'Medial', why: 'Correct.' },
        { text: 'Patellofemoral only', why: 'No.' },
        { text: 'Neither', why: 'No.' },
        { text: 'Proximal tibiofibular', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bowleg (small Q-angle) → excess pressure **medially** → medial OA.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which ligament prevents anterior displacement of the tibia on the femur?',
      choices: [
        { text: 'PCL', why: 'Posterior displacement.' },
        { text: 'ACL', why: 'Correct.' },
        { text: 'MCL', why: 'Valgus.' },
        { text: 'LCL', why: 'Varus.' },
        { text: 'Oblique popliteal', why: 'Posterior capsule.' },
      ],
      answer: 1,
      explanation: '**ACL** → anterior drawer; **PCL** → posterior drawer.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The ACL attaches superiorly to the:',
      choices: [
        { text: 'Anterolateral medial femoral condyle', why: 'PCL.' },
        { text: 'Posteromedial surface of the lateral femoral condyle', why: 'Correct.' },
        { text: 'Adductor tubercle', why: 'No.' },
        { text: 'Lateral epicondyle', why: 'LCL.' },
        { text: 'Medial meniscus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'ACL: anterior tibia → **lateral** condyle; PCL: posterior tibia → **medial** condyle.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about the collateral ligaments is correct?',
      choices: [
        { text: 'The LCL is fused to the lateral meniscus', why: 'It is free of it.' },
        { text: 'The MCL is firmly attached to the capsule and medial meniscus', why: 'Correct.' },
        { text: 'The MCL prevents varus', why: 'Valgus.' },
        { text: 'The LCL attaches to the tibia', why: 'Fibular head.' },
        { text: 'Both are inside the synovial membrane', why: 'No.' },
      ],
      answer: 1,
      explanation: 'MCL (flat) fused to capsule/medial meniscus; resists **valgus**. LCL (cord-like) free; resists **varus**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why is the medial meniscus injured more often than the lateral?',
      choices: [
        { text: 'It is more vascular', why: 'No.' },
        { text: 'It is attached to the MCL and less mobile', why: 'Correct.' },
        { text: 'It is circular', why: 'It is C-shaped.' },
        { text: 'Popliteus pulls it', why: 'Popliteus attaches to the lateral meniscus.' },
        { text: 'It bears no weight', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Firm attachment to the **MCL** limits mobility; the lateral meniscus is mobile (popliteus).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which muscle unlocks the fully extended knee?',
      choices: [
        { text: 'Vastus medialis', why: 'Locks it.' },
        { text: 'Popliteus', why: 'Correct.' },
        { text: 'Biceps femoris', why: 'Lateral rotation of the flexed knee.' },
        { text: 'Gastrocnemius', why: 'Flexor, not the unlocker.' },
        { text: 'TFL', why: 'Can hold extension.' },
      ],
      answer: 1,
      explanation: '**Popliteus** laterally rotates the femur on the tibia (from below).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'During the locking mechanism with the foot planted, the femur:',
      choices: [
        { text: 'Laterally rotates on the tibia', why: 'That is unlocking.' },
        { text: 'Medially rotates on the tibia around the taut ACL', why: 'Correct.' },
        { text: 'Abducts', why: 'No.' },
        { text: 'Translates posteriorly', why: 'No.' },
        { text: 'Doesn\'t move', why: 'It rotates.' },
      ],
      answer: 1,
      explanation: 'The longer medial condyle keeps gliding back → **medial rotation of the femur** (last 30°).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which bursa communicates freely with the knee joint cavity?',
      choices: [
        { text: 'Prepatellar', why: 'Subcutaneous.' },
        { text: 'Subcutaneous infrapatellar', why: 'Subcutaneous.' },
        { text: 'Suprapatellar', why: 'Correct.' },
        { text: 'Pes anserine', why: 'No.' },
        { text: 'Bursa between biceps and LCL', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The capsule is deficient above the patella; the **suprapatellar bursa** is part of the joint cavity.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The "unhappy triad" consists of injury to:',
      choices: [
        { text: 'ACL, PCL, lateral meniscus', why: 'No.' },
        { text: 'ACL, MCL, medial meniscus', why: 'Correct.' },
        { text: 'MCL, LCL, ACL', why: 'No.' },
        { text: 'PCL, MCL, lateral meniscus', why: 'No.' },
        { text: 'Patellar ligament, ACL, MCL', why: 'No.' },
      ],
      answer: 1,
      explanation: 'O\'Donoghue: **MCL + medial meniscus + ACL** ("M And Ms").',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Knee rotation is possible only when the knee is flexed because:',
      choices: [
        { text: 'The cruciates are slack in extension', why: 'They are taut in extension.' },
        { text: 'The collateral ligaments relax in flexion', why: 'Correct.' },
        { text: 'The patella blocks rotation in extension', why: 'No.' },
        { text: 'Popliteus is inactive in flexion', why: 'No.' },
        { text: 'The menisci are removed', why: 'No.' },
      ],
      answer: 1,
      explanation: 'In flexion the **collaterals are relaxed**, allowing rotation about a vertical axis.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A Baker cyst is most often an enlarged:',
      choices: [
        { text: 'Prepatellar bursa', why: 'Anterior.' },
        { text: 'Gastrocnemius or semimembranosus bursa communicating with the joint', why: 'Correct.' },
        { text: 'Suprapatellar bursa', why: 'Anterior thigh.' },
        { text: 'Pes anserine bursa', why: 'Medial.' },
        { text: 'Subcutaneous infrapatellar bursa', why: 'Anterior.' },
      ],
      answer: 1,
      explanation: 'Popliteal cyst: distended **gastrocnemius/semimembranosus** bursa via a narrow stalk; from chronic effusion.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old soccer player plants her foot and cuts sharply without contact, feels a "pop," and her knee swells within an hour. With the knee flexed and foot stabilized, the tibia pulls forward excessively. What is torn?',
      choices: [
        { text: 'PCL', why: 'Posterior drawer.' },
        { text: 'ACL', why: 'Correct.' },
        { text: 'LCL', why: 'Varus laxity.' },
        { text: 'Patellar ligament', why: 'Can\'t extend.' },
        { text: 'Lateral meniscus only', why: 'No drawer laxity.' },
      ],
      answer: 1,
      explanation: 'Non-contact pivot, rapid hemarthrosis, **anterior drawer** = **ACL**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 35-year-old driver\'s flexed knee hits the dashboard. With his hips and knees flexed to 90°, the proximal tibia sags backward. What is injured?',
      choices: [
        { text: 'ACL', why: 'Anterior.' },
        { text: 'PCL', why: 'Correct.' },
        { text: 'MCL', why: 'Valgus.' },
        { text: 'Medial meniscus', why: 'No sag.' },
        { text: 'Hip only', why: 'Knee finding.' },
      ],
      answer: 1,
      explanation: 'Dashboard or fall on the flexed knee → **PCL**; **posterior sag/drawer**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A football player is hit on the lateral side of his planted, slightly flexed right knee. He has medial knee pain, laxity on valgus stress, an anterior drawer sign, and medial joint-line tenderness. Which injuries are present?',
      choices: [
        { text: 'LCL, PCL, lateral meniscus', why: 'Wrong side.' },
        { text: 'MCL, ACL, medial meniscus (unhappy triad)', why: 'Correct.' },
        { text: 'MCL alone', why: 'Drawer and joint-line findings.' },
        { text: 'Patellar dislocation', why: 'No.' },
        { text: 'PCL and LCL', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Valgus blow → **MCL** → drags **medial meniscus** → **ACL**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 42-year-old tile installer has a soft, fluctuant swelling directly over the front of the patella. The knee moves fully without pain. What is the diagnosis?',
      choices: [
        { text: 'Knee effusion', why: 'Would be suprapatellar and limit motion.' },
        { text: 'Prepatellar bursitis (housemaid\'s knee)', why: 'Correct.' },
        { text: 'Baker cyst', why: 'Posterior.' },
        { text: 'Osgood-Schlatter', why: 'Adolescent tibial tuberosity.' },
        { text: 'Patellar fracture', why: 'Trauma, can\'t extend.' },
      ],
      answer: 1,
      explanation: 'Friction between **skin and patella** in people who kneel.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 60-year-old with knee OA and recurring effusions has a swelling behind the knee and new tingling in the sole with weak plantarflexion. Which nerve is compressed?',
      choices: [
        { text: 'Common fibular', why: 'Dorsum/eversion/dorsiflexion.' },
        { text: 'Tibial', why: 'Correct.' },
        { text: 'Saphenous', why: 'Medial leg.' },
        { text: 'Femoral', why: 'Quadriceps.' },
        { text: 'Obturator', why: 'Adductors.' },
      ],
      answer: 1,
      explanation: 'Large **Baker cyst** → **tibial nerve** compression (sole sensation, plantarflexion).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 23-year-old woman runner has anterior knee pain going up and down stairs and after sitting long periods. She has a large Q-angle; ligament tests are normal. What is the likely diagnosis?',
      choices: [
        { text: 'ACL tear', why: 'Ligaments normal.' },
        { text: 'Chondromalacia patellae', why: 'Correct.' },
        { text: 'Prepatellar bursitis', why: 'Swelling over the patella.' },
        { text: 'Baker cyst', why: 'Posterior.' },
        { text: 'Meniscal tear', why: 'Joint-line, locking.' },
      ],
      answer: 1,
      explanation: '**Runner\'s knee**: young women, stairs, **high Q-angle** disturbing patellar tracking.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 30-year-old\'s knee swells after a twisting injury; there is fullness in the lower anterior thigh above the patella. Where should fluid be aspirated, and why?',
      choices: [
        { text: 'Prepatellar bursa; it is the joint', why: 'It doesn\'t communicate.' },
        { text: 'Suprapatellar bursa; it communicates freely with the joint cavity', why: 'Correct.' },
        { text: 'Popliteal fossa; deepest point', why: 'Neurovascular risk.' },
        { text: 'Pes anserine bursa', why: 'Separate.' },
        { text: 'Infrapatellar fat pad', why: 'Not a fluid space.' },
      ],
      answer: 1,
      explanation: 'Fullness above the patella = **effusion** in the suprapatellar bursa; aspirate there.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old basketball player twists his loaded, flexed knee and now has medial joint-line pain and intermittent catching. Which statement fits?',
      choices: [
        { text: 'A peripheral meniscal tear can never heal', why: 'Peripheral zone is vascular and may heal.' },
        { text: 'Axial loading + rotation tore the medial meniscus, which is less mobile because of its MCL attachment', why: 'Correct.' },
        { text: 'The lateral meniscus is more commonly torn because it is fixed', why: 'Reversed.' },
        { text: 'Menisci have an excellent blood supply throughout', why: 'Only peripherally.' },
        { text: 'The PCL is the main restraint torn', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Mechanism **axial load + rotation**; medial meniscus tears more (bound to MCL); peripheral tears may heal.',
      omm: false,
    },
  ],
}
