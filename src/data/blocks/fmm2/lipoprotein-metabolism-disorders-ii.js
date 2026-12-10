// Source: FMM2/Biochemistry.zip › Lipoprotein Metabolism Disorders II (Monday, 8-31 9AM).pptx — Amanda Parker (26 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (xanthomas, xanthelasma, corneal arcus, lipemia retinalis, plaque specimen: slides 5, 11, 17, 19, 22) intentionally not reproduced.

const defectSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where each familial dyslipidemia breaks the lipoprotein pathway and where drug classes act. Type I: LPL or apoC-II defect, chylomicrons cannot be stripped of triglyceride. Type II: LDL receptor defect (or apoB-100 or PCSK9 gain of function), LDL cannot be cleared. Type III: apoE2/E2, chylomicron remnants and IDL are not cleared by the liver. Type IV: liver overproduces VLDL. Statins block HMG-CoA reductase and raise LDL receptors; bile acid sequestrants make the liver use cholesterol for bile acids and raise LDL receptors; PCSK9 inhibitors save LDL receptors; fibrates activate PPAR-alpha to raise LPL and cut VLDL production">
<style>
.df-t{fill:var(--ink);font-size:13px;font-weight:700}
.df-n{fill:var(--ink);font-size:12px;font-weight:700}
.df-s{fill:var(--muted);font-size:11px}
.df-r{fill:var(--c1);font-size:12px;font-weight:700}
.df-g{fill:var(--c3);font-size:11px;font-weight:700}
</style>
<defs><marker id="df-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="df-t" x="340" y="18" text-anchor="middle">Where each familial type breaks the pathway (red) and where drugs act (green)</text>
<rect x="20" y="40" width="110" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="df-n" x="75" y="65" text-anchor="middle">Chylomicron</text>
<rect x="200" y="40" width="120" height="40" rx="6" fill="var(--fill3)" stroke="var(--line)"/><text class="df-n" x="260" y="58" text-anchor="middle">LPL + apoC-II</text><text class="df-s" x="260" y="73" text-anchor="middle">(capillaries)</text>
<rect x="390" y="40" width="120" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="df-n" x="450" y="65" text-anchor="middle">CM remnant</text>
<rect x="560" y="40" width="100" height="160" rx="8" fill="var(--fill2)" stroke="var(--line)"/><text class="df-n" x="610" y="62" text-anchor="middle">LIVER</text>
<text class="df-s" x="610" y="80" text-anchor="middle">apoE receptors</text><text class="df-s" x="610" y="96" text-anchor="middle">LDL receptors</text><text class="df-s" x="610" y="112" text-anchor="middle">HMG-CoA</text><text class="df-s" x="610" y="126" text-anchor="middle">reductase</text>
<line x1="130" y1="60" x2="198" y2="60" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<line x1="320" y1="60" x2="388" y2="60" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<line x1="510" y1="60" x2="558" y2="60" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<text class="df-r" x="260" y="102" text-anchor="middle">I: LPL or C-II ✗</text>
<text class="df-s" x="260" y="116" text-anchor="middle">TG &gt; 1000, pancreatitis</text>
<text class="df-r" x="534" y="102" text-anchor="middle">III: apoE2 ✗</text>
<rect x="390" y="150" width="120" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="df-n" x="450" y="175" text-anchor="middle">VLDL</text>
<rect x="200" y="150" width="120" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="df-n" x="260" y="175" text-anchor="middle">IDL</text>
<rect x="20" y="150" width="110" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="df-n" x="75" y="175" text-anchor="middle">LDL</text>
<line x1="558" y1="170" x2="512" y2="170" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<line x1="390" y1="170" x2="322" y2="170" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<line x1="200" y1="170" x2="132" y2="170" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#df-ar)"/>
<text class="df-r" x="450" y="212" text-anchor="middle">IV: VLDL overproduction</text>
<text class="df-r" x="300" y="140" text-anchor="middle">III: IDL not cleared</text>
<path d="M75,190 Q75,256 300,256 Q560,256 600,202" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#df-ar)"/>
<text class="df-r" x="300" y="234" text-anchor="middle">II: LDL-R ✗ (or apoB-100 ✗, PCSK9 gain) → LDL can't get in</text>
<rect x="20" y="268" width="640" height="44" rx="6" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>
<text class="df-g" x="30" y="286">Statins: ↓ HMG-CoA reductase → ↑ LDL-R</text>
<text class="df-g" x="350" y="286">Bile acid sequestrants: ↑ bile acid synthesis → ↑ LDL-R</text>
<text class="df-g" x="30" y="304">PCSK9 inhibitors: LDL-R spared from lysosomes</text>
<text class="df-g" x="350" y="304">Fibrates: PPAR-α → ↑ LPL, ↓ VLDL output</text>
</svg>`

export default {
  summary: [
    '**Atherosclerosis** is a chronic inflammatory disease of large elastic and medium muscular arteries: **endothelial damage** → LDL retention and **oxidation** → monocyte recruitment → **foam cells/fatty streak** → fibrous-cap plaque with necrotic core → **rupture and thrombosis** (MI, stroke). **HDL** protects by reverse cholesterol transport (apoA-I/LCAT, SR-B1, CETP).',
    '**Lipid panel:** total cholesterol, **calculated LDL** (<100 very good; very high levels treated), HDL (low is bad), **TAG** (<150 normal; **>1000 → acute pancreatitis** from chylomicron sludging and lipase-released fatty acids). Use the **ASCVD risk calculator**.',
    '**Secondary (acquired) causes:** **nephrotic syndrome** and **hypothyroidism** (↑ LDL); **alcohol**, **beta-blockers**, pregnancy (↑ TAG); **diabetes** (↑ TAG, ↓ HDL); thiazides (↑ TC, LDL, TAG). Most primary hyperlipidemia is **polygenic + lifestyle**; **monogenic** forms cause early ASCVD or pancreatitis.',
    '**Familial types:** **I** (AR; **LPL or apoC-II** → ↑↑ chylomicrons, TAG >1000, **pancreatitis**, eruptive xanthomas, lipemia retinalis, **no ↑ atherosclerosis**); **II** (AD; **LDL receptor** > apoB-100 > PCSK9 → ↑↑ LDL, **tendon xanthomas**, arcus, **early MI**); **III** (**apoE2/E2** → ↑ remnants/IDL, **palmar and tuberoeruptive xanthomas**, needs a precipitating factor); **IV** (AD; ↑ VLDL, TAG 200–500, low HDL).',
    '**Drug groups:** **statins** (↓ HMG-CoA reductase → ↑ LDL-R → ↓↓ LDL), **bile acid sequestrants** (↓ LDL, may ↑ TAG), **fibrates** (PPAR-α → ↑ LPL → ↓↓ TAG, ↑ HDL), **PCSK9 inhibitors** (↑ LDL-R → ↓↓ LDL). Lifestyle first: diet, activity, weight, no smoking.',
  ],
  sections: [
    {
      id: 'athero',
      title: 'Lipoproteins and atherosclerosis',
      nodes: [
        {
          type: 'list',
          title: 'From endothelial damage to plaque rupture',
          ordered: true,
          items: [
            '**Endothelial damage** is the starting point, driven by modifiable risk factors (hypertension, smoking, hyperlipidemia, hyperglycemia).',
            '**Increased adhesiveness**: monocytes and macrophages are recruited; **LDL accumulates** in the intima.',
            'LDL is **oxidized**; macrophages take up oxLDL → **foam cells** and **fatty streaks** (inflammation generates more oxidants).',
            'Streaks enlarge; **smooth muscle cells** migrate and a **fibrous cap** forms over a core of necrotic tissue and free lipid → **atherosclerotic plaque**.',
            'Progressive **narrowing** (stable angina) or **unstable plaque → rupture → thrombosis** → acute MI or stroke.',
          ],
        },
        { type: 'slide', n: 6, caption: 'Oxidized lipoproteins and arterial wall plaque formation, step by step.', identify: ['LDL entry and retention', 'Oxidation', 'Monocyte adhesion and entry', 'Foam cells', 'Smooth muscle migration, fibrous cap', 'Rupture and thrombosis'] },
        { type: 'slide', n: 7, caption: 'Protective function of HDL: apoA-I activates LCAT, cholesterol is trapped as ester and carried back to the liver (SR-B1, or CETP to IDL/LDL).', identify: ['Cholesterol efflux from plaque macrophages', 'LCAT', 'SR-B1 to liver', 'CETP alternative route'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Where plaques form (beyond lecture)',
          text: 'Most often the **abdominal aorta** > **coronary arteries** > popliteal > internal carotid > circle of Willis, especially at **branch points** with turbulent, low-shear flow. Complications: ischemia (angina, claudication), **MI/stroke** (rupture → thrombus), **aneurysm** (abdominal aorta, from medial weakening), and **embolism** (cholesterol emboli after catheterization).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'panel',
      title: 'The lipid panel and secondary causes',
      nodes: [
        { type: 'slide', n: 8, caption: 'A lipid panel: total cholesterol, HDL, triglycerides and calculated LDL (with the ASCVD risk calculator).', identify: ['Total cholesterol 210 (high)', 'HDL 57', 'TG 93', 'LDL calculated 136'] },
        {
          type: 'table',
          title: 'Lipid panel values',
          head: ['Measure', 'Lecture values', 'Notes'],
          rows: [
            ['**Total cholesterol**', '', '<200 desirable (beyond)'],
            ['**LDL-C** (calculated)', '**<100 very good**; >200 high, often treated', 'Friedewald: LDL = TC − HDL − TG/5 (invalid when TG >400; beyond)'],
            ['**HDL-C**', '**<45 low**', ''],
            ['**TAG**', '**Normal <150**; **>1000 → pancreatitis**', 'Fasting sample best'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Cutoffs you will see on boards and in clinic',
          items: [
            '**LDL ≥190 mg/dL** (not 200) is the threshold for a **high-intensity statin regardless of calculated risk**; 160–189 is "high."',
            '**Low HDL** is usually defined as **<40 mg/dL in men and <50 mg/dL in women**.',
            'Screening is not limited to people over 40 with comorbidities: guidelines recommend checking lipids in adults (from age 20, every 4–6 years) and once in childhood (ages 9–11), with statin decisions most often made for ages **40–75** using the 10-year ASCVD risk.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Primary vs secondary hyperlipidemia',
          head: ['Primary (familial)', 'Secondary (acquired)'],
          rows: [
            ['Genetic deficiency **plus lifestyle**', '**Nephrotic syndrome** (↑ LDL: liver makes more apoB with albumin; beyond)'],
            ['**Most are polygenic**: obesity, sedentary life, saturated fat, dietary cholesterol, low fiber, alcohol', '**Alcoholism** (↑ TAG)'],
            ['**Monogenic** forms often cause **early-onset CVD**', '**Pregnancy** (↑ TAG > TC)'],
            ['', '**Beta-blockers** (↑ TAG)'],
            ['', '**Hydrochlorothiazide** (↑ TC, LDL, TAG)'],
            ['', '**Diabetes mellitus** (↑ TAG, ↓ HDL)'],
            ['', '**Hypothyroidism** (↑ LDL: fewer LDL receptors; beyond)'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Primary vs secondary dyslipidemias, with the four familial types (I–IV).', identify: ['Secondary causes list', 'Type I LPL deficiency', 'Type II LDL receptor defect', 'Type III apoE2', 'Type IV ↑ VLDL'] },
        {
          type: 'list',
          title: 'When to suspect a familial disorder',
          items: [
            '**Visible signs**: **xanthomas** (lipid-laden histiocytes in skin; **xanthelasma** on eyelids, **tendon xanthomas**), **corneal arcus** (in a young person).',
            '**Premature ASCVD** in the patient or family.',
            '**Not responding** to medication.',
            '**Recurrent pancreatitis**.',
            '**Young age**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why very high TAG causes pancreatitis',
          text: 'At **TAG >1000 mg/dL** the plasma is full of **chylomicrons**, which are large enough to **sludge in pancreatic capillaries** → **ischemia** → vessel damage lets **pancreatic lipase** reach the chylomicrons → it releases a flood of **free fatty acids** → local **acidity** and detergent-like **tissue injury** → acute pancreatitis.',
        },
      ],
    },
    {
      id: 'drugs',
      title: 'Lipid-lowering drug groups',
      nodes: [
        {
          type: 'table',
          head: ['Group', 'Mechanism', 'LDL', 'TAG', 'HDL'],
          rows: [
            ['**Statins** (HMG-CoA reductase inhibitors)', '↓ hepatic cholesterol synthesis → **↑ LDL receptors** → ↑ LDL clearance', '**↓↓ (major)**', 'Slight ↓', 'Slight ↑'],
            ['**Bile acid sequestrants**', 'Bind bile acids in the gut, preventing reabsorption → liver uses cholesterol to make more bile acids → **↑ LDL-R**', '↓', '**May ↑**', '—'],
            ['**Fibrates**', 'Activate **PPAR-α** → **↑ LPL**, ↑ VLDL/TG clearance, ↓ hepatic VLDL production', '—', '**↓↓ (major)**', '↑'],
            ['**PCSK9 inhibitors**', 'Block PCSK9-mediated LDL-R degradation → receptors recycle → **↑ LDL-R density**', '**↓↓ (major)**', 'Minimal', '—'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Responsible for groups only',
          text: 'The lecture states you are **not** responsible for specific medications, only drug **groups** and how they work. Board extras (beyond): ezetimibe (blocks NPC1L1 intestinal cholesterol uptake), niacin (↓ VLDL, ↑ HDL; flushing), omega-3 fatty acids (↓ TAG); statin myopathy and hepatotoxicity; sequestrants block fat-soluble vitamin and drug absorption; fibrates + statins ↑ myopathy and fibrates ↑ gallstones.',
        },
        { type: 'svg', title: 'Defect and drug map', svg: defectSvg },
      ],
    },
    {
      id: 'familial',
      title: 'Familial (monogenic) dyslipidemias',
      nodes: [
        { type: 'slide', n: 16, caption: 'Type I hyperchylomicronemia: LPL or apoC-II defect, so chylomicrons and VLDL cannot release their TAG.', identify: ['LPL', 'ApoC-II', 'Chylomicrons accumulate'] },
        {
          type: 'table',
          title: 'Type I: familial hyperchylomicronemia',
          head: ['Feature', 'Details'],
          rows: [
            ['Inheritance / defect', '**Autosomal recessive**; **LPL** or **apoC-II** deficiency'],
            ['Labs', '**TAG >1000**, ↑↑ **chylomicrons**, **milky/creamy plasma** (creamy layer floats after refrigeration)'],
            ['Presentation', '**Childhood (<10 y)**: **recurrent acute pancreatitis** (abdominal pain), **hepatosplenomegaly**, **eruptive xanthomas** (orange-yellow papules), **lipemia retinalis**'],
            ['Major complication', '**Pancreatitis**'],
            ['Atherosclerosis', '**Not increased** (chylomicrons are too large to enter the arterial wall)'],
            ['Treatment', '**Very low-fat diet**; avoid alcohol; treat secondary factors'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Fibrates and niacin in type I',
          text: 'Slide 17 suggests "fibrates and niacin" may be needed. Fibrates work largely by **increasing LPL**, so they do little when **LPL or its activator apoC-II is absent**. The mainstay is **strict dietary fat restriction** (medium-chain triglycerides bypass chylomicrons). Newer therapies lower **apoC-III** (an LPL inhibitor), e.g., the antisense drug **olezarsen**, approved for familial chylomicronemia syndrome.',
          beyondLecture: true,
        },
        { type: 'slide', n: 18, caption: 'Type II familial hypercholesterolemia: defective LDL receptors (less often apoB-100 or PCSK9) → decreased LDL uptake.', identify: ['LDL receptor on liver and peripheral cells', 'LDL accumulates in blood', 'Oxidized LDL → foam cells'] },
        {
          type: 'table',
          title: 'Type II: familial hypercholesterolemia (FH)',
          head: ['Feature', 'Heterozygous', 'Homozygous'],
          rows: [
            ['Inheritance / defect', '**Autosomal dominant**; usually **LDL receptor** mutation (less often **apoB-100** or **PCSK9 gain of function**)', 'Same, two hits'],
            ['LDL', '**>300** (250–500)', '**>700** (500–1,000)'],
            ['Total cholesterol', '300–600', '600–1,000'],
            ['CAD', '**Before age 50**', '**Before age 20**'],
            ['Xanthomas', '**Tendon** (Achilles, elbows, extensor hand tendons) in young adults; **xanthelasma**; **corneal arcus**', 'Tendon xanthomas **within the first months of life**'],
            ['Treatment', 'Diet and lifestyle; **statins, PCSK9 inhibitors**', 'Often needs LDL apheresis and drugs that do not need receptors (beyond)'],
          ],
        },
        {
          type: 'list',
          title: 'Familial defective apoB-100',
          items: [
            '**Autosomal dominant** defect in **apoB-100** → LDL binds the receptor poorly.',
            'Lipid profile and presentation **resemble FH**, but often **milder**, because **apoE-mediated** clearance of remnants and IDL still works.',
            'Treatment: diet and lifestyle; lecture lists bile acid sequestrants and niacin (statins also lower LDL here; beyond).',
          ],
        },
        { type: 'slide', n: 20, caption: 'Familial defective apoB-100: LDL particles cannot bind the LDL receptor; remnant clearance via apoE is preserved.', identify: ['Defective apoB-100', 'LDL receptor', 'ApoE pathway intact'] },
        { type: 'slide', n: 21, caption: 'Type III dysbetalipoproteinemia: apoE2 particles are poorly cleared by the liver, so chylomicron remnants and IDL accumulate.', identify: ['ApoE2', 'Chylomicron remnants', 'IDL (VLDL remnants)'] },
        {
          type: 'table',
          title: 'Type III and type IV',
          head: ['', '**Type III: dysbetalipoproteinemia**', '**Type IV: hypertriglyceridemia**'],
          rows: [
            ['Inheritance / defect', '**Autosomal recessive**: **apoE2/E2** (binds receptors poorly)', '**Autosomal dominant**; exact defect **unknown**'],
            ['Mechanism', 'Remnants (**chylomicron remnants, IDL**) not cleared by liver', 'Hepatic **overproduction** and/or impaired clearance of **VLDL**'],
            ['Labs', 'TC >300, TAG 300–400 (roughly **equal** elevations), ↑ remnants', 'TAG **200–500**, ↑ VLDL, **HDL <35**'],
            ['Signs', '**Palmar** (yellow palmar creases) and **tuberoeruptive** xanthomas', 'Usually asymptomatic; eruptive xanthomas possible'],
            ['Complication', '**Premature ASCVD** (CAD, MI, stroke at a young age)', '↑ CAD risk; pancreatitis uncommon at usual levels'],
            ['Trigger', '**Requires a precipitating condition**: ↑ production (diabetes, alcohol) or ↓ clearance (**hypothyroidism**)', 'Associated with **type 2 diabetes, alcohol, high estrogen**'],
            ['Treatment', 'Manage the precipitant; diet and lipid-lowering drugs', 'Manage the precipitant; diet and lipid-lowering drugs'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why apoE2 needs a "second hit"',
          text: 'About 1% of people are **apoE2/E2**, but only a small fraction develop type III. ApoE2 binds receptors weakly, so remnant clearance is **marginal** but usually adequate. When remnant production rises (**diabetes, obesity, alcohol**) or LDL-receptor activity falls (**hypothyroidism**, estrogen loss), the marginal system is overwhelmed and remnants pile up. (ApoE4, by contrast, is the major genetic risk factor for **late-onset Alzheimer disease**; beyond.)',
          beyondLecture: true,
        },
        { type: 'slide', n: 24, caption: 'Summary of familial dyslipidemias: lipid levels, genetic defects and distinguishing characteristics.', identify: ['Type I: TAG >1000, LPL/apoC-II', 'Type II het vs hom: LDL, CAD age, tendon xanthomas', 'Type III: apoE2, needs precipitant', 'Type IV: TAG 200–500, low HDL'] },
        {
          type: 'table',
          title: 'Rapid review: Fredrickson types (II and V subtypes beyond lecture)',
          head: ['Type', 'Elevated particle', 'Defect', 'Clue'],
          rows: [
            ['**I**', 'Chylomicrons', 'LPL, apoC-II (AR)', 'Child with pancreatitis, creamy plasma, no CAD'],
            ['**IIa**', 'LDL', 'LDL-R, apoB-100, PCSK9 (AD)', 'Tendon xanthomas, early MI'],
            ['IIb (beyond)', 'LDL + VLDL', 'Polygenic (familial combined)', 'Most common familial form'],
            ['**III**', 'Remnants, IDL', 'apoE2/E2', 'Palmar xanthomas, needs a precipitant'],
            ['**IV**', 'VLDL', 'Unknown (AD)', 'Diabetes, alcohol, estrogen'],
            ['V (beyond)', 'VLDL + chylomicrons', 'Mixed', 'Pancreatitis in adults'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The initiating event in atherosclerosis is:',
      choices: [
        { text: 'Plaque rupture', why: 'Late complication.' },
        { text: 'Endothelial damage', why: 'Correct.' },
        { text: 'Calcification of the media', why: 'Mönckeberg sclerosis.' },
        { text: 'Smooth muscle hypertrophy', why: 'Later.' },
        { text: 'HDL accumulation', why: 'Protective.' },
      ],
      answer: 1,
      explanation: 'Driven by hypertension, smoking, LDL, hyperglycemia.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Acute pancreatitis from hyperlipidemia is associated with triglyceride levels above about:',
      choices: [
        { text: '150 mg/dL', why: 'Upper normal.' },
        { text: '200 mg/dL', why: 'Mild.' },
        { text: '500 mg/dL', why: 'Risk begins to rise; lecture cutoff is higher.' },
        { text: '1000 mg/dL', why: 'Correct.' },
        { text: '50 mg/dL', why: 'Low.' },
      ],
      answer: 3,
      explanation: 'Chylomicron sludging and FFA release.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which secondary cause typically raises LDL?',
      choices: [
        { text: 'Alcoholism', why: '↑ TAG.' },
        { text: 'Beta-blockers', why: '↑ TAG.' },
        { text: 'Hypothyroidism', why: 'Correct.' },
        { text: 'Pregnancy', why: 'Mainly ↑ TAG.' },
        { text: 'Exercise', why: 'Lowers lipids.' },
      ],
      answer: 2,
      explanation: 'Fewer LDL receptors; also nephrotic syndrome.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Diabetes mellitus typically causes which lipid pattern?',
      choices: [
        { text: '↑ TAG and ↓ HDL', why: 'Correct.' },
        { text: '↑ HDL', why: 'No.' },
        { text: 'Isolated ↑ LDL', why: 'Hypothyroidism.' },
        { text: '↓ TAG', why: 'No.' },
        { text: 'No change', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Insulin resistance → ↑ VLDL, ↓ LPL.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Statins lower LDL primarily by:',
      choices: [
        { text: 'Binding bile acids', why: 'Sequestrants.' },
        { text: 'Inhibiting HMG-CoA reductase, which increases hepatic LDL-receptor expression', why: 'Correct.' },
        { text: 'Activating PPAR-α', why: 'Fibrates.' },
        { text: 'Inhibiting PCSK9', why: 'PCSK9 inhibitors.' },
        { text: 'Activating LPL', why: 'Fibrates.' },
      ],
      answer: 1,
      explanation: 'Receptor up-regulation clears LDL.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which drug group has its major effect on triglycerides by activating PPAR-α?',
      choices: [
        { text: 'Statins', why: 'LDL.' },
        { text: 'Fibrates', why: 'Correct.' },
        { text: 'Bile acid sequestrants', why: 'May raise TAG.' },
        { text: 'PCSK9 inhibitors', why: 'LDL.' },
        { text: 'Aspirin', why: 'Antiplatelet.' },
      ],
      answer: 1,
      explanation: '↑ LPL, ↓ VLDL production.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which drug group may raise triglycerides?',
      choices: [
        { text: 'Statins', why: 'Slight ↓.' },
        { text: 'Fibrates', why: '↓↓.' },
        { text: 'Bile acid sequestrants', why: 'Correct.' },
        { text: 'PCSK9 inhibitors', why: 'Minimal effect.' },
        { text: 'Omega-3 fatty acids', why: 'Lower TAG.' },
      ],
      answer: 2,
      explanation: 'Avoid when TAG is already high.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Type I familial hyperchylomicronemia is caused by deficiency of:',
      choices: [
        { text: 'LDL receptor', why: 'Type II.' },
        { text: 'LPL or apoC-II', why: 'Correct.' },
        { text: 'ApoE2', why: 'Type III.' },
        { text: 'ApoB-100', why: 'FDB.' },
        { text: 'Unknown', why: 'Type IV.' },
      ],
      answer: 1,
      explanation: 'AR; TAG >1000.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which finding is characteristic of type I but NOT of type II hyperlipidemia?',
      choices: [
        { text: 'Tendon xanthomas', why: 'Type II.' },
        { text: 'Premature coronary artery disease', why: 'Type II.' },
        { text: 'Recurrent pancreatitis and lipemia retinalis', why: 'Correct.' },
        { text: 'Corneal arcus', why: 'Type II.' },
        { text: 'Autosomal dominant inheritance', why: 'Type II.' },
      ],
      answer: 2,
      explanation: 'Type I has no increased atherosclerosis.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Familial hypercholesterolemia is most commonly caused by a mutation in:',
      choices: [
        { text: 'ApoB-100', why: 'Less common.' },
        { text: 'PCSK9', why: 'Less common.' },
        { text: 'LDL receptor', why: 'Correct.' },
        { text: 'LPL', why: 'Type I.' },
        { text: 'ApoE', why: 'Type III.' },
      ],
      answer: 2,
      explanation: 'AD; heterozygotes ~1 in 250 (beyond).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Type III dysbetalipoproteinemia results from:',
      choices: [
        { text: 'ApoE2 homozygosity causing poor hepatic clearance of remnants and IDL', why: 'Correct.' },
        { text: 'LPL deficiency', why: 'Type I.' },
        { text: 'LDL-receptor deficiency', why: 'Type II.' },
        { text: 'Hepatic VLDL overproduction alone', why: 'Type IV.' },
        { text: 'ApoA-I deficiency', why: 'Low HDL.' },
      ],
      answer: 0,
      explanation: 'Usually needs a precipitant.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Palmar xanthomas (yellow deposits in palm creases) suggest which familial type?',
      choices: [
        { text: 'Type I', why: 'Eruptive xanthomas.' },
        { text: 'Type II', why: 'Tendon xanthomas.' },
        { text: 'Type III', why: 'Correct.' },
        { text: 'Type IV', why: 'Usually none.' },
        { text: 'Abetalipoproteinemia', why: 'Low lipids.' },
      ],
      answer: 2,
      explanation: 'Also tuberoeruptive xanthomas.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 7-year-old girl has her third episode of epigastric pain radiating to the back with elevated lipase. Her blood sample looks like cream of tomato soup; TAG 3,200 mg/dL. Her parents are healthy first cousins. Which treatment is most important?',
      choices: [
        { text: 'High-intensity statin', why: 'LDL is not the problem.' },
        { text: 'Very low-fat diet', why: 'Correct.' },
        { text: 'PCSK9 inhibitor', why: 'No.' },
        { text: 'Bile acid sequestrant', why: 'May raise TAG.' },
        { text: 'High-carbohydrate, high-fat diet', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Type I (AR; consanguinity); no chylomicrons = no TAG load.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 34-year-old man has an MI. He has nodules on both Achilles tendons and a white ring around the cornea. His father died of an MI at 41. LDL is 340 mg/dL, TAG normal. What is the inheritance and underlying defect?',
      choices: [
        { text: 'Autosomal recessive; LPL', why: 'Type I.' },
        { text: 'Autosomal dominant; LDL receptor', why: 'Correct.' },
        { text: 'X-linked; apoA-I', why: 'No.' },
        { text: 'Autosomal recessive; apoE2', why: 'Type III.' },
        { text: 'Mitochondrial; HMG-CoA reductase', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Heterozygous FH.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 6-year-old has yellow papules on the elbows and knees since infancy and an LDL of 850 mg/dL; both parents have LDL ~300. Which treatment approach is least likely to work on its own, and why?',
      choices: [
        { text: 'Statins, because they work mainly by increasing LDL receptors, which this child cannot make', why: 'Correct. Homozygous FH.' },
        { text: 'LDL apheresis, because it removes LDL', why: 'It works.' },
        { text: 'Diet, because it lowers LDL', why: 'Helps a little.' },
        { text: 'Drugs that lower apoB production independent of receptors', why: 'These help homozygotes.' },
        { text: 'Liver transplant, because it supplies receptors', why: 'Curative.' },
      ],
      answer: 0,
      explanation: 'Receptor-negative patients respond poorly to statins and PCSK9 inhibitors.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 55-year-old man with newly diagnosed hypothyroidism and poorly controlled diabetes develops yellow streaks in his palm creases. TC 380, TAG 360; lipoprotein electrophoresis shows a broad beta band. Genotyping shows apoE2/E2. Why did his disease appear now?',
      choices: [
        { text: 'Hypothyroidism lowers LDL-receptor activity and diabetes increases remnant production, overwhelming marginal apoE2 clearance', why: 'Correct. Type III.' },
        { text: 'ApoE2 only appears after age 50', why: 'Present from birth.' },
        { text: 'Thyroid hormone activates PCSK9', why: 'No.' },
        { text: 'He acquired an LDL-receptor mutation', why: 'No.' },
        { text: 'Diabetes causes apoE2', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat precipitants (levothyroxine, glucose control).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 48-year-old woman with obesity and type 2 diabetes drinks 4 beers nightly. TAG 420 mg/dL, HDL 30 mg/dL, LDL 110 mg/dL. She has no xanthomas. Which pattern best fits?',
      choices: [
        { text: 'Type I', why: 'TAG would exceed 1000; childhood.' },
        { text: 'Type II', why: 'LDL not high.' },
        { text: 'Type III', why: 'Needs apoE2 and remnants.' },
        { text: 'Type IV (or secondary hypertriglyceridemia)', why: 'Correct.' },
        { text: 'Abetalipoproteinemia', why: 'Lipids low.' },
      ],
      answer: 3,
      explanation: 'Increased VLDL with low HDL; address alcohol, glucose, weight.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 40-year-old with nephrotic syndrome (urine protein 9 g/day, albumin 1.8 g/dL) has LDL 260 mg/dL. Why is his LDL high?',
      choices: [
        { text: 'Low oncotic pressure stimulates hepatic synthesis of lipoproteins along with albumin', why: 'Correct.' },
        { text: 'He has FH', why: 'Secondary cause explains it.' },
        { text: 'Urine loss of LDL receptors', why: 'No.' },
        { text: 'LPL is lost in urine', why: 'LPL loss affects TAG (partial contributor), not the main LDL cause.' },
        { text: 'Hypothyroidism', why: 'No data.' },
      ],
      answer: 0,
      explanation: 'Treat the kidney disease; statins often used.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 60-year-old with LDL 160 mg/dL on maximal statin therapy after an MI is started on an injectable monoclonal antibody; LDL falls to 60 mg/dL. How does it work?',
      choices: [
        { text: 'Blocks NPC1L1 in the gut', why: 'Ezetimibe (oral).' },
        { text: 'Binds PCSK9 so LDL receptors recycle instead of being degraded', why: 'Correct.' },
        { text: 'Activates PPAR-α', why: 'Fibrate.' },
        { text: 'Binds bile acids', why: 'Sequestrant.' },
        { text: 'Inhibits CETP', why: 'No approved drug.' },
      ],
      answer: 1,
      explanation: 'Evolocumab/alirocumab.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old with TAG 280 mg/dL and LDL 180 mg/dL is started on cholestyramine. Six weeks later LDL is 150 but TAG is 410. What happened?',
      choices: [
        { text: 'The sequestrant raised hepatic bile acid synthesis and LDL receptors (↓ LDL) but also increased VLDL production (↑ TAG)', why: 'Correct.' },
        { text: 'Cholestyramine inhibits LPL directly', why: 'No.' },
        { text: 'Lab error', why: 'Expected effect.' },
        { text: 'He developed type I disease', why: 'No.' },
        { text: 'Cholestyramine activates PCSK9 only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Avoid sequestrants when TAG is elevated.',
      omm: false,
    },
  ],
}
