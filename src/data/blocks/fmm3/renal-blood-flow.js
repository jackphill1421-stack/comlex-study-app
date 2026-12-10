// Source: FMM3/Physiology_export (1).zip › L#33 Renal blood flow.pptx — Robert A. Johnson, PhD (47 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const arterioleSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Effects of arteriolar resistance changes. Blood flows through the afferent arteriole, glomerular capillaries, efferent arteriole, then peritubular capillaries. Constricting a vessel raises pressure upstream and lowers it downstream. Afferent constriction: renal plasma flow down, glomerular capillary pressure down, GFR down, filtration fraction unchanged, peritubular pressure down. Efferent constriction: renal plasma flow down, glomerular capillary pressure up, GFR up (to a point), filtration fraction up, peritubular hydrostatic pressure down and peritubular oncotic pressure up, so reabsorption increases. Afferent dilation: RPF up, glomerular pressure up, GFR up. Efferent dilation: RPF up, glomerular pressure down, GFR down, filtration fraction down. Causes: afferent constriction from sympathetic norepinephrine via alpha-1, high angiotensin II, NSAIDs; efferent constriction from physiologic angiotensin II; afferent dilation from prostaglandins PGE2 and PGI2, dopamine, nitric oxide; efferent dilation from ACE inhibitors and ARBs.">
<style>.ae-t{fill:var(--ink);font-size:13px;font-weight:700}.ae-h{fill:var(--ink);font-size:11.5px;font-weight:700}.ae-v{fill:var(--ink);font-size:11px}.ae-s{fill:var(--muted);font-size:10px}.ae-u{fill:var(--c3);font-size:13px;font-weight:700}.ae-d{fill:var(--c1);font-size:13px;font-weight:700}.ae-n{fill:var(--muted);font-size:13px;font-weight:700}</style>
<defs><marker id="ae-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<text class="ae-t" x="340" y="18" text-anchor="middle">Two resistors in series: same effect on flow, opposite effects on GFR</text>
<line x1="40" y1="56" x2="640" y2="56" stroke="var(--c1)" stroke-width="2" marker-end="url(#ae-ar)"/>
<rect x="70" y="42" width="120" height="28" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ae-v" x="130.0" y="60" text-anchor="middle">Afferent arteriole (R_A)</text>
<rect x="230" y="42" width="150" height="28" rx="12" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ae-v" x="305.0" y="60" text-anchor="middle">Glomerular capillary (P_GC)</text>
<rect x="420" y="42" width="120" height="28" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ae-v" x="480.0" y="60" text-anchor="middle">Efferent arteriole (R_E)</text>
<rect x="570" y="42" width="70" height="28" rx="12" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ae-s" x="605.0" y="60" text-anchor="middle">Peritubular</text>
<text class="ae-s" x="40" y="92" text-anchor="start">Constrict a segment → pressure ↑ before it, ↓ after it. Peritubular capillaries are downstream of both.</text>
<text class="ae-h" x="30" y="120" text-anchor="start">Change</text>
<text class="ae-h" x="200" y="120" text-anchor="start">RPF / RBF</text>
<text class="ae-h" x="278" y="120" text-anchor="start">P_GC</text>
<text class="ae-h" x="336" y="120" text-anchor="start">GFR</text>
<text class="ae-h" x="392" y="120" text-anchor="start">FF</text>
<text class="ae-h" x="438" y="120" text-anchor="start">P_peritub.</text>
<text class="ae-h" x="516" y="120" text-anchor="start">Typical cause</text>
<rect x="22" y="134" width="636" height="30" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ae-h" x="30" y="153" text-anchor="start">Afferent constriction</text>
<text class="ae-d" x="222" y="154" text-anchor="middle">↓</text>
<text class="ae-d" x="292" y="154" text-anchor="middle">↓</text>
<text class="ae-d" x="346" y="154" text-anchor="middle">↓</text>
<text class="ae-n" x="398" y="154" text-anchor="middle">—</text>
<text class="ae-d" x="460" y="154" text-anchor="middle">↓</text>
<text class="ae-s" x="516" y="153" text-anchor="start">NE (α1), high Ang II, NSAIDs</text>
<rect x="22" y="170" width="636" height="30" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ae-h" x="30" y="189" text-anchor="start">Efferent constriction</text>
<text class="ae-d" x="222" y="190" text-anchor="middle">↓</text>
<text class="ae-u" x="292" y="190" text-anchor="middle">↑</text>
<text class="ae-u" x="346" y="190" text-anchor="middle">↑</text>
<text class="ae-u" x="398" y="190" text-anchor="middle">↑</text>
<text class="ae-d" x="460" y="190" text-anchor="middle">↓</text>
<text class="ae-s" x="516" y="189" text-anchor="start">physiologic Ang II</text>
<rect x="22" y="206" width="636" height="30" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ae-h" x="30" y="225" text-anchor="start">Afferent dilation</text>
<text class="ae-u" x="222" y="226" text-anchor="middle">↑</text>
<text class="ae-u" x="292" y="226" text-anchor="middle">↑</text>
<text class="ae-u" x="346" y="226" text-anchor="middle">↑</text>
<text class="ae-n" x="398" y="226" text-anchor="middle">—</text>
<text class="ae-u" x="460" y="226" text-anchor="middle">↑</text>
<text class="ae-s" x="516" y="225" text-anchor="start">PGE2, PGI2, NO, dopamine</text>
<rect x="22" y="242" width="636" height="30" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ae-h" x="30" y="261" text-anchor="start">Efferent dilation</text>
<text class="ae-u" x="222" y="262" text-anchor="middle">↑</text>
<text class="ae-d" x="292" y="262" text-anchor="middle">↓</text>
<text class="ae-d" x="346" y="262" text-anchor="middle">↓</text>
<text class="ae-d" x="398" y="262" text-anchor="middle">↓</text>
<text class="ae-u" x="460" y="262" text-anchor="middle">↑</text>
<text class="ae-s" x="516" y="261" text-anchor="start">ACE inhibitor / ARB</text>
<rect x="22" y="284" width="636" height="64" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ae-v" x="32" y="302" text-anchor="start">FF = GFR / RPF (normally ≈ 0.20). Efferent constriction raises FF, so post-glomerular blood has higher oncotic</text>
<text class="ae-v" x="32" y="318" text-anchor="start">pressure and lower hydrostatic pressure: peritubular reabsorption rises. Very strong efferent constriction</text>
<text class="ae-v" x="32" y="334" text-anchor="start">eventually lowers GFR again because π_GC climbs and plasma flow falls ("to a point").</text>
</svg>
`

export default {
  summary: [
    'The **afferent and efferent arterioles** are the two biggest renal resistances, and together they make up the **renal vascular resistance (RVR)**. Constricting **either** one **lowers RBF/RPF** and **lowers peritubular capillary pressure**. They have **opposite** effects on **glomerular capillary pressure (P_GC) and GFR**, because the glomerulus sits between them.',
    '**Afferent constriction** (sympathetic NE via **α1**, very high Ang II, NSAIDs removing prostaglandins) → ↓P_GC, ↓GFR, ↓RPF. **Efferent constriction** (physiologic **Ang II**; efferents are more sensitive) → ↑P_GC, ↑GFR (to a point), ↓RPF → **↑filtration fraction**. **ACE inhibitors/ARBs** remove efferent tone → ↓GFR.',
    '**RBF ≈ 20–25% of cardiac output** (~1.0–1.25 L/min). It obeys Ohm’s law: **RBF = ΔP / RVR**. Vasoconstrictors: **sympathetic catecholamines, Ang II, endothelin**. Vasodilators: **PGE₂, PGI₂, NO, bradykinin, dopamine**.',
    '**Renal prostaglandins** (PGE₂, PGI₂; made by COX) dilate the **afferent** arteriole. They are switched on by the same stimuli that activate the SNS and RAAS, so they **protect GFR** in low-flow states. **NSAIDs** remove this protection → AKI risk, especially in **heart failure**, volume depletion, CKD, and with ACE inhibitors/ARBs.',
    '**Autoregulation** (about **80–180 mm Hg**) holds RBF and GFR nearly constant, mainly by changing **afferent** resistance. It uses two mechanisms: the **myogenic** response (stretch → constriction, in all afferents) and **tubuloglomerular feedback** (macula densa NaCl → afferent constriction). **Renin** release is stimulated by **β1 sympathetic** activity and **↓ perfusion pressure**, and inhibited by **high macula densa NaCl**.',
  ],
  sections: [
    {
      id: 'starling',
      title: 'Forces driving glomerular filtration',
      nodes: [
        {
          type: 'p',
          text: 'Glomerular capillaries are specialized for ultrafiltration. They have **higher hydrostatic pressure** than other capillaries, plus a **larger surface area and permeability**. **Glomerular capillary hydrostatic pressure (P_GC) drives filtration**; everything else opposes it.',
        },
        {
          type: 'table',
          title: 'Starling forces at the glomerulus (Vander, typical values)',
          head: ['Force', 'Direction', 'Value (mm Hg)'],
          rows: [
            ['**P_GC**: glomerular capillary hydrostatic pressure', 'Favors filtration', '**60**'],
            ['**P_BS**: Bowman space hydrostatic pressure', 'Opposes', '15'],
            ['**π_GC**: plasma oncotic pressure in the glomerular capillary', 'Opposes', '29'],
            ['**π_BS**: oncotic pressure in Bowman space', 'Would favor filtration', '≈ 0 (no protein filtered)'],
            ['**Net filtration pressure = P_GC − P_BS − π_GC**', '', '**16**'],
          ],
          caption: 'GFR = K_f × net filtration pressure. π_GC rises along the capillary as protein-free fluid leaves, so net pressure falls toward the efferent end.',
        },
        { type: 'slide', n: 5, caption: 'Glomerular capillary hydrostatic pressure (P_GC) drives filtration; Bowman space pressure and plasma oncotic pressure oppose it. Net filtration pressure ≈ 16 mm Hg.', identify: ['P_GC (60)', 'P_BS (15)', 'π_GC (29)', 'Net filtration pressure (16)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'How each Starling term shows up clinically',
          items: [
            '**↑ P_BS (tubule/ureter obstruction, e.g., a stone or BPH)** → ↓GFR: postrenal AKI.',
            '**↑ π_GC (dehydration, multiple myeloma with high protein)** → ↓GFR.',
            '**↓ π_GC (hypoalbuminemia, nephrotic syndrome)** → slight ↑ filtration force.',
            '**↓ K_f (glomerular scarring, diabetic nephropathy late, mesangial contraction)** → ↓GFR.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'arterioles',
      title: 'Afferent vs efferent resistance',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Two resistors with a pressure gauge between them',
          text: 'Think of the afferent and efferent arterioles as two taps in series, with the glomerulus as the pipe between them. **Total flow** depends on the **sum** of both resistances, so tightening **either** tap reduces flow (**RBF, RPF**). The **pressure in the pipe between them** depends on which tap you tighten. Tighten the upstream tap (afferent) and less pressure gets in (**P_GC falls**). Tighten the downstream tap (efferent) and pressure backs up (**P_GC rises**). **Peritubular capillaries** lie downstream of **both** taps, so either constriction lowers their pressure.',
        },
        { type: 'svg', title: 'Arteriolar changes at a glance', svg: arterioleSvg },
        { type: 'slide', n: 6, caption: 'Pressure profile along the renal circulation. Both arterioles are major resistance sites; constricting a segment raises pressure before it and lowers it after.', identify: ['Large pressure drop at the afferent arteriole', 'High, flat glomerular pressure', 'Second drop at the efferent arteriole', 'Low peritubular pressure'] },
        { type: 'slide', n: 7, caption: 'Increased afferent and efferent resistances have opposite effects on GFR but similar effects on RBF.', identify: ['Afferent constriction', 'Efferent constriction', 'Changes in P_GC, RPF, GFR'] },
        { type: 'slide', n: 8, caption: 'Selective afferent constriction lowers P_GC, RPF and GFR: sympathetic NE (α1) and very high Ang II during low volume.', identify: ['Constricted afferent arteriole', '↓ P_GC', '↓ GFR', '↓ RPF'] },
        { type: 'slide', n: 9, caption: 'Selective efferent constriction raises P_GC and GFR (to a point) but lowers RPF: physiologic Ang II.', identify: ['Constricted efferent arteriole', '↑ P_GC', '↑ GFR', '↓ RPF'] },
        { type: 'slide', n: 10, caption: 'Selective afferent dilation (PGI₂, PGE₂) raises P_GC and GFR. NSAIDs block this protective mechanism.', identify: ['Dilated afferent arteriole', 'Prostaglandins', 'NSAID block'] },
        { type: 'slide', n: 11, caption: 'Summary: what lowers GFR (SNS, high Ang II, NSAIDs; ACE inhibitors/ARBs) and what raises it (physiologic Ang II, prostaglandins).', identify: ['Afferent constriction', 'Efferent constriction', 'Afferent dilation', 'Efferent dilation'] },
        {
          type: 'callout',
          variant: 'note',
          title: '"Increases GFR, to a point"',
          text: 'Slide 9 is right to hedge. Efferent constriction raises P_GC, but it also **slows plasma flow**. More fluid is then pulled out of each mL of plasma, so **π_GC rises steeply** along the capillary. With strong efferent constriction, that rising oncotic pressure eventually outweighs the higher P_GC, and **GFR falls again** (a biphasic response). The **filtration fraction** still rises (beyond lecture: the mechanism).',
        },
      ],
    },
    {
      id: 'peritubular',
      title: 'Peritubular hemodynamics',
      nodes: [
        {
          type: 'list',
          items: [
            'Blood flows: interlobular artery → **afferent arteriole → glomerular capillaries → efferent arteriole → peritubular capillaries or vasa recta** → renal venule.',
            'The physiologic role of the long **peritubular capillaries** is to **reabsorb most of the filtered fluid**.',
            'Starling forces along the peritubular capillaries **favor reabsorption**. Hydrostatic pressure is **low** (two resistances upstream). Oncotic pressure is **high**, because about 20% of the plasma water was just filtered out and the proteins were left behind.',
            'Changes in afferent and efferent diameter therefore **regulate GFR and peritubular reabsorption together**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'The peritubular capillaries reabsorb most of the filtered fluid (RPF ~625 mL/min, GFR ~125 mL/min, urine ~1 mL/min).', identify: ['Glomerular filtration', 'Peritubular reabsorption', 'Urinary excretion'] },
        { type: 'slide', n: 15, caption: 'Starling forces along the peritubular capillaries (low hydrostatic, high oncotic pressure) favor reabsorption of tubular fluid.', identify: ['Low peritubular hydrostatic pressure', 'High peritubular oncotic pressure', 'Net reabsorption'] },
        { type: 'slide', n: 16, caption: 'Arteriolar resistance determines RBF, glomerular capillary pressure, GFR and peritubular capillary pressure (Carrol Table 11-1).', identify: ['Afferent constriction', 'Efferent constriction', 'Afferent dilation', 'Efferent dilation'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Glomerulotubular balance',
          text: 'If GFR rises because of efferent constriction, the **filtration fraction rises**. Peritubular oncotic pressure goes up and hydrostatic pressure goes down, so **proximal reabsorption rises along with it**. The proximal tubule therefore reabsorbs a roughly **constant fraction (~67%)** of whatever is filtered. This **glomerulotubular balance** buffers sodium excretion against swings in GFR. In **volume expansion**, the reverse happens (low FF, low peritubular oncotic pressure) → **less proximal reabsorption → natriuresis** (beyond lecture).',
        },
      ],
    },
    {
      id: 'rbf',
      title: 'Renal blood flow and its regulators',
      nodes: [
        {
          type: 'list',
          items: [
            'Kidneys receive about **25% of cardiac output**, among the highest of all organs. Rough estimate: 5 L/min CO → **1.25 L/min RBF** for both kidneys. The clearance lecture’s PAH example gives ~1000 mL/min (~20%); both are "rough estimates".',
            'RBF has **two purposes**: **filtration**, and blood supply for the nephron. Adequate RBF is essential to maintain GFR.',
            '**Ohm’s law:** RBF is **directly** related to the perfusion pressure difference (≈ MAP − renal venous pressure) and **inversely** related to **RVR**.',
            'The main way RBF is regulated is by changing **afferent and efferent arteriolar diameter**.',
          ],
        },
        {
          type: 'table',
          title: 'Renal vasoconstrictors and vasodilators (Costanzo Table 6-5)',
          head: ['Vasoconstrictors', 'Vasodilators'],
          rows: [
            ['**Sympathetic nerves (catecholamines)**', '**PGE₂**'],
            ['**Angiotensin II**', '**PGI₂** (prostacyclin)'],
            ['**Endothelin**', '**Nitric oxide**'],
            ['', '**Bradykinin**'],
            ['', '**Dopamine**'],
          ],
        },
        { type: 'slide', n: 20, caption: 'RBF is regulated mainly by changing arteriolar diameter. Renal vasoconstrictors and vasodilators (Costanzo Table 6-5).', identify: ['Vasoconstrictors', 'Vasodilators'] },
      ],
    },
    {
      id: 'neurohumoral',
      title: 'Systemic (neurohumoral) regulation: SNS and angiotensin II',
      nodes: [
        {
          type: 'list',
          title: 'Sympathetic nervous system',
          items: [
            'Preferentially **constricts the afferent arteriole** via **α1 adrenergic receptors** (NE).',
            '**Decreases both RBF and GFR.**',
            'Adaptive in **hemorrhage**: blood loss lowers BP and activates the SNS, which **restores MAP at the expense of RBF**.',
            'Sympathetic **β1** stimulation of JG cells also releases **renin** (see below).',
          ],
        },
        { type: 'slide', n: 22, caption: 'Sympathetic activation constricts the afferent arteriole (α1), lowering RBF and GFR, an adaptive response to hemorrhage.', identify: ['Afferent constriction', '↓ RBF', '↓ GFR'] },
        { type: 'slide', n: 23, caption: 'The renin–angiotensin–aldosterone system: renin (kidney) → Ang I (liver angiotensinogen) → Ang II (lung ACE) → aldosterone (adrenal), vasoconstriction, Na⁺ and water retention.', identify: ['Renin from kidney', 'Angiotensinogen (liver)', 'ACE (lungs)', 'Aldosterone (adrenal)', '↑ MAP'] },
        {
          type: 'list',
          title: 'Angiotensin II',
          items: [
            'A **potent vasoconstrictor of both** afferent and efferent arterioles, so it **decreases RBF**.',
            '**Efferent arterioles are more sensitive** to Ang II, so the GFR response depends on the concentration:',
            '**Low (physiologic) Ang II** → mostly **efferent** constriction → **↑ GFR** (or GFR maintained).',
            '**High Ang II** → constriction of **both** → **↓ GFR**.',
            'At physiologic levels, Ang II is important for **maintaining GFR**. Lowering Ang II (**ACE inhibitors, ARBs**) can therefore **decrease GFR**.',
          ],
        },
        { type: 'slide', n: 24, caption: 'Ang II constricts both arterioles; efferents are more sensitive, so low levels raise GFR and high levels lower it.', identify: ['Efferent constriction (low Ang II)', 'Both constricted (high Ang II)'] },
        { type: 'slide', n: 25, caption: 'Hemodynamic actions of Ang II in the kidney: afferent and efferent constriction, mesangial contraction (↓K_f), enhanced TGF, and medullary blood flow changes.', identify: ['Afferent arteriole', 'Efferent arteriole', 'Mesangial cells (↓ K_f)', 'TGF sensitivity'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'ACE inhibitors/ARBs: when GFR falls',
          items: [
            'A **creatinine rise of up to about 30%** after starting an ACE inhibitor/ARB is expected (lower intraglomerular pressure) and is **renoprotective** long-term in proteinuric CKD and diabetes.',
            'A **large rise** points to **bilateral renal artery stenosis** (or stenosis in a single kidney), **volume depletion**, or concurrent **NSAIDs**. In all three, GFR depends on efferent Ang II tone.',
            'ACE inhibitors also raise **bradykinin** (cough, angioedema). ARBs do not.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'paracrine',
      title: 'Local (paracrine) regulators: NO, prostaglandins, dopamine',
      nodes: [
        { type: 'slide', n: 27, caption: 'Nitric oxide: endothelial NOS converts L-arginine to NO (stimulated by shear stress and receptor agonists); NO activates guanylyl cyclase → cGMP → smooth muscle relaxation.', identify: ['eNOS', 'L-arginine → NO', 'Soluble guanylyl cyclase', 'cGMP → relaxation'] },
        {
          type: 'list',
          title: 'Prostaglandins',
          items: [
            'Made from **arachidonic acid** in the cell membrane. The first step is **cyclooxygenase (COX)**, which has two isoforms: COX-1 and COX-2. **NSAIDs block both**; **COX-2 inhibitors** block COX-2 selectively.',
            'End products act in many tissues: **uterus** (labor), **gastric mucosa** (ulcer protection), **hypothalamus** (fever).',
            '**Prostacyclin (PGI₂)**: made in the vascular endothelium (the slide says by COX-2), signals through **cAMP**, and acts much like NO → **vasodilation**.',
            '**Thromboxane A₂ (TXA₂)**: made in **platelets** by **COX-1** → **vasoconstriction** (and platelet aggregation).',
            '**PGE₂ and PGI₂** are produced in the **kidney** and dilate the **afferent arteriole**.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Prostaglandin synthesis: arachidonic acid → COX-1/COX-2 → PGH₂ → PGI₂ (endothelium, vasodilator), TXA₂ (platelets, vasoconstrictor), PGE₂ and others.', identify: ['Arachidonic acid', 'COX-1 / COX-2', 'PGI₂', 'TXA₂', 'PGE₂'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Prostaglandins as a brake on the SNS and Ang II',
          text: 'The same stimuli that turn on the **SNS and RAAS** (low volume, low pressure, heart failure) **also turn on renal PGE₂/PGI₂ production**. The constrictors keep MAP up. The prostaglandins **dilate the afferent arteriole** so the kidney is not starved. When an **NSAID** removes the prostaglandins, the constrictors act unopposed: **RBF and GFR fall sharply** and **acute kidney injury** can follow. In a healthy person with good volume, prostaglandins contribute little, so NSAIDs hurt GFR mainly in **"prostaglandin-dependent" states**.',
        },
        { type: 'slide', n: 30, caption: 'Renal PGE₂ and PGI₂ are switched on by the same stimuli as the SNS and RAAS and protect RBF and GFR; NSAIDs remove this protection, a real risk in chronic heart failure.', identify: ['PGE₂/PGI₂', 'SNS + RAAS', 'NSAID block'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Who gets NSAID-induced AKI?',
          items: [
            '**Heart failure**, **cirrhosis with ascites**, **nephrotic syndrome** (low effective circulating volume).',
            '**Volume depletion** (vomiting, diuretics), **older age**, **CKD**.',
            'The "**triple whammy**": NSAID + ACE inhibitor/ARB + diuretic. Afferent constriction + loss of efferent tone + low volume.',
            'NSAIDs also cause **acute interstitial nephritis** and **papillary necrosis**, and blunt the response to diuretics. COX-2 inhibitors are **not** kidney-sparing.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Dopamine (lecture)',
          items: [
            'Causes **renal vasodilation** (D1 receptors) to maintain RBF and "protect the kidney".',
            'The slide says it "can be useful when treating severe hemorrhage".',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Renal-dose" dopamine does not protect the kidney',
          text: 'Low-dose dopamine does dilate renal vessels and causes natriuresis. But randomized trials and meta-analyses (e.g., the ANZICS trial, Lancet 2000) showed **no prevention of acute kidney injury, no reduction in dialysis, and no survival benefit** in critically ill patients. It also has arrhythmic and endocrine side effects. **Current guidelines (KDIGO) recommend against low-dose dopamine for AKI.** In **hemorrhage**, the treatment is **volume (blood products) and source control**; vasopressors are adjuncts, and norepinephrine is generally preferred over dopamine in shock. The physiology on slide 31 is fine; the clinical claim is outdated.',
        },
      ],
    },
    {
      id: 'autoregulation',
      title: 'Autoregulation: myogenic response and tubuloglomerular feedback',
      nodes: [
        {
          type: 'list',
          items: [
            'In a rigid **steel tube**, flow rises in direct proportion to perfusion pressure. In the **kidney**, pressure-related changes in flow are **minimized within the autoregulatory range**.',
            'The **primary purpose** of renal autoregulation is to **keep GFR optimal** over a wide range of arterial pressures.',
            'Autoregulation is achieved **primarily by changes in afferent arteriolar resistance**. Below about **80 mm Hg**, RBF and GFR fall with pressure, which **may cause renal failure**.',
          ],
        },
        { type: 'slide', n: 36, caption: 'Autoregulation is achieved mainly by changing afferent resistance: as renal artery pressure rises, afferent resistance rises, keeping RBF and GFR flat. Below ~80 mm Hg, flow falls and renal failure may follow.', identify: ['Afferent resistance curve', 'RBF plateau', 'GFR plateau', '~80 mm Hg lower limit'] },
        {
          type: 'table',
          title: 'The two autoregulatory mechanisms',
          head: ['', 'Myogenic response', 'Tubuloglomerular feedback (TGF)'],
          rows: [
            ['Senses', '**Stretch** (transmural pressure) of the afferent arteriolar wall', '**NaCl delivery** to the **macula densa** (end of the TAL, early distal tubule)'],
            ['Where', '**All** afferent arterioles; intrinsic to vascular smooth muscle (endothelium-independent)', '**Single nephron**: its own macula densa → its own afferent arteriole'],
            ['Sequence', 'MAP ↑ → stretch → stretch-activated cation channels → depolarization → Ca²⁺ entry → **constriction** → RVR ↑ → RBF back to normal', 'MAP ↑ → RBF and GFR ↑ → ↑ tubular NaCl → macula densa activated → **afferent constriction** → RBF and GFR ↓'],
            ['Speed', 'Fast (seconds)', 'Slower (tens of seconds)'],
            ['Also seen in', '**Brain, heart** (and other organs)', 'Kidney only'],
          ],
          caption: 'Ion-channel details and speeds are beyond lecture.',
        },
        { type: 'slide', n: 39, caption: 'Myogenic response: increased transmural pressure elicits vasoconstriction (an intrinsic property of arterioles), helping keep flow constant.', identify: ['↑ Transmural pressure', 'Vasoconstriction', 'Autoregulated flow'] },
        { type: 'slide', n: 42, caption: 'Tubuloglomerular feedback steps: (1) ↑RBF and GFR, (2) more solute delivered to the macula densa, (3) afferent resistance rises, (4) RBF and GFR fall.', identify: ['Macula densa', 'Afferent arteriole', 'Steps 1–4'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'The TGF signal',
          text: 'Slide 43 calls the TGF mediator "black magic" and links it to the efferent arteriole via the RAAS. That mixes up two pathways. **Classic TGF acts on the afferent arteriole.** High NaCl uptake by the macula densa (via **NKCC2**) increases ATP release, which is converted to **adenosine**. Adenosine acts on **A1 receptors** to **constrict the afferent arteriole**. The **RAAS** is the macula densa’s **other** output: **low NaCl → renin (via COX-2 prostaglandins and nNOS) → Ang II**, which mainly constricts the **efferent** arteriole. Ang II also **sensitizes** TGF (beyond lecture).',
        },
        {
          type: 'list',
          title: 'Renin release from JG cells (slide 44)',
          items: [
            '**Renal sympathetic nerve activity** stimulates it via **β1 adrenergic receptors (cAMP)**.',
            '**Decreased renal perfusion pressure** stimulates the JG cells directly (intrarenal baroreceptor).',
            '**High tubular Na⁺ load** at the macula densa **inhibits** it.',
          ],
        },
        { type: 'slide', n: 44, caption: 'Three major influences on renin release: β1 sympathetic stimulation, decreased perfusion pressure (JG cells), and macula densa NaCl (high NaCl inhibits).', identify: ['JG cells', 'Macula densa', 'Sympathetic β1', 'Afferent arteriole pressure'] },
        { type: 'slide', n: 46, caption: 'Determinants of GFR and filtered load: arterial pressure, arteriolar resistances, plasma protein, Bowman pressure and the filtration barrier. Filtered load is what the tubules then work with.', identify: ['Arteriolar resistances', 'Glomerular capillary pressure', 'GFR', 'Filtered load'] },
      ],
    },
    {
      id: 'omm',
      title: 'OMM integration',
      nodes: [
        {
          type: 'callout',
          variant: 'omm',
          title: 'Sympathetics, renal perfusion and OMT (beyond lecture)',
          items: [
            'Renal sympathetics (**T10–L1**) constrict the **afferent arteriole (α1)** and release **renin (β1)**. Sustained facilitation at these levels is the osteopathic correlate of the hemorrhage response that this lecture describes as adaptive.',
            'OMT that reduces sympathetic tone at **T10–L1** (rib raising of the lower ribs, paraspinal inhibition, **aorticorenal/superior mesenteric ganglion release**) is used as an adjunct in hypertension and fluid retention. Evidence is modest. It never replaces treating the underlying volume or perfusion problem.',
            'In **hemorrhagic shock** the sympathetic surge is life-saving. Do **not** attempt sympathetic inhibition; resuscitate.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Selective constriction of the efferent arteriole will:',
      choices: [
        { text: 'Increase RPF and decrease GFR', why: 'RPF falls with any constriction.' },
        { text: 'Decrease RPF and increase GFR (initially), raising the filtration fraction', why: 'Correct.' },
        { text: 'Decrease RPF and decrease GFR equally', why: 'That is afferent constriction (FF unchanged).' },
        { text: 'Increase both RPF and GFR', why: 'That is afferent dilation.' },
        { text: 'Have no effect on peritubular capillary pressure', why: 'It lowers peritubular hydrostatic pressure.' },
      ],
      answer: 1,
      explanation: 'Efferent constriction: ↑P_GC, ↑GFR (to a point), ↓RPF, ↑FF.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why do afferent and efferent constriction have the SAME effect on renal blood flow?',
      choices: [
        { text: 'Both raise the total renal vascular resistance', why: 'Correct. RBF = ΔP / (R_A + R_E + …).' },
        { text: 'Both lower glomerular capillary pressure', why: 'Efferent constriction raises it.' },
        { text: 'Both release renin', why: 'Not the reason.' },
        { text: 'Both dilate the peritubular capillaries', why: 'No.' },
        { text: 'Efferent arterioles are upstream of afferents', why: 'They are downstream.' },
      ],
      answer: 0,
      explanation: 'Series resistances add; flow depends on the total.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Peritubular capillary hydrostatic pressure falls with:',
      choices: [
        { text: 'Afferent constriction only', why: 'Efferent constriction also lowers it.' },
        { text: 'Efferent constriction only', why: 'Afferent constriction also lowers it.' },
        { text: 'Either afferent or efferent constriction', why: 'Correct. Peritubular capillaries are downstream of both.' },
        { text: 'Afferent dilation', why: 'That raises it.' },
        { text: 'Neither; it is fixed', why: 'It varies with resistance.' },
      ],
      answer: 2,
      explanation: 'Downstream of both resistances → the same direction for either one.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Renal sympathetic nerve activation during hemorrhage primarily causes:',
      choices: [
        { text: 'Efferent dilation via β2 receptors', why: 'No.' },
        { text: 'Afferent constriction via α1 receptors, lowering RBF and GFR', why: 'Correct.' },
        { text: 'Afferent dilation via D1 receptors', why: 'That is dopamine.' },
        { text: 'Increased GFR via efferent constriction', why: 'That is physiologic Ang II.' },
        { text: 'Decreased renin release', why: 'β1 stimulation increases renin.' },
      ],
      answer: 1,
      explanation: 'SNS preserves MAP at the expense of RBF.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Low (physiologic) concentrations of angiotensin II tend to maintain or increase GFR because:',
      choices: [
        { text: 'Efferent arterioles are more sensitive to Ang II than afferent arterioles', why: 'Correct.' },
        { text: 'Ang II dilates the afferent arteriole', why: 'It constricts both.' },
        { text: 'Ang II increases K_f', why: 'Mesangial contraction lowers K_f.' },
        { text: 'Ang II increases RPF', why: 'It lowers RPF.' },
        { text: 'Ang II lowers plasma oncotic pressure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Low Ang II → efferent > afferent constriction → ↑P_GC. High Ang II → both → ↓GFR.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which mediator is a renal vasoconstrictor?',
      choices: [
        { text: 'Prostacyclin (PGI₂)', why: 'Vasodilator.' },
        { text: 'Nitric oxide', why: 'Vasodilator.' },
        { text: 'Endothelin', why: 'Correct.' },
        { text: 'Bradykinin', why: 'Vasodilator.' },
        { text: 'Dopamine (low dose)', why: 'Renal vasodilator.' },
      ],
      answer: 2,
      explanation: 'Constrictors: sympathetic catecholamines, Ang II, endothelin. Dilators: PGE₂, PGI₂, NO, bradykinin, dopamine.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Thromboxane A₂ is produced mainly by:',
      choices: [
        { text: 'Endothelium via COX-2', why: 'That is PGI₂ (per the lecture).' },
        { text: 'Platelets via COX-1', why: 'Correct. It is a vasoconstrictor.' },
        { text: 'Macula densa via nNOS', why: 'No.' },
        { text: 'JG cells via renin', why: 'No.' },
        { text: 'Mesangial cells via lipoxygenase', why: 'No.' },
      ],
      answer: 1,
      explanation: 'TXA₂ (platelets, COX-1): constricts and aggregates. PGI₂ (endothelium): dilates and inhibits aggregation.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Prostacyclin causes vasodilation by signaling through:',
      choices: [
        { text: 'cGMP', why: 'NO signals through cGMP.' },
        { text: 'cAMP', why: 'Correct.' },
        { text: 'IP₃/Ca²⁺', why: 'That pathway constricts (e.g., α1, AT1).' },
        { text: 'Tyrosine kinase', why: 'No.' },
        { text: 'JAK/STAT', why: 'No.' },
      ],
      answer: 1,
      explanation: 'PGI₂ → IP receptor → Gs → cAMP → relaxation.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Renal autoregulation is achieved mainly by changes in:',
      choices: [
        { text: 'Efferent arteriolar resistance', why: 'Efferents are not the main autoregulatory site.' },
        { text: 'Afferent arteriolar resistance', why: 'Correct.' },
        { text: 'Renal venous pressure', why: 'No.' },
        { text: 'Plasma oncotic pressure', why: 'No.' },
        { text: 'Cardiac output', why: 'Autoregulation is intrinsic to the kidney.' },
      ],
      answer: 1,
      explanation: 'Both myogenic and TGF mechanisms act on the afferent arteriole.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The myogenic response is best described as:',
      choices: [
        { text: 'Endothelium-dependent vasodilation in response to shear stress', why: 'That is flow-mediated dilation (NO).' },
        { text: 'Intrinsic vascular smooth muscle constriction in response to increased transmural pressure', why: 'Correct.' },
        { text: 'Macula densa-mediated afferent constriction', why: 'That is TGF.' },
        { text: 'Sympathetic α1 constriction', why: 'Neural, not intrinsic.' },
        { text: 'Ang II-mediated efferent constriction', why: 'Hormonal.' },
      ],
      answer: 1,
      explanation: 'Present in kidney, brain and heart arterioles.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which factor INHIBITS renin release?',
      choices: [
        { text: 'Renal sympathetic activity via β1', why: 'Stimulates.' },
        { text: 'Decreased renal perfusion pressure', why: 'Stimulates.' },
        { text: 'High NaCl delivery to the macula densa', why: 'Correct.' },
        { text: 'Loop diuretics', why: 'They block macula densa NaCl sensing → renin rises.' },
        { text: 'Hemorrhage', why: 'Stimulates.' },
      ],
      answer: 2,
      explanation: 'Renin: ↑ by β1 SNS and ↓ perfusion pressure; ↓ by high macula densa NaCl.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Mean arterial pressure is 90 mm Hg, renal venous pressure 5 mm Hg and total renal vascular resistance 0.07 mm Hg·min/mL. RBF is about:',
      choices: [
        { text: '630 mL/min', why: 'Arithmetic slip.' },
        { text: '1,000 mL/min', why: 'Too low for these numbers.' },
        { text: '1,200 mL/min', why: 'Correct. (90 − 5) / 0.07 ≈ 1,214 mL/min.' },
        { text: '6 mL/min', why: 'Multiplied instead of divided.' },
        { text: '12,000 mL/min', why: 'Off by 10×.' },
      ],
      answer: 2,
      explanation: 'Ohm’s law: Q = ΔP / R.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 74-year-old woman with heart failure (EF 30%) on furosemide and lisinopril takes naproxen for 5 days for gout. Creatinine rises from 1.2 to 2.8 mg/dL. Which change in the glomerular microcirculation best explains this?',
      choices: [
        { text: 'Loss of prostaglandin-mediated afferent dilation, plus loss of Ang II efferent tone, in a low effective-volume state', why: 'Correct. The "triple whammy".' },
        { text: 'Increased efferent constriction from naproxen', why: 'NSAIDs act on the afferent side.' },
        { text: 'Direct glomerular immune-complex injury', why: 'Not the mechanism.' },
        { text: 'Increased K_f', why: 'That would raise GFR.' },
        { text: 'Postrenal obstruction by uric acid crystals', why: 'Possible in tumor lysis, not here.' },
      ],
      answer: 0,
      explanation: 'HF → high SNS/RAAS → kidney relies on PGs (afferent) and Ang II (efferent). NSAID + ACE inhibitor removes both.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 68-year-old man with diffuse atherosclerosis has resistant hypertension and bilateral abdominal bruits. One week after starting losartan, creatinine rises from 1.3 to 2.5 mg/dL. Why?',
      choices: [
        { text: 'With bilateral renal artery stenosis, GFR depends on Ang II-mediated efferent constriction; blocking it drops P_GC', why: 'Correct.' },
        { text: 'Losartan constricts the afferent arteriole', why: 'ARBs do not constrict afferents.' },
        { text: 'Losartan causes interstitial nephritis in most patients', why: 'Uncommon.' },
        { text: 'Losartan raises renal venous pressure', why: 'No.' },
        { text: 'Losartan increases tubular creatinine secretion', why: 'That would lower creatinine.' },
      ],
      answer: 0,
      explanation: 'Low perfusion pressure → high renin/Ang II keeps P_GC up via efferent tone. ARB/ACE inhibitor removes it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 30-year-old man loses about 1.5 L of blood in a motorcycle crash. HR 128, BP 86/50 mm Hg. Which renal hemodynamic change is expected in the first minutes?',
      choices: [
        { text: 'Afferent dilation and increased GFR', why: 'Opposite.' },
        { text: 'Sympathetic afferent constriction lowering RBF and GFR, with renin release', why: 'Correct.' },
        { text: 'Efferent dilation and increased RPF', why: 'Opposite.' },
        { text: 'No change because autoregulation holds RBF constant at any pressure', why: 'MAP is near or below the autoregulatory range, and the SNS overrides it.' },
        { text: 'Decreased renin because of high macula densa NaCl', why: 'NaCl delivery falls.' },
      ],
      answer: 1,
      explanation: 'The SNS restores MAP at the kidney’s expense; β1 and low pressure → renin → Ang II.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 63-year-old man in septic shock is on norepinephrine. A resident suggests adding low-dose ("renal-dose") dopamine to prevent acute kidney injury. What is the best response?',
      choices: [
        { text: 'Agree; dopamine reliably prevents AKI by renal vasodilation', why: 'Trials show no benefit.' },
        { text: 'Disagree; low-dose dopamine has not been shown to prevent AKI or dialysis and is not recommended', why: 'Correct.' },
        { text: 'Agree; dopamine reduces mortality in sepsis', why: 'No; it causes more arrhythmias than norepinephrine.' },
        { text: 'Substitute an NSAID to vasodilate the afferent arteriole', why: 'NSAIDs constrict the afferent arteriole and harm the kidney.' },
        { text: 'Add an ACE inhibitor to improve GFR', why: 'It would lower GFR in shock.' },
      ],
      answer: 1,
      explanation: 'Renal-dose dopamine causes natriuresis but no renal protection (ANZICS 2000; KDIGO recommends against it).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A healthy volunteer’s mean arterial pressure rises from 95 to 140 mm Hg during an infusion of phenylephrine; RBF and GFR change by less than 10%. Which statement best explains this stability?',
      choices: [
        { text: 'Stretch-induced afferent constriction plus macula densa-mediated afferent constriction', why: 'Correct. Myogenic response + TGF.' },
        { text: 'Efferent dilation from Ang II', why: 'Ang II constricts.' },
        { text: 'Increased renal venous pressure', why: 'Not the mechanism.' },
        { text: 'Prostaglandin-mediated afferent dilation', why: 'That would raise flow.' },
        { text: 'Decreased plasma oncotic pressure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Within the ~80–180 mm Hg range, autoregulation adjusts afferent resistance.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 70-year-old man with BPH has not voided for 20 hours; bladder scan shows 1,200 mL. Creatinine is 3.0 mg/dL (baseline 1.1) with bilateral hydronephrosis. Which Starling force explains the fall in GFR?',
      choices: [
        { text: 'Increased Bowman space hydrostatic pressure', why: 'Correct. Backpressure opposes filtration.' },
        { text: 'Decreased glomerular capillary oncotic pressure', why: 'That would raise GFR.' },
        { text: 'Increased glomerular capillary hydrostatic pressure', why: 'That would raise GFR.' },
        { text: 'Increased K_f', why: 'That would raise GFR.' },
        { text: 'Decreased Bowman space oncotic pressure', why: 'It is normally ~0.' },
      ],
      answer: 0,
      explanation: 'Postrenal AKI: ↑P_BS. Relieve the obstruction (Foley); watch for post-obstructive diuresis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 56-year-old woman starts a high-dose loop diuretic for edema. Renin activity triples within a day. Which effect on the juxtaglomerular apparatus best explains this?',
      choices: [
        { text: 'The macula densa senses NaCl via NKCC2; furosemide blocks it, so the macula densa "sees" low NaCl and signals renin release', why: 'Correct.' },
        { text: 'Furosemide directly stimulates β1 receptors', why: 'No.' },
        { text: 'Furosemide raises afferent pressure', why: 'No.' },
        { text: 'Furosemide inhibits ACE', why: 'No.' },
        { text: 'High NaCl delivery stimulates renin', why: 'High NaCl inhibits renin.' },
      ],
      answer: 0,
      explanation: 'Loop diuretics stimulate renin (also via volume loss) and blunt TGF.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 47-year-old man with essential hypertension has lower thoracic/upper lumbar paraspinal hypertonicity on exam. If sympathetic outflow at these segments is chronically elevated, which renal change would you predict?',
      choices: [
        { text: 'Afferent arteriolar constriction (α1) and increased renin release (β1), favoring Na⁺ retention', why: 'Correct. Renal sympathetics come from T10–L1.' },
        { text: 'Efferent dilation and natriuresis', why: 'Opposite.' },
        { text: 'Increased prostaglandin-mediated vasodilation only', why: 'PGs rise as a counter-response, but this is not the primary effect.' },
        { text: 'Decreased renin release', why: 'β1 increases renin.' },
        { text: 'Vagally mediated renal vasodilation', why: 'The kidney lacks significant vagal vasomotor control.' },
      ],
      answer: 0,
      explanation: 'T10–L1 sympathetic facilitation → α1 afferent constriction, β1 renin, and direct proximal Na⁺ reabsorption.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
