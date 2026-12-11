// Source: FMM3/Physiology_export (1).zip › L#32 Assessment of renal function - clearance and GFR .pptx — Robert A. Johnson, PhD (46 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const clearanceSvg = `
<svg viewBox="0 0 680 352" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Typical renal clearances compared with GFR of about 120 mL/min. Albumin 0 (not filtered). Glucose 0 (filtered then fully reabsorbed, below the transport maximum). Sodium about 1 mL/min (filtered, over 99 percent reabsorbed). Urea about 60 mL/min (filtered, about half reabsorbed). Inulin 120 mL/min, equal to GFR (filtered only). Creatinine about 140 mL/min (filtered plus about 15 percent secreted, so it slightly overestimates GFR). PAH about 600 mL/min, equal to effective renal plasma flow (filtered plus secreted, about 90 percent extracted). A clearance below GFR means net reabsorption; above GFR means net secretion. Clearance equals urine concentration times urine flow divided by plasma concentration.">
<style>.gf-t{fill:var(--ink);font-size:13px;font-weight:700}.gf-h{fill:var(--ink);font-size:11.5px;font-weight:700}.gf-v{fill:var(--ink);font-size:11px}.gf-s{fill:var(--muted);font-size:10.5px}</style>
<text class="gf-t" x="340" y="18" text-anchor="middle">Clearance ladder: compare every clearance with GFR</text>
<text class="gf-v" x="340" y="38" text-anchor="middle">C = (U × V̇) / P    ·    C &lt; GFR → net reabsorption    ·    C > GFR → net secretion</text>
<text class="gf-h" x="140" y="75" text-anchor="end">Albumin</text>
<rect x="150" y="62" width="2" height="18" rx="3" fill="var(--c4)"/>
<text class="gf-v" x="160" y="75" text-anchor="start">0 · not filtered</text>
<text class="gf-h" x="140" y="105" text-anchor="end">Glucose</text>
<rect x="150" y="92" width="2" height="18" rx="3" fill="var(--c4)"/>
<text class="gf-v" x="160" y="105" text-anchor="start">0 · filtered, 100% reabsorbed</text>
<text class="gf-h" x="140" y="135" text-anchor="end">Na⁺</text>
<rect x="150" y="122" width="2" height="18" rx="3" fill="var(--c4)"/>
<text class="gf-v" x="160" y="135" text-anchor="start">1 mL/min · filtered, >99% reabsorbed</text>
<text class="gf-h" x="140" y="165" text-anchor="end">Urea</text>
<rect x="150" y="152" width="45" height="18" rx="3" fill="var(--c4)"/>
<text class="gf-v" x="203.0" y="165" text-anchor="start">60 mL/min · filtered, ~50% reabsorbed</text>
<text class="gf-h" x="140" y="195" text-anchor="end">Inulin</text>
<rect x="150" y="182" width="90" height="18" rx="3" fill="var(--c2)"/>
<text class="gf-v" x="248.0" y="195" text-anchor="start">120 mL/min · = GFR (filtered only)</text>
<text class="gf-h" x="140" y="225" text-anchor="end">Creatinine</text>
<rect x="150" y="212" width="105" height="18" rx="3" fill="var(--c5)"/>
<text class="gf-v" x="263.0" y="225" text-anchor="start">140 mL/min · ≈ GFR (+~15% secreted)</text>
<text class="gf-h" x="140" y="255" text-anchor="end">PAH</text>
<rect x="150" y="242" width="450" height="18" rx="3" fill="var(--c1)"/>
<text class="gf-v" x="592.0" y="255" text-anchor="end" style="fill:var(--paper)">600 mL/min · = effective RPF</text>
<line x1="240.0" y1="54" x2="240.0" y2="272" stroke="var(--c2)" stroke-width="1.6" stroke-dasharray="5 4"/>
<text class="gf-s" x="240.0" y="286" text-anchor="middle" style="fill:var(--c2)">GFR ≈ 120</text>
<rect x="20" y="296" width="640" height="46" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gf-v" x="32" y="314" text-anchor="start">Renal blood flow = RPF / (1 − Hct): 600 / (1 − 0.40) = 1000 mL/min.</text>
<text class="gf-v" x="32" y="332" text-anchor="start">Filtration fraction = GFR / RPF = 120 / 600 ≈ 0.20 (beyond lecture).</text>
</svg>
`

export default {
  summary: [
    '**Clearance** is the volume of plasma completely cleared of a substance per unit time: **C = (U × V̇) / P** (mL/min). The lecturer calls it a "**guaranteed COMLEX concept**".',
    '**Inulin** is freely filtered and neither reabsorbed nor secreted, so **C_inulin = GFR (~120 mL/min)**: the gold standard, but it must be infused. **Creatinine** is endogenous and about **85% filtered + 15% secreted**, so **C_Cr slightly overestimates GFR**. It is the most widely used test (24-hour urine).',
    '**PAH** is filtered **and** secreted, with near-zero renal venous concentration, so **C_PAH = effective renal plasma flow (~600 mL/min)**. **RBF = RPF / (1 − Hct)**; e.g., 600 / 0.6 = **1000 mL/min**.',
    'Compare any clearance with GFR: **C < GFR → net reabsorption** (glucose and albumin 0; Na⁺, urea, phosphate, Cl⁻ in between). **C > GFR → net secretion** (PAH, creatinine slightly).',
    'Filtration barrier: **fenestrated endothelium** (70–100 nm; holds back cells) → **negatively charged GBM** (repels albumin) → **podocyte slits** (25–60 nm, slit diaphragms). Size and charge both matter. Free **hemoglobin and myoglobin** can filter. Renal **autoregulation** (myogenic response) keeps GFR stable and protects the glomeruli.',
  ],
  sections: [
    {
      id: 'glomerular-filtration',
      title: 'Glomerular filtration: why the glomerulus is built to filter',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'High pressure that does not decay',
          text: 'In an ordinary capillary, hydrostatic pressure falls from about 35 to 15 mm Hg along its length, so filtration turns into reabsorption. The glomerular bed sits **early** in the renal circuit (right after the afferent arteriole) and **empties into another arteriole**. Its hydrostatic pressure therefore stays **high (~50–60 mm Hg) and barely falls** along the capillary. Add a **huge surface area** and **high permeability (K_f)**, and the glomerulus filters about **180 L/day**.',
        },
        {
          type: 'list',
          items: [
            'Glomerular filtration is the **first step** in forming urine. Blood enters via the **afferent arteriole**, part of the plasma filters into **Bowman space** (the ultrafiltrate), and the rest leaves via the **efferent arteriole**.',
            'Filtration is governed by **Starling pressures**: **GFR = K_f × [(P_GC − P_BS) − (π_GC − π_BS)]**. Normally **π_BS ≈ 0**, because almost no protein is filtered (beyond lecture: the equation; covered in the RBF/GFR lecture).',
            'Bowman space is **continuous with the renal tubules**.',
          ],
        },
        { type: 'slide', n: 13, caption: 'EM close-up of the barrier: blood side (fenestrated endothelium), basement membrane, and podocyte processes on the urinary (Bowman space) side.', identify: ['Endothelium with fenestrae', 'Basement membrane (BM)', 'Podocyte processes', 'Bowman space'] },
      ],
    },
    {
      id: 'barrier',
      title: 'The filtration barrier: size and charge',
      nodes: [
        {
          type: 'table',
          title: 'Layers of the glomerular filtration barrier',
          head: ['Layer', 'Feature', 'What it stops'],
          rows: [
            ['**1 · Endothelium**', '**Large fenestrations (70–100 nm)**', '**Cells (RBCs)**. Fluid, solutes and plasma proteins all pass this layer'],
            ['**2 · Basement membrane**', '**Fixed negative charge** (glycoproteins; heparan sulfate)', '**Repels anionic plasma proteins** (albumin); cations filter more readily'],
            ['**3 · Epithelium (podocytes)**', '**Filtration slits 25–60 nm** bridged by **slit diaphragms**; some contractility', 'Smaller openings than the endothelium: the **key size barrier**'],
          ],
          caption: 'Negative charges sit at several levels: the endothelial surface, the GBM and the foot processes.',
        },
        { type: 'slide', n: 14, caption: 'The three layers of the barrier and what each contributes.', identify: ['Endothelial fenestrations', 'Basement membrane (negative charge)', 'Podocyte filtration slits / slit diaphragm'] },
        { type: 'slide', n: 17, caption: 'Layer 2: fixed negative charges repel plasma proteins and attract cations; loss of charge causes proteinuria.', identify: ['Negatively charged glycoproteins', 'Albumin repelled'] },
        { type: 'slide', n: 18, caption: 'Layer 3: podocytes attach to the GBM by foot processes; the slits (25–60 nm) are bridged by thin diaphragms.', identify: ['Podocyte', 'Foot processes', 'Filtration slit with diaphragm'] },
        { type: 'slide', n: 20, caption: 'Filterability by molecular weight and charge: small molecules filter freely; at the same size, cationic molecules filter more readily than anionic ones; free hemoglobin and myoglobin can filter. The table gives relative permeability: inulin 0.98, myoglobin 0.75, hemoglobin 0.03, albumin < 0.01.', identify: ['Filterability vs size curve', 'Cationic vs neutral vs anionic curves', 'Hemoglobin and myoglobin', 'Albumin'] },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Above 66.5 kDa never filters; below it filters freely" is too simple',
          text: 'Slide 21 boils filtration down to one cutoff at albumin’s size. The slide 20 graph itself shows a **gradient**. Molecules up to about **7 kDa** (inulin ~5 kDa, glucose, urea) filter **freely**. Filterability then **falls progressively** up to about **70 kDa**, and **charge** shifts the curve. **Myoglobin (~17 kDa)** and **free hemoglobin dimers (~32 kDa)** filter **partially**, which is enough to cause pigment nephropathy. **β2-microglobulin** and **light chains** filter and are normally reabsorbed by the PCT. Use the gradient, not the single cutoff.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Charge loss and minimal change disease',
          text: 'Slide 17 links loss of the barrier’s negative charge to proteinuria in **minimal change disease**. That is the classic board explanation, and boards still use it ("loss of polyanions → selective albuminuria"). Current understanding puts the **podocyte (foot-process effacement and slit-diaphragm disruption)** at the center. The charge contribution is debated.',
        },
        {
          type: 'table',
          title: 'Nephrotic vs nephritic (where the barrier fails)',
          head: ['Feature', 'Nephrotic', 'Nephritic'],
          rows: [
            ['Main defect', '**Podocyte / size-charge barrier**', '**Inflammation** of the capillary wall'],
            ['Urine', '**Proteinuria > 3.5 g/day**, fatty casts (oval fat bodies)', '**Hematuria, RBC casts**, mild proteinuria'],
            ['Systemic', 'Edema, **hypoalbuminemia**, hyperlipidemia, hypercoagulability (antithrombin III loss)', '**Hypertension, oliguria**, azotemia'],
            ['Examples', 'Minimal change, FSGS, membranous, diabetic nephropathy, amyloidosis', 'Post-strep GN, IgA nephropathy, RPGN, Alport'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'autoregulation',
      title: 'Renal blood flow, autoregulation and GFR',
      nodes: [
        {
          type: 'list',
          items: [
            'In a rigid **steel tube**, flow rises in direct proportion to perfusion pressure (**no autoregulation**). The **kidney autoregulates**: within the autoregulatory range, changes in arterial pressure barely change RBF or GFR.',
            '**Myogenic response:** a rise in pressure stretches the afferent arteriolar smooth muscle, which **contracts**. Resistance rises, so the pressure transmitted to the glomerulus stays about the same (100 → 50 mm Hg normally; 150 mm Hg is still held near 50–75).',
            'This **protects the glomeruli** from hypertensive damage and **keeps GFR optimal** over a wide range of pressures. That is the primary purpose of renal autoregulation.',
            'The second autoregulatory mechanism is **tubuloglomerular feedback** (previous lecture). Autoregulation works over roughly **80–180 mm Hg** mean arterial pressure (beyond lecture: the range).',
          ],
        },
        { type: 'slide', n: 23, caption: 'Steel tube (flow rises linearly with pressure) vs kidney (flow held nearly constant within the autoregulatory range).', identify: ['Linear pressure–flow (no autoregulation)', 'Autoregulatory plateau'] },
        { type: 'slide', n: 25, caption: 'The myogenic response protects the glomeruli: when arterial pressure rises, afferent constriction keeps glomerular pressure near normal.', identify: ['Normal: 100 → 50 mm Hg', 'Hypertension with constriction: 150 → 50', 'Without constriction: 150 → 75'] },
        { type: 'slide', n: 26, caption: 'Renal blood flow and GFR stay nearly flat across a wide range of arterial pressures.', identify: ['Renal blood flow curve', 'GFR curve', 'Autoregulatory range'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'When autoregulation fails',
          items: [
            'Below the autoregulatory range (shock, sepsis), GFR falls with pressure → **prerenal AKI** (BUN:Cr > 20, FENa < 1%).',
            'In **chronic hypertension**, the curve shifts **right**. Lowering pressure too fast can then drop GFR.',
            'In **CKD and diabetes**, impaired afferent constriction transmits systemic pressure to the glomerulus → **hyperfiltration injury**. This is one reason **ACE inhibitors/ARBs and SGLT2 inhibitors** (which restore afferent tone via TGF) are renoprotective.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'clearance',
      title: 'Renal clearance',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'What clearance really means',
          text: 'Clearance turns an **excretion rate** (mg/min) into a **virtual plasma volume** (mL/min). The kidney did not literally strip every molecule from a set volume of plasma. The question is: "how many mL of plasma would contain the amount excreted each minute?" That is why its units look like a flow and why it can be compared directly with **GFR** and **RPF**.',
        },
        {
          type: 'list',
          items: [
            '**Clearance** in general is the rate at which a substance is removed from the plasma, in volume per time. **Total-body clearance** = all organs together; **hepatic clearance** = by the liver; **renal clearance** = by the kidneys.',
            '**Renal clearance:** the volume of plasma completely cleared of a substance by the kidneys per unit time.',
            '**C_x = (U_x × V̇) / P_x**, where U_x = urine concentration (mg/mL), V̇ = urine flow (mL/min), and P_x = plasma concentration (mg/mL). Units: (mg/mL × mL/min) / (mg/mL) = **mL/min**. "This is an equation you need to know!!!"',
          ],
        },
        { type: 'svg', title: 'Clearance ladder', svg: clearanceSvg },
        { type: 'slide', n: 31, caption: 'The clearance equation: C = (U × V̇) / P. Urine concentration times urine flow, divided by plasma concentration.', identify: ['U_x (urine concentration)', 'V̇ (urine flow)', 'P_x (plasma concentration)'] },
        {
          type: 'list',
          title: 'Renal clearance of various substances (slides 32–33)',
          items: [
            '**Albumin: C = 0** → not filtered at the glomerulus.',
            '**Glucose: C = 0** → filtered, but **completely reabsorbed** in the proximal tubule (normally).',
            '**Na⁺, urea, phosphate, Cl⁻: C > 0** but below GFR → filtered and **partially reabsorbed**.',
          ],
        },
      ],
    },
    {
      id: 'inulin-creatinine',
      title: 'Measuring GFR: inulin and creatinine',
      nodes: [
        {
          type: 'table',
          title: 'The three clearances you must know',
          head: ['Marker', 'Handling', 'Clearance equals', 'Normal', 'Catch'],
          rows: [
            ['**Inulin** (fructose polymer, ~5 kDa)', 'Freely filtered; **neither reabsorbed nor secreted**', '**GFR** (most exact)', '**~120 mL/min** (~125)', '**Exogenous**: must be infused IV'],
            ['**Creatinine** (from muscle creatine)', '**~85% filtered + ~15% secreted**; not reabsorbed', '≈ GFR (**slight overestimate**)', 'Slide: 95–105 mL/min/1.73 m²', 'Needs a complete **24-hour urine**; depends on muscle mass'],
            ['**PAH** (para-aminohippuric acid, organic acid)', '**Filtered AND secreted**; renal venous concentration ~0', '**Effective RPF**', '**~600 mL/min**', 'Multiply by 1/(1 − Hct) for **RBF**'],
          ],
        },
        { type: 'slide', n: 36, caption: 'Inulin clearance estimates GFR: amount filtered = amount excreted. Example: P = 1 mg/mL, U = 132 mg/mL, V̇ = 1 mL/min → GFR = 132 mL/min.', identify: ['Amount filtered = amount excreted', 'U_inulin', 'P_inulin', 'V̇'] },
        { type: 'slide', n: 39, caption: 'Example A: freely filtered, neither reabsorbed nor secreted. Excreted = filtered, which is why inulin is the ideal GFR marker.', identify: ['Filtration only', 'Amount excreted = amount filtered'] },
        { type: 'slide', n: 40, caption: 'Creatinine clearance: the most widely used GFR test, from a 24-hour urine collection.', identify: ['U_Cr', 'V̇ from 24-h volume ÷ 1440 min', 'P_Cr'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two details on the creatinine slide',
          text: 'Slide 40 lists the normal range as "95–105 mL/min/**1.75** m²". The standard normalization is **1.73 m²** of body surface area. The real normal range is also **wider** and age-dependent (roughly **90–140 mL/min/1.73 m²** in young adults, declining with age). Because about **15% of creatinine is secreted**, **C_Cr overestimates GFR by about 10–20%**, and the error grows as GFR falls.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Creatinine traps on exams',
          items: [
            '**Plasma creatinine roughly doubles when GFR halves** (inverse, hyperbolic relationship). Early GFR loss barely moves serum creatinine.',
            '**Trimethoprim** and **cimetidine** block creatinine **secretion**: serum creatinine rises with **no true fall in GFR**.',
            '**Low muscle mass** (elderly, amputees, cirrhosis) → low creatinine → **overestimated** GFR. **eGFR equations** (CKD-EPI 2021, race-free) estimate GFR from serum creatinine ± **cystatin C**.',
            '**BUN** depends on GFR **and** on protein intake, GI bleeding, catabolism and **urea reabsorption** (enhanced in volume depletion) → **BUN:Cr > 20 in prerenal azotemia**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pah',
      title: 'Measuring renal plasma and blood flow: PAH',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why PAH clearance = plasma flow',
          text: 'If the kidney removed **every** molecule of a substance from the plasma that passes through it, then the plasma cleared per minute would equal the plasma **delivered** per minute. PAH comes close: what escapes filtration is almost entirely **secreted** by the PCT organic anion transporters, so renal venous PAH is near zero. Its clearance therefore ≈ **renal plasma flow**. About **10%** of PAH escapes (extraction ~90%, partly because some blood perfuses non-secreting tissue), so C_PAH is called **effective** RPF (beyond lecture: the 10%).',
        },
        {
          type: 'list',
          items: [
            '**C_PAH = effective RPF ≈ 600 mL/min.**',
            '**RBF = RPF / (1 − Hct).** Example: RPF 600 mL/min, Hct 40% → 600 / 0.60 = **1000 mL/min** (about 20% of cardiac output).',
            '**Filtration fraction = GFR / RPF ≈ 120 / 600 ≈ 0.20** (beyond lecture: this is in the next lecture).',
          ],
        },
        { type: 'slide', n: 41, caption: 'PAH: freely filtered AND secreted, venous concentration (in theory) zero, so C_PAH = effective renal plasma flow (~600 mL/min). Adjust by hematocrit for RBF.', identify: ['PAH filtered and secreted', 'RPF = C_PAH', 'RBF = RPF / (1 − Hct)'] },
        { type: 'slide', n: 42, caption: 'Inulin (or creatinine): about 1/5 of plasma is filtered and none is secreted → GFR. PAH: 1/5 filtered, the remaining 4/5 secreted ("100% secreted") → RPF.', identify: ['Inulin: filtered fraction only (GFR)', 'PAH: filtered + secreted (RPF)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'PAH and drugs',
          text: 'PAH shares the **organic anion transporters (OAT1/3)** with **penicillin**, loop and thiazide diuretics, NSAIDs, methotrexate and uric acid. **Probenecid** blocks them, which historically was used to **prolong penicillin levels** and would lower C_PAH (beyond lecture).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'interpretation',
      title: 'Interpreting a clearance',
      nodes: [
        {
          type: 'table',
          title: 'Clearance relative to GFR',
          head: ['Result', 'Meaning', 'Examples'],
          rows: [
            ['**C = 0**', 'Not filtered, or filtered and fully reabsorbed', 'Albumin; glucose below threshold'],
            ['**0 < C < GFR**', '**Net reabsorption**', 'Na⁺ (~1 mL/min), urea (~60), Cl⁻, phosphate, K⁺ (normally)'],
            ['**C = GFR**', 'Filtration only (or reabsorption exactly equals secretion)', 'Inulin'],
            ['**C > GFR**', '**Net secretion**', 'Creatinine (slightly), PAH, penicillin'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Fractional excretion: the clinical form of the same idea',
          text: '**FE_x = C_x / C_Cr = (U_x × P_Cr) / (P_x × U_Cr)**. This is the share of the filtered load that is excreted, and V̇ cancels out, so a spot urine works. **FENa < 1%** → the tubules are avidly reabsorbing Na⁺ (**prerenal**). **FENa > 2%** → tubular damage (**ATN**) or diuretics. On diuretics, use **FEurea < 35%** instead (beyond lecture).',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Urine inulin is 60 mg/mL, urine flow 2 mL/min and plasma inulin 1 mg/mL. GFR is:',
      choices: [
        { text: '30 mL/min', why: 'Divided instead of multiplied.' },
        { text: '60 mL/min', why: 'Forgot the urine flow.' },
        { text: '120 mL/min', why: 'Correct. (60 × 2) / 1.' },
        { text: '240 mL/min', why: 'Doubled twice.' },
        { text: '600 mL/min', why: 'That is a typical RPF.' },
      ],
      answer: 2,
      explanation: 'C = U × V̇ / P = 60 × 2 / 1 = 120 mL/min.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Inulin clearance equals GFR because inulin is:',
      choices: [
        { text: 'Filtered and completely secreted', why: 'That describes PAH (RPF).' },
        { text: 'Freely filtered, neither reabsorbed nor secreted', why: 'Correct.' },
        { text: 'Not filtered but secreted', why: 'No.' },
        { text: 'Filtered and completely reabsorbed', why: 'That describes glucose.' },
        { text: 'Produced by muscle at a constant rate', why: 'That describes creatinine.' },
      ],
      answer: 1,
      explanation: 'Amount excreted = amount filtered → clearance = GFR.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Creatinine clearance slightly overestimates GFR because creatinine is:',
      choices: [
        { text: 'Partly reabsorbed', why: 'Reabsorption would make it underestimate GFR.' },
        { text: 'Partly secreted by the tubules', why: 'Correct. About 15%.' },
        { text: 'Protein-bound', why: 'It is not significantly bound.' },
        { text: 'Larger than albumin', why: 'It is a small molecule (113 Da).' },
        { text: 'Exogenous', why: 'It is endogenous.' },
      ],
      answer: 1,
      explanation: '85% filtered + 15% secreted → more appears in the urine than filtration alone would deliver.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'PAH clearance is 600 mL/min and hematocrit is 45%. Renal blood flow is about:',
      choices: [
        { text: '330 mL/min', why: 'Multiplied by (1 − Hct) instead of dividing.' },
        { text: '600 mL/min', why: 'That is RPF.' },
        { text: '870 mL/min', why: 'Arithmetic slip.' },
        { text: '1090 mL/min', why: 'Correct. 600 / 0.55.' },
        { text: '1330 mL/min', why: 'Divided by Hct.' },
      ],
      answer: 3,
      explanation: 'RBF = RPF / (1 − Hct) = 600 / 0.55 ≈ 1090 mL/min.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which layer of the filtration barrier mainly keeps red blood cells out of Bowman space?',
      choices: [
        { text: 'Fenestrated endothelium', why: 'Correct. Its 70–100 nm pores stop cells but pass plasma.' },
        { text: 'Negatively charged GBM', why: 'Repels proteins.' },
        { text: 'Podocyte slit diaphragms', why: 'The finest sieve, but cells are already stopped upstream.' },
        { text: 'Parietal epithelium', why: 'Not in the barrier.' },
        { text: 'Mesangial cells', why: 'Between the loops.' },
      ],
      answer: 0,
      explanation: 'Endothelium → cells; GBM → charge; slit diaphragm → size.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'At equal molecular size, which molecule filters most readily across the glomerulus?',
      choices: [
        { text: 'A polyanionic dextran', why: 'Repelled by the fixed negative charges.' },
        { text: 'A neutral dextran', why: 'Intermediate.' },
        { text: 'A polycationic dextran', why: 'Correct. Attracted by the negative charges.' },
        { text: 'Albumin', why: 'Anionic and near the size limit.' },
        { text: 'All filter equally', why: 'Charge matters.' },
      ],
      answer: 2,
      explanation: 'Cationic > neutral > anionic at the same radius.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Glucose clearance in a healthy person is:',
      choices: [
        { text: 'Equal to GFR', why: 'It is reabsorbed.' },
        { text: 'Zero', why: 'Correct. Filtered and completely reabsorbed below the threshold.' },
        { text: 'Equal to RPF', why: 'No.' },
        { text: 'Greater than GFR', why: 'It is not secreted.' },
        { text: 'About 60 mL/min', why: 'That is urea.' },
      ],
      answer: 1,
      explanation: 'Glucose appears in the urine only above the threshold (~200 mg/dL) or with SGLT2 inhibition.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A substance has a clearance of 1 mL/min while GFR is 120 mL/min. It is freely filtered. This indicates:',
      choices: [
        { text: 'Net secretion', why: 'C < GFR means reabsorption.' },
        { text: 'Net reabsorption of over 99% of the filtered load', why: 'Correct. Typical of Na⁺.' },
        { text: 'No filtration', why: 'It is freely filtered.' },
        { text: 'Filtration only', why: 'That would give C = GFR.' },
        { text: 'Measurement error; clearance cannot be below 10', why: 'Clearance can be any value from 0 upward.' },
      ],
      answer: 1,
      explanation: 'C/GFR = fractional excretion ≈ 0.8%.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The main purpose of renal autoregulation is to:',
      choices: [
        { text: 'Raise RBF proportionally with arterial pressure', why: 'That is the steel-tube (no autoregulation) case.' },
        { text: 'Keep GFR (and RBF) nearly constant across a range of arterial pressures and protect the glomeruli', why: 'Correct.' },
        { text: 'Concentrate the urine', why: 'That is the medullary gradient.' },
        { text: 'Increase renin release when pressure rises', why: 'Renin rises when pressure falls.' },
        { text: 'Match RBF to renal O₂ demand', why: 'Renal flow far exceeds metabolic need; it serves filtration.' },
      ],
      answer: 1,
      explanation: 'Myogenic response + TGF.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'When systemic pressure rises, the myogenic response protects the glomerulus by:',
      choices: [
        { text: 'Dilating the afferent arteriole', why: 'That would transmit more pressure.' },
        { text: 'Constricting the afferent arteriole in response to stretch', why: 'Correct.' },
        { text: 'Constricting the efferent arteriole', why: 'That would raise P_GC.' },
        { text: 'Contracting podocytes', why: 'Not the main mechanism.' },
        { text: 'Releasing renin', why: 'Renin falls with high pressure.' },
      ],
      answer: 1,
      explanation: 'Stretch → depolarization → Ca²⁺ entry → afferent contraction.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which statement about free hemoglobin and myoglobin is correct?',
      choices: [
        { text: 'They cannot be filtered because they are larger than albumin', why: 'Both are smaller than albumin.' },
        { text: 'They can be filtered when free in the circulation', why: 'Correct. This is the basis of pigment nephropathy.' },
        { text: 'They are actively secreted by the PCT', why: 'No.' },
        { text: 'They are filtered only when the GBM charge is lost', why: 'Size permits partial filtration normally.' },
        { text: 'They raise inulin clearance', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Myoglobin ~17 kDa; free Hb dimers ~32 kDa. Haptoglobin normally binds free Hb to prevent filtration.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Total renal clearance differs from total-body clearance in that renal clearance:',
      choices: [
        { text: 'Counts removal by all organs', why: 'That is total-body clearance.' },
        { text: 'Counts only removal by the kidneys', why: 'Correct.' },
        { text: 'Has units of mg/min', why: 'Clearance is in volume per time.' },
        { text: 'Applies only to inulin', why: 'Any substance has a renal clearance.' },
        { text: 'Always equals GFR', why: 'Only for inulin-like markers.' },
      ],
      answer: 1,
      explanation: 'Total-body = renal + hepatic + other.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 70-kg man collects a 24-hour urine of 1440 mL. Urine creatinine is 100 mg/dL; serum creatinine is 1.0 mg/dL. What is his creatinine clearance, and how does it relate to true GFR?',
      choices: [
        { text: '100 mL/min; slightly above true GFR because of tubular secretion', why: 'Correct. V̇ = 1 mL/min; C = 100 × 1 / 1.' },
        { text: '100 mL/min; slightly below true GFR because of reabsorption', why: 'Creatinine is not reabsorbed.' },
        { text: '1440 mL/min; equals RPF', why: 'Forgot to convert to minutes.' },
        { text: '10 mL/min; equals GFR exactly', why: 'Arithmetic error.' },
        { text: '144 mL/min; underestimates GFR', why: 'Wrong.' },
      ],
      answer: 0,
      explanation: '1440 mL / 1440 min = 1 mL/min. C = (100 × 1) / 1.0 = 100 mL/min, about 10–20% above true GFR.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 66-year-old man with a UTI starts trimethoprim-sulfamethoxazole. Three days later serum creatinine rises from 1.1 to 1.4 mg/dL. Urinalysis is bland, urine output is normal and cystatin C is unchanged. What is the best explanation?',
      choices: [
        { text: 'Acute interstitial nephritis', why: 'Possible with sulfonamides, but the bland urine and unchanged cystatin C argue against a true GFR fall.' },
        { text: 'Trimethoprim blocks tubular creatinine secretion, raising serum creatinine without changing GFR', why: 'Correct.' },
        { text: 'Prerenal azotemia', why: 'No volume loss, and cystatin C is unchanged.' },
        { text: 'Rhabdomyolysis', why: 'No myalgias or pigmenturia.' },
        { text: 'Increased creatinine filtration', why: 'That would lower serum creatinine.' },
      ],
      answer: 1,
      explanation: 'Trimethoprim and cimetidine block creatinine secretion (OCT2/MATE). Trimethoprim also blocks ENaC, which can cause hyperkalemia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 24-year-old man is found down after 18 hours on the floor following a drug overdose. Urine dipstick is strongly heme-positive but microscopy shows no RBCs. CK is 48,000 U/L. Which property of the filtration barrier allows this finding?',
      choices: [
        { text: 'Myoglobin (~17 kDa) is small enough to cross the barrier, so the free pigment is filtered', why: 'Correct. Rhabdomyolysis → myoglobinuria → pigment ATN.' },
        { text: 'The GBM loses its negative charge in rhabdomyolysis', why: 'Not required; size permits filtration.' },
        { text: 'Myoglobin is actively secreted by the PCT', why: 'No.' },
        { text: 'RBCs lyse in Bowman space', why: 'No RBCs are seen; the pigment is myoglobin.' },
        { text: 'Endothelial fenestrae enlarge with high CK', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Heme-positive dipstick without RBCs → myoglobin or free Hb. Treat with aggressive IV fluids.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 79-year-old woman weighing 42 kg after a stroke has a serum creatinine of 0.7 mg/dL. Her physician starts full-dose enoxaparin, assuming normal renal function. Why is this assumption unsafe?',
      choices: [
        { text: 'Low muscle mass produces little creatinine, so serum creatinine overestimates GFR', why: 'Correct. Use measured CrCl or cystatin C.' },
        { text: 'Creatinine is reabsorbed more in the elderly', why: 'It is not reabsorbed.' },
        { text: 'Enoxaparin increases creatinine secretion', why: 'No.' },
        { text: 'Older kidneys filter more creatinine', why: 'GFR declines with age.' },
        { text: 'Creatinine is bound to albumin in older adults', why: 'Not significant.' },
      ],
      answer: 0,
      explanation: 'Creatinine generation depends on muscle mass; frail elderly patients can have a "normal" creatinine with a low GFR.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 63-year-old man has a BP of 92/58 mm Hg after 3 days of vomiting. BUN is 48 and creatinine 1.9 mg/dL (baseline 1.0). Urine Na⁺ is 10 mEq/L, urine creatinine 120 mg/dL. Which FENa and interpretation fit best?',
      choices: [
        { text: 'About 0.1%: prerenal, with avid Na⁺ reabsorption', why: 'Correct. FENa = (U_Na × P_Cr) / (P_Na × U_Cr) = (10 × 1.9) / (≈135 × 120) ≈ 0.12%.' },
        { text: 'About 3%: acute tubular necrosis', why: 'The numbers do not support this.' },
        { text: 'About 10%: postrenal obstruction', why: 'No.' },
        { text: 'FENa cannot be calculated without urine flow', why: 'V̇ cancels out in fractional excretion.' },
        { text: '1%: intrinsic glomerulonephritis', why: 'GN can lower FENa, but this history and BUN:Cr of 25 point to prerenal.' },
      ],
      answer: 0,
      explanation: 'FENa < 1% and BUN:Cr > 20 → prerenal azotemia from volume depletion.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'In a research study, a healthy volunteer has inulin clearance 120 mL/min and PAH clearance 620 mL/min. After a dose of probenecid, inulin clearance is unchanged but PAH clearance falls to 380 mL/min. What is the best explanation?',
      choices: [
        { text: 'Probenecid blocks the proximal tubule organic anion transporters, lowering PAH extraction, so C_PAH underestimates the unchanged true RPF', why: 'Correct. C_PAH = RPF × extraction; extraction fell.' },
        { text: 'Probenecid constricts the renal artery, truly lowering RPF', why: 'GFR is unchanged and probenecid is not a vasoconstrictor.' },
        { text: 'Probenecid increases PAH reabsorption', why: 'PAH is not reabsorbed; its secretion is blocked.' },
        { text: 'Hematocrit fell after probenecid', why: 'Hematocrit converts RPF to RBF; it does not enter C_PAH.' },
        { text: 'Probenecid reduces GFR', why: 'Inulin clearance is unchanged.' },
      ],
      answer: 0,
      explanation: 'PAH measures RPF only if nearly all of it is secreted in one pass. Probenecid (also used to prolong penicillin levels) blocks OAT1/3.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 10-year-old boy has 4 days of tea-colored urine after a sore throat 2 weeks ago. BP is 148/94 mm Hg; there is periorbital edema. Urinalysis shows RBC casts and 1+ protein. Compared with minimal change disease, the barrier failure here is primarily:',
      choices: [
        { text: 'Loss of podocyte foot processes causing selective albuminuria', why: 'That is minimal change (nephrotic).' },
        { text: 'Inflammatory injury to the capillary wall from immune complexes, letting RBCs through and lowering GFR', why: 'Correct. Post-streptococcal GN (nephritic).' },
        { text: 'A genetic GBM collagen defect', why: 'Alport; no family history or hearing loss here.' },
        { text: 'Mesangial IgA deposition with synpharyngitic hematuria', why: 'IgA hematuria occurs during or within days of infection, not 2 weeks later.' },
        { text: 'Tubular secretion of hemoglobin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'PSGN: subepithelial humps, low C3, nephritic syndrome.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 52-year-old woman with type 2 diabetes and albuminuria starts empagliflozin. Her eGFR drops 4 mL/min in 2 weeks, then stabilizes. Which mechanism explains this expected early dip, and why is it considered protective?',
      choices: [
        { text: 'More Na⁺ reaches the macula densa → tubuloglomerular feedback constricts the afferent arteriole → lower glomerular pressure and less hyperfiltration', why: 'Correct.' },
        { text: 'Efferent constriction raises filtration pressure', why: 'That would raise GFR.' },
        { text: 'Direct toxicity to podocytes', why: 'Not the mechanism; SGLT2 inhibitors are nephroprotective.' },
        { text: 'Increased tubular creatinine secretion', why: 'That would lower serum creatinine.' },
        { text: 'Loss of glomerular negative charge', why: 'No.' },
      ],
      answer: 0,
      explanation: 'SGLT2 inhibitors restore TGF, reducing intraglomerular pressure. An early eGFR dip of up to about 30% is accepted.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
