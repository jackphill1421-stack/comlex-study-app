// Source: OPP/Lower Extremity Diagnosis and Treatment: Muscle Energy — Tiffany Worthington, DO (51 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const legSvg = `
<svg viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lower extremity coupled motions: tibia, fibula, talus, navicular and cuboid">
<style>
.lg-t{fill:var(--ink);font-size:14px;font-weight:700}
.lg-s{fill:var(--muted);font-size:11px}
.lg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<defs>
<marker id="lg-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>

<g>
<rect x="10" y="10" width="210" height="200" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lg-t" x="115" y="34" text-anchor="middle" fill="var(--c1)">TIBIA on femur</text>
<text class="lg-s" x="115" y="52" text-anchor="middle">larger medial articular surface</text>
<text class="lg-b" x="115" y="86" text-anchor="middle">Knee FLEXION</text>
<line x1="115" y1="94" x2="115" y2="112" stroke="var(--c2)" stroke-width="2" marker-end="url(#lg-ar)"/>
<text class="lg-b" x="115" y="128" text-anchor="middle">tibia INTERNALLY rotates</text>
<text class="lg-b" x="115" y="160" text-anchor="middle">Knee EXTENSION</text>
<line x1="115" y1="168" x2="115" y2="186" stroke="var(--c2)" stroke-width="2" marker-end="url(#lg-ar)"/>
<text class="lg-b" x="115" y="202" text-anchor="middle">tibia EXTERNALLY rotates</text>
</g>

<g>
<rect x="235" y="10" width="210" height="200" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="lg-t" x="340" y="34" text-anchor="middle" fill="var(--c3)">FIBULA (reciprocal)</text>
<text class="lg-s" x="340" y="52" text-anchor="middle">head and distal end move opposite</text>
<text class="lg-b" x="340" y="82" text-anchor="middle">Tibia EXTERNAL rotation</text>
<text class="lg-s" x="340" y="100" text-anchor="middle">distal fibula → POSTERIOR</text>
<text class="lg-b" x="340" y="118" text-anchor="middle">fibular head → ANTERIOR</text>
<text class="lg-b" x="340" y="150" text-anchor="middle">Tibia INTERNAL rotation</text>
<text class="lg-s" x="340" y="168" text-anchor="middle">distal fibula → ANTERIOR</text>
<text class="lg-b" x="340" y="186" text-anchor="middle">fibular head → POSTERIOR</text>
<text class="lg-s" x="340" y="202" text-anchor="middle" fill="var(--c2)">posterior head: peroneal n. risk</text>
</g>

<g>
<rect x="460" y="10" width="210" height="200" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="lg-t" x="565" y="34" text-anchor="middle" fill="var(--c6)">TALUS (tibiotalar)</text>
<text class="lg-s" x="565" y="52" text-anchor="middle">DF 5–40° · PF 10–55°</text>
<text class="lg-b" x="565" y="86" text-anchor="middle">DORSIFLEXION</text>
<line x1="565" y1="94" x2="565" y2="112" stroke="var(--c2)" stroke-width="2" marker-end="url(#lg-ar)"/>
<text class="lg-b" x="565" y="128" text-anchor="middle">talus glides POSTERIOR</text>
<text class="lg-b" x="565" y="160" text-anchor="middle">PLANTARFLEXION</text>
<line x1="565" y1="168" x2="565" y2="186" stroke="var(--c2)" stroke-width="2" marker-end="url(#lg-ar)"/>
<text class="lg-b" x="565" y="202" text-anchor="middle">talus glides ANTERIOR</text>
</g>

<g>
<rect x="10" y="224" width="660" height="156" rx="12" fill="var(--paper)" stroke="var(--c5)" stroke-width="2"/>
<text class="lg-t" x="340" y="248" text-anchor="middle" fill="var(--c5)">Inversion ankle sprain: navicular and cuboid "DROP" (rotation about an AP axis)</text>
<text class="lg-b" x="175" y="280" text-anchor="middle">NAVICULAR drops into EXTERNAL rotation</text>
<text class="lg-s" x="175" y="298" text-anchor="middle">= inversion: lower portion turns inward</text>
<text class="lg-s" x="175" y="316" text-anchor="middle">medial tubercle "dropped"; resists internal rotation</text>
<text class="lg-s" x="175" y="340" text-anchor="middle">Tx: stabilize TALUS; evert (IR) the navicular</text>
<text class="lg-s" x="175" y="356" text-anchor="middle">to the barrier; patient INVERTS</text>
<text class="lg-b" x="505" y="280" text-anchor="middle">CUBOID drops into INTERNAL rotation</text>
<text class="lg-s" x="505" y="298" text-anchor="middle">= eversion: lower portion turns outward</text>
<text class="lg-s" x="505" y="316" text-anchor="middle">medial plantar edge "dropped"; resists external rotation</text>
<text class="lg-s" x="505" y="340" text-anchor="middle">Tx: stabilize CALCANEUS (foot at 90°); fingers under</text>
<text class="lg-s" x="505" y="356" text-anchor="middle">cuboid; patient DORSIFLEXES; then invert (ER) it</text>
<line x1="340" y1="268" x2="340" y2="366" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>
</g>
</svg>`

const hipSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prone hip rotation testing: foot moving away from midline is internal rotation">
<style>
.hp-t{fill:var(--ink);font-size:14px;font-weight:700}
.hp-s{fill:var(--muted);font-size:11px}
.hp-b{fill:var(--ink);font-size:12px;font-weight:700}
.hp-leg{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
</style>
<defs>
<marker id="hp-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--c2)"/></marker>
</defs>
<text class="hp-t" x="340" y="22" text-anchor="middle">Prone, knee at 90° (view from the feet, right leg)</text>
<line x1="340" y1="36" x2="340" y2="236" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 4"/>
<text class="hp-s" x="340" y="248" text-anchor="middle">patient midline</text>
<rect class="hp-leg" x="420" y="170" width="26" height="40" rx="6"/>
<text class="hp-s" x="433" y="226" text-anchor="middle">knee</text>
<rect class="hp-leg" x="420" y="60" width="26" height="110" rx="8"/>
<path d="M433,60 Q380,48 360,70" fill="none" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#hp-ar)"/>
<path d="M433,60 Q490,48 512,70" fill="none" stroke="var(--c3)" stroke-width="2.5" marker-end="url(#hp-ar)"/>
<text class="hp-b" x="235" y="72" text-anchor="middle" fill="var(--c2)">Foot TOWARD midline</text>
<text class="hp-b" x="235" y="90" text-anchor="middle">= hip EXTERNAL rotation</text>
<text class="hp-s" x="235" y="112" text-anchor="middle">Barrier for an IR SD</text>
<text class="hp-s" x="235" y="126" text-anchor="middle">(lateral malleolus contact)</text>
<text class="hp-s" x="235" y="140" text-anchor="middle">patient internally rotates</text>
<text class="hp-b" x="590" y="72" text-anchor="middle" fill="var(--c3)">Foot AWAY from midline</text>
<text class="hp-b" x="590" y="90" text-anchor="middle">= hip INTERNAL rotation</text>
<text class="hp-s" x="590" y="112" text-anchor="middle">Barrier for an ER SD</text>
<text class="hp-s" x="590" y="126" text-anchor="middle">(medial malleolus contact)</text>
<text class="hp-s" x="590" y="140" text-anchor="middle">patient externally rotates</text>
</svg>`

export default {
  summary: [
    '**MET basics:** indicated for **somatic dysfunction without contraindications**. Contraindications: **no consent**, patient can\'t/won\'t follow instructions, **local fracture or dislocation**, rheumatologic **instability**, painful tissue damage (tears, hematoma), **local infection**, positioning that compromises vasculature, **evocation of neurologic symptoms**. Forces: **PIR 10–20 lb**, **reciprocal inhibition ounces**, **joint mobilization 30–50 lb**, **isolytic 30–50 lb**.',
    '**Hip:** name for the freedom, take into the restriction, patient pushes toward the freedom. **Adduction SD:** abduct, patient **adducts**. **Abduction SD:** adduct across midline (stabilize the ASIS), patient **abducts**. Prone with the knee at 90°, the **foot moving toward midline = hip ER**, **away from midline = hip IR**. **IR SD** (tight internal rotators): lateral malleolus toward midline, patient **internally rotates**. **ER SD**: medial malleolus away from midline (the slide mislabels this barrier "external"), patient **externally rotates**.',
    '**Hamstrings:** supine, leg on the physician\'s shoulder; patient pushes the **heel down** (hip extension); new barrier = more hip flexion with knee extension. **Quadriceps:** prone, flex the knee to the barrier; patient **straightens** the leg; new barrier = more knee flexion.',
    '**Tibia and talus:** knee **flexion → tibial IR**, **extension → tibial ER** (larger medial condyle). Screen seated, ankle **close-packed in dorsiflexion**. **ER tibia:** internally rotate, patient turns the foot **out**. **Talus:** **dorsiflexion = posterior glide**, **plantarflexion = anterior glide**; **anterior (plantarflexed) talus** = limited dorsiflexion and posterior glide with a hard end feel → dorsiflex to the barrier, patient **plantarflexes**.',
    '**Fibula:** head and distal end move **reciprocally**. **Tibial ER → distal fibula posterior, fibular head anterior**; IR → the reverse. A **posterior fibular head** can compress the **common peroneal nerve**. Posterior head: MCP in the popliteal fossa behind the head; **ER + dorsiflex + evert** to the barrier; patient **IR + plantarflex + invert**. **Inversion sprain:** **navicular drops into ER (inversion)**, **cuboid drops into IR (eversion)**; ankle sprains can have effects **up to the sacrum**.',
  ],

  sections: [
    {
      id: 'principles',
      title: 'Muscle energy principles for the lower extremity',
      nodes: [
        {
          type: 'list',
          title: 'Contraindications for MET',
          items: [
            'Lack of patient **consent**',
            'Patient **unable or unwilling to follow instructions**',
            'Local **fracture** or **dislocation**',
            '**Rheumatologic conditions** that cause instability',
            'Painful tissue damage (**tears, hematoma**)',
            'Local **infection** of ligament, tendon, muscle or joint',
            'Positioning that **compromises vasculature**',
            '**Evocation of neurologic symptoms**',
          ],
        },
        {
          type: 'table',
          title: 'Types of muscle energy and force',
          head: ['Type', 'Force'],
          rows: [
            ['**Post-isometric relaxation***', '**10–20 lb**'],
            ['**Reciprocal inhibition***', '**Ounces**, not pounds'],
            ['**Joint mobilization using muscle force***', '**30–50 lb**'],
            ['**Respiratory assistance***', '—'],
            ['**Oculocephalogyric reflex***', '—'],
            ['Crossed extensor reflex', 'Ounces'],
            ['Isokinetic strengthening', '10–20 lb sustained'],
            ['Isolytic lengthening', '30–50 lb'],
            ['Muscle force moving one region to move another', '10–20 lb sustained'],
          ],
          caption: '*Most common types used in the USA.',
        },
        {
          type: 'list',
          title: 'Common steps of every MET',
          ordered: true,
          items: [
            'Diagnose (TART; compare sides).',
            'Position the part at the **feather edge** of the restrictive barrier.',
            'Tell the patient what to do: push **toward the freedom** against an **unyielding counterforce**.',
            'Hold the isometric contraction **3–5 s**.',
            'Patient relaxes **1–2 s** (until the tissues let go).',
            'Take up the slack to the **new feather edge**.',
            'Repeat **3–5 times** (or until resolved), then **retest**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the patient pushes toward the freedom',
          items: [
            'The restriction is held by **hypertonic muscles on the free side** (e.g., tight adductors hold the hip in adduction and block abduction).',
            'Contracting those muscles isometrically loads their **Golgi tendon organs**, which produces a brief **post-isometric relaxation**. In that window the physician gains range into the barrier.',
            'So every setup reads: **barrier = the restricted motion; contraction = the free motion**.',
          ],
        },
      ],
    },

    {
      id: 'hip',
      title: 'Hip: abduction/adduction, hamstrings, quadriceps, rotation',
      nodes: [
        {
          type: 'table',
          title: 'Hip MET summary',
          head: ['Dysfunction', 'Restriction', 'Setup / barrier', 'Patient effort'],
          rows: [
            ['**Adduction SD**', 'Abduction', 'Supine; **abduct** the restricted leg; other hand stabilizes the opposite leg or pelvis (**don\'t compress the patella**)', '**Adduct** toward midline'],
            ['**Abduction SD**', 'Adduction', 'Supine; **adduct** the straight leg **across the midline**; stabilize the **ASIS** on the restricted side', '**Abduct** away from midline'],
            ['**Hypertonic hamstrings**', 'Hip flexion with knee extended', 'Supine; physician on the SD side; **distal leg on the physician\'s shoulder**, hand above the knee', '**Extend the hip**: push the **heel down** into the shoulder'],
            ['**Hypertonic quadriceps**', 'Knee flexion', '**Prone**; flex the knee to the barrier; hold the opposite leg to the table; lower leg against the hand/chest/shoulder', '**Straighten** the leg'],
            ['**Internal rotation SD**', '**External rotation** (tight internal rotators)', 'Prone, knee 90°; caudad hand on the **lateral malleolus**, moved **toward midline**; cephalad hand on the posterior pelvis', '**Internally rotate**'],
            ['**External rotation SD**', '**Internal rotation** (tight external rotators)', 'Prone, knee 90°; caudad hand on the **medial malleolus**, moved **away from midline**; cephalad hand on the posterior pelvis', '**Externally rotate**'],
          ],
          caption: 'All: 3–5 s contraction against an unyielding counterforce; relax 1–2 s; new feather edge; 3–5 repetitions; retest.',
        },
        { type: 'svg', title: 'Prone hip rotation: which way is which?', svg: hipSvg, caption: 'The foot and the femur rotate in opposite directions: swinging the foot outward rotates the hip inward.' },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture slide error: ER SD barrier',
          items: [
            'The external rotation SD treatment slide says moving the medial malleolus away from midline engages the barrier "in **external** rotation". Prone with the knee flexed, **foot away from midline = hip internal rotation**, and the same slide\'s later step says the new barrier is "in **internal** rotation". The barrier is **internal rotation**.',
            'The two hip rotation slides also differ on where the cephalad hand goes (posterior pelvis of the **affected** side for IR SD, of the **opposite** side for ER SD). Either way its job is to **stop the pelvis from rotating** and to feel the contraction.',
          ],
        },
        {
          type: 'list',
          title: 'Diagnosing hip rotation',
          items: [
            '**IR SD:** the thigh\'s **external rotation is restricted** by tight internal rotators. Assess each leg prone and compare.',
            '**ER SD:** **internal rotation restricted** by tight external rotators. Both legs can be tested at once prone.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Adduction SD (abduction restriction): abduct the leg, stabilize the other side.', identify: ['Abduction to the feather edge', 'Stabilizing hand on the opposite leg/pelvis'] },
        { type: 'slide', n: 16, caption: 'Hypertonic hamstrings: leg on the physician\'s shoulder.', identify: ['Distal leg on the shoulder', 'Hand above the knee keeping it extended', 'Patient pushes the heel down'] },
        { type: 'slide', n: 18, caption: 'Hypertonic quadriceps: prone knee flexion to the barrier.', identify: ['Knee flexed to the barrier', 'Opposite leg held on the table'] },
        { type: 'slide', n: 21, caption: 'Internal rotation SD (ER restriction): prone, knee 90°.', identify: ['Hand on the lateral malleolus', 'Foot moved toward midline = hip ER', 'Hand on the posterior pelvis'] },
      ],
    },

    {
      id: 'tibia-talus',
      title: 'Tibia and talus',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the tibia rotates with flexion and extension',
          items: [
            'The **medial** tibiofemoral articular surface is **larger** than the lateral one.',
            'In **flexion**, the extra medial surface lets the tibia **internally rotate** on the femur; in **extension** it **externally rotates** (the terminal "screw-home").',
            'Testing is done with the **ankle close-packed in dorsiflexion** so rotation comes from the knee, not the ankle.',
          ],
        },
        { type: 'svg', title: 'Coupled motions of the leg and foot', svg: legSvg },
        {
          type: 'table',
          title: 'Tibial rotation MET (post-isometric relaxation)',
          head: ['', 'Externally rotated tibia', 'Internally rotated tibia'],
          rows: [
            ['**Position**', 'Seated at the table\'s edge, legs hanging free; monitor the **proximal tibia**; lower hand **dorsiflexes the ankle** (held throughout)', 'Same'],
            ['**Barrier**', '**Internally rotate** the tibia (via the foot)', '**Externally rotate** the tibia'],
            ['**Patient effort**', '**Turn the foot outward** (ER)', '**Turn the foot inward** (IR)'],
          ],
          caption: 'Screening: seated, ankle dorsiflexed to at least 90°, passively rotate each tibia and compare range and **end feel**.',
        },
        {
          type: 'table',
          title: 'Talus',
          head: ['', 'Details'],
          rows: [
            ['**Major motions**', '**Dorsiflexion 5–40°**, **plantarflexion 10–55°**'],
            ['**Minor motions**', '**Posterior glide** with dorsiflexion; **anterior glide** with plantarflexion'],
            ['**Anterior (plantarflexed) talus: diagnosis**', 'Supine; thumbs under the foot, little/ring fingers on the **anterior talus**; introduce dorsiflexion and **posterior glide**. Side with **limited DF and posterior glide and a hard end feel** = anterior talus'],
            ['**Anterior talus: treatment**', 'Interlaced fingers on the anterior talus; **dorsiflex** to the barrier; patient **plantarflexes** 3–5 s; then dorsiflex further with **posterior glide**; repeat; reassess glide'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Ankle sprains',
          beyondLecture: true,
          items: [
            'The most common ankle sprain is an **inversion (supination) sprain** in plantarflexion, injuring the **anterior talofibular ligament** first.',
            'Typical OMM findings after an inversion sprain: **anterior talus**, **posterior fibular head** (the ATFL pulls the distal fibula forward, so the head goes back), and dropped **navicular/cuboid**. Note this is a different route from the lecture\'s tibial-rotation rule; for exam vignettes, **inversion sprain → posterior fibular head** is the classic answer.',
            'Use the **Ottawa ankle rules** to decide on radiographs before treating; fracture is a contraindication to MET.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Screening for tibial dysfunction: seated, ankle close-packed.', identify: ['Legs hanging freely', 'Ankle dorsiflexed to at least 90°', 'Rotation compared side to side'] },
        { type: 'slide', n: 28, caption: 'Externally rotated tibia: internally rotate to the barrier; patient turns the foot out.', identify: ['Monitoring hand at the proximal tibia', 'Lower hand holding dorsiflexion'] },
        { type: 'slide', n: 31, caption: 'Diagnosis of an anterior (plantarflexed) talus.', identify: ['Fingers on the anterior talus', 'Dorsiflexion with posterior glide'] },
      ],
    },

    {
      id: 'fibula',
      title: 'Fibular head',
      nodes: [
        {
          type: 'list',
          title: 'Fibular motion',
          items: [
            '**Physiologic:** the fibular head moves **anterolaterally and posteromedially** relative to the proximal tibia.',
            '**Reciprocal:** when the fibular **head moves posterior, the distal fibula moves anterior**, and vice versa.',
            '**Related to the tibia:** **tibial ER** → distal fibula **posterior** → head **anterior**. **Tibial IR** → distal fibula **anterior** → head **posterior**.',
            'A **posterior fibular head** can compress the **common peroneal (fibular) nerve**: pain or tingling in the leg/foot in its distribution.',
          ],
        },
        {
          type: 'list',
          title: 'Diagnosis',
          items: [
            'Patient seated at the table\'s edge, legs hanging free.',
            'Contact **both fibular heads** with thumbs and index fingers at the same time.',
            'Test **posteromedial** and **anterolateral glide**; the restricted direction names the opposite dysfunction.',
          ],
        },
        {
          type: 'table',
          title: 'Fibular head MET (post-isometric relaxation)',
          head: ['', 'Posterior fibular head', 'Anterior fibular head'],
          rows: [
            ['**Restriction**', 'Anterior glide', 'Posterior glide'],
            ['**Contact**', '**MCP of the index finger** in the **popliteal fossa**, behind the proximal fibula', '**Thumb** on the **anterolateral** fibular head'],
            ['**Barrier (other hand at the foot)**', '**Externally rotate, dorsiflex, evert** the leg/foot/ankle', '**Internally rotate, plantarflex, invert**'],
            ['**Patient effort**', '**Internally rotate, plantarflex, invert**', '**Externally rotate, dorsiflex, evert**'],
          ],
          caption: 'Supine or seated. 3–5 s contraction; relax; move the head to its new barrier; 3–5 repetitions; retest.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Remember the foot moves the head',
          items: [
            'To bring a **posterior head forward**, position the foot as **ER + DF + eversion** (pronation-like) and have the patient push the opposite way.',
            'To move an **anterior head back**, use **IR + PF + inversion** (supination-like).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Common peroneal nerve',
          beyondLecture: true,
          items: [
            'Wraps around the **fibular neck**; injury (posterior fibular head, fibular neck fracture, crossed legs, tight cast) → **foot drop**, **steppage gait**, weak **dorsiflexion and eversion**, and numbness of the **dorsum of the foot**/lateral leg.',
          ],
        },
        { type: 'slide', n: 34, caption: 'Fibular reciprocal motion and its relationship to tibial rotation.', identify: ['A1–B1: head anterolateral/posteromedial glide', 'A/B: distal fibula glide', 'C: tibial external rotation; D: internal rotation'] },
        { type: 'slide', n: 39, caption: 'Posterior fibular head: MCP in the popliteal fossa; ER, dorsiflex and evert to the barrier.', identify: ['MCP behind the fibular head', 'Foot in ER, dorsiflexion and eversion'] },
        { type: 'slide', n: 40, caption: 'Anterior fibular head: thumb anterolateral; IR, plantarflex and invert to the barrier.', identify: ['Thumb on the anterolateral fibular head', 'Foot in IR, plantarflexion and inversion'] },
      ],
    },

    {
      id: 'foot',
      title: 'Navicular and cuboid',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why they "drop" in an inversion sprain',
          items: [
            'The inversion force rotates both bones about an **AP axis**.',
            'The **navicular externally rotates** (inversion: its lower portion turns **inward**), so its **medial tubercle drops** toward the sole and resists internal rotation.',
            'The **cuboid internally rotates** (eversion: its lower portion turns **outward**), so its **medial plantar edge drops** and resists external rotation.',
            'Both are palpated on the **plantar surface just distal to the calcaneus**.',
          ],
        },
        {
          type: 'table',
          head: ['', 'Navicular (inverted / ER)', 'Cuboid (everted / IR)'],
          rows: [
            ['**Finding**', 'Medial tubercle "dropped"; resists **internal rotation**', 'Medial plantar aspect "dropped"; resists **external rotation**'],
            ['**Stabilize**', '**Talus** (web of the hand, fingers curled around it)', '**Calcaneus**, foot at **90°**'],
            ['**Contact**', 'Navicular', 'Middle and ring fingers under the **plantar cuboid**; heel of the hand on the **dorsal 4th–5th metatarsals**'],
            ['**Barrier**', '**Internally rotate (evert)** the navicular and foot', 'Cephalad force through the plantar contact, caudad force through the thumb base'],
            ['**Patient effort**', '**Invert** the foot 3–5 s', '**Dorsiflex** the foot 3–5 s'],
            ['**After relaxation**', 'IR (evert) the navicular further', '**ER (invert)** the cuboid further'],
          ],
          caption: 'Repeat 3–5 times and reassess motion.',
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Think regionally',
          items: [
            '**Ankle sprain injuries can have upstream effects all the way to the sacrum.** Check and treat the whole chain.',
            'The lecture figure traces a right supinated (inverted) foot: **talus** glides posterolaterally; **navicular and cuboid** glide plantarward; the **tibia** externally rotates and glides anteromedially; the **femur** internally rotates; the right **innominate** goes posterior; the **sacrum** rotates right on a right oblique axis; the **lumbars** become FSRRL.',
          ],
        },
        { type: 'slide', n: 43, caption: 'Cuboid and navicular mechanics in an inversion sprain.', identify: ['Navicular: external rotation (inversion) about an AP axis', 'Cuboid: internal rotation (eversion)'] },
        { type: 'slide', n: 46, caption: 'Treatment of an inverted (externally rotated) navicular.', identify: ['Hand stabilizing the talus', 'Contact on the navicular', 'Eversion to the barrier'] },
        { type: 'slide', n: 48, caption: 'Treatment of an everted (internally rotated) cuboid.', identify: ['Hand stabilizing the calcaneus', 'Fingers under the cuboid', 'Patient dorsiflexes'] },
        { type: 'slide', n: 49, caption: 'Ankle sprains can affect structures up to the sacrum: the chain after a right supination (inversion) injury.', identify: ['Talus glides posterolaterally; navicular and cuboid glide plantarward', 'External rotation and anteromedial glide of the tibia', 'Femur rotates internally; posterior right innominate', 'Sacrum rotates right on a right oblique axis; lumbars FSRRL'] },
      ],
    },

    {
      id: 'clinical',
      title: 'How COMLEX tests this',
      nodes: [
        {
          type: 'list',
          items: [
            'Inversion sprain + numbness on the dorsum of the foot → **posterior fibular head** irritating the **common peroneal nerve**.',
            'Limited dorsiflexion with a hard end feel after a sprain → **anterior talus**; MET: dorsiflex, patient **plantarflexes**.',
            'Prone hip test: foot swung **out** = hip **IR**. Expect a question that hinges on this.',
            'Know the **contraindications** (fracture, dislocation, infection, neuro symptoms) and the **force** for each MET type.',
            'Every MET answer has the same shape: barrier = restricted motion, patient effort = free motion, 3–5 s, 3–5 repetitions.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which is a contraindication to muscle energy technique?',
      choices: [
        { text: 'Somatic dysfunction', why: 'That is the indication.' },
        { text: 'Local fracture', why: 'Correct.' },
        { text: 'Hypertonic hamstrings', why: 'Indication.' },
        { text: 'Mild chronic low back pain', why: 'Not a contraindication.' },
        { text: 'Patient age over 60', why: 'Not a contraindication by itself.' },
      ],
      answer: 1,
      explanation: 'Contraindications: no consent, can\'t follow instructions, **fracture**, **dislocation**, rheumatologic instability, tears/hematoma, local infection, vascular compromise from positioning, **evocation of neurologic symptoms**.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'How much force is used for reciprocal inhibition muscle energy?',
      choices: [
        { text: 'Ounces', why: 'Correct.' },
        { text: '10–20 lb', why: 'Post-isometric relaxation.' },
        { text: '30–50 lb', why: 'Joint mobilization using muscle force or isolytic.' },
        { text: 'Maximal effort', why: 'Never.' },
        { text: '5–10 lb', why: 'Not the lecture value.' },
      ],
      answer: 0,
      explanation: 'Lecture forces: **PIR 10–20 lb**, **reciprocal inhibition ounces**, **joint mobilization 30–50 lb**, crossed extensor ounces, isolytic 30–50 lb.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'For a hip adduction somatic dysfunction, the physician positions the leg and the patient pushes:',
      choices: [
        { text: 'Leg adducted; patient abducts', why: 'That treats an abduction SD.' },
        { text: 'Leg abducted to the barrier; patient adducts toward midline', why: 'Correct.' },
        { text: 'Leg flexed; patient extends', why: 'Hamstrings.' },
        { text: 'Leg internally rotated; patient externally rotates', why: 'ER SD.' },
        { text: 'Leg abducted; patient abducts further', why: 'Contraction is away from the barrier.' },
      ],
      answer: 1,
      explanation: 'Adduction SD = abduction restricted: **abduct** to the feather edge; patient **adducts** against an unyielding counterforce.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'With the patient prone and the knee flexed to 90°, moving the foot laterally (away from midline) produces which hip motion?',
      choices: [
        { text: 'External rotation', why: 'The foot and femur rotate opposite ways; this is the common error.' },
        { text: 'Internal rotation', why: 'Correct.' },
        { text: 'Abduction', why: 'No.' },
        { text: 'Extension', why: 'No.' },
        { text: 'Flexion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Prone with knee bent: **foot out = hip internal rotation**; foot in = hip external rotation.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'What happens to the tibia during knee flexion?',
      choices: [
        { text: 'It externally rotates', why: 'That happens in extension.' },
        { text: 'It internally rotates', why: 'Correct.' },
        { text: 'It translates laterally', why: 'No.' },
        { text: 'It does not rotate', why: 'It does.' },
        { text: 'It abducts', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The larger **medial** articular surface allows **IR with flexion** and **ER with extension**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'When screening for tibial rotation dysfunction, why is the ankle held in dorsiflexion?',
      choices: [
        { text: 'To stretch the hamstrings', why: 'No.' },
        { text: 'To close-pack the ankle so rotation comes from the knee', why: 'Correct.' },
        { text: 'To test the Achilles reflex', why: 'No.' },
        { text: 'To open the subtalar joint', why: 'Opposite intent.' },
        { text: 'To compress the peroneal nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Dorsiflexion **close-packs** the ankle so the foot can be used as a lever for **tibial** rotation.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'As the foot dorsiflexes, the talus glides:',
      choices: [
        { text: 'Anteriorly', why: 'Plantarflexion.' },
        { text: 'Posteriorly', why: 'Correct.' },
        { text: 'Medially', why: 'No.' },
        { text: 'Superiorly', why: 'No.' },
        { text: 'It does not glide', why: 'It does.' },
      ],
      answer: 1,
      explanation: '**Dorsiflexion → posterior glide**; **plantarflexion → anterior glide**. An anterior talus restricts dorsiflexion.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'External rotation of the tibia moves the fibular head:',
      choices: [
        { text: 'Posteriorly', why: 'That happens with tibial IR.' },
        { text: 'Anteriorly', why: 'Correct: distal fibula posterior, head anterior.' },
        { text: 'Superiorly', why: 'Not the lecture motion.' },
        { text: 'Not at all', why: 'It moves reciprocally.' },
        { text: 'Medially only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tibial **ER → distal fibula posterior → head anterior**; tibial **IR → distal anterior → head posterior**.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'Which nerve can be compressed by a posterior fibular head?',
      choices: [
        { text: 'Tibial nerve', why: 'Passes deep in the popliteal fossa.' },
        { text: 'Common peroneal (fibular) nerve', why: 'Correct.' },
        { text: 'Saphenous nerve', why: 'Medial.' },
        { text: 'Sural nerve', why: 'Posterior calf.' },
        { text: 'Obturator nerve', why: 'Thigh.' },
      ],
      answer: 1,
      explanation: 'The **common peroneal nerve** wraps the fibular neck; a posterior head can cause pain/tingling in its distribution.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In an inversion ankle sprain, the navicular "drops" into:',
      choices: [
        { text: 'Internal rotation (eversion)', why: 'That is the cuboid.' },
        { text: 'External rotation (inversion) about an AP axis', why: 'Correct.' },
        { text: 'Plantarflexion only', why: 'No.' },
        { text: 'Dorsal displacement', why: 'It drops plantarward.' },
        { text: 'Posterior glide', why: 'Talus motion.' },
      ],
      answer: 1,
      explanation: '**Navicular: ER (inversion)**, lower portion turns inward. **Cuboid: IR (eversion)**, lower portion turns outward.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'For a hypertonic quadriceps, which setup is correct?',
      choices: [
        { text: 'Supine, leg on the physician\'s shoulder; patient pushes the heel down', why: 'Hamstrings.' },
        { text: 'Prone; flex the knee to the barrier; patient straightens the leg', why: 'Correct.' },
        { text: 'Seated; dorsiflex the ankle; rotate the tibia', why: 'Tibia.' },
        { text: 'Prone; foot away from midline; patient externally rotates', why: 'Hip ER SD.' },
        { text: 'Supine; abduct; patient adducts', why: 'Hip adduction SD.' },
      ],
      answer: 1,
      explanation: 'Quadriceps: **prone**, knee flexion to the barrier, patient **extends** the knee 3–5 s; then more flexion.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Which is listed among the most common muscle energy types used in the USA?',
      choices: [
        { text: 'Isolytic lengthening', why: 'Listed but not starred.' },
        { text: 'Crossed extensor reflex', why: 'Not starred.' },
        { text: 'Respiratory assistance', why: 'Correct.' },
        { text: 'Isokinetic strengthening', why: 'Not starred.' },
        { text: 'High-velocity thrust', why: 'Not muscle energy.' },
      ],
      answer: 2,
      explanation: 'Starred (most common): **post-isometric relaxation, reciprocal inhibition, joint mobilization using muscle force, respiratory assistance, oculocephalogyric reflex**.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 20-year-old basketball player rolled his right ankle inward 3 days ago. Ottawa rules are negative. He has lateral ankle swelling and tingling on the dorsum of the foot. The right fibular head resists anterolateral glide. Which MET is appropriate?',
      choices: [
        { text: 'Thumb on the anterolateral head; IR, plantarflex and invert; patient ER, dorsiflexes and everts', why: 'That treats an anterior fibular head.' },
        { text: 'MCP in the popliteal fossa behind the head; ER, dorsiflex and evert to the barrier; patient IR, plantarflexes and inverts 3–5 s', why: 'Correct: posterior fibular head.' },
        { text: 'Dorsiflex the talus; patient plantarflexes', why: 'Treats the talus, not the fibular head finding.' },
        { text: 'HVLA to the knee immediately', why: 'Not the lecture technique.' },
        { text: 'OMT is contraindicated after any sprain', why: 'Fracture is excluded.' },
      ],
      answer: 1,
      explanation: 'Resists **anterior** glide = **posterior fibular head**, a likely cause of peroneal paresthesias. MCP behind the head; **ER + DF + eversion** to the barrier; patient pushes **IR + PF + inversion**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'Two weeks after an inversion sprain, a 28-year-old runner has a stiff left ankle. Vitals normal. Supine, left dorsiflexion and posterior talar glide are limited with a hard end feel. Which MET is correct?',
      choices: [
        { text: 'Plantarflex to the barrier; patient dorsiflexes', why: 'Dorsiflexion is restricted, so it is the barrier.' },
        { text: 'Dorsiflex to the barrier with fingers on the anterior talus; patient plantarflexes 3–5 s; then more dorsiflexion and posterior glide', why: 'Correct: anterior talus.' },
        { text: 'Evert the navicular; patient inverts', why: 'Navicular.' },
        { text: 'Rotate the tibia internally; patient turns the foot out', why: 'ER tibia.' },
        { text: 'No treatment; this is normal', why: 'Asymmetric with a hard end feel.' },
      ],
      answer: 1,
      explanation: 'Limited DF + posterior glide = **anterior (plantarflexed) talus**. Dorsiflex to the barrier; patient **plantarflexes**; take up DF with posterior glide.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old with right buttock tightness lies prone with knees at 90°. When the physician swings the right foot away from midline, motion stops early compared with the left. Which is the diagnosis and patient effort?',
      choices: [
        { text: 'Right hip IR SD; patient internally rotates', why: 'Foot out = hip IR, which is restricted, so it is an ER SD.' },
        { text: 'Right hip ER SD (IR restricted); medial malleolus away from midline; patient externally rotates', why: 'Correct.' },
        { text: 'Right hip abduction SD; patient abducts', why: 'Not tested this way.' },
        { text: 'Right hamstring hypertonicity', why: 'Not this test.' },
        { text: 'Left hip ER SD', why: 'The right side is restricted.' },
      ],
      answer: 1,
      explanation: 'Foot away from midline = hip **internal rotation**; restricted IR (tight external rotators, e.g., piriformis) = **ER SD**. Barrier: medial malleolus away from midline; patient **externally rotates**.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 33-year-old soccer player has a tight posterior thigh; supine straight-leg raise reaches 60° on the right and 85° on the left without radicular symptoms. Which MET is correct?',
      choices: [
        { text: 'Prone knee flexion; patient straightens', why: 'Quadriceps.' },
        { text: 'Right leg on the physician\'s shoulder at the barrier; patient pushes the heel down into the shoulder (hip extension) 3–5 s; then more hip flexion with the knee extended', why: 'Correct.' },
        { text: 'Abduct the leg; patient adducts', why: 'Hip adduction SD.' },
        { text: 'Isolytic lengthening with 30–50 lb', why: 'Not the lecture technique.' },
        { text: 'No MET because hamstrings are not joints', why: 'Muscle hypertonicity is treated.' },
      ],
      answer: 1,
      explanation: 'Hypertonic **hamstrings**: supine, leg on the shoulder, patient **extends the hip** (heel down); new barrier = more flexion with knee extension. No radicular signs, so no neuro contraindication.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 24-year-old dancer has lateral midfoot pain after an inversion sprain. Palpation just distal to the calcaneus on the plantar surface finds the cuboid\'s medial plantar edge dropped and resisting external rotation. Which treatment matches?',
      choices: [
        { text: 'Stabilize the talus; evert the navicular; patient inverts', why: 'Navicular technique.' },
        { text: 'Stabilize the calcaneus with the foot at 90°; fingers under the cuboid; patient dorsiflexes 3–5 s; then externally rotate (invert) the cuboid to the new barrier', why: 'Correct.' },
        { text: 'Internally rotate the cuboid further', why: 'It is already internally rotated.' },
        { text: 'Dorsiflex the talus', why: 'Talus.' },
        { text: 'Fibular head MET only', why: 'Doesn\'t address the cuboid.' },
      ],
      answer: 1,
      explanation: 'Cuboid drops into **IR (eversion)**; treat by stabilizing the **calcaneus**, patient **dorsiflexes**, then **ER (invert)** the cuboid.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 38-year-old with medial arch pain after an ankle sprain has a navicular whose medial tubercle is dropped and resists internal rotation. Which setup is correct?',
      choices: [
        { text: 'Stabilize the talus; internally rotate (evert) the navicular and foot to the barrier; patient inverts 3–5 s', why: 'Correct.' },
        { text: 'Stabilize the calcaneus; patient dorsiflexes', why: 'Cuboid.' },
        { text: 'Externally rotate the navicular further', why: 'Wrong direction.' },
        { text: 'Patient everts against resistance', why: 'Contraction is toward the freedom (inversion).' },
        { text: 'Treat the sacrum only', why: 'Treat the local dysfunction too.' },
      ],
      answer: 0,
      explanation: 'Navicular in **ER (inversion)**: stabilize the **talus**, **IR/evert** to the barrier, patient **inverts**.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 50-year-old with rheumatoid arthritis and known ligamentous laxity of the ankle asks for MET after a minor twist. What is most appropriate?',
      choices: [
        { text: 'Joint mobilization using muscle force at 30–50 lb', why: 'Instability is a contraindication.' },
        { text: 'Avoid MET to the unstable joint (rheumatologic instability is a contraindication) and use gentler approaches', why: 'Correct.' },
        { text: 'Isolytic lengthening', why: 'Also MET, and forceful.' },
        { text: 'MET is fine; RA is not relevant', why: 'Lecture lists rheumatologic instability.' },
        { text: 'HVLA', why: 'More forceful still.' },
      ],
      answer: 1,
      explanation: 'Contraindications include **rheumatologic conditions causing instability**.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'During MET for a hip abduction somatic dysfunction (adduction restricted), the pelvis keeps rolling as the leg is brought across midline. What should the physician do?',
      choices: [
        { text: 'Bend the knee', why: 'The leg is kept straight.' },
        { text: 'Stabilize the ASIS on the restricted side to prevent pelvic rotation', why: 'Correct.' },
        { text: 'Switch to abducting the leg', why: 'Wrong barrier.' },
        { text: 'Increase the patient\'s force', why: 'Doesn\'t fix localization.' },
        { text: 'Compress the patella', why: 'Avoid compressing the patella.' },
      ],
      answer: 1,
      explanation: 'Abduction SD: adduct the straight leg across midline while the other hand **stabilizes the ASIS** on the restricted side.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 26-year-old seated with legs hanging has a right tibia that internally rotates poorly but externally rotates freely, tested with the ankle dorsiflexed. Which MET is correct?',
      choices: [
        { text: 'Externally rotate to the barrier; patient turns the foot inward', why: 'That treats an IR tibia.' },
        { text: 'Internally rotate to the barrier, keeping the ankle dorsiflexed; patient turns the foot outward 3–5 s', why: 'Correct: externally rotated tibia.' },
        { text: 'Plantarflex the ankle first', why: 'Dorsiflexion is kept throughout.' },
        { text: 'Fibular head MET', why: 'Not the finding.' },
        { text: 'Prone hip IR technique', why: 'Hip, not tibia.' },
      ],
      answer: 1,
      explanation: 'Free ER, restricted IR = **externally rotated tibia**. **Internally rotate** to the barrier; patient turns the foot **out**.',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A 31-year-old with a recurrent left inversion sprain also reports left low back and sacral discomfort. Local ankle MET helps only briefly. What principle from the lecture explains this?',
      choices: [
        { text: 'Ankle sprains are purely local injuries', why: 'Lecture states otherwise.' },
        { text: 'Ankle sprains can have upstream effects to the sacrum, so the knee, hip, pelvis and sacrum should be evaluated and treated', why: 'Correct.' },
        { text: 'MET never works on the ankle', why: 'No.' },
        { text: 'She needs only HVLA to the sacrum', why: 'Oversimplified.' },
        { text: 'Back pain contraindicates ankle MET', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Ankle sprain injuries can have upstream effects all the way up to the sacrum." Treat the whole kinetic chain.',
      omm: true,
    },
  ],
}
