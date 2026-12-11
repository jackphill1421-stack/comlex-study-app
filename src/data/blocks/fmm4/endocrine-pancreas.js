// Source: FMM4/Physiology_export (1).zip › PHY#50 - Endocrine pancreas - Fall 2026.pptx — Fruzsina K. Johnson, M.D. (53 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const bcSvg = `<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glucose-stimulated insulin secretion by the pancreatic beta cell, with drug targets. 1: Glucose enters by GLUT2 (insulin-independent facilitated diffusion). 2: Glucokinase phosphorylates it and glycolysis plus mitochondrial oxidation raise the ATP to ADP ratio. 3: ATP closes the ATP-sensitive potassium channel (Kir6.2 with the sulfonylurea receptor SUR1); sulfonylureas and meglitinides close it, diazoxide opens it. 4: The membrane depolarizes. 5: Voltage-gated calcium channels open. 6: Intracellular calcium rises. 7: Insulin granules undergo exocytosis, releasing insulin and C-peptide in equal amounts into portal blood. Amplifiers: GLP-1 and GIP act through Gs-coupled receptors to raise cAMP (PKA and Epac2); acetylcholine through M3 receptors; amino acids also raise ATP. Inhibitors: somatostatin and epinephrine acting on alpha-2 receptors through Gi. Release is biphasic: a rapid first phase from the readily releasable pool and a sustained second phase. About half of insulin is removed by the liver on first pass; insulin half-life is 3 to 8 minutes, while C-peptide is not cleared by the liver and lasts about 30 minutes.">
<style>.bc-t{fill:var(--ink);font-size:13px;font-weight:700}.bc-h{fill:var(--ink);font-size:10.5px;font-weight:700}.bc-v{fill:var(--ink);font-size:10px}.bc-s{fill:var(--muted);font-size:9.5px}.bc-d{fill:var(--c1);font-size:9.5px;font-weight:700}.bc-n{fill:var(--paper);font-size:10px;font-weight:700}</style>
<defs><marker id="bc-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="bc-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="bc-t" x="340" y="18" text-anchor="middle">β cell: glucose → ATP → K⁺ channel closes → Ca²⁺ → insulin</text>
<rect x="150" y="46" width="330" height="300" rx="18" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.6"/>
<text class="bc-h" x="230" y="334" text-anchor="middle">β CELL</text>
<rect x="138" y="78" width="24" height="30" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.7"/>
<text class="bc-h" x="70" y="82" text-anchor="middle">↑ Blood glucose</text>
<text class="bc-s" x="70" y="96" text-anchor="middle">(> ~100 mg/dL)</text>
<line x1="110" y1="93" x2="136" y2="93" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#bc-ar)"/>
<text class="bc-h" x="150" y="124" text-anchor="middle">GLUT2</text>
<circle cx="176" cy="93" r="8" fill="var(--c2)"/>
<text class="bc-n" x="176" y="96.5" text-anchor="middle">1</text>
<line x1="188" y1="98" x2="228" y2="128" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#bc-ar)"/>
<rect x="200" y="128" width="150" height="44" rx="6" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="bc-v" x="275" y="146" text-anchor="middle">Glucokinase → glycolysis</text>
<text class="bc-h" x="275" y="161" text-anchor="middle">→ mitochondria → ↑ ATP/ADP</text>
<circle cx="190" cy="150" r="8" fill="var(--c2)"/>
<text class="bc-n" x="190" y="153.5" text-anchor="middle">2</text>
<rect x="300" y="34" width="44" height="24" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.8"/>
<text class="bc-h" x="322" y="50" text-anchor="middle">K_ATP</text>
<line x1="290" y1="128" x2="316" y2="62" stroke="var(--c1)" stroke-width="1.4" marker-end="url(#bc-ar)"/>
<text class="bc-s" x="276" y="96" text-anchor="end">ATP closes</text>
<circle cx="354" cy="46" r="8" fill="var(--c2)"/>
<text class="bc-n" x="354" y="49.5" text-anchor="middle">3</text>
<text class="bc-s" x="380" y="30" text-anchor="start">Kir6.2 + SUR1</text>
<text class="bc-d" x="380" y="44" text-anchor="start">Sulfonylureas, meglitinides close (+)</text>
<text class="bc-d" x="380" y="58" text-anchor="start">Diazoxide opens (⊣ secretion)</text>
<text class="bc-s" x="322" y="78" text-anchor="middle">K⁺ efflux stops</text>
<circle cx="372" cy="110" r="8" fill="var(--c2)"/>
<text class="bc-n" x="372" y="113.5" text-anchor="middle">4</text>
<text class="bc-h" x="386" y="114" text-anchor="start">Depolarization</text>
<rect x="468" y="150" width="24" height="34" rx="5" fill="var(--paper)" stroke="var(--c5)" stroke-width="1.8"/>
<text class="bc-s" x="480" y="198" text-anchor="middle">L-type Ca²⁺</text>
<text class="bc-s" x="480" y="211" text-anchor="middle">channel</text>
<line x1="560" y1="167" x2="496" y2="167" stroke="var(--c5)" stroke-width="1.6" marker-end="url(#bc-ar)"/>
<text class="bc-h" x="578" y="171" text-anchor="middle">Ca²⁺</text>
<circle cx="446" cy="167" r="8" fill="var(--c2)"/>
<text class="bc-n" x="446" y="170.5" text-anchor="middle">5</text>
<circle cx="410" cy="205" r="8" fill="var(--c2)"/>
<text class="bc-n" x="410" y="208.5" text-anchor="middle">6</text>
<text class="bc-h" x="400" y="209" text-anchor="end">↑ [Ca²⁺]ᵢ</text>
<circle cx="300" cy="250" r="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.3"/>
<circle cx="300" cy="250" r="4" fill="var(--c4)"/>
<circle cx="330" cy="270" r="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.3"/>
<circle cx="330" cy="270" r="4" fill="var(--c4)"/>
<circle cx="360" cy="248" r="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.3"/>
<circle cx="360" cy="248" r="4" fill="var(--c4)"/>
<circle cx="390" cy="275" r="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.3"/>
<circle cx="390" cy="275" r="4" fill="var(--c4)"/>
<circle cx="270" cy="278" r="10" fill="var(--fill4)" stroke="var(--c4)" stroke-width="1.3"/>
<circle cx="270" cy="278" r="4" fill="var(--c4)"/>
<line x1="400" y1="214" x2="372" y2="244" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#bc-ar)"/>
<line x1="330" y1="282" x2="330" y2="368" stroke="var(--c4)" stroke-width="2" marker-end="url(#bc-ar)"/>
<circle cx="346" cy="310" r="8" fill="var(--c2)"/>
<text class="bc-n" x="346" y="313.5" text-anchor="middle">7</text>
<text class="bc-h" x="330" y="384" text-anchor="middle">Exocytosis: insulin + C-peptide (1:1)</text>
<text class="bc-s" x="330" y="398" text-anchor="middle">→ portal vein → liver (~50% extracted first pass)</text>
<rect x="138" y="214" width="24" height="24" rx="5" fill="var(--paper)" stroke="var(--c4)" stroke-width="1.6"/>
<text class="bc-h" x="150" y="230" text-anchor="middle">Gs</text>
<text class="bc-h" x="10" y="220" text-anchor="start">GLP-1, GIP (incretins)</text>
<text class="bc-s" x="10" y="234" text-anchor="start">ACh (M3, Gq) also +</text>
<line x1="116" y1="226" x2="136" y2="226" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bc-ar)"/>
<text class="bc-v" x="168" y="226" text-anchor="start">↑ cAMP → PKA,</text>
<text class="bc-v" x="168" y="240" text-anchor="start">Epac2 amplify</text>
<rect x="138" y="282" width="24" height="24" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.6"/>
<text class="bc-h" x="150" y="298" text-anchor="middle">Gi</text>
<text class="bc-h" x="10" y="288" text-anchor="start">Somatostatin,</text>
<text class="bc-h" x="10" y="302" text-anchor="start">epinephrine (α₂) ⊣</text>
<line x1="116" y1="294" x2="136" y2="294" stroke="var(--c1)" stroke-width="1.5" marker-end="url(#bc-ar)"/>
<text class="bc-v" x="168" y="298" text-anchor="start">↓ cAMP</text>
<rect x="500" y="220" width="170" height="176" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="bc-h" x="510" y="238" text-anchor="start">Kinetics</text>
<text class="bc-v" x="510" y="256" text-anchor="start">Biphasic: 1st phase from</text>
<text class="bc-v" x="510" y="270" text-anchor="start">ready pool (~5%), then</text>
<text class="bc-v" x="510" y="284" text-anchor="start">2nd phase from reserve</text>
<text class="bc-v" x="510" y="304" text-anchor="start">Insulin t½ 3–8 min</text>
<text class="bc-v" x="510" y="318" text-anchor="start">C-peptide t½ ~30 min,</text>
<text class="bc-v" x="510" y="332" text-anchor="start">not cleared by liver</text>
<text class="bc-v" x="510" y="352" text-anchor="start">Oral glucose > IV glucose</text>
<text class="bc-v" x="510" y="366" text-anchor="start">for insulin release</text>
<text class="bc-s" x="510" y="380" text-anchor="start">(incretin effect)</text>
</svg>`

export default {
  summary: [
    'Glucose crosses membranes on carriers: **GLUT** (facilitated, down its gradient) or **SGLT** (Na⁺-coupled secondary active, against it). **GLUT4** (muscle, fat) is **insulin-dependent**; **GLUT1** (brain, RBCs) and **GLUT2** (liver, β cells, kidney/gut basolateral; bidirectional, glucose sensor) are not. **SGLT2** reabsorbs ~90% of filtered glucose in the proximal tubule (target of **-gliflozins**); when its capacity is exceeded (threshold ~180–200 mg/dL), **glucosuria** begins.',
    'Islets: **β cells** (~65–80%, central) → insulin, C-peptide, amylin; **α cells** (~20%, peripheral) → glucagon; **δ cells** → somatostatin (paracrine brake on both); **PP cells** → pancreatic polypeptide. Blood flows **core → periphery**, so β-cell insulin suppresses α cells. Islet veins drain to the **portal vein**: the liver sees the highest hormone levels.',
    '**Insulin**: preproinsulin → proinsulin (A + B chains linked by **C-peptide**) → insulin (A–B, 2 disulfides) + C-peptide, released **equimolar**. ~50–60% cleared by the liver on first pass; t½ **3–8 min**. **C-peptide** isn’t cleared by the liver (t½ ~30 min) → best index of **endogenous** secretion.',
    '**Secretion**: glucose → **GLUT2** → glucokinase/glycolysis → **↑ ATP** → closes **K_ATP** (Kir6.2/SUR1; **sulfonylurea** target) → depolarization → **L-type Ca²⁺** channels → exocytosis (biphasic). Amplified by **incretins (GLP-1, GIP → cAMP)**, amino acids, ACh; inhibited by **somatostatin** and **α₂ (epinephrine)**. Oral glucose releases more insulin than IV (**incretin effect**); **DPP-4** inactivates incretins.',
    '**Insulin receptor** = **tyrosine kinase** → IRS → **PI3K/Akt** (GLUT4 insertion, glycogen/lipid/protein synthesis) and **Ras/MAPK** (growth). Net: ↓ glucose, ↓ FFA and ketones, ↓ amino acids, **↓ K⁺** (shifts K⁺ into cells). **Glucagon** (29 aa, α cells; **Gs/cAMP** in liver): ↑ **glycogenolysis, gluconeogenesis, ketogenesis**; released by hypoglycemia and amino acids, suppressed by insulin and glucose.',
  ],
  sections: [
    {
      id: 'transporters',
      title: 'Glucose transporters',
      nodes: [
        {
          type: 'table',
          title: 'Key glucose transporters',
          head: ['Transporter', 'Mechanism', 'Location', 'Notes'],
          rows: [
            ['**GLUT1**', 'Facilitated, insulin-independent', '**Brain (BBB), RBCs**, placenta', 'Basal uptake for glucose-dependent tissues; GLUT1 deficiency → seizures, low CSF glucose'],
            ['**GLUT2**', 'Facilitated, bidirectional, **low affinity/high capacity**', '**Liver, β cells**, basolateral gut and PCT', 'Glucose sensor; liver uptake (fed) and output (fasting)'],
            ['**GLUT3**', 'Facilitated, high affinity', '**Neurons**, placenta', ''],
            ['**GLUT4**', 'Facilitated, **insulin-dependent**', '**Skeletal muscle, adipose**, heart', 'Stored in vesicles; insulin (and exercise via AMPK) inserts them'],
            ['**GLUT5**', 'Facilitated', 'Gut apical, sperm', 'Fructose'],
            ['**SGLT1**', '2 Na⁺ : 1 glucose (secondary active)', 'Small intestine; late PCT (~10%)', 'Glucose/galactose absorption; basis of ORS'],
            ['**SGLT2**', '1 Na⁺ : 1 glucose', '**Early PCT** (~90% of filtered glucose)', '**Gliflozins** → glucosuria; ↓ HbA1c, ↓ HF hospitalization, renal protection; risk of UTIs/genital mycotic infections, **euglycemic DKA**'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Facilitated diffusion by GLUT transporters: GLUT4 (insulin-dependent, muscle and fat), GLUT1 (insulin-independent, brain and RBCs) and GLUT2 (bidirectional, liver and β cells).', identify: ['GLUT4 (insulin-dependent)', 'GLUT1', 'GLUT2', 'Concentration gradient'] },
        { type: 'slide', n: 6, caption: 'Secondary active Na⁺-glucose cotransport (SGLT1 in intestine and late PCT, SGLT2 in early PCT) powered by the basolateral Na⁺/K⁺-ATPase.', identify: ['SGLT1', 'SGLT2', 'Na⁺/K⁺-ATPase', 'GLUT2 (basolateral)'] },
        { type: 'slide', n: 7, caption: 'Renal glucose titration curve: filtered load rises linearly with plasma glucose; reabsorption saturates at the transport maximum; glucose appears in urine above the threshold, with splay from nephron heterogeneity.', identify: ['Filtered load', 'Reabsorption (Tm)', 'Excretion', 'Threshold', 'Splay'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Renal glucose threshold numbers',
          text: 'Slide 7 gives a threshold of 250 mg/dL and saturation at 350 mg/dL. Most texts put the **renal threshold** (glucose first appears in urine) at a plasma glucose of **~180–200 mg/dL**, with the **transport maximum** (~375 mg/min filtered load) reached around **350 mg/dL**. The threshold is lower than the Tm because of **splay** (nephrons saturate at different loads), and it drops in **pregnancy** (↑ GFR) and with **SGLT2 inhibitors**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'islets',
      title: 'Islet structure and hormones',
      nodes: [
        {
          type: 'table',
          title: 'Islet cell types',
          head: ['Cell', '% of islet', 'Location', 'Product', 'Tumor'],
          rows: [
            ['**β**', '~65–80%', 'Central', '**Insulin**, C-peptide, **amylin (IAPP)**', '**Insulinoma** (Whipple triad)'],
            ['**α**', '~15–20%', 'Peripheral', '**Glucagon**', '**Glucagonoma** (necrolytic migratory erythema, diabetes, DVT, weight loss)'],
            ['**δ**', '~5–10%', 'Peripheral', '**Somatostatin**', '**Somatostatinoma** (diabetes, gallstones, steatorrhea, achlorhydria)'],
            ['**PP (F)**', '~1–2%', 'Mostly pancreatic head', 'Pancreatic polypeptide', '—'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Pancreatic islet of Langerhans: β cells (insulin) are most abundant; α cells (glucagon), δ cells (somatostatin) and PP/F cells (pancreatic polypeptide) are fewer.', identify: ['β cells', 'α cells', 'δ cells', 'F (PP) cells'] },
        { type: 'slide', n: 11, caption: 'Islet functional structure: β cells are central, α and δ cells peripheral; blood flows from center to periphery, favoring paracrine signaling (insulin inhibits glucagon; somatostatin inhibits both). Islet veins drain to the portal vein.', identify: ['β-cell core', 'α/δ mantle', 'Core-to-mantle blood flow', 'Portal drainage'] },
      ],
    },
    {
      id: 'insulin-synthesis',
      title: 'Insulin: synthesis, release and clearance',
      nodes: [
        {
          type: 'list',
          items: [
            '**Preproinsulin** (signal peptide removed in RER) → **proinsulin** (B chain–C-peptide–A chain; disulfide bonds form) → in secretory granules, prohormone convertases cut out **C-peptide** → **insulin** (A 21 aa + B 30 aa, two interchain disulfide bridges).',
            'Insulin and C-peptide are secreted in **equal molar amounts**.',
            'Insulin is ~50–60% **extracted by the liver** on first pass, t½ **3–8 min**, degraded by **insulin-degrading enzyme** after receptor-mediated endocytosis (liver > kidney > tissues). Peripheral insulin therefore underestimates secretion.',
            '**C-peptide** isn’t cleared by the liver (renal excretion), t½ ~**30–35 min** → reliable marker of β-cell secretion, and of **endogenous vs exogenous** insulin (pharmaceutical insulin has no C-peptide). In **CKD**, both insulin and C-peptide accumulate (less renal clearance) → insulin needs fall.',
            'Granules: a **readily releasable pool (~5%)** → **first-phase** release within minutes; a **reserve pool (> 95%)** → sustained **second phase**. Loss of first-phase secretion is an early defect in type 2 diabetes.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Insulin structure and synthesis: preproinsulin → proinsulin (A and B chains connected by C-peptide) → insulin (A and B chains joined by disulfide bridges) plus free C-peptide in the secretory granule.', identify: ['Preproinsulin', 'Proinsulin', 'C-peptide', 'A chain', 'B chain', 'Disulfide bridges'] },
        { type: 'slide', n: 15, caption: 'C-peptide is released equimolar with insulin but is not extracted by the liver and has a longer half-life, so it measures endogenous insulin secretion accurately.', identify: ['Proinsulin', 'Insulin', 'C-peptide', 'Liver first-pass extraction'] },
        { type: 'slide', n: 16, caption: 'Biphasic insulin release: a rapid first phase from the readily releasable pool and a slower second phase from the reserve pool.', identify: ['First phase', 'Second phase', 'Readily releasable pool', 'Reserve pool'] },
        { type: 'slide', n: 17, caption: 'Insulin elimination: receptor-mediated endocytosis with degradation by insulin-degrading enzyme (IDE) in liver, kidney and target tissues; receptors can recycle.', identify: ['Insulin receptor', 'Internalization', 'Endosome', 'IDE degradation', 'Receptor recycling'] },
      ],
    },
    {
      id: 'insulin-secretion',
      title: 'Regulation of insulin secretion',
      nodes: [
        { type: 'svg', title: 'β-cell insulin secretion and drug targets', svg: bcSvg },
        { type: 'slide', n: 21, caption: 'Seven steps of glucose-stimulated insulin release: GLUT2 uptake → metabolism → ↑ ATP → K_ATP closure → depolarization → voltage-gated Ca²⁺ influx → exocytosis.', identify: ['GLUT2', 'Glycolysis/ATP', 'K_ATP channel (SUR1)', 'Depolarization', 'Ca²⁺ channel', 'Insulin granules'] },
        { type: 'slide', n: 19, caption: 'Factors affecting insulin secretion: stimulated by glucose, amino acids, fatty acids, glucagon, GIP, ACh, sulfonylureas; inhibited by low glucose, fasting, somatostatin, α-adrenergic agonists, diazoxide.', identify: ['Stimulatory factors', 'Inhibitory factors'] },
        { type: 'slide', n: 22, caption: 'Other fuels such as amino acids (arginine, leucine) and fatty acids also raise β-cell ATP and stimulate insulin release through the same K_ATP mechanism.', identify: ['Amino acids', 'Mitochondrial metabolism', 'ATP/ADP', 'K_ATP'] },
        {
          type: 'list',
          items: [
            '**Incretins**: **GIP** (K cells, duodenum/jejunum) and **GLP-1** (L cells, ileum/colon) are released by a meal and act on β-cell **Gs-coupled** receptors → ↑ cAMP → PKA/Epac2 → more exocytosis, but **only when glucose is elevated** (glucose-dependent, so incretin drugs rarely cause hypoglycemia alone).',
            'This **feedforward** signal is why **oral glucose produces more insulin than IV glucose** at the same blood glucose.',
            '**DPP-4** rapidly cleaves both (t½ ~1–2 min). Drugs: **GLP-1 receptor agonists** (exenatide, liraglutide, semaglutide; dual GIP/GLP-1: tirzepatide) and **DPP-4 inhibitors** (-gliptins).',
            '**Autonomic**: parasympathetic ACh (M3) ↑ insulin (cephalic phase); sympathetic **α₂ inhibits** (dominant during stress/exercise, preserving glucose for brain and muscle), β₂ stimulates.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Incretins GIP and GLP-1 are released when a meal enters the small intestine; both stimulate insulin release and have additional effects on the brain, heart, stomach, fat and bone.', identify: ['GIP (K cells)', 'GLP-1 (L cells)', 'β cell', 'Brain (satiety)', 'Stomach (↓ emptying)'] },
        { type: 'slide', n: 25, caption: 'Both GIP and GLP-1 are rapidly inactivated by dipeptidyl peptidase-4 (DPP-4); DPP-4 inhibitors and GLP-1 receptor agonists are used in type 2 diabetes.', identify: ['K cells → GIP', 'L cells → GLP-1', 'DPP-4', 'Inactive metabolites', 'Renal excretion'] },
        { type: 'slide', n: 26, caption: 'Feedforward regulation: GI hormones (GIP, GLP-1, CCK) stimulate insulin release in anticipation of absorbed nutrients; oral glucose produces a larger insulin response than IV glucose.', identify: ['Food in intestine', 'GIP, GLP-1, CCK', 'Insulin release', 'Oral vs IV glucose'] },
        {
          type: 'table',
          title: 'Diabetes drugs by mechanism',
          head: ['Class', 'Mechanism', 'Key point'],
          rows: [
            ['**Sulfonylureas** (glipizide, glyburide, glimepiride)', 'Bind **SUR1** → close K_ATP → insulin release', '**Hypoglycemia**, weight gain; need functioning β cells'],
            ['**Meglitinides** (repaglinide)', 'Same site, short-acting', 'With meals'],
            ['**Metformin**', '↓ Hepatic gluconeogenesis (AMPK, complex I)', 'First-line; GI upset, **lactic acidosis** (renal failure, contrast), B₁₂ ↓; weight neutral'],
            ['**GLP-1 RAs / DPP-4i**', 'Incretin pathway (cAMP)', 'Glucose-dependent; GLP-1 RAs cause weight loss, nausea; avoid with MEN2/MTC'],
            ['**SGLT2 inhibitors**', 'Block renal glucose reabsorption', 'Cardiorenal benefit; UTIs, euglycemic DKA'],
            ['**Thiazolidinediones** (pioglitazone)', 'PPAR-γ agonist → ↑ insulin sensitivity', 'Edema, HF, fractures'],
            ['**Diazoxide**', 'Opens K_ATP → ↓ insulin', 'Treats **insulinoma**/hyperinsulinism'],
            ['**Octreotide**', 'Somatostatin analog', 'Inhibits many hormones (acromegaly, VIPoma, carcinoid)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'insulin-action',
      title: 'Insulin receptor and effects',
      nodes: [
        {
          type: 'list',
          items: [
            'The **insulin receptor** is a **receptor tyrosine kinase**: two extracellular **α subunits** bind insulin; two transmembrane **β subunits** autophosphorylate and phosphorylate **IRS-1/2**.',
            '**PI3K → Akt** branch: **GLUT4 translocation**, glycogen synthesis (↓ GSK-3), lipogenesis, protein synthesis (mTOR), ↓ gluconeogenesis (FOXO1 inhibited).',
            '**Ras → MAPK** branch: cell growth and mitogenesis (long-term).',
            'The insulin–receptor complex is internalized (degradation, receptor down-regulation); **chronic hyperinsulinemia ↓ receptor number**, but most **insulin resistance is post-receptor** (serine phosphorylation of IRS by inflammatory kinases).',
          ],
        },
        { type: 'slide', n: 29, caption: 'Insulin binds the α subunits of its receptor, activating the β-subunit tyrosine kinase; downstream phosphorylation drives GLUT4 translocation, metabolic effects and growth; the complex is internalized.', identify: ['α subunits', 'β subunits (tyrosine kinase)', 'GLUT4 vesicles', 'Metabolic effects', 'Growth effects'] },
        { type: 'slide', n: 30, caption: 'Insulin signaling: IRS-1/2 activate PI3K (GLUT4 insertion; glycogen, lipid and protein synthesis) and Ras/MAPK (growth, DNA synthesis).', identify: ['Insulin receptor', 'IRS-1/2', 'PI3K → Akt', 'Ras → MAPK', 'GLUT4'] },
        { type: 'slide', n: 31, caption: 'Insulin-dependent glucose uptake in muscle and fat: insulin receptor activation moves preformed GLUT4 vesicles to the membrane, allowing glucose entry by facilitated diffusion.', identify: ['Resting: GLUT4 in vesicles', 'Insulin binding', 'GLUT4 translocation', 'Glucose uptake'] },
        {
          type: 'table',
          title: 'Insulin vs glucagon',
          head: ['', 'Insulin (fed state)', 'Glucagon (fasting state)'],
          rows: [
            ['Released by', '↑ Glucose, amino acids, incretins, ACh', '**↓ Glucose**, **amino acids** (protein meal), β-adrenergic, ACh, CCK'],
            ['Inhibited by', 'Somatostatin, α₂, ↓ glucose', '**Insulin**, ↑ glucose, somatostatin, GLP-1, FFAs'],
            ['Receptor', 'Tyrosine kinase', '**Gs → cAMP → PKA** (mainly liver)'],
            ['Liver glucose', '↑ Glycogen synthesis, glycolysis; ↓ gluconeogenesis, glycogenolysis', '↑ **Glycogenolysis**, ↑ **gluconeogenesis**, ↓ glycolysis'],
            ['Muscle/fat', '↑ GLUT4 uptake, glycogen, TG storage (↑ LPL, ↓ HSL)', 'Little effect on muscle'],
            ['Lipids/ketones', '↓ Lipolysis, ↓ ketogenesis', '↑ Lipolysis (liver), ↑ **ketogenesis** (↓ malonyl-CoA → CPT-1 open)'],
            ['Protein', '↑ Synthesis, ↓ breakdown (anabolic)', '↑ Hepatic amino acid uptake for gluconeogenesis, ureagenesis'],
            ['K⁺', '**↓ Plasma K⁺** (↑ Na⁺/K⁺-ATPase)', '—'],
          ],
        },
        { type: 'slide', n: 33, caption: 'Metabolic effects of insulin: ↓ blood glucose (uptake, glycogen synthesis, ↓ gluconeogenesis), ↓ fatty acids and ketoacids, ↓ amino acids (protein synthesis) and ↓ K⁺ (cellular uptake).', identify: ['Liver', 'Muscle', 'Adipose', '↓ Glucose', '↓ K⁺'] },
        { type: 'slide', n: 34, caption: 'Insulin shifts K⁺ into cells by stimulating Na⁺/K⁺-ATPase; IV insulin can cause hypokalemia, so K⁺ supplementation may be needed.', identify: ['Na⁺/K⁺-ATPase', 'K⁺ shift into cells', 'ICF', 'ECF'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Insulin and potassium in the clinic',
          items: [
            '**Hyperkalemia emergency**: IV **insulin + glucose** shifts K⁺ into cells within minutes (with calcium gluconate for the heart, then removal).',
            '**DKA**: total-body K⁺ is depleted (osmotic diuresis) even though serum K⁺ is often high (insulin deficiency + acidosis shift K⁺ out). **Check K⁺ before insulin**; if < 3.3 mEq/L, replace K⁺ first or insulin will drop it dangerously.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 35, caption: 'Insulin effects on skeletal muscle: GLUT4-mediated glucose uptake, trapping as glucose-6-phosphate, increased glycolysis/ATP and glycogen synthesis.', identify: ['GLUT4', 'Glucose-6-phosphate', 'Glycogen', 'Glycolysis'] },
        { type: 'slide', n: 36, caption: 'Insulin effects on liver: glucose enters through GLUT2 (insulin-independent); insulin promotes glucokinase activity, glycolysis, glycogen synthesis and lipogenesis and inhibits gluconeogenesis and glycogenolysis.', identify: ['GLUT2', 'Glucokinase', 'Glycogen synthesis', 'Lipogenesis', '↓ Gluconeogenesis'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two slip-ups on slide 36',
          text: 'Slide 36 says "insulin uptake in liver cells is independent of insulin" (it means **glucose** uptake, via GLUT2) and that liver glycogen serves "as glucose stores for the skeletal muscle cell". **Liver glycogen** maintains **blood glucose** for the whole body (the liver has glucose-6-phosphatase); **muscle glycogen** serves only the muscle (no glucose-6-phosphatase). What insulin does change in the liver is **glucokinase** expression and trapping, so the liver takes up more glucose even without GLUT4.',
        },
        { type: 'slide', n: 37, caption: 'Summary of insulin actions on carbohydrate, lipid and protein metabolism in liver, muscle and adipose tissue.', identify: ['Carbohydrate metabolism', 'Lipid metabolism', 'Protein metabolism'] },
        {
          type: 'list',
          items: [
            'Timing: **seconds–minutes**: GLUT4 translocation, K⁺ uptake; **minutes–hours**: enzyme phosphorylation; **hours–days**: gene expression (↑ lipogenic, ↓ gluconeogenic enzymes) and growth via MAPK.',
            'Insulin mediates ~40% of whole-body glucose disposal, **80–90% of that in skeletal muscle**, which is why muscle insulin resistance dominates type 2 diabetes and why **exercise** (AMPK-driven GLUT4 insertion, insulin-independent) helps.',
          ],
        },
      ],
    },
    {
      id: 'glucagon',
      title: 'Glucagon and other islet products',
      nodes: [
        {
          type: 'list',
          items: [
            '**Glucagon**: 29-aa single-chain peptide from **α cells**; same family as secretin, GIP, VIP.',
            '**Proglucagon** is processed differently by tissue: α cells (prohormone convertase 2) → **glucagon**; intestinal **L cells** (PC1/3) → **GLP-1 and GLP-2**; brain → GLP-1 (satiety).',
            'Secretion: ↑ by **hypoglycemia** (the main stimulus), **amino acids** (arginine, alanine; prevents hypoglycemia after a pure-protein meal that also releases insulin), sympathetic (β) activity, ACh, CCK. ↓ by **insulin** (paracrine), glucose, somatostatin, GLP-1.',
            'Actions: mainly **liver** via **Gs → cAMP → PKA**: ↑ **glycogenolysis** (phosphorylase active, glycogen synthase inactive), ↑ **gluconeogenesis** (↓ fructose-2,6-bisphosphate, ↑ PEPCK), ↑ **ketogenesis** and fatty acid oxidation; glucose leaves via **GLUT2**.',
          ],
        },
        { type: 'slide', n: 41, caption: 'Proglucagon is processed to glucagon in pancreatic α cells and to GLP-1 and GLP-2 in intestinal L cells.', identify: ['Proglucagon', 'α cells → glucagon', 'L cells → GLP-1, GLP-2'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Tissue-specific processing, not alternative splicing',
          text: 'Slide 41 calls glucagon and GLPs "alternate splicing products". The same proglucagon **mRNA and protein** are made in both tissues; the difference is **post-translational cleavage** by different **prohormone convertases** (PC2 in α cells → glucagon; PC1/3 in L cells → GLP-1, GLP-2). It’s the same logic as **POMC** processing in different cells.',
          beyondLecture: true,
        },
        { type: 'slide', n: 43, caption: 'Falling blood glucose is the main stimulus for glucagon secretion; glucagon raises glucose by hepatic glycogenolysis and gluconeogenesis (negative feedback).', identify: ['↓ Plasma glucose', 'α cells', 'Glucagon', 'Liver glucose output'] },
        { type: 'slide', n: 46, caption: 'Glucagon acts mainly on the liver through a Gs-coupled receptor (cAMP ↑) to raise blood glucose (glycogenolysis, gluconeogenesis) and to mobilize fatty acids and ketoacids.', identify: ['Glucagon receptor (Gs)', 'cAMP / PKA', 'Glycogenolysis', 'Gluconeogenesis', 'Ketogenesis'] },
        { type: 'slide', n: 47, caption: 'Glucagon effects on hepatocytes: increased glycogen breakdown and gluconeogenesis supply glucose that leaves through GLUT2.', identify: ['Glycogen phosphorylase', 'Gluconeogenesis', 'Glucose-6-phosphatase', 'GLUT2'] },
        {
          type: 'list',
          items: [
            '**Somatostatin** (δ cells; also hypothalamus and gut D cells): released by nutrients, GI hormones, glucagon; **inhibits insulin and glucagon** (paracrine) and most other hormones. Analog **octreotide** treats acromegaly, VIPoma, carcinoid, variceal bleeding.',
            '**Amylin (IAPP)**: co-secreted with insulin; **slows gastric emptying, suppresses glucagon, ↑ satiety**. Deposits as **islet amyloid** in type 2 diabetes. **Pramlintide** is an amylin analog used with insulin.',
            '**Pancreatic polypeptide**: rises after meals; inhibits pancreatic exocrine secretion and gallbladder contraction; physiologic role unclear.',
          ],
        },
        { type: 'slide', n: 50, caption: 'Somatostatin (SS-14/SS-28) from islet δ cells, gut D cells and hypothalamus inhibits insulin and glucagon secretion (paracrine) and many other hormones.', identify: ['δ cell', 'Somatostatin', '⊣ Insulin', '⊣ Glucagon'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Octreotide in insulinoma',
          text: 'Slide 51 lists insulinoma among tumors treated with octreotide. It can help some insulinomas, but it also **suppresses glucagon and GH** (counter-regulatory hormones) and can **worsen hypoglycemia**; many insulinomas lack somatostatin receptor 2. **Surgical resection** is the treatment of choice, with **diazoxide** for medical control.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Type 1 vs type 2 diabetes',
          head: ['', 'Type 1', 'Type 2'],
          rows: [
            ['Mechanism', '**Autoimmune β-cell destruction** (anti-GAD65, anti-islet cell, anti-insulin, anti-ZnT8)', '**Insulin resistance** + progressive β-cell failure; **islet amyloid**'],
            ['Genetics', 'HLA-DR3/DR4; weaker twin concordance (~50%)', 'Strong family history; **> 90% twin concordance**'],
            ['Insulin / C-peptide', '**Low/absent**', 'Normal or high early, falls later'],
            ['Onset', 'Usually childhood/young adult; polyuria, polydipsia, weight loss', 'Usually adult, obesity; often asymptomatic (acanthosis nigricans)'],
            ['Acute crisis', '**DKA** (no insulin → lipolysis → ketones)', '**HHS** (some insulin prevents ketosis; extreme hyperglycemia, dehydration)'],
            ['Treatment', 'Insulin', 'Lifestyle, metformin, GLP-1 RA/SGLT2i, insulin'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM: the pancreas',
          items: [
            'Pancreas viscerosomatic level: **T5–T9** (head: right; body/tail: left) via the greater splanchnic nerve; parasympathetic via vagus.',
            'Chapman point (pancreas): **right 7th intercostal space** near the costochondral junction.',
            'In diabetes, OMT is adjunctive (e.g., for neuropathic pain, gastroparesis symptoms, autonomic balance); peripheral neuropathy and poor wound healing mean gentle techniques and careful skin checks.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which glucose transporter requires insulin for insertion into the cell membrane?',
      choices: [
        { text: 'GLUT4', why: 'Correct.' },
        { text: 'GLUT1', why: 'Insulin-independent.' },
        { text: 'GLUT2', why: 'Insulin-independent.' },
        { text: 'GLUT3', why: 'Insulin-independent.' },
        { text: 'GLUT5', why: 'Fructose.' },
      ],
      answer: 0,
      explanation: 'Skeletal muscle and adipose tissue.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'SGLT2 inhibitors lower blood glucose by:',
      choices: [
        { text: 'Blocking glucose reabsorption in the early proximal tubule', why: 'Correct.' },
        { text: 'Closing K_ATP channels', why: 'Sulfonylureas.' },
        { text: 'Inhibiting intestinal glucose absorption', why: 'That’s SGLT1.' },
        { text: 'Activating PPAR-γ', why: 'TZDs.' },
        { text: 'Inhibiting DPP-4', why: 'Gliptins.' },
      ],
      answer: 0,
      explanation: 'Produces glucosuria.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The best measure of endogenous insulin secretion is:',
      choices: [
        { text: 'C-peptide', why: 'Correct.' },
        { text: 'Peripheral insulin', why: 'Cleared by liver first pass.' },
        { text: 'Proinsulin', why: 'Minor fraction.' },
        { text: 'HbA1c', why: 'Glycemia, not secretion.' },
        { text: 'Glucagon', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Not extracted by the liver; t½ ~30 min.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In the β cell, the rise in ATP after glucose metabolism causes:',
      choices: [
        { text: 'Closure of K_ATP channels', why: 'Correct.' },
        { text: 'Opening of K_ATP channels', why: 'Opposite.' },
        { text: 'Hyperpolarization', why: 'Depolarization.' },
        { text: 'Closure of Ca²⁺ channels', why: 'They open.' },
        { text: 'Inhibition of exocytosis', why: 'No.' },
      ],
      answer: 0,
      explanation: '→ depolarization → Ca²⁺ influx → exocytosis.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Sulfonylureas stimulate insulin release by binding:',
      choices: [
        { text: 'SUR1 of the K_ATP channel', why: 'Correct.' },
        { text: 'The insulin receptor', why: 'No.' },
        { text: 'GLP-1 receptor', why: 'No.' },
        { text: 'GLUT2', why: 'No.' },
        { text: 'L-type Ca²⁺ channels', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Diazoxide does the opposite.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Oral glucose produces a larger insulin response than IV glucose because of:',
      choices: [
        { text: 'GIP and GLP-1 (incretins)', why: 'Correct.' },
        { text: 'Faster absorption', why: 'No.' },
        { text: 'Somatostatin release', why: 'Inhibits.' },
        { text: 'Gastrin', why: 'No.' },
        { text: 'Glucagon', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Feedforward regulation.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Incretins are inactivated by:',
      choices: [
        { text: 'Dipeptidyl peptidase-4', why: 'Correct.' },
        { text: 'Insulin-degrading enzyme', why: 'Insulin.' },
        { text: 'Neprilysin', why: 'Natriuretic peptides.' },
        { text: 'ACE', why: 'Ang I.' },
        { text: 'Carboxypeptidase', why: 'No.' },
      ],
      answer: 0,
      explanation: 'DPP-4 inhibitors prolong their action.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The insulin receptor is a:',
      choices: [
        { text: 'Receptor tyrosine kinase', why: 'Correct.' },
        { text: 'Gs-coupled receptor', why: 'Glucagon.' },
        { text: 'JAK-STAT receptor', why: 'GH.' },
        { text: 'Nuclear receptor', why: 'No.' },
        { text: 'Ligand-gated channel', why: 'No.' },
      ],
      answer: 0,
      explanation: 'IRS → PI3K/Akt and Ras/MAPK.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Insulin lowers plasma K⁺ by:',
      choices: [
        { text: 'Stimulating Na⁺/K⁺-ATPase', why: 'Correct.' },
        { text: 'Increasing renal K⁺ excretion', why: 'Not the main effect.' },
        { text: 'Increasing aldosterone', why: 'No.' },
        { text: 'Blocking K⁺ absorption', why: 'No.' },
        { text: 'Causing alkalosis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Used to treat hyperkalemia.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The main stimulus for glucagon secretion is:',
      choices: [
        { text: 'Low blood glucose', why: 'Correct.' },
        { text: 'High blood glucose', why: 'Inhibits.' },
        { text: 'Insulin', why: 'Inhibits.' },
        { text: 'Somatostatin', why: 'Inhibits.' },
        { text: 'GLP-1', why: 'Inhibits.' },
      ],
      answer: 0,
      explanation: 'Amino acids also stimulate it.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Glucagon acts on hepatocytes through:',
      choices: [
        { text: 'Gs → cAMP → PKA', why: 'Correct.' },
        { text: 'Tyrosine kinase', why: 'Insulin.' },
        { text: 'Gq → IP₃', why: 'No.' },
        { text: 'Nuclear receptor', why: 'No.' },
        { text: 'cGMP', why: 'No.' },
      ],
      answer: 0,
      explanation: '↑ Glycogenolysis and gluconeogenesis.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which islet product deposits as amyloid in type 2 diabetes?',
      choices: [
        { text: 'Amylin (IAPP)', why: 'Correct.' },
        { text: 'C-peptide', why: 'No.' },
        { text: 'Glucagon', why: 'No.' },
        { text: 'Somatostatin', why: 'No.' },
        { text: 'Pancreatic polypeptide', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Co-secreted with insulin from β cells.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 42-year-old woman has episodes of confusion and sweating relieved by eating. During a supervised fast, glucose is 38 mg/dL with high insulin, high C-peptide and a negative sulfonylurea screen. Diagnosis?',
      choices: [
        { text: 'Insulinoma', why: 'Correct.' },
        { text: 'Factitious insulin injection', why: 'C-peptide would be low.' },
        { text: 'Sulfonylurea ingestion', why: 'Screen negative.' },
        { text: 'Adrenal insufficiency', why: 'Insulin would be low.' },
        { text: 'Reactive hypoglycemia', why: 'Not fasting.' },
      ],
      answer: 0,
      explanation: 'Whipple triad; localize and resect; diazoxide medically.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 22-year-old with type 1 diabetes has DKA: glucose 540, pH 7.12, K⁺ 5.6. Before starting an insulin drip, why is K⁺ monitoring critical?',
      choices: [
        { text: 'Insulin shifts K⁺ into cells and total-body K⁺ is depleted', why: 'Correct.' },
        { text: 'Insulin causes renal K⁺ retention', why: 'No.' },
        { text: 'K⁺ will rise further', why: 'It will fall.' },
        { text: 'Acidosis will worsen', why: 'No.' },
        { text: 'It isn’t; K⁺ is high', why: 'Serum K⁺ misleads.' },
      ],
      answer: 0,
      explanation: 'Replace K⁺ if < 3.3 before insulin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 60-year-old on glipizide is found confused with glucose 42 after skipping meals. Mechanism of the hypoglycemia?',
      choices: [
        { text: 'Glucose-independent closure of β-cell K_ATP channels', why: 'Correct.' },
        { text: 'Increased GLP-1', why: 'No.' },
        { text: 'Reduced hepatic gluconeogenesis', why: 'Metformin.' },
        { text: 'Glucosuria', why: 'SGLT2i.' },
        { text: 'Increased insulin sensitivity', why: 'TZDs.' },
      ],
      answer: 0,
      explanation: 'Sulfonylureas cause insulin release regardless of glucose.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 55-year-old with type 2 diabetes starts empagliflozin. Three weeks later, during gastroenteritis, he has nausea, glucose 190 mg/dL, pH 7.18, anion gap 22 and positive ketones. Diagnosis?',
      choices: [
        { text: 'Euglycemic DKA from SGLT2 inhibition', why: 'Correct.' },
        { text: 'Lactic acidosis from metformin', why: 'Ketones positive.' },
        { text: 'HHS', why: 'Glucose too low.' },
        { text: 'Starvation ketosis only', why: 'Too acidotic.' },
        { text: 'Renal tubular acidosis', why: 'Normal gap.' },
      ],
      answer: 0,
      explanation: 'Glucosuria keeps glucose modest while insulin falls and glucagon rises.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 52-year-old has diabetes, weight loss, anemia and a migratory, red, scaly, blistering rash on the groin and legs. Glucagon is very high. Diagnosis?',
      choices: [
        { text: 'Glucagonoma', why: 'Correct.' },
        { text: 'Insulinoma', why: 'Hypoglycemia.' },
        { text: 'VIPoma', why: 'Watery diarrhea.' },
        { text: 'Somatostatinoma', why: 'Gallstones, steatorrhea.' },
        { text: 'Gastrinoma', why: 'Ulcers.' },
      ],
      answer: 0,
      explanation: 'Necrolytic migratory erythema.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 14-year-old has 3 weeks of polyuria, polydipsia and 5-kg weight loss. Glucose 410; anti-GAD65 positive; C-peptide low. Mechanism?',
      choices: [
        { text: 'T-cell–mediated destruction of β cells (type 1 diabetes)', why: 'Correct.' },
        { text: 'Insulin receptor down-regulation', why: 'Type 2.' },
        { text: 'GLUT2 mutation', why: 'No.' },
        { text: 'Glucokinase mutation (MODY2)', why: 'Mild; antibodies negative.' },
        { text: 'Glucagonoma', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Needs insulin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A newborn of a mother with poorly controlled diabetes is jittery with glucose 28 mg/dL in the first hours of life. Mechanism?',
      choices: [
        { text: 'Fetal β-cell hyperplasia from chronic maternal hyperglycemia → hyperinsulinemia after cord clamping', why: 'Correct.' },
        { text: 'Maternal insulin crossing the placenta', why: 'Insulin doesn’t cross.' },
        { text: 'Neonatal glucagon excess', why: 'No.' },
        { text: 'Adrenal insufficiency', why: 'No.' },
        { text: 'Galactosemia', why: 'Later.' },
      ],
      answer: 0,
      explanation: 'Glucose crosses the placenta; insulin doesn’t.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 58-year-old with long-standing type 2 diabetes and diabetic gastroparesis has early satiety and bloating. Exam shows left-sided tissue texture changes at T5–T9. Which plan best fits?',
      choices: [
        { text: 'Optimize glucose; prokinetic therapy; gentle OMT (rib raising, paraspinal inhibition) to reduce sympathetic tone as an adjunct', why: 'Correct.' },
        { text: 'HVLA to T5–T9 as definitive therapy', why: 'Not definitive.' },
        { text: 'Increase sympathetic tone to speed emptying', why: 'Slows emptying.' },
        { text: 'Start a GLP-1 agonist to speed emptying', why: 'Slows emptying.' },
        { text: 'No intervention needed', why: 'Symptomatic.' },
      ],
      answer: 0,
      explanation: 'Hyperglycemia itself slows gastric emptying.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
