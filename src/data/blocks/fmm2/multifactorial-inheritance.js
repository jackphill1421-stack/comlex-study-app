// Source: FMM2/Genetics.zip › Multifactorial Inheritance - Roark.pptx — Everett Roark, PhD (34 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient and meme images (slides 12, 13, 17, 24) intentionally not reproduced.

const liabSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Liability threshold model. Liability (the sum of risk alleles and environmental factors) is normally distributed in the population; only people beyond a threshold are affected. In a disorder more common in males, the female threshold sits further right, so an affected female carries more liability. Relatives of an affected person have a distribution shifted toward the threshold, so a larger fraction of them lies beyond it; the shift is largest for first-degree relatives and for relatives of the less often affected sex">
<style>
.lt-t{fill:var(--ink);font-size:13px;font-weight:700}
.lt-n{fill:var(--ink);font-size:12px;font-weight:700}
.lt-s{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="lt-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="lt-t" x="200" y="18" text-anchor="middle">The liability threshold model</text>
<line x1="40" y1="240" x2="650" y2="240" stroke="var(--ink)"/>
<text class="lt-s" x="345" y="262" text-anchor="middle">liability (risk alleles + environment) →</text>
<path d="M60,238 C150,236 190,60 280,60 C370,60 410,236 500,238" fill="var(--fill2)" stroke="var(--ink)" opacity="0.8"/>
<text class="lt-n" x="280" y="52" text-anchor="middle">General population</text>
<path d="M140,238 C230,236 270,96 360,96 C450,96 490,236 580,238" fill="none" stroke="var(--c3)" stroke-width="2" stroke-dasharray="5 3"/>
<text class="lt-n" x="510" y="110" style="fill:var(--c3)">1st-degree relatives</text>
<text class="lt-s" x="510" y="124">(shifted toward threshold)</text>
<line x1="440" y1="44" x2="440" y2="240" stroke="var(--c1)" stroke-width="2"/>
<text class="lt-n" x="436" y="38" text-anchor="end" style="fill:var(--c1)">♂ threshold</text>
<line x1="490" y1="44" x2="490" y2="240" stroke="var(--c5)" stroke-width="2"/>
<text class="lt-n" x="494" y="38" style="fill:var(--c5)">♀ threshold</text>
<path d="M440,180 C465,215 480,232 500,238 L440,238 Z" fill="var(--c1)" opacity="0.35"/>
<text class="lt-s" x="560" y="176">affected</text>
<text class="lt-s" x="560" y="190">(beyond threshold)</text>
<line x1="556" y1="186" x2="470" y2="222" stroke="var(--muted)" stroke-width="1" marker-end="url(#lt-ar)"/>
<text class="lt-s" x="60" y="120">Below threshold:</text>
<text class="lt-s" x="60" y="134">unaffected</text>
<text class="lt-s" x="60" y="290">Affected ♀ (rarer sex) must carry more liability → her relatives’ risk is higher</text>
</svg>`

export default {
  summary: [
    '**Multifactorial traits** result from **many genes plus environment** (not just "polygenic"); continuous traits (height) form a **Gaussian** curve, and even one major gene plus small modifiers approaches a bell curve. Galton described **regression to the mean**.',
    '**Threshold model:** an underlying, normally distributed **liability**; people beyond a **threshold** are affected. The threshold can differ by **sex**. Recurrence risk ↑ with **more affected relatives** (VSD: 3% with one sibling → 10% with two), **closer relationship** (risk falls steeply from 1st to 2nd degree; first-degree ≈ **√f**), **more severe disease** in the proband (bilateral > unilateral cleft lip), and when the proband is of the **less commonly affected sex**.',
    '**Twin studies:** MZ twins share all genes; DZ share ~half. For purely genetic traits MZ concordance = **1.0**, DZ ≈ **0.5**. **Heritability H = 2(C_MZ − C_DZ)** (0 = all environment, 1 = all genes). Pitfalls: MZ twins share more environment, chorion/amnion differences, **somatic mutations/CNVs** and **epigenetic drift** with age.',
    '**CAD** is the model multifactorial disease: obesity, smoking, hypertension, high cholesterol, **family history** (a first-degree relative doubles risk; more if several relatives, a **female** relative, or **early onset <55**). Lipoprotein genes dominate the genetics.',
    '**Familial hypercholesterolemia:** AD (~1 in 500 heterozygotes by the lecture; ~1 in 250 by newer estimates), mutations in **LDLR** (classes I–V), **PCSK9 gain-of-function** or **APOB**, with **additive dosage**; heterozygotes get early CAD, **homozygotes MI before 20**. Therapy: diet, **bile acid resins**, **statins** (↑ LDL receptors, but also ↑ PCSK9), combinations; homozygotes may need apheresis or liver transplant.',
  ],
  sections: [
    {
      id: 'traits',
      title: 'What multifactorial means',
      nodes: [
        {
          type: 'list',
          items: [
            'Multifactorial traits come from an interplay of **genetic factors (usually many genes)** and **environmental factors**: not just "polygenic."',
            '**Galton** ("regression to mediocrity"): very tall fathers tended to have sons shorter than themselves, very short fathers sons taller → **regression to the mean**, expected when a trait depends on many genes plus environment.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Height distribution if controlled by one gene with two alleles (3 classes), two genes (more classes), or many genes plus environment (smooth bell curve). GWAS find >700 height variants at >400 loci.', identify: ['A: single gene', 'B: two genes', 'C: many genes + environment → Gaussian'] },
        { type: 'slide', n: 5, caption: 'Even one major gene with small modulating effects from other genes and environment yields overlapping curves that approach a Gaussian distribution.', identify: ['AA, Aa, aa genotype curves overlapping', 'Combined distribution'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why adding genes produces a bell curve',
          text: 'Each additional gene with small, **additive** effects multiplies the number of possible genotype combinations. With many loci, most people inherit a mix of "tall" and "short" alleles and land near the middle, while extreme combinations are rare. Environmental variation then **blurs** the steps between genotype classes. That is the **central limit theorem** at work (beyond): many small independent contributions sum to a normal distribution.',
        },
        {
          type: 'table',
          title: 'Single-gene vs multifactorial inheritance (beyond lecture)',
          head: ['', 'Mendelian', 'Multifactorial'],
          rows: [
            ['Recurrence in siblings', 'Fixed fractions (25%, 50%)', 'Usually **2–5%**, empirically derived'],
            ['Effect of more affected relatives', 'None (risk fixed by genotype)', '**↑ risk**'],
            ['Second-degree relatives', 'Halves with each step', '**Falls much faster** than half'],
            ['Examples', 'CF, Huntington', 'Cleft lip/palate, pyloric stenosis, neural tube defects, congenital heart disease, club foot, hip dysplasia, CAD, diabetes'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'threshold',
      title: 'The liability threshold model and recurrence risk',
      nodes: [
        { type: 'svg', title: 'Liability, thresholds and relatives', svg: liabSvg },
        { type: 'slide', n: 8, caption: 'Liability distribution: below the threshold people are unaffected, above it affected; the threshold position can differ between males and females.', identify: ['Low end: few risk alleles/factors', 'High end: many', 'Threshold', 'Male vs female thresholds'] },
        {
          type: 'list',
          title: 'Why recurrence risk is hard to compute',
          items: [
            'Unknown **number of genes** involved.',
            'Unknown **parental genotypes**.',
            'Unknown **environmental factors** and their weight.',
            'General rule: "**bad luck in the past predicts bad luck in the future**." Risks come from **pedigree studies** and **twin studies** (empiric risks).',
          ],
        },
        {
          type: 'table',
          title: 'Factors that raise recurrence risk',
          head: ['Factor', 'Why (threshold logic)', 'Example'],
          rows: [
            ['**More affected relatives**', 'The family clearly carries more risk alleles/environment than assumed', 'VSD: **3%** with one affected sibling, **10%** with two'],
            ['**Closer relationship**', 'First-degree relatives share 50% of genes; risk falls steeply with distance', 'Cleft lip/palate: 0.04 (1st) → 0.007 (2nd) → 0.003 (3rd)'],
            ['**More severe proband**', 'A severe case sits further beyond the threshold', '**Bilateral** cleft lip > unilateral'],
            ['**Proband of the less commonly affected sex**', 'Needs more liability to cross the higher threshold', 'Pyloric stenosis (more in males): relatives of an affected **female** are at higher risk (beyond example)'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Recurrence risk falls quickly in more remote relatives; for a disease with prevalence f, first-degree risk ≈ √f (general rule only).', identify: ['Cleft lip/palate', 'Club foot', 'Congenital hip dislocation', 'First, second, third degree'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The √f rule',
          text: 'If prevalence is **f** (0–1), first-degree relatives\' risk ≈ **√f**. Example: cleft lip/palate f = 0.001 → √0.001 ≈ **0.03** (observed 0.04). It is a rough approximation that works for traits with moderate heritability.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'The sex effect, stated precisely',
          text: 'Slide 10 says recurrence risk is greater for siblings of a **female** proband. That is true when the disorder is **more common in males** (e.g., pyloric stenosis, cleft lip, autism); the rule is really "**proband of the less commonly affected sex → higher risk for relatives**" (the Carter effect). Within any family, the **more commonly affected sex** still has the higher individual risk. The textbook study question applies the same logic: if a trait is twice as common in **females**, an **affected father** carries more risk and **daughters** have the higher recurrence risk.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'twins',
      title: 'Twin studies, concordance and heritability',
      nodes: [
        { type: 'slide', n: 14, caption: 'Monozygotic vs dizygotic twins; chorion and amnion arrangements depend on when an MZ embryo splits, so uterine environments can differ.', identify: ['Identical (MZ): one zygote', 'Fraternal (DZ): two zygotes', 'Dichorionic, monochorionic-diamniotic, monoamniotic'] },
        {
          type: 'list',
          title: 'Rules of twin studies',
          items: [
            'Differences between **MZ** twins are attributed to **environment only**.',
            '**DZ** twins show the same environmental factors acting on **different gene combinations**.',
            'For traits determined **solely by genes**: MZ twins always concordant; DZ twins may or may not be.',
            'Use only **same-sex** DZ twins (MZ twins are always same-sex; opposite-sex pairs would add sex as a confounder).',
          ],
        },
        { type: 'slide', n: 16, caption: 'Concordance rates for MZ and DZ twins and heritability estimates for many traits (Medical Genetics Table 12.3).', identify: ['MZ vs DZ concordance', 'Heritability column', 'Values >1.0 flagged'] },
        {
          type: 'table',
          title: 'Working the formula: H = 2(C_MZ − C_DZ)',
          head: ['Trait', 'C_MZ', 'C_DZ', 'H', 'Interpretation'],
          rows: [
            ['Cleft lip/palate', '0.38', '0.08', '2(0.30) = **0.60**', 'Strong genetic component, but MZ discordance proves environment matters'],
            ['Club foot', '0.32', '0.03', '0.58', ''],
            ['Height', '0.94', '0.44', '**1.0**', 'Variation almost entirely genetic in that population'],
            ['Measles', '0.95', '0.87', '**0.16**', 'High concordance but low heritability: shared **exposure** drives it'],
            ['MI (males)', '0.39', '0.26', '0.26', 'Mostly environmental variation'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Heritability above 1.0 does not mean "environment matters a lot"',
          text: 'Slide 16 says H > 1 "suggests that environmental factors play a significant role along with genetic factors." Heritability is a **proportion** and cannot truly exceed 1. An estimate above 1 (C_MZ more than twice C_DZ, as for bipolar disorder or epilepsy in the table) means the simple model\'s assumptions are broken: usually **non-additive genetic effects** (dominance, gene–gene interaction/epistasis, which MZ twins share completely but DZ twins share far less than half), or MZ twins sharing **more environment** than DZ twins. If anything, an H > 1 estimate points to **gene interactions**, not a large environmental role. Large environmental effects show up as **low** H (e.g., measles 0.16).',
        },
        {
          type: 'list',
          title: 'Problems with twin studies',
          items: [
            'MZ twins may be treated more alike socially → **more shared environment** → inflated concordance.',
            '**Uterine environment** differs (one vs two amnions/chorions).',
            '**Somatic mutations** after splitting (**mosaicism**), often **CNVs**: in up to ~10% of MZ twins, involving up to 70% of cells. Example: MZ twins **discordant for Beckwith-Wiedemann syndrome** (an imprinting disorder).',
            '**Epigenetic patterns diverge with age** (DNA methylation and histone acetylation differ far more in 50-year-old than 3-year-old MZ twins).',
          ],
        },
        { type: 'slide', n: 18, caption: 'Epigenetic drift: MZ twin pairs at age 3 have nearly identical methylation patterns (yellow overlap), while pairs at age 50 differ substantially (red and green).', identify: ['3-year-old twins: mostly yellow (same)', '50-year-old twins: red/green (different)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Study question: MZ twins discordant for an AD disease',
          items: [
            '**Reduced penetrance** (e.g., environmental modifiers) in the unaffected twin.',
            'A **postzygotic somatic mutation** after the embryo split, present in only one twin.',
          ],
        },
      ],
    },
    {
      id: 'cad',
      title: 'Heart disease as a multifactorial disorder',
      nodes: [
        {
          type: 'list',
          items: [
            'Heart disease is the **leading cause of death worldwide**; its most common cause is **coronary artery disease**, and its root cause is **atherosclerosis**.',
            'Risk factors: **obesity, smoking, hypertension, elevated cholesterol, positive family history**.',
            'Family history: one or more affected **first-degree** relatives ≈ **2× risk**; higher if **more than one** relative, if the affected relative is **female**, or if onset was **early (<55)**.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Lipoprotein genes that contribute to coronary heart disease risk (Medical Genetics Table 12.6).', identify: ['Apolipoproteins (A, B, C, E, Lp(a))', 'LDL receptor', 'Lipoprotein lipase', 'CETP, LCAT'] },
        {
          type: 'list',
          title: 'Genetic effects on CAD',
          items: [
            '**Lipoprotein levels** are key: **LDLR** (heterozygous mutation **doubles LDL** → FH); **APOB** mutations in the receptor-binding region raise LDL up to 100%.',
            'Other genes in **lipoprotein synthesis and function**.',
            'Genes in **inflammatory pathways** that build plaques.',
          ],
        },
        {
          type: 'table',
          title: 'Familial hypercholesterolemia (FH)',
          head: ['Feature', 'Details'],
          rows: [
            ['Frequency', 'Called the **most common autosomal dominant** disease; **1 in 500** heterozygotes (lecture; newer population studies suggest ~1 in 200–250; beyond)'],
            ['Impact', '~**5% of MIs before age 60**'],
            ['Genes (all additive)', '**LDLR** (most common), **PCSK9** (gain of function), **APOB**'],
            ['Signs', 'Accelerated atherosclerosis; **xanthomas** in skin and **tendons**'],
            ['Heterozygote outcome', 'By 60: **75% of men** develop CAD and **50%** have a fatal MI; women **45%** and **15%**'],
            ['Homozygote outcome', '**MI before 20** (youngest reported at 18 months); most die **before 30** without aggressive treatment'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Additive effects of FH mutations: LDL rises from heterozygous LDLR-defective (mildest) through compound and double heterozygotes to homozygous LDLR-null (highest).', identify: ['Heterozygous defective → null', 'Double heterozygotes (LDLR + APOB/PCSK9)', 'Homozygous null: highest LDL'] },
        { type: 'slide', n: 26, caption: 'LDL-receptor mutation classes I–V along the receptor\'s life cycle: synthesis, ER-to-Golgi transport, LDL binding, clustering in coated pits, recycling.', identify: ['Class I: no synthesis', 'Class II: stuck in ER', 'Class III: no binding', 'Class IV: no internalization', 'Class V: no recycling'] },
        {
          type: 'table',
          title: 'LDL-receptor mutation classes',
          head: ['Class', 'Defect', 'Result'],
          rows: [
            ['**I: Null**', 'Receptor **not synthesized**', 'Heterozygotes have half the receptors; homozygotes none'],
            ['**II: Transport-defective**', '**ER → Golgi** transport impaired (misfolded)', 'Receptor never reaches surface (most common class; beyond)'],
            ['**III: Binding-defective**', 'Reaches surface but **cannot bind LDL**', ''],
            ['**IV: Internalization-defective**', 'Binds LDL but **does not cluster in coated pits**', 'Little LDL internalized'],
            ['**V: Recycling-defective**', 'Cannot **release LDL** in the endosome', 'Receptor degraded instead of recycling'],
          ],
        },
        {
          type: 'list',
          title: 'PCSK9 and APOB',
          items: [
            '**PCSK9**: liver-secreted protein (a serine protease family member) that binds the LDL receptor and sends it to **lysosomal destruction**. **Gain-of-function** → fewer receptors → FH and ↑ ischemic heart disease. **Loss-of-function** (more common) → ↓ LDL and ↓ heart disease risk.',
            '**Statins** raise LDL-receptor expression (good) but also **activate PCSK9 expression** (bad), which is why PCSK9 inhibitors add to statins.',
            '**ApoB-100** is the LDL particle\'s organizing protein and **LDL-receptor ligand**; mutations cut clearance and raise LDL **2–3×**; less common and **less severe** than LDLR mutations (apoE still clears remnants).',
          ],
        },
        {
          type: 'list',
          title: 'Therapies based on FH biology',
          items: [
            '**Diet** (less saturated fat), exercise, normal weight: only **modest** effect in FH heterozygotes, though population-wide lifestyle change helped cut age-adjusted CAD/stroke mortality ~60% since the 1950s.',
            '**Bile acid resins** (cholestyramine): more cholesterol converted to bile acids → lower plasma cholesterol, but the liver **compensates by making more cholesterol**, so the effect is modest alone.',
            'Combine with **statins** (block HMG-CoA reductase → stop that compensation). All together can bring heterozygotes **near normal**.',
            '**Homozygotes** (no functional receptors): liver transplantation, plasma exchange/LDL apheresis, drugs, with varying success.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Statins increase LDL receptors',
          text: 'Slide 30 says statins act by "reducing cholesterol synthesis and eventually reducing production of LDL receptors." It is the reverse: lowering hepatocyte cholesterol **activates SREBP-2**, which **increases LDL-receptor production**, and the extra receptors clear LDL from plasma. (Slide 27 of the same lecture states it correctly.) That is also why statins work poorly in **homozygous LDLR-null** FH: there are no receptors to up-regulate.',
        },
        {
          type: 'list',
          title: 'Other multifactorial conditions',
          items: [
            'Stroke, hypertension, diabetes mellitus, obesity.',
            'Cancers (breast, colorectal, prostate).',
            'Alzheimer disease, alcoholism, psychiatric disorders (schizophrenia, bipolar disorder, autism spectrum disorder).',
            'Even with little knowledge of the genetics, **modifying environmental factors** can greatly reduce morbidity and mortality.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In the liability threshold model, a person develops a multifactorial disease when:',
      choices: [
        { text: 'They inherit one specific dominant allele', why: 'Mendelian.' },
        { text: 'Their combined genetic and environmental liability exceeds a threshold', why: 'Correct.' },
        { text: 'Both parents are affected', why: 'Not required.' },
        { text: 'They are male', why: 'Thresholds may differ by sex, but sex alone does not decide.' },
        { text: 'They have a chromosomal abnormality', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Liability is normally distributed; disease is all-or-none.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The recurrence risk of VSD in a family rises from 3% to 10% when a second sibling is affected because:',
      choices: [
        { text: 'VSD is autosomal recessive', why: 'Not Mendelian.' },
        { text: 'Two affected siblings show the family carries more liability than first assumed', why: 'Correct.' },
        { text: 'The mother is older', why: 'Not the reason.' },
        { text: 'VSD is X-linked', why: 'No.' },
        { text: 'Risk always doubles with each child', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Bad luck in the past predicts bad luck in the future."',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A multifactorial disease has a population prevalence of 1 in 400 (f = 0.0025). Approximate risk to first-degree relatives?',
      choices: [
        { text: '0.25%', why: 'That is f.' },
        { text: '5%', why: 'Correct. √0.0025 = 0.05.' },
        { text: '25%', why: 'AR sibling risk.' },
        { text: '50%', why: 'AD.' },
        { text: '0.0006%', why: 'Squared.' },
      ],
      answer: 1,
      explanation: 'General rule only.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Recurrence risk for cleft lip is higher when the proband has:',
      choices: [
        { text: 'Unilateral cleft lip', why: 'Less severe.' },
        { text: 'Bilateral cleft lip and palate', why: 'Correct.' },
        { text: 'No family history', why: 'No.' },
        { text: 'A cousin with cleft lip only', why: 'Remote relative.' },
        { text: 'Normal palate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Severity reflects greater liability.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'For a trait determined entirely by genes, expected concordance rates are:',
      choices: [
        { text: 'MZ 0.5, DZ 0.5', why: 'No.' },
        { text: 'MZ 1.0, DZ 0.5', why: 'Correct.' },
        { text: 'MZ 1.0, DZ 1.0', why: 'Shared environment.' },
        { text: 'MZ 0.25, DZ 0.125', why: 'No.' },
        { text: 'MZ 0, DZ 0', why: 'Chance.' },
      ],
      answer: 1,
      explanation: 'DZ twins share ~half their alleles.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'MZ concordance is 0.40 and DZ concordance is 0.15. What is the heritability?',
      choices: [
        { text: '0.25', why: 'Forgot to double.' },
        { text: '0.50', why: 'Correct. 2(0.40 − 0.15).' },
        { text: '0.55', why: 'Sum.' },
        { text: '0.80', why: 'Doubled MZ.' },
        { text: '1.0', why: 'No.' },
      ],
      answer: 1,
      explanation: 'H = 2(C_MZ − C_DZ).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Measles has MZ concordance 0.95 and DZ 0.87 (H ≈ 0.16). What does this show?',
      choices: [
        { text: 'Measles is highly heritable', why: 'Low H.' },
        { text: 'High concordance can come from shared environment (exposure) rather than genes', why: 'Correct.' },
        { text: 'MZ twins are immune', why: 'No.' },
        { text: 'DZ twins share more genes', why: 'No.' },
        { text: 'Concordance proves genetic cause', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Compare MZ vs DZ, not concordance alone.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Why should only same-sex DZ twins be used in twin studies?',
      choices: [
        { text: 'MZ twins are always the same sex, so this removes sex as a confounder', why: 'Correct.' },
        { text: 'Opposite-sex twins share no genes', why: 'They share ~50%.' },
        { text: 'Opposite-sex twins are always MZ', why: 'Impossible.' },
        { text: 'Same-sex twins have identical epigenomes', why: 'No.' },
        { text: 'It is not necessary', why: 'It is recommended.' },
      ],
      answer: 0,
      explanation: 'Many multifactorial traits differ by sex.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which LDL-receptor mutation class produces receptors that bind LDL at the surface but fail to cluster in coated pits?',
      choices: [
        { text: 'Class I', why: 'Not made.' },
        { text: 'Class II', why: 'Stuck in ER.' },
        { text: 'Class III', why: 'No binding.' },
        { text: 'Class IV', why: 'Correct.' },
        { text: 'Class V', why: 'No recycling.' },
      ],
      answer: 3,
      explanation: 'Internalization-defective.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Loss-of-function variants in PCSK9 cause:',
      choices: [
        { text: 'Familial hypercholesterolemia', why: 'Gain of function does.' },
        { text: 'Lower LDL and lower heart disease risk', why: 'Correct.' },
        { text: 'Hypertriglyceridemia', why: 'No.' },
        { text: 'Low HDL', why: 'No.' },
        { text: 'Abetalipoproteinemia', why: 'MTP.' },
      ],
      answer: 1,
      explanation: 'More LDL receptors survive.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which family history feature most increases a patient\'s CAD risk?',
      choices: [
        { text: 'A grandfather with MI at 80', why: 'Remote and late.' },
        { text: 'A mother with MI at 48 and a brother with MI at 50', why: 'Correct. Multiple, early, female.' },
        { text: 'A cousin with high cholesterol', why: 'Remote.' },
        { text: 'An uncle with hypertension', why: 'Weaker.' },
        { text: 'No family history', why: 'Baseline.' },
      ],
      answer: 1,
      explanation: 'More relatives, female relative, early onset.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A statin plus a bile acid resin lowers LDL more than a resin alone because the statin:',
      choices: [
        { text: 'Blocks the compensatory rise in hepatic cholesterol synthesis', why: 'Correct.' },
        { text: 'Binds more bile acids', why: 'No.' },
        { text: 'Inhibits PCSK9', why: 'Raises PCSK9.' },
        { text: 'Destroys LDL receptors', why: 'Raises them.' },
        { text: 'Activates LPL', why: 'Fibrates.' },
      ],
      answer: 0,
      explanation: 'Both maximize SREBP-driven LDL receptors.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'Pyloric stenosis is about 5 times more common in boys. A couple\'s first child, a girl, had pyloric stenosis. Compared with a family whose affected child was a boy, the recurrence risk for their future children is:',
      choices: [
        { text: 'Lower, because girls are rarely affected', why: 'Backwards.' },
        { text: 'Higher, because an affected girl indicates greater familial liability', why: 'Correct.' },
        { text: 'The same, because it is autosomal dominant', why: 'Multifactorial.' },
        { text: 'Zero', why: 'No.' },
        { text: '25%', why: 'Not Mendelian.' },
      ],
      answer: 1,
      explanation: 'Carter effect; sons still at higher risk than daughters.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'MZ twins are discordant for an autosomal dominant disorder confirmed by gene testing in the affected twin. Which explanation is most consistent with genetic principles?',
      choices: [
        { text: 'The twins are actually DZ', why: 'Possible but not the principle tested.' },
        { text: 'Reduced penetrance or a postzygotic somatic mutation in one twin', why: 'Correct.' },
        { text: 'AD traits cannot be discordant in MZ twins', why: 'They can.' },
        { text: 'X-inactivation in a male', why: 'No.' },
        { text: 'Meiotic nondisjunction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Textbook study question.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 38-year-old man with LDL 290 mg/dL, Achilles xanthomas and a father with MI at 44 asks about his children\'s risk. What is the inheritance and chance each child inherits his mutation?',
      choices: [
        { text: 'Autosomal recessive; 25%', why: 'FH is AD.' },
        { text: 'Autosomal dominant; 50%', why: 'Correct.' },
        { text: 'X-linked; 100% of daughters', why: 'No.' },
        { text: 'Multifactorial; √f', why: 'FH is monogenic.' },
        { text: 'Mitochondrial; all children', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cascade screening of first-degree relatives is recommended.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 9-year-old with cutaneous xanthomas and LDL 780 mg/dL had a coronary event. Both parents have LDL ~300. Atorvastatin barely changes his LDL. Why?',
      choices: [
        { text: 'He has two null LDLR alleles, so there are no receptors for the statin to up-regulate', why: 'Correct. Homozygous FH.' },
        { text: 'He is not taking it', why: 'Possible, but the mechanism is the point.' },
        { text: 'Statins only lower TAG', why: 'No.' },
        { text: 'He has PCSK9 loss of function', why: 'Would lower LDL.' },
        { text: 'He has apoE2/E2', why: 'Type III.' },
      ],
      answer: 0,
      explanation: 'Apheresis, receptor-independent drugs, or liver transplant.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A heritability estimate for a psychiatric disorder comes out at 1.2 (C_MZ 0.79, C_DZ 0.19). What is the best interpretation?',
      choices: [
        { text: 'Environment explains most of the variation', why: 'That would give low H.' },
        { text: 'The additive model is violated, e.g., by gene–gene interaction or more shared environment in MZ twins', why: 'Correct.' },
        { text: '120% of variation is genetic', why: 'Impossible.' },
        { text: 'DZ twins share more genes than MZ twins', why: 'No.' },
        { text: 'The disorder is Mendelian dominant', why: 'Would give DZ ≈ 0.5.' },
      ],
      answer: 1,
      explanation: 'H is a proportion; >1 means an assumption failed.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A couple has one child with isolated cleft lip and palate (population prevalence 1/1000). Neither parent is affected. What is the best estimate of recurrence risk for their next child?',
      choices: [
        { text: '0.1%', why: 'Population risk.' },
        { text: '~3–4%', why: 'Correct. √f ≈ 0.03; empiric 0.04.' },
        { text: '25%', why: 'AR.' },
        { text: '50%', why: 'AD.' },
        { text: '100%', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Higher if another relative is affected or the cleft is bilateral.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'Two MZ twins had nearly identical DNA methylation profiles at age 3, but at 55 one has type 2 diabetes and the other does not; their profiles now differ widely. What does this illustrate?',
      choices: [
        { text: 'Epigenetic drift with age and differing environments', why: 'Correct.' },
        { text: 'They were DZ twins', why: 'No.' },
        { text: 'Diabetes is purely genetic', why: 'No.' },
        { text: 'Meiotic nondisjunction', why: 'No.' },
        { text: 'Mitochondrial heteroplasmy only', why: 'Not the point.' },
      ],
      answer: 0,
      explanation: 'A limitation of twin studies and a mechanism of discordance.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old heterozygous FH patient on a high-intensity statin and ezetimibe still has LDL 150 mg/dL. Why is adding a PCSK9 inhibitor mechanistically sensible?',
      choices: [
        { text: 'Statins raise PCSK9, which degrades the extra LDL receptors; blocking PCSK9 lets them recycle', why: 'Correct.' },
        { text: 'PCSK9 inhibitors block HMG-CoA reductase', why: 'No.' },
        { text: 'PCSK9 inhibitors raise HDL mainly', why: 'No.' },
        { text: 'PCSK9 inhibitors replace the missing LDLR gene', why: 'No.' },
        { text: 'It is not sensible', why: 'It is standard.' },
      ],
      answer: 0,
      explanation: 'Heterozygotes still have one working LDLR allele.',
      omm: false,
    },
  ],
}
