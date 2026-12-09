// Source: FMM1/Genetics.zip › Genetics Drill Session.pdf — Everett Roark, PhD (18 pages; in-class review questions with answers)
// Content marked beyondLecture is board-standard material not on the slides.

const riskSvg = `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Why an unaffected sibling of a child with an autosomal recessive disease has a 2 in 3 carrier risk. Both parents are carriers (Aa by Aa). Of the four Punnett-square outcomes, aa is excluded because the sibling is unaffected, leaving AA, Aa, aA: two of three are carriers. Risk chains multiply: sibling carrier 2/3, times 1/2 that the sibling passes the allele, times the partner's carrier risk, times 1/2 that the partner passes it">
<style>
.rk-t{fill:var(--ink);font-size:13px;font-weight:700}
.rk-s{fill:var(--muted);font-size:11px}
.rk-b{fill:var(--ink);font-size:14px;font-weight:700}
.rk-c{fill:var(--ink);font-size:12px}
</style>
<text class="rk-t" x="150" y="20" text-anchor="middle">Carrier parents: Aa × Aa</text>
<rect x="70" y="56" width="80" height="50" fill="var(--fill1)" stroke="var(--line)"/><rect x="150" y="56" width="80" height="50" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="70" y="106" width="80" height="50" fill="var(--fill2)" stroke="var(--line)"/><rect x="150" y="106" width="80" height="50" fill="var(--fill4)" stroke="var(--line)"/>
<text class="rk-b" x="110" y="86" text-anchor="middle">AA</text><text class="rk-b" x="190" y="86" text-anchor="middle">Aa</text>
<text class="rk-b" x="110" y="136" text-anchor="middle">Aa</text><text class="rk-b" x="190" y="136" text-anchor="middle">aa</text>
<line x1="160" y1="114" x2="220" y2="150" stroke="var(--c1)" stroke-width="2" opacity="0.7"/><line x1="220" y1="114" x2="160" y2="150" stroke="var(--c1)" stroke-width="2" opacity="0.7"/>
<text class="rk-s" x="110" y="48" text-anchor="middle">A</text><text class="rk-s" x="190" y="48" text-anchor="middle">a</text>
<text class="rk-s" x="58" y="86" text-anchor="middle">A</text><text class="rk-s" x="58" y="136" text-anchor="middle">a</text>
<text class="rk-c" x="150" y="180" text-anchor="middle">Sibling is unaffected → aa is impossible</text>
<text class="rk-b" x="150" y="202" text-anchor="middle">Carrier risk = 2 of the 3 left = 2/3</text>
<text class="rk-s" x="150" y="222" text-anchor="middle">(Before knowing the phenotype: 1/2 carrier, 1/4 affected)</text>
<text class="rk-t" x="490" y="20" text-anchor="middle">Chain the probabilities (multiply)</text>
<rect x="320" y="40" width="340" height="40" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rk-c" x="490" y="58" text-anchor="middle">Is each parent a carrier?</text>
<text class="rk-s" x="490" y="73" text-anchor="middle">affected = 1 · sibling of affected = 2/3 · population = e.g., 1/25</text>
<rect x="320" y="90" width="340" height="40" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rk-c" x="490" y="108" text-anchor="middle">Does each carrier pass the allele?</text>
<text class="rk-s" x="490" y="123" text-anchor="middle">carrier = 1/2 · affected (aa) = 1</text>
<text class="rk-b" x="490" y="160" text-anchor="middle">Drill 1: 2/3 × 1/2 × 1 (partner has CF) = 1/3</text>
<text class="rk-b" x="490" y="186" text-anchor="middle">Drill 2: 2/3 × 1/2 × 1/25 × 1/2 = 1/150</text>
<text class="rk-s" x="490" y="212" text-anchor="middle">Equivalent: (2/3 × 1/25) both carriers × 1/4 = 1/150</text>
<text class="rk-s" x="340" y="252" text-anchor="middle">Classic trap: using 1/2 for the unaffected sibling’s carrier risk instead of 2/3</text>
</svg>`

export default {
  summary: [
    '**RNA processing and regulatory elements:** the **poly(A) tail** is the modification most responsible for **mRNA stability** in the cytoplasm (it also aids export and translation); a **silencer** is a **DNA sequence** that inhibits transcription (a **repressor** is the *protein* that binds it).',
    '**Pedigrees:** X-linked recessive = mostly **affected males** born to **unaffected parents**, **no male-to-male** transmission. Affected father → **all daughters affected, no sons** = **X-linked dominant**. Father-to-son transmission rules out X-linkage.',
    '**Linkage:** recombination frequency **cannot exceed 50%**, so genes **≥50 cM** apart (or on different chromosomes) assort as if unlinked. In marker pedigrees, you can only count recombinants when the parent is **heterozygous for the marker and phase is known**; a **homozygous** marker parent is **uninformative** ("cannot be determined").',
    '**Recurrence risks:** an unaffected sibling of an AR-affected child has a **2/3 carrier risk**; multiply each step (carrier probability × 1/2 transmission for each parent). Hardy-Weinberg: **q = √(affected frequency)**, p = 1 − q, carriers = **2pq**.',
    '**Imprinting and HOX:** **Prader-Willi** = loss of **paternal** 15q11–q13 (deletion, maternal UPD, imprinting defect); Angelman = loss of maternal UBE3A. **Loss of a HOX gene** → the segment takes the identity specified by the next **more anterior** gene (Antp loss → **extended Scr function**).',
  ],
  sections: [
    {
      id: 'molecular',
      title: 'RNA processing and regulatory DNA',
      nodes: [
        {
          type: 'table',
          title: 'Eukaryotic mRNA modifications: what each one buys you',
          head: ['Modification', 'Main roles', 'Drill takeaway'],
          rows: [
            ['**5′ cap** (7-methylguanosine)', 'Protects 5′ end, **ribosome recognition** (translation initiation), export', 'Important for stability, but the drill answer for cytoplasmic stability was the tail'],
            ['**Poly(A) tail** (~200 A)', '**Stability** (protects 3′ end from exonucleases; shortening triggers decay), export, translation', '**Answer:** most important for mRNA stabilization in the cytoplasm'],
            ['**Splicing**', 'Removes introns; alternative splicing → protein diversity', 'Not primarily for stability'],
            ['**Cleavage** (3′ cutting)', 'Cleavage downstream of **AAUAAA** precedes polyadenylation', 'A step toward the tail'],
            ['Chemical modifications (base editing, m6A)', 'Fine-tune coding and decay', 'Minor'],
          ],
        },
        {
          type: 'table',
          title: 'DNA elements vs proteins',
          head: ['Term', 'Is it DNA or protein?', 'Effect'],
          rows: [
            ['**Promoter / TATA box**', 'DNA (proximal, ~25–30 bp upstream)', 'Positions RNA polymerase II (TFIID binds TATA)'],
            ['**Enhancer**', 'DNA (can be far away, either orientation)', '↑ transcription'],
            ['**Silencer**', '**DNA**', '**↓ transcription** (drill answer)'],
            ['**Activator**', 'Protein', 'Binds enhancers → ↑ transcription'],
            ['**Repressor**', 'Protein', 'Binds silencers → ↓ transcription'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'How boards test it',
          text: 'Expect "DNA sequence vs protein" distractors: **enhancer/silencer/promoter = cis-acting DNA**; **activator/repressor/transcription factor = trans-acting protein**. Mutations in the **AAUAAA polyadenylation signal** produce unstable β-globin mRNA → **β⁺-thalassemia** (beyond).',
        },
      ],
    },
    {
      id: 'pedigrees',
      title: 'Pedigree recognition',
      nodes: [
        { type: 'slide', n: 4, caption: 'Drill: which pedigree is X-linked recessive? Answer A (unaffected parents, one affected son).', identify: ['A: unaffected parents → affected son (XLR fits)', 'B: affected parents, only daughters affected', 'C: affected daughter from unaffected father (AR)', 'D: affected father → all daughters, no sons (XLD)', 'E: father → sons (not X-linked)'] },
        {
          type: 'table',
          head: ['Pedigree', 'Pattern', 'Why'],
          rows: [
            ['**A**', '**X-linked recessive** (answer)', 'Unaffected (carrier) mother, affected son; AR also fits, but it is the only option consistent with XLR'],
            ['B', 'Dominant (XLD fits)', 'Two affected parents → unaffected children: the disease cannot be recessive. All daughters affected and no sons, as an affected father predicts for XLD'],
            ['C', 'Autosomal recessive', 'An **affected daughter with an unaffected father** cannot be XLR (she would need his affected X)'],
            ['D', '**X-linked dominant**', 'Affected father → **every daughter** affected, **no son** affected'],
            ['E', 'Not X-linked', '**Father-to-son** transmission (father gives a son his Y, not his X)'],
          ],
        },
      ],
    },
    {
      id: 'linkage',
      title: 'Linkage and marker pedigrees',
      nodes: [
        { type: 'slide', n: 5, caption: 'Genes 60 cM apart on the same chromosome: expected recombination frequency is 50%.', identify: ['Map distance (cM)', 'Observed recombination frequency (max 50%)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why 60 cM gives 50%, not 60%',
          text: 'A recombinant gamete requires an **odd number** of crossovers between two genes; an even number (2, 4…) restores the parental combination. When genes are far apart, multiple crossovers are common, and odd vs even becomes a coin flip → recombination frequency **plateaus at 50%**. Map distances above 50 cM come from **adding up short intervals**, where 1% recombination ≈ 1 cM. So genes ≥50 cM apart behave like genes on different chromosomes (**independent assortment**) even though they are syntenic.',
        },
        {
          type: 'list',
          title: 'Counting recombinants in a marker pedigree',
          ordered: true,
          items: [
            'Find the **affected parent** in generation II and check that they are **heterozygous** for the marker (e.g., 1/2). If they are homozygous (1/1), every child gets a "1" from them whether or not the disease allele came along → **uninformative**.',
            'Establish **phase**: which marker allele sits on the chromosome with the disease allele. Use the grandparents: the affected grandparent\'s allele that the affected parent inherited is in phase with the disease.',
            'Subtract the other parent\'s contribution from each child, then ask: did the child inherit the disease with the marker allele predicted by phase? Mismatches are **recombinants**.',
            'Recombination frequency = recombinants ÷ informative children.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Uninformative: the affected father (II-3) is homozygous 1/1, so marker alleles cannot reveal which chromosome carried the disease → cannot be determined.', identify: ['II-3 is 11 (homozygous)', 'Most of the class chose 12.5%: a phase trap'] },
        { type: 'slide', n: 18, caption: 'Informative: II-3 is 1/2 and got allele 1 from his affected mother, so disease travels with 1. Only III-9 (affected, 12) is recombinant → 1/8 = 12.5%.', identify: ['I-2 affected, 11 → phase: disease with allele 1', 'II-4 contributes a 1 to every child', 'III-9: affected but received father’s 2 = recombinant'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'The two marker pedigrees look almost identical: read the genotypes',
          text: 'On slide 17 the grandfather is 1/2 and the affected father is **1/1**: there is no way to tell his two chromosomes apart, so the answer is **"cannot be determined"** (143 students picked 12.5% on the first try). On slide 18 the grandfather is **2/2**, the father is **1/2** (informative, with phase set by the affected grandmother), and the mother is 1/1, so each child\'s paternal allele is readable.',
        },
      ],
    },
    {
      id: 'risk',
      title: 'Recurrence risk and Hardy-Weinberg',
      nodes: [
        { type: 'svg', title: 'Carrier risk and probability chains', svg: riskSvg },
        { type: 'slide', n: 8, caption: 'Patient (unaffected sibling of a CF child) marrying someone with CF: 2/3 × 1/2 × 1 = 1/3.', identify: ['2/3 chance she is a carrier', '1/2 she passes the allele', '1 the affected partner passes it'] },
        { type: 'slide', n: 10, caption: 'Patient’s unaffected sister marrying a Northern European (carrier rate 1/25): 2/3 × 1/2 × 1/25 × 1/2 = 1/150.', identify: ['Sister carrier 2/3', 'Partner carrier 1/25', 'Each passes 1/2'] },
        {
          type: 'table',
          title: 'Hardy-Weinberg worked example: Bama fever (AR), 10 affected per 1000',
          head: ['Step', 'Calculation', 'Result'],
          rows: [
            ['Affected (bb) frequency = q²', '10 / 1000', '**0.01**'],
            ['Allele b frequency = q', '√0.01', '**q = 0.1**'],
            ['Allele B frequency = p', '1 − 0.1', '**p = 0.9**'],
            ['BB = p²', '0.9²', '**0.81**'],
            ['Bb = 2pq', '2 × 0.9 × 0.1', '**0.18** (remember both heterozygote boxes)'],
            ['Check', '0.81 + 0.18 + 0.01', '1.00'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Hardy-Weinberg shortcuts',
          items: [
            'For a **rare** AR disease, p ≈ 1, so **carrier frequency ≈ 2q** (e.g., incidence 1/10,000 → q = 1/100 → carriers ≈ 1/50).',
            'For **X-linked recessive** disease, **male incidence = q** (males have one X); female incidence = q².',
            'Assumptions: large population, random mating, no mutation, migration or selection.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'imprint-hox',
      title: 'Imprinting and HOX logic',
      nodes: [
        {
          type: 'table',
          head: ['', '**Prader-Willi**', '**Angelman** (beyond)'],
          rows: [
            ['Missing expression from', '**Paternal** 15q11–q13 (maternal copy silenced by imprinting)', '**Maternal** UBE3A (paternal copy silenced in neurons)'],
            ['Mechanisms', '**Paternal deletion** (~70%, the drill answer), **maternal UPD** (~25%), imprinting center defect', 'Maternal deletion, paternal UPD, UBE3A mutation'],
            ['Features', 'Neonatal hypotonia and poor feeding → **hyperphagia/obesity**, hypogonadism, short stature, mild-moderate ID', 'Severe ID, **absent speech**, seizures, ataxia, **happy/laughing** demeanor'],
          ],
          beyondLecture: false,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Small wording note',
          text: 'The drill\'s distractors use "15p." The Prader-Willi/Angelman region is on the **long arm, 15q11–q13**; chromosome 15 is acrocentric, and its short arm carries rRNA genes, not these imprinted genes.',
        },
        { type: 'slide', n: 16, caption: 'Drosophila HOM-C order (3′ lab, pb, Dfd, Scr, Antp, Ubx, abd-A, Abd-B 5′): Antp loss → extended function of Scr.', identify: ['Antp (yellow)', 'Scr: next more anterior (3′) gene', 'Ubx: next more posterior gene'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why losing Antp expands Scr',
          text: 'Posterior HOX genes **repress** their anterior neighbors in their own domain ("posterior prevalence"). When **Antp** is lost, nothing restrains **Scr** in the Antp segments (T2), so Scr\'s more-anterior program extends posteriorly → the segment takes a **more anterior identity**. Ubx is posterior to Antp and keeps working in its own domain.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which RNA modification is most important for mRNA stabilization in the eukaryotic cytoplasm?',
      choices: [
        { text: '5′ capping', why: 'Mainly translation initiation and 5′ protection; not the drill answer.' },
        { text: 'Poly(A) tail', why: 'Correct. Shields the 3′ end; deadenylation triggers decay.' },
        { text: 'Splicing', why: 'Removes introns.' },
        { text: 'Cleavage', why: 'Precedes tail addition.' },
        { text: 'Base modifications', why: 'Minor role.' },
      ],
      answer: 1,
      explanation: 'Poly(A)-binding protein protects mRNA; tail shortening starts degradation.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which of the following is a DNA sequence that inhibits transcription?',
      choices: [
        { text: 'Activator', why: 'A protein that increases transcription.' },
        { text: 'Repressor', why: 'A protein, not a DNA sequence.' },
        { text: 'Silencer', why: 'Correct.' },
        { text: 'Enhancer', why: 'DNA, but increases transcription.' },
        { text: 'TATA box', why: 'DNA promoter element that recruits the machinery.' },
      ],
      answer: 2,
      explanation: 'Silencer (DNA) is bound by a repressor (protein).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which pedigree finding is most consistent with X-linked recessive inheritance?',
      choices: [
        { text: 'Two unaffected parents with one affected son and unaffected daughters', why: 'Correct. Carrier mother.' },
        { text: 'An affected father whose sons are all affected', why: 'Male-to-male transmission excludes X-linkage.' },
        { text: 'An affected father whose daughters are all affected and sons unaffected', why: 'X-linked dominant.' },
        { text: 'An affected daughter of an unaffected father', why: 'Excludes XLR.' },
        { text: 'Two affected parents with unaffected children', why: 'Dominant.' },
      ],
      answer: 0,
      explanation: 'Drill pedigree A.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Genes A and C are on the same chromosome, 60 cM apart. What is the expected recombination rate between them?',
      choices: [
        { text: '0%', why: 'Would mean complete linkage.' },
        { text: '30%', why: 'No basis.' },
        { text: '40%', why: 'No basis.' },
        { text: '50%', why: 'Correct. Recombination frequency maxes at 50%.' },
        { text: '60%', why: 'Map distance is not recombination frequency at long distances.' },
      ],
      answer: 3,
      explanation: 'Multiple crossovers make odd vs even counts equally likely.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Your patient\'s younger full brother has cystic fibrosis. Both parents and the patient are unaffected. What is the chance your patient is a carrier?',
      choices: [
        { text: '1/4', why: 'Chance of being affected before phenotype is known.' },
        { text: '1/3', why: 'Chance of being AA.' },
        { text: '1/2', why: 'Carrier chance before excluding aa.' },
        { text: '2/3', why: 'Correct.' },
        { text: '3/4', why: 'Chance of being unaffected.' },
      ],
      answer: 3,
      explanation: 'Unaffected → 3 outcomes left; 2 are carriers.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The same patient marries someone with CF. What is the chance their child will have CF?',
      choices: [
        { text: '1/4', why: 'Assumes both are carriers.' },
        { text: '1/3', why: 'Correct. 2/3 × 1/2 × 1.' },
        { text: '1/2', why: 'Assumes she is certainly a carrier.' },
        { text: '2/3', why: 'Her carrier risk only.' },
        { text: '3/4', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The affected partner always passes a CF allele.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The patient\'s unaffected full sister marries an unaffected Northern European (carrier rate 1/25). What is their child\'s risk of CF?',
      choices: [
        { text: '1/25', why: 'Partner\'s carrier risk only.' },
        { text: '1/75', why: 'Missed both 1/2 transmission factors.' },
        { text: '1/100', why: 'Treats the sister as a definite carrier.' },
        { text: '1/150', why: 'Correct. 2/3 × 1/2 × 1/25 × 1/2.' },
        { text: '1/300', why: 'Used 1/3 for the sister\'s carrier risk.' },
      ],
      answer: 3,
      explanation: '2/3 × 1/25 × 1/4 = 1/150.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In a population of 1000, 10 people have an autosomal recessive disease. What are the allele frequencies?',
      choices: [
        { text: 'b = 0.01, B = 0.99', why: 'Used q² as q.' },
        { text: 'b = 0.10, B = 0.90', why: 'Correct.' },
        { text: 'b = 0.20, B = 0.80', why: 'No.' },
        { text: 'b = 0.0001, B = 0.9999', why: 'Squared instead of square root.' },
        { text: 'b = 0.05, B = 0.95', why: 'Halved instead of square root.' },
      ],
      answer: 1,
      explanation: 'q = √0.01 = 0.1; p = 0.9.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'For the same population (q = 0.1), what are the genotype frequencies?',
      choices: [
        { text: 'bb 0.01, BB 0.99', why: 'Ignores heterozygotes.' },
        { text: 'bb 0.10, Bb 0.09, BB 0.81', why: 'Wrong bb and Bb.' },
        { text: 'bb 0.01, Bb 0.18, BB 0.81', why: 'Correct.' },
        { text: 'bb 0.01, Bb 0.09, BB 0.90', why: 'Used pq instead of 2pq.' },
        { text: 'bb 0.04, Bb 0.32, BB 0.64', why: 'q = 0.2.' },
      ],
      answer: 2,
      explanation: 'Two heterozygote boxes: 2pq.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which of the following results in Prader-Willi syndrome?',
      choices: [
        { text: 'Deletion on maternal chromosome 15q', why: 'Angelman.' },
        { text: 'Deletion on paternal chromosome 15q', why: 'Correct.' },
        { text: 'Paternal uniparental disomy 15', why: 'Angelman.' },
        { text: 'Deletion on maternal chromosome 15p', why: 'Wrong arm and parent.' },
        { text: 'Trisomy 15', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'PWS genes are expressed only from the paternal 15q11–q13.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A loss-of-function mutation in the Drosophila HOX gene Antp would result in:',
      choices: [
        { text: 'Extended function of Ubx', why: 'Ubx is posterior; it does not expand anteriorly.' },
        { text: 'Loss of function of Ubx', why: 'Unaffected.' },
        { text: 'Extended function of Scr', why: 'Correct.' },
        { text: 'Loss of function of Scr', why: 'Scr is freed, not lost.' },
        { text: 'Termination of the body at Antp', why: 'Segments still form.' },
      ],
      answer: 2,
      explanation: 'The next more anterior gene takes over.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In a marker pedigree, the affected parent is homozygous (1/1) for the marker. What is the recombination frequency between the marker and the disease?',
      choices: [
        { text: '0%', why: 'Cannot be calculated.' },
        { text: '12.5%', why: 'The common trap.' },
        { text: '25%', why: 'No.' },
        { text: '50%', why: 'No.' },
        { text: 'Cannot be determined', why: 'Correct. An uninformative meiosis.' },
      ],
      answer: 4,
      explanation: 'Each child receives a "1" either way.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-year-old has severe intellectual disability, no words, a wide-based gait, seizures and frequent laughter. FISH shows no 15q11–q13 deletion, but methylation studies show only a paternal pattern in that region. What is the most likely mechanism?',
      choices: [
        { text: 'Maternal uniparental disomy 15', why: 'Would cause Prader-Willi.' },
        { text: 'Paternal uniparental disomy 15', why: 'Correct. Angelman.' },
        { text: 'Paternal 15q deletion', why: 'PWS, and FISH is normal.' },
        { text: 'Trinucleotide expansion', why: 'Not here.' },
        { text: 'Mitochondrial mutation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'No maternal UBE3A expression → Angelman.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A man and woman, both healthy, each have a sibling with CF; all four of their parents are healthy. What is the risk their first child has CF?',
      choices: [
        { text: '1/4', why: 'Assumes both are carriers.' },
        { text: '1/6', why: 'Used 2/3 only once.' },
        { text: '1/9', why: 'Correct. 2/3 × 2/3 × 1/4.' },
        { text: '1/16', why: 'Used 1/2 for each carrier risk.' },
        { text: '4/9', why: 'Probability both are carriers.' },
      ],
      answer: 2,
      explanation: 'Each has a 2/3 carrier risk; two carriers have a 1/4 chance.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'An autosomal recessive disorder affects 1 in 10,000 births. A healthy person with no family history asks about their carrier risk. What is it, approximately?',
      choices: [
        { text: '1/100', why: 'That is q.' },
        { text: '1/50', why: 'Correct. 2pq ≈ 2q.' },
        { text: '1/200', why: 'Halved q.' },
        { text: '1/10,000', why: 'Disease frequency.' },
        { text: '1/25', why: 'CF in Northern Europeans.' },
      ],
      answer: 1,
      explanation: 'q = 0.01; 2 × 0.99 × 0.01 ≈ 0.02.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A healthy woman\'s brother has hemophilia A; her parents are healthy. She is pregnant with a boy. What is the chance he will have hemophilia A?',
      choices: [
        { text: '1/2', why: 'Assumes she is a definite carrier.' },
        { text: '1/4', why: 'Correct. 1/2 × 1/2.' },
        { text: '1/8', why: 'Applied an extra 1/2.' },
        { text: '2/3', why: 'AR sibling logic.' },
        { text: '0', why: 'She may be a carrier.' },
      ],
      answer: 1,
      explanation: 'Mother is an obligate carrier → daughter 1/2 carrier → son 1/2 affected.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'In a family with an autosomal dominant disorder, the affected father is heterozygous for a nearby marker, and phase is known. Of 10 children, 2 inherited the disease with the marker allele not in phase. What is the estimated distance between the marker and the disease gene?',
      choices: [
        { text: '2 cM', why: 'Count, not frequency.' },
        { text: '10 cM', why: 'No.' },
        { text: '20 cM', why: 'Correct. 2/10 = 20%.' },
        { text: '50 cM', why: 'Unlinked.' },
        { text: 'Cannot be determined', why: 'Informative and phase known.' },
      ],
      answer: 2,
      explanation: '1% recombination ≈ 1 cM over short distances.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A man with vitamin D–resistant (X-linked hypophosphatemic) rickets asks about risks for his children with an unaffected partner. What should you tell him?',
      choices: [
        { text: 'All daughters affected, no sons affected', why: 'Correct. XLD from an affected father.' },
        { text: 'All sons affected, no daughters', why: 'Y-linked pattern.' },
        { text: '50% of all children affected', why: 'Affected mother pattern.' },
        { text: '25% of all children affected', why: 'AR.' },
        { text: 'No children affected', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Daughters receive his X; sons receive his Y.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A child has microcytic anemia. Sequencing shows a normal β-globin coding sequence but a point mutation in AAUAAA downstream of the stop codon. Why is β-globin reduced?',
      choices: [
        { text: 'The ribosome cannot bind', why: 'Cap function.' },
        { text: 'Defective cleavage and polyadenylation → unstable mRNA', why: 'Correct.' },
        { text: 'A premature stop codon', why: 'Coding sequence normal.' },
        { text: 'Loss of a silencer', why: 'Would increase expression.' },
        { text: 'Abnormal splicing', why: 'Not at the poly(A) signal.' },
      ],
      answer: 1,
      explanation: 'β⁺-thalassemia mechanism.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A child has neonatal hypotonia and poor feeding, then insatiable appetite, obesity, small hands and hypogonadism. Which test result is expected?',
      choices: [
        { text: 'Paternal 15q11–q13 deletion or maternal UPD 15', why: 'Correct. Prader-Willi.' },
        { text: 'Maternal 15q11–q13 deletion', why: 'Angelman.' },
        { text: 'Paternal UPD 15', why: 'Angelman.' },
        { text: 'CGG repeat expansion in FMR1', why: 'Fragile X.' },
        { text: 'Trisomy 21', why: 'Down syndrome.' },
      ],
      answer: 0,
      explanation: 'Methylation analysis detects all PWS mechanisms.',
      omm: false,
    },
  ],
}
