// Source: ANATOMY/03EMB_Weeks 2-3..pptx — Dr. Ehab Ishteiwy, MD (34 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const twosSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Day 12 to 13 implanted blastocyst showing the week of twos: two trophoblast layers, a bilaminar disc, two cavities and two layers of extraembryonic mesoderm">
<style>
.tw-t{fill:var(--ink);font-size:13px;font-weight:700}
.tw-s{fill:var(--muted);font-size:11px}
.tw-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.tw-l{stroke:var(--line);stroke-width:1}
</style>
<text class="tw-t" x="340" y="18" text-anchor="middle">Day ~13: the "week of twos"</text>
<circle cx="190" cy="180" r="140" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<circle cx="190" cy="180" r="124" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<circle cx="190" cy="180" r="112" fill="var(--paper)" stroke="var(--c4)" stroke-width="2" stroke-dasharray="5 3"/>
<ellipse cx="160" cy="70" rx="12" ry="7" fill="var(--fill5)" stroke="var(--c6)"/>
<ellipse cx="236" cy="62" rx="10" ry="6" fill="var(--fill5)" stroke="var(--c6)"/>
<ellipse cx="300" cy="140" rx="7" ry="11" fill="var(--fill5)" stroke="var(--c6)"/>
<path d="M190,68 L190,118" stroke="var(--c4)" stroke-width="14"/>
<ellipse cx="190" cy="140" rx="44" ry="20" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="tw-s" x="190" y="144" text-anchor="middle">amniotic cavity</text>
<rect x="140" y="158" width="100" height="10" fill="var(--c3)"/>
<rect x="140" y="168" width="100" height="8" fill="var(--c5)"/>
<ellipse cx="190" cy="206" rx="48" ry="30" fill="var(--fill3)" stroke="var(--c5)" stroke-width="1.5"/>
<text class="tw-s" x="190" y="210" text-anchor="middle">2° yolk sac</text>
<text class="tw-s" x="190" y="252" text-anchor="middle">chorionic cavity</text>
<text class="tw-s" x="190" y="265" text-anchor="middle">(extraembryonic coelom)</text>
<line class="tw-l" x1="246" y1="62" x2="372" y2="66"/>
<line class="tw-l" x1="198" y1="92" x2="372" y2="96"/>
<line class="tw-l" x1="314" y1="135" x2="372" y2="126"/>
<line class="tw-l" x1="242" y1="163" x2="372" y2="156"/>
<line class="tw-l" x1="242" y1="173" x2="372" y2="186"/>
<line class="tw-l" x1="312" y1="202" x2="372" y2="218"/>
<line class="tw-l" x1="282" y1="244" x2="372" y2="250"/>
<text class="tw-b" x="378" y="70" fill="var(--c6)">Lacunae with maternal blood</text>
<text class="tw-b" x="378" y="100">Connecting stalk (→ umbilical cord)</text>
<text class="tw-b" x="378" y="130">Syncytiotrophoblast (outer; no mitosis; hCG)</text>
<text class="tw-b" x="378" y="160" fill="var(--c3)">Epiblast (columnar; faces amnion)</text>
<text class="tw-b" x="378" y="190" fill="var(--c5)">Hypoblast (cuboidal; faces yolk sac)</text>
<text class="tw-b" x="378" y="222">Cytotrophoblast (inner; mitotic)</text>
<text class="tw-b" x="378" y="254">Extraembryonic mesoderm</text>
<text class="tw-s" x="378" y="268">somatic (lines cytotrophoblast) + splanchnic</text>
<text class="tw-s" x="378" y="300">Lacunae + eroded sinusoids = uteroplacental circulation</text>
</svg>`

const villiSvg = `
<svg viewBox="0 0 680 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-sections of primary, secondary and tertiary chorionic villi">
<style>
.vi-t{fill:var(--ink);font-size:13px;font-weight:700}
.vi-s{fill:var(--muted);font-size:11px}
.vi-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="vi-t" x="340" y="18" text-anchor="middle">Chorionic villi in cross-section</text>
<circle cx="113" cy="100" r="58" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<circle cx="113" cy="100" r="42" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="vi-b" x="113" y="186" text-anchor="middle">PRIMARY</text>
<text class="vi-s" x="113" y="202" text-anchor="middle">end of week 2</text>
<text class="vi-s" x="113" y="218" text-anchor="middle">cytotrophoblast core</text>
<text class="vi-s" x="113" y="232" text-anchor="middle">+ syncytial cover</text>
<circle cx="340" cy="100" r="58" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<circle cx="340" cy="100" r="42" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<circle cx="340" cy="100" r="28" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<text class="vi-b" x="340" y="186" text-anchor="middle">SECONDARY</text>
<text class="vi-s" x="340" y="202" text-anchor="middle">early week 3</text>
<text class="vi-s" x="340" y="218" text-anchor="middle">+ extraembryonic</text>
<text class="vi-s" x="340" y="232" text-anchor="middle">mesoderm core</text>
<circle cx="567" cy="100" r="58" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<circle cx="567" cy="100" r="42" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<circle cx="567" cy="100" r="28" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<circle cx="556" cy="94" r="7" fill="var(--paper)" stroke="var(--c2)" stroke-width="2"/>
<circle cx="578" cy="108" r="6" fill="var(--paper)" stroke="var(--c2)" stroke-width="2"/>
<circle cx="572" cy="86" r="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="2"/>
<text class="vi-b" x="567" y="186" text-anchor="middle">TERTIARY</text>
<text class="vi-s" x="567" y="202" text-anchor="middle">end of week 3</text>
<text class="vi-s" x="567" y="218" text-anchor="middle">+ fetal capillaries</text>
<text class="vi-s" x="567" y="232" text-anchor="middle">(definitive villus)</text>
<text class="vi-s" x="206" y="58" fill="var(--c6)">syncytio-</text>
<text class="vi-s" x="206" y="72" fill="var(--c6)">trophoblast</text>
<text class="vi-s" x="206" y="132" fill="var(--c1)">cyto-</text>
<text class="vi-s" x="206" y="146" fill="var(--c1)">trophoblast</text>
<text class="vi-s" x="432" y="126" fill="var(--c4)">mesoderm</text>
<text class="vi-s" x="432" y="70" fill="var(--c2)">vessels →</text>
</svg>`

export default {
  summary: [
    'Week 2 is the **"week of twos"**: the trophoblast splits into **cytotrophoblast + syncytiotrophoblast**, the embryoblast into **epiblast + hypoblast** (bilaminar disc), two cavities appear (**amniotic cavity + yolk sac**), and extraembryonic mesoderm splits into **somatic + splanchnic** layers.',
    '**Syncytiotrophoblast** erodes maternal sinusoids so blood fills its lacunae (**uteroplacental circulation**, days 11–12) and secretes **hCG**. Trophoblast overgrowth without a normal embryo = **hydatidiform mole** (very high hCG, "snowstorm" ultrasound, risk of **choriocarcinoma**).',
    'Week 3 = **gastrulation**: epiblast cells pass through the **primitive streak** (migration controlled by **FGF8**) to form **endoderm** (replacing hypoblast), **mesoderm**, and the remaining **ectoderm**. **All three germ layers come from the epiblast**.',
    'The **notochord** induces the neural plate and survives as the **nucleus pulposus**. A primitive streak that persists → **sacrococcygeal teratoma** (most common newborn tumor). Too little caudal mesoderm → **caudal dysgenesis (sirenomelia)**.',
    'The **allantois** → **urachus** → **median umbilical ligament**; incomplete closure gives a **patent urachus** (urine at the umbilicus), **urachal cyst** or **sinus**. Villi mature from **primary (cytotrophoblast)** → **secondary (+ mesoderm)** → **tertiary (+ capillaries)** by the end of week 3.',
  ],
  sections: [
    {
      id: 'week2',
      title: 'Week 2: completion of implantation and the bilaminar disc',
      nodes: [
        {
          type: 'p',
          text: 'By day 6 the blastocyst has begun to implant. Week 2 finishes the job. Everything that happens comes in **twos**, so the week is easy to rebuild from one idea: each existing tissue splits into two.',
        },
        { type: 'svg', title: 'The week of twos', svg: twosSvg },
        {
          type: 'table',
          title: 'Week 2 timeline',
          head: ['Day', 'Event'],
          rows: [
            ['**~7.5**', 'Trophoblast over the embryoblast → inner **cytotrophoblast** (mononuclear, divides) + outer **syncytiotrophoblast** (multinucleated, **does not divide**: fed new nuclei by the cytotrophoblast). Embryoblast → **epiblast** (columnar, next to the new **amniotic cavity**; **amnioblasts** form the amnion) + **hypoblast** (cuboidal, next to the blastocyst cavity)'],
            ['**9**', 'Vacuoles in the syncytium fuse into **lacunae**. At the abembryonic pole, the **exocoelomic (Heuser) membrane** + hypoblast line the **primary yolk sac** (exocoelomic cavity), which replaces the blastocyst cavity'],
            ['**11–12**', 'Blastocyst **completely embedded** (slight bulge into the uterine lumen). Syncytiotrophoblast erodes dilated maternal capillaries (**sinusoids**): maternal blood flows through the lacunae = **uteroplacental circulation**. **Extraembryonic mesoderm** appears; its cavities merge into the **extraembryonic coelom (chorionic cavity)**'],
            ['**13**', '**Primary chorionic villi** (first stage of the placenta). Hypoblast cells form the **secondary (definitive) yolk sac**. **Chorion** = extraembryonic somatic mesoderm + both trophoblast layers. **Connecting stalk** (→ umbilical cord) suspends the embryo, amnion and yolk sac in the chorionic cavity'],
            ['**14**', 'Still a flat bilaminar disc. A thickened circle of columnar hypoblast cells forms the **prechordal plate**: organizer of the **head (forebrain induction)** and future **oropharyngeal membrane**'],
          ],
        },
        { type: 'slide', n: 4, caption: 'Day 7.5: implantation, trophoblast layers and the bilaminar disc.', identify: ['Syncytiotrophoblast', 'Cytotrophoblast', 'Epiblast', 'Hypoblast', 'Amniotic cavity', 'Amnioblasts'] },
        { type: 'slide', n: 7, caption: 'Days 11–13: extraembryonic mesoderm and coelom.', identify: ['Extraembryonic somatic mesoderm', 'Extraembryonic splanchnic mesoderm', 'Extraembryonic coelom', 'Lacunae with maternal blood'] },
        { type: 'slide', n: 9, caption: 'Day 13: primary villi and the secondary yolk sac.', identify: ['Primary chorionic villi', 'Secondary yolk sac', 'Connecting stalk', 'Chorion'] },
        {
          type: 'table',
          title: 'Which week-2 layer does what?',
          head: ['Structure', 'Fate / function'],
          rows: [
            ['**Syncytiotrophoblast**', 'Invades endometrium, erodes sinusoids, **secretes hCG** (keeps the corpus luteum making progesterone)'],
            ['**Cytotrophoblast**', 'Stem layer for the syncytium; forms villus cores and the cytotrophoblastic shell'],
            ['**Epiblast**', 'Source of **all three germ layers** (and the amnion)'],
            ['**Hypoblast**', 'Lines the yolk sac; forms the prechordal plate; **contributes no cells to the embryo proper**'],
            ['**Extraembryonic somatic mesoderm**', 'Chorion (with trophoblast), amnion covering, **connecting stalk**'],
            ['**Extraembryonic splanchnic mesoderm**', 'Covers the yolk sac'],
          ],
        },
        {
          type: 'list',
          title: 'Decidual reaction',
          items: [
            'Endometrial stromal cells swell with **glycogen and lipid** to become **decidual cells**; the endometrium becomes thicker, more vascular and edematous.',
            'Purpose: (1) **nutrition** for the implanting embryo, and (2) an **immunologically privileged site**: a local "safe zone" where the maternal immune response to the genetically foreign embryo is damped.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**hCG** from the syncytiotrophoblast is detectable in maternal blood by about **day 8** after fertilization and in urine shortly after: the basis of pregnancy tests. It acts like **LH** to keep the **corpus luteum** making progesterone until the placenta takes over (~weeks 8–10).',
            'Abnormal implantation sites: **ectopic pregnancy**, most often in the **ampulla of the uterine tube**; rupture → hemorrhage, a surgical emergency.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mole',
      title: 'Hydatidiform mole and choriocarcinoma',
      nodes: [
        {
          type: 'p',
          text: 'A **molar pregnancy** is trophoblast that grows with little or no embryo. Because the syncytiotrophoblast makes hCG, a mass of excess trophoblast gives **very high hCG**.',
        },
        {
          type: 'table',
          title: 'Complete vs partial mole',
          head: ['', 'Complete mole', 'Partial mole'],
          rows: [
            ['**Mechanism (lecture)**', 'Sperm fertilizes an **"empty" egg** (no maternal pronucleus)', 'Embryo or fetus partially develops but does not survive'],
            ['**Karyotype**', '**46,XX** (sperm DNA duplicated), all paternal', '**Triploid: 69,XXY** (2 sperm + 1 egg)'],
            ['**Fetal parts**', 'None', 'Present'],
            ['**hCG**', '**Very high**', 'Raised, less so'],
            ['**Ultrasound**', '**"Snowstorm"** / "cluster of grapes"', 'Fetal parts + focal cystic placenta'],
            ['**Choriocarcinoma risk**', '**Higher** (~2–3%)', 'Low'],
          ],
          caption: 'Karyotype, imaging and risk rows are board-standard detail beyond the slides.',
          beyondLecture: true,
        },
        { type: 'slide', n: 33, caption: 'Molar pregnancy ultrasound: "snowstorm" appearance without an embryo.', identify: ['Echogenic vesicular pattern', 'No embryo or fetal parts'] },
        {
          type: 'list',
          title: 'After a mole',
          items: [
            'All trophoblastic tissue must be removed (suction curettage), because remnants can become **choriocarcinoma**.',
            '**Choriocarcinoma** is malignant and spreads **through the bloodstream** to the **lungs** (most common), liver, vagina, bone, intestine and brain.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Classic vignette: **uterus large for dates**, painless **vaginal bleeding** in the first trimester, **hyperemesis**, early **preeclampsia (before 20 weeks)**, and sometimes **hyperthyroidism** (hCG shares a subunit with TSH and cross-stimulates its receptor).',
            'Follow-up: track **serial β-hCG** to zero; rising or plateauing hCG means persistent gestational trophoblastic disease.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gastrulation',
      title: 'Week 3: gastrulation and the trilaminar disc',
      nodes: [
        {
          type: 'p',
          text: '**Gastrulation** establishes all **three germ layers** and the body axes: it is the start of **morphogenesis** (development of body form). Its first visible sign is the **primitive streak**, a groove on the dorsal epiblast at the **caudal** end. Once it appears, you can name **cranial/caudal, dorsal/ventral and right/left**.',
        },
        { type: 'slide', n: 15, caption: 'Formation of the primitive streak (dorsal view and section).', identify: ['Primitive streak', 'Primitive node', 'Primitive pit', 'Prechordal plate', 'Cloacal membrane'] },
        {
          type: 'list',
          title: 'How the trilaminar disc forms',
          items: [
            '**Primitive node** (cranial end of the streak) surrounds the **primitive pit**, formed by invagination of epiblast cells.',
            'Epiblast cells proliferate, migrate toward the streak, **turn inward and detach** (an epithelial-to-mesenchymal transition), then spread beneath the remaining epiblast.',
            'The first cells in **displace the hypoblast** completely → **endoderm**. So the hypoblast contributes no cells to the embryo.',
            'Cells that stop in between → **mesoderm**. The epiblast left on the surface → **ectoderm**.',
            'A cell\'s fate is set by where it passes through the streak; migration and specification are controlled by **FGF8**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"Gastrulation makes the **Tri**laminar disc in week **Thr**ee."',
            'Everything in the embryo comes from the **epiblast**; the hypoblast is "high and dry" (yolk sac only).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 17, caption: 'Germ layers and examples of their derivatives (textbook table used in lecture).', identify: ['Ectoderm: epidermis, nervous system, pigment cells', 'Mesoderm: muscle, blood, kidney tubules', 'Endoderm: lining of airways and gut, thyroid, pancreas'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The germ-layer table on this slide lists the **adrenal cortex** under endoderm. The adrenal **cortex** is **mesoderm** (coelomic epithelium near the urogenital ridge); the adrenal **medulla** is **neural crest**. The Weeks 3–8 lecture gives the cortex as mesodermal.',
          ],
        },
        {
          type: 'list',
          title: 'Fate of the primitive streak',
          items: [
            'Keeps making mesoderm until **early week 4**, then shrinks into the **sacrococcygeal region** and normally disappears by the **end of week 4**.',
            'If it persists → **sacrococcygeal teratoma**: a germ cell tumor with tissues from **all 3 germ layers**; the **most common tumor in newborns** (~1 in 35,000), **~80% female**, mostly benign, surgically excised, good prognosis.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Caudal dysgenesis (sirenomelia, "mermaid syndrome")**: too little caudal mesoderm → fused or hypoplastic lower limbs, vertebral anomalies, **renal agenesis**, **imperforate anus**, genital anomalies. It can follow genetic abnormalities or toxic insults to gastrulation.',
            'The board association for caudal regression is **maternal diabetes** (poorly controlled, pregestational).',
          ],
        },
      ],
    },
    {
      id: 'notochord',
      title: 'Notochord, neurenteric canal and allantois',
      nodes: [
        {
          type: 'list',
          title: 'Building the notochord',
          items: [
            '**Prenotochordal cells** enter through the **cranial** part of the primitive node and migrate forward in the midline to the **prechordal plate**.',
            'They briefly insert into the hypoblast as the **notochordal plate**, then, as endoderm replaces the hypoblast, detach to form a solid rod: the **definitive notochord**.',
            'It forms **cranial end first**; caudal parts are added as the streak moves caudally. As the notochordal process lengthens, the **primitive streak shortens**.',
            '**Neurenteric canal**: a temporary connection between the **amniotic cavity and yolk sac** at the primitive pit; it closes when the notochord is complete.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Formation of the notochord.', identify: ['Primitive node and pit', 'Notochordal process', 'Notochordal plate in the endoderm', 'Definitive notochord', 'Prechordal plate'] },
        {
          type: 'table',
          title: 'Notochord: functions and fate',
          head: ['Role', 'Details'],
          rows: [
            ['**Primary inductor**', 'Induces overlying ectoderm to thicken into the **neural plate** (CNS primordium)'],
            ['**Midline axis**', 'Defines the body\'s axis; vertebral bodies form around it'],
            ['**Adult remnant**', 'Degenerates as vertebral bodies form; persists as the **nucleus pulposus** of the intervertebral discs'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Chordoma** = malignant tumor of notochord remnants, at the two ends of the axis: the **clivus/skull base** and the **sacrum**.',
            'Prenotochordal cells and the prechordal plate also induce the **forebrain**; defects in midline signaling (e.g., **Sonic hedgehog**) cause **holoprosencephaly**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Allantois',
          items: [
            'When the **cloacal membrane** appears at the caudal end of the disc (~day 16), the yolk sac\'s posterior wall sends a small diverticulum into the connecting stalk: the **allantois (allantoenteric diverticulum)**.',
            'In humans it stays **rudimentary** but is linked to **bladder** development. Its proximal part persists as the **urachus**, which becomes the **median umbilical ligament** in the adult.',
            'Vessels associated with it become the **umbilical vessels**.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Urachal anomalies.', identify: ['Urachal cyst (middle part open)', 'Urachal fistula / patent urachus (whole tract open)', 'Urachal sinus at the umbilical end', 'Urachal sinus / diverticulum at the bladder end'] },
        {
          type: 'table',
          title: 'Urachal anomalies',
          head: ['Anomaly', 'What stays open', 'Presentation'],
          rows: [
            ['**Urachal cyst**', 'Middle part only', 'Silent until **infected** and swollen (midline mass below the umbilicus)'],
            ['**Patent urachus (urachal fistula)**', 'Entire tract', '**Straw-colored urine leaking from the umbilicus**: rare but serious'],
            ['**Urachal sinus**', 'Umbilical end', 'Fluid or urine from the umbilicus'],
            ['**Vesicourachal diverticulum**', 'Bladder end', 'Outpouching of the bladder dome → urinary infections'],
          ],
          caption: 'The lecture calls the bladder-end defect a "urachal sinus (bladder end)"; most texts call it a vesicourachal diverticulum.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            'Umbilical ligaments, midline to lateral: **median** = urachus (allantois), **medial** = obliterated **umbilical arteries**, **lateral** = folds over the **inferior epigastric** vessels (not a remnant).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'villi',
      title: 'Further development of the trophoblast',
      nodes: [
        { type: 'svg', title: 'Primary, secondary and tertiary villi', svg: villiSvg },
        {
          type: 'table',
          title: 'Villus maturation',
          head: ['Villus', 'When', 'Core'],
          rows: [
            ['**Primary**', 'End of week 2 (day 13)', '**Cytotrophoblast** core covered by syncytiotrophoblast'],
            ['**Secondary**', 'Early week 3', 'Extraembryonic **mesoderm** grows into the core'],
            ['**Tertiary (definitive)**', 'End of week 3', '**Blood vessels (villous capillaries)** form in the mesoderm'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'One of the lecture\'s concept questions gives "**cytotrophoblast only**" as the composition of a primary villus. The lecture\'s own Week 3 overview describes it as a **cytotrophoblastic core covered by a syncytial layer**, which is the standard definition. The point of the question is that there is **no mesoderm and no vessel** yet.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Primary, secondary and tertiary villi in longitudinal and transverse section.', identify: ['Primary villus', 'Secondary villus (mesoderm core)', 'Tertiary villus (capillaries)'] },
        {
          type: 'list',
          title: 'End of week 3',
          items: [
            'Cytotrophoblast cells push through the syncytium to form the **cytotrophoblastic shell**, which surrounds the chorionic sac and **attaches it to the endometrium**.',
            'Embryonic blood begins to flow slowly through villous capillaries. **O₂ and nutrients diffuse** from maternal blood in the **intervillous spaces** into the embryo\'s blood; **CO₂ and wastes** diffuse back.',
            '**Stem (anchoring) villi** run from the chorionic plate to the **decidua basalis**. **Free (terminal, floating, branch) villi** branch off them and do the **exchange**.',
            'The embryo hangs from the shell by the **connecting stalk** (future umbilical cord); the chorionic cavity is larger; neurulation has started.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which layer of the trophoblast is multinucleated, does not divide, and secretes hCG?',
      choices: [
        { text: 'Cytotrophoblast', why: 'Mononuclear and mitotic; supplies the syncytium.' },
        { text: 'Syncytiotrophoblast', why: 'Correct.' },
        { text: 'Epiblast', why: 'Embryoblast layer.' },
        { text: 'Hypoblast', why: 'Embryoblast layer.' },
        { text: 'Exocoelomic membrane', why: 'Lines the primary yolk sac.' },
      ],
      answer: 1,
      explanation: 'The **syncytiotrophoblast** invades, erodes sinusoids and makes **hCG**; it relies on the cytotrophoblast for new nuclei.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Uteroplacental circulation is first established when:',
      choices: [
        { text: 'The zona pellucida disappears', why: 'Day 4–5; precedes implantation.' },
        { text: 'Syncytiotrophoblast erodes maternal sinusoids so blood fills the lacunae (days 11–12)', why: 'Correct.' },
        { text: 'Tertiary villi form capillaries (end of week 3)', why: 'That starts embryonic flow in the villi.' },
        { text: 'The umbilical cord forms', why: 'Later.' },
        { text: 'The decidual reaction begins', why: 'Prepares the endometrium.' },
      ],
      answer: 1,
      explanation: '**Days 11–12**: lacunae + maternal sinusoids become continuous → maternal blood flows through the trophoblast.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The chorion is formed by:',
      choices: [
        { text: 'Amnion and yolk sac', why: 'No.' },
        { text: 'Extraembryonic somatic mesoderm plus cytotrophoblast and syncytiotrophoblast', why: 'Correct.' },
        { text: 'Extraembryonic splanchnic mesoderm plus hypoblast', why: 'That covers the yolk sac.' },
        { text: 'Epiblast and amnioblasts', why: 'Amnion.' },
        { text: 'Decidua basalis', why: 'Maternal.' },
      ],
      answer: 1,
      explanation: '**Chorion** = somatic extraembryonic mesoderm + both trophoblast layers; it forms the wall of the chorionic sac.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The prechordal plate, a thickening of the hypoblast at the end of week 2, is important because it:',
      choices: [
        { text: 'Forms the notochord', why: 'Notochord comes from the primitive node.' },
        { text: 'Organizes the head (forebrain induction) and marks the future oropharyngeal membrane', why: 'Correct.' },
        { text: 'Becomes the cloacal membrane', why: 'Caudal end.' },
        { text: 'Forms the allantois', why: 'Yolk sac diverticulum.' },
        { text: 'Gives rise to the primitive streak', why: 'Epiblast.' },
      ],
      answer: 1,
      explanation: 'The **prechordal plate** induces the forebrain and gives endoderm of the **oropharyngeal membrane**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What is the first morphologic sign of gastrulation?',
      choices: [
        { text: 'Notochord', why: 'Forms after the streak.' },
        { text: 'Primitive streak', why: 'Correct.' },
        { text: 'Somites', why: 'Day 20 onward.' },
        { text: 'Neural plate', why: 'Induced by the notochord.' },
        { text: 'Secondary yolk sac', why: 'Week 2.' },
      ],
      answer: 1,
      explanation: 'The **primitive streak** on the dorsal epiblast establishes the axes.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'During gastrulation, the epiblast cells that displace the hypoblast become:',
      choices: [
        { text: 'Ectoderm', why: 'Remaining surface epiblast.' },
        { text: 'Mesoderm', why: 'Intermediate cells.' },
        { text: 'Endoderm', why: 'Correct.' },
        { text: 'Amnion', why: 'From amnioblasts, week 2.' },
        { text: 'Trophoblast', why: 'Outer cell mass.' },
      ],
      answer: 2,
      explanation: 'First cells through the streak replace the hypoblast → **endoderm**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which signaling molecule controls cell migration and specification through the primitive streak?',
      choices: [
        { text: 'BMP4', why: 'Ventralizing / epidermis signal; inhibited for neural induction.' },
        { text: 'FGF8', why: 'Correct.' },
        { text: 'VEGF', why: 'Angiogenesis.' },
        { text: 'Retinoic acid', why: 'Modulates HOX genes.' },
        { text: 'hCG', why: 'Hormone.' },
      ],
      answer: 1,
      explanation: '**FGF8** controls migration through the streak.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'What adult structure is a remnant of the notochord?',
      choices: [
        { text: 'Anulus fibrosus', why: 'Sclerotome-derived.' },
        { text: 'Nucleus pulposus', why: 'Correct.' },
        { text: 'Filum terminale', why: 'Pia mater.' },
        { text: 'Ligamentum flavum', why: 'Connective tissue.' },
        { text: 'Median umbilical ligament', why: 'Urachus.' },
      ],
      answer: 1,
      explanation: 'The notochord degenerates as vertebral bodies form, persisting as the **nucleus pulposus**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A persistent remnant of the primitive streak gives rise to:',
      choices: [
        { text: 'Chordoma', why: 'Notochord remnant.' },
        { text: 'Sacrococcygeal teratoma', why: 'Correct.' },
        { text: 'Hydatidiform mole', why: 'Trophoblast.' },
        { text: 'Meningocele', why: 'Neural tube defect.' },
        { text: 'Urachal cyst', why: 'Allantois.' },
      ],
      answer: 1,
      explanation: 'Residual streak in the sacrococcygeal region → **teratoma** with all 3 germ layers.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The proximal allantois persists as the urachus, which in the adult is the:',
      choices: [
        { text: 'Medial umbilical ligament', why: 'Umbilical artery remnant.' },
        { text: 'Median umbilical ligament', why: 'Correct.' },
        { text: 'Ligamentum teres hepatis', why: 'Umbilical vein.' },
        { text: 'Ligamentum venosum', why: 'Ductus venosus.' },
        { text: 'Lateral umbilical fold', why: 'Inferior epigastric vessels.' },
      ],
      answer: 1,
      explanation: 'Allantois → urachus → **median umbilical ligament**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A secondary chorionic villus is distinguished from a primary villus by:',
      choices: [
        { text: 'A syncytial covering', why: 'Both have it.' },
        { text: 'A core of extraembryonic mesoderm', why: 'Correct.' },
        { text: 'Fetal capillaries', why: 'Tertiary.' },
        { text: 'Attachment to the decidua basalis', why: 'Stem villi.' },
        { text: 'Hofbauer cells', why: 'Later placental macrophages.' },
      ],
      answer: 1,
      explanation: 'Primary = cytotrophoblast core; **secondary = + mesoderm**; tertiary = + vessels.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which villi carry out most maternal–fetal exchange?',
      choices: [
        { text: 'Stem (anchoring) villi', why: 'Structural attachment to decidua basalis.' },
        { text: 'Free (terminal, floating) villi', why: 'Correct.' },
        { text: 'Primary villi', why: 'Too early; no vessels.' },
        { text: 'Villi of the chorion laeve', why: 'Degenerate (smooth chorion).' },
        { text: 'The cytotrophoblastic shell', why: 'Anchoring.' },
      ],
      answer: 1,
      explanation: '**Free (branch) villi** bathe in intervillous maternal blood and do the exchange.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 24-year-old G1P0 at 11 weeks by dates has vaginal bleeding and severe nausea. The uterus is the size of an 18-week pregnancy. β-hCG is 380,000 mIU/mL. Ultrasound shows a "snowstorm" pattern and no fetus. Which tissue is proliferating, and what is the most likely karyotype?',
      choices: [
        { text: 'Epiblast; 46,XX', why: 'Epiblast is embryonic; there is no embryo.' },
        { text: 'Trophoblast; 46,XX of entirely paternal origin', why: 'Correct: complete mole.' },
        { text: 'Trophoblast; 69,XXY', why: 'Partial mole: fetal parts usually seen, hCG less extreme.' },
        { text: 'Hypoblast; 45,X', why: 'No.' },
        { text: 'Decidua; 46,XY', why: 'Maternal tissue does not make hCG.' },
      ],
      answer: 1,
      explanation: '**Complete mole**: sperm fertilizes an empty egg and duplicates → **46,XX, all paternal**; no fetus; very high hCG from **trophoblast**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'The patient in the previous case undergoes suction evacuation. Six weeks later her β-hCG is rising, and chest x-ray shows multiple round nodules. Which statement is correct?',
      choices: [
        { text: 'This is normal hCG washout', why: 'hCG should fall steadily to zero.' },
        { text: 'She likely has choriocarcinoma that spread hematogenously to the lungs', why: 'Correct.' },
        { text: 'The nodules are lymphatic spread from the uterus', why: 'Choriocarcinoma spreads through blood.' },
        { text: 'She has a new normal pregnancy', why: 'Lung nodules argue against it.' },
        { text: 'This represents a sacrococcygeal teratoma', why: 'Newborn tumor.' },
      ],
      answer: 1,
      explanation: 'Retained trophoblast can become **choriocarcinoma**, which spreads **through the bloodstream**, most often to the **lungs**. That is why all trophoblast is removed and hCG is followed.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A newborn girl has a large mass protruding from the area between the coccyx and anus. Imaging shows mixed solid and cystic components with fat and calcifications. Pathology finds skin, cartilage and intestinal epithelium. Failure of which embryonic structure to regress explains this?',
      choices: [
        { text: 'Notochord', why: 'Chordoma; not a mixed-tissue tumor.' },
        { text: 'Primitive streak', why: 'Correct: sacrococcygeal teratoma.' },
        { text: 'Neurenteric canal', why: 'Neurenteric cysts.' },
        { text: 'Allantois', why: 'Urachal anomalies.' },
        { text: 'Cloacal membrane', why: 'Imperforate anus.' },
      ],
      answer: 1,
      explanation: 'Tissue from **all 3 germ layers** in the sacrococcygeal region = **teratoma** from persistent primitive streak; most common newborn tumor, mostly female and benign.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A newborn of a mother with poorly controlled pregestational type 1 diabetes has fused lower limbs, absent sacral vertebrae, an imperforate anus and bilateral renal agenesis. Which process was deficient?',
      choices: [
        { text: 'Neural tube closure', why: 'Gives NTDs.' },
        { text: 'Formation of mesoderm in the caudal embryo during gastrulation', why: 'Correct: caudal dysgenesis.' },
        { text: 'Lateral folding', why: 'Body wall defects.' },
        { text: 'Notochord induction of the neural plate', why: 'Not this pattern.' },
        { text: 'Trophoblast invasion', why: 'Placental.' },
      ],
      answer: 1,
      explanation: '**Caudal dysgenesis (sirenomelia)**: insufficient caudal mesoderm → limb fusion, vertebral, renal, anal and genital defects. Strongly associated with **maternal diabetes**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 3-week-old has clear, straw-colored fluid dripping from the umbilicus that worsens when he cries. The fluid has a high creatinine. What is the diagnosis?',
      choices: [
        { text: 'Omphalocele', why: 'Herniated bowel in a sac.' },
        { text: 'Patent urachus (urachal fistula)', why: 'Correct.' },
        { text: 'Vitelline (omphalomesenteric) fistula', why: 'Would drain meconium/stool.' },
        { text: 'Urachal cyst', why: 'Closed at both ends; no drainage unless infected.' },
        { text: 'Umbilical granuloma', why: 'Moist pink tissue; not urine.' },
      ],
      answer: 1,
      explanation: 'The whole urachus stays open → **urine from the umbilicus** (high creatinine). Contrast: a vitelline duct fistula drains intestinal contents.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 35-year-old has a tender midline mass halfway between the umbilicus and pubic symphysis with fever. CT shows a fluid collection connected to neither the bladder nor the umbilicus. Which structure gave rise to it?',
      choices: [
        { text: 'Vitelline duct', why: 'Ileal / umbilical region (Meckel).' },
        { text: 'Allantois (urachus), middle segment', why: 'Correct: infected urachal cyst.' },
        { text: 'Umbilical artery', why: 'Medial ligaments, lateral to midline.' },
        { text: 'Notochord', why: 'Axial skeleton.' },
        { text: 'Primitive streak', why: 'Sacrococcygeal.' },
      ],
      answer: 1,
      explanation: '**Urachal cyst**: only the middle of the urachus remains open; usually silent until it becomes infected.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 42-year-old has chronic headaches and diplopia from a right lateral rectus palsy. MRI shows a destructive midline mass of the clivus with a physaliferous ("bubbly") cell pattern on biopsy. The tumor arises from remnants of:',
      choices: [
        { text: 'Rathke pouch', why: 'Craniopharyngioma (suprasellar).' },
        { text: 'Notochord', why: 'Correct: chordoma.' },
        { text: 'Primitive streak', why: 'Teratoma, sacrococcygeal.' },
        { text: 'Neural crest', why: 'Neuroblastoma etc.' },
        { text: 'Prechordal plate', why: 'Not a tumor source.' },
      ],
      answer: 1,
      explanation: '**Chordoma** arises from notochord remnants at the **clivus** or **sacrum**; clival tumors often affect **CN VI**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A pathologist examines a 20-day conceptus. Villi contain a mesodermal core with small blood vessels, and cytotrophoblast cells have pushed through the syncytium to contact the endometrium. Which statement about this stage is true?',
      choices: [
        { text: 'Embryonic blood is beginning to flow through villous capillaries', why: 'Correct: tertiary villi, end of week 3.' },
        { text: 'Maternal blood has not yet reached the trophoblast', why: 'Happens days 11–12.' },
        { text: 'The embryo is still a bilaminar disc', why: 'Trilaminar by week 3.' },
        { text: 'The villi are primary villi', why: 'Vessels = tertiary.' },
        { text: 'The hypoblast is still the ventral layer of the embryo', why: 'Replaced by endoderm.' },
      ],
      answer: 0,
      explanation: 'Vessels in villi = **tertiary villi**; with the **cytotrophoblastic shell** attaching the sac, embryonic blood starts flowing and exchange begins by the end of week 3.',
      omm: false,
    },
  ],
}
