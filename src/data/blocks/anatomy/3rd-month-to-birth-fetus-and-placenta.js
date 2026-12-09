// Source: ANATOMY/05EMB_3rd Month to Birth_fetus and placenta..pptx — Dr. Ehab Ishteiwy, MD (61 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const hemeSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of fetal erythropoiesis sites: yolk sac, liver, spleen and bone marrow by gestational week">
<style>
.hm-t{fill:var(--ink);font-size:13px;font-weight:700}
.hm-s{fill:var(--muted);font-size:11px}
.hm-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="hm-t" x="340" y="18" text-anchor="middle">Where red cells are made (lecture weeks)</text>
<line x1="120" y1="190" x2="660" y2="190" stroke="var(--line)" stroke-width="1.5"/>
<g class="hm-s">
<text x="120" y="206" text-anchor="middle">0</text>
<text x="255" y="206" text-anchor="middle">10</text>
<text x="390" y="206" text-anchor="middle">20</text>
<text x="525" y="206" text-anchor="middle">30</text>
<text x="660" y="206" text-anchor="middle">40</text>
<text x="390" y="224" text-anchor="middle">gestational week</text>
</g>
<text class="hm-b" x="20" y="54">Yolk sac</text>
<rect x="147" y="42" width="108" height="18" rx="6" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="hm-s" x="262" y="56">wk 2–10</text>
<text class="hm-b" x="20" y="90">Liver</text>
<rect x="201" y="78" width="324" height="18" rx="6" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="hm-s" x="532" y="92">wk 6–30 (main site)</text>
<text class="hm-b" x="20" y="126">Spleen</text>
<rect x="282" y="114" width="216" height="18" rx="6" fill="var(--fill3)" stroke="var(--c4)" stroke-width="1.5"/>
<text class="hm-s" x="506" y="128">wk 12–28 (secondary)</text>
<text class="hm-b" x="20" y="162">Bone marrow</text>
<rect x="498" y="150" width="162" height="18" rx="6" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="hm-s" x="430" y="164">wk 28 →</text>
</svg>`

const twinSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monozygotic twin membranes depend on the timing of splitting: dichorionic diamniotic, monochorionic diamniotic, monochorionic monoamniotic, conjoined">
<style>
.tn-t{fill:var(--ink);font-size:13px;font-weight:700}
.tn-s{fill:var(--muted);font-size:11px}
.tn-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.tn-ch{fill:none;stroke:var(--c6);stroke-width:2.5}
.tn-am{fill:var(--fill2);stroke:var(--c1);stroke-width:1.5}
</style>
<text class="tn-t" x="340" y="18" text-anchor="middle">Monozygotic twins: the later the split, the more they share</text>
<g>
<ellipse class="tn-ch" cx="58" cy="90" rx="38" ry="44"/>
<ellipse class="tn-ch" cx="132" cy="90" rx="38" ry="44"/>
<ellipse class="tn-am" cx="58" cy="94" rx="24" ry="28"/>
<ellipse class="tn-am" cx="132" cy="94" rx="24" ry="28"/>
<circle cx="58" cy="94" r="6" fill="var(--ink)"/>
<circle cx="132" cy="94" r="6" fill="var(--ink)"/>
<text class="tn-b" x="95" y="160" text-anchor="middle">Days 0–3</text>
<text class="tn-s" x="95" y="176" text-anchor="middle">2-cell / morula split</text>
<text class="tn-b" x="95" y="196" text-anchor="middle">Di-chorionic</text>
<text class="tn-b" x="95" y="212" text-anchor="middle">Di-amniotic</text>
<text class="tn-s" x="95" y="230" text-anchor="middle">(like dizygotic)</text>
</g>
<g>
<ellipse class="tn-ch" cx="270" cy="90" rx="62" ry="50"/>
<ellipse class="tn-am" cx="244" cy="94" rx="22" ry="28"/>
<ellipse class="tn-am" cx="296" cy="94" rx="22" ry="28"/>
<circle cx="244" cy="94" r="6" fill="var(--ink)"/>
<circle cx="296" cy="94" r="6" fill="var(--ink)"/>
<text class="tn-b" x="270" y="160" text-anchor="middle">Days 4–8</text>
<text class="tn-s" x="270" y="176" text-anchor="middle">inner cell mass splits</text>
<text class="tn-b" x="270" y="196" text-anchor="middle">Mono-chorionic</text>
<text class="tn-b" x="270" y="212" text-anchor="middle">Di-amniotic</text>
<text class="tn-s" x="270" y="230" text-anchor="middle">most common MZ type</text>
</g>
<g>
<ellipse class="tn-ch" cx="440" cy="90" rx="58" ry="50"/>
<ellipse class="tn-am" cx="440" cy="94" rx="42" ry="32"/>
<circle cx="424" cy="94" r="6" fill="var(--ink)"/>
<circle cx="456" cy="94" r="6" fill="var(--ink)"/>
<text class="tn-b" x="440" y="160" text-anchor="middle">Days 8–12</text>
<text class="tn-s" x="440" y="176" text-anchor="middle">after amnion forms</text>
<text class="tn-b" x="440" y="196" text-anchor="middle">Mono-chorionic</text>
<text class="tn-b" x="440" y="212" text-anchor="middle">Mono-amniotic</text>
<text class="tn-s" x="440" y="230" text-anchor="middle">cord entanglement</text>
</g>
<g>
<ellipse class="tn-ch" cx="600" cy="90" rx="58" ry="50"/>
<ellipse class="tn-am" cx="600" cy="94" rx="42" ry="32"/>
<circle cx="592" cy="94" r="6" fill="var(--ink)"/>
<circle cx="608" cy="94" r="6" fill="var(--ink)"/>
<line x1="592" y1="94" x2="608" y2="94" stroke="var(--ink)" stroke-width="4"/>
<text class="tn-b" x="600" y="160" text-anchor="middle">Day 13+</text>
<text class="tn-s" x="600" y="176" text-anchor="middle">disc splits late</text>
<text class="tn-b" x="600" y="196" text-anchor="middle">Conjoined</text>
</g>
</svg>`

export default {
  summary: [
    'The **fetal period** starts at **week 9**: growth and tissue maturation rather than new organs. Age is estimated by **CRL** in the first trimester and by **biparietal diameter, head and abdominal circumference, and femur length** later.',
    'Key milestones: intestines back in the abdomen by **week 11** (failure = **omphalocele**); urine into amniotic fluid from **weeks 11–12**; **quickening at 17–20 weeks**; **surfactant (type II pneumocytes) from ~21–24 weeks**; survival likely if born at **≥32 weeks**. Erythropoiesis moves **yolk sac → liver → spleen → bone marrow**.',
    'The placenta has a **fetal part (chorion frondosum)** and a **maternal part (decidua basalis)**. Maternal blood enters the intervillous space from **spiral arteries**; fetal blood arrives by **2 umbilical arteries** and returns oxygenated by **1 umbilical vein**. The placenta makes **hCG, hPL, progesterone and estriol**, and passes **IgG** from about **week 14**.',
    'Placental problems: **accreta/increta/percreta** (villi into or through the myometrium; risk = prior cesarean) → postpartum hemorrhage; **previa** (over the internal os) → **painless third-trimester bleeding**. Cord: **velamentous** and **battledore** insertions, **true knots**.',
    'Amniotic fluid: **oligohydramnios** = can\'t make urine (renal agenesis, obstruction); **polyhydramnios** = can\'t swallow (esophageal atresia/TEF, anencephaly) or **maternal diabetes**. **Twin membranes** depend on when a zygote splits.',
  ],
  sections: [
    {
      id: 'fetal-period',
      title: 'The fetal period and estimating age',
      nodes: [
        {
          type: 'p',
          text: 'At **9 weeks** the embryo is renamed a **fetus**: it is recognizably human, and the work shifts from building organs to **growing them and maturing their tissues**. That is why fetal-period insults cause growth restriction and functional problems more than major malformations.',
        },
        {
          type: 'table',
          title: 'Measurements used to estimate age',
          head: ['Measurement', 'Use'],
          rows: [
            ['**Crown-rump length (CRL)**', 'Vertex to midpoint of the buttocks; the most accurate dating in the **first trimester**'],
            ['**Crown-heel length (CHL)**', 'Vertex to heel'],
            ['**Biparietal diameter (BPD)**', 'Between the two parietal eminences; 2nd–3rd trimester'],
            ['**Head and abdominal circumference**', 'Growth in the 2nd–3rd trimester (HC ≈ AC by 36 weeks)'],
            ['**Femur length / foot length**', 'Foot length slightly exceeds femur length at 37 weeks: an alternative age check'],
          ],
        },
        {
          type: 'table',
          title: 'Milestones of the fetal period',
          head: ['Weeks', 'Highlights'],
          rows: [
            ['**9–12**', 'Head = **half of CRL**; broad face, wide-set eyes, **low-set ears**, **fused eyelids**; **intestines in the umbilical cord** (physiologic herniation) until **week 11**; by 12 weeks: **primary ossification centers** in long bones and skull, **external genitalia** established, **urine** discharged into amniotic fluid'],
            ['**13–16**', 'Coordinated limb movement by 14 weeks (seen on ultrasound, not felt); slow eye movements at 14 weeks; by 16 weeks ears near final position, **eyes face forward**; ovaries contain **primordial follicles with oogonia**'],
            ['**17–20**', '**Quickening** (mother feels movement); **vernix caseosa** (dead epidermal cells + sebum) protects skin from amniotic fluid; **lanugo** holds the vernix on; **brown fat** for heat production; uterus formed and vaginal canalization begun (female, 18 wk); testes begin descending (still on the posterior abdominal wall, 20 wk)'],
            ['**21–25**', 'Rapid weight gain; REMs at 21 weeks; blink/startle at 22–23 weeks; **type II pneumocytes begin secreting surfactant**; fingernails by 24 weeks'],
            ['**26–29**', 'Lungs and vessels can support gas exchange; **CNS can drive rhythmic breathing and control temperature**; **bone marrow becomes the main site of hematopoiesis**'],
            ['**30–34**', 'Pupillary reflex; chubby limbs; usually **head-down by 30 weeks** (may not until 36); **≥32 weeks usually survive** if born early'],
            ['**35–38**', 'Firm grasp, orients to light; at term **CRL ~360 mm, ~3400 g**; prominent thorax, slight breast protrusion in both sexes; **testes usually in the scrotum**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'One concept question in the lecture asks where primary ossification centers are present by week 12, and its answer key says **pelvis (D)**. The lecture\'s own slide says **long bones and skull (B)**, which is correct.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Physiologic midgut herniation** into the cord (weeks 6–10) is normal; failure to return by ~week 11 = **omphalocele** (sac-covered; associated with trisomies and Beckwith-Wiedemann).',
            'Preterm **respiratory distress syndrome** = too little surfactant. Give **antenatal corticosteroids (betamethasone)** to mothers at risk of delivery **before 34 weeks** to speed type II pneumocyte maturation. Fetal lung maturity was classically judged by an **L/S ratio ≥ 2**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Viability: survival is rare **below 500 g or 22 weeks**, and fetuses born at **26–28 weeks** still struggle because the respiratory and central nervous systems are immature.',
          ],
        },
      ],
    },
    {
      id: 'heme',
      title: 'Fetal erythropoiesis and low birth weight',
      nodes: [
        { type: 'svg', title: 'Erythropoiesis sites', svg: hemeSvg },
        { type: 'slide', n: 21, caption: 'Sites of erythropoiesis across gestation.', identify: ['Yolk sac', 'Liver (dominant mid-gestation)', 'Spleen', 'Bone marrow'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"**Y**oung **L**iver **S**ynthesizes **B**lood": **Y**olk sac → **L**iver → **S**pleen → **B**one marrow.',
            'Fetal hemoglobin (**HbF, α₂γ₂**) binds **2,3-BPG** poorly, so it has **higher O₂ affinity** than maternal HbA: O₂ moves from mother to fetus across the placenta.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Low birth weight (< 2500 g, ~5.5 lb)',
          head: ['Category', 'Meaning'],
          rows: [
            ['**Preterm**', 'Low weight from **short gestation**'],
            ['**Small for gestational age (SGA)**', 'Full term but small (nearly 1/3 of LBW babies)'],
            ['**Intrauterine growth restriction (IUGR)**', 'Full term and small **because growth was restricted**'],
          ],
          caption: 'Causes of IUGR (lecture): placental insufficiency, preeclampsia, multiple gestation, infection, cardiovascular anomalies, poor maternal nutrition, maternal and fetal hormones, teratogens.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Asymmetric IUGR** (head spared, small abdomen) = late placental insufficiency: the fetus redirects blood to the brain.',
            '**Symmetric IUGR** = an early insult: chromosomal abnormality, congenital infection (TORCH) or teratogens.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'placenta',
      title: 'The placenta: development and structure',
      nodes: [
        {
          type: 'p',
          text: 'The placenta is a **feto-maternal organ**: the main site of exchange between maternal and fetal blood, with the **umbilical vessels** connecting it to the fetus. The **fetal membranes** (amnion, chorion, yolk sac, allantois) and placenta together give **protection, nutrition, respiration, excretion and hormone production**.',
        },
        {
          type: 'table',
          title: 'Fetal vs maternal parts',
          head: ['Part', 'Origin', 'Details'],
          rows: [
            ['**Fetal: chorion frondosum**', 'Trophoblast + extraembryonic mesoderm (**chorionic plate**)', 'Villi numerous and bushy at the **embryonic pole**'],
            ['**Chorion laeve**', 'Same', 'Villi few and degenerate at the **abembryonic pole** ("smooth chorion")'],
            ['**Maternal: decidua basalis**', 'Endometrium', 'Lies **over the chorion frondosum**: the maternal side of the placenta'],
            ['**Decidua capsularis**', 'Endometrium', 'Covers the conceptus on the side facing the uterine lumen, **over the chorion laeve** (abembryonic pole)'],
            ['**Decidua parietalis**', 'Endometrium', 'Lines the rest of the uterine wall'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The slide text says "decidua at **embryonic** pole is decidua capsularis." The figure on the same slide shows it correctly: the decidua capsularis covers the **abembryonic** pole (over the chorion laeve). The embryonic pole sits against the **decidua basalis**.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Development of the placenta at the beginning of month 2.', identify: ['Chorion frondosum', 'Chorion laeve', 'Decidua basalis', 'Decidua capsularis', 'Decidua parietalis', 'Spiral artery'] },
        {
          type: 'list',
          title: 'Later changes',
          items: [
            'The **chorion laeve fuses with the decidua parietalis**, obliterating the uterine lumen.',
            'The **amnion and chorion fuse** (obliterating the chorionic cavity) into the **amniochorionic membrane**, which ruptures in labor ("water breaking"). **Premature rupture of membranes (PROM)** is the most common event leading to **preterm labor**.',
            '**Before ~20 weeks** the placental membrane has **4 layers**: syncytiotrophoblast, cytotrophoblast, villous connective tissue, fetal capillary endothelium.',
            '**After 20 weeks** the cytotrophoblast disappears over large areas → **3 layers** in most places (a thinner barrier, better exchange).',
            '**Syncytial knots** (clumps of syncytial nuclei) break off into maternal blood and usually degenerate harmlessly. **Hofbauer cells** in the villous stroma are thought to be **phagocytes** (fetal macrophages).',
          ],
        },
        {
          type: 'table',
          title: 'Structure of the mature placenta',
          head: ['Structure', 'What it is'],
          rows: [
            ['**Cytotrophoblastic shell**', 'Attaches fetal to maternal parts'],
            ['**Placental (decidual) septa**', 'Projections of decidua basalis left between eroding villi'],
            ['**Cotyledons**', '15–20 convex lobes bounded by septa (the "cobblestone" maternal surface)'],
            ['**Intervillous space**', 'Spaces between villi in the cotyledons; filled with **maternal blood**'],
          ],
        },
        { type: 'slide', n: 28, caption: 'Structure of the placenta.', identify: ['Chorionic plate', 'Stem villi', 'Intervillous space (maternal blood)', 'Placental septa', 'Cotyledon', 'Decidua basalis', 'Spiral arteries'] },
        {
          type: 'table',
          title: 'The placenta after birth',
          head: ['Feature', 'Typical'],
          rows: [
            ['Shape and size', 'Discoid; **15–20 cm** diameter, **2–3 cm** thick, **500–600 g**'],
            ['**Maternal surface**', '**Cobblestone** cotyledons. A **retained cotyledon** or accessory lobe → severe **postpartum hemorrhage**'],
            ['**Fetal surface**', 'Smooth, covered by **amnion**, with the cord and **chorionic vessels** visible'],
          ],
        },
      ],
    },
    {
      id: 'circulation',
      title: 'Placental circulation, exchange and hormones',
      nodes: [
        {
          type: 'table',
          title: 'Two circulations that never mix',
          head: ['Side', 'Path'],
          rows: [
            ['**Fetal**', 'Poorly oxygenated blood → **2 umbilical arteries** → chorionic arteries in the chorionic plate → capillaries of the villi (very close to maternal blood) → veins → **1 umbilical vein** carries **oxygen-rich** blood to the fetus'],
            ['**Maternal**', '**Spiral endometrial arteries** in the decidua basalis spurt blood into the **intervillous space** → it bathes the villi → leaves via **endometrial veins**'],
          ],
          caption: 'In the umbilical cord, the names follow direction relative to the fetal heart, not oxygen content: arteries carry deoxygenated blood away from the fetus; the vein brings oxygenated blood back.',
        },
        { type: 'slide', n: 30, caption: 'Placental circulation: fetal and maternal.', identify: ['Umbilical arteries (deoxygenated)', 'Umbilical vein (oxygenated)', 'Chorionic villi', 'Intervillous space', 'Spiral arteries', 'Endometrial veins'] },
        {
          type: 'table',
          title: 'What crosses the placenta',
          head: ['Crosses', 'Does not cross (lecture)'],
          rows: [
            ['**O₂, CO₂, carbon monoxide**: simple diffusion', 'Maternal **cholesterol, triglycerides, phospholipids**'],
            ['Nutrients and electrolytes (glucose, amino acids)', 'Protein hormones, including **insulin**'],
            ['**Maternal IgG** from ~**week 14** (passive immunity)', 'Some drugs: **heparin**, drugs structured like amino acids'],
            ['Many drugs, alcohol, some viruses', 'Most **bacteria**'],
          ],
          caption: 'Toxoplasma gondii gets through by causing placental lesions and then crossing at the defects.',
        },
        { type: 'slide', n: 33, caption: 'Transfer across the placental membrane.', identify: ['Gases and nutrients to the fetus', 'Wastes to the mother', 'IgG', 'Drugs, viruses, teratogens'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Warfarin crosses** (teratogenic: nasal hypoplasia, stippled epiphyses); **heparin does not**, which makes heparin the anticoagulant of choice in pregnancy.',
            '**IgG** crosses (via FcRn), so maternal anti-D antibodies cause **hemolytic disease of the newborn** and maternal TSH-receptor antibodies cause neonatal Graves. IgM does not cross, so **IgM in the newborn means fetal infection**.',
            '**TORCH** infections (Toxoplasma, other [syphilis, VZV, parvovirus B19], rubella, CMV, HSV/HIV) and **Listeria** do cross.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Placental hormones',
          head: ['Hormone', 'Type', 'Actions'],
          rows: [
            ['**hCG**', 'Protein', 'Keeps the **corpus luteum** making **progesterone**; excreted in maternal urine = **pregnancy test**'],
            ['**hPL (human chorionic somatomammotropin)**', 'Protein', 'GH-like; shifts **maternal glucose and protein metabolism** so glucose and amino acids go to the fetus; promotes **breast development**'],
            ['**Progesterone**', 'Steroid', '**Maintains the endometrium** during pregnancy (placenta takes over from the corpus luteum)'],
            ['**Estrogens (mainly estriol)**', 'Steroid', 'Stimulate **uterine growth** and **mammary gland** development'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'hPL makes the mother mildly **insulin resistant**. Her tissues use fat, leaving glucose for the fetus. When her pancreas cannot raise insulin output enough, the result is **gestational diabetes**, usually appearing in the late 2nd–3rd trimester as hPL rises.',
            '**Estriol** needs an intact **fetal adrenal and liver** plus placenta (the fetoplacental unit), which is why it is part of the quad screen.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'abnormal',
      title: 'Placental and umbilical cord abnormalities',
      nodes: [
        {
          type: 'table',
          title: 'Placental abnormalities',
          head: ['Condition', 'Definition', 'Clinical'],
          rows: [
            ['**Placenta accreta**', 'Villi adhere abnormally to the **myometrium** (no decidua basalis between)', 'Placenta won\'t separate → **severe postpartum hemorrhage**'],
            ['**Placenta increta**', 'Villi **invade into** the myometrium', 'Same, worse'],
            ['**Placenta percreta**', 'Villi penetrate the **full thickness of the myometrium** to or through the perimetrium (± bladder)', 'Same, worst'],
            ['**Placenta previa**', 'Blastocyst implants **close to or over the internal os**', '**Painless bright red bleeding late in pregnancy**'],
          ],
          caption: 'Increta, which the lecture uses as a distractor, is defined here.',
        },
        { type: 'slide', n: 37, caption: 'Placenta accreta, percreta and previa.', identify: ['Placenta accreta', 'Placenta percreta', 'Placenta previa over the internal os'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Previa**: painless bleeding, often at 28–34 weeks. **Never do a digital cervical exam** (it can provoke torrential bleeding); confirm by ultrasound and plan **cesarean**.',
            '**Abruption** (premature separation of a normally placed placenta): **painful** bleeding, tender, firm uterus; linked to cocaine, hypertension and trauma.',
            '**Accreta spectrum** risk factors: **prior cesarean** or uterine surgery and **previa**, both of which damage the decidua.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Umbilical cord',
          items: [
            'Normally **2 umbilical arteries + 1 umbilical vein** in **Wharton jelly** (mucoid connective tissue), covered by amnion.',
            'Usually inserts at the **center** of the placenta, but may attach anywhere.',
            '**Battledore placenta**: cord attaches at the **placental margin**.',
            '**Velamentous insertion**: cord inserts into the **fetal membranes**, so its vessels run unprotected through the membranes to reach the placenta.',
            'Umbilical vessels are longer than the cord, so loops and **false knots** are common and harmless. **True knots** (~1% of pregnancies) can tighten and cause **fetal anoxia and death**.',
          ],
        },
        { type: 'slide', n: 46, caption: 'Umbilical cord structure and insertion variants.', identify: ['Two arteries and one vein', 'Battledore (marginal) insertion', 'Velamentous insertion into the membranes'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Single umbilical artery** (2-vessel cord) → screen for **renal and cardiac anomalies** and aneuploidy.',
            '**Velamentous insertion** predisposes to **vasa previa**: unprotected fetal vessels across the os that tear when the membranes rupture → **painless bleeding + fetal bradycardia** with a stable mother (fetal exsanguination).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'amnion',
      title: 'Amnion and amniotic fluid',
      nodes: [
        {
          type: 'list',
          title: 'Amniotic fluid circulation',
          items: [
            'The amnion is a thin but tough fluid-filled sac. As it expands, it obliterates the chorionic cavity and becomes the **epithelial covering of the cord**.',
            'Early fluid comes from **amniotic cells**. From **week 11** the fetus adds **urine**: **~500 mL/day** by late pregnancy.',
            'The fetus **swallows** fluid, which is absorbed by its **GI and respiratory tracts**. So the volume reflects a balance: **urination in, swallowing out**.',
          ],
        },
        {
          type: 'list',
          title: 'Functions of amniotic fluid',
          items: [
            'Permits **symmetric** external growth; prevents the amnion **adhering** to the fetus.',
            'Barrier to **infection**; **cushions** against injury; keeps **temperature** constant.',
            '**Normal lung development** (fluid in the airways and breathing movements).',
            'Free movement aids **muscle development**; helps fluid and electrolyte homeostasis.',
            'It is **not a source of nutrition**.',
          ],
        },
        {
          type: 'table',
          title: 'Amniotic fluid volume disorders',
          head: ['Disorder', 'Mechanism', 'Causes'],
          rows: [
            ['**Oligohydramnios**', 'Not enough **urine** going in', '**Bilateral renal agenesis**, urinary tract obstruction (**posterior urethral valves**), placental insufficiency, membrane rupture'],
            ['**Polyhydramnios**', 'Not enough **swallowing** (or excess fetal urine)', '**Esophageal atresia / TEF**, duodenal atresia, **anencephaly**; commonly **maternal diabetes**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Potter sequence**: severe oligohydramnios compresses the fetus, giving **Pulmonary hypoplasia** (the cause of death), **O**ligohydramnios, **T**wisted face (flat), **T**wisted skin, **E**xtremity defects (club feet), **R**enal failure.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Amniotic band syndrome',
          items: [
            'Rupture of the amnion can leave fibrous **bands** that wrap fetal parts: the **amniotic band syndrome (amniotic band disruption complex)**, ~**1 in 1,200** live births.',
            'Defects range from **digital constriction rings and amputations** to major scalp, craniofacial and visceral defects. They are **disruptions** of normal tissue, not malformations.',
          ],
        },
      ],
    },
    {
      id: 'twins',
      title: 'Twins and parturition',
      nodes: [
        {
          type: 'table',
          title: 'Dizygotic vs monozygotic twins',
          head: ['', 'Dizygotic (fraternal)', 'Monozygotic (identical)'],
          rows: [
            ['**Frequency (lecture)**', '~**90%** of twins', 'Remainder'],
            ['**Origin**', '**2 oocytes** shed together, fertilized by **2 sperm**', '**1 zygote** splits'],
            ['**Membranes**', 'Each implants separately with its **own placenta, amnion and chorion** (placentas may fuse if close)', 'Depends on **timing of the split**'],
          ],
          caption: 'Many references give dizygotic twins as about two-thirds of all twins; the lecture uses 90%.',
        },
        { type: 'svg', title: 'Monozygotic twin membranes by timing', svg: twinSvg },
        { type: 'slide', n: 50, caption: 'Monozygotic twinning: three splitting points.', identify: ['A: 2-cell split (own placenta, chorion, amnion)', 'B: inner cell mass split (shared placenta and chorion, separate amnions)', 'C: late split (shared placenta, chorion and amnion)'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Day ranges for the split and these complications are board-standard detail beyond the slides.',
            '**Monochorionic** twins share placental vessels → risk of **twin-twin transfusion syndrome**: the donor twin is anemic, growth-restricted and oligohydramniotic; the recipient is polycythemic and polyhydramniotic, with heart failure.',
            '**Monoamniotic** twins risk **cord entanglement**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Parturition: three stages of labor',
          head: ['Stage', 'From → to', 'Lecture duration / events'],
          rows: [
            ['**1. Dilatation**', 'Onset of regular contractions (< 10 min apart) with **effacement** (thinning, shortening) → **full cervical dilation**', '~**12 h** first pregnancy, ~**7 h** later ones'],
            ['**2. Expulsion**', 'Full dilation → **delivery of the baby**', '~**50 min** first, ~**20 min** later'],
            ['**3. Placental**', 'Baby born → **placenta and membranes expelled**', '**~15 min in 90%**. Uterine retraction shrinks the attachment area; a **hematoma forms deep to the placenta** and separates it; contractions then **constrict the spiral arteries** to stop bleeding'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why the uterus must contract after delivery: the spiral arteries have no reliable way to close themselves. Myometrial fibers squeeze them shut ("living ligatures"). **Uterine atony** (the most common cause of postpartum hemorrhage) is treated with **uterine massage and oxytocin**.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The developing human is first called a fetus at:',
      choices: [
        { text: 'Week 3', why: 'Gastrulation.' },
        { text: 'Beginning of week 6', why: 'Embryonic period.' },
        { text: 'Beginning of week 9', why: 'Correct.' },
        { text: 'End of week 12', why: 'Already a fetus.' },
        { text: 'Week 20', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Embryonic period = weeks 3–8; **fetal period begins at week 9**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which measurement is most useful for dating a pregnancy in the first trimester?',
      choices: [
        { text: 'Biparietal diameter', why: '2nd–3rd trimester.' },
        { text: 'Femur length', why: '2nd–3rd trimester.' },
        { text: 'Crown-rump length', why: 'Correct.' },
        { text: 'Abdominal circumference', why: 'Growth later.' },
        { text: 'Foot length', why: 'Late confirmation.' },
      ],
      answer: 2,
      explanation: '**CRL** in the first trimester; BPD, HC, AC, femur length later.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'By which week have the intestines normally returned from the umbilical cord into the abdomen?',
      choices: [
        { text: 'Week 6', why: 'Herniation begins.' },
        { text: 'Week 8', why: 'Still herniated.' },
        { text: 'Week 11', why: 'Correct.' },
        { text: 'Week 16', why: 'Too late.' },
        { text: 'Week 20', why: 'Too late.' },
      ],
      answer: 2,
      explanation: 'Usually by **week 11**; failure = **omphalocele**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Vernix caseosa is composed of:',
      choices: [
        { text: 'Lanugo hair and meconium', why: 'No.' },
        { text: 'Dead epidermal cells and sebaceous gland secretion', why: 'Correct.' },
        { text: 'Amniotic cells and surfactant', why: 'No.' },
        { text: 'Brown fat', why: 'Separate tissue.' },
        { text: 'Maternal IgG', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Vernix protects skin from amniotic fluid; **lanugo** holds it on.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Between weeks 6 and 30, the main site of fetal erythropoiesis is the:',
      choices: [
        { text: 'Yolk sac', why: 'Weeks 2–10.' },
        { text: 'Liver', why: 'Correct.' },
        { text: 'Spleen', why: 'Secondary, weeks 12–28.' },
        { text: 'Bone marrow', why: 'From ~28 weeks.' },
        { text: 'Thymus', why: 'Lymphocytes.' },
      ],
      answer: 1,
      explanation: 'Yolk sac → **liver** → spleen → bone marrow.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The decidua that lies directly over the chorion frondosum and forms the maternal part of the placenta is the:',
      choices: [
        { text: 'Decidua capsularis', why: 'Over the chorion laeve.' },
        { text: 'Decidua basalis', why: 'Correct.' },
        { text: 'Decidua parietalis', why: 'Rest of the uterine wall.' },
        { text: 'Chorionic plate', why: 'Fetal.' },
        { text: 'Amniochorionic membrane', why: 'Fetal membranes.' },
      ],
      answer: 1,
      explanation: '**Decidua basalis** + chorion frondosum = placenta.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'After about 20 weeks, the placental membrane thins over large areas because which layer disappears?',
      choices: [
        { text: 'Syncytiotrophoblast', why: 'Persists; the exchange surface.' },
        { text: 'Cytotrophoblast', why: 'Correct.' },
        { text: 'Fetal capillary endothelium', why: 'Persists.' },
        { text: 'Villous connective tissue', why: 'Persists, thinner.' },
        { text: 'Decidua basalis', why: 'Maternal.' },
      ],
      answer: 1,
      explanation: '4 layers → **3** as the **cytotrophoblast** disappears.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Maternal blood enters the intervillous space through:',
      choices: [
        { text: 'Umbilical arteries', why: 'Fetal.' },
        { text: 'Chorionic arteries', why: 'Fetal.' },
        { text: 'Spiral endometrial arteries', why: 'Correct.' },
        { text: 'Uterine veins', why: 'Drainage.' },
        { text: 'Ductus venosus', why: 'Fetal liver shunt.' },
      ],
      answer: 2,
      explanation: '**Spiral arteries** of the decidua basalis.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which substance does not normally cross the placenta?',
      choices: [
        { text: 'Glucose', why: 'Crosses.' },
        { text: 'Maternal IgG', why: 'Crosses from ~week 14.' },
        { text: 'Maternal insulin', why: 'Correct: protein hormone.' },
        { text: 'Oxygen', why: 'Simple diffusion.' },
        { text: 'Carbon monoxide', why: 'Crosses by diffusion.' },
      ],
      answer: 2,
      explanation: '**Insulin** and other protein hormones, heparin, maternal lipids and most bacteria do not cross.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which placental hormone shifts maternal glucose and protein metabolism toward the fetus?',
      choices: [
        { text: 'hCG', why: 'Supports the corpus luteum.' },
        { text: 'Human placental lactogen (chorionic somatomammotropin)', why: 'Correct.' },
        { text: 'Progesterone', why: 'Maintains the endometrium.' },
        { text: 'Estriol', why: 'Uterine and breast growth.' },
        { text: 'Relaxin', why: 'Not covered.' },
      ],
      answer: 1,
      explanation: '**hPL** makes the mother insulin resistant so glucose and amino acids go to the fetus.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Velamentous insertion of the umbilical cord means the cord inserts:',
      choices: [
        { text: 'At the center of the placenta', why: 'Normal.' },
        { text: 'At the placental margin', why: 'Battledore.' },
        { text: 'Into the fetal membranes rather than the placenta', why: 'Correct.' },
        { text: 'Over the internal os', why: 'Placenta previa / vasa previa.' },
        { text: 'Into the myometrium', why: 'Accreta concept.' },
      ],
      answer: 2,
      explanation: 'Vessels run unprotected through the membranes → risk of **vasa previa**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Monozygotic twins that share one placenta and one chorion but have separate amniotic sacs most likely arose from splitting at which stage?',
      choices: [
        { text: '2-cell stage', why: 'Dichorionic diamniotic.' },
        { text: 'Inner cell mass, before the amnion forms', why: 'Correct: monochorionic diamniotic.' },
        { text: 'Bilaminar disc after the amnion forms', why: 'Monoamniotic.' },
        { text: 'Primitive streak stage', why: 'Conjoined.' },
        { text: 'Two oocytes fertilized', why: 'Dizygotic.' },
      ],
      answer: 1,
      explanation: '**Splitting of the inner cell mass** (≈ days 4–8) → shared placenta and chorion, separate amnions: the most common MZ type.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 32-year-old G3P2 at 33 weeks has sudden painless bright-red vaginal bleeding. She has had two prior cesarean deliveries. Fetal heart tracing is reassuring and the uterus is soft and non-tender. What is the most appropriate next step?',
      choices: [
        { text: 'Digital cervical exam to assess dilation', why: 'Contraindicated until previa is excluded: can cause hemorrhage.' },
        { text: 'Transvaginal/transabdominal ultrasound to locate the placenta, avoiding any digital exam', why: 'Correct.' },
        { text: 'Induce labor with oxytocin', why: 'Previa needs cesarean.' },
        { text: 'Immediate amniotomy', why: 'Dangerous.' },
        { text: 'Discharge with pelvic rest', why: 'Needs evaluation and admission.' },
      ],
      answer: 1,
      explanation: '**Painless** late bleeding = **placenta previa** until proven otherwise. Confirm placental location by ultrasound and **never** do a digital exam first; prior cesarean is a risk factor.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'After an uncomplicated vaginal delivery, the placenta of a woman with a prior cesarean will not separate. Manual removal tears fragments and causes 2 L of blood loss; hysterectomy is needed. Pathology shows villi attached directly to myometrium without intervening decidua. What is the diagnosis?',
      choices: [
        { text: 'Placenta previa', why: 'Location over the os.' },
        { text: 'Placenta accreta', why: 'Correct.' },
        { text: 'Placenta percreta', why: 'Villi would penetrate to the serosa.' },
        { text: 'Battledore placenta', why: 'Cord insertion.' },
        { text: 'Retained cotyledon from a normal placenta', why: 'Decidua would be present.' },
      ],
      answer: 1,
      explanation: '**Accreta**: villi adhere to myometrium because the decidua basalis is deficient, often from **prior cesarean scarring**. It causes failure of separation and hemorrhage.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 26-year-old at 30 weeks has polyhydramnios. A newborn later drools excessively, chokes and turns cyanotic with the first feed, and a nasogastric tube coils in the upper chest on x-ray. Why was there too much amniotic fluid?',
      choices: [
        { text: 'Excess fetal urine from renal hyperplasia', why: 'Not this case.' },
        { text: 'The fetus could not swallow fluid past an esophageal atresia', why: 'Correct.' },
        { text: 'Placental insufficiency', why: 'Causes oligohydramnios.' },
        { text: 'Bilateral renal agenesis', why: 'Oligohydramnios.' },
        { text: 'Premature rupture of membranes', why: 'Oligohydramnios.' },
      ],
      answer: 1,
      explanation: 'Fluid is cleared by **swallowing**; **esophageal atresia/TEF** blocks that → **polyhydramnios**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A stillborn infant has flattened facies with a beaked nose and low-set ears, clubbed feet, and hypoplastic lungs. The pregnancy had severe oligohydramnios from 18 weeks. Which finding at autopsy is most likely the primary cause?',
      choices: [
        { text: 'Esophageal atresia', why: 'Polyhydramnios.' },
        { text: 'Bilateral renal agenesis', why: 'Correct: Potter sequence.' },
        { text: 'Anencephaly', why: 'Polyhydramnios.' },
        { text: 'Monoamniotic twin cord entanglement', why: 'No.' },
        { text: 'Maternal diabetes', why: 'Polyhydramnios.' },
      ],
      answer: 1,
      explanation: 'No fetal urine → **oligohydramnios** → compression (face, limbs) and **pulmonary hypoplasia** = **Potter sequence**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'At 38 weeks, a woman\'s membranes rupture and the fluid is suddenly bloody. She is hemodynamically stable, but the fetal heart rate drops to 70/min. Ultrasound earlier noted the cord inserting into the membranes. What happened?',
      choices: [
        { text: 'Placental abruption', why: 'Maternal bleeding; painful.' },
        { text: 'Rupture of fetal vessels in vasa previa from a velamentous insertion', why: 'Correct.' },
        { text: 'Placenta previa', why: 'Maternal bleed; FHR usually fine initially.' },
        { text: 'Uterine rupture', why: 'Maternal instability, loss of station.' },
        { text: 'True knot', why: 'No bleeding.' },
      ],
      answer: 1,
      explanation: '**Velamentous insertion** → unprotected fetal vessels over the os (**vasa previa**) tear at rupture: the blood lost is **fetal**, so the mother is stable while the fetus decompensates.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A woman at 31 weeks is in preterm labor that cannot be stopped. Which intervention most directly reduces her infant\'s risk of respiratory distress syndrome, and on which cells does it act?',
      choices: [
        { text: 'Magnesium sulfate; neurons', why: 'Neuroprotection against cerebral palsy, not lung maturation.' },
        { text: 'Betamethasone; fetal type II pneumocytes', why: 'Correct.' },
        { text: 'Oxytocin; myometrium', why: 'Promotes labor.' },
        { text: 'Insulin; fetal β cells', why: 'Insulin actually delays surfactant.' },
        { text: 'Folic acid; neural plate', why: 'Too late and wrong system.' },
      ],
      answer: 1,
      explanation: 'Antenatal **corticosteroids** accelerate **surfactant** production by **type II pneumocytes**, which begin secreting it around 21–24 weeks.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'Monochorionic-diamniotic twins at 22 weeks: Twin A has a distended bladder, polyhydramnios and cardiomegaly; Twin B is small with oligohydramnios and an empty bladder. Which statement explains this?',
      choices: [
        { text: 'They are dizygotic twins with separate placentas', why: 'Monochorionic means one placenta, so they are monozygotic.' },
        { text: 'Vascular anastomoses in the shared placenta shunt blood from donor (B) to recipient (A)', why: 'Correct: twin-twin transfusion.' },
        { text: 'Twin B has bilateral renal agenesis', why: 'Bladder empty from hypovolemia, not agenesis.' },
        { text: 'Cord entanglement', why: 'Monoamniotic only.' },
        { text: 'Placenta previa', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: '**Monochorionic** placentas share vessels → **twin-twin transfusion**: donor hypovolemic and oligohydramniotic, recipient volume-overloaded and polyhydramniotic.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A newborn born at term is found to have a constriction ring around the left forearm with distal swelling and amputation of two fingertips on the right hand. Chromosomes are normal. What is the best explanation?',
      choices: [
        { text: 'HOX gene mutation', why: 'Malformation, usually symmetric.' },
        { text: 'Amniotic band syndrome after amnion rupture', why: 'Correct.' },
        { text: 'Thalidomide exposure', why: 'Phocomelia.' },
        { text: 'Caudal dysgenesis', why: 'Lower body.' },
        { text: 'Twin-twin transfusion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fibrous **amniotic bands** wrap and constrict normally formed parts: a **disruption** with random, asymmetric defects.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 29-year-old with a deep vein thrombosis at 9 weeks of gestation needs anticoagulation. Her physician wants a drug that will not reach the embryo. Which choice fits, and why?',
      choices: [
        { text: 'Warfarin; it does not cross the placenta', why: 'It crosses and causes embryopathy (nasal hypoplasia, stippled epiphyses).' },
        { text: 'Low-molecular-weight heparin; large, highly charged molecules do not cross the placenta', why: 'Correct.' },
        { text: 'Rivaroxaban; small molecules are excluded by the syncytiotrophoblast', why: 'Small molecules cross; not recommended in pregnancy.' },
        { text: 'Aspirin alone; it treats DVT adequately', why: 'Insufficient for DVT.' },
        { text: 'Heparin; it is a small lipid-soluble drug', why: 'It is large and charged, which is why it does not cross.' },
      ],
      answer: 1,
      explanation: 'The lecture lists **heparin** among drugs that do **not cross** the placenta; warfarin crosses and is teratogenic. LMWH is the standard anticoagulant for VTE in pregnancy.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
