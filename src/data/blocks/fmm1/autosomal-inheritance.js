// Source: FMM1/Genetics.zip › Autosomal Inheritance - Roark.pptx — Everett Roark, PhD (36 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 14, 15, 36) intentionally not reproduced. Pedigrees drawn here.

// ---- pedigree drawing helpers (standard symbols) ----
function sym(id, kind, x, y, o = {}) {
  const fill = o.aff ? 'var(--ink)' : 'var(--paper)'
  let s = kind === 'm'
    ? `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
    : `<circle cx="${x}" cy="${y}" r="14" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
  if (o.car) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ink)"/>`
  if (o.q) s += `<text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:var(--c1);font-size:12px;font-weight:700">?</text>`
  if (o.pro) s += `<line x1="${x - 38}" y1="${y + 30}" x2="${x - 19}" y2="${y + 13}" stroke="var(--c1)" stroke-width="2" marker-end="url(#${id}-a)"/>`
  if (o.label) s += `<text x="${x}" y="${y + 30}" text-anchor="middle" style="fill:var(--muted);font-size:10.5px">${o.label}</text>`
  return s
}
const mate = (x1, x2, y, dbl) =>
  dbl
    ? `<line x1="${x1 + 14}" y1="${y - 2.5}" x2="${x2 - 14}" y2="${y - 2.5}" stroke="var(--ink)" stroke-width="1.3"/><line x1="${x1 + 14}" y1="${y + 2.5}" x2="${x2 - 14}" y2="${y + 2.5}" stroke="var(--ink)" stroke-width="1.3"/>`
    : `<line x1="${x1 + 14}" y1="${y}" x2="${x2 - 14}" y2="${y}" stroke="var(--ink)" stroke-width="1.3"/>`
function kids(px, py, sy, xs, cy) {
  let s = `<line x1="${px}" y1="${py}" x2="${px}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  s += `<line x1="${Math.min(px, ...xs)}" y1="${sy}" x2="${Math.max(px, ...xs)}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  for (const x of xs) s += `<line x1="${x}" y1="${sy}" x2="${x}" y2="${cy - 14}" stroke="var(--ink)" stroke-width="1.3"/>`
  return s
}
const gen = (y, n) => `<text x="22" y="${y + 4}" style="fill:var(--muted);font-size:12px;font-weight:700">${n}</text>`
const head = (id, title, aria, h = 270) => `
<svg viewBox="0 0 680 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">
<defs><marker id="${id}-a" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--c1)"/></marker></defs>
<text x="300" y="18" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">${title}</text>`
const note = (x, y, lines) => lines.map((l, i) => `<text x="${x}" y="${y + i * 14}" style="fill:var(--muted);font-size:10.5px">${l}</text>`).join('')

const adPed = head('ad', 'Autosomal dominant: every generation, male-to-male transmission', 'Autosomal dominant pedigree: affected grandfather and unaffected grandmother; two of their three children affected (a son and a daughter); the affected son has an affected son (male-to-male transmission) and an unaffected daughter; the affected daughter has an affected daughter and an unaffected son; unaffected child has only unaffected children') +
  gen(50, 'I') + gen(130, 'II') + gen(215, 'III') +
  sym('ad', 'm', 220, 50, { aff: true }) + sym('ad', 'f', 300, 50) + mate(220, 300, 50) +
  kids(260, 50, 92, [110, 260, 410], 130) +
  sym('ad', 'm', 110, 130, { aff: true }) + sym('ad', 'f', 180, 130) + mate(110, 180, 130) +
  sym('ad', 'f', 260, 130) +
  sym('ad', 'f', 410, 130, { aff: true }) + sym('ad', 'm', 480, 130) + mate(410, 480, 130) +
  kids(145, 130, 175, [110, 180], 215) +
  sym('ad', 'm', 110, 215, { aff: true, label: 'son: father → son' }) + sym('ad', 'f', 180, 215) +
  kids(445, 130, 175, [410, 480], 215) +
  sym('ad', 'f', 410, 215, { aff: true }) + sym('ad', 'm', 480, 215) +
  note(540, 60, ['• each child of an', '  affected parent: 50%', '• males = females', '• father → son occurs', '  (rules out X-linked)', '• unaffected → 0 risk*', '  *barring new mutation,', '  reduced penetrance,', '  germline mosaicism']) + `</svg>`

const arPed = head('ar', 'Autosomal recessive: carrier parents, affected sibs, skipped generations', 'Autosomal recessive pedigree: generation I unaffected; in generation II two carriers (each with one carrier parent) have four children: one daughter and one son are affected and two are unaffected; the unaffected siblings each have a 2/3 chance of being carriers') +
  gen(50, 'I') + gen(130, 'II') + gen(215, 'III') +
  sym('ar', 'm', 120, 50) + sym('ar', 'f', 190, 50, { car: true }) + mate(120, 190, 50) +
  sym('ar', 'm', 330, 50, { car: true }) + sym('ar', 'f', 400, 50) + mate(330, 400, 50) +
  kids(155, 50, 92, [190], 130) + kids(365, 50, 92, [330], 130) +
  sym('ar', 'm', 190, 130, { car: true, label: 'carrier' }) + sym('ar', 'f', 330, 130, { car: true, label: 'carrier' }) + mate(190, 330, 130) +
  kids(260, 130, 175, [170, 230, 290, 350], 215) +
  sym('ar', 'f', 170, 215, { aff: true, pro: true }) + sym('ar', 'm', 230, 215, { label: '2/3 carrier' }) + sym('ar', 'f', 290, 215, { label: '2/3' }) + sym('ar', 'm', 350, 215, { aff: true }) +
  note(470, 60, ['• affected child of 2 carriers', '  (parents usually normal)', '• two carriers: 25% affected,', '  50% carrier, 25% AA', '• unaffected sib: 2/3 carrier', '• carrier × affected: 50%', '  ("quasidominant")', '• consanguinity raises risk', '• males = females']) + `</svg>`

export default {
  summary: [
    '**Mendel\'s principles:** **segregation** (two alleles separate equally into gametes; Aa × Aa → **3:1** phenotypes, 1:2:1 genotypes) and **independent assortment** (unlinked loci assort independently → 9:3:3:1). Pedigrees trace a trait from the **proband** (the affected person who brings the family to attention) to estimate **recurrence risk**.',
    '**Autosomal dominant:** one allele causes disease; affected people are usually heterozygotes; seen in **every generation**; males and females equally affected and both transmit, including **father → son**; each child of an affected parent has **50%** risk. Products are often **structural/non-enzymatic** proteins (FA list: achondroplasia, ADPKD, FAP, familial hypercholesterolemia, HHT, hereditary spherocytosis, Huntington, Li-Fraumeni, Marfan, MEN, myotonic dystrophy, NF1/NF2, tuberous sclerosis, VHL).',
    '**Autosomal recessive:** affected children usually have two **unaffected carrier** parents; often **skips generations**; equal sex ratio; **consanguinity** raises risk; products are usually **enzymes**. Two carriers: **25%** affected; carrier × affected: **50%** ("quasidominant"); an **unaffected sibling** of an affected person has a **2/3** chance of being a carrier.',
    '**Why real pedigrees break the rules:** **de novo mutation** (sibs not at increased risk), **germline mosaicism** (two affected children of unaffected parents; mimics AR), **reduced penetrance** (genotype without phenotype: retinoblastoma ~90%, BRCA), **age-dependent penetrance** (Huntington), **variable expressivity** (NF1), **allelic heterogeneity** (many β-globin mutations), **locus heterogeneity** (ADPKD: PKD1/PKD2; OI: COL1A1/COL1A2) and **pleiotropy** (Marfan).',
    '**Dominance isn\'t absolute:** homozygotes for dominant disease alleles are usually more severe (homozygous achondroplasia, homozygous FH), and recessive **carriers** can be detected biochemically (half-normal enzyme activity) if you know where to look.',
  ],
  sections: [
    {
      id: 'mendel',
      title: 'Mendelian principles and pedigree basics',
      nodes: [
        {
          type: 'table',
          head: ['Concept', 'Meaning'],
          rows: [
            ['**Genotype** vs **phenotype**', 'The alleles a person carries vs the observable trait'],
            ['**Dominant** vs **recessive**', 'Expressed with one copy vs only with two copies'],
            ['**Principle of segregation**', 'Alleles of a gene separate equally into gametes → predictable ratios; **Aa × Aa → 3:1** phenotype (1 AA : 2 Aa : 1 aa)'],
            ['**Principle of independent assortment**', 'Genes at different loci are transmitted independently → **9:3:3:1** for two traits, **only if unlinked** (different chromosomes or far apart; see Linkage lecture)'],
            ['**Proband** (propositus, index case)', 'The affected person through whom the family comes to attention; marked with an **arrow**'],
            ['**Recurrence risk**', 'The probability that a relative (usually a future child) will be affected: the usual goal of pedigree analysis'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Proband ≠ "first person with the disease"',
          text: 'Slide 8 defines the proband as the first person in the family in whom the disease is observed. More precisely, the proband is the **affected individual through whom the family is ascertained** (the one who presents to the geneticist). Older relatives may have had the disease first.',
        },
        { type: 'slide', n: 9, caption: 'Pedigree symbols you should know.', identify: ['Male square, female circle, unknown sex diamond', 'Affected (filled), carrier (dot or half-filled)', 'Mating line; consanguinity (double line)', 'Deceased (slash)', 'Proband (arrow)', 'Twins (monozygotic vs dizygotic)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Probability toolkit for pedigree problems (beyond lecture)',
          items: [
            '**Multiply** for independent events that must all happen ("AND"): risk both parents pass a = ½ × ½ = ¼.',
            '**Add** for mutually exclusive alternatives ("OR").',
            '**Condition on what you know:** an unaffected child of two carriers cannot be aa, so remove that square → 2 of 3 remaining are Aa (**2/3**).',
            'For a couple\'s risk of an affected child: P(parent 1 carrier) × P(parent 2 carrier) × ¼.',
            'Each pregnancy is **independent**: having one affected child doesn\'t change the next child\'s 25%.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ad',
      title: 'Autosomal dominant inheritance',
      nodes: [
        { type: 'svg', title: 'Autosomal dominant pedigree', svg: adPed },
        { type: 'slide', n: 11, caption: 'Autosomal dominant pedigree clues.', identify: ['Every generation affected', 'Male-to-male transmission', 'Aa × aa → 50% affected'] },
        {
          type: 'list',
          title: 'AD clues (lecture)',
          items: [
            'Only one disease allele needed; **no carrier state**; most affected people are **heterozygotes**.',
            'Usually seen in **every generation** (vertical transmission).',
            'Males and females affected equally and **both transmit**.',
            'If one parent is affected, each child has a **50%** risk.',
            'Gene product is usually a **non-enzymatic** (structural, receptor or regulatory) protein.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Unaffected parents → zero risk" has exceptions',
          text: 'Slide 11 says that if neither parent is affected, the children have **ZERO** chance of being affected. That holds only if the disease is fully penetrant and nothing else is going on. The lecture\'s own later slides give the exceptions: a **de novo mutation** in the child (e.g., ~80% of **achondroplasia** cases, strongly associated with **advanced paternal age**), **germline mosaicism** in a parent, **reduced penetrance** (an unaffected parent may carry the allele), and **misattributed paternity**. Board questions about an AD disorder in a child of unaffected parents are almost always testing one of these.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why dominant diseases usually involve structural proteins',
          text: 'Most enzymes work fine at **50%** activity (the catalytic reserve is large), so losing one copy of an enzyme gene is usually silent, which makes enzyme deficiencies **recessive**. Structural and regulatory proteins are dosage-sensitive: half the amount isn\'t enough (**haploinsufficiency**: FH LDL receptor), or the mutant protein poisons the normal one (**dominant negative**: a faulty collagen or fibrillin chain wrecks the whole fiber, as in OI and Marfan), or the mutant gains a new function (**gain of function**: achondroplasia FGFR3, Huntington).',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Autosomal dominant diseases to know (First Aid list)',
          head: ['Disease', 'Gene / chromosome (beyond)', 'Key feature (beyond)'],
          rows: [
            ['**Achondroplasia**', 'FGFR3 (gain), chr 4', 'Short limbs, normal trunk; de novo, paternal age'],
            ['**ADPKD**', 'PKD1 (chr 16) > PKD2 (chr 4)', 'Bilateral renal cysts, berry aneurysms, liver cysts'],
            ['**Familial adenomatous polyposis**', 'APC, chr 5', 'Hundreds of colon polyps → cancer'],
            ['**Familial hypercholesterolemia**', 'LDLR (chr 19), APOB, PCSK9', 'Tendon xanthomas, early MI'],
            ['**Hereditary hemorrhagic telangiectasia**', 'ENG, ACVRL1', 'Telangiectasias, epistaxis, AVMs'],
            ['**Hereditary spherocytosis**', 'Ankyrin, spectrin, band 3', 'Spherocytes, ↑ MCHC, splenomegaly'],
            ['**Huntington disease**', 'HTT CAG repeat, chr 4', 'Chorea, dementia, caudate atrophy; anticipation (paternal)'],
            ['**Li-Fraumeni**', 'TP53, chr 17', 'SBLA cancers (sarcoma, breast, leukemia, adrenal)'],
            ['**Marfan syndrome**', 'FBN1, chr 15', 'Tall, lens up and out, aortic root dilation'],
            ['**MEN 1 / 2A / 2B**', 'MEN1 / RET', 'Endocrine tumors'],
            ['**Myotonic dystrophy**', 'DMPK CTG repeat, chr 19', 'Myotonia, cataracts, frontal balding; anticipation (maternal)'],
            ['**NF1**', 'Neurofibromin, chr 17', 'Café-au-lait, neurofibromas, Lisch nodules'],
            ['**NF2**', 'Merlin, chr 22', 'Bilateral vestibular schwannomas'],
            ['**Tuberous sclerosis**', 'TSC1/TSC2', 'Ash-leaf spots, angiofibromas, seizures, cardiac rhabdomyoma'],
            ['**Von Hippel-Lindau**', 'VHL, chr 3', 'Hemangioblastomas, bilateral RCC, pheo'],
          ],
        },
      ],
    },
    {
      id: 'ar',
      title: 'Autosomal recessive inheritance',
      nodes: [
        { type: 'svg', title: 'Autosomal recessive pedigree', svg: arPed },
        { type: 'slide', n: 13, caption: 'Autosomal recessive pedigree clues.', identify: ['Unaffected carrier parents', 'Skipped generations', 'Aa × Aa → 25% aa'] },
        {
          type: 'list',
          title: 'AR clues (lecture)',
          items: [
            'Affected people usually have **two unaffected (carrier) parents**.',
            'Usually **skips** one or more generations (horizontal pattern: sibs affected).',
            'Males and females equally affected.',
            'Recurrence: two carriers → **25%**; carrier × affected → **50%** ("**quasidominant**": looks dominant in that family).',
            '**Consanguinity** is more often implicated (relatives share rare alleles).',
            'Typically **rare** diseases with a surprisingly **high carrier frequency**; products are usually **enzymes**.',
          ],
        },
        {
          type: 'table',
          title: 'Autosomal recessive diseases to know (mnemonic: "Oh please! Can students who score high grades tell me features of the kidney disorder ARPKD?")',
          head: ['Disease', 'Key feature (beyond lecture)'],
          rows: [
            ['**O**culocutaneous albinism', 'Tyrosinase deficiency; skin cancer risk'],
            ['**P**henylketonuria', 'Phenylalanine hydroxylase; musty odor, intellectual disability if untreated'],
            ['**C**ystic fibrosis', 'CFTR ΔF508, chr 7; most common lethal AR in White populations'],
            ['**S**ickle cell disease', 'HbS (Glu → Val); high carrier frequency in African ancestry (malaria protection)'],
            ['**W**ilson disease', 'ATP7B copper transport; liver + basal ganglia, Kayser-Fleischer rings'],
            ['**S**phingolipidoses (**except Fabry**, X-linked)', 'Tay-Sachs, Gaucher, Niemann-Pick, Krabbe, MLD'],
            ['**H**emochromatosis', 'HFE C282Y; iron overload'],
            ['**G**lycogen storage diseases', 'von Gierke, Pompe, Cori, McArdle'],
            ['**T**halassemias', 'α (deletions), β (point mutations)'],
            ['**M**ucopolysaccharidoses (**except Hunter**, X-linked)', 'Hurler'],
            ['**F**riedreich ataxia', 'GAA repeat, frataxin; ataxia, HCM, diabetes'],
            ['**K**artagener syndrome', 'Dynein arm defect; situs inversus, infertility'],
            ['**ARPKD**', 'Infantile; Potter sequence, congenital hepatic fibrosis'],
          ],
        },
      ],
    },
    {
      id: 'problems',
      title: 'Worked problems from the lecture',
      nodes: [
        {
          type: 'callout',
          variant: 'boards',
          title: 'Question 1: albinism',
          items: [
            'Mother is albino (**aa**). Father is normally pigmented, but **his father was albino**, so he must have received an a from his father: he is **Aa** (an obligate carrier).',
            'aa × Aa → ½ Aa (pigmented), ½ aa (albino). **Answer: 50%**: the "quasidominant" pattern.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Question 2 (AD): an affected person with an unaffected parent is heterozygous, Aa.', identify: ['Individual II-2', 'Answer: Aa'] },
        { type: 'slide', n: 22, caption: 'Question 3 (AR): the daughter of an affected father must have received his a allele: 100% carrier.', identify: ['Affected father I-1', 'Obligate carrier II-1', 'Answer: 100%'] },
        { type: 'slide', n: 24, caption: 'Question 4 (AR): an unaffected sibling of an affected child of two carriers has a 2/3 chance of being a carrier.', identify: ['Carrier parents II-3 and II-4', 'Affected sibs III-3, III-4', 'III-1: unaffected → 2/3 carrier'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why it\'s 2/3, not 1/2',
          text: 'Two carriers have four equally likely outcomes: AA, Aa, aA, aa. We already know III-1 is **unaffected**, so the aa square is impossible for him. Of the **three** remaining equally likely possibilities, **two** are carriers → **2/3**. Forgetting to remove the aa box gives the common wrong answer of 1/2.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Classic extension: risk for the next generation',
          text: 'If III-1 (2/3 carrier) has a child with a woman from the general population whose carrier risk is 1/25 (e.g., CF in a White population), the risk their child is affected = **2/3 × 1/25 × 1/4 = 1/150**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'modifiers',
      title: 'Factors that change expression and inheritance patterns',
      nodes: [
        {
          type: 'p',
          text: 'Mendel assumed **complete dominance**: the dominant allele completely masks the recessive one. Real disease genes don\'t always behave that way: homozygotes for dominant disease alleles are typically **more severe** than heterozygotes, and recessive carriers can usually be detected at some level (enzyme assays, tissues). The factors below explain most "weird" pedigrees.',
        },
        {
          type: 'table',
          head: ['Factor', 'Definition', 'Pedigree consequence / example'],
          rows: [
            ['**1. De novo mutation**', 'New mutation in the egg or sperm', 'Disease appears without family history; **siblings not at increased risk**, but the affected person\'s children are (e.g., 50% for AD). Achondroplasia, NF1'],
            ['**2. Germline (gonadal) mosaicism**', 'A mutation in some germ cells of an unaffected parent (not in somatic cells)', '**Two or more affected children** of unaffected parents for an AD/XL disease; mimics AR. Osteogenesis imperfecta type II, Duchenne. Recurrence risk is real (a few %)'],
            ['**3. Reduced penetrance**', '% of people with the genotype who show the phenotype is < 100%', '**Skipped generation in an AD pedigree**; unaffected obligate carriers transmit. **Retinoblastoma** (~90%), **BRCA1/2**'],
            ['**4. Age-dependent penetrance**', 'Onset delayed, often into adulthood', '**Huntington disease** (onset usually after 30); a long delay past reproductive age keeps the allele common. More CAG repeats → earlier onset; earlier when inherited from the **father**'],
            ['**5. Variable expressivity**', 'Same genotype, different **severity**', 'Mild parent, severe child (or vice versa): **NF1**, Marfan, tuberous sclerosis. Due to environment, modifier genes, allelic heterogeneity'],
            ['**6. Locus heterogeneity**', 'Same phenotype from mutations at **different genes**', '**ADPKD** (PKD1, PKD2), **osteogenesis imperfecta** (COL1A1, COL1A2; type I collagen needs both chains), albinism, retinitis pigmentosa'],
            ['**Allelic heterogeneity**', '**Different mutations in the same gene**', '**β-thalassemia**: hundreds of point mutations (splicing, missense, nonsense) in β-globin; CF'],
            ['**7. Pleiotropy**', 'One gene, **multiple** seemingly unrelated effects', '**Marfan**: ocular (lens dislocation), skeletal (arachnodactyly), cardiovascular (aortic root); PKU'],
          ],
        },
        { type: 'slide', n: 28, caption: 'Germline mosaicism: two affected children of unaffected parents.', identify: ['Unaffected parent with mutant gametes', 'Two affected offspring'] },
        { type: 'slide', n: 30, caption: 'Reduced penetrance in retinoblastoma: an unaffected obligate carrier.', identify: ['Unaffected obligate carrier (arrow)', 'Affected relatives above and below'] },
        { type: 'slide', n: 33, caption: 'Allelic heterogeneity: many different point mutations in the β-globin gene cause β-thalassemia.', identify: ['Defective RNA processing mutations (red)', 'Missense and nonsense mutations (blue)'] },
        { type: 'slide', n: 35, caption: 'Locus heterogeneity in osteogenesis imperfecta: type I collagen needs two α1 chains (COL1A1, chr 17) and one α2 chain (COL1A2, chr 7).', identify: ['COL1A1 (chr 17)', 'COL1A2 (chr 7)', 'Triple helix'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Penetrance vs expressivity',
          items: [
            '**Penetrance = "Is it there?"** (all-or-none, measured across a population: 90% of carriers show it).',
            '**Expressivity = "How much?"** (severity varies among those who show it).',
            'A trait can have both: retinoblastoma has reduced penetrance; NF1 is fully penetrant but wildly variable.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Two heterozygotes (Aa × Aa) for an autosomal trait have children. What is the expected phenotypic ratio if A is completely dominant?',
      choices: [
        { text: '1:1', why: 'Aa × aa (test cross).' },
        { text: '3:1', why: 'Correct.' },
        { text: '1:2:1', why: 'That is the genotypic ratio.' },
        { text: '9:3:3:1', why: 'Two unlinked loci.' },
        { text: 'All dominant phenotype', why: 'AA × any.' },
      ],
      answer: 1,
      explanation: 'Segregation: ¼ AA, ½ Aa, ¼ aa → 3 dominant : 1 recessive.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which pedigree finding rules out X-linked inheritance and supports autosomal dominant inheritance?',
      choices: [
        { text: 'More affected males than females', why: 'Favors X-linked.' },
        { text: 'Male-to-male transmission', why: 'Correct.' },
        { text: 'Affected children of unaffected parents', why: 'Favors AR.' },
        { text: 'Consanguinity', why: 'Favors AR.' },
        { text: 'Only maternal transmission', why: 'Mitochondrial.' },
      ],
      answer: 1,
      explanation: 'Fathers give sons their Y, not X → father-to-son transmission excludes X-linkage.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'An unaffected woman\'s brother has cystic fibrosis; her parents are unaffected. What is the probability that she is a carrier?',
      choices: [
        { text: '1/4', why: 'The chance of an affected child for two carriers.' },
        { text: '1/2', why: 'Forgets that she is known to be unaffected.' },
        { text: '2/3', why: 'Correct.' },
        { text: '3/4', why: 'Includes AA incorrectly.' },
        { text: '1', why: 'She isn\'t an obligate carrier.' },
      ],
      answer: 2,
      explanation: 'Parents are obligate carriers; remove aa → Aa in 2 of the 3 remaining outcomes.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A carrier of an autosomal recessive disease has children with an affected partner. What fraction of children will be affected?',
      choices: [
        { text: '0', why: 'aa partner always passes a.' },
        { text: '1/4', why: 'Two carriers.' },
        { text: '1/2', why: 'Correct.' },
        { text: '3/4', why: 'Not possible here.' },
        { text: '1', why: 'Only if both are affected.' },
      ],
      answer: 2,
      explanation: 'Aa × aa → ½ aa ("quasidominant" pattern).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which disease is inherited in an autosomal recessive pattern?',
      choices: [
        { text: 'Marfan syndrome', why: 'AD.' },
        { text: 'Huntington disease', why: 'AD.' },
        { text: 'Wilson disease', why: 'Correct.' },
        { text: 'Neurofibromatosis type 1', why: 'AD.' },
        { text: 'Familial hypercholesterolemia', why: 'AD.' },
      ],
      answer: 2,
      explanation: 'Wilson (ATP7B) is on the AR list; the others are AD.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which of these is an exception to the rule that sphingolipidoses are autosomal recessive?',
      choices: [
        { text: 'Tay-Sachs disease', why: 'AR.' },
        { text: 'Gaucher disease', why: 'AR.' },
        { text: 'Fabry disease', why: 'Correct. X-linked recessive.' },
        { text: 'Niemann-Pick disease', why: 'AR.' },
        { text: 'Krabbe disease', why: 'AR.' },
      ],
      answer: 2,
      explanation: 'Fabry (α-galactosidase A) and Hunter (MPS II) are the X-linked exceptions.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Reduced penetrance means that:',
      choices: [
        { text: 'Severity varies among affected people', why: 'Variable expressivity.' },
        { text: 'Some people with the disease genotype show no phenotype', why: 'Correct.' },
        { text: 'One gene affects several organs', why: 'Pleiotropy.' },
        { text: 'Different genes cause the same disease', why: 'Locus heterogeneity.' },
        { text: 'The disease appears earlier each generation', why: 'Anticipation.' },
      ],
      answer: 1,
      explanation: 'E.g., 10% of obligate retinoblastoma carriers are unaffected → 90% penetrance.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Osteogenesis imperfecta can be caused by mutations in COL1A1 or COL1A2. This is an example of:',
      choices: [
        { text: 'Allelic heterogeneity', why: 'Different mutations in ONE gene.' },
        { text: 'Locus heterogeneity', why: 'Correct.' },
        { text: 'Pleiotropy', why: 'One gene, many effects.' },
        { text: 'Germline mosaicism', why: 'Mutation restricted to gametes.' },
        { text: 'Anticipation', why: 'Worsening across generations.' },
      ],
      answer: 1,
      explanation: 'Same phenotype, different loci (also ADPKD: PKD1/PKD2).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Hundreds of different point mutations in the β-globin gene cause β-thalassemia. This is:',
      choices: [
        { text: 'Locus heterogeneity', why: 'Different genes.' },
        { text: 'Allelic heterogeneity', why: 'Correct.' },
        { text: 'Pleiotropy', why: 'Multiple effects.' },
        { text: 'Variable penetrance', why: 'Not the concept.' },
        { text: 'Uniparental disomy', why: 'Not the concept.' },
      ],
      answer: 1,
      explanation: 'Many alleles at one locus; also explains variable severity (β⁰ vs β⁺).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Marfan syndrome affects the eye, skeleton and aorta through a single gene defect. This illustrates:',
      choices: [
        { text: 'Pleiotropy', why: 'Correct.' },
        { text: 'Locus heterogeneity', why: 'Different genes.' },
        { text: 'Incomplete dominance', why: 'Not the concept.' },
        { text: 'Germline mosaicism', why: 'Not the concept.' },
        { text: 'Reduced penetrance', why: 'Not the concept.' },
      ],
      answer: 0,
      explanation: 'FBN1 is in many tissues → many effects.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Huntington disease usually begins after age 30, so many carriers have children before symptoms appear. This is called:',
      choices: [
        { text: 'Variable expressivity', why: 'Severity.' },
        { text: 'Age-dependent penetrance', why: 'Correct.' },
        { text: 'Locus heterogeneity', why: 'Different genes.' },
        { text: 'Germline mosaicism', why: 'Not the concept.' },
        { text: 'Imprinting', why: 'Parent-of-origin expression.' },
      ],
      answer: 1,
      explanation: 'Delayed onset keeps the allele in the population; more CAG repeats → earlier onset.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Autosomal recessive diseases most often involve mutations in genes encoding:',
      choices: [
        { text: 'Structural proteins', why: 'Typical of AD.' },
        { text: 'Enzymes', why: 'Correct.' },
        { text: 'Receptors only', why: 'Often AD (LDLR).' },
        { text: 'Transcription factors only', why: 'Often AD haploinsufficiency.' },
        { text: 'Ribosomal RNAs', why: 'Not the pattern.' },
      ],
      answer: 1,
      explanation: '50% enzyme activity is usually enough → heterozygotes are healthy.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 30-year-old man with short limbs, a large head and lumbar lordosis has achondroplasia. His parents are of average height, as are his two siblings. His father was 52 at his conception. What is the recurrence risk for his siblings\' future children, and for his own children with a woman of average height?',
      choices: [
        { text: 'Siblings\' children: not increased; his children: 50%', why: 'Correct.' },
        { text: 'Both 25%', why: 'Not AR.' },
        { text: 'Siblings\' children 50%; his children 0%', why: 'Reversed.' },
        { text: 'Both 0% because his parents are unaffected', why: 'The de novo allele is now his to transmit.' },
        { text: 'Both 100%', why: 'No.' },
      ],
      answer: 0,
      explanation: '**De novo** AD mutation (paternal age, FGFR3): siblings didn\'t inherit it; he transmits to 50% of children.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A couple of average health has two children with osteogenesis imperfecta type II (a dominant COL1A1 mutation). Neither parent has blue sclerae, fractures or hearing loss, and blood DNA from both parents is normal. What best explains the pedigree?',
      choices: [
        { text: 'Autosomal recessive inheritance', why: 'The mutation is dominant; parents\' blood DNA is normal.' },
        { text: 'Germline mosaicism in one parent', why: 'Correct.' },
        { text: 'Two independent de novo mutations', why: 'Extremely unlikely.' },
        { text: 'Uniparental disomy', why: 'Not the mechanism.' },
        { text: 'Reduced penetrance with a detectable carrier parent', why: 'Blood DNA would show the mutation.' },
      ],
      answer: 1,
      explanation: 'A mutation confined to one parent\'s germ cells → recurrence in sibs; mimics AR. Sequencing sperm can detect it.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 5-year-old has bilateral retinoblastoma. His father had a unilateral retinoblastoma removed in infancy. The father\'s sister has two children with retinoblastoma, but she herself has always had normal eyes. Which concept explains the aunt?',
      choices: [
        { text: 'Variable expressivity', why: 'She has no phenotype at all.' },
        { text: 'Reduced penetrance', why: 'Correct.' },
        { text: 'Locus heterogeneity', why: 'Same gene (RB1).' },
        { text: 'Anticipation', why: 'Not a repeat disorder.' },
        { text: 'De novo mutation in her children', why: 'Would not explain two affected children and an affected brother.' },
      ],
      answer: 1,
      explanation: 'She is an obligate carrier without tumors (~90% penetrance). Two-hit: she never acquired the second hit in a retinal cell.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old woman has café-au-lait macules and a few small cutaneous neurofibromas. Her 3-year-old son has many café-au-lait spots, a plexiform neurofibroma of the face and optic glioma. Both carry the same NF1 mutation. Which concept is illustrated?',
      choices: [
        { text: 'Reduced penetrance', why: 'Both are affected.' },
        { text: 'Variable expressivity', why: 'Correct.' },
        { text: 'Anticipation due to a repeat expansion', why: 'NF1 isn\'t a repeat disorder.' },
        { text: 'Locus heterogeneity', why: 'Same mutation.' },
        { text: 'Imprinting', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Same genotype, very different severity: modifier genes, second hits, chance.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A woman whose brother has cystic fibrosis (her parents are unaffected) plans a pregnancy with an unrelated man of the same ancestry with no family history. His carrier risk is 1/25. What is their risk of an affected child?',
      choices: [
        { text: '1/4', why: 'Only if both were known carriers.' },
        { text: '1/50', why: 'Uses ½ for her carrier risk and forgets ¼.' },
        { text: '1/100', why: 'Uses ½ instead of 2/3.' },
        { text: '1/150', why: 'Correct.' },
        { text: '1/625', why: 'Uses population risk for her.' },
      ],
      answer: 3,
      explanation: '2/3 (her) × 1/25 (him) × 1/4 = **1/150**. Carrier testing of both would refine it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'Two first cousins, each healthy, have a child with phenylketonuria. Neither family has a history of PKU. Why does consanguinity raise the risk of this outcome?',
      choices: [
        { text: 'Consanguinity causes new mutations', why: 'It doesn\'t increase mutation rate.' },
        { text: 'Relatives are more likely to carry the same rare recessive allele inherited from a common ancestor', why: 'Correct.' },
        { text: 'PKU is autosomal dominant with reduced penetrance', why: 'PKU is AR.' },
        { text: 'Consanguinity causes uniparental disomy', why: 'No.' },
        { text: 'Cousins share mitochondrial DNA', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'First cousins share 1/8 of their genes; a rare allele from a shared grandparent can meet itself (homozygosity by descent).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 38-year-old man has a father who died at 50 with chorea and dementia. He is asymptomatic. A predictive test shows 44 CAG repeats in HTT. His father had 41. Which statement is most accurate?',
      choices: [
        { text: 'He will not develop the disease because he is asymptomatic at 38', why: 'Age-dependent penetrance; 44 repeats is fully penetrant.' },
        { text: 'He is likely to develop Huntington disease, possibly earlier than his father, and each child has a 50% chance of inheriting the allele', why: 'Correct.' },
        { text: 'His children have a 25% risk', why: 'AD: 50%.' },
        { text: 'His daughters only are at risk', why: 'Autosomal.' },
        { text: 'Repeat length doesn\'t affect onset', why: 'Longer → earlier.' },
      ],
      answer: 1,
      explanation: 'Age-dependent penetrance + anticipation (expansion is more common through **paternal** transmission).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 6-year-old boy has an autosomal recessive disorder confirmed by finding biallelic pathogenic variants. His parents ask whether their unaffected 3-year-old daughter could be a carrier and whether testing her now is appropriate. Which response is best?',
      choices: [
        { text: 'Her carrier risk is 2/3; carrier testing for an adult-relevant result is generally deferred until she can consent, unless it affects her childhood care', why: 'Correct.' },
        { text: 'Her carrier risk is 1/2; test immediately', why: 'Wrong number, and ethics favor deferral.' },
        { text: 'She cannot be a carrier because she is a girl', why: 'Autosomal.' },
        { text: 'Her carrier risk is 1/4', why: 'That is the risk of being affected.' },
        { text: 'She is an obligate carrier', why: 'She could be AA.' },
      ],
      answer: 0,
      explanation: '2/3 carrier risk; professional guidelines generally defer carrier-only testing of minors to preserve autonomy.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
