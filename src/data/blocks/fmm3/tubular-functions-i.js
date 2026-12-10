// Source: FMM3/Physiology_export (1).zip › L#34 - Tubular functions I.pptx — Robert A. Johnson, PhD (53 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const sodiumSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sodium reabsorption along the nephron with the apical transporter and diuretic acting at each segment. Proximal tubule: about 67 percent of filtered sodium, iso-osmotic with water, via NHE3 sodium-hydrogen exchange and sodium cotransport with glucose, amino acids and phosphate; carbonic anhydrase inhibitors such as acetazolamide act here; SGLT2 inhibitors too. Thick ascending limb: about 25 percent, water-impermeable, NKCC2 (Na-K-2Cl) with ROMK potassium recycling creating a lumen-positive voltage that drives paracellular calcium and magnesium; loop diuretics like furosemide. Early distal convoluted tubule: about 5 percent, NCC sodium-chloride cotransporter, water-impermeable, calcium reabsorption via TRPV5 regulated by PTH; thiazides. Late distal tubule, connecting tubule and cortical collecting duct principal cells: about 2 to 3 percent via ENaC under aldosterone, with potassium secretion via ROMK; amiloride, triamterene, spironolactone and eplerenone act here. About 1 percent or less of filtered sodium is excreted.">
<style>.na-t{fill:var(--ink);font-size:13px;font-weight:700}.na-h{fill:var(--ink);font-size:11.5px;font-weight:700}.na-v{fill:var(--ink);font-size:10.5px}.na-s{fill:var(--muted);font-size:10px}.na-p{fill:var(--paper);font-size:12px;font-weight:700}</style>
<text class="na-t" x="340" y="18" text-anchor="middle">Where filtered Na⁺ goes, and what blocks it</text>
<rect x="20.0" y="44" width="428.8" height="30" fill="var(--c2)"/>
<text class="na-p" x="234.4" y="64" text-anchor="middle">67%</text>
<rect x="448.8" y="44" width="160.0" height="30" fill="var(--c5)"/>
<text class="na-p" x="528.8" y="64" text-anchor="middle">25%</text>
<rect x="608.8" y="44" width="32.0" height="30" fill="var(--c4)"/>
<rect x="640.8" y="44" width="19.2" height="30" fill="var(--c3)"/>
<text class="na-s" x="20" y="90" text-anchor="start">% of filtered Na⁺ reabsorbed by each segment (≈ 1% excreted). Filtered ≈ 25,000 mEq/day.</text>
<rect x="20" y="110" width="640" height="54" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="20" y="110" width="8" height="54" rx="3" fill="var(--c2)"/>
<text class="na-h" x="38" y="128" text-anchor="start">Proximal tubule · ~67%</text>
<text class="na-v" x="38" y="144" text-anchor="start">NHE3; Na⁺–glucose (SGLT2/1), –amino acid, –Pi</text>
<text class="na-s" x="38" y="158" text-anchor="start">iso-osmotic: water follows (AQP1)</text>
<text class="na-v" x="650" y="128" text-anchor="end" style="font-weight:700">Acetazolamide (CA), SGLT2 inhibitors</text>
<rect x="20" y="170" width="640" height="54" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="20" y="170" width="8" height="54" rx="3" fill="var(--c5)"/>
<text class="na-h" x="38" y="188" text-anchor="start">Thick ascending limb · ~25%</text>
<text class="na-v" x="38" y="204" text-anchor="start">NKCC2 (1 Na⁺ · 1 K⁺ · 2 Cl⁻) + ROMK</text>
<text class="na-s" x="38" y="218" text-anchor="start">water-impermeable; lumen + drives Ca²⁺/Mg²⁺</text>
<text class="na-v" x="650" y="188" text-anchor="end" style="font-weight:700">Loop diuretics (furosemide)</text>
<rect x="20" y="230" width="640" height="54" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="20" y="230" width="8" height="54" rx="3" fill="var(--c4)"/>
<text class="na-h" x="38" y="248" text-anchor="start">Early DCT · ~5%</text>
<text class="na-v" x="38" y="264" text-anchor="start">NCC (Na⁺–Cl⁻); TRPV5 Ca²⁺ (PTH)</text>
<text class="na-s" x="38" y="278" text-anchor="start">water-impermeable ("diluting")</text>
<text class="na-v" x="650" y="248" text-anchor="end" style="font-weight:700">Thiazides (↓ urine Ca²⁺)</text>
<rect x="20" y="290" width="640" height="54" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="20" y="290" width="8" height="54" rx="3" fill="var(--c3)"/>
<text class="na-h" x="38" y="308" text-anchor="start">Late DCT / CNT / CCD · ~3%</text>
<text class="na-v" x="38" y="324" text-anchor="start">ENaC (principal cells), aldosterone</text>
<text class="na-s" x="38" y="338" text-anchor="start">K⁺ secreted via ROMK; water with ADH</text>
<text class="na-v" x="650" y="308" text-anchor="end" style="font-weight:700">Amiloride, triamterene; spironolactone</text>
</svg>
`

export default {
  summary: [
    'Long-term **sodium balance is perfect** (Na⁺ in = Na⁺ out), and the kidney does most of the adjusting. Since GFR is autoregulated, **adjustments are made in the tubules**: about **180 L/day** is filtered and **over 99%** of it is reabsorbed. The **basolateral Na⁺/K⁺-ATPase** (3 Na⁺ out, 2 K⁺ in) powers transport in almost every segment.',
    '**Proximal tubule (~67% of Na⁺ and water)**: leaky and iso-osmotic, with a brush border. It reabsorbs essentially **all glucose and amino acids** (Na⁺-coupled) and most **HCO₃⁻** via **NHE3 + carbonic anhydrase**. Acetazolamide blocks this.',
    '**Loop of Henle**: the **descending limb** is permeable to **water**, not ions. The **thick ascending limb** is **water-impermeable** and reabsorbs **~25% of Na⁺** via **NKCC2**, building the **medullary** gradient. **K⁺ recycling** makes the lumen positive, driving **paracellular Ca²⁺ and Mg²⁺** reabsorption. Furosemide blocks NKCC2.',
    '**Early DCT (~5%)**: **NCC** (thiazide target), water-impermeable (diluting segment), and the site of **Ca²⁺ reabsorption** (PTH). **Collecting duct principal cells** make the final adjustments: **aldosterone** adds **ENaC** and Na⁺/K⁺-ATPase (Na⁺ in, K⁺ out), **ADH/vasopressin** inserts **AQP2** (via V2 → cAMP), and **ANP** (via cGMP) causes **natriuresis**.',
    'Leaving each segment: about **33%** of filtered Na⁺ remains after the PCT, about **8%** after the loop, and about **5%** after the DCT (per the lecture). **< 1%** is excreted.',
  ],
  sections: [
    {
      id: 'balance',
      title: 'Sodium balance and the tubules’ job',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why sodium = volume',
          text: 'Na⁺ is the main **extracellular** cation and is held outside cells by the Na⁺/K⁺-ATPase. Water follows osmoles, so **total body Na⁺ content sets ECF volume**. That is why the kidney "drags water with sodium". Sodium **intake** varies (appetite), and some is lost in **sweat and feces**, but the **kidney** adjusts excretion so that **intake = output** over days. Because **GFR is held steady by autoregulation**, those adjustments happen in the **tubules**.',
        },
        { type: 'slide', n: 4, caption: 'Daily sodium balance: diet ~120 mmol/day, sweat and feces ~15–25, kidneys filter ~25,500 and reabsorb ~25,400 mmol/day, leaving ~100 mmol/day in the urine.', identify: ['Dietary intake', 'Filtered load', 'Urinary excretion', 'Balance in = out'] },
        { type: 'slide', n: 6, caption: 'Renal efficiency: ~180 L/day filtered; the tubules reabsorb almost all Na⁺ and water, with final adjustments in the cortical collecting tubules.', identify: ['Filtered load', 'Percent remaining at each segment', 'Final urine'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'The "0.04%" figure',
          text: 'Slide 6 says only about **0.04%** of the 180 L filtered each day is lost in the urine. That is off by roughly 20-fold. A typical **1.5 L** urine out of **180 L** filtered is about **0.8%**, and normal **fractional excretion of Na⁺ is about 0.5–1%** (150 of ~25,000 mEq; see the Guyton table in L#31). Use **"over 99% reabsorbed"**.',
        },
        {
          type: 'list',
          items: [
            '**Na⁺/K⁺-ATPase:** driven by ATP; moves **3 Na⁺ out, 2 K⁺ in**. It sits on the **basolateral** membrane, keeping intracellular Na⁺ low. That creates the gradient every **apical** Na⁺ entry step uses.',
            '**Brush border** (proximal tubule) increases surface area for apical transport.',
            'Reabsorption can be **transcellular** (through the cell) or **paracellular** (between cells, through tight junctions). The fluid then moves into the peritubular capillaries by **bulk flow** driven by Starling forces.',
            'The **glomerulus** filters plasma minus albumin, including **nitrogenous wastes**. GFR **can** change with perfusion pressure or RBF but is **normally constant**.',
          ],
        },
        { type: 'slide', n: 10, caption: 'The Na⁺/K⁺-ATPase cycle: 3 Na⁺ out, 2 K⁺ in per ATP. It is the engine of tubular transport.', identify: ['3 Na⁺ out', '2 K⁺ in', 'ATP hydrolysis', 'Basolateral location'] },
        { type: 'slide', n: 12, caption: 'Mechanisms of reabsorption: transcellular and paracellular paths from lumen to interstitium, then bulk flow into the peritubular capillary.', identify: ['Transcellular path', 'Paracellular path', 'Bulk flow into the capillary'] },
        { type: 'svg', title: 'Sodium reabsorption by segment', svg: sodiumSvg },
      ],
    },
    {
      id: 'proximal',
      title: 'Proximal tubule',
      nodes: [
        {
          type: 'list',
          items: [
            'Absorbs **amino acids, glucose, ions and vitamins**.',
            'Reabsorbs about **two-thirds (66–67%) of filtered Na⁺** and water. Because the epithelium is leaky and water-permeable (**AQP1**), the fluid stays **iso-osmotic**.',
            '**Glucose and amino acids** are **co-transported with Na⁺**. Glucose reabsorption **saturates** if plasma glucose is high, causing glucose "**spillage**" into the urine.',
            'Contains **carbonic anhydrase** and reclaims about **80% of filtered HCO₃⁻**.',
            '**Cl⁻** is reabsorbed later in the proximal tubule, partly paracellularly. Luminal [Cl⁻] rises as HCO₃⁻ and water leave (beyond lecture).',
          ],
        },
        { type: 'slide', n: 17, caption: 'Proximal tubule cell: apical Na⁺-coupled transport of glucose, vitamins and amino acids; basolateral Na⁺/K⁺-ATPase and facilitated exit of the organic solutes.', identify: ['Apical Na⁺–glucose cotransport', 'Na⁺–amino acid cotransport', 'Basolateral Na⁺/K⁺-ATPase', 'K⁺ channel'] },
        { type: 'slide', n: 18, caption: 'Proximal HCO₃⁻ reclamation: secreted H⁺ (Na⁺/H⁺ exchange) combines with filtered HCO₃⁻ → H₂CO₃ → CO₂ + H₂O (luminal CA); inside the cell CA regenerates HCO₃⁻, which exits basolaterally.', identify: ['Na⁺/H⁺ exchanger', 'Luminal carbonic anhydrase', 'Intracellular carbonic anhydrase', 'Basolateral HCO₃⁻ exit'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Bicarbonate is reclaimed, not transported intact',
          text: 'Filtered HCO₃⁻ cannot cross the apical membrane directly. The cell **secretes H⁺** via **NHE3** (Na⁺ in, H⁺ out). In the lumen, H⁺ + HCO₃⁻ → H₂CO₃, which **brush-border carbonic anhydrase (CA IV)** splits into **CO₂ + H₂O**. CO₂ diffuses into the cell, where **CA II** recombines it with water to make H⁺ + HCO₃⁻. The H⁺ is recycled to the lumen; the **HCO₃⁻ exits basolaterally** (Na⁺–3HCO₃⁻ cotransporter, NBCe1). Net effect: one filtered HCO₃⁻ disappears from the lumen and one appears in the blood. Enzyme names and NBCe1 are beyond lecture.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Region for adjusting urinary pH"',
          text: 'Slides 16 and 21 call the proximal tubule the region for adjusting urinary pH. It does the **bulk of HCO₃⁻ reclamation** (~80%). But the **final urine pH** (down to ~4.5) and **new HCO₃⁻ generation** are set **distally**, by **α-intercalated cells** of the collecting duct (H⁺-ATPase, H⁺/K⁺-ATPase), and by **ammoniagenesis**, which starts in the proximal tubule. Covered in L#39 acid–base.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Proximal drugs and disorders',
          items: [
            '**Acetazolamide** (carbonic anhydrase inhibitor) → HCO₃⁻ diuresis → **hyperchloremic (normal anion gap) metabolic acidosis**, alkaline urine. Uses: glaucoma, altitude sickness, idiopathic intracranial hypertension, metabolic alkalosis.',
            '**Type 2 (proximal) RTA:** impaired HCO₃⁻ reclamation; urine pH can fall below 5.5 once serum HCO₃⁻ is low. Often part of **Fanconi syndrome** (glycosuria, aminoaciduria, phosphaturia).',
            '**SGLT2 inhibitors** cause glycosuria and mild natriuresis.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'loop',
      title: 'Loop of Henle',
      nodes: [
        {
          type: 'table',
          title: 'Descending vs ascending limb',
          head: ['', 'Thin descending limb', 'Thick ascending limb (TAL)'],
          rows: [
            ['Water', '**Permeable** (AQP1). Water leaves into the hypertonic medulla ("sucking pressure")', '**Impermeable**'],
            ['Ions', '**Impermeable** (mostly)', '**Actively reabsorbs NaCl** via **NKCC2** (1 Na⁺, 1 K⁺, 2 Cl⁻)'],
            ['Effect on tubular fluid', 'Becomes **more concentrated** toward the bend', 'Becomes **dilute** (~100 mOsm/kg leaving the TAL): the "**diluting segment**"'],
            ['Effect on interstitium', '—', '**Builds the medullary osmotic gradient**'],
            ['Other', '—', '**K⁺ recycling via ROMK** → **lumen-positive voltage** → paracellular **Ca²⁺ and Mg²⁺** reabsorption'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Descending limb: water leaves into the high-osmolality medullary interstitium ("sucking pressure"); the limb is impermeable to ions.', identify: ['Water exit', 'High interstitial osmolality', 'Urine flow toward the bend'] },
        { type: 'slide', n: 27, caption: 'Thick ascending limb: apical NKCC2 (Na⁺, K⁺, 2 Cl⁻) and K⁺ back-leak (ROMK); basolateral Na⁺/K⁺-ATPase; paracellular Ca²⁺ and Mg²⁺ reabsorption.', identify: ['NKCC2', 'ROMK K⁺ recycling', 'Na⁺/K⁺-ATPase', 'Paracellular Ca²⁺/Mg²⁺'] },
        { type: 'slide', n: 28, caption: 'Loop of Henle summary: descending limb permeable to water, not ions; ascending limb impermeable to water, reabsorbs ions, builds the medullary gradient, and indirectly absorbs Ca²⁺ and Mg²⁺.', identify: ['Descending limb', 'Ascending limb'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Three wording problems on slides 24 and 28',
          items: [
            'Slide 24 says TAL ion absorption establishes the "**cortical** interstitium". It is the **medullary** interstitium (slide 28 says so correctly).',
            '"Ascending limb absorbs **30%** of sodium": most texts give **~25%** (the slide’s later "8% left" figure fits ~25%).',
            '"Last limb able to **actively** reabsorb potassium": the TAL does take up K⁺ via NKCC2 (much of it leaks back). But **α-intercalated cells** of the collecting duct also **actively reabsorb K⁺** via the **H⁺/K⁺-ATPase**, especially in K⁺ depletion. The TAL is not the last site.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why blocking NKCC2 causes a "WHOPPING" diuresis',
          text: 'Furosemide blocks the TAL, which normally reabsorbs ~25% of filtered Na⁺. Downstream segments cannot catch up. Worse, the **medullary gradient collapses**: water can no longer be pulled out of the descending limb or the collecting duct, even with ADH. The result is a large-volume, near-isotonic diuresis. Losing the lumen-positive voltage also causes **Ca²⁺ and Mg²⁺ wasting** ("loops lose calcium"), and more Na⁺ reaching the collecting duct drives **K⁺ and H⁺ secretion** → **hypokalemic metabolic alkalosis** (beyond lecture: the last two).',
        },
        { type: 'slide', n: 31, caption: 'After the loop, substantial additional Na⁺ (and water) has been reabsorbed; about 8% of the filtered load is left.', identify: ['Percent of filtered Na⁺ remaining after each segment'] },
      ],
    },
    {
      id: 'distal',
      title: 'Distal tubule',
      nodes: [
        {
          type: 'list',
          items: [
            'Reabsorbs about **3–10% of filtered Na⁺** (usually quoted ~5%) via the apical **Na⁺–Cl⁻ cotransporter (NCC)**.',
            'It is also the site of **sodium-driven reabsorption of Ca²⁺**: apical **TRPV5** channels, then basolateral **Na⁺/Ca²⁺ exchange (NCX)** and Ca²⁺-ATPase, under **PTH** control (beyond lecture: channel names).',
            'After the DCT, only about **5%** of the filtered load is left.',
          ],
        },
        { type: 'slide', n: 35, caption: 'Distal tubule cell: apical Na⁺–Cl⁻ cotransport and Ca²⁺ channel; basolateral Na⁺/K⁺-ATPase, Cl⁻ exit and Na⁺/Ca²⁺ exchange.', identify: ['Apical NCC (Na⁺–Cl⁻)', 'Apical Ca²⁺ channel', 'Basolateral Na⁺/K⁺-ATPase', 'Basolateral Na⁺/Ca²⁺ exchange'] },
        { type: 'slide', n: 37, caption: 'After the distal tubule, only about 5% of the original filtered Na⁺ load is left.', identify: ['Percent remaining after the DCT'] },
        {
          type: 'callout',
          variant: 'warn',
          title: '"Some water is reabsorbed" in the distal tubule',
          text: 'Slide 33 says some water is reabsorbed in the distal tubule. The **early DCT is water-impermeable**; it is part of the **diluting segment**, and fluid leaving it is the most dilute in the nephron (~100 mOsm/kg or lower). Water reabsorption resumes only in the **late DCT/connecting tubule and collecting duct**, and only when **ADH** inserts AQP2. This is why **thiazides** (which block NCC) impair the kidney’s ability to **dilute** urine and are a classic cause of **hyponatremia**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Thiazides and the DCT',
          items: [
            '**Thiazides** (HCTZ, chlorthalidone) block **NCC**. Side effects: **hypokalemia**, metabolic alkalosis, **hyponatremia**, **hyperglycemia, hyperlipidemia, hyperuricemia**, and **hypercalcemia**.',
            'Why hypercalcemia: less Na⁺ entry lowers intracellular Na⁺, which favors basolateral **Na⁺/Ca²⁺ exchange** and apical Ca²⁺ entry. Mild volume contraction also boosts proximal Ca²⁺ reabsorption. Used for **calcium kidney stones** and nephrogenic DI.',
            '**Gitelman syndrome** = genetic NCC defect: hypokalemia, alkalosis, **hypomagnesemia, hypocalciuria**, normal BP.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'collecting',
      title: 'Cortical collecting duct and its hormones',
      nodes: [
        {
          type: 'p',
          text: 'The **cortical collecting duct** makes the **final adjustments** to Na⁺ and water excretion. It is the site of **aldosterone, vasopressin (ADH) and ANP** receptors. At baseline, principal cells take up Na⁺ through apical channels, pump it out basolaterally, and secrete K⁺; water moves only if water channels are present.',
        },
        { type: 'slide', n: 40, caption: 'Collecting duct principal cell at baseline: apical Na⁺ entry and K⁺ exit, basolateral Na⁺/K⁺-ATPase, water channels.', identify: ['Apical Na⁺ channel (ENaC)', 'Apical K⁺ channel (ROMK)', 'Basolateral Na⁺/K⁺-ATPase', 'Water channels'] },
        {
          type: 'table',
          title: 'Hormones acting on the collecting duct',
          head: ['Hormone', 'Source / trigger', 'Receptor → signal', 'Effect'],
          rows: [
            ['**Aldosterone**', 'Adrenal zona glomerulosa; **Ang II** and **↑ K⁺**', 'Cytosolic/nuclear **mineralocorticoid receptor** → gene transcription', '↑ **ENaC** (apical) + ↑ **Na⁺/K⁺-ATPase** (basolateral) + ↑ ROMK → **Na⁺ (and water) retained, K⁺ (and H⁺) lost**'],
            ['**Vasopressin (ADH)**', 'Posterior pituitary; **↑ plasma osmolality** (main) and **↓ effective volume/BP**', '**V2** → Gs → **cAMP** → PKA', 'Inserts (and increases transcription of) **aquaporin-2** in the apical membrane → **water reabsorption, antidiuresis**; ↑ urea transporters in the IMCD'],
            ['**ANP**', 'Atria; **stretch** (↑ central venous pressure)', '**Particulate (membrane) guanylyl cyclase** → **cGMP** → PKG', 'Inhibits Na⁺ channels in the collecting duct → **natriuresis** and passive diuresis; also ↑ GFR, ↓ renin and aldosterone (beyond lecture)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'ENaC is not the Na⁺/K⁺ pump',
          text: 'Slide 43 says aldosterone "upregulates and activates basolateral Na⁺/K⁺ pumps (3Na⁺ out/2K⁺ exchange, aka **ENaC**)". These are two different proteins. **ENaC** is the **apical epithelial Na⁺ channel** (amiloride- and triamterene-sensitive). The **Na⁺/K⁺-ATPase** is the **basolateral pump**. Aldosterone increases **both**, plus apical **ROMK**. The apical ENaC step is rate-limiting and is the target of **amiloride** and of **Liddle syndrome** (ENaC gain of function).',
        },
        { type: 'slide', n: 44, caption: 'Aldosterone acting on the collecting duct: increased Na⁺ uptake and pump activity, passive water uptake, K⁺ loss, reduced urine formation.', identify: ['Increased apical Na⁺ entry', 'Increased Na⁺/K⁺-ATPase', 'K⁺ secretion', 'Passive water uptake'] },
        { type: 'slide', n: 46, caption: 'Vasopressin acting on the collecting duct: more apical water channels (AQP2) → increased water reabsorption → antidiuresis.', identify: ['Apical aquaporin-2', 'Basolateral aquaporin-3/4', 'Water reabsorption'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where ADH acts',
          text: 'Slide 45 says vasopressin inserts aquaporin-2 into the apical membrane of the "**distal convoluted tubule** and collecting duct". The **DCT proper is not ADH-responsive**; AQP2 is expressed in the **connecting tubule and collecting duct principal cells**. The slide’s trigger, "redistribution of plasma volume and increased plasma osmolarity", means **↑ osmolality** (hypothalamic osmoreceptors, very sensitive) and **↓ effective circulating volume** (baroreceptors; a large drop is needed, but it overrides osmolality).',
        },
        { type: 'slide', n: 48, caption: 'ANP signaling in the inner medullary collecting duct: membrane guanylyl cyclase (NPR-A) → cGMP → inhibition of the apical cyclic-nucleotide-gated (CNG) Na⁺ channel and the basolateral Na⁺/K⁺-ATPase.', identify: ['NPR-A (guanylyl cyclase receptor)', 'cGMP', 'Apical CNG Na⁺ channel', 'Na⁺/K⁺-ATPase (NKA)'] },
        { type: 'slide', n: 49, caption: 'ANP reduces collecting duct Na⁺ reabsorption, causing sodium loss and some diuresis.', identify: ['Blocked apical Na⁺ entry', 'Natriuresis'] },
        { type: 'slide', n: 50, caption: 'Collecting duct water reabsorption depends on the medullary osmotic gradient built by the loop.', identify: ['Medullary gradient', 'Collecting duct', 'ADH action'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Collecting duct on boards',
          items: [
            '**Primary hyperaldosteronism (Conn):** hypertension, **hypokalemia**, metabolic alkalosis, **low renin**, no edema (aldosterone escape via ANP and pressure natriuresis).',
            '**K⁺-sparing diuretics:** **amiloride, triamterene** (ENaC blockers) and **spironolactone, eplerenone** (MR antagonists) → **hyperkalemia** risk, especially with ACE inhibitors/ARBs or CKD.',
            '**Liddle syndrome:** ENaC gain of function → looks like hyperaldosteronism but with **low aldosterone**; treat with amiloride (not spironolactone).',
            '**SIADH** (too much ADH → euvolemic hyponatremia) vs **DI** (central: no ADH; nephrogenic: V2/AQP2 resistance, e.g., lithium).',
            '**Sacubitril** (neprilysin inhibitor) raises ANP/BNP; combined with valsartan (**ARNI**) for HFrEF.',
          ],
          beyondLecture: true,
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
          title: 'Sympathetic Na⁺ retention and edema (beyond lecture)',
          items: [
            'Renal sympathetic nerves (T10–L1) do more than constrict arterioles: they **directly stimulate proximal tubule Na⁺ reabsorption** (α1 → NHE3 and Na⁺/K⁺-ATPase) and **renin** release (β1 → Ang II → aldosterone). Chronic sympathetic facilitation therefore favors **Na⁺ and water retention**.',
            'In **edema** from heart failure, cirrhosis or nephrosis, OMT focuses on **lymphatic return**: thoracic inlet release, diaphragm doming, the thoracic and pedal pumps. It also uses **sympathetic normalization** (rib raising T10–L2). These are adjuncts to diuretics and treating the cause.',
            'Avoid vigorous lymphatic pumps in **decompensated heart failure** (risk of fluid overload).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which nephron segment reabsorbs the largest fraction of filtered Na⁺?',
      choices: [
        { text: 'Proximal tubule', why: 'Correct. About 67%.' },
        { text: 'Thick ascending limb', why: 'About 25%.' },
        { text: 'Distal convoluted tubule', why: 'About 5%.' },
        { text: 'Cortical collecting duct', why: 'About 2–3%; fine-tuning.' },
        { text: 'Thin descending limb', why: 'Mostly water, not Na⁺.' },
      ],
      answer: 0,
      explanation: 'PT ~67% > TAL ~25% > DCT ~5% > CD ~3%.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The Na⁺/K⁺-ATPase that powers tubular reabsorption is located on the:',
      choices: [
        { text: 'Apical membrane, moving 3 Na⁺ into the cell', why: 'It is basolateral and moves Na⁺ out.' },
        { text: 'Basolateral membrane, moving 3 Na⁺ out of the cell and 2 K⁺ in', why: 'Correct.' },
        { text: 'Tight junction', why: 'Junctions have no pumps.' },
        { text: 'Apical membrane, moving 2 Na⁺ out and 3 K⁺ in', why: 'Ratio and side wrong.' },
        { text: 'Brush border only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Basolateral pump keeps intracellular Na⁺ low → drives apical Na⁺ entry.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Fluid leaving the proximal tubule compared with plasma is:',
      choices: [
        { text: 'Hypertonic', why: 'Fluid is hypertonic at the bend of the loop.' },
        { text: 'Iso-osmotic', why: 'Correct. Leaky, water-permeable epithelium.' },
        { text: 'Hypotonic', why: 'Fluid becomes hypotonic in the TAL/DCT.' },
        { text: 'Protein-rich', why: 'Little protein is filtered.' },
        { text: 'Glucose-rich', why: 'Glucose is fully reabsorbed normally.' },
      ],
      answer: 1,
      explanation: 'PT reabsorption is iso-osmotic: volume falls, osmolality stays ~300.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Carbonic anhydrase inhibition in the proximal tubule causes:',
      choices: [
        { text: 'Increased HCO₃⁻ reabsorption', why: 'Opposite.' },
        { text: 'Bicarbonaturia and a hyperchloremic metabolic acidosis', why: 'Correct.' },
        { text: 'Hypercalcemia', why: 'A thiazide effect.' },
        { text: 'Hyperkalemia', why: 'More distal Na⁺ delivery causes K⁺ loss.' },
        { text: 'Concentrated, acidic urine', why: 'Urine becomes alkaline.' },
      ],
      answer: 1,
      explanation: 'Acetazolamide: normal anion gap acidosis, alkaline urine.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The thin descending limb of the loop of Henle is:',
      choices: [
        { text: 'Permeable to water and impermeable to ions', why: 'Correct.' },
        { text: 'Impermeable to water and actively reabsorbs NaCl', why: 'That is the TAL.' },
        { text: 'The site of NCC', why: 'DCT.' },
        { text: 'The target of aldosterone', why: 'Collecting duct.' },
        { text: 'Where glucose is reabsorbed', why: 'PT.' },
      ],
      answer: 0,
      explanation: 'Water leaves into the hypertonic medulla; fluid concentrates toward the bend.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Paracellular Ca²⁺ and Mg²⁺ reabsorption in the thick ascending limb is driven by:',
      choices: [
        { text: 'Apical TRPV5 channels', why: 'Transcellular Ca²⁺ in the DCT.' },
        { text: 'A lumen-positive voltage created by K⁺ recycling through ROMK', why: 'Correct.' },
        { text: 'Aldosterone', why: 'Not the driver.' },
        { text: 'Solvent drag from water reabsorption', why: 'The TAL is water-impermeable.' },
        { text: 'The Na⁺/Ca²⁺ exchanger on the apical side', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Loop diuretics remove the voltage → Ca²⁺/Mg²⁺ wasting.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Furosemide acts on:',
      choices: [
        { text: 'NCC in the early DCT', why: 'Thiazides.' },
        { text: 'NKCC2 in the thick ascending limb', why: 'Correct.' },
        { text: 'ENaC in the collecting duct', why: 'Amiloride.' },
        { text: 'Carbonic anhydrase in the PT', why: 'Acetazolamide.' },
        { text: 'The mineralocorticoid receptor', why: 'Spironolactone.' },
      ],
      answer: 1,
      explanation: 'Blocking NKCC2 also collapses the medullary gradient.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which segment is the main site of active, PTH-regulated Ca²⁺ reabsorption?',
      choices: [
        { text: 'Proximal tubule', why: 'Most Ca²⁺ reabsorption here is passive and paracellular.' },
        { text: 'Thick ascending limb', why: 'Paracellular, voltage-driven.' },
        { text: 'Distal convoluted tubule', why: 'Correct. TRPV5 + NCX under PTH.' },
        { text: 'Medullary collecting duct', why: 'No.' },
        { text: 'Thin descending limb', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The DCT is the fine-tuning site for Ca²⁺ (PTH) and the thiazide target.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Aldosterone increases Na⁺ reabsorption in principal cells by:',
      choices: [
        { text: 'Binding a membrane GPCR that raises cAMP', why: 'That is ADH (V2).' },
        { text: 'Binding the mineralocorticoid receptor and increasing apical ENaC and basolateral Na⁺/K⁺-ATPase', why: 'Correct.' },
        { text: 'Inserting aquaporin-2', why: 'ADH.' },
        { text: 'Activating particulate guanylyl cyclase', why: 'ANP.' },
        { text: 'Inhibiting NKCC2', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Steroid → MR → transcription (SGK1) → ENaC, Na⁺/K⁺-ATPase, ROMK.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Vasopressin increases collecting duct water permeability via:',
      choices: [
        { text: 'V1 receptors → IP₃', why: 'V1 mediates vasoconstriction.' },
        { text: 'V2 receptors → cAMP → apical aquaporin-2 insertion', why: 'Correct.' },
        { text: 'Mineralocorticoid receptors', why: 'Aldosterone.' },
        { text: 'cGMP', why: 'ANP.' },
        { text: 'Basolateral aquaporin-1', why: 'AQP1 is in the PT and descending limb, not ADH-regulated.' },
      ],
      answer: 1,
      explanation: 'V2 → Gs → cAMP → PKA → AQP2 vesicle fusion (and more transcription).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'ANP causes natriuresis mainly by:',
      choices: [
        { text: 'Raising cAMP in principal cells', why: 'ANP uses cGMP.' },
        { text: 'Activating membrane guanylyl cyclase → cGMP → inhibiting collecting duct Na⁺ channels', why: 'Correct.' },
        { text: 'Stimulating aldosterone', why: 'It inhibits aldosterone.' },
        { text: 'Constricting the afferent arteriole', why: 'It dilates the afferent arteriole.' },
        { text: 'Activating NKCC2', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Atrial stretch → ANP → natriuresis + diuresis; also ↑GFR and ↓renin.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Tubular fluid is most dilute (lowest osmolality) at the:',
      choices: [
        { text: 'End of the proximal tubule', why: 'Iso-osmotic.' },
        { text: 'Bend of the loop', why: 'Most concentrated (in long loops).' },
        { text: 'End of the TAL / early DCT', why: 'Correct. The diluting segments remove solute without water.' },
        { text: 'Bowman space', why: 'Iso-osmotic.' },
        { text: 'Papillary duct with high ADH', why: 'Concentrated.' },
      ],
      answer: 2,
      explanation: 'TAL and early DCT are water-impermeable → fluid falls to ~100 mOsm/kg or below.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 72-year-old woman started hydrochlorothiazide 3 weeks ago and now has confusion. Na⁺ is 121 mEq/L, urine osmolality 380 mOsm/kg. Why do thiazides, more than loop diuretics, cause hyponatremia?',
      choices: [
        { text: 'They block the diluting segment (DCT) but leave the medullary gradient intact, so ADH can still drive water reabsorption', why: 'Correct.' },
        { text: 'They stimulate ADH release directly', why: 'Not the main mechanism.' },
        { text: 'They block aquaporin-2', why: 'No.' },
        { text: 'They increase proximal Na⁺ secretion', why: 'No.' },
        { text: 'They cause hypercalcemia, which lowers Na⁺', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Loops impair both concentration and dilution. Thiazides impair dilution only → free-water retention.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 45-year-old man has BP 172/104 mm Hg, K⁺ 2.9 mEq/L, HCO₃⁻ 31 mEq/L, plasma renin very low and aldosterone high. CT shows a 1.5-cm adrenal nodule. Which renal mechanism explains his hypokalemia?',
      choices: [
        { text: 'Aldosterone increases ENaC-mediated Na⁺ entry, making the lumen negative and driving K⁺ secretion through ROMK', why: 'Correct.' },
        { text: 'Aldosterone blocks NKCC2', why: 'No.' },
        { text: 'Aldosterone inhibits the Na⁺/K⁺-ATPase', why: 'It increases it.' },
        { text: 'Aldosterone increases proximal K⁺ secretion', why: 'The PT reabsorbs K⁺.' },
        { text: 'Aldosterone increases GI K⁺ loss only', why: 'Mainly renal.' },
      ],
      answer: 0,
      explanation: 'Conn syndrome: Na⁺ retention, K⁺ and H⁺ wasting, suppressed renin. Treat with adrenalectomy or spironolactone/eplerenone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 16-year-old with severe hypertension, hypokalemia and metabolic alkalosis has LOW renin and LOW aldosterone. His father had the same. Spironolactone does not help; amiloride does. Which transporter is abnormal?',
      choices: [
        { text: 'ENaC, gain of function (Liddle syndrome)', why: 'Correct.' },
        { text: 'NCC, loss of function', why: 'Gitelman: normal BP, high renin.' },
        { text: 'NKCC2, loss of function', why: 'Bartter: normal BP, high renin.' },
        { text: 'Mineralocorticoid receptor, constitutive activation', why: 'Would respond to MR antagonism variably; Liddle fits best.' },
        { text: 'AQP2, loss of function', why: 'Nephrogenic DI.' },
      ],
      answer: 0,
      explanation: 'Liddle: ENaC stays at the membrane → aldosterone-independent Na⁺ reabsorption.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 58-year-old man climbing to 4,200 m takes acetazolamide prophylactically. Which laboratory pattern is expected after 2 days?',
      choices: [
        { text: 'Low serum HCO₃⁻, high Cl⁻, alkaline urine', why: 'Correct. Proximal HCO₃⁻ wasting → normal anion gap acidosis.' },
        { text: 'High serum HCO₃⁻ and acidic urine', why: 'That is contraction alkalosis.' },
        { text: 'Hyperkalemia and low urine pH', why: 'K⁺ falls with more distal Na⁺ delivery.' },
        { text: 'High anion gap acidosis', why: 'No unmeasured anions.' },
        { text: 'Hypercalcemia', why: 'Thiazide effect.' },
      ],
      answer: 0,
      explanation: 'The mild metabolic acidosis stimulates ventilation, offsetting the respiratory alkalosis of altitude.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 67-year-old man with HFrEF on lisinopril is started on spironolactone 25 mg. Two weeks later K⁺ is 6.4 mEq/L. Which combination of effects caused this?',
      choices: [
        { text: 'Reduced aldosterone production (ACE inhibitor) plus mineralocorticoid receptor blockade (spironolactone) in the principal cell', why: 'Correct.' },
        { text: 'Increased ENaC activity', why: 'Opposite.' },
        { text: 'Increased NKCC2 activity', why: 'Irrelevant.' },
        { text: 'Increased distal Na⁺ delivery', why: 'That would raise K⁺ secretion.' },
        { text: 'Proximal K⁺ secretion', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Monitor K⁺ and creatinine when combining RAAS blockers with K⁺-sparing diuretics.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 28-year-old woman has K⁺ 2.8 mEq/L, Mg²⁺ 1.2 mg/dL, metabolic alkalosis, normal BP and LOW urinary calcium. Renin and aldosterone are high. The defective transporter is the target of which drug?',
      choices: [
        { text: 'Hydrochlorothiazide', why: 'Correct. Gitelman syndrome = NCC loss of function.' },
        { text: 'Furosemide', why: 'Bartter syndrome (high urine Ca²⁺).' },
        { text: 'Amiloride', why: 'ENaC.' },
        { text: 'Acetazolamide', why: 'Carbonic anhydrase.' },
        { text: 'Tolvaptan', why: 'V2 receptor.' },
      ],
      answer: 0,
      explanation: 'Gitelman = thiazide-like: hypocalciuria and hypomagnesemia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 64-year-old man with acute decompensated heart failure has an elevated BNP. Why does his kidney still retain sodium despite high natriuretic peptides?',
      choices: [
        { text: 'Low effective arterial volume activates the SNS and RAAS (and ADH), which overwhelm natriuretic peptide action', why: 'Correct.' },
        { text: 'BNP directly stimulates ENaC', why: 'It inhibits Na⁺ reabsorption.' },
        { text: 'Natriuretic peptides constrict the afferent arteriole', why: 'They dilate it.' },
        { text: 'The atria stop sensing stretch', why: 'They sense it; BNP is high.' },
        { text: 'Aldosterone receptors are absent in heart failure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'HF: "underfilled" arterial circuit → neurohormonal Na⁺ retention. ARNI (sacubitril/valsartan) boosts natriuretic peptides and blocks Ang II.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 70-year-old woman with heart failure has bilateral leg edema and mild dyspnea; she is on furosemide. An osteopathic consult is requested. Which plan is most appropriate?',
      choices: [
        { text: 'Gentle lymphatic techniques (thoracic inlet release, diaphragm doming, gentle pedal pump) and rib raising, as adjuncts to diuresis, avoiding aggressive pumps if decompensated', why: 'Correct.' },
        { text: 'Vigorous thoracic pump for 20 minutes to mobilize all edema fluid at once', why: 'Risks fluid overload in HF.' },
        { text: 'HVLA to T10–L1 to stop sympathetic outflow completely', why: 'Inappropriate goal and technique.' },
        { text: 'Stop furosemide and use OMT alone', why: 'OMT is adjunctive.' },
        { text: 'No OMT is ever indicated in heart failure', why: 'Gentle techniques are acceptable when stable.' },
      ],
      answer: 0,
      explanation: 'Lymphatic OMT: open the thoracic inlet first, then the diaphragm, then pumps; be gentle in HF.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
