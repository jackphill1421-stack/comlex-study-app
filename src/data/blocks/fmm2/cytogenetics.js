// Source: FMM2/Genetics.zip › Cytogenetics.pptx — Everett Roark, PhD (37 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 16, 19, 20, 34, 36) intentionally not reproduced.

const structSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structural chromosome abnormalities drawn as simple chromosomes with segments A to F. Balanced (no net gain or loss): inversion reverses a segment; reciprocal translocation swaps segments between two nonhomologous chromosomes; Robertsonian translocation fuses the long arms of two acrocentric chromosomes, losing only the short arms. Unbalanced: deletion loses a segment (terminal or interstitial); duplication repeats a segment; ring chromosome forms when both ends break and join, losing the tips; isochromosome has two copies of one arm and none of the other, so it is unbalanced">
<style>
.st-t{fill:var(--ink);font-size:13px;font-weight:700}
.st-n{fill:var(--ink);font-size:12px;font-weight:700}
.st-s{fill:var(--muted);font-size:11px}
.st-l{fill:var(--ink);font-size:10px}
</style>
<text class="st-t" x="170" y="18" text-anchor="middle">BALANCED (carrier usually normal)</text>
<text class="st-t" x="510" y="18" text-anchor="middle">UNBALANCED (gain or loss)</text>
<line x1="340" y1="26" x2="340" y2="290" stroke="var(--line)" stroke-dasharray="4 3"/>
<g>
<rect x="30" y="40" width="20" height="120" rx="8" fill="var(--fill2)" stroke="var(--ink)"/>
<line x1="30" y1="80" x2="50" y2="80" stroke="var(--ink)" stroke-width="3"/>
<rect x="32" y="96" width="16" height="40" fill="var(--c4)" opacity="0.5"/>
<text class="st-l" x="56" y="104">D</text><text class="st-l" x="56" y="132">C</text>
<text class="st-n" x="44" y="178" text-anchor="middle">Inversion</text>
<text class="st-s" x="44" y="192" text-anchor="middle">segment</text>
<text class="st-s" x="44" y="206" text-anchor="middle">flipped</text>
</g>
<g>
<rect x="110" y="40" width="20" height="120" rx="8" fill="var(--fill2)" stroke="var(--ink)"/>
<rect x="112" y="120" width="16" height="38" fill="var(--fill1)"/>
<rect x="150" y="56" width="20" height="104" rx="8" fill="var(--fill1)" stroke="var(--ink)"/>
<rect x="152" y="120" width="16" height="38" fill="var(--fill2)"/>
<line x1="110" y1="76" x2="130" y2="76" stroke="var(--ink)" stroke-width="3"/>
<line x1="150" y1="86" x2="170" y2="86" stroke="var(--ink)" stroke-width="3"/>
<text class="st-n" x="140" y="178" text-anchor="middle">Reciprocal</text>
<text class="st-s" x="140" y="192" text-anchor="middle">swap between</text>
<text class="st-s" x="140" y="206" text-anchor="middle">nonhomologous</text>
<text class="st-s" x="140" y="220" text-anchor="middle">→ der chromosomes</text>
</g>
<g>
<rect x="230" y="44" width="18" height="60" rx="7" fill="var(--fill1)" stroke="var(--ink)"/>
<rect x="230" y="104" width="18" height="70" rx="7" fill="var(--fill2)" stroke="var(--ink)"/>
<line x1="230" y1="104" x2="248" y2="104" stroke="var(--ink)" stroke-width="3"/>
<circle cx="280" cy="60" r="6" fill="var(--fill1)" stroke="var(--muted)" stroke-dasharray="2 2"/>
<circle cx="296" cy="60" r="6" fill="var(--fill2)" stroke="var(--muted)" stroke-dasharray="2 2"/>
<text class="st-s" x="288" y="84" text-anchor="middle">p arms lost</text>
<text class="st-n" x="250" y="192" text-anchor="middle">Robertsonian</text>
<text class="st-s" x="250" y="206" text-anchor="middle">q arms of two</text>
<text class="st-s" x="250" y="220" text-anchor="middle">acrocentrics fuse</text>
<text class="st-s" x="250" y="234" text-anchor="middle">(13,14,15,21,22)</text>
<text class="st-s" x="250" y="248" text-anchor="middle">carrier: 45 chromosomes</text>
</g>
<g>
<rect x="370" y="40" width="20" height="84" rx="8" fill="var(--fill2)" stroke="var(--ink)"/>
<line x1="370" y1="70" x2="390" y2="70" stroke="var(--ink)" stroke-width="3"/>
<rect x="370" y="126" width="20" height="30" rx="4" fill="none" stroke="var(--c1)" stroke-dasharray="3 2"/>
<text class="st-n" x="380" y="178" text-anchor="middle">Deletion</text>
<text class="st-s" x="380" y="192" text-anchor="middle">terminal or</text>
<text class="st-s" x="380" y="206" text-anchor="middle">interstitial</text>
</g>
<g>
<rect x="440" y="40" width="20" height="150" rx="8" fill="var(--fill2)" stroke="var(--ink)"/>
<line x1="440" y1="70" x2="460" y2="70" stroke="var(--ink)" stroke-width="3"/>
<rect x="442" y="100" width="16" height="28" fill="var(--c4)" opacity="0.5"/><rect x="442" y="128" width="16" height="28" fill="var(--c4)" opacity="0.5"/>
<text class="st-n" x="450" y="208" text-anchor="middle">Duplication</text>
</g>
<g>
<ellipse cx="530" cy="100" rx="22" ry="46" fill="none" stroke="var(--ink)" stroke-width="10" opacity="0.35"/>
<ellipse cx="530" cy="100" rx="22" ry="46" fill="none" stroke="var(--ink)"/>
<line x1="508" y1="100" x2="518" y2="100" stroke="var(--ink)" stroke-width="3"/>
<text class="st-n" x="530" y="178" text-anchor="middle">Ring</text>
<text class="st-s" x="530" y="192" text-anchor="middle">both tips lost,</text>
<text class="st-s" x="530" y="206" text-anchor="middle">ends join</text>
</g>
<g>
<rect x="610" y="40" width="20" height="60" rx="8" fill="var(--fill1)" stroke="var(--ink)"/>
<rect x="610" y="100" width="20" height="60" rx="8" fill="var(--fill1)" stroke="var(--ink)"/>
<line x1="610" y1="100" x2="630" y2="100" stroke="var(--ink)" stroke-width="3"/>
<text class="st-l" x="636" y="74">q</text><text class="st-l" x="636" y="134">q</text>
<text class="st-n" x="620" y="178" text-anchor="middle">Isochromosome</text>
<text class="st-s" x="620" y="192" text-anchor="middle">two q arms,</text>
<text class="st-s" x="620" y="206" text-anchor="middle">no p arm</text>
<text class="st-s" x="620" y="220" text-anchor="middle">(centromere</text>
<text class="st-s" x="620" y="234" text-anchor="middle">split wrong way)</text>
</g>
<text class="st-s" x="510" y="268" text-anchor="middle">Isochromosome = trisomy for one arm</text>
<text class="st-s" x="510" y="282" text-anchor="middle">+ monosomy for the other</text>
<text class="st-s" x="170" y="268" text-anchor="middle">Balanced carriers can make UNBALANCED</text>
<text class="st-s" x="170" y="282" text-anchor="middle">gametes → miscarriage or affected child</text>
</svg>`

export default {
  summary: [
    '**Chromosome abnormalities** occur in ~**1 in 150 live births** and are the leading known cause of **intellectual disability** and **pregnancy loss** (~50% of first-trimester miscarriages). **Number** problems come from **nondisjunction** (anaphase I or II); **structural** problems from breakage and misrepair (unequal crossing over in prophase I, toxins).',
    '**Notation:** p = short arm, q = long arm; bands numbered **outward from the centromere** (region then band): **14q32** = chromosome 14, long arm, region 3, band 2; sub-bands by decimal (14q32.3). **Methods:** **karyotype** (whole-genome, ~5–10 Mb resolution), **FISH** (targeted probe), **CGH/microarray** (genome-wide copy-number gains and losses; misses balanced rearrangements).',
    '**Aneuploidy:** monosomy (autosomal: lethal) or trisomy; **live-born trisomies: 21 > 18 > 13** ("excess is tolerated better than deficit"). **Meiosis I** nondisjunction gives two **different** homologs; **meiosis II** gives two **identical** copies. Down syndrome: **95% nondisjunction**, usually **maternal meiosis I**, rises with **maternal age**; ~1 in 800–1000.',
    '**Phenotypes:** **T21** (5 A\'s: Advanced maternal age, duodenal **Atresia**, **AV septal defect**, early **Alzheimer** [APP on 21], **AML/ALL**); **T18 Edwards** (SGA, clenched hands, small jaw/ears, short sternum, VSD, omphalocele, diaphragmatic hernia, severe delay); **T13 Patau** (oral-facial clefts, microphthalmia, **postaxial polydactyly**, CNS/heart/renal defects).',
    '**Structural:** **balanced** (reciprocal translocation, **Robertsonian**, inversion) carriers are usually normal but make unbalanced gametes; **unbalanced** (deletion, duplication, ring, isochromosome). **Familial Down syndrome**: Robertsonian **t(14;21)** carrier (45 chromosomes, no maternal-age effect) or **21q;21q** (every live-born child has DS). **Deletions:** **cri-du-chat (5p−)**, **WAGR (11p13)**, microdeletions (Prader-Willi/Angelman 15q11–13).',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Why chromosomes matter; anatomy and notation',
      nodes: [
        {
          type: 'list',
          items: [
            'Chromosome abnormalities occur in as many as **1 in 150 live births** and are an important cause of morbidity and mortality.',
            'They are the **leading known cause** of **intellectual disability** and of **spontaneous abortion** (~**50% of first-trimester** and ~**20% of second-trimester** losses).',
            '**Number** abnormalities (trisomy, monosomy) come from **nondisjunction** in **anaphase I or II** of meiosis.',
            '**Structure** abnormalities (translocations, deletions, duplications) arise from **chromosome breakage and faulty repair**: improper synapsis and **unequal crossing over** in **prophase I**, or **toxic agents** (radiation, chemicals) that increase breakage and rejoining.',
          ],
        },
        { type: 'slide', n: 6, caption: 'Chromosome shapes: metacentric (centromere central), submetacentric, acrocentric (tiny p arm with stalks and satellites). p = petite (short arm); q = the long arm.', identify: ['Metacentric (e.g., 2)', 'Submetacentric (e.g., 18)', 'Acrocentric (e.g., 21): stalk and satellite on p arm'] },
        { type: 'slide', n: 7, caption: 'Notation: regions and bands numbered from the centromere toward the telomere; the centromere is p10/q10.', identify: ['Arm (p or q)', 'Region number', 'Band number', 'Sub-band after decimal'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Reading a band address and a karyotype',
          items: [
            '**14q32.3** = chromosome **14**, **long arm**, region **3**, band **2**, sub-band **3**.',
            '**47,XY,+21** = 47 chromosomes, male, extra 21 (trisomy 21; the sex is irrelevant to the diagnosis).',
            '**45,XY,der(14;21)(q10;q10)** = balanced Robertsonian carrier: 45 chromosomes, one derivative made of 14q and 21q joined at the centromere.',
            '**46,XX,del(5)(p15)** (beyond) = cri-du-chat deletion at 5p15.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Methods: karyotyping (G-banded metaphase spread), FISH (fluorescent probes; e.g., three 21 signals), CGH/microarray (patient vs reference DNA ratio).', identify: ['Karyotype', 'FISH: extra chromosome 21 signals', 'CGH array: gains and losses'] },
        {
          type: 'table',
          title: 'Choosing a cytogenetic test (beyond detail)',
          head: ['Method', 'How it works', 'Detects', 'Misses'],
          rows: [
            ['**Karyotype**', 'Stain (G-banding) metaphase chromosomes from dividing cells', 'Aneuploidy, large deletions/duplications, **balanced translocations, inversions**; whole genome at once', 'Changes smaller than ~5–10 Mb (microdeletions)'],
            ['**FISH**', 'Fluorescent DNA probe for a **specific** region; works on interphase nuclei (fast)', '**Targeted** microdeletions (22q11, 15q11–13, 7q11), rapid aneuploidy screen, specific translocations', 'Anything not targeted by the probe'],
            ['**CGH / chromosomal microarray**', 'Patient vs reference DNA hybridized to arrayed probes; ratio shows copy number', '**Genome-wide copy-number** gains and losses (high resolution); first-line for unexplained ID/autism/malformations', '**Balanced** rearrangements (no copy change), low-level mosaicism'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'aneuploidy',
      title: 'Abnormal chromosome number',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Meaning', 'Example'],
          rows: [
            ['**Euploid**', 'Multiple of 23 (haploid gametes, diploid somatic cells)', '46,XX'],
            ['**Polyploid**', 'Whole extra set(s) of chromosomes', '**Triploidy** 69,XXX (usually miscarriage; seedless fruit in plants)'],
            ['**Aneuploid**', 'Not a multiple of 23', '**Monosomy** (one copy), **trisomy** (three copies)'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Autosomal monosomies** are almost always **incompatible with life** (45,X Turner is the viable sex-chromosome exception; beyond).',
            '**Autosomal trisomies** can be compatible with life; **most common in live births: 21, 18, 13**.',
            'Rule of thumb: "The body tolerates **excess** genetic material more readily than a **deficit**."',
            '**Nondisjunction during meiosis** is the most common cause of aneuploidy.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Normal meiosis: synapsis in prophase I; anaphase I separates homologs (maternal vs paternal); anaphase II separates sister chromatids.', identify: ['Synapsis (prophase I)', 'Anaphase I: homologs separate', 'Anaphase II: sister chromatids separate', 'Four haploid gametes'] },
        { type: 'slide', n: 14, caption: 'Nondisjunction in meiosis I vs meiosis II, and the resulting trisomic and monosomic offspring.', identify: ['MI error: trisomic child has two DIFFERENT homologs', 'MII error: trisomic child has two IDENTICAL copies', 'Half of MII gametes normal'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why meiosis I errors give different homologs, and why maternal age matters',
          items: [
            '**Anaphase I** should send the **maternal** homolog one way and the **paternal** homolog the other. If both go to the same pole, that gamete carries **one of each**, so the trisomic child has **two different** copies (heterodisomy). **All four** gametes are abnormal.',
            '**Anaphase II** should split **sister chromatids**. If they stay together, the gamete gets **two identical** copies (isodisomy for centromeric markers); **two of four** gametes stay normal.',
            'Oocytes are **arrested in prophase I from fetal life until ovulation** (up to ~50 years). The cohesin holding homologs together through chiasmata **wears out** over decades, so older oocytes mis-segregate more often → **maternal meiosis I** dominates trisomy 21 (beyond detail).',
          ],
        },
      ],
    },
    {
      id: 'trisomies',
      title: 'Trisomies 21, 18 and 13',
      nodes: [
        {
          type: 'table',
          head: ['', '**Trisomy 21 (Down)**', '**Trisomy 18 (Edwards)**', '**Trisomy 13 (Patau)**'],
          rows: [
            ['Live-born rank', '**1st** (~1 in 800–1000)', '**2nd** (~1 in 5000; beyond)', '**3rd** (~1 in 10,000–15,000; beyond)'],
            ['Key features', 'Flat face, upslanting palpebral fissures, epicanthal folds, **single palmar crease**, sandal gap, hypotonia, intellectual disability (~10% of all ID in the US)', '**SGA**, **clenched hands with overlapping fingers**, small ears and mouth (micrognathia), prominent occiput, **short sternum**, **rocker-bottom feet** (beyond)', '**Oral-facial clefts**, **microphthalmia**, **postaxial polydactyly**, scalp defects (cutis aplasia; beyond)'],
            ['Malformations', '**AV septal defect**, **duodenal atresia**, Hirschsprung (beyond)', '**VSD**, **omphalocele**, **diaphragmatic hernia**', '**CNS (holoprosencephaly)**, heart, **renal** defects'],
            ['Course', '80% survive to 10, 50% to 50 with care; early **Alzheimer**, **AML/ALL**', 'More severe delay; most cannot walk independently; usually die in first year (beyond)', 'Usually die in first year (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'The 5 A\'s of Down syndrome; ages of 18 and 13',
          items: [
            '**A**dvanced maternal age; duodenal **A**tresia; **A**trioventricular septal defect; **A**lzheimer disease (early); **A**ML (<5 y) / **A**LL (>5 y).',
            '**Edwards = Election age (18)**; **Patau = Puberty (13)** (beyond).',
          ],
        },
        {
          type: 'list',
          title: 'Trisomy 21 details',
          items: [
            '**95%** from **nondisjunction**, usually **maternal** and usually in **meiosis I**; **mosaicism** (loss of the extra 21 in some cells early in embryogenesis) gives a milder phenotype.',
            'Males usually **sterile**; females can reproduce (40% fail to ovulate) and have up to **50% risk** of trisomic offspring, but most cases of trisomy 21 are **new (de novo) nondisjunction events**, not inherited.',
            'Critical region **21q21–21q22.3**; dosage-sensitive genes: **DYRK1A** (intellectual disability), **DSCR1** (CNS development), **APP** (amyloid precursor protein → early **Alzheimer** plaques).',
            'Up to 40% of chromosome 21 genes have no known function.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Prenatal screening patterns (beyond lecture)',
          text: '**Quad screen**: T21 → **↓ AFP, ↑ β-hCG, ↓ estriol, ↑ inhibin A**; T18 → **all ↓** (AFP, hCG, estriol, normal inhibin); first-trimester T13 → ↓ PAPP-A, ↓ free β-hCG. T21 first trimester: ↑ **nuchal translucency**, ↓ PAPP-A, ↑ β-hCG. **Cell-free DNA** is the most sensitive screen; **CVS/amniocentesis karyotype** confirms.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'structural',
      title: 'Structural abnormalities and familial Down syndrome',
      nodes: [
        { type: 'svg', title: 'Balanced vs unbalanced structural abnormalities', svg: structSvg },
        { type: 'slide', n: 22, caption: 'Most structural abnormalities arise at meiosis I from unequal crossing over (improper synapsis) or toxic exposures that increase breakage and rejoining.', identify: ['Prophase I synapsis', 'Unequal crossing over', 'Breakage and rejoining'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Isochromosomes are unbalanced',
          text: 'Slide 23 lists isochromosomes with the **balanced** rearrangements. An isochromosome forms when the centromere divides **transversely**: the new chromosome carries **two copies of one arm and none of the other**, so the cell is **trisomic for one arm and monosomic for the other** (e.g., **i(Xq)** in ~15% of **Turner** syndrome; i(21q) in familial Down syndrome). That is an **unbalanced** change. Balanced = reciprocal and Robertsonian translocations and inversions.',
        },
        { type: 'slide', n: 24, caption: 'Reciprocal translocation: breaks in two nonhomologous chromosomes with mutual exchange → derivative chromosomes; the carrier is usually normal (as common as 1 in 500).', identify: ['Breakpoints', 'Derivative (der) chromosomes', 'Balanced carrier'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why balanced carriers have miscarriages and affected children',
          text: 'In meiosis, the two normal and two translocated chromosomes pair as a **quadrivalent** (cross shape). **Alternate** segregation sends both normals to one gamete and both derivatives to the other → **balanced** (normal or carrier child). **Adjacent** segregation sends one normal plus one derivative together → **partial trisomy and partial monosomy** → miscarriage or a child with malformations and ID. Couples with **recurrent pregnancy loss** should both be karyotyped (beyond).',
        },
        { type: 'slide', n: 26, caption: 'Robertsonian translocation: the short arms of two acrocentric chromosomes (13, 14, 15, 21, 22) are lost and the long arms fuse; carriers are normal with 45 chromosomes.', identify: ['Chromosome 14', 't(14;21)', 'Chromosome 21'] },
        {
          type: 'list',
          title: 'Familial (translocation) Down syndrome',
          items: [
            'Accounts for **up to 5%** of Down syndrome; classic form is a **Robertsonian translocation of 14q and 21q**.',
            '**No correlation with maternal age** (it is about which chromosomes the gamete receives, not nondisjunction).',
            'Risk in offspring follows from **which gametes the carrier parent makes** (Mendelian-style segregation).',
            'Carrier karyotype: **45,XY,der(14;21)(q10;q10)** (balanced; the lost p arms carry only rRNA genes present on other acrocentrics).',
            'Affected child: **46 chromosomes** with **two normal 21s plus the der(14;21)** = three copies of 21q.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Mechanism of familial Down syndrome: a 14/21 Robertsonian carrier forms a trivalent at meiosis.', identify: ['Chromosome 14', 't(14q;21q)', 'Chromosome 21', 'Trivalent segregation'] },
        { type: 'slide', n: 29, caption: 'Gametes from a t(14;21) carrier: alternate segregation is balanced; adjacent segregation is unbalanced.', identify: ['Alternate: normal or balanced', 'Adjacent: a–b, c, a–c, b'] },
        { type: 'slide', n: 30, caption: 'Possible offspring of a t(14;21) carrier and a normal parent: normal, balanced carrier, translocation Down syndrome, monosomy 21, trisomy 14, monosomy 14 (the last three are lost as miscarriages).', identify: ['Normal', 'Balanced carrier', 'Translocation Down syndrome', 'Nonviable: monosomy 21, trisomy 14, monosomy 14'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Recurrence risks for translocation Down syndrome (beyond lecture)',
          items: [
            'Theoretically 1/3 of **live births** would have DS, but observed risk is lower: **~10–15% if the mother is the carrier**, **~1–5% if the father is** (unbalanced sperm are selected against).',
            '**21q;21q** carrier (Robertsonian or isochromosome): **100%** of live-born children have Down syndrome (every gamete is disomic or nullisomic for 21).',
            'Any child with DS from a **translocation** → karyotype **both parents** (~25% of translocation cases are inherited).',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Familial" vs "translocation" Down syndrome',
          text: 'Robertsonian translocations cause roughly **3–4%** of Down syndrome, but only about **a quarter** of those are **inherited** from a carrier parent; the rest arise **de novo**. So "familial Down syndrome accounts for up to 5%" is an upper bound for **translocation** DS; truly familial (inherited) cases are rarer. Slide 31\'s karyotype label, der(21;21)(q10;q10), is how both a 21q;21q Robertsonian and an **isochromosome 21q** appear: the two cannot be told apart by banding, and both mean **every** live-born child of a carrier is affected.',
          beyondLecture: true,
        },
        { type: 'slide', n: 31, caption: 'Familial Down syndrome without a Robertsonian translocation: an isochromosome 21q (two long arms joined at a transversely split centromere).', identify: ['Isochromosome 21q in karyotype', 'Normal vs isochromosome X'] },
      ],
    },
    {
      id: 'deletions',
      title: 'Deletions and microdeletions',
      nodes: [
        {
          type: 'list',
          items: [
            '**Terminal deletion**: includes the chromosome tip. **Interstitial deletion**: two internal breaks, the middle piece is lost and the ends rejoin.',
            '**Autosomal deletion syndromes** are the most common group of clinically significant structural abnormalities.',
          ],
        },
        {
          type: 'table',
          head: ['Syndrome', 'Deletion', 'Key features'],
          rows: [
            ['**Cri-du-chat**', '**5p−** (distal short arm; size varies)', 'High-pitched **cat-like cry** (fades after ~2 y), **microcephaly**, intellectual disability, characteristic face; ~1 in 50,000; **80% paternal origin**; genes **CTNND2** (δ-catenin: neuronal migration, synapses) and **TERT** (telomerase)'],
            ['**WAGR** (contiguous gene)', '**11p13** (WT1 + PAX6)', '**W**ilms tumor, **A**niridia, **G**enitourinary anomalies, **R**ange of intellectual disability'],
            ['**Prader-Willi / Angelman** (microdeletion)', '**15q11–q13** (~70% of cases; ~4–6 Mb)', 'PWS if paternal deleted; Angelman if maternal (imprinting)'],
            ['22q11.2 DiGeorge (beyond)', '22q11.2 microdeletion', 'CATCH-22: cardiac (conotruncal), abnormal face, thymic hypoplasia (T-cell), cleft palate, hypocalcemia'],
            ['Williams (beyond)', '7q11.23 (elastin)', 'Elfin face, hypercalcemia, supravalvular aortic stenosis, very friendly'],
          ],
        },
        { type: 'slide', n: 35, caption: 'Cri-du-chat: the 5p deletion usually traces to the father and removes genes such as CTNND2 and TERT.', identify: ['5p15 deleted region', 'CTNND2', 'TERT'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why microdeletions recur at the same spot',
          text: 'Microdeletions were only detectable once **high-resolution banding, FISH and CGH** arrived. Many have **identical breakpoints** in unrelated patients because the deleted segment is flanked by **low-copy repeats**: nearly identical sequences that can **misalign** at synapsis, and **unequal crossing over** between them deletes (or duplicates) the region in between (non-allelic homologous recombination; beyond term). A **contiguous gene syndrome** results when several neighboring genes are lost, each contributing a different feature (WAGR).',
        },
        {
          type: 'list',
          title: 'Generalizations about structural abnormalities',
          items: [
            'Most cause **developmental delay or intellectual disability** (up to **1/3 of all genes** have a role in CNS development).',
            'Most alter **facial morphogenesis** → characteristic faces.',
            'Most cause **growth delay**.',
            'Most have accompanying **congenital malformations** (pleiotropy).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In the band address 14q32, the "3" refers to:',
      choices: [
        { text: 'The chromosome number', why: '14.' },
        { text: 'The region on the long arm', why: 'Correct.' },
        { text: 'The band within the region', why: 'That is 2.' },
        { text: 'The sub-band', why: 'After a decimal.' },
        { text: 'The short arm', why: 'q = long.' },
      ],
      answer: 1,
      explanation: 'Region 3, band 2, counted from the centromere.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which method detects a balanced reciprocal translocation that a chromosomal microarray (CGH) misses?',
      choices: [
        { text: 'Karyotype', why: 'Correct.' },
        { text: 'CGH', why: 'No copy change to detect.' },
        { text: 'Hemoglobin electrophoresis', why: 'No.' },
        { text: 'PCR for CAG repeats', why: 'No.' },
        { text: 'Sweat chloride', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Arrays detect gains and losses only.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f3',
      stem: 'A trisomic child carries two different chromosome 21 homologs from the mother. In which division did nondisjunction occur?',
      choices: [
        { text: 'Maternal meiosis I', why: 'Correct.' },
        { text: 'Maternal meiosis II', why: 'Would give identical copies.' },
        { text: 'Paternal meiosis II', why: 'Maternal origin.' },
        { text: 'Mitosis after fertilization', why: 'Mosaicism.' },
        { text: 'It cannot be determined', why: 'It can.' },
      ],
      answer: 0,
      explanation: 'Homologs fail to separate in anaphase I.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which statement about autosomal aneuploidy is correct?',
      choices: [
        { text: 'Autosomal monosomies are usually compatible with life', why: 'Almost never.' },
        { text: 'The most common live-born autosomal trisomies are 21, 18 and 13', why: 'Correct.' },
        { text: 'Polyploidy commonly results in live births', why: 'Usually miscarriage.' },
        { text: 'Trisomy 1 is common at birth', why: 'No.' },
        { text: 'Deficits are tolerated better than excess', why: 'Opposite.' },
      ],
      answer: 1,
      explanation: '21 > 18 > 13.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The most common cause of trisomy 21 is:',
      choices: [
        { text: 'Robertsonian translocation', why: '~4%.' },
        { text: 'Maternal nondisjunction, usually in meiosis I', why: 'Correct.' },
        { text: 'Paternal meiosis II nondisjunction', why: 'Less common.' },
        { text: 'Isochromosome 21q', why: 'Rare.' },
        { text: 'Mosaicism', why: '~1–2%.' },
      ],
      answer: 1,
      explanation: '95% nondisjunction.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which finding belongs to the "5 A\'s" of Down syndrome?',
      choices: [
        { text: 'Aniridia', why: 'WAGR.' },
        { text: 'Atrioventricular septal defect', why: 'Correct.' },
        { text: 'Aortic coarctation', why: 'Turner.' },
        { text: 'Achondroplasia', why: 'FGFR3.' },
        { text: 'Anosmia', why: 'Kallmann.' },
      ],
      answer: 1,
      explanation: 'Plus Atresia, Alzheimer, AML/ALL, Advanced maternal age.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Early-onset Alzheimer disease in Down syndrome is explained by an extra copy of:',
      choices: [
        { text: 'DYRK1A', why: 'Intellectual disability candidate.' },
        { text: 'APP', why: 'Correct.' },
        { text: 'TERT', why: '5p.' },
        { text: 'PAX6', why: '11p.' },
        { text: 'APOE4', why: 'Chromosome 19.' },
      ],
      answer: 1,
      explanation: 'More amyloid precursor → more Aβ.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Postaxial polydactyly, cleft lip/palate and microphthalmia suggest:',
      choices: [
        { text: 'Trisomy 21', why: 'No.' },
        { text: 'Trisomy 18', why: 'Clenched hands, rocker-bottom feet.' },
        { text: 'Trisomy 13', why: 'Correct.' },
        { text: 'Cri-du-chat', why: 'Cat cry.' },
        { text: 'WAGR', why: 'Aniridia, Wilms.' },
      ],
      answer: 2,
      explanation: 'Patau.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Robertsonian translocations occur only between which chromosomes?',
      choices: [
        { text: 'Metacentric chromosomes 1, 3, 16', why: 'No.' },
        { text: 'Acrocentric chromosomes 13, 14, 15, 21, 22', why: 'Correct.' },
        { text: 'Sex chromosomes', why: 'No.' },
        { text: 'Any two chromosomes', why: 'That is reciprocal.' },
        { text: 'Chromosomes 5 and 11', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Their p arms carry only redundant rRNA genes.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A balanced Robertsonian translocation carrier has how many chromosomes?',
      choices: [
        { text: '44', why: 'No.' },
        { text: '45', why: 'Correct.' },
        { text: '46', why: 'Two arms fused into one.' },
        { text: '47', why: 'No.' },
        { text: '69', why: 'Triploidy.' },
      ],
      answer: 1,
      explanation: '45,XY,der(14;21).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which structural abnormality is UNBALANCED?',
      choices: [
        { text: 'Reciprocal translocation', why: 'Balanced.' },
        { text: 'Robertsonian translocation in a carrier', why: 'Balanced.' },
        { text: 'Pericentric inversion', why: 'Balanced.' },
        { text: 'Isochromosome', why: 'Correct. Two copies of one arm, none of the other.' },
        { text: 'Paracentric inversion', why: 'Balanced.' },
      ],
      answer: 3,
      explanation: 'Despite the slide grouping it with balanced changes.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Cri-du-chat syndrome results from deletion of:',
      choices: [
        { text: '5p', why: 'Correct.' },
        { text: '11p13', why: 'WAGR.' },
        { text: '15q11–13', why: 'PWS/Angelman.' },
        { text: '22q11', why: 'DiGeorge.' },
        { text: '7q11', why: 'Williams.' },
      ],
      answer: 0,
      explanation: 'Usually paternal origin.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 26-year-old woman\'s child has Down syndrome. Karyotype of the child is 46,XX,der(14;21)(q10;q10),+21. What should be done next?',
      choices: [
        { text: 'Reassure: recurrence risk equals population risk', why: 'May be much higher.' },
        { text: 'Karyotype both parents to look for a balanced Robertsonian carrier', why: 'Correct.' },
        { text: 'Test for fragile X', why: 'No.' },
        { text: 'Order a CFTR panel', why: 'No.' },
        { text: 'Attribute it to maternal age', why: 'Translocation DS has no maternal-age link.' },
      ],
      answer: 1,
      explanation: 'Carrier mother → ~10–15% recurrence.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A phenotypically normal man has karyotype 45,XY,der(21;21)(q10;q10). His wife has a normal karyotype. What is the chance a live-born child has Down syndrome?',
      choices: [
        { text: '0%', why: 'No.' },
        { text: '1–5%', why: 'That is a t(14;21) father.' },
        { text: '33%', why: 'Theoretical t(14;21).' },
        { text: '50%', why: 'No.' },
        { text: '~100%', why: 'Correct. Gametes are disomic or nullisomic for 21.' },
      ],
      answer: 4,
      explanation: 'Nullisomic gametes → monosomy 21 (lethal).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A newborn girl is small for gestational age with clenched fists and overlapping index and fifth fingers, small jaw, short sternum, rocker-bottom feet and a VSD. Which karyotype is most likely?',
      choices: [
        { text: '47,XX,+13', why: 'Clefts, polydactyly.' },
        { text: '47,XX,+18', why: 'Correct. Edwards.' },
        { text: '47,XX,+21', why: 'AVSD, hypotonia.' },
        { text: '45,X', why: 'Turner.' },
        { text: '46,XX,del(5p)', why: 'Cat cry.' },
      ],
      answer: 1,
      explanation: 'Second most common live-born trisomy.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 2-year-old has absent irises and a left flank mass; he has hypospadias and developmental delay. Which test best confirms the underlying cause?',
      choices: [
        { text: 'FISH or microarray for an 11p13 deletion including WT1 and PAX6', why: 'Correct. WAGR.' },
        { text: 'Karyotype for trisomy 13', why: 'No.' },
        { text: 'Methylation test of 15q11', why: 'PWS/AS.' },
        { text: 'Sweat chloride', why: 'No.' },
        { text: 'APC sequencing', why: 'FAP.' },
      ],
      answer: 0,
      explanation: 'Contiguous gene syndrome.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A couple has had three first-trimester miscarriages. The woman\'s karyotype is 46,XX,t(2;7)(q21;p15). She is healthy. Why does she have recurrent losses?',
      choices: [
        { text: 'She is missing genetic material', why: 'Balanced: none lost.' },
        { text: 'Adjacent segregation of her quadrivalent produces gametes with partial trisomy and partial monosomy', why: 'Correct.' },
        { text: 'Her uterus cannot support any pregnancy', why: 'No.' },
        { text: 'All her gametes are triploid', why: 'No.' },
        { text: 'Advanced paternal age', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Alternate segregation gives normal or balanced embryos.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'An infant has a high-pitched mewing cry, microcephaly, round face and hypertelorism. Which mechanism and parental origin are most typical?',
      choices: [
        { text: '5p terminal deletion, usually on the paternal chromosome', why: 'Correct.' },
        { text: 'Trisomy 5, maternal meiosis I', why: 'No.' },
        { text: '15q deletion, paternal', why: 'PWS.' },
        { text: 'Maternal UPD 15', why: 'PWS.' },
        { text: 'Robertsonian t(5;21)', why: '5 is not acrocentric.' },
      ],
      answer: 0,
      explanation: 'Cry fades after ~2 years.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 3-year-old with unexplained developmental delay, autism features and mild dysmorphism has a normal G-banded karyotype. What is the best next test?',
      choices: [
        { text: 'Chromosomal microarray (CGH)', why: 'Correct. Detects submicroscopic CNVs.' },
        { text: 'Repeat karyotype', why: 'Same resolution.' },
        { text: 'Single FISH probe for 21', why: 'Too targeted.' },
        { text: 'No further testing', why: 'Yield is meaningful.' },
        { text: 'Hemoglobin electrophoresis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'First-tier test for ID/autism/multiple anomalies.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 4-year-old girl with mild Down syndrome features and near-normal development has a buccal FISH showing three 21 signals in 30% of cells and two in 70%. What explains her mild phenotype?',
      choices: [
        { text: 'Mosaicism from postzygotic loss (or gain) of a chromosome 21 in early mitosis', why: 'Correct.' },
        { text: 'Robertsonian translocation', why: 'Would be in all cells.' },
        { text: 'Isochromosome 21q', why: 'All cells.' },
        { text: 'Maternal meiosis I error alone', why: 'Would be in all cells.' },
        { text: 'Lab error', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Fewer trisomic cells → milder phenotype.',
      omm: false,
    },
  ],
}
