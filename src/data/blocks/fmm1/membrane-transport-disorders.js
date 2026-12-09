// Source: FMM1/Biochemistry.zip › Membrane Transport Disorders- DSR (Wednesday 8-19 8am).pptx — Robert Bateman (18 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const cfSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CFTR in airway versus sweat duct: in the airway CFTR secretes chloride and bicarbonate and restrains ENaC, keeping the surface liquid hydrated; in CF, chloride secretion fails, sodium absorption rises and mucus dehydrates. In the sweat duct CFTR reabsorbs chloride, so in CF sweat stays salty">
<style>
.cf-t{fill:var(--ink);font-size:13px;font-weight:700}
.cf-s{fill:var(--muted);font-size:11px}
.cf-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cf-m{fill:var(--ink);font-size:12px}
.cf-r{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<defs><marker id="cf-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="cf-t" x="340" y="18" text-anchor="middle">CFTR: one channel, opposite jobs in airway and sweat duct</text>
<rect x="14" y="32" width="320" height="286" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="cf-b" x="174" y="52" text-anchor="middle">AIRWAY EPITHELIUM (secretes)</text>
<rect x="30" y="64" width="288" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="cf-s" x="174" y="85" text-anchor="middle">airway surface liquid + mucus (lumen)</text>
<rect x="30" y="102" width="288" height="70" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="cf-m" x="40" y="120">Normal: CFTR</text>
<line x1="160" y1="132" x2="160" y2="100" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cf-a)"/>
<text class="cf-s" x="168" y="122">Cl⁻, HCO₃⁻ out</text>
<text class="cf-s" x="40" y="146">water follows; ENaC restrained</text>
<text class="cf-s" x="40" y="162">→ thin, hydrated, cleared by cilia</text>
<rect x="30" y="180" width="288" height="128" rx="6" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="cf-r" x="40" y="198">Cystic fibrosis</text>
<text class="cf-s" x="40" y="216">no Cl⁻/HCO₃⁻ secretion</text>
<text class="cf-s" x="40" y="232">ENaC unrestrained → Na⁺ and water absorbed</text>
<text class="cf-s" x="40" y="248">→ dehydrated, acidic, sticky mucus</text>
<text class="cf-s" x="40" y="264">→ cilia can't clear it → obstruction</text>
<text class="cf-s" x="40" y="280">→ infection (S. aureus, Pseudomonas)</text>
<text class="cf-s" x="40" y="296">Same logic in pancreas, bile ducts, vas deferens</text>
<rect x="346" y="32" width="320" height="286" rx="12" fill="var(--fill4)" stroke="var(--line)"/>
<text class="cf-b" x="506" y="52" text-anchor="middle">SWEAT DUCT (reabsorbs)</text>
<rect x="362" y="64" width="288" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="cf-s" x="506" y="85" text-anchor="middle">primary sweat: isotonic NaCl (lumen)</text>
<rect x="362" y="102" width="288" height="70" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="cf-m" x="372" y="120">Normal: CFTR</text>
<line x1="492" y1="100" x2="492" y2="132" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#cf-a)"/>
<text class="cf-s" x="500" y="122">Cl⁻ back in (with Na⁺)</text>
<text class="cf-s" x="372" y="146">→ hypotonic sweat on the skin</text>
<text class="cf-s" x="372" y="162">(salt is conserved)</text>
<rect x="362" y="180" width="288" height="128" rx="6" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="cf-r" x="372" y="198">Cystic fibrosis</text>
<text class="cf-s" x="372" y="216">Cl⁻ can't be reabsorbed (Na⁺ follows less)</text>
<text class="cf-s" x="372" y="232">→ SALTY sweat: sweat Cl⁻ ≥ 60 mmol/L</text>
<text class="cf-s" x="372" y="248">"tastes salty when kissed"</text>
<text class="cf-s" x="372" y="264">→ hyponatremic dehydration and</text>
<text class="cf-s" x="372" y="280">hypochloremic metabolic alkalosis</text>
<text class="cf-s" x="372" y="296">in heat (beyond lecture)</text>
</svg>`

export default {
  summary: [
    '**GLUT transporters** carry glucose by **facilitated diffusion** (no energy; down the gradient). **GLUT1** (RBC, blood–brain barrier, other barrier tissues; high affinity), **GLUT2** (liver, kidney, β cell, basolateral gut; **low affinity, high capacity, bidirectional**; the glucose sensor), **GLUT3** (neurons; high affinity), **GLUT4** (muscle, adipose; **insulin- and exercise-sensitive** via vesicle translocation), **GLUT5** (**fructose only**; gut, sperm).',
    '**GLUT1 deficiency syndrome** (SLC2A1; AD, usually de novo): the brain is starved of glucose despite **normal blood glucose**. **Infantile seizures, aberrant eye movements, developmental delay, acquired microcephaly, ataxia**, worse when fasting. **CSF glucose < 60 mg/dL or CSF:blood ratio < 0.4.** Treat early with a **ketogenic diet** (ketones bypass GLUT1).',
    '**Cystic fibrosis:** autosomal recessive loss of **CFTR**, an ABC-family protein that works as a **PKA/ATP-gated Cl⁻ and HCO₃⁻ channel** (not a pump). Dehydrated, acidic, viscous secretions → **obstructive lung disease and infection, sinusitis, exocrine pancreatic insufficiency, CF-related diabetes, biliary cirrhosis, male infertility**. Diagnosis: **sweat chloride**, genetics, **low fecal elastase**.',
    '**Mutation classes** I–VI (I–III most severe): **F508del** (most common) is mainly **class II (misfolding)** plus IV and VI effects. **Potentiators** (ivacaftor) fix gating; **correctors** (lumacaftor, tezacaftor, elexacaftor, vanzacaftor) fix folding. **Elexacaftor/tezacaftor/ivacaftor (Trikafta)** and **vanzacaftor/tezacaftor/deutivacaftor (Alyftrek)** help ~90% of patients.',
  ],
  sections: [
    {
      id: 'glut',
      title: 'Glucose transporters',
      nodes: [
        {
          type: 'p',
          text: 'Glucose is polar and can\'t cross lipid membranes on its own. **GLUTs** let it move **down its concentration gradient** by **facilitated diffusion**: no ATP, because glucose outside the cell is higher than inside (and kept low inside by hexokinase trapping it as G6P). The transporter flips between two conformations: **T1** with the binding site facing out and **T2** facing in. Glucose binding outside triggers the flip, glucose is released inside, and the transporter resets. Like an enzyme, it is **saturable** and **stereospecific**, with a **Km** for glucose.',
        },
        { type: 'slide', n: 4, caption: 'GLUT1 model: two conformations alternate the binding site between outside and inside.', identify: ['T1: binding site facing out', 'Glucose binding triggers conformational change', 'T2: binding site facing in; glucose released', 'Net movement from high to low concentration'] },
        {
          type: 'table',
          title: 'GLUT family (lecture table)',
          head: ['Transporter', 'Where', 'Key property', 'Also carries'],
          rows: [
            ['**GLUT1**', '**Erythrocytes**; **blood–brain**, blood–retinal, blood–placental, blood–testis barriers', '**High affinity**, basal uptake in barrier cells', 'Mannose, galactose; **dehydroascorbate** (oxidized vitamin C), not fructose'],
            ['**GLUT2**', '**Liver, kidney, pancreatic β cell**, **basolateral (serosal) enterocyte**', '**High capacity, low affinity**; **bidirectional**; **glucose sensor** in the β cell', 'Galactose, **fructose**, mannose'],
            ['**GLUT3**', '**Neurons** (main CNS transporter)', '**High affinity**', 'Galactose, mannose, xylose'],
            ['**GLUT4**', '**Adipose, skeletal muscle, heart**', '**Insulin-sensitive**: insulin moves GLUT4 vesicles to the membrane (**regulated by compartmentalization**); also **exercise-sensitive**; glucose-specific', '—'],
            ['**GLUT5**', '**Intestinal epithelium** (apical), **spermatozoa**', 'Actually a **fructose** transporter', '**No glucose or galactose**'],
          ],
        },
        { type: 'slide', n: 5, caption: 'GLUT transporters, tissues and substrates.', identify: ['GLUT1: barrier tissues, RBC', 'GLUT2: liver, kidney, β cell, serosal gut; bidirectional', 'GLUT3: neurons', 'GLUT4: muscle, adipose; insulin', 'GLUT5: fructose'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why Km decides each tissue\'s role',
          text: 'GLUT1 and GLUT3 have a **low Km** (~1 mM), so they run near saturation at normal blood glucose (~5 mM): the brain and RBCs get a **steady supply even when glucose dips**. GLUT2 has a **high Km** (~15–20 mM), so its flux rises in proportion to blood glucose: the liver takes up glucose only after meals, and the β cell senses glucose levels. GLUT4 is controlled by **number at the surface**, not by affinity.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'GLUT1 carries dehydroascorbate, not reduced ascorbate',
          text: 'The slide says GLUT1 transports "reduced ascorbate." GLUT1 (and GLUT3) carry **dehydroascorbic acid**, the **oxidized** form of vitamin C, which is then reduced back to ascorbate inside the cell. **Reduced ascorbate** enters cells through the sodium-dependent **SVCT1/2** transporters.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Not every glucose transporter is a GLUT',
          text: '**SGLT1** (small intestine apical) and **SGLT2** (proximal tubule) are **secondary active Na⁺–glucose cotransporters** that move glucose **against** its gradient using the Na⁺ gradient. Enterocytes take glucose in by SGLT1 and release it by GLUT2. **SGLT2 inhibitors** ("-gliflozins") cause glucosuria. **Oral rehydration solution** works because SGLT1 pulls Na⁺ and water in with glucose.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'glut1ds',
      title: 'GLUT1 deficiency syndrome',
      nodes: [
        {
          type: 'p',
          text: 'GLUT1 is the **most important energy carrier across the blood–brain barrier**. When it is defective, the brain is short of glucose even though **blood glucose is normal**: a state of "**cerebral hypoglycemia**." The developing brain, with the highest glucose demand in infancy, is most affected.',
        },
        {
          type: 'list',
          items: [
            '**Clinical:** **early infantile seizures** (often refractory), **aberrant gaze saccades** (irregular rapid eye jerks), **developmental delay**, **acquired microcephaly**, **ataxia**; paroxysmal movement disorders.',
            'Symptoms are **worse when fasting** (before meals, morning) and improve after eating.',
            '**Genetics:** **SLC2A1**; most mutations are **spontaneous (de novo)**, but inheritance is **autosomal dominant** (haploinsufficiency).',
            '**Prevalence:** ~1 per 80,000–90,000; probably underestimated.',
            '**Diagnosis:** **low CSF glucose without hypoglycemia** (**hypoglycorrhachia**): CSF glucose **< 60 mg/dL** OR **CSF:blood glucose ratio < 0.4**. Confirmed by **RBC glucose uptake** studies (RBCs use GLUT1 too) and **genetic analysis**.',
            '**Treatment:** a **ketogenic diet** can **improve or reverse symptoms if started early**.',
          ],
        },
        { type: 'slide', n: 6, caption: 'GLUT1 deficiency syndrome: glucose can\'t cross the blood–brain barrier.', identify: ['GLUT1 on BBB endothelium', 'Low CSF glucose with normal blood glucose', 'Ketogenic diet bypasses the block'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the ketogenic diet works',
          text: 'Ketone bodies cross the blood–brain barrier on **monocarboxylate transporters (MCT1)**, not GLUT1, and neurons can oxidize them. A high-fat, low-carbohydrate diet makes the liver supply a fuel the brain can take up without GLUT1. That is why the lecture\'s patient (episodic ataxia and abnormal eye movements, worse when hungry) **improved after a greasy meal like fried chicken**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Spot it',
          text: 'Infant with **seizures + odd eye movements + developmental delay**, **normal blood glucose**, **low CSF glucose with low-normal CSF lactate** (unlike meningitis, where CSF glucose is low with high WBCs and protein). Symptoms track fasting. Answer: **GLUT1 deficiency → ketogenic diet**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cftr',
      title: 'Cystic fibrosis: CFTR structure and function',
      nodes: [
        {
          type: 'p',
          text: '**CFTR** is a 1,480-residue membrane protein with the typical **ABC transporter** architecture: **two transmembrane domains** and **two nucleotide-binding domains (NBDs)**, plus a unique **regulatory (R) domain**. Unlike other ABC proteins (which pump substrates using ATP), CFTR is an **ion channel**: it lets **Cl⁻ and HCO₃⁻** flow down their existing electrochemical gradients. It is **not a pump**.',
        },
        {
          type: 'list',
          ordered: true,
          title: 'How the channel opens',
          items: [
            '**PKA** (cAMP-driven) **phosphorylates the R domain**.',
            '**ATP binds the two NBDs**, which come together and **open the gate**.',
            'ATP hydrolysis separates the NBDs and closes the channel.',
          ],
        },
        { type: 'slide', n: 10, caption: 'CFTR gating: PKA phosphorylation of the R domain, then ATP at the NBDs opens the channel.', identify: ['Transmembrane domains form the pore', 'R domain phosphorylated by PKA', 'NBDs bind ATP → channel open', 'Cl⁻ and HCO₃⁻ flow out'] },
        {
          type: 'p',
          text: '**Hydration and pH control mucus viscosity**, and CFTR controls both at the apical surface of epithelial cells. Cl⁻ secretion draws water; HCO₃⁻ secretion keeps mucus alkaline so mucins unfold and spread. When CFTR fails, secretions become **hyperviscous**, causing **duct obstruction and infection**, most prominently in the **lungs and pancreas**.',
        },
        { type: 'svg', title: 'Airway vs sweat duct', svg: cfSvg },
        {
          type: 'list',
          items: [
            '**Autosomal recessive**; ~**1 in 2,500 Caucasians** (>90,000 people worldwide). Gene on chromosome 7 (beyond).',
            'When Dorothy Anderson described CF in **1938** (as a disease **of the pancreas**), life expectancy was **6 months**. Median predicted survival has risen steadily and keeps rising with modulator therapy, with wide variation depending on response to the newest drugs.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Median predicted survival in CF has risen steadily.', identify: ['Survival rising across registry periods', 'Wide variance due to response to modulators'] },
      ],
    },
    {
      id: 'cf-clinical',
      title: 'Cystic fibrosis: clinical features and diagnosis',
      nodes: [
        {
          type: 'table',
          title: 'Clinical characteristics (lecture) and why',
          head: ['Organ', 'Finding', 'Mechanism'],
          rows: [
            ['**Lungs, sinuses**', '**Progressive obstructive lung disease**, bronchiectasis, recurrent infection; **sinusitis** (nasal polyps)', 'Dehydrated mucus, impaired mucociliary clearance; infection with **S. aureus** early, **Pseudomonas** later (beyond)'],
            ['**Pancreas (exocrine)**', '**Pancreatic insufficiency → malabsorption, malnutrition**: steatorrhea, fat-soluble vitamin (ADEK) deficiency', 'Thick, acidic secretions plug ducts → enzymes can\'t reach the gut; gland autodigests and scars'],
            ['**Pancreas (endocrine)**', '**Pancreatogenic (type 3c) diabetes** (CF-related diabetes)', 'Fibrosis destroys islets'],
            ['**Liver**', 'Sometimes **biliary cirrhosis**', 'Bile duct blockage'],
            ['**Reproductive (male)**', '**Infertility** (azoospermia)', 'Blocked/absent seminal ducts: **congenital bilateral absence of the vas deferens** (beyond)'],
            ['**Skin**', '**Salty sweat**; **aquagenic wrinkling of the palms** (possible cutaneous biomarker)', 'Sweat duct can\'t reabsorb Cl⁻'],
            ['**Gut (newborn)**', '**Meconium ileus** (beyond lecture)', 'Thick meconium obstructs the ileum: often the first sign'],
          ],
        },
        {
          type: 'list',
          title: 'Diagnosis',
          items: [
            '**Genetic testing**.',
            '**Sweat chloride test**: **high chloride** (≥ 60 mmol/L) indicates CF. (Pilocarpine iontophoresis stimulates sweating; beyond.)',
            '**Fecal elastase**: **low** = **pancreatic insufficiency**, a hallmark of CF.',
            { text: 'Newborn screening uses **immunoreactive trypsinogen (IRT)**, elevated because blocked pancreatic ducts back trypsinogen up into the blood; positives go on to sweat testing.', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Standard supportive treatment',
          items: [
            '**Removing mucus**: airway clearance (chest physiotherapy, devices), inhaled **dornase alfa** (DNase cuts neutrophil DNA in sputum) and **hypertonic saline** (beyond).',
            '**Preventing/treating lung infection**: antibiotics (e.g., inhaled tobramycin; azithromycin) (beyond).',
            '**Replacing pancreatic digestive enzymes** with meals, plus **ADEK** vitamins and a high-calorie diet.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM support for airway clearance',
          text: 'OMT is adjunctive in CF, aimed at mobilizing secretions and improving rib cage mechanics: **rib raising** (normalizes sympathetic tone to the lungs at **T1–T6** and improves rib excursion), **thoracic lymphatic pump**, **thoracic inlet/diaphragm** release (redoming) and soft tissue to accessory respiratory muscles. It supplements, never replaces, airway clearance, antibiotics and modulators. Avoid vigorous techniques over fragile areas (e.g., recent hemoptysis, pneumothorax).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cf-mutations',
      title: 'CFTR mutation classes and modulators',
      nodes: [
        {
          type: 'table',
          title: 'Mutation classes (ranked most to least severe)',
          head: ['Class', 'Defect', 'Example / fix'],
          rows: [
            ['**I**', '**Incomplete or absent CFTR mRNA/protein**, e.g. **premature stop codons**', 'Needs read-through or gene/mRNA therapy'],
            ['**II**', '**Misfolding / failure to traffic to the cell surface**; **most common**', '**F508del**; **correctors**'],
            ['**III**', '**Gating** defect, including defective nucleotide binding: channel at the surface but won\'t open', 'G551D (beyond); **potentiator (ivacaftor)**'],
            ['**IV**', '**Conductance** defect: ions don\'t pass freely', 'Potentiators help partly'],
            ['**V**', 'Normal protein but **reduced amount** (transcriptional/splicing)', 'Milder'],
            ['**VI**', '**Instability** at the cell surface (high turnover)', 'Milder'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Where each mutation class acts in the cell, and relative severity.', identify: ['Class I: no protein', 'Class II: ER misfolding (F508del)', 'Class III: gating', 'Class IV: conductance', 'Classes V–VI: less protein / unstable'] },
        {
          type: 'table',
          title: 'CFTR modulators',
          head: ['Type', 'Action', 'Drugs'],
          rows: [
            ['**Potentiators**', 'Increase channel **open probability**: restore **gating** defects', '**Ivacaftor**; deutivacaftor'],
            ['**Correctors**', 'Small-molecule **chaperones** that fix **folding and trafficking**', '**Lumacaftor, tezacaftor, elexacaftor, vanzacaftor**'],
            ['**Amplifiers**', 'Increase the amount of CFTR protein (lecture: **read-through of premature stop codons**; in trials)', 'Investigational'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why F508del needs both drug types',
          text: '**F508del** is primarily **class II** (the protein misfolds and is degraded in the ER), but the protein that does reach the surface also has **reduced conductance (class IV)** and **increased turnover (class VI)**. So it needs **correctors** to get it to the membrane and a **potentiator** to open it once there. **Elexacaftor + tezacaftor + ivacaftor (Trikafta, 2019)** gave large improvements; **vanzacaftor + tezacaftor + deutivacaftor (Alyftrek, 2024)** gives better sweat chloride control with once-daily dosing. Together they work for **~90% of mutations**; remaining issues are **access** and adjusting supportive care (e.g., **overnutrition** once absorption improves).',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'How much CFTR is enough?',
          text: 'Carriers with **~50%** CFTR function have **no classic CF symptoms**, while **~6%** function causes **full disease**. Therapy doesn\'t need to restore normal levels, only lift function above a threshold somewhere in between. The lecture leaves the exact target as an open question.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Amplifiers" vs read-through agents',
          text: 'Slide 16 defines amplifiers as increasing protein "by readthrough of premature stop codons." In the CF literature these are two separate drug classes: **amplifiers** raise **CFTR mRNA/protein levels** (helping correctors and potentiators work), while **read-through agents** make the ribosome skip a premature stop codon (for **class I** mutations). Both are still investigational.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'GLUT-mediated glucose transport into red blood cells requires:',
      choices: [
        { text: 'ATP hydrolysis by the transporter', why: 'GLUTs are not pumps; no ATP is used.' },
        { text: 'Co-transport of Na⁺', why: 'Na⁺ coupling is SGLT (secondary active), not GLUT.' },
        { text: 'A glucose concentration higher outside than inside', why: 'Correct. Facilitated diffusion runs down the gradient.' },
        { text: 'Insulin', why: 'Only GLUT4 (muscle, fat) is insulin-dependent; RBCs use GLUT1.' },
        { text: 'Phosphorylation of glucose before it crosses', why: 'Phosphorylation happens inside (hexokinase) and traps glucose; it isn\'t needed to cross.' },
      ],
      answer: 2,
      explanation: 'GLUT1 performs **facilitated diffusion**: a carrier that alternates conformations, moving glucose **down its concentration gradient** without energy.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which glucose transporter is bidirectional, low-affinity and high-capacity, and serves as the β-cell glucose sensor?',
      choices: [
        { text: 'GLUT1', why: 'High affinity, barrier tissues and RBCs.' },
        { text: 'GLUT2', why: 'Correct. Liver, kidney, β cell, basolateral enterocyte.' },
        { text: 'GLUT3', why: 'High-affinity neuronal transporter.' },
        { text: 'GLUT4', why: 'Insulin-regulated, in muscle and adipose.' },
        { text: 'GLUT5', why: 'Fructose transporter.' },
      ],
      answer: 1,
      explanation: '**GLUT2**: high Km, so flux tracks blood glucose; works in both directions (liver uptake after meals, release during fasting).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Insulin increases glucose uptake into skeletal muscle mainly by:',
      choices: [
        { text: 'Increasing GLUT4 gene transcription within seconds', why: 'Transcription is too slow; the rapid effect is translocation.' },
        { text: 'Moving GLUT4 from intracellular vesicles to the plasma membrane', why: 'Correct. Regulation by compartmentalization.' },
        { text: 'Lowering GLUT4\'s Km', why: 'Affinity doesn\'t change; the number of transporters does.' },
        { text: 'Activating SGLT1', why: 'SGLT1 is intestinal and not insulin-regulated.' },
        { text: 'Opening GLUT2 in muscle', why: 'Muscle doesn\'t rely on GLUT2.' },
      ],
      answer: 1,
      explanation: 'Insulin (and **exercise**) drive **GLUT4 vesicle translocation** to the surface, raising Vmax of uptake.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which transporter carries fructose but not glucose?',
      choices: [
        { text: 'GLUT1', why: 'GLUT1 carries glucose, not fructose.' },
        { text: 'GLUT2', why: 'GLUT2 carries both glucose and fructose.' },
        { text: 'GLUT3', why: 'Neuronal glucose transporter.' },
        { text: 'GLUT4', why: 'Glucose-specific, insulin-regulated.' },
        { text: 'GLUT5', why: 'Correct. Intestinal and sperm fructose transporter.' },
      ],
      answer: 4,
      explanation: '**GLUT5** = fructose only (apical enterocyte, spermatozoa).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which finding is required to diagnose GLUT1 deficiency syndrome?',
      choices: [
        { text: 'Low blood glucose', why: 'Blood glucose is normal; the defect is crossing the BBB.' },
        { text: 'Low CSF glucose (< 60 mg/dL or CSF:blood ratio < 0.4) with normal blood glucose', why: 'Correct.' },
        { text: 'High CSF white cell count', why: 'That suggests meningitis.' },
        { text: 'High CSF lactate', why: 'CSF lactate is low-normal; glucose is lacking.' },
        { text: 'Elevated sweat chloride', why: 'Cystic fibrosis.' },
      ],
      answer: 1,
      explanation: '**Hypoglycorrhachia without hypoglycemia**, confirmed by RBC uptake studies and **SLC2A1** testing.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why does a ketogenic diet help children with GLUT1 deficiency?',
      choices: [
        { text: 'It raises blood glucose', why: 'It doesn\'t; and more glucose can\'t cross a defective GLUT1 well.' },
        { text: 'Ketones enter the brain through monocarboxylate transporters, bypassing GLUT1', why: 'Correct.' },
        { text: 'It induces GLUT1 expression', why: 'Not the mechanism.' },
        { text: 'Fatty acids cross the BBB as fuel', why: 'Fatty acids are a poor brain fuel; ketones are the alternative.' },
        { text: 'It lowers seizure threshold', why: 'Lowering the threshold would cause more seizures.' },
      ],
      answer: 1,
      explanation: 'Ketone bodies use **MCT1** at the BBB, supplying neurons with an alternative fuel.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'CFTR belongs to the ABC transporter family but differs from typical members because it:',
      choices: [
        { text: 'Has no nucleotide-binding domains', why: 'It has two NBDs.' },
        { text: 'Functions as an ion channel that relies on existing gradients rather than pumping', why: 'Correct.' },
        { text: 'Pumps Na⁺ out using ATP', why: 'That is the Na⁺/K⁺-ATPase.' },
        { text: 'Is located in the mitochondrial membrane', why: 'It sits in the apical plasma membrane.' },
        { text: 'Transports glucose', why: 'It carries Cl⁻ and HCO₃⁻.' },
      ],
      answer: 1,
      explanation: 'CFTR has the ABC architecture (2 TMDs, 2 NBDs) plus an **R domain**, but it is a **channel**: ATP gates it rather than powering transport.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'What opens the CFTR channel?',
      choices: [
        { text: 'Insulin binding', why: 'Not insulin-regulated.' },
        { text: 'PKA phosphorylation of the R domain and ATP binding at the NBDs', why: 'Correct.' },
        { text: 'Membrane depolarization', why: 'CFTR isn\'t voltage-gated.' },
        { text: 'Calcium-calmodulin alone', why: 'Ca²⁺-activated Cl⁻ channels are separate (TMEM16A).' },
        { text: 'Cleavage of the R domain', why: 'Activation is by phosphorylation, not proteolysis.' },
      ],
      answer: 1,
      explanation: 'cAMP → **PKA phosphorylates R domain** → **ATP binds the NBDs** → gate opens.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The most common CFTR mutation, F508del, is primarily which class?',
      choices: [
        { text: 'Class I (no mRNA)', why: 'Premature stop codons.' },
        { text: 'Class II (misfolding/trafficking)', why: 'Correct. Also has class IV and VI effects.' },
        { text: 'Class III (gating)', why: 'G551D is the classic gating mutation.' },
        { text: 'Class V (reduced amount)', why: 'Splicing/promoter mutations.' },
        { text: 'Class VI (surface instability)', why: 'A secondary feature of F508del, not its main defect.' },
      ],
      answer: 1,
      explanation: '**F508del**: misfolds and is degraded in the ER (**class II**), plus reduced conductance and increased turnover.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Ivacaftor is best described as a CFTR:',
      choices: [
        { text: 'Corrector that fixes folding', why: 'Correctors are lumacaftor, tezacaftor, elexacaftor, vanzacaftor.' },
        { text: 'Potentiator that increases channel opening', why: 'Correct. Restores gating.' },
        { text: 'Gene therapy vector', why: 'It\'s a small molecule.' },
        { text: 'Read-through agent', why: 'Those target class I stop codons.' },
        { text: 'Mucolytic enzyme', why: 'That is dornase alfa.' },
      ],
      answer: 1,
      explanation: '**Ivacaftor** = **potentiator** (gating, class III); combined with correctors for F508del.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which test indicates pancreatic insufficiency in a patient with cystic fibrosis?',
      choices: [
        { text: 'High sweat chloride', why: 'Diagnoses CF but doesn\'t assess the pancreas.' },
        { text: 'Low fecal elastase', why: 'Correct. Pancreatic elastase is not reaching the gut.' },
        { text: 'High serum lipase', why: 'Pancreatitis marker; not insufficiency.' },
        { text: 'Low CSF glucose', why: 'GLUT1 deficiency.' },
        { text: 'High urine reducing substances', why: 'Galactosemia/fructose disorders.' },
      ],
      answer: 1,
      explanation: '**Low fecal elastase** = exocrine pancreatic insufficiency, a hallmark of CF.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Why is CF sweat salty?',
      choices: [
        { text: 'Sweat glands secrete more Cl⁻', why: 'Primary sweat secretion is roughly normal; the defect is in the duct.' },
        { text: 'The sweat duct can\'t reabsorb Cl⁻ (and therefore Na⁺) through CFTR', why: 'Correct.' },
        { text: 'Aldosterone deficiency', why: 'Aldosterone is normal in CF.' },
        { text: 'ENaC is absent from the sweat duct', why: 'ENaC is present; Na⁺ reabsorption falls because Cl⁻ can\'t follow.' },
        { text: 'Pancreatic insufficiency', why: 'Unrelated to sweat composition.' },
      ],
      answer: 1,
      explanation: 'In the sweat duct, CFTR **reabsorbs** Cl⁻. Without it, NaCl stays in sweat → **sweat Cl⁻ ≥ 60 mmol/L**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old boy has had periodic abnormal eye movements since 4 months of age and episodes of ataxic gait and vomiting, more likely when he is hungry and better after a fatty meal. He has mild intellectual disability. Blood glucose drawn with a lumbar puncture is 88 mg/dL; CSF glucose is 30 mg/dL with normal cell count and protein. What is the most appropriate treatment?',
      choices: [
        { text: 'IV dextrose infusions before meals', why: 'Blood glucose is already normal; the block is at the BBB.' },
        { text: 'A ketogenic diet', why: 'Correct. GLUT1 deficiency; ketones bypass GLUT1.' },
        { text: 'Broad-spectrum antibiotics for meningitis', why: 'Normal cell count and protein argue against infection.' },
        { text: 'Carnitine supplementation', why: 'For carnitine deficiency (hypoketotic hypoglycemia).' },
        { text: 'Pancreatic enzyme replacement', why: 'For CF malabsorption.' },
      ],
      answer: 1,
      explanation: 'CSF:blood ratio 0.34 with normal blood glucose = **GLUT1 deficiency**. A **ketogenic diet** supplies ketones through MCT1.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 6-month-old has failure to thrive, frequent greasy foul-smelling stools and two episodes of pneumonia. His mother notes he "tastes salty" when kissed. Sweat chloride is 98 mmol/L. Which molecular defect is most likely?',
      choices: [
        { text: 'Defective ENaC sodium channel', why: 'ENaC is overactive in CF airways, not the primary defect.' },
        { text: 'Misfolded CFTR degraded in the ER', why: 'Correct. Most often F508del (class II).' },
        { text: 'Absent dynein arms in cilia', why: 'Primary ciliary dyskinesia: normal sweat chloride, situs inversus.' },
        { text: 'Deficient α1-antitrypsin', why: 'Emphysema/liver disease; normal sweat test.' },
        { text: 'GLUT2 deficiency', why: 'Fanconi-Bickel syndrome: glycogen storage and renal tubulopathy.' },
      ],
      answer: 1,
      explanation: 'Salty sweat + steatorrhea + recurrent pneumonia + sweat Cl⁻ ≥ 60 = **CF**; the most common mutation, **F508del**, misfolds (class II).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 9-year-old with CF is homozygous for F508del. The family asks why her new medication contains three drugs. Which explanation is correct?',
      choices: [
        { text: 'Each drug targets a different bacterium', why: 'Modulators act on CFTR, not bacteria.' },
        { text: 'Two correctors bring more CFTR to the surface, and a potentiator opens the channels that arrive', why: 'Correct. F508del has folding and gating/conductance problems.' },
        { text: 'All three are potentiators to overcome resistance', why: 'Only ivacaftor is the potentiator.' },
        { text: 'The drugs replace the CFTR gene', why: 'They are small molecules, not gene therapy.' },
        { text: 'They thin mucus by digesting DNA', why: 'That is dornase alfa.' },
      ],
      answer: 1,
      explanation: '**Elexacaftor + tezacaftor (correctors) + ivacaftor (potentiator)**: F508del needs both correction and potentiation.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 28-year-old man is evaluated for infertility. Semen analysis shows azoospermia and low volume. Exam shows no palpable vas deferens bilaterally. He has a history of chronic sinusitis and two episodes of pancreatitis. What is the most likely underlying cause?',
      choices: [
        { text: 'Klinefelter syndrome', why: 'Would show small testes, gynecomastia, high FSH; vasa are present.' },
        { text: 'CFTR mutations causing congenital absence of the vas deferens', why: 'Correct. A mild CF phenotype.' },
        { text: 'Kartagener syndrome', why: 'Sperm are present but immotile; vasa are normal.' },
        { text: 'Varicocele', why: 'Causes reduced sperm counts, not absent vasa.' },
        { text: 'Testicular cancer', why: 'Not consistent with absent vasa and sinus disease.' },
      ],
      answer: 1,
      explanation: '**CBAVD** with sinusitis and pancreatitis suggests **CFTR** mutations with residual function (milder classes IV–VI).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 16-year-old with CF has a 2-year history of rising glucose: fasting 134 mg/dL, HbA1c 7.0%. She is thin, has no ketoacidosis, and islet autoantibodies are negative. What is the mechanism of her diabetes?',
      choices: [
        { text: 'Autoimmune β-cell destruction', why: 'Antibodies negative.' },
        { text: 'Peripheral insulin resistance from obesity', why: 'She is thin.' },
        { text: 'Pancreatic fibrosis destroying islets (type 3c, pancreatogenic)', why: 'Correct.' },
        { text: 'Glucokinase mutation', why: 'MODY2: mild stable hyperglycemia from childhood, not progressive.' },
        { text: 'Excess cortisol', why: 'No Cushing features described.' },
      ],
      answer: 2,
      explanation: 'Thick secretions → ductal obstruction → **fibrosis of the whole pancreas** → loss of islets: **CF-related (type 3c) diabetes**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 7-year-old with CF has a G551D mutation. CFTR protein reaches the apical membrane normally but doesn\'t open. Which drug class best addresses her primary defect?',
      choices: [
        { text: 'Corrector', why: 'Trafficking is already normal.' },
        { text: 'Potentiator', why: 'Correct. Class III gating mutation.' },
        { text: 'Read-through agent', why: 'For premature stop codons (class I).' },
        { text: 'Pancreatic enzymes', why: 'Supportive, not a CFTR modulator.' },
        { text: 'Inhaled tobramycin', why: 'Treats Pseudomonas, not the channel.' },
      ],
      answer: 1,
      explanation: 'Protein at the surface that won\'t open = **class III gating** → **potentiator (ivacaftor)**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 14-year-old with CF is admitted for a pulmonary exacerbation with thick secretions. Exam shows restricted rib motion bilaterally and tissue texture changes in the upper thoracic paraspinals (T2–T6). As an adjunct to airway clearance, which OMT approach is most appropriate?',
      choices: [
        { text: 'High-velocity thrust to the cervical spine', why: 'Doesn\'t target the thoracic findings or secretion clearance.' },
        { text: 'Rib raising and thoracic lymphatic pump', why: 'Correct. Improves rib motion, normalizes upper thoracic sympathetic tone to the lungs and aids lymphatic/secretion clearance.' },
        { text: 'Sacral rocking', why: 'Targets parasympathetic (pelvic) tone, not the lungs.' },
        { text: 'Chapman reflex for the appendix', why: 'Unrelated organ.' },
        { text: 'No OMT; it is contraindicated in all CF patients', why: 'Gentle techniques are reasonable adjuncts when there is no contraindication like pneumothorax or active hemoptysis.' },
      ],
      answer: 1,
      explanation: '**Rib raising** (T1–T6 sympathetics to the lungs, rib excursion) and the **thoracic lymphatic pump** support airway clearance. They supplement, not replace, standard CF care.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A newborn\'s first-day screen shows elevated immunoreactive trypsinogen. On day 2 he has abdominal distension and fails to pass meconium; x-ray shows dilated small bowel loops with a "soap-bubble" appearance in the right lower quadrant. Which test should be done next to confirm the suspected diagnosis?',
      choices: [
        { text: 'Sweat chloride test', why: 'Correct. Meconium ileus + elevated IRT suggest CF.' },
        { text: 'CSF glucose', why: 'For GLUT1 deficiency.' },
        { text: 'Rectal suction biopsy for ganglion cells only', why: 'Considered for Hirschsprung, but IRT and meconium ileus point to CF.' },
        { text: 'Urine reducing substances', why: 'For galactosemia.' },
        { text: 'Serum α1-antitrypsin', why: 'For AAT deficiency, which doesn\'t cause meconium ileus.' },
      ],
      answer: 0,
      explanation: '**Meconium ileus** is often the first sign of CF; elevated **IRT** on newborn screen. Confirm with **sweat chloride** (and genetics).',
      omm: false,
      beyondLecture: true,
    },
  ],
}
