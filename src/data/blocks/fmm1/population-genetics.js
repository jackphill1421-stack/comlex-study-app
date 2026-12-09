// Source: FMM1/Genetics.zip › Population Genetics - Roark.pptx — Everett Roark, PhD (13 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const hwSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hardy-Weinberg Punnett square: female gametes A with frequency p and a with frequency q, male gametes likewise. Offspring genotype frequencies: AA p squared, Aa 2pq (two boxes), aa q squared; p plus q equals 1 and p squared plus 2pq plus q squared equals 1. Worked example: 40 of 1000 affected, q squared 0.04, q 0.2, p 0.8, carriers 2pq 0.32">
<style>
.hw-t{fill:var(--ink);font-size:13px;font-weight:700}
.hw-s{fill:var(--muted);font-size:11px}
.hw-b{fill:var(--ink);font-size:13px;font-weight:700}
</style>
<text class="hw-t" x="340" y="18" text-anchor="middle">Hardy-Weinberg: allele frequencies → genotype frequencies</text>
<text class="hw-s" x="170" y="44" text-anchor="middle">sperm (gametes from fathers)</text>
<text class="hw-b" x="135" y="66" text-anchor="middle">A (p)</text><text class="hw-b" x="225" y="66" text-anchor="middle">a (q)</text>
<text class="hw-b" x="58" y="110" text-anchor="middle">A (p)</text><text class="hw-b" x="58" y="190" text-anchor="middle">a (q)</text>
<text class="hw-s" x="24" y="150" text-anchor="middle" transform="rotate(-90 24 150)">eggs</text>
<rect x="90" y="74" width="90" height="76" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="180" y="74" width="90" height="76" fill="var(--fill4)" stroke="var(--line)"/>
<rect x="90" y="150" width="90" height="76" fill="var(--fill4)" stroke="var(--line)"/>
<rect x="180" y="150" width="90" height="76" fill="var(--fill1)" stroke="var(--line)"/>
<text class="hw-b" x="135" y="110" text-anchor="middle">AA</text><text class="hw-s" x="135" y="128" text-anchor="middle">p²</text>
<text class="hw-b" x="225" y="110" text-anchor="middle">Aa</text><text class="hw-s" x="225" y="128" text-anchor="middle">pq</text>
<text class="hw-b" x="135" y="186" text-anchor="middle">Aa</text><text class="hw-s" x="135" y="204" text-anchor="middle">pq</text>
<text class="hw-b" x="225" y="186" text-anchor="middle">aa</text><text class="hw-s" x="225" y="204" text-anchor="middle">q²</text>
<text class="hw-b" x="180" y="256" text-anchor="middle">p² + 2pq + q² = 1</text>
<text class="hw-s" x="180" y="274" text-anchor="middle">p + q = 1 · heterozygotes fill TWO boxes</text>
<rect x="320" y="44" width="340" height="230" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="hw-b" x="336" y="66">Lecture example ("Saints fever", AR)</text>
<text class="hw-s" x="336" y="88">40 of 1000 affected → q² = 0.04</text>
<text class="hw-s" x="336" y="106">q = √0.04 = 0.2 (allele t)</text>
<text class="hw-s" x="336" y="124">p = 1 − 0.2 = 0.8 (allele T)</text>
<text class="hw-s" x="336" y="142">TT = p² = 0.64 · Tt = 2pq = 0.32 · tt = 0.04</text>
<line x1="336" y1="156" x2="644" y2="156" stroke="var(--line)"/>
<text class="hw-b" x="336" y="176">"What if there were 10 affected?"</text>
<text class="hw-s" x="336" y="196">q² = 0.01 → q = 0.1, p = 0.9</text>
<text class="hw-s" x="336" y="214">TT = 0.81 · Tt = 0.18 · tt = 0.01</text>
<text class="hw-s" x="336" y="240">Rare disease shortcut: carriers ≈ 2q</text>
<text class="hw-s" x="336" y="256">(1 in 2,500 affected → q = 1/50 → carriers ≈ 1/25)</text>
</svg>`

export default {
  summary: [
    '**Genotype frequency** = genotype count / total people; **gene (allele) frequency** = copies of an allele / total alleles (2 per person). Probability rules: **addition** for mutually exclusive outcomes ("or": P(AA or Aa) = 0.25 + 0.50 = 0.75), **multiplication** for independent events ("and": P(R_ and Y_) = 0.75 × 0.75 ≈ 0.56).',
    '**Hardy-Weinberg:** with allele frequencies p (A) and q (a), **p + q = 1** and genotype frequencies are **p² (AA) + 2pq (Aa) + q² (aa) = 1**. For a recessive disease, start from the **affected frequency = q²**, take the square root for q, then p = 1 − q, carriers = 2pq.',
    '**Lecture example:** 40/1000 affected → q² = 0.04, **q = 0.2**, p = 0.8, carriers **2pq = 0.32**. With 10/1000 affected → q = 0.1, carriers 0.18. For **rare** recessive diseases p ≈ 1, so **carrier frequency ≈ 2q** (e.g., 1/2,500 affected → q = 1/50 → carriers ≈ 1/25).',
    '**Assumptions** (beyond lecture): large population, **random mating**, no **mutation**, **selection**, or **migration**, and no genetic drift. Violations explain real deviations (consanguinity → excess homozygotes; founder effects in isolated groups).',
    '**Evolutionary terms:** a **genetic lethal** prevents reproduction; the **selection coefficient** measures relative fitness loss; **mutation-selection balance** keeps a harmful allele at a steady frequency where new mutations replace alleles lost to selection. **X-linked** (beyond): affected male frequency = **q**, affected female frequency = **q²**.',
  ],
  sections: [
    {
      id: 'terms',
      title: 'Terms and probability rules',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition'],
          rows: [
            ['**Genotype frequency**', 'Number of people with a genotype ÷ total number of people'],
            ['**Gene (allele) frequency**', 'Copies of an allele ÷ total alleles (each person contributes **two** autosomal alleles)'],
            ['**Genetic lethal**', 'A mutation that causes death (or infertility) **before reproductive age**: its fitness is zero'],
            ['**Selection coefficient (s)**', 'Relative fitness loss of a phenotype (fitness = 1 − s)'],
            ['**Selection balance**', 'Predictable relationship between **mutation** (adds alleles) and **selection** (removes them) that sets an equilibrium allele frequency'],
            ['**Probability**', 'Proportion of times a specific outcome occurs in a series of events'],
            ['**Independent events**', 'One event doesn\'t affect another (coin tosses, separate pregnancies)'],
            ['**Mutually exclusive events**', 'Can\'t happen at the same time (a child can\'t be both AA and Aa)'],
          ],
        },
        {
          type: 'table',
          title: 'The two rules',
          head: ['Rule', 'When', 'Lecture example'],
          rows: [
            ['**Addition rule**', 'Probability of **one OR another** of mutually exclusive events', 'Aa × Aa: P(AA or Aa) = 0.25 + 0.50 = **0.75**'],
            ['**Multiplication rule**', 'Probability of **two independent events BOTH** happening', 'RrYy × RrYy: P(round AND yellow) = 0.75 × 0.75 = **0.56**'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Addition rule: P(AA or Aa) from an Aa × Aa cross.', identify: ['AA = 0.25', 'Aa = 0.50 (two boxes)', 'Sum = 0.75'] },
        { type: 'slide', n: 6, caption: 'Multiplication rule: two independent traits.', identify: ['P(R_) = 0.75', 'P(Y_) = 0.75', 'Product ≈ 0.56'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Common probability traps (beyond lecture)',
          items: [
            '"At least one affected child out of 3" = 1 − P(none) = 1 − (3/4)³ = **37/64** (≈ 58%), not 3 × ¼.',
            '"Exactly one affected out of 2" = 2 × (¼)(¾) = **3/8** (two orders).',
            '"Next child" after an affected child: still **¼** for AR (independent events).',
            '"Both children affected" = ¼ × ¼ = **1/16**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'hw',
      title: 'Hardy-Weinberg principle',
      nodes: [
        {
          type: 'p',
          text: 'If you know the allele frequencies in a population, Hardy-Weinberg predicts genotype frequencies in the next generation by treating the population as one big Punnett square of gametes. Gene frequencies are assumed to be the same in males and females, and **p + q = 1** always.',
        },
        { type: 'svg', title: 'Hardy-Weinberg square and the lecture problem', svg: hwSvg },
        { type: 'slide', n: 7, caption: 'Hardy-Weinberg: population gamete frequencies p and q combine like a Punnett square.', identify: ['AA = p²', 'Aa = pq (×2)', 'aa = q²'] },
        {
          type: 'list',
          title: 'The recipe for a recessive-disease question',
          ordered: true,
          items: [
            'Affected (aa) frequency = **q²**. (40/1000 = 0.04.)',
            '**q = √q²**. (√0.04 = 0.2.)',
            '**p = 1 − q**. (0.8.)',
            'Carriers = **2pq** (remember there are **two** heterozygous boxes): 2 × 0.8 × 0.2 = **0.32**.',
            'Unaffected homozygotes = **p²** = 0.64. Check: 0.64 + 0.32 + 0.04 = 1.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why carriers vastly outnumber affected people for rare diseases',
          text: 'Carrier frequency (2pq) vs affected (q²): their ratio is **2p/q**. When q is small, that is roughly **2/q**. For CF in a White population (affected ~1/2,500, q ≈ 1/50), there are about **100 carriers for every affected person**. Nearly all disease alleles sit silently in heterozygotes, which is why selection against affected people barely changes the allele frequency, and why carrier screening matters.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Assumptions of Hardy-Weinberg equilibrium (beyond lecture)',
          head: ['Assumption', 'What happens when it fails', 'Example'],
          rows: [
            ['**Large population**', '**Genetic drift**: random frequency changes in small groups', '**Founder effect**: Tay-Sachs in Ashkenazi Jews, Ellis-van Creveld in the Old Order Amish'],
            ['**Random mating**', 'Assortative mating or **consanguinity** → excess homozygotes', 'Rare AR diseases cluster in consanguineous families'],
            ['**No mutation**', 'New alleles enter', 'Mutation-selection balance'],
            ['**No selection**', 'Alleles change frequency', '**Heterozygote advantage**: sickle trait and malaria'],
            ['**No migration** (gene flow)', 'Allele frequencies mix between populations', 'Admixture'],
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Variations on the theme (beyond lecture)',
          head: ['Situation', 'Formula'],
          rows: [
            ['Autosomal dominant disease (rare)', 'Affected ≈ **2pq ≈ 2p** (p = disease allele frequency, mostly heterozygotes)'],
            ['**X-linked recessive**, males', 'Affected males = **q** (one X)'],
            ['X-linked recessive, females', 'Affected females = **q²**; carriers = 2pq'],
            ['Example', 'Hemophilia A in 1/10,000 males → q = 1/10,000 → affected females ≈ 1/100,000,000'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In a population of 500 people, 360 are AA, 120 are Aa and 20 are aa. What is the frequency of allele a?',
      choices: [
        { text: '0.04', why: 'That is the aa genotype frequency (20/500).' },
        { text: '0.16', why: 'Correct: (120 + 2 × 20) / 1000 alleles.' },
        { text: '0.20', why: 'That is √0.04, which assumes H-W; here you can count alleles directly.' },
        { text: '0.24', why: 'That is the Aa genotype frequency (120/500).' },
        { text: '0.84', why: 'That is the frequency of A.' },
      ],
      answer: 1,
      explanation: 'Count alleles, not people: 500 people × 2 = 1000 alleles; a = 120 (one per Aa) + 40 (two per aa) = 160 → **0.16**. (At H-W you would expect aa = 0.16² ≈ 0.026; the observed 0.04 is higher, a hint of excess homozygotes.)',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A recessive disease affects 1 in 10,000 people in a population at Hardy-Weinberg equilibrium. What is the approximate carrier frequency?',
      choices: [
        { text: '1/100', why: 'That is q.' },
        { text: '1/50', why: 'Correct: 2q = 2/100.' },
        { text: '1/200', why: 'Halved.' },
        { text: '1/10,000', why: 'Affected frequency.' },
        { text: '1/5,000', why: 'Not the carrier frequency.' },
      ],
      answer: 1,
      explanation: 'q² = 1/10,000 → q = 1/100 → 2pq ≈ 2q = **1/50**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'What is the probability that a child of two Aa parents is either AA or Aa?',
      choices: [
        { text: '0.25', why: 'Only AA.' },
        { text: '0.50', why: 'Only Aa.' },
        { text: '0.75', why: 'Correct (addition rule).' },
        { text: '0.125', why: 'Multiplied instead.' },
        { text: '1.0', why: 'Ignores aa.' },
      ],
      answer: 2,
      explanation: 'Mutually exclusive outcomes add: 0.25 + 0.50.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Two carriers of an AR disease plan two children. What is the probability that BOTH are affected?',
      choices: [
        { text: '1/2', why: 'Added.' },
        { text: '1/4', why: 'One child.' },
        { text: '1/8', why: 'Not correct.' },
        { text: '1/16', why: 'Correct.' },
        { text: '7/16', why: 'That is "at least one".' },
      ],
      answer: 3,
      explanation: 'Independent events multiply: ¼ × ¼.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In the Hardy-Weinberg equation, 2pq represents:',
      choices: [
        { text: 'Homozygous dominant frequency', why: 'p².' },
        { text: 'Heterozygote (carrier) frequency', why: 'Correct.' },
        { text: 'Homozygous recessive frequency', why: 'q².' },
        { text: 'Allele frequency of a', why: 'q.' },
        { text: 'Mutation rate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Two heterozygote boxes (Aa and aA).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A genetic lethal is a mutation that:',
      choices: [
        { text: 'Causes death in utero only', why: 'Too narrow.' },
        { text: 'Prevents reproduction, usually by causing death before reproductive age', why: 'Correct.' },
        { text: 'Is always dominant', why: 'Can be either.' },
        { text: 'Increases fitness', why: 'Opposite.' },
        { text: 'Only occurs on the Y chromosome', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fitness = 0; the allele persists through new mutations (dominant) or carriers (recessive).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which situation violates a Hardy-Weinberg assumption and increases the proportion of homozygotes?',
      choices: [
        { text: 'A very large population', why: 'An assumption, not a violation.' },
        { text: 'Consanguineous mating', why: 'Correct.' },
        { text: 'No migration', why: 'An assumption.' },
        { text: 'No mutation', why: 'An assumption.' },
        { text: 'Random mating', why: 'An assumption.' },
      ],
      answer: 1,
      explanation: 'Non-random mating among relatives raises homozygosity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f8',
      stem: 'An X-linked recessive disorder affects 1 in 4,000 males. What is the frequency of affected females (approximately)?',
      choices: [
        { text: '1 in 4,000', why: 'That is males (q).' },
        { text: '1 in 8,000', why: 'Not correct.' },
        { text: '1 in 2,000', why: 'That is carrier frequency (2q).' },
        { text: '1 in 16,000,000', why: 'Correct: q².' },
        { text: '1 in 64,000', why: 'Not correct.' },
      ],
      answer: 3,
      explanation: 'Males: q = 1/4000; females need two alleles: q² = 1/16,000,000.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f9',
      stem: 'Using the lecture example (40 of 1000 affected), what fraction of the population are carriers?',
      choices: [
        { text: '0.04', why: 'Affected.' },
        { text: '0.16', why: 'pq without the 2.' },
        { text: '0.20', why: 'That is q.' },
        { text: '0.32', why: 'Correct.' },
        { text: '0.64', why: 'p².' },
      ],
      answer: 3,
      explanation: 'q = 0.2, p = 0.8, 2pq = 0.32.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'If 10 of 1000 people are affected by the same recessive disease, the carrier frequency becomes:',
      choices: [
        { text: '0.01', why: 'Affected.' },
        { text: '0.09', why: 'pq only.' },
        { text: '0.10', why: 'q.' },
        { text: '0.18', why: 'Correct.' },
        { text: '0.81', why: 'p².' },
      ],
      answer: 3,
      explanation: 'q² = 0.01 → q = 0.1, p = 0.9 → 2pq = 0.18.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Mutation-selection balance describes:',
      choices: [
        { text: 'Equal numbers of carriers and affected people', why: 'No.' },
        { text: 'A steady allele frequency where new mutations replace alleles removed by selection', why: 'Correct.' },
        { text: 'Recombination at 50%', why: 'Linkage concept.' },
        { text: 'Random mating', why: 'H-W assumption.' },
        { text: 'Founder effect', why: 'Drift.' },
      ],
      answer: 1,
      explanation: 'Explains why lethal dominant disorders persist (each case largely new).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Why is the "2" needed in 2pq?',
      choices: [
        { text: 'Humans are diploid, so all terms are doubled', why: 'p² and q² aren\'t doubled.' },
        { text: 'A heterozygote can arise two ways: A from the mother and a from the father, or vice versa', why: 'Correct.' },
        { text: 'To account for X-linkage', why: 'Not relevant.' },
        { text: 'Because carriers have two alleles', why: 'Everyone has two alleles.' },
        { text: 'It corrects for mutation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Two boxes in the Punnett square.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'Cystic fibrosis affects about 1 in 2,500 newborns of Northern European ancestry. A healthy man of this ancestry with no family history asks his chance of being a carrier.',
      choices: [
        { text: '1/2,500', why: 'Affected frequency.' },
        { text: '1/50', why: 'That is q.' },
        { text: '1/25', why: 'Correct.' },
        { text: '1/100', why: 'Not correct.' },
        { text: '2/3', why: 'For a sibling of an affected person.' },
      ],
      answer: 2,
      explanation: 'q² = 1/2500 → q = 1/50 → carriers ≈ 2q = 1/25.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'The man from the previous question (carrier risk 1/25) marries a woman whose brother has CF (her parents are unaffected). What is the risk that their first child has CF?',
      choices: [
        { text: '1/100', why: 'Uses ½ for her.' },
        { text: '1/150', why: 'Correct.' },
        { text: '1/625', why: 'Uses population risk for her.' },
        { text: '1/4', why: 'Only if both are known carriers.' },
        { text: '1/50', why: 'Not correct.' },
      ],
      answer: 1,
      explanation: '1/25 × 2/3 × 1/4 = **1/150** (multiplication rule).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A couple who are both carriers of sickle cell disease have three children. What is the probability that at least one child is affected?',
      choices: [
        { text: '1/4', why: 'Single child.' },
        { text: '3/4', why: 'Adds ¼ three times.' },
        { text: '27/64', why: 'That is P(none affected).' },
        { text: '37/64', why: 'Correct.' },
        { text: '1/64', why: 'All three affected.' },
      ],
      answer: 3,
      explanation: '1 − (3/4)³ = 1 − 27/64 = **37/64**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'An isolated mountain community founded by 50 settlers has a recessive disorder in 1 of 400 births, compared with 1 in 100,000 elsewhere. Which explains the difference best?',
      choices: [
        { text: 'Higher mutation rate', why: 'Unlikely cause.' },
        { text: 'Founder effect and genetic drift', why: 'Correct.' },
        { text: 'Heterozygote advantage', why: 'Possible elsewhere; not indicated.' },
        { text: 'Hardy-Weinberg equilibrium', why: 'Explains nothing about the high frequency.' },
        { text: 'X-linked inheritance', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'A small founding population carried the allele by chance; isolation and drift amplified it (plus some consanguinity).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'In a West African region where falciparum malaria is endemic, the HbS allele frequency is about 0.1, far higher than expected for a disease that was historically lethal in childhood. Which mechanism maintains it?',
      choices: [
        { text: 'Genetic drift alone', why: 'Too consistent across regions.' },
        { text: 'Heterozygote advantage against severe malaria', why: 'Correct.' },
        { text: 'New mutations in every generation', why: 'Too rare to explain 0.1.' },
        { text: 'Random mating', why: 'Doesn\'t raise frequency.' },
        { text: 'Linkage disequilibrium with HLA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Selection favors carriers (balanced polymorphism). Predicted affected frequency: q² = 0.01 (1 in 100 births); carriers 2pq = 0.18.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'Hemophilia A affects about 1 in 5,000 male births. Using Hardy-Weinberg, approximately what fraction of females are carriers?',
      choices: [
        { text: '1/5,000', why: 'That is q (affected males).' },
        { text: '1/2,500', why: 'Correct: 2q.' },
        { text: '1/10,000', why: 'Not correct.' },
        { text: '1/25,000,000', why: 'Affected females.' },
        { text: '1/50', why: 'Not correct.' },
      ],
      answer: 1,
      explanation: 'q = 1/5,000; carriers 2pq ≈ 2q = **1/2,500**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'An autosomal dominant disorder causes infertility in all affected people, yet its incidence remains steady at about 1 in 20,000 births across generations. What maintains it?',
      choices: [
        { text: 'Heterozygote advantage', why: 'Affected heterozygotes are infertile.' },
        { text: 'New mutations replacing alleles lost each generation (mutation-selection balance)', why: 'Correct.' },
        { text: 'Consanguinity', why: 'Irrelevant for dominant genetic lethals.' },
        { text: 'X inactivation', why: 'Autosomal.' },
        { text: 'Reduced penetrance in carriers', why: 'All affected people are infertile.' },
      ],
      answer: 1,
      explanation: 'For a genetic lethal dominant disease, essentially every case is a **new mutation**; the incidence approximately equals 2 × mutation rate.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A population survey of a recessive trait finds 4% affected but 50% heterozygotes. Hardy-Weinberg predicts 32% heterozygotes. Which explanation is most likely?',
      choices: [
        { text: 'Inbreeding', why: 'Would reduce heterozygotes, not increase them.' },
        { text: 'Selection favoring heterozygotes or recent admixture of populations', why: 'Correct.' },
        { text: 'Genetic drift always increases heterozygotes', why: 'Drift tends to reduce heterozygosity.' },
        { text: 'The population is exactly at equilibrium', why: 'It deviates.' },
        { text: 'X-linkage', why: 'Not suggested.' },
      ],
      answer: 1,
      explanation: 'Excess heterozygotes = heterozygote advantage or mixing of populations; excess homozygotes = inbreeding, drift, assortative mating.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
