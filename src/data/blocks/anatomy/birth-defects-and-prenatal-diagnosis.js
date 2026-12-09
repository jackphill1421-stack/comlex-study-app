// Source: ANATOMY/06EMB_Birth Defects and Prenatal Diagnosis..pptx — Dr. Ehab Ishteiwy, MD (40 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const periodSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sensitivity to teratogens by developmental period: all-or-none in weeks 1 to 2, major malformations in weeks 3 to 8, minor and functional defects in the fetal period">
<style>
.cp-t{fill:var(--ink);font-size:13px;font-weight:700}
.cp-s{fill:var(--muted);font-size:11px}
.cp-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="cp-t" x="340" y="18" text-anchor="middle">When an insult happens decides what it causes</text>
<line x1="40" y1="180" x2="650" y2="180" stroke="var(--line)" stroke-width="1.5"/>
<path d="M40,176 L120,176 L150,60 L250,46 L330,70 L360,128 L650,150" fill="none" stroke="var(--c6)" stroke-width="3"/>
<rect x="40" y="186" width="80" height="22" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="cp-b" x="80" y="201" text-anchor="middle">Wk 1–2</text>
<rect x="124" y="186" width="232" height="22" rx="6" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="cp-b" x="240" y="201" text-anchor="middle">Wk 3–8 (embryonic)</text>
<rect x="360" y="186" width="290" height="22" rx="6" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="cp-b" x="505" y="201" text-anchor="middle">Wk 9–38 (fetal)</text>
<text class="cp-s" x="80" y="226" text-anchor="middle">"all or none":</text>
<text class="cp-s" x="80" y="240" text-anchor="middle">death or no effect</text>
<text class="cp-s" x="240" y="226" text-anchor="middle">peak sensitivity: organogenesis</text>
<text class="cp-s" x="240" y="240" text-anchor="middle">→ MAJOR MALFORMATIONS</text>
<text class="cp-s" x="505" y="226" text-anchor="middle">growth and maturation</text>
<text class="cp-s" x="505" y="240" text-anchor="middle">→ minor anomalies, functional defects, growth restriction</text>
<text class="cp-s" x="200" y="38">risk of a birth defect</text>
<text class="cp-s" x="430" y="112">brain, eyes, ears, genitalia stay sensitive</text>
</svg>`

const dxSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timing of prenatal tests: chorionic villus sampling 10 to 12 weeks, amniocentesis 15 to 18 weeks, cord blood sampling after 18 weeks, ultrasound throughout">
<style>
.dx-t{fill:var(--ink);font-size:13px;font-weight:700}
.dx-s{fill:var(--muted);font-size:11px}
.dx-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="dx-t" x="340" y="18" text-anchor="middle">Prenatal tests by gestational week (lecture timing)</text>
<line x1="130" y1="190" x2="660" y2="190" stroke="var(--line)" stroke-width="1.5"/>
<g class="dx-s">
<text x="130" y="206" text-anchor="middle">0</text>
<text x="262" y="206" text-anchor="middle">10</text>
<text x="395" y="206" text-anchor="middle">20</text>
<text x="527" y="206" text-anchor="middle">30</text>
<text x="660" y="206" text-anchor="middle">40</text>
<text x="395" y="224" text-anchor="middle">gestational week</text>
</g>
<text class="dx-b" x="20" y="50">Ultrasound</text>
<rect x="160" y="38" width="500" height="16" rx="6" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="dx-s" x="20" y="64">non-ionizing; any time</text>
<text class="dx-b" x="20" y="94">CVS</text>
<rect x="262" y="82" width="27" height="16" rx="5" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="dx-s" x="296" y="95">10–12 wk · placental villi · earliest karyotype</text>
<text class="dx-b" x="20" y="128">Amniocentesis</text>
<rect x="329" y="116" width="40" height="16" rx="5" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="dx-s" x="376" y="129">15–18 wk · fetal cells in fluid + AFP</text>
<text class="dx-b" x="20" y="162">PUBS</text>
<rect x="369" y="150" width="291" height="16" rx="5" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="dx-s" x="20" y="176">after 18 wk · umbilical vein</text>
</svg>`

export default {
  summary: [
    'Birth defects (congenital anomalies) have **3 causes**: **environmental**, **genetic** and **multifactorial** (most). Weeks **1–2** are **all-or-none**; weeks **3–8** (organogenesis) are the **most sensitive** and give **major malformations**; the fetal period gives **minor, functional and growth** defects.',
    '**Malformation** = a structure forms wrong (weeks 3–8). **Disruption** = a normally formed part is destroyed (amniotic band). **Deformation** = prolonged mechanical force molds it (clubfoot from oligohydramnios; often reversible). **Syndrome** = known common cause; **association** = nonrandom cluster, cause unknown (VACTERL).',
    'Teratogens act by **genotype, stage, dose and duration**, through **specific mechanisms**, and cause **death, malformation, growth restriction or functional disorders**. Classes: **infectious** (TORCH, Zika), **physical** (hyperthermia → NTDs; radiation), **chemical** (thalidomide → phocomelia; valproate → NTDs; warfarin, ACE inhibitors, isotretinoin, alcohol) and **hormonal** (androgenic progestins, **DES**).',
    '**Fetal alcohol syndrome** needs all 3: **facial features** (smooth philtrum, thin upper lip, short palpebral fissures), **growth problems**, **CNS problems**. Alcohol is the leading (preventable) cause of intellectual disability.',
    'Prenatal diagnosis: **ultrasound** (first line, non-ionizing), **MRI** (follow-up), **AFP** (**↑ NTDs and abdominal wall defects; ↓ trisomy 21 and 18**), **CVS 10–12 wk** (small limb-reduction risk), **amniocentesis 15–18 wk**, **PUBS after 18 wk** (sample and transfuse the fetus).',
  ],
  sections: [
    {
      id: 'categories',
      title: 'Birth defects: causes, timing and terminology',
      nodes: [
        {
          type: 'p',
          text: '**Birth defect**, **congenital malformation** and **congenital anomaly** mean the same thing: a **structural, behavioral, functional or metabolic** disorder present at birth. Their study is **teratology** (dysmorphology). Causes fall into 3 categories: **environmental**, **genetic**, and **multifactorial** (environment acting on genetic susceptibility, the largest group).',
        },
        { type: 'svg', title: 'Critical periods', svg: periodSvg },
        { type: 'slide', n: 4, caption: 'Risk of birth defects by gestational age.', identify: ['Low risk in weeks 1–2 (all-or-none)', 'Peak risk in the embryonic period', 'Declining risk in the fetal period'] },
        { type: 'slide', n: 5, caption: 'Critical periods of human development by organ.', identify: ['Major (dark) vs minor (light) sensitivity bars', 'CNS sensitive throughout', 'Heart, limbs, palate windows'] },
        {
          type: 'table',
          title: 'Types of abnormalities',
          head: ['Type', 'Mechanism', 'Timing', 'Example'],
          rows: [
            ['**Malformation**', 'Structure **forms abnormally**', 'Mostly **weeks 3–8**; some as early as week 2', '**Heterotaxy** (organs misarranged as the body axes are set, week 2–3)'],
            ['**Disruption**', '**Destruction** of an already normal structure', 'Any time after formation', '**Amniotic bands** strangling a limb; vascular accidents'],
            ['**Deformation**', '**Mechanical force** molds a part over a long period', 'Usually later in gestation', '**Clubfoot** from uterine compression; often musculoskeletal and **reversible**'],
          ],
        },
        {
          type: 'table',
          title: 'Syndrome vs association',
          head: ['', 'Syndrome', 'Association'],
          rows: [
            ['**Definition**', 'Group of anomalies with a **specific common cause**', '**Nonrandom** co-occurrence of ≥2 anomalies more often than chance, **cause unknown**'],
            ['**Diagnosis?**', 'Yes', '**Not a diagnosis**'],
            ['**Example**', '**Down syndrome** (trisomy 21)', '**VACTERL**'],
            ['**Why it matters**', 'Counseling, recurrence risk', 'Finding one component → **search for the others**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '**VACTERL**: **V**ertebral defects, **A**nal atresia, **C**ardiac defects, **T**racheo-**E**sophageal fistula, **R**enal anomalies, **L**imb (radial) defects. The lecture spells it "VACTREL".',
            'A **sequence** is one primary defect that sets off a cascade, e.g., **Potter sequence** from oligohydramnios, **Pierre Robin** from micrognathia.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'teratology',
      title: 'Principles of teratology',
      nodes: [
        {
          type: 'list',
          title: 'Five principles: what decides whether an agent causes a defect',
          items: [
            '**Genotype** of the conceptus and how it interacts with the environment: the same exposure affects some embryos and not others.',
            '**Developmental stage** at exposure: each organ has its own critical window.',
            '**Dose and duration** of exposure.',
            'Teratogens act by **specific mechanisms** on developing cells and tissues (pathogenesis).',
            'Outcomes: **death, malformation, growth retardation and functional disorders**.',
          ],
        },
        {
          type: 'p',
          text: 'Human teratogens fall into 4 classes: **infectious**, **physical**, **chemical (drugs)** and **hormonal**. Medication risk is hard to study because most data are **retrospective** and pregnant women take many drugs (an average of **4**; only **20%** take none). There is too little information to judge ~**90%** of drugs, but relatively few are proven teratogens.',
        },
        {
          type: 'table',
          title: 'Infectious teratogens (Langman Table 9.1)',
          head: ['Agent', 'Congenital malformations'],
          rows: [
            ['**Rubella**', '**Cataracts**, glaucoma, **heart defects** (PDA), **hearing loss**, tooth abnormalities'],
            ['**Cytomegalovirus**', '**Microcephaly**, visual impairment, intellectual disability, fetal death'],
            ['**Herpes simplex**', 'Microphthalmia, microcephaly, retinal dysplasia'],
            ['**Varicella**', '**Skin scarring**, **limb hypoplasia**, intellectual disability, muscle atrophy'],
            ['**Toxoplasmosis**', '**Hydrocephalus**, **cerebral calcifications**, microphthalmia (chorioretinitis)'],
            ['**Syphilis (*T. pallidum*)**', 'Intellectual disability, **hearing loss**'],
            ['**Zika**', '**Microcephaly**, **intracranial calcifications**, brain and eye abnormalities'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Classic triads to tell them apart:',
            '**Toxoplasmosis**: chorioretinitis + hydrocephalus + **diffuse** intracranial calcifications. Mother exposed to **cat feces** or undercooked meat.',
            '**CMV**: **periventricular** calcifications, hearing loss, petechiae. The most common congenital infection.',
            '**Rubella**: cataracts + deafness + PDA, with a "blueberry muffin" rash.',
            '**Syphilis**: Hutchinson teeth, saddle nose, saber shins, rhinitis ("snuffles").',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Physical agents',
          head: ['Agent', 'Effect'],
          rows: [
            ['**Hyperthermia** (fever, hot tubs, saunas)', 'Disturbs **neurulation** → **neural tube defects** (anencephaly, spina bifida)'],
            ['**Ionizing radiation**', 'Kills **rapidly dividing cells** → almost any defect depending on **dose and stage** (microcephaly, spina bifida, cleft palate, limb defects); also **mutagenic** to germ cells'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Physical agents table.', identify: ['X-rays', 'Hyperthermia'] },
        { type: 'slide', n: 15, caption: 'Chemical teratogens (Langman Table 9.1).', identify: ['Thalidomide', 'Valproic acid', 'Phenytoin', 'Warfarin', 'ACE inhibitors', 'Isotretinoin', 'Alcohol', 'Lithium'] },
        {
          type: 'table',
          title: 'Chemical teratogens to know cold',
          head: ['Drug', 'Defect', 'Why (mechanism)'],
          rows: [
            ['**Thalidomide**', '**Limb defects (amelia, meromelia, phocomelia)**, heart malformations', 'Antinauseant/sleeping pill; the 1961 epidemic proved drugs cross the placenta'],
            ['**Valproic acid**', '**Neural tube defects**; heart, craniofacial, limb', 'Folate antagonism / HDAC inhibition'],
            ['**Phenytoin**', '**Fetal hydantoin syndrome**: facial defects, intellectual disability (+ nail and digit hypoplasia)', '—'],
            ['**Aminopterin** (folate antagonist)', 'Anencephaly, hydrocephaly, cleft lip and palate', 'Blocks folate'],
            ['**Trimethadione**', 'Cleft palate, heart, urogenital and skeletal defects', '—'],
            ['**Topiramate**', 'Cleft lip and/or palate', '—'],
            ['**Lithium**', '**Heart malformations** (Ebstein anomaly)', '—'],
            ['**Warfarin**', '**Nasal hypoplasia, stippled epiphyses**', 'Vitamin K–dependent bone proteins'],
            ['**ACE inhibitors**', '**Growth retardation, fetal death** (renal damage, oligohydramnios)', 'Fetal kidney depends on angiotensin II'],
            ['**Mycophenolate**', 'Cleft lip and palate, heart defects, **microtia**, microcephaly', '—'],
            ['**Isotretinoin (vitamin A)**', 'Small, abnormally shaped **ears**, **mandibular hypoplasia**, cleft palate, **heart defects**', 'Retinoic acid alters **HOX** signaling and neural crest'],
            ['**SSRIs, opioids, amphetamines**', 'Heart defects, NTDs, facial clefts, gastroschisis (opioids)', '—'],
            ['**Industrial solvents, organic mercury, lead**', 'Abortion and prematurity; **cerebral palsy–like** neurological symptoms (mercury); growth and neurological disorders (lead)', '—'],
          ],
          caption: 'Parenthetical additions (Ebstein anomaly, mechanisms) are board-standard detail beyond the slides.',
        },
        {
          type: 'list',
          title: 'Limb terms from the thalidomide story',
          items: [
            '**Amelia**: complete absence of a limb.',
            '**Meromelia**: partial absence of a limb.',
            '**Phocomelia**: long bones absent; hands and feet attached to the trunk by small irregular bones ("seal limbs").',
          ],
        },
        {
          type: 'list',
          title: 'Illicit drugs, cigarettes and alcohol',
          items: [
            '**LSD**: linked to limb and CNS malformations, though pure LSD in moderate doses shows no evidence of teratogenicity.',
            '**Cocaine**: **premature labor, IUGR, spontaneous abortion** (vasoconstriction; also placental abruption).',
            '**Cigarette smoking**: **orofacial clefts**, **IUGR**, **premature delivery**.',
            '**Alcohol**: **fetal alcohol spectrum disorder (FASD)** covers the whole range. **Fetal alcohol syndrome (FAS)** is the severe end. **Alcohol-related neurodevelopmental disorder (ARND)** = CNS involvement without full FAS criteria. Alcohol is the **leading cause of intellectual disability**.',
          ],
        },
        {
          type: 'table',
          title: 'FAS: all 3 criteria required',
          head: ['Criterion', 'Details'],
          rows: [
            ['**1. All three facial features**', '**Smooth philtrum**, **thin upper lip** (vermilion border), **short palpebral fissures** (short distance between inner and outer eye corners, so the eyes look wide-set)'],
            ['**2. Growth problems**', 'Height, weight or both below normal'],
            ['**3. CNS problems**', 'Structural (e.g., microcephaly) and/or functional (developmental delay, poor coordination, attention problems)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'One lecture concept question says FAS does **not** require "low birth weight." The criteria slide requires **growth problems in height, weight or both**. The point is that low **birth** weight specifically isn\'t required; postnatal growth deficiency also counts.',
          ],
        },
        {
          type: 'list',
          title: 'Hormonal agents and male-mediated teratogenesis',
          items: [
            '**Synthetic progestins** (once used to prevent miscarriage) have androgenic activity and can **masculinize female external genitalia** (clitoral enlargement, fused labia majora).',
            '**DES** (synthetic estrogen, also used to prevent miscarriage): in exposed daughters, **clear cell adenocarcinoma of the vagina and cervix** and malformations of the **uterus (T-shaped), uterine tubes and upper vagina**; in sons, testicular malformations and abnormal semen analysis, but no known rise in cancer.',
            '**Fathers**: mercury, lead, solvents, alcohol, smoking and radiation can mutate male germ cells → abortion, low birth weight and defects. **Advanced paternal age** raises the risk of structural defects, Down syndrome and **new autosomal dominant mutations** (e.g., achondroplasia): men pass on more new mutations, and paternal age is the main factor in how many.',
          ],
        },
      ],
    },
    {
      id: 'prenatal-dx',
      title: 'Assessing fetal status: prenatal diagnosis',
      nodes: [
        { type: 'svg', title: 'Prenatal test timing', svg: dxSvg },
        {
          type: 'table',
          title: 'Imaging',
          head: ['Modality', 'Strengths', 'Caveats'],
          rows: [
            ['**Ultrasound**', '**First-line**; **non-ionizing**; cheap and widely available; no known adverse effects', 'Can slightly **heat** tissue and cause **cavitation**: the FDA advises **prudent** use and no "keepsake" scans for non-medical reasons'],
            ['**MRI**', 'Follow-up of an ultrasound finding; **no ionizing radiation**; **high soft-tissue contrast and resolution**', '**More expensive**; considered safe, with long-term effects of RF fields and noise still being studied'],
          ],
        },
        {
          type: 'table',
          title: 'Alpha-fetoprotein (AFP)',
          head: ['', 'Details'],
          rows: [
            ['**Source**', 'Glycoprotein made by the **fetal liver**, umbilical vesicle (yolk sac) and **gut**; small amounts reach amniotic fluid and maternal blood'],
            ['**↑ AFP**', 'Open **neural tube defects** (spina bifida, anencephaly), **omphalocele, gastroschisis**, amniotic band syndrome, sacrococcygeal teratoma, intestinal atresia, bladder exstrophy'],
            ['**↓ Maternal serum AFP**', '**Down syndrome (trisomy 21)**, **trisomy 18**, sex chromosome abnormalities'],
          ],
          caption: 'The common thread for high AFP: fetal tissue is open to the amniotic fluid (or fluid is not swallowed), so more protein leaks out.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Second-trimester **quad screen**:',
            '**Trisomy 21**: ↓ AFP, ↑ β-hCG, ↓ estriol, ↑ inhibin A.',
            '**Trisomy 18**: everything ↓ (AFP, hCG, estriol; inhibin normal).',
            '**Open NTD**: ↑ AFP only.',
            'The commonest cause of an "abnormal" AFP is **wrong dates**, so confirm gestational age by ultrasound first.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Invasive tests',
          head: ['Test', 'When', 'What', 'Risk / notes'],
          rows: [
            ['**Chorionic villus sampling (CVS)**', '**10–12 weeks**', 'Biopsy of **chorionic villi** (trophoblast) → karyotype, inborn errors of metabolism, X-linked disorders', 'Fetal loss ≈ amniocentesis; possible ↑ **limb reduction defects (digits)**, especially when done early'],
            ['**Amniocentesis**', '**15–18 weeks** (too little fluid earlier)', 'Fetal cells sloughed into fluid → **karyotype**; AFP and acetylcholinesterase', 'Low risk with an experienced operator (lecture: 0.05% abortion risk)'],
            ['**Percutaneous umbilical blood sampling (PUBS / cordocentesis)**', '**After 18 weeks**', 'Fetal blood from the **umbilical vein** → chromosomes, blood disorders, metabolic disease, infection, causes of IUGR', 'Also lets you **treat** the fetus: **transfusion**, drugs'],
            ['**Fetal monitoring**', 'Labor', 'Continuous **fetal heart rate** → oxygenation', 'External (abdominal transducer) or internal (**fetal scalp electrode**)'],
          ],
        },
        { type: 'slide', n: 30, caption: 'Diagnostic amniocentesis.', identify: ['Ultrasound guidance', 'Needle into the amniotic cavity', 'Placenta avoided'] },
        { type: 'slide', n: 32, caption: 'Chorionic villus sampling (transabdominal and transcervical).', identify: ['Chorion frondosum sampled', 'Catheter or needle path'] },
        { type: 'slide', n: 34, caption: 'Percutaneous umbilical blood sampling.', identify: ['Needle into the umbilical vein near the placental insertion'] },
        {
          type: 'list',
          title: 'Fetal therapy',
          items: [
            '**Intrauterine transfusion** treats **hemolytic disease of the newborn** and fetal **anemia**. The lecture describes giving blood into the **fetal peritoneal cavity** for hemolytic disease and directly into the **umbilical vein** for anemia (the intravascular route is now standard).',
            'The need for fetal transfusion has fallen since **Rh-negative mothers** carrying Rh-positive fetuses receive **anti-D (Rh) immunoglobulin**.',
            '**Fetal surgery** is used only when there is no reasonable alternative and is mostly **experimental** (in randomized trials). Examples: **shunts** to drain fluid (e.g., **bladder shunt for obstructive uropathy**), repair of **congenital diaphragmatic hernia**, removal of **cystic lung lesions**, repair of **spina bifida**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**RhoGAM** goes to an Rh(D)-negative mother at **28 weeks** and within **72 hours of delivery** of an Rh-positive baby (and after bleeding, abortion, amniocentesis or trauma). It clears fetal cells before she can make **IgG anti-D**, which would cross the placenta in the **next** pregnancy.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'During which period is an embryo most susceptible to major structural malformations?',
      choices: [
        { text: 'Weeks 1–2', why: 'All-or-none.' },
        { text: 'Weeks 3–8', why: 'Correct: organogenesis.' },
        { text: 'Weeks 9–12', why: 'Fetal: mostly minor/functional.' },
        { text: 'Weeks 20–30', why: 'Growth and maturation.' },
        { text: 'After 36 weeks', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Organs form in weeks **3–8**, the period of peak sensitivity.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A clubfoot caused by prolonged uterine compression from oligohydramnios is best classified as a:',
      choices: [
        { text: 'Malformation', why: 'Structure formed normally.' },
        { text: 'Disruption', why: 'Nothing was destroyed.' },
        { text: 'Deformation', why: 'Correct: mechanical molding.' },
        { text: 'Syndrome', why: 'Single finding.' },
        { text: 'Association', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Deformation** = prolonged mechanical force; often reversible.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Amniotic bands constricting a normally formed limb produce a:',
      choices: [
        { text: 'Malformation', why: 'The limb formed normally.' },
        { text: 'Disruption', why: 'Correct.' },
        { text: 'Deformation', why: 'Destruction, not molding.' },
        { text: 'Sequence', why: 'Not the best term here.' },
        { text: 'Association', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Disruption** = destruction of an already formed structure.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'VACTERL is an example of an association rather than a syndrome because:',
      choices: [
        { text: 'It always has a single gene cause', why: 'That would be a syndrome.' },
        { text: 'Its anomalies occur together nonrandomly but the cause is unknown', why: 'Correct.' },
        { text: 'It occurs only with teratogens', why: 'No.' },
        { text: 'It involves one organ', why: 'Multiple.' },
        { text: 'It is a deformation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'An **association** has no known common cause and is not a diagnosis; finding one component should prompt a search for the others.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which physical agent is linked to neural tube defects by disturbing neurulation?',
      choices: [
        { text: 'Ultrasound', why: 'No known adverse effects at diagnostic use.' },
        { text: 'Hyperthermia', why: 'Correct.' },
        { text: 'MRI', why: 'No.' },
        { text: 'Microwave ovens', why: 'No.' },
        { text: 'Cold exposure', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fever, hot tubs and saunas during neurulation → **NTDs**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Thalidomide exposure classically causes:',
      choices: [
        { text: 'Neural tube defects', why: 'Valproate, folate antagonists.' },
        { text: 'Phocomelia and other limb reduction defects', why: 'Correct.' },
        { text: 'Ebstein anomaly', why: 'Lithium.' },
        { text: 'Nasal hypoplasia', why: 'Warfarin.' },
        { text: 'Vaginal clear cell carcinoma', why: 'DES.' },
      ],
      answer: 1,
      explanation: 'Thalidomide → **amelia, meromelia, phocomelia**, plus heart malformations.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which drug causes nasal hypoplasia and stippled epiphyses?',
      choices: [
        { text: 'Heparin', why: 'Does not cross the placenta.' },
        { text: 'Warfarin', why: 'Correct.' },
        { text: 'Lithium', why: 'Heart.' },
        { text: 'Phenytoin', why: 'Fetal hydantoin syndrome.' },
        { text: 'Lisinopril', why: 'Renal/growth.' },
      ],
      answer: 1,
      explanation: '**Warfarin embryopathy**: nasal hypoplasia, stippled epiphyses.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which three findings are all required to diagnose fetal alcohol syndrome?',
      choices: [
        { text: 'Microcephaly, cleft lip, heart defect', why: 'Not the criteria.' },
        { text: 'Characteristic facial features, growth problems, CNS problems', why: 'Correct.' },
        { text: 'Maternal alcohol history, low birth weight, hypotonia', why: 'History is not a criterion.' },
        { text: 'Smooth philtrum, macroglossia, hypotonia', why: 'Macroglossia is not FAS.' },
        { text: 'Positive newborn blood alcohol, seizures, IUGR', why: 'No.' },
      ],
      answer: 1,
      explanation: 'FAS = **all 3 facial features** (smooth philtrum, thin upper lip, short palpebral fissures) + **growth** + **CNS** problems.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In utero exposure to DES is associated in daughters with:',
      choices: [
        { text: 'Masculinized genitalia', why: 'Androgenic progestins.' },
        { text: 'Clear cell adenocarcinoma of the vagina/cervix and uterine malformations', why: 'Correct.' },
        { text: 'Neural tube defects', why: 'No.' },
        { text: 'Limb reduction', why: 'Thalidomide.' },
        { text: 'Cataracts', why: 'Rubella.' },
      ],
      answer: 1,
      explanation: '**DES**: vaginal and cervical carcinoma; malformed uterus, tubes and upper vagina.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Low maternal serum AFP is most associated with:',
      choices: [
        { text: 'Open spina bifida', why: 'High AFP.' },
        { text: 'Gastroschisis', why: 'High AFP.' },
        { text: 'Trisomy 21', why: 'Correct.' },
        { text: 'Anencephaly', why: 'High AFP.' },
        { text: 'Sacrococcygeal teratoma', why: 'High AFP.' },
      ],
      answer: 2,
      explanation: '↓ AFP: **trisomy 21, trisomy 18**, sex chromosome abnormalities.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which prenatal diagnostic test is performed earliest, at 10–12 weeks?',
      choices: [
        { text: 'Amniocentesis', why: '15–18 weeks.' },
        { text: 'Chorionic villus sampling', why: 'Correct.' },
        { text: 'PUBS', why: 'After 18 weeks.' },
        { text: 'Fetal scalp electrode', why: 'Labor.' },
        { text: 'MRI', why: 'Follow-up imaging, usually later.' },
      ],
      answer: 1,
      explanation: '**CVS 10–12 wk** samples chorionic villi; possible limb-reduction risk.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which procedure samples fetal blood directly from the umbilical vein and can be used to transfuse the fetus?',
      choices: [
        { text: 'CVS', why: 'Placental tissue.' },
        { text: 'Amniocentesis', why: 'Amniotic fluid.' },
        { text: 'PUBS (cordocentesis)', why: 'Correct.' },
        { text: 'Maternal serum screening', why: 'Maternal blood.' },
        { text: 'Ultrasound', why: 'Imaging.' },
      ],
      answer: 2,
      explanation: '**PUBS** after 18 weeks: diagnosis and treatment (transfusion, drugs).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old drank "a few glasses of wine every weekend" until she learned she was pregnant at 12 weeks, with occasional relapses after. Her newborn is small with microcephaly, a smooth philtrum, thin upper lip and short palpebral fissures, and later has developmental delay. When was the fetus most vulnerable to the facial anomalies?',
      choices: [
        { text: 'Week 1 (preimplantation)', why: 'All-or-none period.' },
        { text: 'Weeks 3–8 (embryonic period)', why: 'Correct.' },
        { text: 'Weeks 9–20', why: 'Facial structures already formed.' },
        { text: 'After 30 weeks', why: 'Growth/CNS effects only.' },
        { text: 'Only at the time of delivery', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Facial features form during **organogenesis (weeks 3–8)**, before she knew she was pregnant. The CNS stays vulnerable throughout gestation.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A newborn has microcephaly, periventricular calcifications, hepatosplenomegaly, petechiae and fails the hearing screen. The mother had a mild flu-like illness in the first trimester. Which agent is most likely?',
      choices: [
        { text: 'Toxoplasma gondii', why: 'Diffuse calcifications, hydrocephalus.' },
        { text: 'Cytomegalovirus', why: 'Correct.' },
        { text: 'Rubella', why: 'Cataracts and PDA.' },
        { text: 'Treponema pallidum', why: 'Snuffles, bone lesions.' },
        { text: 'Varicella', why: 'Skin scarring, limb hypoplasia.' },
      ],
      answer: 1,
      explanation: '**CMV**: microcephaly, **periventricular** calcifications, **sensorineural hearing loss**: the most common congenital infection.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old with bipolar disorder on lithium conceives. Fetal echocardiography at 20 weeks shows apical displacement of the tricuspid valve leaflets with a large right atrium. Which statement is correct?',
      choices: [
        { text: 'This is Ebstein anomaly, a heart malformation linked to lithium', why: 'Correct.' },
        { text: 'This is tetralogy of Fallot from neural crest failure due to lithium', why: 'Not the lesion described.' },
        { text: 'Lithium only causes neural tube defects', why: 'No.' },
        { text: 'The lesion is a deformation from oligohydramnios', why: 'No.' },
        { text: 'Lithium is safe; the finding is coincidental', why: 'Lithium is a listed teratogen.' },
      ],
      answer: 0,
      explanation: 'The lecture lists **heart malformations** for lithium; the classic one is **Ebstein anomaly**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 37-year-old G2P1 at 16 weeks has a quad screen showing low AFP, high β-hCG, low estriol and high inhibin A. Dates are confirmed by first-trimester ultrasound. She wants a definitive diagnosis now. What is the best next test?',
      choices: [
        { text: 'Chorionic villus sampling', why: 'Window is 10–12 weeks.' },
        { text: 'Amniocentesis for fetal karyotype', why: 'Correct: 15–18 weeks.' },
        { text: 'PUBS', why: 'After 18 weeks; more invasive.' },
        { text: 'Repeat AFP in 4 weeks', why: 'Screening, not diagnosis.' },
        { text: 'Fetal MRI', why: 'Not for karyotype.' },
      ],
      answer: 1,
      explanation: 'Pattern = **trisomy 21** risk. At 16 weeks the diagnostic test is **amniocentesis** (karyotype from fetal cells).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'At 18 weeks, maternal serum AFP is 4 times the median with correct dates. Amniotic fluid shows elevated AFP and acetylcholinesterase. Which finding is most likely on detailed ultrasound?',
      choices: [
        { text: 'Nuchal thickening and short femur', why: 'Down syndrome (low AFP).' },
        { text: 'An open lumbosacral spinal defect', why: 'Correct.' },
        { text: 'Clenched hands with overlapping fingers', why: 'Trisomy 18 (low AFP).' },
        { text: 'Normal anatomy; high AFP is always benign', why: 'Not with ↑ AChE.' },
        { text: 'Hydrops from Rh disease', why: 'Not this pattern.' },
      ],
      answer: 1,
      explanation: '**↑ AFP + ↑ acetylcholinesterase** = **open neural tube defect**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 25-year-old is on isotretinoin for severe acne and has an unplanned pregnancy discovered at 7 weeks. Which group of defects is the fetus at highest risk for?',
      choices: [
        { text: 'Limb amelia', why: 'Thalidomide.' },
        { text: 'Small/abnormally shaped ears, mandibular hypoplasia, cleft palate and heart defects', why: 'Correct: isotretinoin embryopathy.' },
        { text: 'Nasal hypoplasia and stippled epiphyses', why: 'Warfarin.' },
        { text: 'Vaginal adenocarcinoma later in life', why: 'DES.' },
        { text: 'Masculinized genitalia', why: 'Androgenic progestins.' },
      ],
      answer: 1,
      explanation: '**Isotretinoin (vitamin A)** embryopathy: ear, jaw, palate and heart defects, from altered retinoic acid/HOX signaling and neural crest.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An Rh(D)-negative woman delivered an Rh-positive first baby and received no immunoglobulin. In her second pregnancy, the fetus at 26 weeks has severe anemia and hydrops on ultrasound. What can be done for the fetus now, and what would have prevented this?',
      choices: [
        { text: 'Fetal spina bifida repair; folic acid', why: 'Unrelated.' },
        { text: 'Intrauterine transfusion via the umbilical vein; anti-D immunoglobulin after the first delivery', why: 'Correct.' },
        { text: 'CVS; amniocentesis', why: 'Diagnostic only.' },
        { text: 'Bladder shunt; ACE inhibitor avoidance', why: 'Obstructive uropathy.' },
        { text: 'Nothing; maternal IgM does not cross the placenta', why: 'The antibody is IgG, which does cross.' },
      ],
      answer: 1,
      explanation: '**Hemolytic disease of the fetus**: maternal **IgG anti-D** crosses the placenta. Treat by **intrauterine transfusion**; prevent with **anti-D (Rh) immunoglobulin**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old man and his 30-year-old partner have a child with achondroplasia. Neither parent is affected. Which factor most likely contributed?',
      choices: [
        { text: 'Maternal age', why: 'Mostly affects aneuploidy.' },
        { text: 'Advanced paternal age causing a new dominant mutation', why: 'Correct.' },
        { text: 'Maternal hyperthermia', why: 'NTDs.' },
        { text: 'Paternal alcohol use causing FAS', why: 'FAS is maternal.' },
        { text: 'Autosomal recessive inheritance from both parents', why: 'Achondroplasia is dominant; neither parent is affected.' },
      ],
      answer: 1,
      explanation: 'Fathers transmit more **new mutations**, increasing with age: a classic cause of **sporadic autosomal dominant** disorders such as achondroplasia (FGFR3).',
      omm: false,
    },
  ],
}
