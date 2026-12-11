// Source: FMM3/Physiology_export (1).zip › L#38 - Calcium and phosphate homeostasis.pptx — Robert A. Johnson, PhD (28 slides; figures from Blaine et al., CJASN 2015 and Ellison, AJP Renal 2000)
// Content marked beyondLecture is board-standard material not on the slides.

const divalentSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Percent of filtered load reabsorbed by segment for calcium, phosphate and magnesium. Calcium: proximal tubule 60 to 70 percent (paracellular, follows sodium and water), thick ascending limb about 20 percent (paracellular via lumen-positive voltage, plus PTH-stimulated transcellular), distal convoluted tubule about 10 percent (transcellular TRPV5, PTH and calcitriol), connecting tubule 3 to 10 percent; about 1 to 2 percent excreted. Phosphate: proximal tubule about 85 percent via NaPi-2a and 2c (inhibited by PTH and FGF23), loop about 10 percent, distal 3 percent, collecting duct 2 percent. Magnesium: proximal tubule 10 to 30 percent, thick ascending limb 40 to 70 percent (paracellular via claudin-16 and 19), distal convoluted tubule 5 to 10 percent via TRPM6. Calcium and phosphate are proximal-dominant for phosphate, magnesium is loop-dominant, and fine tuning is distal for calcium and magnesium.">
<style>.dv-t{fill:var(--ink);font-size:13px;font-weight:700}.dv-h{fill:var(--ink);font-size:12px;font-weight:700}.dv-v{fill:var(--ink);font-size:10.5px}.dv-s{fill:var(--muted);font-size:10px}.dv-p{fill:var(--paper);font-size:11px;font-weight:700}</style>
<text class="dv-t" x="340" y="18" text-anchor="middle">Where Ca²⁺, phosphate and Mg²⁺ are reabsorbed (% of filtered load)</text>
<text class="dv-h" x="100" y="66" text-anchor="end">Ca²⁺</text>
<rect x="110.0" y="44" width="351.0" height="34" fill="var(--c2)"/>
<text class="dv-p" x="285.5" y="66" text-anchor="middle">PT 60–70%</text>
<rect x="461.0" y="44" width="108.0" height="34" fill="var(--c5)"/>
<text class="dv-p" x="515.0" y="66" text-anchor="middle">TAL 20%</text>
<rect x="569.0" y="44" width="54.0" height="34" fill="var(--c4)"/>
<text class="dv-p" x="596.0" y="66" text-anchor="middle">DCT 10%</text>
<rect x="623.0" y="44" width="21.6" height="34" fill="var(--c3)"/>
<text class="dv-h" x="100" y="114" text-anchor="end">Phosphate</text>
<rect x="110.0" y="92" width="459.0" height="34" fill="var(--c2)"/>
<text class="dv-p" x="339.5" y="114" text-anchor="middle">PT ~85%</text>
<rect x="569.0" y="92" width="54.0" height="34" fill="var(--c5)"/>
<text class="dv-p" x="596.0" y="114" text-anchor="middle">Loop</text>
<rect x="623.0" y="92" width="16.2" height="34" fill="var(--c4)"/>
<rect x="639.2" y="92" width="10.8" height="34" fill="var(--c3)"/>
<text class="dv-h" x="100" y="162" text-anchor="end">Mg²⁺</text>
<rect x="110.0" y="140" width="108.0" height="34" fill="var(--c2)"/>
<text class="dv-p" x="164.0" y="162" text-anchor="middle">PT 10–30%</text>
<rect x="218.0" y="140" width="351.0" height="34" fill="var(--c5)"/>
<text class="dv-p" x="393.5" y="162" text-anchor="middle">TAL 40–70%</text>
<rect x="569.0" y="140" width="43.2" height="34" fill="var(--c4)"/>
<rect x="110" y="188" width="12" height="10" rx="2" fill="var(--c2)"/>
<text class="dv-s" x="128" y="197" text-anchor="start">Proximal tubule</text>
<rect x="250" y="188" width="12" height="10" rx="2" fill="var(--c5)"/>
<text class="dv-s" x="268" y="197" text-anchor="start">Thick ascending limb</text>
<rect x="390" y="188" width="12" height="10" rx="2" fill="var(--c4)"/>
<text class="dv-s" x="408" y="197" text-anchor="start">Distal convoluted tubule</text>
<rect x="530" y="188" width="12" height="10" rx="2" fill="var(--c3)"/>
<text class="dv-s" x="548" y="197" text-anchor="start">Connecting tubule / CD</text>
<rect x="20" y="214" width="640" height="106" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="dv-v" x="32" y="232" text-anchor="start">PTH: ↑ Ca²⁺ reabsorption (DCT, cortical TAL) · ↓ phosphate reabsorption (PT, removes NaPi-2a) · ↑ 1α-hydroxylase (PT)</text>
<text class="dv-v" x="32" y="250" text-anchor="start">FGF23 (from bone): ↓ phosphate reabsorption and ↓ 1α-hydroxylase.  Calcitriol: ↑ DCT Ca²⁺ transport (TRPV5, calbindin).</text>
<text class="dv-v" x="32" y="268" text-anchor="start">Loop diuretics / Bartter: lumen voltage lost → urine Ca²⁺ ↑ (and Mg²⁺ ↑).  Thiazides / Gitelman: urine Ca²⁺ ↓, urine Mg²⁺ ↑.</text>
<text class="dv-v" x="32" y="286" text-anchor="start">CaSR (basolateral, TAL): high plasma Ca²⁺ → ↓ paracellular Ca²⁺ and Mg²⁺ reabsorption.</text>
<text class="dv-s" x="32" y="304" text-anchor="start">Only ultrafilterable Ca²⁺ is filtered (~60%; ~40% is albumin-bound).</text>
</svg>
`

export default {
  summary: [
    '**Calcium:** only the **ultrafilterable** fraction (~60%; the rest is albumin-bound) is filtered. **PT 60–70%** (paracellular, follows Na⁺ and water), **TAL ~20%** (paracellular, driven by the **lumen-positive voltage**), **DCT ~10%** plus connecting tubule 3–10% (**transcellular**: TRPV5, then NCX and PMCA; the **PTH-regulated** fine-tuning site).',
    '**Phosphate:** ~**85% reabsorbed in the PT** by apical **Na⁺–phosphate cotransporters (NaPi-2a, 2c)**. **PTH** and **FGF23** **remove NaPi** from the brush border → **phosphaturia**. PTH raises Ca²⁺ and lowers phosphate together, so free Ca²⁺ is not tied up as calcium phosphate.',
    '**Magnesium:** **TAL dominates (40–70%)** via **paracellular** transport through **claudin-16/19**, driven by lumen-positive voltage. PT takes 10–30% and the **DCT 5–10% via TRPM6** (fine-tuning). **Ca²⁺ and Mg²⁺ share the TAL paracellular path**, and the **CaSR** there reduces both when plasma Ca²⁺ is high.',
    '**Loop diuretics and Bartter syndrome** abolish the TAL voltage → **hypercalciuria** and **Mg²⁺ wasting**, plus a concentrating defect. **Thiazides and Gitelman syndrome** increase DCT Ca²⁺ reabsorption (**hypocalciuria**) but **waste Mg²⁺**.',
    'The lecture frames the TAL driving force as chloride making the interstitium negative. The standard explanation is the **lumen-positive transepithelial voltage** (K⁺ back-leak through **ROMK** plus the NaCl diffusion potential), which pushes cations between cells.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview: three divalent ions, three different patterns',
      nodes: [
        { type: 'svg', title: 'Reabsorption by segment', svg: divalentSvg },
        { type: 'slide', n: 4, caption: 'Reabsorption of calcium, phosphorus and magnesium by nephron segment (Blaine et al., CJASN). Ca²⁺ and phosphate are mostly proximal; Mg²⁺ is mostly in the TAL.', identify: ['Calcium: PT 60–70%, TAL 20%, DCT 10%', 'Phosphorus: PT ~85%', 'Magnesium: TAL 40–70%'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the patterns differ',
          text: 'The **proximal tubule** is leaky and reabsorbs most solutes in proportion to water, so most **Ca²⁺** goes back there passively. **Phosphate** needs a dedicated **Na⁺-coupled carrier** (NaPi) in the PT, which is why PT hormone control (PTH, FGF23) dominates phosphate. **Mg²⁺** is poorly reabsorbed in the PT: its large hydration shell makes it pass the leaky junctions poorly. It waits for the TAL, where **claudin-16/19** form a cation-selective pore and the lumen-positive voltage pushes it through. The **DCT** does the **active, hormone-tuned** step for both Ca²⁺ (TRPV5) and Mg²⁺ (TRPM6) (beyond lecture: the hydration-shell explanation).',
        },
      ],
    },
    {
      id: 'calcium',
      title: 'Calcium',
      nodes: [
        {
          type: 'table',
          title: 'Calcium handling by segment',
          head: ['Segment', '% of filtered Ca²⁺', 'Route', 'Regulation'],
          rows: [
            ['**Proximal tubule** (convoluted + straight)', '**60–70%**', '**Paracellular** (solvent drag and diffusion); small transcellular component', 'Follows Na⁺/water: ↑ in volume depletion'],
            ['Thin limbs', '0', '—', '—'],
            ['**Thick ascending limb** (cortical)', '**~20%**', '**Paracellular**, driven by the lumen-positive voltage; plus active transcellular in the cortical TAL', '**PTH and calcitonin** stimulate active absorption; **CaSR** inhibits; loop diuretics abolish'],
            ['**Distal convoluted tubule**', '**~10%**', '**Transcellular only**: apical **TRPV5**, cytosolic calbindin, basolateral **NCX1** and **PMCA**', '**PTH** and **calcitriol** stimulate; thiazides indirectly increase'],
            ['Connecting tubule', '3–10%', 'Transcellular', 'PTH'],
            ['**Urine**', '**~1–2%**', '—', '—'],
          ],
        },
        { type: 'slide', n: 7, caption: 'Ca²⁺ handling along the nephron: PT ~65% reabsorbed, TAL ~25%, DCT ~8%, about 1% of the filtered load excreted.', identify: ['PT reabsorption', 'TAL reabsorption', 'DCT reabsorption', '~1% excreted'] },
        { type: 'slide', n: 8, caption: 'Proximal tubule Ca²⁺ reabsorption: mostly paracellular, by solvent drag and diffusion as Na⁺ and water are reabsorbed.', identify: ['Solvent drag', 'Paracellular diffusion', 'Small transcellular path'] },
        { type: 'slide', n: 9, caption: 'TAL model: NKCC2 and ROMK create the driving force for paracellular Ca²⁺ and Mg²⁺ transport; PTH and calcitonin stimulate an active transcellular component; the CaSR inhibits.', identify: ['NKCC2', 'ROMK', 'Paracellular Ca²⁺/Mg²⁺', 'CaSR'] },
        { type: 'slide', n: 11, caption: 'TAL close-up: NKCC2 drives Na⁺, K⁺ and Cl⁻ out of the lumen; the calcium-sensing receptor on the basolateral side reduces paracellular Ca²⁺ diffusion when plasma Ca²⁺ is high.', identify: ['NKCC2', 'Paracellular diffusion', 'Ca²⁺-sensing receptor'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'What actually drives paracellular Ca²⁺ in the TAL',
          text: 'Slides 11 and 21 say "the CHLORIDE generates additional negative charges in the interstitial side", which draws Ca²⁺ and Mg²⁺ across. That is a loose way of stating the real mechanism: a **lumen-positive transepithelial voltage (~+8 mV)**. Two things create it. First, **K⁺ entering through NKCC2 leaks back into the lumen via ROMK**, adding positive charge to the lumen. Second, as the lumen becomes dilute, the cation-selective junctions (claudin-16/19) let Na⁺ diffuse back, which adds a **diffusion potential**. Cl⁻ leaving basolaterally contributes. On a board question, the answer is "**lumen-positive voltage generated by K⁺ recycling through ROMK**".',
        },
        { type: 'slide', n: 12, caption: 'DCT model: apical Ca²⁺ channel (TRPV5), basolateral exit via PMCA and Na⁺/Ca²⁺ exchange; PTH, calcitonin and calcitriol stimulate; thiazides and Gitelman syndrome indirectly increase Ca²⁺ absorption.', identify: ['Apical TRPV5', 'Basolateral NCX', 'PMCA', 'NCC'] },
        { type: 'slide', n: 13, caption: 'Distal tubule: the Na⁺/K⁺-ATPase lowers cell Na⁺, which favors basolateral Na⁺/Ca²⁺ exchange and apical Ca²⁺ entry.', identify: ['NCC', 'Na⁺/K⁺-ATPase', 'Apical Ca²⁺ channel', 'Na⁺/Ca²⁺ exchanger'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why thiazides lower urine calcium',
          text: 'Slide 13 credits the "intracellular negative charge (from chloride)". The fuller picture has **two parts**. **(1) DCT cell:** blocking **NCC** lowers **intracellular Na⁺** and makes the cell **more negative** (Cl⁻ exits basolaterally without new NaCl coming in). Low cell Na⁺ **speeds basolateral Na⁺/Ca²⁺ exchange**, and the more negative voltage **pulls more Ca²⁺ through apical TRPV5**. **(2) Proximal tubule:** mild **volume contraction** boosts **proximal Na⁺ and Ca²⁺ reabsorption**, now thought to be the bigger effect. Uses: **calcium kidney stones**, hypercalciuria, and osteoporosis prevention. Risk: **hypercalcemia** (unmasks hyperparathyroidism) (beyond lecture: the proximal part).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The calcium-sensing receptor (CaSR)',
          items: [
            'Located on **parathyroid chief cells** (high Ca²⁺ → ↓ PTH) and the **basolateral TAL** (high Ca²⁺ → ↓ ROMK/NKCC2 and ↓ claudin-14-regulated paracellular Ca²⁺ and Mg²⁺ reabsorption, so **excess Ca²⁺ is excreted**).',
            '**Familial hypocalciuric hypercalcemia (FHH):** inactivating CaSR mutation → mild hypercalcemia, **low urinary Ca²⁺** (FECa < 1%), normal or mildly high PTH. It is **benign**: do not do parathyroidectomy.',
            '**Activating CaSR mutation** (autosomal dominant hypocalcemia): low Ca²⁺ with **hypercalciuria**, a Bartter-like picture.',
            '**Cinacalcet** (calcimimetic) activates the CaSR → lowers PTH in secondary hyperparathyroidism.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'phosphate',
      title: 'Phosphate',
      nodes: [
        {
          type: 'list',
          items: [
            'The **proximal tubule** is the primary site: ~85% of filtered phosphate. The loop takes ~10%, the DCT ~3% and the CD ~2%.',
            '**Apical:** Na⁺–phosphate cotransporters **NaPi-2a (Npt2a)**, **NaPi-2c (Npt2c)** and **PiT-2** use the Na⁺ gradient to move phosphate into the cell. **Basolateral** exit is by an unidentified pathway.',
            'The amount reabsorbed depends on **how many NaPi transporters are in the brush border**. **PTH** and **FGF23** cause NaPi **endocytosis** → less reabsorption → **phosphaturia**.',
            'Phosphate reabsorption has a **Tm**. Above it, the excess is excreted, which is how the kidney sets plasma phosphate (beyond lecture).',
          ],
        },
        { type: 'slide', n: 15, caption: 'Phosphate reabsorption in the PT: apical NaPi-2a, NaPi-2c and PiT-2 use the Na⁺ gradient; PTH and FGF23 reduce brush-border transporter abundance.', identify: ['NaPi-2a', 'NaPi-2c', 'PiT-2', 'Na⁺/K⁺-ATPase'] },
        { type: 'slide', n: 17, caption: 'PTH drives Ca²⁺ reabsorption but also phosphate excretion. Rationale: Ca²⁺ binds phosphate, so lowering phosphate keeps Ca²⁺ free (the photo shows a calcium phosphate precipitate).', identify: ['NaPi-2a (removed by PTH)', 'HPO₄²⁻ / H₂PO₄⁻', 'Calcium phosphate precipitate'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why PTH dumps phosphate while saving calcium',
          text: 'PTH’s job is to raise **ionized Ca²⁺**. Pulling Ca²⁺ from bone (and gut, via calcitriol) also brings **phosphate** along, because bone mineral is hydroxyapatite. If that phosphate stayed in plasma, it would **bind Ca²⁺ and precipitate** as calcium phosphate in tissues. That lowers ionized Ca²⁺ and defeats the purpose. So PTH also tells the PT to **excrete phosphate**. The net result: **↑ Ca²⁺, ↓ phosphate**.',
        },
        {
          type: 'table',
          title: 'Hormones acting on renal Ca²⁺ and phosphate',
          head: ['Hormone', 'Renal Ca²⁺', 'Renal phosphate', 'Vitamin D activation (1α-hydroxylase)'],
          rows: [
            ['**PTH**', '↑ reabsorption (DCT, cortical TAL)', '**↓ reabsorption** (PT; NaPi removed)', '**↑**'],
            ['**FGF23** (osteocytes)', '—', '**↓ reabsorption**', '**↓** (and ↑ 24-hydroxylase)'],
            ['**Calcitriol** (1,25-(OH)₂D)', '↑ (DCT TRPV5, calbindin)', '↑ (modest)', 'Negative feedback'],
            ['**Calcitonin**', '↑ TAL/DCT (minor in humans)', '↓ (minor)', '—'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Phosphate disorders',
          items: [
            '**CKD:** ↓ phosphate excretion and ↓ calcitriol → **hyperphosphatemia**, low Ca²⁺, **high FGF23 and PTH** → **secondary hyperparathyroidism**, renal osteodystrophy, vascular calcification.',
            '**Primary hyperparathyroidism:** ↑ Ca²⁺, **↓ phosphate**, ↑ urine phosphate and cAMP ("stones, bones, groans, moans").',
            '**X-linked hypophosphatemic rickets** (*PHEX* → ↑ FGF23) and **tumor-induced osteomalacia** (FGF23-secreting tumor): renal phosphate wasting with inappropriately low calcitriol.',
            '**Fanconi syndrome:** PT failure → phosphaturia → rickets or osteomalacia.',
            '**Refeeding syndrome:** insulin shifts phosphate into cells → severe hypophosphatemia (weakness, respiratory failure, hemolysis).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'magnesium',
      title: 'Magnesium: similarities and differences with calcium',
      nodes: [
        {
          type: 'table',
          title: 'Ca²⁺ vs Mg²⁺ handling',
          head: ['Feature', 'Calcium', 'Magnesium'],
          rows: [
            ['Major site', '**Proximal tubule** (60–70%)', '**Thick ascending limb** (40–70%)'],
            ['PT share', '60–70%', '**Only 10–30%**'],
            ['TAL route', 'Paracellular (voltage-driven) + some transcellular', '**Paracellular** via **claudin-16/19**, voltage-driven'],
            ['DCT route', 'Transcellular **TRPV5** (~10%)', 'Transcellular **TRPM6** (5–10%), helped by apical **Kv1.1** K⁺ channel'],
            ['Loop diuretic / Bartter', '**↑ urinary Ca²⁺**', '↑ urinary Mg²⁺'],
            ['Thiazide / Gitelman', '**↓ urinary Ca²⁺**', '**↑ urinary Mg²⁺** (TRPM6 down-regulated)'],
            ['CaSR activation', '↓ TAL reabsorption', '↓ TAL reabsorption'],
          ],
        },
        { type: 'slide', n: 19, caption: 'Mg²⁺ handling: 100% filtered (ultrafilterable fraction), ~15% PT, ~72% thick ascending limb (cortical), ~10% distal tubule, ~3% excreted. The major site is paracellular in the ascending limb.', identify: ['PT ~15%', 'TAL ~70%', 'DCT ~10%', 'Urine ~3%'] },
        { type: 'slide', n: 22, caption: 'Mg²⁺ in the DCT: transcellular entry through TRPM6, favored by the apical K⁺ channel Kv1.1; basolateral exit via a Na⁺/Mg²⁺ exchanger (CNNM2); Kir4.1 and the Na⁺/K⁺-ATPase γ-subunit regulate it.', identify: ['TRPM6', 'Kv1.1', 'Kir4.1', 'Na⁺/Mg²⁺ exchanger'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Magnesium transport diseases (beyond lecture)',
          items: [
            '**Familial hypomagnesemia with hypercalciuria and nephrocalcinosis (FHHNC):** **claudin-16 or claudin-19** mutation → TAL paracellular leak lost → Mg²⁺ and Ca²⁺ wasting, nephrocalcinosis, CKD (claudin-19 adds ocular defects).',
            '**Hypomagnesemia with secondary hypocalcemia:** **TRPM6** mutation (gut and DCT).',
            '**Gitelman syndrome:** hypomagnesemia + **hypocalciuria**. **Bartter syndrome:** hypercalciuria (Mg²⁺ usually normal or mildly low).',
            'Drug causes: **PPIs** (gut TRPM6), **cisplatin**, **aminoglycosides**, **amphotericin B**, **calcineurin inhibitors**, **EGFR antibodies (cetuximab)** (EGF drives TRPM6).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'diuretics',
      title: 'Loop diuretics and Bartter syndrome',
      nodes: [
        {
          type: 'list',
          items: [
            '**Loop diuretics** "serve as a toxin" for **NKCC2**. They reduce interstitial Cl⁻ and osmotic pressure, so **urine is not concentrated** and output is high. The TAL voltage collapses, so **urinary Ca²⁺ and Mg²⁺ losses rise**.',
            '**Bartter syndrome**: impaired **NKCC2** or an associated channel (**ROMK**, **ClC-Kb**, **barttin**, or an activating **CaSR**) in the TAL produces the **same picture**.',
            'More Na⁺, Cl⁻, Ca²⁺ and Mg²⁺ reach the DCT, which **hypertrophies** and increases NaCl transport. This partly compensates for Mg²⁺ but not for Ca²⁺.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Effect of Lasix: NKCC2 blocked in the TAL → transepithelial voltage falls toward 0 → paracellular Ca²⁺ and Mg²⁺ reabsorption fall; more Na⁺, Cl⁻, Ca²⁺ and Mg²⁺ reach the DCT (Ellison, AJP Renal 2000).', identify: ['Normal TAL (lumen +)', 'Blocked NKCC2', 'Voltage ≈ 0', 'Increased distal delivery'] },
        { type: 'slide', n: 27, caption: 'Pathogenesis of Bartter syndrome: the same mechanism as loop diuretics, through genetic loss of NKCC2 or an associated channel.', identify: ['TAL defect', 'DCT hypertrophy', 'Urinary Ca²⁺ and Mg²⁺ loss'] },
        {
          type: 'table',
          title: 'Bartter vs Gitelman (high-yield)',
          head: ['', 'Bartter', 'Gitelman'],
          rows: [
            ['Segment / transporter', '**TAL**: NKCC2, ROMK, ClC-Kb, barttin', '**DCT**: **NCC**'],
            ['Mimics', '**Loop diuretic**', '**Thiazide**'],
            ['Age', 'Infancy/childhood (often polyhydramnios, prematurity)', 'Adolescence/adulthood (milder)'],
            ['Urine Ca²⁺', '**High** (nephrocalcinosis)', '**Low**'],
            ['Serum Mg²⁺', 'Normal or mildly low', '**Low**'],
            ['Common to both', 'Hypokalemic metabolic alkalosis, **normal/low BP**, **high renin and aldosterone**, salt wasting', 'Same'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Bartter and magnesium',
          text: 'Slide 27 lists "urinary loss of calcium **and magnesium**" for Bartter syndrome. Hypercalciuria is the rule. **Clinically significant hypomagnesemia is uncommon** in classic Bartter, because the DCT (TRPM6) compensates. Marked hypomagnesemia points to **Gitelman** (or classic Bartter type III, which overlaps). Loop diuretics do cause Mg²⁺ wasting with chronic use.',
        },
      ],
    },
    {
      id: 'omm',
      title: 'OMM integration',
      nodes: [
        {
          type: 'callout',
          variant: 'omm',
          title: 'Stones, bone and posture (beyond lecture)',
          items: [
            '**Calcium kidney stones** (hypercalciuria) cause renal colic: **T10–L2** facilitation, psoas spasm, the renal Chapman point. Thiazides (↓ urine Ca²⁺) and high fluid intake prevent recurrence. OMT is only for residual somatic dysfunction after the stone has passed.',
            '**Osteoporosis** (e.g., from hyperparathyroidism or CKD bone disease) is a **relative contraindication to HVLA**. Choose indirect, muscle energy, counterstrain or soft-tissue techniques.',
            '**Hypocalcemia/hypomagnesemia** cause tetany, cramps and carpopedal spasm. Check electrolytes before treating diffuse "tight" muscles as somatic dysfunction.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The majority of filtered calcium is reabsorbed in the:',
      choices: [
        { text: 'Proximal tubule, mostly paracellularly', why: 'Correct. 60–70%.' },
        { text: 'Thick ascending limb', why: 'About 20%.' },
        { text: 'Distal convoluted tubule', why: 'About 10%, but the regulated step.' },
        { text: 'Collecting duct', why: 'Minimal.' },
        { text: 'Thin descending limb', why: 'No Ca²⁺ reabsorption there.' },
      ],
      answer: 0,
      explanation: 'PT reabsorption follows Na⁺ and water.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The main site of magnesium reabsorption is the:',
      choices: [
        { text: 'Proximal tubule', why: 'Only 10–30%.' },
        { text: 'Thick ascending limb', why: 'Correct. 40–70%, paracellular.' },
        { text: 'Distal convoluted tubule', why: '5–10%, fine-tuning.' },
        { text: 'Collecting duct', why: 'Minimal.' },
        { text: 'Bowman capsule', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Mg²⁺ is the one divalent ion with a TAL-dominant pattern.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Paracellular Ca²⁺ and Mg²⁺ reabsorption in the TAL is driven by:',
      choices: [
        { text: 'A lumen-negative voltage from ENaC', why: 'ENaC is in the collecting duct.' },
        { text: 'A lumen-positive transepithelial voltage from K⁺ recycling through ROMK', why: 'Correct.' },
        { text: 'Solvent drag from water reabsorption', why: 'The TAL is water-impermeable.' },
        { text: 'Primary active Ca²⁺-ATPase on the apical membrane', why: 'Paracellular, not apical pumping.' },
        { text: 'PTH directly opening tight junctions', why: 'Not the basic mechanism.' },
      ],
      answer: 1,
      explanation: 'Lose the voltage (loop diuretic, Bartter) → Ca²⁺ and Mg²⁺ wasting.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Calcium reabsorption in the distal convoluted tubule is:',
      choices: [
        { text: 'Entirely paracellular', why: 'It is entirely transcellular.' },
        { text: 'Transcellular via apical TRPV5 and basolateral Na⁺/Ca²⁺ exchange and PMCA', why: 'Correct.' },
        { text: 'Driven by NKCC2', why: 'NKCC2 is in the TAL.' },
        { text: 'Inhibited by PTH', why: 'PTH stimulates it.' },
        { text: 'Absent', why: 'About 10% of filtered Ca²⁺.' },
      ],
      answer: 1,
      explanation: 'The DCT is the hormone-regulated Ca²⁺ step.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'PTH lowers plasma phosphate by:',
      choices: [
        { text: 'Increasing intestinal phosphate absorption', why: 'That raises phosphate (via calcitriol).' },
        { text: 'Causing endocytosis of NaPi-2a/2c from the proximal tubule brush border', why: 'Correct.' },
        { text: 'Blocking TRPM6', why: 'Mg²⁺ channel.' },
        { text: 'Increasing bone phosphate deposition', why: 'PTH resorbs bone.' },
        { text: 'Stimulating FGF23 degradation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'PTH: ↑ Ca²⁺ reabsorption (DCT), ↓ phosphate reabsorption (PT), ↑ 1α-hydroxylase.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which hormone decreases both renal phosphate reabsorption and 1α-hydroxylase activity?',
      choices: [
        { text: 'PTH', why: 'PTH increases 1α-hydroxylase.' },
        { text: 'FGF23', why: 'Correct.' },
        { text: 'Calcitriol', why: 'Increases phosphate reabsorption modestly.' },
        { text: 'Aldosterone', why: 'No.' },
        { text: 'ADH', why: 'No.' },
      ],
      answer: 1,
      explanation: 'FGF23 (osteocytes) is the phosphate-lowering hormone that also suppresses vitamin D activation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f7',
      stem: 'Thiazide diuretics affect urinary calcium by:',
      choices: [
        { text: 'Increasing it by abolishing the TAL voltage', why: 'That is loop diuretics.' },
        { text: 'Decreasing it via increased DCT and proximal Ca²⁺ reabsorption', why: 'Correct.' },
        { text: 'No effect', why: 'They lower it.' },
        { text: 'Increasing it by blocking TRPV5', why: 'No.' },
        { text: 'Increasing it through bone resorption', why: 'No.' },
      ],
      answer: 1,
      explanation: '"Loops lose calcium; thiazides keep it."',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Tight-junction proteins essential for TAL paracellular Mg²⁺ reabsorption are:',
      choices: [
        { text: 'Claudin-16 and claudin-19', why: 'Correct.' },
        { text: 'Occludin and ZO-1 only', why: 'General junction proteins, not the Mg²⁺ pore.' },
        { text: 'Aquaporin-2', why: 'Water channel.' },
        { text: 'ENaC', why: 'Na⁺ channel.' },
        { text: 'Pendrin', why: 'HCO₃⁻/Cl⁻ exchanger.' },
      ],
      answer: 0,
      explanation: 'Claudin-16/19 mutations → FHHNC.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Magnesium transport in the distal convoluted tubule occurs through:',
      choices: [
        { text: 'TRPV5', why: 'Ca²⁺ channel.' },
        { text: 'TRPM6', why: 'Correct.' },
        { text: 'NKCC2', why: 'TAL.' },
        { text: 'Claudin-16', why: 'TAL paracellular.' },
        { text: 'NaPi-2a', why: 'Phosphate in the PT.' },
      ],
      answer: 1,
      explanation: 'TRPM6, helped by the Kv1.1 K⁺ channel.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Why does PTH promote phosphate excretion while increasing calcium?',
      choices: [
        { text: 'Phosphate is needed to make PTH', why: 'No.' },
        { text: 'Lowering phosphate keeps the mobilized Ca²⁺ ionized instead of precipitating as calcium phosphate', why: 'Correct.' },
        { text: 'Phosphate inhibits renin', why: 'No.' },
        { text: 'Phosphate is toxic to the DCT', why: 'No.' },
        { text: 'It is a side effect with no purpose', why: 'There is a clear rationale.' },
      ],
      answer: 1,
      explanation: 'Bone resorption releases both; excreting phosphate keeps free Ca²⁺ available.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Activation of the basolateral calcium-sensing receptor in the TAL causes:',
      choices: [
        { text: 'Increased paracellular Ca²⁺ and Mg²⁺ reabsorption', why: 'Opposite.' },
        { text: 'Decreased paracellular Ca²⁺ and Mg²⁺ reabsorption', why: 'Correct. Excess Ca²⁺ is excreted.' },
        { text: 'Increased PTH', why: 'CaSR activation lowers PTH.' },
        { text: 'Increased NaPi-2a', why: 'No.' },
        { text: 'No effect', why: 'It has a major effect.' },
      ],
      answer: 1,
      explanation: 'High plasma Ca²⁺ → CaSR → hypercalciuria.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'About what fraction of plasma calcium is filterable at the glomerulus?',
      choices: [
        { text: '10%', why: 'Too low.' },
        { text: '~60% (ionized + complexed)', why: 'Correct. ~40% is albumin-bound.' },
        { text: '100%', why: 'Protein-bound Ca²⁺ is not filtered.' },
        { text: '25%', why: 'Too low.' },
        { text: '90%', why: 'Too high.' },
      ],
      answer: 1,
      explanation: 'Hypoalbuminemia lowers total but not ionized Ca²⁺.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 52-year-old woman has recurrent calcium oxalate stones and 24-hour urine calcium of 380 mg (high). Serum Ca²⁺ and PTH are normal. Which drug most directly lowers her urinary calcium, and where?',
      choices: [
        { text: 'Hydrochlorothiazide, via increased DCT (and proximal) Ca²⁺ reabsorption', why: 'Correct.' },
        { text: 'Furosemide, via the TAL', why: 'Increases urinary Ca²⁺.' },
        { text: 'Acetazolamide, via the PT', why: 'Alkaline urine promotes calcium phosphate stones.' },
        { text: 'Calcitriol, via the gut', why: 'Raises urinary Ca²⁺.' },
        { text: 'Spironolactone, via the collecting duct', why: 'Minimal effect on Ca²⁺.' },
      ],
      answer: 0,
      explanation: 'Thiazides plus fluids, citrate and a normal-calcium/low-sodium diet prevent recurrent hypercalciuric stones.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'An 80-year-old woman with heart failure on high-dose furosemide falls; serum Ca²⁺ is low-normal and Mg²⁺ is 1.2 mg/dL. Which mechanism explains the Mg²⁺ loss?',
      choices: [
        { text: 'Loss of the TAL lumen-positive voltage reduces paracellular Mg²⁺ reabsorption', why: 'Correct.' },
        { text: 'Furosemide blocks TRPM6', why: 'Not the main mechanism.' },
        { text: 'Furosemide increases PT Mg²⁺ secretion', why: 'No.' },
        { text: 'Increased intestinal Mg²⁺ absorption', why: 'Would raise Mg²⁺.' },
        { text: 'Increased PTH', why: 'Not the cause.' },
      ],
      answer: 0,
      explanation: 'Loop diuretics waste Ca²⁺ and Mg²⁺; check Mg²⁺ in patients on chronic loops.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 38-year-old man has mild asymptomatic hypercalcemia (10.9 mg/dL), PTH at the upper limit of normal, and a 24-hour urine calcium of 45 mg (FECa 0.6%). His mother had the same "hypercalcemia". Best next step?',
      choices: [
        { text: 'Recognize familial hypocalciuric hypercalcemia (inactivating CaSR) and avoid parathyroidectomy', why: 'Correct.' },
        { text: 'Refer for parathyroidectomy', why: 'Ineffective in FHH.' },
        { text: 'Start a thiazide', why: 'Would raise Ca²⁺ further.' },
        { text: 'Start a loop diuretic indefinitely', why: 'Not needed.' },
        { text: 'Bisphosphonate infusion', why: 'Not indicated for benign FHH.' },
      ],
      answer: 0,
      explanation: 'Low FECa (< 1%) + family history = FHH. Primary hyperparathyroidism usually has FECa > 2%.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 58-year-old man on dialysis has phosphate 7.8 mg/dL, Ca²⁺ 8.1 mg/dL and PTH 980 pg/mL. Which sequence best explains his PTH?',
      choices: [
        { text: 'Reduced phosphate excretion and calcitriol synthesis → high phosphate, low Ca²⁺, high FGF23 → secondary hyperparathyroidism', why: 'Correct.' },
        { text: 'Primary parathyroid adenoma', why: 'Ca²⁺ would be high.' },
        { text: 'FHH', why: 'No.' },
        { text: 'Hypomagnesemia suppressing PTH', why: 'That would lower PTH.' },
        { text: 'Vitamin D toxicity', why: 'Would suppress PTH.' },
      ],
      answer: 0,
      explanation: 'Treat with phosphate binders, active vitamin D, and calcimimetics (cinacalcet).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 22-year-old woman has K⁺ 2.9 mEq/L, HCO₃⁻ 31, Mg²⁺ 1.3 mg/dL, normal BP and a 24-h urine Ca²⁺ of 40 mg (low). Which drug produces the same profile?',
      choices: [
        { text: 'Thiazide', why: 'Correct. Gitelman syndrome (NCC).' },
        { text: 'Loop diuretic', why: 'Bartter-like: high urine Ca²⁺.' },
        { text: 'Acetazolamide', why: 'Acidosis.' },
        { text: 'Amiloride', why: 'K⁺-sparing.' },
        { text: 'Spironolactone', why: 'K⁺-sparing.' },
      ],
      answer: 0,
      explanation: 'Hypocalciuria + hypomagnesemia distinguish Gitelman from Bartter.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 9-year-old with polyuria, recurrent UTIs and nephrocalcinosis has Mg²⁺ 0.9 mg/dL despite supplements, plus hypercalciuria and declining GFR. Which protein is most likely mutated?',
      choices: [
        { text: 'Claudin-16 (or claudin-19)', why: 'Correct. FHHNC.' },
        { text: 'NCC', why: 'Gitelman: hypocalciuria.' },
        { text: 'TRPV5', why: 'Not a classic syndrome.' },
        { text: 'ENaC', why: 'Liddle or pseudohypoaldosteronism.' },
        { text: 'AQP2', why: 'Nephrogenic DI.' },
      ],
      answer: 0,
      explanation: 'Loss of the TAL paracellular cation pore → Ca²⁺ and Mg²⁺ wasting.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 34-year-old woman with severe anorexia is started on high-calorie tube feeds. On day 3 she has weakness, confusion and respiratory insufficiency; phosphate is 0.9 mg/dL. Mechanism?',
      choices: [
        { text: 'Insulin-driven intracellular phosphate shift (refeeding syndrome) on top of total-body depletion', why: 'Correct.' },
        { text: 'PTH-mediated phosphaturia from hypercalcemia', why: 'Not the mechanism.' },
        { text: 'FGF23 tumor', why: 'No.' },
        { text: 'Loop diuretic', why: 'Not given.' },
        { text: 'Fanconi syndrome', why: 'Not suggested.' },
      ],
      answer: 0,
      explanation: 'Refeed slowly; monitor and replace phosphate, K⁺ and Mg²⁺; give thiamine.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 70-year-old woman with long-standing primary hyperparathyroidism and a T-score of −3.1 has thoracic back pain with restricted T6–T8 segments. Which OMT choice is most appropriate?',
      choices: [
        { text: 'Indirect techniques (e.g., counterstrain, FPR, soft tissue), avoiding HVLA given osteoporosis', why: 'Correct.' },
        { text: 'High-velocity low-amplitude thrust to T6–T8', why: 'Relative contraindication with severe osteoporosis.' },
        { text: 'No treatment; osteoporosis contraindicates all OMT', why: 'Gentle techniques are acceptable.' },
        { text: 'Vigorous rib springing', why: 'Fracture risk.' },
        { text: 'Articulatory technique at maximal force', why: 'Fracture risk.' },
      ],
      answer: 0,
      explanation: 'PTH excess → bone loss → fragility; choose indirect or low-force techniques and evaluate for compression fracture.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
