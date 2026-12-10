// Source: FMM1/Genetics.zip › Linkage and Gene Mapping -  EAR-1.pptx — Everett Roark, PhD (48 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Slide 42 patient photo (cri du chat) not reproduced.

const recSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recombination and linkage. A parent carries A1 B1 on one homolog and A2 B2 on the other. Without a crossover between the loci, gametes are parental (A1B1, A2B2); a crossover in prophase I between A and B produces recombinant gametes (A1B2, A2B1). The farther apart two loci are, the more often a crossover falls between them: recombination frequency rises with distance until it plateaus at 50 percent, the value for unlinked genes. 1 percent recombination equals 1 centimorgan, roughly 1 megabase in humans">
<style>
.rc-t{fill:var(--ink);font-size:13px;font-weight:700}
.rc-s{fill:var(--muted);font-size:11px}
.rc-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="rc-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="rc-t" x="340" y="18" text-anchor="middle">Crossing over separates linked alleles in proportion to distance</text>
<rect x="30" y="44" width="200" height="14" rx="7" fill="var(--c4)" opacity="0.6"/>
<rect x="30" y="70" width="200" height="14" rx="7" fill="var(--c3)" opacity="0.6"/>
<line x1="70" y1="40" x2="70" y2="88" stroke="var(--ink)" stroke-width="2"/><line x1="190" y1="40" x2="190" y2="88" stroke="var(--ink)" stroke-width="2"/>
<text class="rc-b" x="70" y="36" text-anchor="middle">A</text><text class="rc-b" x="190" y="36" text-anchor="middle">B</text>
<text class="rc-s" x="70" y="104" text-anchor="middle">A1 / A2</text><text class="rc-s" x="190" y="104" text-anchor="middle">B1 / B2</text>
<path d="M115,52 L145,78 M115,78 L145,52" stroke="var(--c1)" stroke-width="2.5"/>
<text class="rc-s" x="130" y="124" text-anchor="middle">crossover (prophase I)</text>
<line x1="240" y1="64" x2="290" y2="44" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#rc-ar)"/>
<line x1="240" y1="70" x2="290" y2="96" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#rc-ar)"/>
<rect x="296" y="30" width="170" height="40" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="rc-b" x="306" y="48">Parental: A1B1, A2B2</text>
<text class="rc-s" x="306" y="62">no crossover between A and B</text>
<rect x="296" y="80" width="170" height="40" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="rc-b" x="306" y="98">Recombinant: A1B2, A2B1</text>
<text class="rc-s" x="306" y="112">crossover between A and B</text>
<text class="rc-s" x="490" y="50">θ = recombinants / total</text>
<text class="rc-s" x="490" y="66">1% = 1 cM (= 1 map unit)</text>
<text class="rc-s" x="490" y="82">≈ 1 Mb in humans (average)</text>
<text class="rc-s" x="490" y="98">θ = 5% → 95% parental</text>
<line x1="60" y1="270" x2="620" y2="270" stroke="var(--ink)"/>
<line x1="60" y1="150" x2="60" y2="270" stroke="var(--ink)"/>
<text class="rc-s" x="340" y="292" text-anchor="middle">physical distance between loci →</text>
<text class="rc-s" x="54" y="158" text-anchor="end">50%</text>
<text class="rc-s" x="54" y="274" text-anchor="end">0</text>
<line x1="60" y1="154" x2="620" y2="154" stroke="var(--line)" stroke-dasharray="4 3"/>
<path d="M60,270 C200,170 380,156 620,156" fill="none" stroke="var(--c4)" stroke-width="2.5"/>
<text class="rc-s" x="150" y="262">close: tightly linked (low θ)</text>
<text class="rc-s" x="430" y="148">plateau: behaves as unlinked (θ = 0.5)</text>
<text class="rc-s" x="420" y="196">far apart on one chromosome = syntenic</text>
<text class="rc-s" x="420" y="210">but may still assort independently</text>
</svg>`

export default {
  summary: [
    '**Linkage:** loci close together on a chromosome are inherited together and **violate independent assortment**; they are separated only by **crossing over in prophase I** of meiosis. **Recombination frequency (θ)** = recombinant offspring / total; **1% = 1 centimorgan (cM)** ≈ 1 Mb in humans on average. θ maxes out at **50%** (= unlinked).',
    '**Genetic (linkage) map ≠ physical map:** map distance comes from recombination, which is **~1.5× higher in oogenesis**, higher near **telomeres**, lower near **centromeres**, and boosted at **hot spots**. **Physical mapping** locates genes directly (cytogenetic deletions/translocations, somatic cell hybrids, positional cloning, sequence analysis).',
    '**Family linkage studies** follow highly **polymorphic, codominant** markers (RFLPs, **VNTRs/minisatellites** 9–80 bp, **STRs/microsatellites** 1–6 bp) alongside a disease; a person with the disease but the "wrong" marker allele is a **recombinant**. Phase (which marker allele travels with the disease in a parent) must be known: **informative matings**. Marker alleles linked to the disease **differ between families**.',
    '**LOD score** = log₁₀ (likelihood of the data if linked at θ / likelihood if unlinked, θ = 0.5). **LOD ≥ 3** (1000:1 odds) = linkage; **LOD ≤ −2** = linkage excluded. Scores from separate families **add**.',
    '**Linkage vs association:** linkage = loci travel together **within families** (marker allele can differ between families); **association** = a specific allele co-occurs with disease **in the population** (e.g., **HLA-B27** in ~90% of ankylosing spondylitis vs 5–10% of controls), often due to **linkage disequilibrium**. **GWAS** test millions of **SNPs** in cases vs controls for common, complex diseases.',
  ],
  sections: [
    {
      id: 'linkage',
      title: 'Linkage and recombination frequency',
      nodes: [
        {
          type: 'p',
          text: 'Mendel\'s genes behaved like independent particles, but genes are actually parts of chromosomes. Loci in the **same region** of a chromosome tend to be inherited together and don\'t follow **independent assortment**. They become separated only when a **crossover** during **prophase I** of meiosis falls between them. The closer the loci, the less likely that is.',
        },
        { type: 'svg', title: 'Recombination and map distance', svg: recSvg },
        { type: 'slide', n: 7, caption: 'Linked loci: without a crossover between A and B, gametes keep the parental combinations; a crossover makes recombinants.', identify: ['Parental chromosomes A1B1 / A2B2', 'Crossover', 'Recombinant gametes A1B2, A2B1'] },
        { type: 'slide', n: 10, caption: 'Recombination frequency from 50 meioses: crossovers in some meiotic cells produce the recombinant fraction.', identify: ['Meioses with no crossover (all parental)', 'Meioses with a single crossover (half recombinant)', 'Frequency of recombination calculation'] },
        {
          type: 'table',
          title: 'Units and terms',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Recombination frequency (θ)**', 'Fraction of offspring with a recombinant combination. θ = 5% → 5% receive A1B2 or A2B1, 95% receive A1B1 or A2B2'],
            ['**Centimorgan (cM)**', '**1 cM = 1% recombination = 1 map unit**; in humans on average ≈ **1 Mb** (1,000,000 bp)'],
            ['**Syntenic**', 'On the **same chromosome**'],
            ['**Linked**', 'Close enough that θ < 50% (recombine less than independently assorting genes)'],
            ['**Linkage group**', 'All genes on one chromosome'],
            ['**Genetic map**', 'Linear order of genes spaced in proportion to recombination frequency'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Syntenic vs linked',
          text: 'Slide 9 defines syntenic loci as "on the same chromosome; less than 50 cM apart." **Syntenic** only means **on the same chromosome**, however far apart. Two syntenic loci at opposite ends of chromosome 1 have so many crossovers between them that they recombine ~50% of the time, so they are syntenic but **not linked**. "**Linked**" is the term for loci close enough to recombine less than 50% of the time. Also, 1 cM ≈ 1 Mb is only an **average**; the ratio varies widely along chromosomes and between sexes.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why recombination can never exceed 50%',
          text: 'A single crossover between two loci involves only **two of the four chromatids**, so even if a crossover happens in every meiosis, only half the gametes are recombinant. Multiple crossovers between distant loci randomize them further, and the fraction settles at 50%: exactly what independent assortment of genes on different chromosomes gives. Double crossovers between two loci restore the parental arrangement, so map distances based on θ **underestimate** large distances.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Why genetic distance ≠ physical distance',
          head: ['Factor', 'Effect'],
          rows: [
            ['Sex', 'Crossovers are ~**1.5× more common in oogenesis** than spermatogenesis → female maps are longer'],
            ['Position', '**More** crossovers near chromosome **ends**, **fewer near centromeres** (heterochromatin)'],
            ['Hot spots', 'Some regions have very high recombination'],
          ],
        },
        { type: 'slide', n: 23, caption: 'Genetic vs physical distance: little recombination in heterochromatin around the centromere stretches the physical map relative to the genetic map.', identify: ['Physical map (Mb)', 'Genetic map (cM)', 'Heterochromatin with little recombination'] },
      ],
    },
    {
      id: 'families',
      title: 'Linkage studies in families',
      nodes: [
        {
          type: 'p',
          text: 'Human mapping is hard: disease genes are rare (few families), many are recessive (heterozygotes can\'t be seen), families are small, and we can\'t do test crosses. The solution since the 1980s has been **polymorphic DNA markers** whose alleles can be followed through a pedigree alongside the disease.',
        },
        {
          type: 'table',
          title: 'Marker types',
          head: ['Marker', 'What it is', 'Use'],
          rows: [
            ['**RFLP**', 'Restriction fragment length polymorphism: a SNP that creates or destroys a restriction site → different fragment sizes', 'Early linkage studies (e.g., Huntington, 1983)'],
            ['**VNTR** (minisatellite)', 'Repeat unit **9–80 bp**, non-coding; repeat number varies between people', '**DNA fingerprinting**'],
            ['**STR / STRP** (microsatellite)', 'Repeat unit **1–6 bp**, whole region < 150 bp; highly variable', 'Forensics (CODIS), paternity, linkage, chimerism after transplant (beyond)'],
            ['**SNP**', 'Single-nucleotide polymorphism', 'GWAS arrays'],
          ],
        },
        {
          type: 'list',
          title: 'A useful marker is',
          items: [
            '**Codominant**: homozygotes and heterozygotes can be told apart.',
            '**Numerous**: so one lies close to any disease gene.',
            '**Highly polymorphic**: many alleles, so most parents are heterozygous (informative).',
          ],
        },
        { type: 'slide', n: 19, caption: 'NF1 and a marker (alleles 1 and 2): 1 of 8 grandchildren (III-6) is recombinant → θ = 12.5%.', identify: ['I-1 affected, marker 1,2', 'II-2 affected, inherited allele 1 with the disease', 'III-6: affected but 2,2 = recombinant', 'Gel: allele 1 tracks with NF1'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Reading the NF1 pedigree (step by step)',
          items: [
            'Affected grandfather I-1 is 1,2; unaffected grandmother I-2 is 2,2.',
            'Affected II-2 is 1,2, so she got **allele 1 from her affected father along with the NF1 allele**: in II-2, NF1 is in **phase** with marker allele 1.',
            'Her husband is 2,2, so every child gets allele 2 from him; what matters is which allele each child got **from II-2**.',
            'Children who got allele 1 should be affected and those who got allele 2 unaffected. **III-6** is affected but has 2,2 → a **recombinant**.',
            '1 recombinant / 8 offspring = **θ ≈ 0.125 → ~12.5 cM** between NF1 and the marker.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Informative vs uninformative matings: you can only trace the marker if the affected parent is heterozygous and phase can be followed.', identify: ['Uninformative mating (A)', 'Informative mating (B)'] },
        { type: 'slide', n: 30, caption: 'The marker allele that travels with the disease can differ between families.', identify: ['Family A: disease with allele 1', 'Family B: disease with a different allele'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Using linkage for prediction',
          text: 'Before a gene is cloned, a linked marker can predict who inherited a disease allele in a family, but with an error rate equal to θ (the chance of recombination between marker and gene). Using **flanking markers** on both sides reduces errors, because a single recombination is then detected. Once the gene is known, direct mutation testing replaces linkage.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'lod',
      title: 'LOD scores',
      nodes: [
        {
          type: 'p',
          text: 'Small families make chance co-segregation easy. The **LOD score** (logarithm of the odds) asks how much more likely the observed pedigree data are if the loci are linked at a given θ than if they are unlinked (θ = 0.5).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'LOD = Z = log₁₀ [ L(data | θ) / L(data | θ = 0.5) ]',
          items: [
            'Calculated for a range of θ values; the θ giving the highest Z is the best estimate of distance.',
            '**Z ≥ 3** → odds ≥ **1000 : 1** in favor of linkage → **linked**.',
            '**Z ≤ −2** → odds ≥ 100 : 1 against → linkage **excluded** at that θ.',
            'Between −2 and 3 → inconclusive; study more families.',
            'Because they are logarithms, **LOD scores from different families add** (likelihoods multiply).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'The log slide is written backwards',
          text: 'Slide 28 lists "Log₁₀ 4 = 10000," "Log₁₀ 3 = 1000," etc. That reverses the notation: it should read **10⁴ = 10,000** (so **log₁₀ 10,000 = 4**), **log₁₀ 1000 = 3**, log₁₀ 1 = 0, log₁₀ 0.01 = −2. The point stands: a LOD of 3 means 1000:1 odds, and a LOD of −2 means 1:100.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Quick LOD example (beyond lecture)',
          text: 'In a fully informative family of 10 meioses with **no recombinants**: L(θ = 0) = 1 and L(θ = 0.5) = (½)¹⁰ = 1/1024. LOD = log₁₀(1024) ≈ **3.0**: about ten informative meioses without a recombinant are needed to declare linkage.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'association',
      title: 'Linkage disequilibrium, association and GWAS',
      nodes: [
        {
          type: 'table',
          head: ['Concept', 'Linkage', 'Association'],
          rows: [
            ['Question', 'Do two **loci** travel together through **families**?', 'Does a specific **allele** occur more often with a disease in the **population**?'],
            ['Unit of study', 'Pedigrees (meioses)', 'Cases vs controls'],
            ['Which allele?', 'Can be **different in each family**', 'The **same allele** across the population'],
            ['Typical use', 'Rare, single-gene (Mendelian) diseases', 'Common, complex diseases (diabetes, heart disease, cancer)'],
            ['Example', 'NF1 with a marker (θ = 12.5%)', '**HLA-B27** and ankylosing spondylitis'],
          ],
        },
        {
          type: 'p',
          text: '**Linkage disequilibrium (LD)** is the **non-random association of alleles at different loci** in a population: certain allele combinations (haplotypes) occur together more often than chance predicts. It arises when a disease mutation arose on a particular ancestral chromosome and too few generations have passed for recombination to separate it from nearby alleles. LD is what makes **association** detectable with nearby markers.',
        },
        { type: 'slide', n: 35, caption: 'HLA-B27 is present in ~90% of European Americans with ankylosing spondylitis vs 5–10% of the general population.', identify: ['HLA-B27 association', 'Spinal ankylosis (bamboo spine)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'HLA disease associations worth memorizing (beyond lecture)',
          items: [
            '**B27**: ankylosing spondylitis, reactive arthritis, psoriatic arthritis, IBD-associated arthritis (PAIR).',
            '**DR3 and DR4**: type 1 diabetes (DR4 also rheumatoid arthritis).',
            '**DQ2 / DQ8**: celiac disease.',
            '**DR2 (DRB1*15)**: multiple sclerosis, Goodpasture.',
            '**B57:01**: abacavir hypersensitivity. **B15:02**: carbamazepine SJS/TEN in Southeast Asian patients.',
            'Association ≠ causation: most HLA-B27-positive people never get AS.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Genome-wide association studies',
          head: ['Aspect', 'Detail'],
          rows: [
            ['Method', 'Microarrays genotype **millions of SNPs** across the genome; compare allele frequencies in **affected vs unaffected** people'],
            ['Strengths', 'Works for **common, complex** diseases where linkage fails; no need to pick candidate genes or recruit families; groundwork for personalized medicine'],
            ['Drawbacks', '**Spurious associations** (multiple testing; requires genome-wide significance p < 5 × 10⁻⁸, beyond); must correct for age, sex, **ancestry (population stratification)**; imprecise disease definitions; inadequate sample sizes; hits usually mark LD blocks, not causal variants'],
          ],
        },
      ],
    },
    {
      id: 'physical',
      title: 'Physical mapping',
      nodes: [
        {
          type: 'table',
          head: ['Method', 'How it localizes a gene'],
          rows: [
            ['**Chromosome morphology: heteromorphism**', 'A visible chromosome variant co-segregates with a trait (first human autosomal assignment: **Duffy blood group** on chromosome 1 with the "uncoiler" variant, 1968)'],
            ['**Deletions**', 'A disease consistently seen with a cytogenetic deletion (e.g., **cri du chat**, 5p−); **overlapping deletions** that all cause the disease narrow the gene to the **shared region**'],
            ['**Translocations**', 'A **balanced** translocation that breaks a gene causes disease; the **breakpoint** marks the gene (e.g., DMD found partly this way; beyond). Unbalanced translocations duplicate/lose material'],
            ['**Somatic cell hybridization**', 'Fuse mouse + human cells (Sendai virus or PEG); hybrids randomly lose human chromosomes; correlate a human gene product with the retained chromosome'],
            ['**Positional cloning**', 'Start from a linked marker, clone and sequence the surrounding region (often several Mb), use genome data to pick candidate genes'],
            ['**Computer analysis of coding regions**', 'Find transcription start sites, stop codons, intron–exon boundaries, gene-family motifs; then **screen affected people for mutations**'],
          ],
        },
        { type: 'slide', n: 43, caption: 'Deletion mapping: the region shared by all overlapping deletions that cause the disease contains the gene.', identify: ['Overlapping deletions', 'Shared region = gene location'] },
        { type: 'slide', n: 46, caption: 'Somatic cell hybrid mapping: fused mouse-human cells lose human chromosomes; the gene product tracks one chromosome.', identify: ['Mouse and human cells fused', 'Hybrid clones retaining different human chromosomes', 'Enzyme activity correlated with one chromosome'] },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Two loci show 8% recombination in family studies. Their genetic distance is:',
      choices: [
        { text: '0.8 cM', why: 'Off by tenfold.' },
        { text: '8 cM', why: 'Correct.' },
        { text: '80 cM', why: 'Off by tenfold.' },
        { text: '8 Mb exactly', why: '≈ 8 Mb on average, but cM is the genetic unit and the Mb conversion is approximate.' },
        { text: 'Unlinked', why: 'Unlinked = 50%.' },
      ],
      answer: 1,
      explanation: '1% recombination = 1 cM.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The maximum recombination frequency between two loci is:',
      choices: [
        { text: '25%', why: 'No.' },
        { text: '50%', why: 'Correct.' },
        { text: '75%', why: 'No.' },
        { text: '100%', why: 'A crossover involves only 2 of 4 chromatids.' },
        { text: 'It depends only on chromosome length', why: 'Caps at 50%.' },
      ],
      answer: 1,
      explanation: '50% = independent assortment (unlinked).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Crossing over occurs during:',
      choices: [
        { text: 'Mitotic metaphase', why: 'Not meiotic recombination.' },
        { text: 'Prophase I of meiosis', why: 'Correct.' },
        { text: 'Anaphase II', why: 'Sister chromatids separate.' },
        { text: 'S phase', why: 'DNA replication.' },
        { text: 'Telophase I', why: 'Too late.' },
      ],
      answer: 1,
      explanation: 'Homologs synapse (pachytene) and exchange segments at chiasmata.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A LOD score of 3.5 for a marker and a disease means:',
      choices: [
        { text: 'The loci are 3.5 cM apart', why: 'LOD isn\'t a distance.' },
        { text: 'Linkage is supported with odds greater than 1000:1', why: 'Correct.' },
        { text: 'Linkage is excluded', why: 'That would be ≤ −2.' },
        { text: 'The marker causes the disease', why: 'Linkage ≠ causation.' },
        { text: 'The result is inconclusive', why: 'Above the threshold of 3.' },
      ],
      answer: 1,
      explanation: 'LOD ≥ 3 = linkage (10³ odds).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about recombination along chromosomes is true?',
      choices: [
        { text: 'It is evenly distributed', why: 'It isn\'t.' },
        { text: 'It is more frequent near centromeres', why: 'Less frequent there.' },
        { text: 'It is about 1.5× more frequent in oogenesis than in spermatogenesis', why: 'Correct.' },
        { text: 'It never occurs in males', why: 'Occurs in both.' },
        { text: '1 cM always equals exactly 1 Mb', why: 'Only an average.' },
      ],
      answer: 2,
      explanation: 'Female maps are longer; hot spots and telomeric regions have more crossovers.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Microsatellite (STR) markers have repeat units of:',
      choices: [
        { text: '1–6 bp', why: 'Correct.' },
        { text: '9–80 bp', why: 'Minisatellites (VNTRs).' },
        { text: '1–2 kb', why: 'Too large.' },
        { text: 'A single nucleotide', why: 'SNPs aren\'t repeats.' },
        { text: '300 bp', why: 'Alu elements.' },
      ],
      answer: 0,
      explanation: 'STRs: 1–6 bp units in < 150 bp regions; very polymorphic.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The ideal genetic marker for linkage analysis is:',
      choices: [
        { text: 'Dominant and rare', why: 'Need codominant and polymorphic.' },
        { text: 'Codominant, numerous and highly polymorphic', why: 'Correct.' },
        { text: 'Located on a different chromosome than the gene', why: 'Must be close.' },
        { text: 'Monomorphic', why: 'Uninformative.' },
        { text: 'Inside a coding exon only', why: 'Not required.' },
      ],
      answer: 1,
      explanation: 'So that parents are heterozygous and alleles can be traced.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'HLA-B27 is found in 90% of people with ankylosing spondylitis and 8% of controls. This is an example of:',
      choices: [
        { text: 'Linkage', why: 'Linkage is within families.' },
        { text: 'Association', why: 'Correct.' },
        { text: 'Locus heterogeneity', why: 'Not the concept.' },
        { text: 'Penetrance', why: 'Not the concept.' },
        { text: 'Anticipation', why: 'Not the concept.' },
      ],
      answer: 1,
      explanation: 'A population-level statistical relationship between an allele and a disease.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Linkage disequilibrium refers to:',
      choices: [
        { text: 'Random association of alleles at two loci', why: 'That is equilibrium.' },
        { text: 'Non-random association of alleles at different loci in a population', why: 'Correct.' },
        { text: 'Failure of homologs to pair', why: 'Not the concept.' },
        { text: 'Unequal crossing over', why: 'Different concept.' },
        { text: 'Recombination frequency of 50%', why: 'Unlinked.' },
      ],
      answer: 1,
      explanation: 'Certain haplotypes appear together more often than expected.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In somatic cell hybridization mapping, which observation localizes a human gene?',
      choices: [
        { text: 'The human enzyme is present only in hybrids retaining a particular human chromosome', why: 'Correct.' },
        { text: 'Mouse chromosomes are lost', why: 'Human chromosomes are lost.' },
        { text: 'The gene has a high LOD score', why: 'Linkage method.' },
        { text: 'A SNP is associated in cases', why: 'GWAS.' },
        { text: 'The gene is in a recombination hot spot', why: 'Not the method.' },
      ],
      answer: 0,
      explanation: 'Correlate product presence with retained chromosome.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Several patients with the same disease have different overlapping deletions on chromosome 11p. Where is the gene most likely located?',
      choices: [
        { text: 'In the region deleted in only one patient', why: 'Not shared.' },
        { text: 'In the region deleted in all patients', why: 'Correct.' },
        { text: 'Outside all deletions', why: 'Unlikely.' },
        { text: 'On chromosome 11q', why: 'Not deleted.' },
        { text: 'It can\'t be inferred from deletions', why: 'Deletion mapping does this.' },
      ],
      answer: 1,
      explanation: 'The smallest region of overlap (e.g., WAGR → WT1 at 11p13).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which study design is best for finding common variants that modestly raise risk of type 2 diabetes?',
      choices: [
        { text: 'Linkage analysis in a single large family', why: 'Works for rare Mendelian diseases.' },
        { text: 'Genome-wide association study', why: 'Correct.' },
        { text: 'Somatic cell hybridization', why: 'Physical mapping.' },
        { text: 'Karyotype', why: 'Too low resolution.' },
        { text: 'Deletion mapping', why: 'Requires deletions.' },
      ],
      answer: 1,
      explanation: 'GWAS compares SNP allele frequencies in cases vs controls.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'In a three-generation family with an autosomal dominant neuropathy, the affected father is heterozygous (1,2) for a marker; his affected father had allele 1 with the disease. Of his 10 children, 5 are affected: 4 inherited allele 1 and 1 inherited allele 2. Of the 5 unaffected, 4 inherited allele 2 and 1 inherited allele 1. What is the recombination frequency?',
      choices: [
        { text: '10%', why: 'Counts only one recombinant.' },
        { text: '20%', why: 'Correct.' },
        { text: '40%', why: 'Overcounts.' },
        { text: '50%', why: 'Would mean unlinked.' },
        { text: 'Cannot be determined without the mother', why: 'Phase is known from the grandfather.' },
      ],
      answer: 1,
      explanation: 'Phase: disease with allele 1. Recombinants: affected with allele 2 (1) + unaffected with allele 1 (1) = 2/10 = **20% (20 cM)**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A researcher reports that a marker allele 5 co-segregates with a dominant disease in family A, while allele 2 of the same marker co-segregates with the disease in family B. The combined LOD score is 4.2. How should this be interpreted?',
      choices: [
        { text: 'The marker is not linked because the alleles differ', why: 'Different families can carry different phases.' },
        { text: 'The marker is linked; the allele in phase with the disease can differ between families', why: 'Correct.' },
        { text: 'This proves association', why: 'Association requires the same allele in the population.' },
        { text: 'A LOD of 4.2 means the loci are 4.2 cM apart', why: 'LOD is odds, not distance.' },
        { text: 'The disease shows locus heterogeneity', why: 'Both families map to the same marker.' },
      ],
      answer: 1,
      explanation: 'Linkage concerns loci, not specific alleles; LOD > 3 supports linkage (odds ~16,000:1).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 24-year-old man with chronic low back pain and morning stiffness that improves with exercise has bilateral sacroiliitis on MRI. He asks whether his HLA-B27-positive brother will get the disease. Which statement is most accurate?',
      choices: [
        { text: 'Yes; HLA-B27 causes ankylosing spondylitis in all carriers', why: 'Most carriers never develop AS.' },
        { text: 'His risk is increased, but HLA-B27 is an association, and most B27-positive people never develop AS', why: 'Correct.' },
        { text: 'No; HLA-B27 is unrelated', why: 'Strongly associated.' },
        { text: 'AS is X-linked', why: 'No.' },
        { text: 'A LOD score is needed to answer', why: 'Not relevant to individual risk.' },
      ],
      answer: 1,
      explanation: '~90% of AS patients are B27+, but only a few percent of B27+ people (higher if a relative is affected) develop AS.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A girl with a rare syndrome has a balanced translocation t(X;21) with the X breakpoint at Xp21. Her karyotyped parents are normal. She also has muscle weakness and very high CK. What does the breakpoint most likely tell the geneticist?',
      choices: [
        { text: 'The disease gene lies on chromosome 21', why: 'The X breakpoint disrupted Xp21.' },
        { text: 'A gene at Xp21 (dystrophin) has been disrupted, and the normal X is preferentially inactivated', why: 'Correct.' },
        { text: 'The translocation is unrelated because it is balanced', why: 'Balanced breaks can disrupt genes.' },
        { text: 'She has Turner syndrome', why: 'Two X chromosomes are present.' },
        { text: 'Linkage disequilibrium', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'Translocation breakpoints localize genes (physical mapping). In X;autosome translocations the normal X is usually inactivated, so the girl expresses the X-linked disease.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A GWAS of 2,000 cases and 2,000 controls finds a SNP with p = 0.001 for association with migraine. When the analysis is restricted to people of a single ancestry, the association disappears. What is the most likely explanation?',
      choices: [
        { text: 'The SNP causes migraine', why: 'The signal vanished with ancestry control.' },
        { text: 'Population stratification produced a spurious association', why: 'Correct.' },
        { text: 'The SNP is in tight linkage with a migraine gene', why: 'Would persist within ancestry.' },
        { text: 'The LOD score was negative', why: 'GWAS doesn\'t use LOD.' },
        { text: 'Recombination hot spot', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'Allele frequencies differ by ancestry; uneven case/control ancestry creates false hits. Also p = 0.001 is far from genome-wide significance (5 × 10⁻⁸).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'In a family studied for a dominant disease, investigators calculate LOD scores at several θ values for a marker: θ = 0.0: −4.1; θ = 0.1: −2.3; θ = 0.2: −0.9; θ = 0.3: −0.2. What do they conclude?',
      choices: [
        { text: 'The marker is tightly linked to the gene', why: 'Scores are negative.' },
        { text: 'Linkage is excluded within about 10 cM of the marker; farther linkage is undetermined', why: 'Correct.' },
        { text: 'The marker is the disease gene', why: 'No.' },
        { text: 'Linkage is proven at θ = 0.3', why: '−0.2 is inconclusive.' },
        { text: 'LOD scores can\'t be negative', why: 'They can.' },
      ],
      answer: 1,
      explanation: 'Z ≤ −2 excludes linkage at that θ (0 and 0.1); larger θ values remain inconclusive.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A newborn with a high-pitched, cat-like cry, microcephaly and hypertelorism has a karyotype showing a terminal deletion of 5p. How has this condition contributed to gene mapping?',
      choices: [
        { text: 'Overlapping 5p deletions in different patients narrow the critical region for each feature', why: 'Correct.' },
        { text: 'By LOD score analysis in large families', why: 'It is usually de novo.' },
        { text: 'Via GWAS', why: 'Not the method.' },
        { text: 'Via linkage disequilibrium with HLA', why: 'No.' },
        { text: 'It can\'t inform mapping', why: 'Deletion mapping is a physical mapping method.' },
      ],
      answer: 0,
      explanation: '**Cri du chat** (5p−): deletion mapping localized the cry and the intellectual-disability regions.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A mother and her son both have a dominant eye disease. A marker 1 cM from the gene was used for prenatal prediction in the son\'s pregnant sister, who is also affected. What is the main source of error in the prediction?',
      choices: [
        { text: 'About 1% chance of recombination between the marker and the gene', why: 'Correct.' },
        { text: 'The marker allele changes with age', why: 'No.' },
        { text: 'LOD scores below 3', why: 'Linkage already established.' },
        { text: 'Germline mosaicism is certain', why: 'Not certain.' },
        { text: 'The marker causes the disease', why: 'It\'s a marker.' },
      ],
      answer: 0,
      explanation: 'Prediction error ≈ θ; flanking markers on both sides reduce it.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
