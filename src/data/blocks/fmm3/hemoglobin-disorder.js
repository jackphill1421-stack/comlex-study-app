// Source: FMM3/Hemoglobin Disorder (Genetics) (1).pptx — Everett Roark (8 slides; Medical Genetics ch. 3)
// Content marked beyondLecture is board-standard material not on the slides. The patient-photo slide (6) is not reproduced.

const gzSvg = `<svg viewBox="0 0 680 322" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Globin gene clusters. Chromosome 11 beta-globin cluster, 5 prime to 3 prime: locus control region, epsilon, G-gamma, A-gamma, pseudo-beta, delta, beta, arranged in the order they are switched on during development. Chromosome 16 alpha-globin cluster: regulatory element, zeta, alpha-2, alpha-1. Embryonic hemoglobins: Gower 1 (zeta2 epsilon2), Gower 2 (alpha2 epsilon2), Portland (zeta2 gamma2). Fetal: HbF (alpha2 gamma2). Adult: HbA (alpha2 beta2, about 97 percent), HbA2 (alpha2 delta2, about 2 to 3 percent), trace HbF. Gamma falls and beta rises around birth, through BCL11A repression of gamma.">
<style>.gz-t{fill:var(--ink);font-size:13px;font-weight:700}.gz-h{fill:var(--muted);font-size:10.5px;font-weight:700}.gz-n{font-size:12px;font-weight:700}.gz-v{fill:var(--ink);font-size:11px}.gz-s{fill:var(--muted);font-size:10.5px}</style>
<text class="gz-t" x="340" y="18" text-anchor="middle">Globin gene clusters are lined up in the order they turn on</text>
<text class="gz-h" x="20" y="71" text-anchor="start">Chr 11 (β)</text>
<line x1="110" y1="66" x2="660" y2="66" stroke="var(--muted)" stroke-width="2"/>
<text class="gz-s" x="108" y="52" text-anchor="end">5′</text>
<text class="gz-s" x="664" y="52" text-anchor="start">3′</text>
<rect x="120" y="55" width="70" height="22" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gz-n" x="155.0" y="71" text-anchor="middle" style="fill:var(--ink)">LCR</text>
<rect x="230" y="55" width="50" height="22" rx="4" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gz-n" x="255.0" y="71" text-anchor="middle" style="fill:var(--ink)">ε</text>
<rect x="310" y="55" width="50" height="22" rx="4" fill="var(--fill4)" stroke="var(--line)"/>
<text class="gz-n" x="335.0" y="71" text-anchor="middle" style="fill:var(--ink)">Gγ</text>
<rect x="370" y="55" width="50" height="22" rx="4" fill="var(--fill4)" stroke="var(--line)"/>
<text class="gz-n" x="395.0" y="71" text-anchor="middle" style="fill:var(--ink)">Aγ</text>
<rect x="440" y="55" width="40" height="22" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gz-n" x="460.0" y="71" text-anchor="middle" style="fill:var(--ink)">ψβ</text>
<rect x="510" y="55" width="50" height="22" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-n" x="535.0" y="71" text-anchor="middle" style="fill:var(--ink)">δ</text>
<rect x="590" y="55" width="50" height="22" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-n" x="615.0" y="71" text-anchor="middle" style="fill:var(--ink)">β</text>
<text class="gz-h" x="20" y="131" text-anchor="start">Chr 16 (α)</text>
<line x1="110" y1="126" x2="660" y2="126" stroke="var(--muted)" stroke-width="2"/>
<text class="gz-s" x="108" y="112" text-anchor="end">5′</text>
<text class="gz-s" x="664" y="112" text-anchor="start">3′</text>
<rect x="120" y="115" width="70" height="22" rx="4" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gz-n" x="155.0" y="131" text-anchor="middle" style="fill:var(--ink)">HS-40</text>
<rect x="230" y="115" width="50" height="22" rx="4" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gz-n" x="255.0" y="131" text-anchor="middle" style="fill:var(--ink)">ζ</text>
<rect x="440" y="115" width="50" height="22" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-n" x="465.0" y="131" text-anchor="middle" style="fill:var(--ink)">α2</text>
<rect x="510" y="115" width="50" height="22" rx="4" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-n" x="535.0" y="131" text-anchor="middle" style="fill:var(--ink)">α1</text>
<rect x="120" y="152" width="14" height="14" rx="3" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gz-s" x="140" y="164" text-anchor="start">embryonic</text>
<rect x="260" y="152" width="14" height="14" rx="3" fill="var(--fill4)" stroke="var(--line)"/>
<text class="gz-s" x="280" y="164" text-anchor="start">fetal</text>
<rect x="400" y="152" width="14" height="14" rx="3" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-s" x="420" y="164" text-anchor="start">adult (α made from fetal life on)</text>
<rect x="20" y="188" width="640" height="28" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gz-v" x="32" y="206" text-anchor="start">Embryonic (yolk sac, &lt; 8 wk)</text>
<text class="gz-v" x="260" y="206" text-anchor="start">Gower 1 ζ₂ε₂ · Gower 2 α₂ε₂ · Portland ζ₂γ₂</text>
<rect x="20" y="220" width="640" height="28" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="gz-v" x="32" y="238" text-anchor="start">Fetal (liver/spleen → marrow)</text>
<text class="gz-v" x="260" y="238" text-anchor="start">HbF α₂γ₂: high O₂ affinity (binds 2,3-BPG poorly)</text>
<rect x="20" y="252" width="640" height="28" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gz-v" x="32" y="270" text-anchor="start">Adult (marrow, after ~6 months)</text>
<text class="gz-v" x="260" y="270" text-anchor="start">HbA α₂β₂ ~97% · HbA₂ α₂δ₂ ~2–3% · HbF &lt; 1%</text>
<text class="gz-s" x="20" y="298" text-anchor="start">Switch γ → β around birth: BCL11A represses γ.</text>
<text class="gz-s" x="20" y="312" text-anchor="start">CRISPR editing of the BCL11A erythroid enhancer (Casgevy) turns HbF back on.</text>
</svg>`;

export default {
  summary: [
    '**Hemoglobin = two αβ dimers.** α-like genes (**ζ, α2, α1**) sit on **chromosome 16**; β-like genes (**ε, Gγ, Aγ, δ, β**) on **chromosome 11**, each cluster driven by an upstream **locus control region** and **arranged 5′→3′ in the order they are expressed** in development: embryonic (ζ, ε) → fetal (γ: **HbF α₂γ₂**) → adult (β: **HbA α₂β₂**; δ: HbA₂). Embryonic and fetal Hbs bind O₂ more tightly than HbA.',
    'Hemoglobin disorders are the **most common single-gene diseases** (~**7%** of the world’s population carries one): **structural variants** (HbS, HbC, HbE, HbD-Punjab, HbM), **thalassemias** (reduced α or β quantity), and **hereditary persistence of fetal hemoglobin (HPFH)**.',
    '**HbS**: **β6 Glu → Val** (codon **GAG → GTG**, mRNA GUG), a single **missense** mutation; deoxy-HbS polymerizes. **HbC**: β6 Glu → Lys (GAG → AAG). **HbE**: β26 Glu → Lys (also creates a cryptic splice site → mild β-thal phenotype, beyond). Structural variants are **recessive**; **HbM** (His → Tyr at proximal/distal His) is **dominant**.',
    '**Thalassemia** = mutations that reduce **quantity**; the excess partner chain forms **homotetramers** (β₄ = HbH; γ₄ = Hb Barts). **α-thal** is mostly **deletions** (3 deleted = HbH disease; 4 = hydrops fetalis). **β⁰** = nonsense, frameshift or **splice-site** donor/acceptor mutations (no β); **β⁺** = missense, **regulatory (promoter)**, consensus or cryptic splice mutations (some β).',
    '**Gene therapy for SCD (FDA, Dec 8 2023)**, both **ex vivo, cell-based** (patient’s own CD34⁺ stem cells modified outside the body, then reinfused after myeloablative conditioning): **Casgevy** = **CRISPR/Cas9** disruption of the **BCL11A erythroid enhancer** → ↑**HbF** (SCD ≥ 12 y; also **transfusion-dependent β-thal**); **Lyfgenia** = **lentiviral vector** adding an anti-sickling **β-globin (βA-T87Q)** gene (SCD ≥ 12 y; boxed warning for hematologic malignancy). **Direct (in vivo)** gene therapy delivers the vector straight into the patient.',
  ],
  sections: [
    {
      id: 'progression',
      title: 'Hemoglobin progression and globin gene clusters',
      nodes: [
        { type: 'slide', n: 3, caption: 'Hemoglobin progression: embryonic hemoglobins (0–8 weeks), fetal (9–30 weeks), adult (after ~30 weeks/birth); graph of globin chain synthesis across gestation and infancy.', identify: ['Embryonic', 'Fetal', 'Adult', 'Gestational period'] },
        { type: 'svg', title: 'Gene clusters and the hemoglobins they make', svg: gzSvg },
        {
          type: 'list',
          items: [
            'Erythroid cells first arise in the **yolk sac** (embryonic Hb), then the **fetal liver/spleen** (HbF), then the **bone marrow** (HbA).',
            'Embryonic and fetal hemoglobins **retain O₂ more effectively** (higher affinity) than adult Hb, favoring O₂ transfer from mother to fetus.',
            'The **LCR** (locus control region) upstream of each cluster opens chromatin and loops to the gene being expressed; deleting the β-LCR silences the whole cluster (εγδβ-thalassemia, beyond).',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why gene order matters (beyond lecture)',
          items: [
            'Genes in both clusters are **colinear with developmental timing**: the LCR contacts the nearest gene first (ε, ζ), then γ, then δ/β.',
            '**BCL11A** (a transcriptional repressor) silences γ after birth. Reducing BCL11A, as Casgevy does by editing its **erythroid-specific enhancer**, re-opens γ expression → HbF.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'variants',
      title: 'Structural variants and sickle cell',
      nodes: [
        { type: 'slide', n: 4, caption: 'Two αβ dimers form hemoglobin; β cluster (chr 11) and α cluster (chr 16) with locus control regions; table of structural variants (HbS, HbC, HbE, HbD Punjab, HbM) with mutation position, amino-acid change, codon change and inheritance.', identify: ['β-globin cluster (chr 11)', 'α-globin cluster (chr 16)', 'Locus control region', 'HbS β6 Glu→Val', 'HbM (dominant)'] },
        {
          type: 'table',
          head: ['Variant', 'Position', 'Change', 'Codon', 'Inheritance', 'Effect (beyond detail)'],
          rows: [
            ['**HbS**', 'β6', '**Glu → Val**', 'GAG → GTG (GUG)', 'Recessive', 'Deoxy polymerization → sickling'],
            ['**HbC**', 'β6', 'Glu → Lys', 'GAG → AAG', 'Recessive', 'Crystals, RBC dehydration, target cells; mild'],
            ['**HbE**', 'β26', 'Glu → Lys', 'GAG → AAG', 'Recessive', 'Activates a cryptic splice site → ↓β: mild β-thal phenotype; common in Southeast Asia'],
            ['**HbD-Punjab**', 'β121', 'Glu → Gln', 'GAG → CAG', 'Recessive', 'Benign alone; worsens sickling with HbS'],
            ['**HbM**', 'Proximal or distal His (α or β)', 'His → Tyr', 'CAC → UAC', '**Dominant**', 'Iron stabilized as Fe³⁺ → congenital cyanosis'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Sickle cell disease: one missense mutation (A→T in DNA; GAG → GUG) substitutes valine for glutamic acid at β6; deoxy-HbS polymerizes into rigid fibers that deform RBCs. Electrophoresis separates sickle trait, disease and normal.', identify: ['Normal β-globin (Glu)', 'Mutant β-globin (Val)', 'Sickled RBCs', 'Electrophoresis'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Molecular diagnosis of HbS (beyond lecture)',
          items: [
            'The HbS mutation **abolishes an MstII (DdeI) restriction site**, so restriction-fragment analysis or allele-specific PCR distinguishes AA, AS and SS.',
            'On **electrophoresis**, HbS (Val, loses a negative charge) migrates **slower** toward the anode than HbA; HbC (Lys, gains a positive charge) is slower still ("**A** fast, **S**low, **C** crawls").',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'thalassemia',
      title: 'Thalassemia genetics',
      nodes: [
        {
          type: 'list',
          items: [
            'Thalassemia mutations reduce the **quantity** of α- or β-globin. The chain in excess tends to form **homotetramers**.',
            '**α-thalassemia**: usually **deletions** of α genes (unequal crossing over between the duplicated α2/α1 genes, beyond).',
            '**β-thalassemia**: usually **point mutations** (> 200 known) affecting transcription, splicing or translation of the single β gene per chromosome.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Hemoglobin disorders by mutation type and features: sickle cell (β missense), HbH (3 α genes), hydrops fetalis (4 α genes), β⁰-thal (nonsense, frameshift, splice-site; no β) and β⁺-thal (missense, regulatory, consensus/cryptic splice; some β).', identify: ['Sickle cell disease', 'HbH disease', 'Hydrops fetalis', 'β⁰-thalassemia', 'β⁺-thalassemia'] },
        {
          type: 'table',
          head: ['Disease', 'Mutation type', 'Major features'],
          rows: [
            ['**Sickle cell disease**', 'β-globin **missense**', 'Anemia, tissue infarctions, infections'],
            ['**HbH disease**', 'Deletion/abnormality of **3 of 4** α genes', 'Moderately severe anemia, splenomegaly'],
            ['**Hydrops fetalis (Hb Barts)**', 'Deletion/abnormality of **all 4** α genes', 'Severe anemia/hypoxemia, heart failure; stillbirth or neonatal death'],
            ['**β⁰-thalassemia**', '**Nonsense, frameshift, splice-site donor/acceptor**: **no** β-globin', 'Severe anemia, splenomegaly, skeletal abnormalities, infections; often fatal in first decade untreated'],
            ['**β⁺-thalassemia**', '**Missense, regulatory (promoter), splice consensus or cryptic splice**: **some** β-globin', 'Like β⁰ but often milder'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Matching mutation class to β⁰ vs β⁺',
          items: [
            '**Nonsense/frameshift** → premature stop → mRNA degraded (nonsense-mediated decay) → **no protein (β⁰)**.',
            '**Invariant GT/AG splice donor/acceptor** destroyed → exon can’t be spliced → **β⁰**.',
            '**Promoter (TATA) or consensus-sequence/cryptic splice** changes → reduced but not absent normal mRNA → **β⁺**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**HPFH**: γ-promoter point mutations or large δβ deletions keep γ on in adulthood; harmless and **protective** if co-inherited with SCD or β-thal.',
          ],
        },
      ],
    },
    {
      id: 'gene-therapy',
      title: 'Gene therapy for sickle cell disease',
      nodes: [
        { type: 'slide', n: 8, caption: 'Sickle cell gene therapy: on Dec 8, 2023 the FDA approved two cell-based (ex vivo) gene therapies. Casgevy uses CRISPR/Cas9 to disrupt BCL11A repression of HBF (raising HbF); Lyfgenia uses the BB305 lentiviral vector to add a modified β-globin gene (βA-T87Q) to autologous CD34⁺ cells.', identify: ['Ex vivo cycle', 'BCL11A', 'HbF', 'BB305 lentiviral vector', 'βA-T87Q globin', 'CD34⁺ stem cell'] },
        {
          type: 'table',
          head: ['Approach', 'How it works', 'Examples'],
          rows: [
            ['**Cell-based (ex vivo)**', 'Collect the patient’s **own hematopoietic stem cells**, modify them **outside the body**, give **myeloablative conditioning (busulfan)**, then **reinfuse** the cells', '**Casgevy**, **Lyfgenia** (also Zynteglo for β-thal, beyond)'],
            ['**Direct (in vivo)**', 'Deliver the gene or editor **directly into the patient** (e.g., AAV vector into tissue)', 'Not yet approved for SCD; e.g., AAV therapies for SMA, hemophilia (beyond)'],
          ],
        },
        {
          type: 'table',
          head: ['Feature', 'Casgevy (exagamglogene autotemcel)', 'Lyfgenia (lovotibeglogene autotemcel)'],
          rows: [
            ['**Technology**', '**CRISPR/Cas9 gene editing** (non-viral)', '**Lentiviral vector gene addition**'],
            ['**Target**', 'Disrupts the **BCL11A erythroid enhancer** → γ-globin derepressed → **↑HbF**', 'Adds **βA-T87Q** globin gene (HbA variant that resists polymerization)'],
            ['**Approved for**', '**SCD** (≥ 12 y, recurrent VOCs) and **transfusion-dependent β-thalassemia** (≥ 12 y)', '**SCD** (≥ 12 y, history of vaso-occlusive events)'],
            ['**Key safety point**', 'Risks of conditioning (infertility, infection, cytopenias)', '**Boxed warning: hematologic malignancy** (insertional risk); lifelong monitoring'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Updates since the slides (beyond lecture)',
          items: [
            'The FDA approved Casgevy for **transfusion-dependent β-thalassemia** (patients 12 years and older) on **January 16, 2024**, about a month after the SCD approval.',
            'Lyfgenia’s label carries a **boxed warning** because **hematologic malignancy** has occurred in treated patients (two fatal AML cases in the trial program); Casgevy has no boxed warning.',
            'Hydroxyurea remains standard first-line disease-modifying therapy; gene therapy is for selected patients with severe disease.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'On which chromosome is the β-globin gene cluster located?',
      choices: [
        { text: 'Chromosome 16', why: 'α cluster.' },
        { text: 'Chromosome 11', why: 'Correct.' },
        { text: 'Chromosome 6', why: 'HLA.' },
        { text: 'X chromosome', why: 'No.' },
        { text: 'Chromosome 7', why: 'CFTR.' },
      ],
      answer: 1,
      explanation: 'ε, Gγ, Aγ, δ, β with an upstream LCR.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What is the composition of fetal hemoglobin?',
      choices: [
        { text: 'α₂β₂', why: 'HbA.' },
        { text: 'α₂γ₂', why: 'Correct.' },
        { text: 'α₂δ₂', why: 'HbA₂.' },
        { text: 'ζ₂ε₂', why: 'Gower 1.' },
        { text: 'γ₄', why: 'Hb Barts.' },
      ],
      answer: 1,
      explanation: 'Higher O₂ affinity than HbA.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Why are the globin genes arranged in a particular order along each chromosome?',
      choices: [
        { text: 'Alphabetical', why: 'No.' },
        { text: 'They are arranged in the order of developmental expression', why: 'Correct.' },
        { text: 'By size', why: 'No.' },
        { text: 'Randomly', why: 'No.' },
        { text: 'By chromosome condensation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Embryonic genes nearest the LCR.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'What fraction of the world’s population carries a hemoglobin disorder gene, per the lecture?',
      choices: [
        { text: '~0.1%', why: 'Too low.' },
        { text: '~7%', why: 'Correct.' },
        { text: '~50%', why: 'Too high.' },
        { text: '~25%', why: 'Too high.' },
        { text: '~1%', why: 'Too low.' },
      ],
      answer: 1,
      explanation: 'The most common single-gene disorders.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The sickle cell mutation changes codon 6 of β-globin from:',
      choices: [
        { text: 'GAG to AAG', why: 'HbC.' },
        { text: 'GAG to GTG (mRNA GUG)', why: 'Correct.' },
        { text: 'CAC to UAC', why: 'HbM.' },
        { text: 'GAG to CAG', why: 'HbD-Punjab.' },
        { text: 'A deletion', why: 'Missense.' },
      ],
      answer: 1,
      explanation: 'Glu → Val.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which hemoglobin variant is inherited as a dominant trait?',
      choices: [
        { text: 'HbS', why: 'Recessive.' },
        { text: 'HbC', why: 'Recessive.' },
        { text: 'HbE', why: 'Recessive.' },
        { text: 'HbM', why: 'Correct.' },
        { text: 'HbD-Punjab', why: 'Recessive.' },
      ],
      answer: 3,
      explanation: 'One HbM allele produces cyanosis.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In thalassemia, the chain that is NOT reduced tends to:',
      choices: [
        { text: 'Be degraded completely', why: 'Not always.' },
        { text: 'Form homotetramers', why: 'Correct.' },
        { text: 'Bind 2,3-BPG more', why: 'No.' },
        { text: 'Polymerize like HbS', why: 'No.' },
        { text: 'Switch to δ', why: 'No.' },
      ],
      answer: 1,
      explanation: 'β₄ (HbH), γ₄ (Barts); excess α precipitates in β-thal.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which mutation type typically produces β⁰-thalassemia?',
      choices: [
        { text: 'Promoter mutation', why: 'β⁺.' },
        { text: 'Nonsense mutation', why: 'Correct. No β-globin.' },
        { text: 'Cryptic splice-site activation', why: 'Usually β⁺.' },
        { text: 'Missense mutation', why: 'β⁺.' },
        { text: 'Silent mutation', why: 'No effect.' },
      ],
      answer: 1,
      explanation: 'Also frameshift and splice donor/acceptor mutations.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'HbH disease results from:',
      choices: [
        { text: 'Deletion of 1 α gene', why: 'Silent carrier.' },
        { text: 'Deletion of 2 α genes', why: 'Trait.' },
        { text: 'Deletion/abnormality of 3 of 4 α genes', why: 'Correct.' },
        { text: 'Deletion of all 4 α genes', why: 'Hydrops fetalis.' },
        { text: 'β⁰/β⁰', why: 'β-thal major.' },
      ],
      answer: 2,
      explanation: 'β₄ tetramers.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Casgevy raises HbF by:',
      choices: [
        { text: 'Adding a γ-globin gene with a lentivirus', why: 'Not the mechanism.' },
        { text: 'CRISPR/Cas9 disruption of the BCL11A erythroid enhancer, derepressing γ-globin', why: 'Correct.' },
        { text: 'Correcting the β6 mutation', why: 'It does not correct HbS.' },
        { text: 'Inhibiting HbS polymerization', why: 'That was voxelotor.' },
        { text: 'Inducing γ with hydroxyurea', why: 'Different drug.' },
      ],
      answer: 1,
      explanation: 'Ex vivo, autologous CD34⁺ cells.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Lyfgenia is best described as:',
      choices: [
        { text: 'A CRISPR base editor', why: 'No.' },
        { text: 'An ex vivo lentiviral gene addition of an anti-sickling β-globin (βA-T87Q)', why: 'Correct.' },
        { text: 'An in vivo AAV therapy', why: 'Ex vivo.' },
        { text: 'A small-molecule HbF inducer', why: 'No.' },
        { text: 'An enzyme replacement', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Boxed warning for hematologic malignancy.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What distinguishes cell-based (ex vivo) from direct (in vivo) gene therapy?',
      choices: [
        { text: 'Ex vivo modifies the patient’s cells outside the body and reinfuses them; in vivo delivers the vector into the patient', why: 'Correct.' },
        { text: 'Ex vivo uses donor cells only', why: 'Autologous cells.' },
        { text: 'In vivo requires bone marrow harvest', why: 'No.' },
        { text: 'There is no difference', why: 'Different delivery.' },
        { text: 'Ex vivo never needs conditioning', why: 'Myeloablative conditioning is required.' },
      ],
      answer: 0,
      explanation: 'Lecture objective.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'Two parents both have sickle trait (HbAS). What is the chance each child has sickle cell disease, and what is the inheritance pattern?',
      choices: [
        { text: '25%; autosomal recessive', why: 'Correct.' },
        { text: '50%; autosomal dominant', why: 'No.' },
        { text: '100%', why: 'No.' },
        { text: '0%', why: 'No.' },
        { text: '25%; X-linked', why: 'Chromosome 11.' },
      ],
      answer: 0,
      explanation: '50% trait, 25% unaffected.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A Thai couple has microcytosis without iron deficiency. The husband is heterozygous for HbE; the wife has β⁰-thalassemia trait. Their child could inherit HbE/β⁰. What is the expected phenotype?',
      choices: [
        { text: 'A thalassemia intermedia-to-major picture, because HbE behaves as a mild β⁺ allele', why: 'Correct.' },
        { text: 'Completely normal', why: 'Compound heterozygosity causes disease.' },
        { text: 'Sickle cell disease', why: 'No HbS.' },
        { text: 'Hydrops fetalis', why: 'α-thal.' },
        { text: 'Methemoglobinemia', why: 'HbM.' },
      ],
      answer: 0,
      explanation: 'HbE’s cryptic splice site lowers normal β mRNA.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A child with β-thalassemia is found to have a mutation that destroys the invariant GT at the start of intron 1 of β-globin. What is the likely phenotype?',
      choices: [
        { text: 'β⁰: no normal β-globin mRNA can be spliced', why: 'Correct.' },
        { text: 'β⁺: reduced β', why: 'Consensus-sequence changes give β⁺.' },
        { text: 'Normal', why: 'Splicing fails.' },
        { text: 'HbS', why: 'Missense at codon 6.' },
        { text: 'HPFH', why: 'Not this mutation.' },
      ],
      answer: 0,
      explanation: 'Slide 7: splice-site donor/acceptor → β⁰.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 19-year-old with severe SCD (4 hospitalizations/year despite hydroxyurea) asks how Casgevy would help him. Best explanation?',
      choices: [
        { text: 'His own stem cells are edited to switch fetal hemoglobin back on; HbF blocks HbS polymerization', why: 'Correct.' },
        { text: 'It corrects the valine back to glutamate in his blood cells', why: 'Not a correction.' },
        { text: 'It is a daily pill that dissolves sickled cells', why: 'One-time cell therapy.' },
        { text: 'It uses donor marrow, so he needs a matched sibling', why: 'Autologous.' },
        { text: 'It requires no chemotherapy conditioning', why: 'Myeloablative busulfan required.' },
      ],
      answer: 0,
      explanation: 'BCL11A erythroid enhancer edit.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'The same patient asks why his hematologist leans toward Casgevy rather than Lyfgenia. Which difference is most relevant to safety?',
      choices: [
        { text: 'Lyfgenia carries a boxed warning for hematologic malignancy (lentiviral insertion risk); Casgevy has none', why: 'Correct.' },
        { text: 'Casgevy requires lifelong infusions', why: 'One-time.' },
        { text: 'Lyfgenia uses CRISPR', why: 'Lentivirus.' },
        { text: 'Casgevy is in vivo', why: 'Ex vivo.' },
        { text: 'There are no differences', why: 'Labels differ.' },
      ],
      answer: 0,
      explanation: 'Both still require conditioning chemotherapy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A Saudi family member with SS genotype has surprisingly mild disease and HbF of 25%. Which explanation fits best?',
      choices: [
        { text: 'Co-inherited hereditary persistence of fetal hemoglobin (or high-HbF haplotype)', why: 'Correct.' },
        { text: 'Misdiagnosis: he must have HbC', why: 'No.' },
        { text: 'HbM co-inheritance', why: 'Would cause cyanosis.' },
        { text: 'α-thal major', why: 'Lethal.' },
        { text: 'Iron deficiency', why: 'No.' },
      ],
      answer: 0,
      explanation: 'HbF dilutes HbS and inhibits polymers.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newborn of Southeast Asian parents is born with massive generalized edema and severe anemia and dies within hours. Hemoglobin analysis shows mostly γ₄. Which genotype?',
      choices: [
        { text: '−−/−− (all four α genes deleted)', why: 'Correct. Hb Barts hydrops fetalis.' },
        { text: '−−/α−', why: 'HbH disease (survives).' },
        { text: 'β⁰/β⁰', why: 'Presents after ~6 months.' },
        { text: 'βS/βS', why: 'Presents after ~6 months.' },
        { text: 'α−/αα', why: 'Silent carrier.' },
      ],
      answer: 0,
      explanation: 'Both parents likely carry cis (−−/αα) deletions.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 25-year-old has had lifelong cyanosis with normal PaO₂ and feels well. His mother has the same finding. Genetic testing shows a His → Tyr substitution in α-globin. Inheritance and mechanism?',
      choices: [
        { text: 'Autosomal dominant HbM: Tyr stabilizes heme iron as Fe³⁺', why: 'Correct.' },
        { text: 'Autosomal recessive cytochrome b5 reductase deficiency', why: 'Enzyme normal; one allele suffices.' },
        { text: 'X-linked G6PD', why: 'No.' },
        { text: 'HbS trait', why: 'No.' },
        { text: 'Mitochondrial inheritance', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Slide 4 lists HbM as dominant.',
      omm: false,
    },
  ],
};
