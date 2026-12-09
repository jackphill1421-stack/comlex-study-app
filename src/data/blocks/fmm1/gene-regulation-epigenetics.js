// Source: FMM1/Genetics.zip › Gene Regulation and Epigenetics  -  Roark.pptx — Everett Roark, PhD (49 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const chromSvg = `
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open versus closed chromatin. Euchromatin: nucleosomes spaced out, histone tails acetylated by HATs (acetyl groups neutralize lysine positive charge so DNA binds less tightly), H3K4 methylation, unmethylated CpG promoter, transcription factors and RNA polymerase II can bind: gene ON. Heterochromatin: tightly packed nucleosomes, histones deacetylated by HDACs, H3K9 or H3K27 methylation, methylated CpG islands bound by methyl-binding proteins: gene OFF. Remodelers such as SWI/SNF slide nucleosomes to expose promoters">
<style>
.cs-t{fill:var(--ink);font-size:13px;font-weight:700}
.cs-s{fill:var(--muted);font-size:11px}
.cs-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="cs-t" x="340" y="18" text-anchor="middle">Chromatin decides access: open (on) vs closed (off)</text>
<rect x="20" y="34" width="310" height="236" rx="10" fill="var(--fill2)" stroke="var(--line)"/>
<text class="cs-b" x="175" y="54" text-anchor="middle">Euchromatin: gene ON</text>
<path d="M30,110 C60,80 80,140 110,110 S160,80 190,110 S250,140 320,110" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="80" cy="110" r="16" fill="var(--fill5)" stroke="var(--ink)"/><circle cx="250" cy="110" r="16" fill="var(--fill5)" stroke="var(--ink)"/>
<text class="cs-s" x="80" y="88" text-anchor="middle">Ac Ac</text><text class="cs-s" x="250" y="88" text-anchor="middle">Ac</text>
<rect x="134" y="96" width="92" height="28" rx="6" fill="var(--c3)" opacity="0.8"/>
<text class="cs-s" x="180" y="114" text-anchor="middle" style="fill:var(--paper)">Pol II + TFs</text>
<text class="cs-s" x="40" y="156">• histone acetylation (HATs): Ac</text>
<text class="cs-s" x="40" y="172">  neutralizes lysine (+) → DNA loosens</text>
<text class="cs-s" x="40" y="188">• H3K4 methylation (activating mark)</text>
<text class="cs-s" x="40" y="204">• unmethylated CpG promoter</text>
<text class="cs-s" x="40" y="220">• remodelers (SWI/SNF) slide nucleosomes</text>
<text class="cs-s" x="40" y="236">• variant histones H2A.Z, H3.3</text>
<text class="cs-s" x="40" y="252">• light-staining, gene-rich</text>
<rect x="350" y="34" width="310" height="236" rx="10" fill="var(--fill1)" stroke="var(--line)"/>
<text class="cs-b" x="505" y="54" text-anchor="middle">Heterochromatin: gene OFF</text>
<g fill="var(--fill5)" stroke="var(--ink)">
<circle cx="420" cy="104" r="15"/><circle cx="452" cy="104" r="15"/><circle cx="484" cy="104" r="15"/><circle cx="516" cy="104" r="15"/><circle cx="548" cy="104" r="15"/><circle cx="580" cy="104" r="15"/>
</g>
<text class="cs-s" x="500" y="80" text-anchor="middle">Me (CpG) · H3K9me3 · no Ac</text>
<text class="cs-s" x="370" y="156">• histone deacetylation (HDACs)</text>
<text class="cs-s" x="370" y="172">• H3K9me3 / H3K27me3 (repressive)</text>
<text class="cs-s" x="370" y="188">• DNA methylation at CpG (DNMTs):</text>
<text class="cs-s" x="370" y="204">  blocks TFs, recruits MBD repressors</text>
<text class="cs-s" x="370" y="220">• tightly packed nucleosomes</text>
<text class="cs-s" x="370" y="236">• X inactivation, imprinting,</text>
<text class="cs-s" x="370" y="252">  centromeres; dark-staining</text>
</svg>`

const procSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pre-mRNA processing in the nucleus: a 7-methylguanosine 5-prime cap is added (translation initiation, stability, export); introns are removed by the spliceosome (snRNPs) at GU...AG boundaries and exons are joined, with alternative splicing creating different proteins from one gene; a poly-A tail is added after cleavage at AAUAAA (stability); RNA editing can change bases, for example apolipoprotein B C to U in intestine creating a stop codon so apoB-48 instead of apoB-100">
<style>
.pr-t{fill:var(--ink);font-size:13px;font-weight:700}
.pr-s{fill:var(--muted);font-size:11px}
.pr-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="pr-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="pr-t" x="340" y="18" text-anchor="middle">From pre-mRNA to mature mRNA</text>
<text class="pr-s" x="20" y="54">pre-mRNA</text>
<rect x="80" y="42" width="70" height="18" fill="var(--c4)" opacity="0.8"/><rect x="150" y="47" width="80" height="8" fill="var(--line)"/>
<rect x="230" y="42" width="70" height="18" fill="var(--c4)" opacity="0.8"/><rect x="300" y="47" width="80" height="8" fill="var(--line)"/>
<rect x="380" y="42" width="70" height="18" fill="var(--c4)" opacity="0.8"/>
<text class="pr-s" x="115" y="76" text-anchor="middle">exon 1</text><text class="pr-s" x="190" y="76" text-anchor="middle">intron (GU…AG)</text><text class="pr-s" x="265" y="76" text-anchor="middle">exon 2</text><text class="pr-s" x="415" y="76" text-anchor="middle">exon 3</text>
<line x1="265" y1="84" x2="265" y2="112" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#pr-ar)"/>
<text class="pr-s" x="86" y="134" text-anchor="end">mature mRNA</text>
<circle cx="100" cy="130" r="8" fill="var(--c1)"/>
<rect x="110" y="122" width="60" height="16" fill="var(--c4)" opacity="0.8"/><rect x="170" y="122" width="60" height="16" fill="var(--c4)" opacity="0.8"/><rect x="230" y="122" width="60" height="16" fill="var(--c4)" opacity="0.8"/>
<text class="pr-s" x="300" y="135">AAAAAA…</text>
<text class="pr-b" x="100" y="160" text-anchor="middle">5′ cap</text>
<text class="pr-b" x="330" y="160" text-anchor="middle">poly(A) tail</text>
<rect x="460" y="34" width="200" height="186" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="pr-b" x="472" y="54">Processing step → job</text>
<text class="pr-s" x="472" y="74">5′ m7G cap → translation start,</text>
<text class="pr-s" x="472" y="88">stability, nuclear export</text>
<text class="pr-s" x="472" y="108">Splicing (snRNPs) → remove</text>
<text class="pr-s" x="472" y="122">introns; alternative splicing</text>
<text class="pr-s" x="472" y="136">→ many proteins per gene</text>
<text class="pr-s" x="472" y="156">Poly(A) tail (after AAUAAA)</text>
<text class="pr-s" x="472" y="170">→ STABILITY in cytoplasm</text>
<text class="pr-s" x="472" y="190">Editing → e.g., apoB-48</text>
<text class="pr-s" x="472" y="204">(intestine: C→U makes a stop)</text>
<text class="pr-s" x="20" y="196">rRNA and tRNA are also cut from longer precursors and chemically modified;</text>
<text class="pr-s" x="20" y="212">snoRNAs guide rRNA modification.</text>
</svg>`

export default {
  summary: [
    '**Genome → transcriptome → proteome.** The **transcriptome** (all RNAs a cell makes) differs by cell type and changes with cell state (stress, cancer, signals); it can be measured with microarrays/RNA-seq. Only ~**1.5%** of the human genome codes for protein; ~3% is regulatory; most genes are **discontinuous** (introns).',
    '**Epigenetics** = heritable changes in gene expression without changes in DNA sequence: **histone modifications** (acetylation → **on**; deacetylation → off; methylation **on or off depending on the residue**), **DNA methylation** at **CpG** (→ off), chromatin remodeling (SWI/SNF), imprinting, X inactivation, RNA interference (miRNA/siRNA). The agouti mouse shows maternal diet (methyl donors) changing offspring coat color and weight via methylation.',
    '**Transcriptional control** is mostly **positive**: chromatin is off by default, and **activators** binding **enhancers** (cis elements) recruit coactivators and **RNA polymerase II** to the promoter (TATA box); **repressors** bind **silencers**. Cis = DNA sequences on the same molecule; trans = diffusible proteins/RNAs.',
    '**RNA processing:** **5′ cap** (translation initiation, stability, export), **splicing** of introns by snRNPs (**alternative splicing** → many proteins per gene), **poly(A) tail** (cytoplasmic **stability**), **cutting** of rRNA/tRNA precursors, and **chemical modification/RNA editing** (**apoB-100** in liver vs **apoB-48** in intestine from a C→U edit creating a stop codon).',
    '**RNA types:** rRNA (~80% of cellular RNA), tRNA, mRNA (~4%), snRNA (splicing), snoRNA (rRNA modification), **miRNA** (block translation or degrade target mRNAs). **Translation** reads 64 codons (**almost universal**; mitochondria differ) into protein; side-chain chemistry drives folding (primary → quaternary structure).',
  ],
  sections: [
    {
      id: 'genome',
      title: 'Genome, transcriptome, proteome',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition'],
          rows: [
            ['**Genome**', 'Total genetic content of an organism (~3 billion bp; sequencing went from a decade and ~$3 billion to weeks and < $1,000)'],
            ['**Transcriptome**', 'Full set of unique RNA transcripts a cell or individual produces (mRNA, rRNA, tRNA, others). **Different for each cell type**, altered by cell state (stress, cancer, external signals), partly inherited from the parent cell'],
            ['**Proteome**', 'Entire set of proteins expressed'],
          ],
        },
        {
          type: 'table',
          title: 'The human genome by function',
          head: ['Fraction', 'Content'],
          rows: [
            ['~**1.5%**', 'Protein-coding sequence (exons)'],
            ['~3%', 'Gene regulatory regions'],
            ['> 50%', 'Non-coding sequence, including repeats (lecture); in fact ~98% is non-protein-coding (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Transcriptome in disease: ERG in prostate cancer',
          text: 'The lecture\'s example: **ERG** (an ETS transcription factor) is frequently **overexpressed** in prostate cancer, usually from a **TMPRSS2-ERG gene fusion** that puts ERG under an **androgen-responsive** promoter (beyond). It is also a nuclear immunostain marker for prostate cancer (see Epithelium II). Transcriptome profiling (e.g., Oncotype DX, PAM50 in breast cancer) now guides treatment (beyond).',
        },
      ],
    },
    {
      id: 'epigenetics',
      title: 'Epigenetics: chromatin and DNA methylation',
      nodes: [
        { type: 'slide', n: 1, caption: 'Genetically identical agouti mice: the mother of the brown, lean mouse ate a methyl-donor-supplemented diet; the yellow, obese mouse\'s mother did not.', identify: ['Yellow obese mouse (Avy hypomethylated)', 'Brown lean mouse (Avy methylated)'] },
        {
          type: 'p',
          text: '**Epigenetics**: heritable changes in gene expression or cellular phenotype caused by mechanisms **other than changes in the DNA sequence**. Most of a chromosome is already "off" because histones and other proteins package it; transcription requires the chromatin to be **remodeled**. That is why much transcriptional control is **positive**: the right combination of activators has to open a gene.',
        },
        { type: 'svg', title: 'Open vs closed chromatin', svg: chromSvg },
        { type: 'slide', n: 12, caption: 'Heterochromatin vs euchromatin: the genome must be accessed before a gene can be transcribed.', identify: ['Heterochromatin (packed)', 'Euchromatin (accessible)'] },
        { type: 'slide', n: 14, caption: 'SWI/SNF chromatin remodelers use ATP to slide, loosen or restructure nucleosomes.', identify: ['Sliding exposes DNA', 'DNA pulled off nucleosome', 'Nucleosome dimer forms'] },
        { type: 'slide', n: 16, caption: 'Histone acetylation (HAT) neutralizes the positive charge of lysine, loosening DNA.', identify: ['Acetylated lysine', 'HAT', 'Histone deacetylation'] },
        { type: 'slide', n: 17, caption: 'DNA methylation of cytosine at CG dinucleotides silences genes.', identify: ['5-methylcytosine', 'CpG', 'Methyltransferase (SAM donor)'] },
        {
          type: 'table',
          title: 'Epigenetic mechanisms',
          head: ['Mechanism', 'Effect', 'How'],
          rows: [
            ['**Histone acetylation** (HATs)', '**ON**', 'Acetyl group **neutralizes lysine\'s positive charge** → histones grip negatively charged DNA less tightly; also docking sites for activators. **HDACs** remove it → off'],
            ['**Histone phosphorylation**', 'Mostly ON (lecture); context-dependent', 'Adds negative charge'],
            ['**Histone methylation**', '**ON or OFF depending on site** (see note)', 'H3K4me3 at active promoters; H3K9me3, H3K27me3 in silenced chromatin'],
            ['**DNA methylation** (DNMTs)', '**OFF**', 'Methyl on **cytosine in CpG** (CG dinucleotides), often at promoter **CpG islands**; blocks transcription factor binding and recruits **methyl-binding repressors**; forms specialized nucleosome structures'],
            ['**Chromatin remodeling** (SWI/SNF)', 'ON (usually)', 'ATP-dependent repositioning/removal of nucleosomes so activators and **RNA pol II** can bind'],
            ['**Variant histones** (H2A.Z, H3.3)', 'ON', 'Mark active or poised genes'],
            ['**Imprinting, X inactivation, gene silencing**', 'OFF', 'Methylation-based (previous lecture)'],
            ['**RNA interference** (miRNA, siRNA)', 'OFF (post-transcriptional)', 'Small RNAs guide RISC to target mRNAs → block translation or degrade'],
            ['**Prions (?)**', '–', 'Protein-based inheritance of a conformation; the lecture\'s question mark is appropriate'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Histone methylation isn\'t simply "off"',
          text: 'Slide 10 lists histone methylation as "(off)." Its effect depends on **which residue** is methylated and how many methyl groups are added: **H3K4me3** marks **active** promoters and **H3K36me3** marks actively transcribed gene bodies, while **H3K9me3** and **H3K27me3** (Polycomb) mark **silenced** chromatin. Unlike acetylation, methylation doesn\'t change lysine\'s charge; it works by recruiting reader proteins. For boards: **acetylation = active; DNA (CpG) methylation = silent; histone methylation = depends on the site**.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'How DNA methylation represses (clarifying slide 17)',
          text: 'The slide says methylation represses "by binding to transcription factors of DNA." The mechanism: the methyl groups sit in the DNA major groove and **prevent some transcription factors from binding** their sites, and **methyl-CpG-binding proteins** (MeCP2, MBDs) bind methylated DNA and recruit **HDACs** and other repressors, compacting chromatin. **MeCP2** mutations cause **Rett syndrome** (beyond).',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Epigenetics in the clinic (beyond lecture)',
          items: [
            '**Cancer:** promoter **hypermethylation silences tumor suppressors** (MLH1 in sporadic MSI colon cancer, BRCA1, VHL) while global **hypomethylation** destabilizes the genome.',
            'Drugs: **DNMT inhibitors** (azacitidine, decitabine) for myelodysplastic syndrome/AML; **HDAC inhibitors** (vorinostat, romidepsin) for cutaneous T-cell lymphoma; valproate is also an HDAC inhibitor.',
            '**Fragile X:** CGG expansion → hypermethylation of the FMR1 promoter → silencing.',
            '**Imprinting disorders** (PWS, AS, BWS) are epigenetic.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'transcription',
      title: 'Transcription and its regulators',
      nodes: [
        { type: 'slide', n: 18, caption: 'Activators bind enhancers; coactivators and basal transcription factors assemble RNA polymerase II at the promoter (TATA box); repressors bind silencers.', identify: ['Enhancer + activators', 'Coactivators', 'Basal transcription factors (TFIID on TATA)', 'RNA polymerase II', 'Repressor'] },
        {
          type: 'table',
          title: 'Cis-acting vs trans-acting factors',
          head: ['Element', 'Type', 'Role'],
          rows: [
            ['**Promoter** (TATA box ~25 bp upstream, CAAT, GC boxes; beyond)', 'Cis (DNA)', 'Where basal transcription factors and **RNA pol II** assemble'],
            ['**Enhancer**', 'Cis (DNA)', 'Binds **activators**; increases transcription; can be far away, upstream or downstream, in either orientation'],
            ['**Silencer**', 'Cis (DNA)', 'Binds **repressors**; **decreases** transcription'],
            ['**Activators / repressors**', 'Trans (proteins)', 'Sequence-specific transcription factors'],
            ['**Coactivators / corepressors**', 'Trans', 'Bridge factors to the polymerase; carry HAT or HDAC activity'],
            ['**Basal (general) TFs** (TFIID etc.)', 'Trans', 'Position RNA pol II at the promoter'],
          ],
        },
        {
          type: 'table',
          title: 'Eukaryotic RNA polymerases (beyond lecture)',
          head: ['Polymerase', 'Makes', 'Inhibitor'],
          rows: [
            ['**RNA pol I**', 'rRNA (most)', '–'],
            ['**RNA pol II**', '**mRNA**, snRNA, miRNA', '**α-amanitin** (death cap)'],
            ['**RNA pol III**', 'tRNA, 5S rRNA', 'High-dose α-amanitin'],
          ],
          beyondLecture: true,
        },
        {
          type: 'p',
          text: 'RNA is made by **DNA-dependent RNA polymerases**, reading the template strand and elongating **5′ → 3′** (like DNA), so the RNA matches the **coding (sense) strand** with U for T.',
        },
        {
          type: 'table',
          title: 'RNA types (lecture)',
          head: ['RNA', 'Role', 'Share'],
          rows: [
            ['**rRNA**', 'Ribosome structure and catalysis', '~**80%** of cellular RNA'],
            ['**tRNA**', 'Carries amino acids to the ribosome', '~15% (beyond)'],
            ['**mRNA**', 'Transcripts of protein-coding genes', '~**4%**'],
            ['**snRNA**', '**mRNA processing** (spliceosome); anti-snRNP (anti-Smith) antibodies in lupus (beyond)', ''],
            ['**snoRNA**', '**rRNA processing/modification** in the nucleolus', ''],
            ['scRNA', 'Various (e.g., SRP RNA targets proteins to the ER; beyond)', ''],
            ['**miRNA** (beyond slide list)', 'Post-transcriptional silencing (block translation, degrade mRNA)', ''],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'tmRNA is a bacterial molecule',
          text: 'Slide 20 lists transfer-messenger RNA (tmRNA) among RNA types. tmRNA rescues stalled ribosomes and tags incomplete proteins for degradation **in bacteria** (and some organelles); human cytoplasmic ribosomes use other quality-control systems. Not a board-relevant human RNA.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'processing',
      title: 'RNA processing',
      nodes: [
        { type: 'svg', title: 'Processing a pre-mRNA', svg: procSvg },
        { type: 'slide', n: 28, caption: 'Primary transcript → cap, splicing (introns removed), poly(A) tail → mature mRNA.', identify: ['Promoter and termination signal', 'Primary transcript with introns', 'Cap', 'Introns spliced out', 'Poly(A) tail'] },
        {
          type: 'table',
          head: ['Process', 'What happens', 'Why it matters'],
          rows: [
            ['**End modification: 5′ cap**', '7-methylguanosine added during transcription', '**Translation initiation**, mRNA **stability**, **export** to the cytoplasm'],
            ['**End modification: poly(A) tail**', 'Cleavage after AAUAAA, then ~200 A\'s added', '**Stabilizes** mRNA in the cytoplasm (drill answer); aids export and translation'],
            ['**Splicing**', '**Spliceosome** (snRNPs) removes **introns** (GU at 5′, AG at 3′, branch-point A; beyond) and joins exons', 'Mature coding sequence; **alternative splicing** lets one gene make several proteins (e.g., 667 tissue-specific splice forms)'],
            ['**Cutting**', 'Precursor rRNAs (45S → 28S, 18S, 5.8S) and tRNAs are cleaved', 'Particularly important for **rRNA and tRNA**'],
            ['**Chemical modification / RNA editing**', 'Bases altered in rRNA, tRNA and mRNA', '**apoB**: in the **intestine**, APOBEC-1 converts C → U, creating a **stop codon** → **apoB-48** (~248 kD) instead of liver **apoB-100** (~500 kD)'],
          ],
        },
        { type: 'slide', n: 29, caption: 'Alternative splicing: one gene, two mRNAs, two proteins.', identify: ['Gene with 4 exons', 'mRNA with exons 1-2-3', 'mRNA with exons 1-2-4', 'Protein A vs protein B'] },
        { type: 'slide', n: 35, caption: 'RNA editing of apolipoprotein B: unedited CAA → apoB-100 (liver); edited UAA stop → apoB-48 (intestine).', identify: ['CAA codon', 'C→U edit to UAA (stop)', 'ApoB-100 (liver, 500 kD)', 'ApoB-48 (intestine, ~248 kD)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Splicing diseases (beyond lecture)',
          items: [
            '**β-thalassemia**: many alleles create or destroy splice sites (allelic heterogeneity).',
            '**Spinal muscular atrophy**: SMN2 is mostly mis-spliced (exon 7 skipped); **nusinersen** is an antisense oligonucleotide that fixes SMN2 splicing.',
            '**Duchenne**: exon-skipping antisense drugs (eteplirsen) restore the reading frame (Becker-like protein).',
            '**Myotonic dystrophy**: toxic CUG RNA traps splicing regulators (previous lecture).',
            '**Lupus**: anti-Smith antibodies target snRNPs.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'translation',
      title: 'Translation and proteins',
      nodes: [
        { type: 'slide', n: 41, caption: 'Transcription → mRNA → translation: tRNAs read codons and add amino acids to a growing polypeptide.', identify: ['DNA', 'mRNA codons', 'tRNA anticodons', 'Polypeptide'] },
        {
          type: 'table',
          head: ['Concept', 'Detail'],
          rows: [
            ['**Genetic code**', '**64 triplet codons** (61 amino acids + 3 stops: UAA, UAG, UGA); **degenerate** (several codons per amino acid); **unambiguous**; **almost universal** (mitochondria read UGA as Trp, AGA/AGG as stop; beyond)'],
            ['**Start**', 'AUG (methionine)'],
            ['**Peptide bond**', 'Condensation between the carboxyl of one amino acid and the amino group of the next (releases water); catalyzed by rRNA (a ribozyme; beyond)'],
            ['**Proteins**', '~20% of cell mass; most are "housekeeping" (in most cells); functions: support, enzymes, transport, defense, movement'],
            ['**Structure levels**', '**Primary** (sequence) → **secondary** (α-helix, β-sheet) → **tertiary** (3-D fold driven by side chains: **hydrophobic** residues bury inside, **hydrophilic** outside) → **quaternary** (multiple subunits)'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which RNA modification is most important for mRNA stability in the cytoplasm?',
      choices: [
        { text: '5′ cap', why: 'Mainly translation initiation and export (also some stability).' },
        { text: 'Poly(A) tail', why: 'Correct (drill answer).' },
        { text: 'Splicing', why: 'Removes introns.' },
        { text: 'Cutting', why: 'rRNA/tRNA processing.' },
        { text: 'Chemical modification', why: 'Editing, not stability.' },
      ],
      answer: 1,
      explanation: 'Poly(A) tail length governs mRNA half-life (deadenylation precedes decay).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which DNA sequence inhibits transcription?',
      choices: [
        { text: 'Activator', why: 'A protein, and it increases transcription.' },
        { text: 'Repressor', why: 'A protein (trans factor), not a DNA sequence.' },
        { text: 'Silencer', why: 'Correct.' },
        { text: 'Enhancer', why: 'Increases transcription.' },
        { text: 'TATA box', why: 'Promoter element.' },
      ],
      answer: 2,
      explanation: 'Silencer = cis DNA element bound by repressors.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Histone acetylation increases transcription because it:',
      choices: [
        { text: 'Adds a positive charge to lysine', why: 'It neutralizes positive charge.' },
        { text: 'Neutralizes lysine\'s positive charge, weakening histone–DNA binding', why: 'Correct.' },
        { text: 'Methylates CpG islands', why: 'DNA methylation silences.' },
        { text: 'Cuts DNA', why: 'No.' },
        { text: 'Removes histones permanently', why: 'Not acetylation.' },
      ],
      answer: 1,
      explanation: 'HATs → open chromatin; HDACs → closed.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'DNA methylation most often occurs on:',
      choices: [
        { text: 'Adenine in AT-rich regions', why: 'Bacterial pattern.' },
        { text: 'Cytosine in CpG dinucleotides', why: 'Correct.' },
        { text: 'Guanine in GpC', why: 'No.' },
        { text: 'Histone lysines', why: 'That is histone methylation.' },
        { text: 'Uracil', why: 'Not in DNA.' },
      ],
      answer: 1,
      explanation: '5-methylcytosine at CpG islands silences promoters.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which histone modification is most consistently associated with ACTIVE transcription?',
      choices: [
        { text: 'H3K9 trimethylation', why: 'Repressive.' },
        { text: 'H3K27 trimethylation', why: 'Repressive (Polycomb).' },
        { text: 'Histone acetylation', why: 'Correct.' },
        { text: 'Histone deacetylation', why: 'Repressive.' },
        { text: 'CpG methylation', why: 'Repressive, and a DNA mark.' },
      ],
      answer: 2,
      explanation: 'Acetylation = on; methylation depends on the residue (H3K4me3 also active).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Intestinal cells make apolipoprotein B-48 while the liver makes apoB-100 from the same gene. The mechanism is:',
      choices: [
        { text: 'Alternative promoter use', why: 'Not the mechanism.' },
        { text: 'RNA editing (C → U) creating a premature stop codon', why: 'Correct.' },
        { text: 'Alternative splicing', why: 'Not the mechanism here.' },
        { text: 'Post-translational cleavage', why: 'No.' },
        { text: 'Different genes', why: 'Same gene.' },
      ],
      answer: 1,
      explanation: 'APOBEC-1 deaminates C → U: CAA (Gln) → UAA (stop).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Removal of introns from pre-mRNA is performed by:',
      choices: [
        { text: 'snoRNAs', why: 'Modify rRNA.' },
        { text: 'The spliceosome (snRNPs)', why: 'Correct.' },
        { text: 'RNA polymerase I', why: 'Makes rRNA.' },
        { text: 'Poly(A) polymerase', why: 'Adds the tail.' },
        { text: 'miRNA', why: 'Post-transcriptional silencing.' },
      ],
      answer: 1,
      explanation: 'snRNA + proteins = snRNPs.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which RNA is most abundant in a typical cell?',
      choices: [
        { text: 'mRNA', why: '~4%.' },
        { text: 'rRNA', why: 'Correct (~80%).' },
        { text: 'tRNA', why: '~15%.' },
        { text: 'snRNA', why: 'Small fraction.' },
        { text: 'miRNA', why: 'Tiny fraction.' },
      ],
      answer: 1,
      explanation: 'Ribosomes are everywhere.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Alternative splicing allows:',
      choices: [
        { text: 'One gene to produce several different proteins', why: 'Correct.' },
        { text: 'DNA to be edited', why: 'No.' },
        { text: 'Two genes to fuse', why: 'Gene fusion is a translocation event.' },
        { text: 'Removal of the 5′ cap', why: 'No.' },
        { text: 'Transcription of introns only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Different exon combinations → isoforms (tissue-specific).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Epigenetics is best defined as:',
      choices: [
        { text: 'Changes in DNA sequence that alter gene expression', why: 'Those are mutations.' },
        { text: 'Heritable changes in gene expression without changes in DNA sequence', why: 'Correct.' },
        { text: 'The study of protein folding', why: 'No.' },
        { text: 'Gene duplication', why: 'No.' },
        { text: 'Recombination between homologs', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Methylation, histone marks, chromatin, small RNAs.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'An enhancer differs from a promoter in that an enhancer:',
      choices: [
        { text: 'Must be immediately upstream of the gene', why: 'Enhancers can be far away.' },
        { text: 'Can act at a distance and in either orientation', why: 'Correct.' },
        { text: 'Is a protein', why: 'It is DNA (cis).' },
        { text: 'Binds RNA polymerase II directly', why: 'Promoters position pol II.' },
        { text: 'Inhibits transcription', why: 'That is a silencer.' },
      ],
      answer: 1,
      explanation: 'Enhancers loop to the promoter through activator/mediator complexes.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The 5′ cap of eukaryotic mRNA is required for:',
      choices: [
        { text: 'Splicing only', why: 'Not its main role.' },
        { text: 'Translation initiation, stability and nuclear export', why: 'Correct.' },
        { text: 'Termination of transcription', why: 'No.' },
        { text: 'Adding amino acids', why: 'tRNA.' },
        { text: 'DNA replication', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ribosomes recognize the cap to start scanning.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 72-year-old man has myelodysplastic syndrome with pancytopenia. His hematologist starts azacitidine. How does the drug work?',
      choices: [
        { text: 'Inhibits DNA methyltransferases, re-activating silenced genes', why: 'Correct.' },
        { text: 'Inhibits histone acetyltransferases', why: 'Would silence genes.' },
        { text: 'Blocks RNA polymerase II', why: 'α-amanitin.' },
        { text: 'Inhibits the spliceosome', why: 'Not its mechanism.' },
        { text: 'Edits apoB mRNA', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hypomethylating agents (azacitidine, decitabine) reverse promoter hypermethylation of tumor suppressors.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 2-year-old girl who developed normally until 12 months has lost purposeful hand use, has constant hand-wringing, slowed head growth and loss of speech. A mutation in which gene is most likely?',
      choices: [
        { text: 'MECP2, a methyl-CpG-binding protein that represses methylated genes', why: 'Correct. Rett syndrome.' },
        { text: 'FMR1', why: 'Fragile X: boys, macroorchidism.' },
        { text: 'UBE3A', why: 'Angelman: never develops normally.' },
        { text: 'DMPK', why: 'Myotonic dystrophy.' },
        { text: 'SMN1', why: 'SMA: weakness, normal cognition.' },
      ],
      answer: 0,
      explanation: 'Rett: X-linked dominant (usually de novo), almost only girls; MeCP2 reads DNA methylation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman has a right-sided colon cancer with microsatellite instability but no germline mismatch-repair mutation. Tumor MLH1 protein is absent. What is the most likely mechanism?',
      choices: [
        { text: 'Germline MLH1 deletion', why: 'Testing was negative.' },
        { text: 'Somatic hypermethylation of the MLH1 promoter', why: 'Correct.' },
        { text: 'MLH1 mRNA editing', why: 'No.' },
        { text: 'Histone hyperacetylation of MLH1', why: 'Would increase expression.' },
        { text: 'APC truncation', why: 'Not MSI.' },
      ],
      answer: 1,
      explanation: 'Epigenetic silencing of MLH1 (often with BRAF V600E) causes sporadic MSI-high colon cancer.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 6-month-old has progressive weakness, tongue fasciculations and areflexia; genetic testing shows homozygous SMN1 deletion. He is treated with an antisense oligonucleotide that changes how the SMN2 pre-mRNA is processed. Which step does it target?',
      choices: [
        { text: 'Capping', why: 'No.' },
        { text: 'Splicing (promotes inclusion of SMN2 exon 7)', why: 'Correct. Nusinersen.' },
        { text: 'Polyadenylation', why: 'No.' },
        { text: 'RNA editing', why: 'No.' },
        { text: 'Translation termination', why: 'No.' },
      ],
      answer: 1,
      explanation: 'SMN2 normally skips exon 7 → unstable protein; nusinersen restores full-length SMN.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 30-year-old woman with lupus has antibodies against small nuclear ribonucleoproteins. Which normal cellular process do these proteins carry out?',
      choices: [
        { text: 'mRNA splicing', why: 'Correct.' },
        { text: 'rRNA modification', why: 'snoRNPs.' },
        { text: 'Translation', why: 'Ribosomes.' },
        { text: 'DNA methylation', why: 'DNMTs.' },
        { text: 'Histone acetylation', why: 'HATs.' },
      ],
      answer: 0,
      explanation: 'Anti-Smith (anti-snRNP) antibodies are highly specific for SLE.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 22-year-old woman eats mushrooms she foraged and develops vomiting, then liver failure 3 days later. The toxin\'s target makes most of the cell\'s:',
      choices: [
        { text: 'rRNA', why: 'RNA pol I.' },
        { text: 'mRNA', why: 'Correct. RNA pol II.' },
        { text: 'tRNA', why: 'RNA pol III.' },
        { text: 'mitochondrial DNA', why: 'Not the target.' },
        { text: 'snoRNA', why: 'Not the main target.' },
      ],
      answer: 1,
      explanation: 'α-Amanitin inhibits RNA polymerase II.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'Two genetically identical mouse strains differ in coat color and obesity depending on whether their mothers received folate and other methyl donors during pregnancy. What best explains this?',
      choices: [
        { text: 'Point mutations induced by folate', why: 'No sequence change.' },
        { text: 'Diet-dependent DNA methylation of a regulatory element altering gene expression', why: 'Correct.' },
        { text: 'Mitochondrial heteroplasmy', why: 'Not relevant.' },
        { text: 'Uniparental disomy', why: 'Not relevant.' },
        { text: 'Alternative splicing', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'The agouti viable yellow allele is silenced by methylation when the maternal diet supplies methyl groups (the lecture\'s opening image).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old man with cutaneous T-cell lymphoma is started on vorinostat. Which change in tumor-cell chromatin is expected?',
      choices: [
        { text: 'Increased histone acetylation and re-expression of silenced genes', why: 'Correct.' },
        { text: 'Increased DNA methylation', why: 'Not this drug.' },
        { text: 'Decreased histone acetylation', why: 'Opposite.' },
        { text: 'Loss of the 5′ cap', why: 'No.' },
        { text: 'Blocked splicing', why: 'No.' },
      ],
      answer: 0,
      explanation: 'HDAC inhibitor → hyperacetylation → open chromatin → tumor suppressor re-expression, apoptosis.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
