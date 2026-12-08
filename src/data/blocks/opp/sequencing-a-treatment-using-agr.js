// Source: OPP/F26 Sequencing a Treatment Using AGR - EW.pptx — Ethan Worthington, DO (56 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const bandsSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AGR screening band patterns and the region each points to">
<style>
.ag-t{fill:var(--ink);font-size:13px;font-weight:700}
.ag-s{fill:var(--muted);font-size:11px}
.ag-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ag-t" x="340" y="20" text-anchor="middle">What you feel on the screen → where the AGR is</text>
<g>
<rect x="8" y="34" width="216" height="94" rx="10" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="ag-b" x="116" y="56" text-anchor="middle" fill="var(--c5)">CRANIAL</text>
<text class="ag-s" x="116" y="76" text-anchor="middle">horizontal NON-contracting band</text>
<text class="ag-s" x="116" y="92" text-anchor="middle">at the skull base behind the mastoid</text>
<text class="ag-s" x="116" y="108" text-anchor="middle">("leathery"); tight upper nuchal lig.</text>
</g>
<g>
<rect x="232" y="34" width="216" height="94" rx="10" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<text class="ag-b" x="340" y="56" text-anchor="middle" fill="var(--c5)">OA / AA</text>
<text class="ag-s" x="340" y="76" text-anchor="middle">CONTRACTING horizontal band</text>
<text class="ag-s" x="340" y="92" text-anchor="middle">over C1–2 (suboccipitals contract)</text>
<text class="ag-s" x="340" y="108" text-anchor="middle">C2–7: localized to one level</text>
</g>
<g>
<rect x="456" y="34" width="216" height="94" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ag-b" x="564" y="56" text-anchor="middle" fill="var(--c1)">UPPER EXTREMITY</text>
<text class="ag-s" x="564" y="76" text-anchor="middle">UNILATERAL vertical band</text>
<text class="ag-s" x="564" y="92" text-anchor="middle">medial to the scapula</text>
<text class="ag-s" x="564" y="108" text-anchor="middle">→ ipsilateral arm</text>
</g>
<g>
<rect x="8" y="140" width="216" height="94" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ag-b" x="116" y="162" text-anchor="middle" fill="var(--c3)">THORACIC (vertebra)</text>
<text class="ag-s" x="116" y="182" text-anchor="middle">one segment tight; spring</text>
<text class="ag-s" x="116" y="198" text-anchor="middle">IMPROVES as you move</text>
<text class="ag-s" x="116" y="214" text-anchor="middle">laterally along its rib</text>
</g>
<g>
<rect x="232" y="140" width="216" height="94" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ag-b" x="340" y="162" text-anchor="middle" fill="var(--c3)">RIBS</text>
<text class="ag-s" x="340" y="182" text-anchor="middle">same level, but spring</text>
<text class="ag-s" x="340" y="198" text-anchor="middle">WORSENS laterally along the rib</text>
<text class="ag-s" x="340" y="214" text-anchor="middle">→ screen the whole rib cage</text>
</g>
<g>
<rect x="456" y="140" width="216" height="94" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="ag-b" x="564" y="162" text-anchor="middle" fill="var(--c6)">LUMBAR</text>
<text class="ag-s" x="564" y="182" text-anchor="middle">BILATERAL band, worse seated;</text>
<text class="ag-s" x="564" y="198" text-anchor="middle">+ seated flexion test; localizes</text>
<text class="ag-s" x="564" y="214" text-anchor="middle">to one level on seated exam</text>
</g>
<g>
<rect x="8" y="246" width="327" height="106" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<text class="ag-b" x="171" y="268" text-anchor="middle" fill="var(--c6)">SACRUM</text>
<text class="ag-s" x="171" y="290" text-anchor="middle">HORIZONTAL band at the sacral base</text>
<text class="ag-s" x="171" y="306" text-anchor="middle">hard end feel springing the base</text>
<text class="ag-s" x="171" y="322" text-anchor="middle">+ SEATED flexion test</text>
<text class="ag-s" x="171" y="340" text-anchor="middle">→ sacral landmarks (shears, torsions)</text>
</g>
<g>
<rect x="345" y="246" width="327" height="106" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ag-b" x="508" y="268" text-anchor="middle" fill="var(--c1)">LOWER EXTREMITY / ILIOSACRAL</text>
<text class="ag-s" x="508" y="290" text-anchor="middle">UNILATERAL vertical lumbar paraspinal band</text>
<text class="ag-s" x="508" y="306" text-anchor="middle">+ STANDING flexion test same side; band eases seated</text>
<text class="ag-s" x="508" y="322" text-anchor="middle">hard end feel near the SI joint → ILIOSACRAL (HIPLSIT)</text>
<text class="ag-s" x="508" y="340" text-anchor="middle">no SI finding → LOWER EXTREMITY</text>
</g>
</svg>`

const principleSvg = `
<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fryette Principle III: each added motion restricts the others until the segment locks">
<style>
.p3-t{fill:var(--ink);font-size:13px;font-weight:700}
.p3-s{fill:var(--muted);font-size:11px}
.p3-bar{fill:var(--c3)}
.p3-off{fill:var(--line)}
</style>
<defs>
<marker id="p3-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker>
</defs>
<g>
<rect x="8" y="10" width="200" height="190" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="p3-t" x="108" y="34" text-anchor="middle">Neutral</text>
<text class="p3-s" x="30" y="70">F/E</text><rect class="p3-bar" x="70" y="60" width="120" height="12" rx="6"/>
<text class="p3-s" x="30" y="100">SB</text><rect class="p3-bar" x="70" y="90" width="120" height="12" rx="6"/>
<text class="p3-s" x="30" y="130">ROT</text><rect class="p3-bar" x="70" y="120" width="120" height="12" rx="6"/>
<text class="p3-s" x="108" y="170" text-anchor="middle">full range in all planes</text>
</g>
<line x1="210" y1="105" x2="232" y2="105" stroke="var(--muted)" stroke-width="2" marker-end="url(#p3-ar)"/>
<g>
<rect x="240" y="10" width="200" height="190" rx="12" fill="var(--paper)" stroke="var(--c6)" stroke-width="2"/>
<text class="p3-t" x="340" y="34" text-anchor="middle">Add one motion (flexion)</text>
<text class="p3-s" x="262" y="70">F/E</text><rect class="p3-bar" x="302" y="60" width="120" height="12" rx="6"/>
<text class="p3-s" x="262" y="100">SB</text><rect class="p3-off" x="302" y="90" width="120" height="12" rx="6"/><rect class="p3-bar" x="302" y="90" width="64" height="12" rx="6"/>
<text class="p3-s" x="262" y="130">ROT</text><rect class="p3-off" x="302" y="120" width="120" height="12" rx="6"/><rect class="p3-bar" x="302" y="120" width="64" height="12" rx="6"/>
<text class="p3-s" x="340" y="170" text-anchor="middle">the other two are now restricted</text>
</g>
<line x1="442" y1="105" x2="464" y2="105" stroke="var(--muted)" stroke-width="2" marker-end="url(#p3-ar)"/>
<g>
<rect x="472" y="10" width="200" height="190" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="p3-t" x="572" y="34" text-anchor="middle">Add the third motion</text>
<text class="p3-s" x="494" y="70">F/E</text><rect class="p3-bar" x="534" y="60" width="120" height="12" rx="6"/>
<text class="p3-s" x="494" y="100">SB</text><rect class="p3-bar" x="534" y="90" width="120" height="12" rx="6"/>
<text class="p3-s" x="494" y="130">ROT</text><rect class="p3-off" x="534" y="120" width="120" height="12" rx="6"/><rect class="p3-bar" x="534" y="120" width="10" height="12" rx="5"/>
<text class="p3-t" x="572" y="166" text-anchor="middle" fill="var(--c1)">PHYSIOLOGIC LOCK</text>
<text class="p3-s" x="572" y="184" text-anchor="middle">normal: still a small spring</text>
</g>
</svg>`

export default {
  summary: [
    '**AGR = Area of Greatest Restriction.** A global, **sequenced** approach (Edward G. **Stiles**, DO): screen the whole body, find the **one area with the hardest end feel**, treat it, retest, then **rescreen from the occiput** for the next AGR. Don\'t **chase the pain**: because of compensation the AGR is often in a **different region** from the complaint (e.g., the **painful SI joint is often opposite** the real problem). Best for **complex, hardest** cases.',
    '**Why it works: tensegrity** (Buckminster **Fuller**, 1929; **Ingber**\'s biotensegrity). The body is a continuous **tension** network around isolated **compression** struts; added tension anywhere is shared by every member, which protects the **weakest link**. Remove the key restriction and the system\'s **self-correcting potential re-emerges**. It echoes Still: "Any variation from health has a cause, and the cause has a location."',
    '**Fryette\'s Principle III (Nelson\'s rule):** introducing motion in one plane **modifies** motion in the others; a second motion **restricts** the other two; a third produces **physiologic locking**. The AGR screen uses this: lock a region in 3 planes and **spring diagonally** ("vector window"). **Normal = yields/springs; dysfunction = hard end feel, no joint play.** It is also why you **sidebend before rotating** in cervical HVLA.',
    '**Screen patterns:** **cranial** = horizontal *non-contracting* band at the skull base; **OA/AA** = horizontal *contracting* band at C1–2; **thoracic** level that springs **better laterally** = vertebra, **worse laterally** = **rib**; **unilateral vertical band medial to the scapula** = **ipsilateral arm**; **bilateral lumbar band** worse seated = **lumbar**; **horizontal band at the sacral base + seated flexion test** = **sacrum**; **unilateral vertical lumbar band + standing flexion test**, easing seated = **lower extremity** or **iliosacral** (hard end feel near the SI joint).',
    '**Lower half details:** standing flexion positive side = the PSIS that rides **most cephalad** at end range; seated = the one that moves **farthest**. Iliosacral AGR → follow **HIPLSIT**: **H**ip long restrictors, **I**nnominate and sacral shears, **P**ubic, **L**umbar (non-compensated L5), **S**acral torsions, **I**nnominate rotations/flares, **T**horacic. **Both tests positive → treat the worse one** ("if in doubt, treat the worst first").',
  ],

  sections: [
    {
      id: 'why',
      title: 'Why sequence: origins and philosophy',
      nodes: [
        {
          type: 'list',
          title: 'Edward G. Stiles, DO, FAAO',
          items: [
            'Graduated from **Kirksville** in 1965; mentored there by **George Andrew Laughlin, DO** (a grandchild of A.T. Still) until 1981.',
            'Took over the OMT practice of **Perrin T. Wilson, DO** (Cambridge, MA) in 1968.',
            'Member of the original 1970 **MET tutorial** of **Fred L. Mitchell Sr., DO** (founder of muscle energy).',
            'Later Professor of OPP at Pikeville (KYCOM) and Director of Neuromusculoskeletal Medicine at Pikeville Medical Center.',
            'His teaching: use a **clinical paradigm**, not a cookbook or checklist. **Every patient is unique**; treat each by their own sequence so you reach the AGR instead of spending time on **compensations**.',
          ],
        },
        {
          type: 'list',
          title: 'Why sequencing',
          items: [
            'A **"global"** approach: best when the problem is **complex**, for the **hardest cases**, and it best demonstrates osteopathic philosophy.',
            '**Chasing pain often fails.** Example: the **painful SI joint is frequently on the side opposite** the problem.',
            'The AGR **may be, and frequently is, in a different region** from the chief complaint, because of compensation.',
            'Analogy: when several men share a load and **one drops his end**, the ones still carrying it are the ones you **hear complaining**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Tensegrity: why the pain isn\'t where the problem is',
          items: [
            'Coined by **Buckminster Fuller** (1929): **tension + integrity**. **Donald Ingber, MD, PhD** applied it to living tissue (**biotensegrity**).',
            'A tensegrity system is **self-supporting and self-correcting**, needs no internal vertical or horizontal supports, and has **isolated, non-touching compression struts** (bones) in a **continuous tension network** (fascia, muscles, ligaments).',
            'Tension is **transmitted across all members**: more tension on one member increases compression on all of them, and the system shifts load to **protect the weakest link**.',
            'So a restriction in one place shows up as strain and pain **somewhere else**. The body works as a tensegrity system **as long as somatic dysfunction isn\'t severe enough to negate it**; the DO\'s job is to remove the barriers so that **tensegrity potential re-emerges** (Stiles).',
          ],
        },
        {
          type: 'list',
          title: 'Benefits',
          items: [
            '**Physician:** time efficiency; quickly identify the key area; treating it also changes **all the adaptations** related to it.',
            '**Patient:** feels their uniqueness is appreciated; builds respect and trust; **tensegrity phenomena activate**.',
            '"You have the right numbers, but having the right numbers won\'t always open the lock": **sequence is vital**.',
          ],
        },
      ],
    },

    {
      id: 'principle3',
      title: 'Principle III of spinal mechanics',
      nodes: [
        {
          type: 'p',
          text: '**Fryette\'s Principle III ("Nelson\'s rule"):** "Initiating motion of a vertebral segment in any plane of motion will **modify** the movement of that segment in other planes of motion." Sequencing rests on this, on the musculoskeletal system as a **functional** and **tensegrity** unit, and on **fascia** connecting all areas.',
        },
        { type: 'svg', title: 'Adding motions until the segment locks', svg: principleSvg },
        {
          type: 'table',
          head: ['', 'Normal joint', 'Restrictive barrier (dysfunction)'],
          rows: [
            ['**At the end of range**', 'A **yield or spring** in all three planes at once', 'Can\'t respond; **guarding** results'],
            ['**End feel**', 'Soft, springs', '**Hard, unyielding**; no joint play in any vector ("vector window")'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Where Principle III shows up on exams',
          items: [
            'Cervical HVLA: **sidebend before rotating** so the locked segment is localized and the rotational thrust stays safe.',
            'Any question asking why adding flexion changes rotation/SB range → Principle III.',
            { text: 'Principles I and II (Type I neutral: SB and rotation opposite; Type II non-neutral: same side) come from Fryette; Principle III was added by C.R. Nelson.', beyondLecture: true },
          ],
        },
      ],
    },

    {
      id: 'screen',
      title: 'The AGR screen',
      nodes: [
        {
          type: 'list',
          title: 'How to examine',
          items: [
            'Examine the patient both **standing and seated**.',
            'Use **slow "sweeping"** motions that are **deliberate** (interpretive palpation) and **firm but gentle**.',
            'Ask "where is the most restriction?" **End feel is the crucial issue**: the AGR has a **hard end feel** with **no spring or joint play in any vector** ("vector window").',
            '**Step 1:** standing and seated AGR screen to find the **worst region**. **Step 2:** make a **segmental diagnosis** in that region.',
          ],
        },
        { type: 'svg', title: 'Screen patterns and what they mean', svg: bandsSvg },
        { type: 'slide', n: 21, caption: 'Sequencing regions on the screen.', identify: ['Horizontal band at the skull base: cranial / OA-AA', 'Unilateral vertical bands: upper extremity (upper) and lower extremity/iliosacral (lower)', 'Ribcage arrows at a thoracic level', 'Horizontal band at the sacral base: sacrum'] },
        {
          type: 'table',
          title: 'Hand technique by region',
          head: ['Region', 'How to screen'],
          rows: [
            ['**Cervical**', 'Thumb rests over the **articular pillars**. Slowly **flex** until motion reaches the base of the thenar eminence; keep flexion; add **SB and rotation** until you feel motion at the base of the thumb (normal = physiologic lock). With the thumb tip, **translate diagonally posterior → anterior on the opposite side**, moving all three planes at once'],
            ['**Thoracic**', 'Thumb over the **facets**; use the **ipsilateral shoulder** for sweeping motions; introduce **SB or rotation first, then F/E**; at end range, **spring diagonally** with the thumb for joint play; repeat on the other side'],
            ['**Lumbar/SI**', 'Thumb over the lumbar/SI facets; shoulder sweeps (**SB, rotation, extension**); SB or rotation first, then extension; spring diagonally to find the AGR in the lumbar/SI area; repeat other side'],
          ],
          caption: 'One hand induces motion; the other palpates/listens and challenges.',
        },
        { type: 'slide', n: 24, caption: 'Hand placement for testing the cervical region.', identify: ['Motion-inducing hand', 'Palpating/listening and challenging hand'] },
      ],
    },

    {
      id: 'upper',
      title: 'Interpreting the upper body',
      nodes: [
        {
          type: 'table',
          title: 'Cervical interpretation',
          head: ['Pattern', 'Finding', 'Next step'],
          rows: [
            ['**Dural / cranial**', '**Non-contracting** horizontal band over C1–C2, may feel **"leathery"**; or tight upper nuchal ligament', 'Full **cranial screen** and treat'],
            ['**Upper cervical (OA/AA)**', 'Non-dural; **suboccipitals contract** with testing → **contracting** horizontal band over C1–C2', 'Diagnose and treat the **more restricted** of OA and AA'],
            ['**Lower cervical (C2–C7)**', 'Restriction **localizes to one level**', '**Tri-planar diagnosis** at that level and treat'],
          ],
        },
        {
          type: 'table',
          title: 'Thoracic level: vertebra or rib?',
          head: ['Keep springing while you palpate laterally along that level\'s rib…', 'Meaning', 'Next step'],
          rows: [
            ['Spring **improves** laterally ("greatest restriction near the vertebra")', '**Vertebral** restriction', 'Motion test the segment for a **tri-planar diagnosis**'],
            ['Spring **worsens** laterally ("restriction worsens along the rib")', '**Rib** dysfunction', '**Respiratory/structural screen of the rib cage**'],
          ],
        },
        {
          type: 'list',
          title: 'Sequencing the rib cage',
          items: [
            'If the AGR is the rib cage, you **don\'t have to treat the rib you used to decide**: it only **points you** to the rib cage.',
            'Next, screen the rib cage for its own AGR:',
            '**Respiratory patterns** → find the **key rib** (the **most restricted group** if several).',
            '**Rib torsions** → **treat the vertebra first**.',
            '**Structural rib** dysfunctions → often **clear with sequencing**.',
            '**Anterior (sternal/mediastinal)** restriction → **screen the sternum**.',
          ],
        },
        {
          type: 'list',
          title: 'Upper extremity pattern',
          items: [
            '**Unilateral**, diffuse **vertical band of paravertebral tightness medial to the scapula** → AGR usually in the **ipsilateral upper extremity**.',
            'Check the **shoulder** (AC, SC), **arm** (radial head, ulnar restriction, interosseous membrane), **wrist** (carpals).',
            'Correcting it frequently **eliminates the vertical band**.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Upper cervical (OA/AA) pattern: contracting horizontal band over C1–C2.', identify: ['Suboccipital muscles', 'C1–C2 level'] },
        { type: 'slide', n: 32, caption: 'Thoracic decision: vertebral pattern improves laterally; rib pattern worsens laterally.', identify: ['Vertebral pattern', 'Rib cage pattern'] },
        { type: 'slide', n: 36, caption: 'Upper extremity pattern: unilateral vertical band medial to the scapula.', identify: ['Vertical paravertebral band', 'Medial border of the scapula'] },
      ],
    },

    {
      id: 'lower',
      title: 'Interpreting the lower body',
      nodes: [
        {
          type: 'list',
          title: 'If the AGR is in the lower half',
          items: [
            'Consider **lumbar, sacral, pelvic (iliosacral)** and **lower extremity** regions.',
            'Check a **standing** and **seated flexion test**; together they separate the regions.',
          ],
        },
        {
          type: 'table',
          title: 'Flexion tests',
          head: ['', 'Standing flexion test', 'Seated flexion test'],
          rows: [
            ['**Setup**', 'Thumbs on the **inferior slope of the PSISs**, fingers on the iliac crests; eyes level with the PSISs; patient bends to touch the toes (let the pelvis come back toward you)', 'Seated, hips/knees 90°, **feet stabilized**; thumbs on the inferior PSISs; patient tucks the head, rolls the shoulders and bends forward with elbows between the knees'],
            ['**Positive side**', 'The PSIS that moves **most cephalad** at the **end** of the motion', 'The PSIS that moves the **greatest distance** (more forward) at the end'],
            ['**Points to**', '**Iliosacral / lower extremity**', '**Sacrum** (sacroiliac) / lumbar'],
          ],
          caption: 'Hold firmly so your thumbs ride the bone, not skin, fascia or fabric.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the two tests separate the regions',
          items: [
            'Standing, the legs are part of the chain: a restriction in the **innominate or lower extremity** drags that PSIS up as the trunk bends.',
            'Seated, the ischia fix the innominates and the **legs are taken out**, so asymmetry now reflects the **sacrum** moving on the ilia.',
            'That is why a lower-extremity band **eases when the patient sits**.',
          ],
        },
        {
          type: 'table',
          title: 'Lower-half patterns',
          head: ['AGR', 'Findings', 'Next'],
          rows: [
            ['**Lower extremity**', 'Unilateral vertical lumbar band; **+ standing flexion test same side**; band **lessens seated**', 'Evaluate the leg: **hip long restrictors** (often corrected), **knee** (fibular head, tibial rotation), **ankle** (anterior talus, anterior tibia on talus/posterior talus), **foot** (navicular, cuboid, cuneiforms)'],
            ['**Iliosacral**', 'As above **plus a hard end feel springing near the ipsilateral SI joint**', 'Pelvic landmarks; treat in **HIPLSIT** order'],
            ['**Sacrum**', 'More restriction over the **sacral base/SI** than lumbar; **horizontal band** across the sacral base; hard end feel there; **+ seated flexion test**', 'Sacral landmarks: **shears** (unilateral/bilateral flexion or extension) and **torsions** (anterior/posterior, left/right axis)'],
            ['**Lumbar**', 'Restriction **localizes to one level** on the seated exam', '**Tri-planar diagnosis** and treat'],
          ],
        },
        {
          type: 'table',
          title: 'HIPLSIT: order for treating the pelvic region',
          head: ['Letter', 'Treat'],
          rows: [
            ['**H**', '**Hip** long restrictors'],
            ['**I**', '**Innominate and sacral shears**'],
            ['**P**', '**Pubic** dysfunctions'],
            ['**L**', '**Lumbars** (non-compensated L5)'],
            ['**S**', '**Sacral** torsions'],
            ['**I**', '**Innominate** rotations and flares'],
            ['**T**', '**Thoracic** dysfunctions'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Both flexion tests positive?',
          text: '**Treat the one that looks worse. If in doubt, treat the worst first.** Then retest your segmental diagnosis, **restart the screen at the base of the occiput**, find the next AGR, and treat.',
        },
        { type: 'slide', n: 43, caption: 'Standing flexion test: positive side is the PSIS that rises most at end range.', identify: ['Thumbs on the inferior PSISs', 'Asymmetric PSIS motion'] },
        { type: 'slide', n: 46, caption: 'Seated flexion test.', identify: ['Elbows passing between the knees', 'PSIS that moves the greatest distance'] },
        { type: 'slide', n: 47, caption: 'Lower extremity pattern: unilateral lumbar band with a positive standing flexion test.', identify: ['Diffuse vertical paravertebral band', 'Positive standing flexion test on the same side'] },
      ],
    },

    {
      id: 'clinical',
      title: 'How COMLEX tests this',
      nodes: [
        {
          type: 'list',
          items: [
            'A patient with pain in one place and the **most restricted, hard-end-feel** area somewhere else → treat the **AGR**, not the pain.',
            'Thoracic finding that **worsens laterally** → **rib**; **improves** → **vertebra**.',
            '**Standing** flexion test positive with a unilateral lumbar band that eases seated → **lower extremity/iliosacral**; **seated** positive with a sacral-base band → **sacrum**.',
            'Rib torsion found → **treat the vertebra first**.',
            '**Principle III**: adding motion in one plane restricts the others (basis of locking).',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'In osteopathic sequencing, "AGR" stands for:',
      choices: [
        { text: 'Anterior Glide Restriction', why: 'No.' },
        { text: 'Area of Greatest Restriction', why: 'Correct.' },
        { text: 'Active Global Release', why: 'No.' },
        { text: 'Articular Gapping Range', why: 'No.' },
        { text: 'Autonomic Ganglion Reflex', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Area of Greatest Restriction**: the region with the hardest end feel, which is treated first.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'Who developed the sequencing (AGR) approach taught in this lecture?',
      choices: [
        { text: 'Fred Mitchell Sr., DO', why: 'Founder of MET; Stiles was in his tutorial.' },
        { text: 'Edward G. Stiles, DO', why: 'Correct.' },
        { text: 'Lawrence Jones, DO', why: 'Counterstrain.' },
        { text: 'Charles H. Spencer, DO', why: 'Spencer technique.' },
        { text: 'Harrison Fryette, DO', why: 'Spinal mechanics Principles I and II.' },
      ],
      answer: 1,
      explanation: '**Edward G. Stiles, DO, FAAO**, Kirksville 1965, mentored by George Andrew Laughlin, DO.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Fryette\'s Principle III states that:',
      choices: [
        { text: 'In neutral, sidebending and rotation occur to opposite sides', why: 'Principle I.' },
        { text: 'In flexion or extension, sidebending and rotation occur to the same side', why: 'Principle II.' },
        { text: 'Initiating motion in one plane modifies the segment\'s motion in the other planes', why: 'Correct.' },
        { text: 'Rotation always precedes sidebending', why: 'No.' },
        { text: 'The sacrum moves opposite to the ilia', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Principle III (Nelson\'s rule):** motion in one plane modifies the others; a second motion restricts the other two; a third creates physiologic locking.',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'When a normal spinal joint is challenged at its physiologic barrier in three planes, what is felt?',
      choices: [
        { text: 'A hard, unyielding end feel', why: 'Dysfunction.' },
        { text: 'A yield or spring', why: 'Correct.' },
        { text: 'Crepitus', why: 'Not the expected normal.' },
        { text: 'Muscle guarding', why: 'Dysfunction.' },
        { text: 'No motion at all', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Normal: **yield/spring** in all three planes simultaneously. Restrictive barrier: **hard end feel**, guarding, no joint play.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Tensegrity as a concept was introduced by:',
      choices: [
        { text: 'A.T. Still', why: 'His philosophy fits it, but he didn\'t coin it.' },
        { text: 'Buckminster Fuller', why: 'Correct (1929).' },
        { text: 'Donald Ingber', why: 'Applied it to living tissue (biotensegrity).' },
        { text: 'Edward Stiles', why: 'Applied it clinically.' },
        { text: 'Arthur Guyton', why: 'Physiology.' },
      ],
      answer: 1,
      explanation: '**Fuller** (1929): tension + integrity. **Ingber**: biotensegrity.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'On the AGR screen, a horizontal NON-contracting band of tightness at the skull base that feels "leathery" points to:',
      choices: [
        { text: 'OA/AA dysfunction', why: 'That band contracts with testing.' },
        { text: 'Dural/cranial restriction', why: 'Correct.' },
        { text: 'Rib dysfunction', why: 'No.' },
        { text: 'Upper extremity', why: 'Vertical unilateral band.' },
        { text: 'Sacrum', why: 'Band at the sacral base.' },
      ],
      answer: 1,
      explanation: '**Non-contracting**, leathery horizontal band over C1–2 (or tight upper nuchal ligament) → **cranial screen**. **Contracting** band → OA/AA.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'A thoracic level is the AGR. As you keep springing and palpate laterally along its rib, the restriction gets worse. What does this indicate?',
      choices: [
        { text: 'Vertebral restriction', why: 'Vertebral restriction improves laterally.' },
        { text: 'Rib dysfunction: screen the rib cage', why: 'Correct.' },
        { text: 'Upper extremity dysfunction', why: 'Vertical band medial to the scapula.' },
        { text: 'Cranial dysfunction', why: 'No.' },
        { text: 'Normal finding', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Worse laterally = **rib**; better laterally = **vertebra**.',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'A unilateral vertical band of paravertebral tightness medial to the scapula suggests the AGR is in:',
      choices: [
        { text: 'The contralateral leg', why: 'No.' },
        { text: 'The ipsilateral upper extremity', why: 'Correct.' },
        { text: 'The sacrum', why: 'Horizontal band at the base.' },
        { text: 'The cranium', why: 'Skull base band.' },
        { text: 'The lumbar spine', why: 'Bilateral lumbar band.' },
      ],
      answer: 1,
      explanation: 'Unilateral vertical band medial to the scapula → **ipsilateral arm** (AC/SC, radial head, ulna, interosseous, carpals).',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'In the standing flexion test, the positive side is:',
      choices: [
        { text: 'The PSIS that stays lowest', why: 'Opposite.' },
        { text: 'The PSIS that moves most cephalad at the end of the motion', why: 'Correct.' },
        { text: 'The side of pain', why: 'Not the definition.' },
        { text: 'The side that moves first', why: 'End range is read.' },
        { text: 'Always the right', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Positive = PSIS **most cephalad at end range**; points to the iliosacral/lower extremity side.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'What does the "H" in HIPLSIT stand for?',
      choices: [
        { text: 'Hamstrings', why: 'No.' },
        { text: 'Hip long restrictors', why: 'Correct.' },
        { text: 'Hyoid', why: 'No.' },
        { text: 'Head', why: 'No.' },
        { text: 'HVLA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'HIPLSIT: **Hip long restrictors, Innominate & sacral shears, Pubic, Lumbar (non-compensated L5), Sacral torsions, Innominate rotations/flares, Thoracic**.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'During rib cage sequencing, a rib torsion is found. What is treated first?',
      choices: [
        { text: 'The rib directly with MET', why: 'Treat the vertebra first.' },
        { text: 'The associated vertebra', why: 'Correct.' },
        { text: 'The sternum', why: 'For anterior restrictions.' },
        { text: 'The contralateral rib', why: 'No.' },
        { text: 'The sacrum', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Rib torsions: treat the vertebra first.** Respiratory patterns → key rib; structural ribs often clear with sequencing.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'After treating an AGR and confirming improvement, what is the next step?',
      choices: [
        { text: 'End the session', why: 'Rescreen.' },
        { text: 'Treat the painful area next', why: 'Don\'t chase pain.' },
        { text: 'Restart the AGR screen at the base of the occiput to find the next AGR', why: 'Correct.' },
        { text: 'Repeat the same technique three more times', why: 'Not the sequence.' },
        { text: 'Perform a standing flexion test only', why: 'Incomplete.' },
      ],
      answer: 2,
      explanation: 'Retest, then **start the screen again from the occiput**, find the next AGR, treat.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 42-year-old has 6 months of right SI-region pain unresponsive to repeated local OMT to the right SI joint. AGR screen: unilateral vertical band in the LEFT lumbar paraspinals, positive LEFT standing flexion test, band eases when seated, hard end feel springing near the LEFT SI joint. What should be treated?',
      choices: [
        { text: 'The right SI joint again', why: 'Chasing the pain.' },
        { text: 'The left iliosacral region, following HIPLSIT', why: 'Correct.' },
        { text: 'The sacrum, because the seated test is positive', why: 'The seated test isn\'t the positive one.' },
        { text: 'The cervical spine', why: 'Not where the AGR is.' },
        { text: 'Nothing: compensations resolve alone', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Unilateral band + **standing** flexion + hard end feel near the SI on the left = **left iliosacral AGR**. The painful SI joint is often **opposite** the problem.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 30-year-old runner has right-sided low back tightness. Screen: unilateral vertical band in the right lumbar paraspinals, positive right standing flexion test, band lessens seated, no hard end feel near the SI joint. Where should you look next?',
      choices: [
        { text: 'Right lower extremity: hip long restrictors, fibular head, tibia, talus, navicular/cuboid', why: 'Correct.' },
        { text: 'Sacral torsions', why: 'Would show a sacral-base band and seated test.' },
        { text: 'Cranial screen', why: 'No.' },
        { text: 'Left upper extremity', why: 'No.' },
        { text: 'Thoracic spine', why: 'Not indicated by the pattern.' },
      ],
      answer: 0,
      explanation: 'Lower extremity AGR: unilateral lumbar band, ipsilateral **+ standing flexion**, eases seated, **no SI hard end feel** → evaluate the **right leg**.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 55-year-old with chronic low back pain has a horizontal band of tightness across the sacral base, a hard end feel springing at the base, and a positive left seated flexion test. Which diagnoses should be assessed next?',
      choices: [
        { text: 'Hip long restrictors and innominate flares', why: 'Iliosacral/LE pattern.' },
        { text: 'Sacral shears (flexion/extension) and sacral torsions', why: 'Correct.' },
        { text: 'Rib torsions', why: 'No.' },
        { text: 'OA/AA', why: 'No.' },
        { text: 'Radial head', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sacral AGR → sacral landmarks: **shears** (unilateral/bilateral flexion or extension) and **torsions** (forward/backward, left/right axes).',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 38-year-old violinist has left neck and shoulder pain. Screen: unilateral vertical band of paravertebral tightness medial to the left scapula; cervical screen unremarkable. What is the best next step?',
      choices: [
        { text: 'Treat the left trapezius trigger points only', why: 'Chasing the pain.' },
        { text: 'Evaluate the left upper extremity: AC/SC, radial head, ulna, interosseous membrane, carpals', why: 'Correct.' },
        { text: 'Evaluate the right leg', why: 'Wrong pattern.' },
        { text: 'Cranial screen', why: 'No skull-base band.' },
        { text: 'Thoracic HVLA at T4', why: 'Not the AGR.' },
      ],
      answer: 1,
      explanation: 'Vertical band medial to the scapula → **ipsilateral UE**; correcting it often eliminates the band.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 47-year-old has mid-back pain. The AGR screen localizes to T6 on the right; as you maintain springing and palpate laterally along right rib 6, the restriction steadily worsens. Respiratory testing then shows right ribs 5–7 failing to rise with inhalation. What should be treated first?',
      choices: [
        { text: 'T6 vertebra', why: 'The pattern is rib (worse laterally).' },
        { text: 'Right rib 6, because it was used to decide', why: 'The decision rib only points to the rib cage.' },
        { text: 'Right rib 5, the key rib of an exhalation group', why: 'Correct.' },
        { text: 'Right rib 7, the key rib', why: 'Exhalation key is the top (BITE).' },
        { text: 'The sternum', why: 'No anterior restriction described.' },
      ],
      answer: 2,
      explanation: 'Worse laterally → **rib cage**. Then find the key rib: ribs failing to rise = **exhalation group** → **top (rib 5)**. The rib used for the decision isn\'t necessarily the one treated.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old has chronic headaches. The screen reveals a horizontal band over C1–C2 in which the suboccipital muscles contract when tested. What is the next step?',
      choices: [
        { text: 'Full cranial screen', why: 'That is for the non-contracting (dural) band.' },
        { text: 'Diagnose and treat the more restricted of OA and AA', why: 'Correct.' },
        { text: 'Tri-planar diagnosis at C5', why: 'Lower cervical pattern.' },
        { text: 'Rib cage screen', why: 'No.' },
        { text: 'Standing flexion test', why: 'Lower half.' },
      ],
      answer: 1,
      explanation: '**Contracting** band over C1–2 = upper cervical (OA/AA): treat the **more restricted** atypical joint.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 35-year-old has both standing and seated flexion tests positive on the right; the seated asymmetry looks more pronounced. What does the lecture advise?',
      choices: [
        { text: 'Treat both regions equally in one session', why: 'Not the guidance.' },
        { text: 'Treat the one that looks worse (here, the sacral/seated finding) first', why: 'Correct.' },
        { text: 'Ignore both; treat the cervical spine', why: 'No.' },
        { text: 'Always treat the standing finding first', why: 'No fixed rule.' },
        { text: 'Repeat the tests until only one is positive', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Treat the one that looks worse. **If in doubt, treat the worst first.**"',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A student asks why the clinician spends time screening the whole body when the patient\'s complaint is a sore right shoulder. Which explanation best reflects the lecture?',
      choices: [
        { text: 'Pain always arises exactly where the dysfunction is', why: 'Opposite of the lecture.' },
        { text: 'As a tensegrity system, the body redistributes tension, so the AGR is often in a different region; treating it changes the related compensations', why: 'Correct.' },
        { text: 'Screening is only for billing', why: 'No.' },
        { text: 'The shoulder can\'t be treated directly', why: 'It can.' },
        { text: 'Global screening is only for children', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tensegrity: tension is shared across the system to protect the weakest link; treating the **key area** also changes **all related adaptations**.',
      omm: true,
    },
  ],
}
