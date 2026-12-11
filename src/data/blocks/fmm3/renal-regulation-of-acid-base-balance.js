// Source: FMM3/Physiology_export (1).zip › PHY#39 - Renal regulation of acid-base balance Fall 2026.pptx — Fruzsina K. Johnson, MD (48 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const nhSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ammonium excretion and new bicarbonate. In the proximal tubule, glutamine is taken up and metabolized by glutaminase and glutamate dehydrogenase to two ammonium ions and alpha-ketoglutarate, which yields two new bicarbonate ions returned to blood. Ammonium is secreted into the lumen via the sodium-hydrogen exchanger (NH4 substituting for H). In the thick ascending limb, NH4 is reabsorbed via NKCC2 (substituting for K), accumulating in the medullary interstitium. In the collecting duct, NH3 diffuses (via Rh glycoproteins) into the lumen where alpha-intercalated cells secrete H+ via H-ATPase and H/K-ATPase; NH3 plus H+ forms NH4+, which is trapped and excreted (diffusion trapping). Hyperkalemia suppresses ammoniagenesis; acidosis and hypokalemia stimulate it. Net acid excretion equals titratable acid plus NH4+ minus HCO3- excreted; about one-third titratable acid, two-thirds ammonium.">
<style>.nh-t{fill:var(--ink);font-size:13px;font-weight:700}.nh-h{fill:var(--ink);font-size:11.5px;font-weight:700}.nh-v{fill:var(--ink);font-size:10.5px}.nh-s{fill:var(--muted);font-size:10px}</style>
<defs><marker id="nh-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<text class="nh-t" x="340" y="18" text-anchor="middle">NH₄⁺ excretion makes "new" HCO₃⁻</text>
<rect x="20" y="36" width="200" height="196" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="nh-h" x="120" y="54" text-anchor="middle">Proximal tubule</text>
<rect x="240" y="36" width="200" height="196" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="nh-h" x="340" y="54" text-anchor="middle">Thick ascending limb</text>
<rect x="460" y="36" width="200" height="196" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="nh-h" x="560" y="54" text-anchor="middle">Collecting duct (α-IC)</text>
<text class="nh-v" x="30" y="76" text-anchor="start">Glutamine (from blood)</text>
<line x1="80" y1="82" x2="80" y2="100" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<text class="nh-v" x="30" y="114" text-anchor="start">glutaminase → glutamate + NH₄⁺</text>
<text class="nh-v" x="30" y="130" text-anchor="start">GDH → α-KG + NH₄⁺</text>
<line x1="80" y1="136" x2="80" y2="154" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<text class="nh-h" x="30" y="168" text-anchor="start" style="fill:var(--c1)">2 NH₄⁺ → lumen (NHE3)</text>
<text class="nh-h" x="30" y="184" text-anchor="start" style="fill:var(--c3)">α-KG → 2 new HCO₃⁻ → blood</text>
<text class="nh-s" x="30" y="206" text-anchor="start">↑ by acidosis, hypokalemia</text>
<text class="nh-s" x="30" y="220" text-anchor="start">↓ by hyperkalemia (type 4 RTA)</text>
<text class="nh-v" x="250" y="80" text-anchor="start">NH₄⁺ rides NKCC2</text>
<text class="nh-s" x="250" y="96" text-anchor="start">(in place of K⁺)</text>
<line x1="340" y1="104" x2="340" y2="136" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<text class="nh-v" x="250" y="152" text-anchor="start">NH₄⁺/NH₃ piles up in</text>
<text class="nh-v" x="250" y="168" text-anchor="start">medullary interstitium</text>
<text class="nh-s" x="250" y="196" text-anchor="start">Countercurrent concentrates</text>
<text class="nh-s" x="250" y="210" text-anchor="start">NH₃ next to the CD</text>
<text class="nh-v" x="470" y="80" text-anchor="start">NH₃ diffuses into lumen (Rhcg)</text>
<text class="nh-v" x="470" y="104" text-anchor="start">H⁺-ATPase / H⁺-K⁺-ATPase</text>
<text class="nh-s" x="470" y="120" text-anchor="start">secrete H⁺ (↑ aldosterone)</text>
<line x1="560" y1="126" x2="560" y2="144" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<text class="nh-h" x="470" y="160" text-anchor="start" style="fill:var(--c1)">NH₃ + H⁺ → NH₄⁺ (trapped)</text>
<text class="nh-v" x="470" y="180" text-anchor="start">HCO₃⁻ from CO₂ + H₂O →</text>
<text class="nh-h" x="470" y="196" text-anchor="start" style="fill:var(--c3)">blood via AE1 = new HCO₃⁻</text>
<text class="nh-s" x="470" y="218" text-anchor="start">Min urine pH ≈ 4.4–4.5</text>
<line x1="220" y1="168" x2="240" y2="168" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<line x1="440" y1="160" x2="460" y2="160" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#nh-ar)"/>
<rect x="20" y="244" width="640" height="76" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nh-h" x="32" y="264" text-anchor="start">NAE = (U_NH₄ × V̇) + (U_TA × V̇) − (U_HCO₃ × V̇)     ≈ 2/3 NH₄⁺ + 1/3 titratable acid (H₂PO₄⁻)</text>
<text class="nh-v" x="32" y="284" text-anchor="start">Every H⁺ excreted as NH₄⁺ or titratable acid adds one new HCO₃⁻ to blood. Bicarbonate reabsorption (PT 80%)</text>
<text class="nh-v" x="32" y="300" text-anchor="start">secretes H⁺ too, but that only reclaims filtered HCO₃⁻: no net acid excretion.</text>
<text class="nh-s" x="32" y="314" text-anchor="start">Only NH₄⁺ excretion can rise several-fold in chronic acidosis; phosphate supply limits titratable acid.</text>
</svg>
`

export default {
  summary: [
    'Normal pH is **7.35–7.45** ([H⁺] 45–35 nmol/L). **CO₂/HCO₃⁻** is the main ECF buffer: **pH = 6.1 + log([HCO₃⁻] / 0.03 × PCO₂)**. The **lungs** excrete volatile acid (CO₂, ~15,000 mmol/day). The **kidney** is the **only** route for **non-volatile acid** (~70 mmol/day; ~1 mEq/kg/day).',
    'The kidney has **three jobs**: (1) **reabsorb ~100% of filtered HCO₃⁻** (~4320 mEq/day; PT 80%, TAL 10%, DT 6%, CCD 4%). This involves H⁺ secretion but **no net acid excretion**. (2) **Excrete the non-volatile acid load**. (3) Make **"new" HCO₃⁻** for every H⁺ excreted.',
    '**Net acid excretion (NAE) = U_NH₄V̇ + U_TA V̇ − U_HCO₃V̇**. About **2/3 is NH₄⁺** (from **glutamine** in the PT; ammoniagenesis rises in acidosis and is **suppressed by hyperkalemia**). About **1/3 is titratable acid**, mainly H₂PO₄⁻. Minimum urine pH is ~**4.4–4.5**.',
    'Key transporters: **PT**: apical **NHE3** (~2/3) + **H⁺-ATPase**, basolateral **NBCe1**, carbonic anhydrase (**acetazolamide**). **α-intercalated cells**: apical **H⁺-ATPase** and **H⁺/K⁺-ATPase**, basolateral **AE1**, stimulated by **aldosterone**. **β-intercalated cells**: apical **pendrin**, which secretes HCO₃⁻ in alkalosis.',
    'Regulation is mostly **intrinsic** (the tubule senses pH and PCO₂). **Ang II** (PT) and **aldosterone** (α-IC) also drive **contraction alkalosis**. **RTA**: **type 1** (distal; urine pH > 5.5, hypokalemia, stones), **type 2** (proximal; HCO₃⁻ wasting, Fanconi), **type 3** (CA II), **type 4** (hypoaldosteronism; **hyperkalemia**, low NH₄⁺).',
  ],
  sections: [
    {
      id: 'basics',
      title: 'pH, buffers and the acid load',
      nodes: [
        {
          type: 'list',
          items: [
            'ECF pH must stay in a narrow range for enzyme and protein function: **7.35–7.45** (35–45 nmol/L H⁺). Below 7.35 is **acidemia**; above 7.45 is **alkalemia**. The range compatible with life is about **6.8–7.8**.',
            '**Buffers:** **HCO₃⁻/CO₂**, the primary ECF buffer; **phosphate** (HPO₄²⁻/H₂PO₄⁻), important in ICF and urine; **NH₃/NH₄⁺**, important in urine; and **proteins**, including hemoglobin in RBCs.',
            'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. The hydration step is slow unless catalyzed by **carbonic anhydrase**, which tubular cells have **intracellularly and on the apical membrane**.',
            'Dissolved CO₂ follows **Henry’s law**: 0.03 mM/mm Hg × 40 mm Hg = 1.2 mM. Normal: pH = 6.1 + log(24 / 1.2) = 6.1 + log 20 = **7.40**.',
          ],
        },
        { type: 'slide', n: 6, caption: 'Important buffer systems: NH₄⁺/NH₃ (urine), CO₂/HCO₃⁻ (primary ECF buffer), H₂PO₄⁻/HPO₄²⁻ (ICF and urine), and proteins (cells, including RBCs).', identify: ['NH₄⁺ ⇌ NH₃ + H⁺', 'H₂CO₃ ⇌ HCO₃⁻ + H⁺', 'H₂PO₄⁻ ⇌ HPO₄²⁻ + H⁺'] },
        { type: 'slide', n: 7, caption: 'The CO₂/HCO₃⁻ pair: CO₂ dissolves per Henry’s law (0.03 mM/mm Hg), is hydrated (catalyzed by carbonic anhydrase) to H₂CO₃, which dissociates to H⁺ + HCO₃⁻.', identify: ['Dissolved CO₂', 'Carbonic anhydrase', 'H₂CO₃ dissociation'] },
        {
          type: 'table',
          title: 'Primary disturbances and compensation (BRS Table 5.8)',
          head: ['Disorder', 'Primary change', 'pH', 'Compensation'],
          rows: [
            ['**Metabolic acidosis**', '**↓ HCO₃⁻**', '↓', 'Hyperventilation (↓ PCO₂). **Winters**: expected PCO₂ = 1.5[HCO₃⁻] + 8 ± 2 (beyond lecture)'],
            ['**Metabolic alkalosis**', '**↑ HCO₃⁻**', '↑', 'Hypoventilation (↑ PCO₂)'],
            ['**Respiratory acidosis**', '**↑ PCO₂**', '↓', 'Renal: ↑ H⁺ excretion, ↑ HCO₃⁻ reabsorption (takes days)'],
            ['**Respiratory alkalosis**', '**↓ PCO₂**', '↑', 'Renal: ↓ H⁺ excretion, ↓ HCO₃⁻ reabsorption'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Acid–base disorders and compensation (BRS Table 5.8): the kidney compensates for respiratory disorders by changing H⁺ excretion and HCO₃⁻ reabsorption.', identify: ['Metabolic acidosis', 'Metabolic alkalosis', 'Respiratory acidosis', 'Respiratory alkalosis', 'Compensation column'] },
        {
          type: 'list',
          title: 'The acid load',
          items: [
            '**Volatile acid (CO₂)**: about **15,000 mmol/day** from metabolism, buffered by **hemoglobin** and **exhaled**.',
            '**Non-volatile acids** (sulfuric from methionine/cysteine, phosphoric, lactate, ketoacids, diet), plus **HCO₃⁻ lost in feces** (~10 mmol/day): about **70 mmol/day** in total (~1 mEq/kg/day).',
            'Non-volatile acid is first **buffered by HCO₃⁻**. The kidney must then **excrete the H⁺** and **regenerate the HCO₃⁻** consumed.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Handling the acid load: CO₂ buffered by hemoglobin and exhaled; non-volatile acid buffered by HCO₃⁻ and excreted by the kidney, which must also replenish HCO₃⁻.', identify: ['CO₂ → lungs', 'Non-volatile acid → kidney', 'HCO₃⁻ replenished by kidney'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two small slide fixes',
          text: 'Slide 11 lists non-volatile acid generation as "~20 **mmol/l**"; it means **mmol/day**. Slide 7 calls CO₂ "a volatile acid". Strictly, CO₂ is the acid **anhydride**; it becomes an acid (H₂CO₃) after hydration. The shorthand is standard.',
        },
      ],
    },
    {
      id: 'kidney-roles',
      title: 'What the kidney does',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Excrete non-volatile acid** (renal net acid excretion = net endogenous acid production). **The kidney is the only organ that can do this.**',
            '**Recover essentially all (99.9%) of filtered HCO₃⁻.**',
            '**Replenish the HCO₃⁻** lost in buffering non-volatile acid by generating **"new" HCO₃⁻**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'The kidney’s three roles: excrete non-volatile acid (RNAE), reclaim filtered HCO₃⁻, and generate new HCO₃⁻ to replace what buffering consumed.', identify: ['Lungs: CO₂', 'Kidney: RNAE', 'Filtered HCO₃⁻ reclaimed', 'New HCO₃⁻'] },
        {
          type: 'p',
          text: 'The kidney can therefore **cause** acid–base disorders (usually metabolic acidosis, the **renal tubular acidoses**). It can also **compensate** for respiratory and non-renal metabolic disorders. In acidosis it raises H⁺ secretion and HCO₃⁻ reabsorption and generation. In alkalosis it lowers them and can even **secrete HCO₃⁻** (β-intercalated cells).',
        },
        { type: 'slide', n: 16, caption: 'Causes of acid–base disorders (BRS Table 5.9): metabolic (lactic, ketoacidosis), intrinsic renal (CKD, RTA), ingestion (salicylate, methanol, ethylene glycol), GI (diarrhea, vomiting), and renal responses to extrarenal causes.', identify: ['Metabolic', 'Intrinsic renal (RTA)', 'Ingestion', 'Gastrointestinal'] },
      ],
    },
    {
      id: 'hco3-reabsorption',
      title: 'Reabsorption of filtered HCO₃⁻',
      nodes: [
        {
          type: 'list',
          items: [
            'Filtered load: 24 mEq/L × 180 L/day ≈ **4320 mEq/day**. Normally **99.9%** is reabsorbed.',
            'By segment: **PT 80%**, **TAL 10%**, **distal tubule 6%**, **CCD 4%**.',
            'This pathway does **not** result in net acid excretion: the secreted H⁺ just combines with filtered HCO₃⁻ to make CO₂ + H₂O. But because of the **sheer amount** filtered, it is the **largest contributor** to acid–base balance.',
          ],
        },
        { type: 'slide', n: 32, caption: 'HCO₃⁻ reabsorption by segment: PT 80%, TAL 10%, DT 6%, CCD 4%; ~0% excreted.', identify: ['PT 80%', 'TAL 10%', 'DCT 6%', 'CCD 4%'] },
        { type: 'slide', n: 33, caption: 'PT HCO₃⁻ reabsorption: intracellular CA makes H⁺ + HCO₃⁻; H⁺ leaves via NHE3 and titrates filtered HCO₃⁻; brush-border CA (blocked by acetazolamide) splits H₂CO₃ to CO₂ + H₂O, which re-enter the cell. Net: filtered HCO₃⁻ reclaimed, no net H⁺ excreted.', identify: ['NHE3', 'Luminal CA (acetazolamide)', 'Intracellular CA', 'Basolateral HCO₃⁻ exit'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Proximal RTA is usually not "severe"',
          text: 'Slides 32 and 46 say defective HCO₃⁻ reabsorption causes "**severe** metabolic acidosis". In **type 2 (proximal) RTA**, HCO₃⁻ wasting continues only until serum HCO₃⁻ falls to the new, lower **reabsorptive threshold**. Then the filtered load is fully reabsorbed again, and serum HCO₃⁻ **stabilizes around 12–20 mEq/L**. Distal acidification is intact, so **urine pH can fall below 5.5** at steady state. The acidosis is **self-limited and moderate**. It is hard to treat, because alkali given to raise HCO₃⁻ is promptly lost in the urine (large doses plus K⁺ needed). **Type 1 (distal)** RTA is the one where acid accumulates relentlessly.',
        },
      ],
    },
    {
      id: 'nae',
      title: 'Net acid excretion: titratable acid and ammonium',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why urine needs buffers',
          text: 'The minimum urine pH is about **4.4–4.5**. At that pH, **free H⁺ is only ~0.04 mmol/L**, so excreting 70 mmol/day as free H⁺ would need over 1,000 L of urine. The kidney therefore **excretes H⁺ bound to buffers**: **phosphate** (titratable acid) and **ammonia** (NH₄⁺). Every H⁺ secreted onto a buffer other than filtered HCO₃⁻ means the cell has made one **new HCO₃⁻** and sent it to the blood.',
        },
        {
          type: 'table',
          title: 'The two forms of acid excretion',
          head: ['', 'Titratable acid (TA)', 'Ammonium (NH₄⁺)'],
          rows: [
            ['Share of NAE', '**~33%**', '**~67%** (slide 27 says ~60%)'],
            ['Buffer', 'Filtered **HPO₄²⁻** → H₂PO₄⁻ (also creatinine, urate)', '**NH₃ synthesized in the PT from glutamine** (little is filtered)'],
            ['Why "titratable"', 'Titrating urine back to pH 7.4 recovers it', 'pKa ~9.2, so NH₄⁺ stays protonated at pH 7.4: **not** titratable'],
            ['Limit', 'Fixed by **phosphate filtered** (diet)', '**Adaptable**: ammoniagenesis rises several-fold in chronic acidosis'],
            ['Regulators', 'Urine pH, phosphate load', '↑ acidosis, ↑ **hypokalemia**; ↓ **hyperkalemia**'],
          ],
        },
        { type: 'svg', title: 'Ammoniagenesis to ammonium excretion', svg: nhSvg },
        { type: 'slide', n: 19, caption: 'Net acid excretion: RNAE = (U_NH₄ × V̇) + (U_TA × V̇) − (U_HCO₃ × V̇). NH₄⁺ is not titratable because of its pKa; HCO₃⁻ excretion is normally zero.', identify: ['NH₄⁺ term', 'Titratable acid term', 'HCO₃⁻ term'] },
        { type: 'slide', n: 26, caption: 'Titratable acid: H⁺ (from CO₂ + H₂O in α-intercalated cells) is secreted by H⁺-ATPase and combines with filtered HPO₄²⁻ to form H₂PO₄⁻; the HCO₃⁻ returns to blood as new HCO₃⁻.', identify: ['α-intercalated cell', 'H⁺-ATPase', 'HPO₄²⁻ → H₂PO₄⁻', 'New HCO₃⁻'] },
        { type: 'slide', n: 29, caption: 'Ammoniagenesis in the PT: glutamine → glutamate → α-ketoglutarate releases NH₄⁺ and generates new HCO₃⁻; NH₃ later buffers H⁺ secreted by α-intercalated cells. Hyperkalemia inhibits this (type 4 RTA).', identify: ['Glutamine', 'Glutaminase', 'α-Ketoglutarate', 'NH₄⁺ to lumen', 'New HCO₃⁻'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'How NH₄⁺ really gets from the PT to the urine',
          text: 'Slide 28 says NH₃ "diffuses down its concentration gradient from the cells into the lumen". The actual path is a relay (Costanzo/Boron). **(1)** The PT secretes **NH₄⁺** via **NHE3** (NH₄⁺ substituting for H⁺). **(2)** The **TAL reabsorbs NH₄⁺** via **NKCC2** (substituting for K⁺), concentrating NH₄⁺/NH₃ in the **medullary interstitium**. **(3)** NH₃ crosses into the collecting duct via **Rh glycoproteins (Rhbg/Rhcg)**. **(4)** There it meets H⁺ from α-intercalated cells and is **trapped as NH₄⁺**: "diffusion trapping". If NH₄⁺ took a different route and stayed in the blood, the liver would make urea from it, consuming the HCO₃⁻ gained. **New HCO₃⁻ counts only if the NH₄⁺ is excreted** (beyond lecture).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Urine anion gap: a bedside estimate of NH₄⁺',
          text: '**UAG = (U_Na + U_K) − U_Cl.** NH₄⁺ is excreted with Cl⁻, so high NH₄⁺ excretion makes the UAG **negative**. In **diarrhea** (normal renal response): UAG **negative** ("neGUTive"). In **distal or type 4 RTA** (impaired NH₄⁺ excretion): UAG **positive**. This helps separate GI from renal causes of a **normal anion gap metabolic acidosis** (beyond lecture).',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'NAE sign',
          items: [
            'Normally **positive**: the kidney excretes the daily acid load.',
            '**Increases** in acidosis, mainly through more NH₄⁺.',
            'During **metabolic alkalosis**, HCO₃⁻ excretion (β-intercalated cells) can exceed acid excretion, so **NAE can be negative**.',
          ],
        },
      ],
    },
    {
      id: 'intercalated',
      title: 'Intercalated cells and transporters',
      nodes: [
        {
          type: 'table',
          title: 'α vs β intercalated cells',
          head: ['', 'α-intercalated', 'β-intercalated'],
          rows: [
            ['Abundance', '**More abundant**', 'Far less abundant'],
            ['Secretes', '**H⁺**', '**HCO₃⁻**'],
            ['Apical', '**H⁺-ATPase**, **H⁺/K⁺-ATPase** (also reabsorbs K⁺)', '**Pendrin** (Cl⁻/HCO₃⁻ exchanger)'],
            ['Basolateral', '**AE1** (Cl⁻/HCO₃⁻ exchanger; same gene as RBC band 3)', '**H⁺-ATPase**'],
            ['When active', 'Normally; ↑ in acidosis; **↑ by aldosterone**', 'Mainly in **metabolic alkalosis**'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Distal collecting duct intercalated cells: α (H⁺-ATPase/H⁺-K⁺-ATPase apical, AE1 basolateral) secretes acid; β (pendrin apical, H⁺-ATPase basolateral) secretes HCO₃⁻.', identify: ['α-intercalated cell', 'β-intercalated cell', 'AE1', 'Pendrin'] },
        { type: 'slide', n: 37, caption: 'The big picture of acid–base transporters: PT (NHE3, H⁺-ATPase; NBCe1), TAL (NHE3; NBC1, AE2), distal nephron (H⁺-ATPase, H⁺/K⁺-ATPase; AE1) and β-cells (pendrin).', identify: ['PT: NHE3, NBCe1', 'TAL: NHE3, AE2', 'α-IC: H⁺-ATPase, AE1', 'β-IC: pendrin'] },
        {
          type: 'table',
          title: 'Transporters by segment ("what you need to know", slide 37)',
          head: ['Segment', 'Apical (acid secretion)', 'Basolateral (HCO₃⁻ exit)'],
          rows: [
            ['**Proximal tubule**', '**NHE3** (~67%), **V-type H⁺-ATPase** (~33%)', '**NBCe1** (Na⁺–3HCO₃⁻ cotransporter): most HCO₃⁻'],
            ['**TAL**', 'NHE3, H⁺-ATPase', 'NBC1, **AE2**'],
            ['**Distal nephron (α-IC)**', '**V-type H⁺-ATPase**, **H⁺/K⁺-ATPase** (HKα1, HKα2)', '**AE1**'],
            ['**β-IC** (alkalosis)', '**Pendrin** (HCO₃⁻ secretion)', 'V-type H⁺-ATPase'],
          ],
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Regulation and contraction alkalosis',
      nodes: [
        {
          type: 'list',
          items: [
            'The **primary regulator is systemic acid–base status itself**. Tubular cells sense it directly and respond by **changing the number and activity of transporters**.',
            'Acidosis → more acid secretion and HCO₃⁻ reabsorption. Alkalosis → more β-cell activity and less acid secretion.',
            '**Big picture:** acid–base status is sensed by the **kidney itself**, primarily **not** through hormones or neural reflexes.',
            'Sensors (FYI only): **GPR4** (α-IC; H⁺), **insulin-receptor-related receptor IRR** (β-IC; HCO₃⁻), **soluble adenylyl cyclase** (HCO₃⁻), PT **ErbB1/2** receptor tyrosine kinases (PCO₂ → local Ang II → AT1A), and **Pyk2** (intracellular H⁺).',
          ],
        },
        { type: 'slide', n: 41, caption: 'Factors influencing H⁺ secretion (Netter’s Atlas of Human Physiology Table 21.1): primary (↓ HCO₃⁻/pH, ↑ PCO₂) and secondary (↑ filtered HCO₃⁻, ↓ ECF volume, ↑ Ang II, ↑ aldosterone, hypokalemia); the reverse decreases H⁺ secretion.', identify: ['Acid–base status', 'PCO₂', 'ECF volume (Ang II, aldosterone)', 'K⁺'] },
        { type: 'slide', n: 43, caption: 'Aldosterone in the distal nephron acts on principal cells (Na⁺ reabsorption, K⁺ excretion) and α-intercalated cells (H⁺ excretion, HCO₃⁻ transport).', identify: ['Principal cell', 'α-intercalated cell', 'Aldosterone receptor'] },
        {
          type: 'list',
          title: 'Mechanisms of "contraction alkalosis" (slide 44)',
          items: [
            'ECF volume loss activates the **RAAS**.',
            '**Ang II** stimulates **proximal H⁺ secretion (NHE3) and HCO₃⁻ reabsorption**.',
            '**Aldosterone** stimulates **α-intercalated H⁺ secretion**.',
            'Low ECF volume shifts peritubular Starling forces toward **more proximal reabsorption**, including HCO₃⁻.',
            'The reverse: **ECF expansion** suppresses the RAAS and lowers HCO₃⁻ reabsorption.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why vomiting alkalosis persists (generation vs maintenance)',
          text: 'Vomiting **generates** alkalosis: HCl leaves, and the parietal cell sends one HCO₃⁻ into the blood for every H⁺ lost. Normally the kidney would simply excrete the extra HCO₃⁻. **Three things maintain it.** **Volume depletion** (Ang II and aldosterone push HCO₃⁻ reabsorption and H⁺ secretion). **Cl⁻ depletion** (less Cl⁻ reaches the β-cells, so pendrin cannot exchange it for HCO₃⁻). **Hypokalemia** (stimulates ammoniagenesis and the H⁺/K⁺-ATPase). Giving **normal saline + KCl** removes all three, so the kidney dumps the HCO₃⁻. That is why it is "**saline-responsive**" (**urine Cl⁻ < 20 mEq/L**) (beyond lecture).',
        },
      ],
    },
    {
      id: 'rta',
      title: 'Renal tubular acidosis',
      nodes: [
        {
          type: 'p',
          text: 'In **RTA**, abnormal tubular acid secretion and/or HCO₃⁻ reabsorption or generation causes a **normal anion gap (hyperchloremic) metabolic acidosis**.',
        },
        {
          type: 'table',
          title: 'RTA types (the lecture plus board details)',
          head: ['', 'Type 1: distal', 'Type 2: proximal', 'Type 4: hypoaldosteronism'],
          rows: [
            ['Defect', 'α-IC **H⁺-ATPase** or basolateral **AE1** (or leaky membrane, e.g., amphotericin B)', 'PT **HCO₃⁻ reabsorption** (NBCe1, CA, or global PT failure)', '**Aldosterone** deficiency or resistance → ↓ H⁺ and K⁺ secretion, ↓ ammoniagenesis (hyperkalemia)'],
            ['Serum K⁺', '**Low**', '**Low** (worse with alkali)', '**High**'],
            ['Urine pH', '**> 5.5** always', '**< 5.5** once HCO₃⁻ falls below threshold', '**< 5.5** (can acidify, but little NH₄⁺)'],
            ['Serum HCO₃⁻', 'Can be very low (< 10)', '12–20 (self-limited)', '> 15 (mild)'],
            ['Urine anion gap', 'Positive', 'Variable', 'Positive'],
            ['Signature features', '**Calcium phosphate stones, nephrocalcinosis** (alkaline urine, ↓ citrate); AE1 → **hemolysis/spherocytosis**; H⁺-ATPase mutation → **deafness**', '**Fanconi** (glycosuria, aminoaciduria, phosphaturia → rickets/osteomalacia); NBCe1 → **eye** (band keratopathy, cataract, glaucoma) and **dental** defects', '**Diabetic** nephropathy (hyporeninemic hypoaldosteronism), drugs'],
            ['Causes (beyond lecture)', '**Sjögren**, SLE, RA, **amphotericin B**, **lithium**, ifosfamide, obstruction, sickle cell, hereditary', '**Multiple myeloma**, **lead**, **tenofovir**, ifosfamide, expired tetracycline, Wilson disease, cystinosis, **acetazolamide**', 'Diabetes, **ACE inhibitors/ARBs**, **spironolactone, amiloride, trimethoprim**, **heparin**, NSAIDs, calcineurin inhibitors, adrenal insufficiency'],
            ['Treatment', 'Alkali (bicarbonate/citrate) at modest doses', '**Large** alkali doses + K⁺; thiazide (lowers GFR → raises fractional reabsorption)', 'Fludrocortisone, K⁺ restriction, loop diuretic, stop the offending drugs'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Type 3 RTA',
          text: 'The lecture lists **type 3** as a rare combination of types 1 and 2 due to **carbonic anhydrase II deficiency**. CA II is also needed by **osteoclasts** and in the brain, so the full syndrome is **osteopetrosis + RTA + cerebral calcification** (± intellectual disability). Most modern classifications fold it into the mixed forms (beyond lecture: the syndrome).',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'RTA in one glance',
          text: '**Type 1 = 1 problem distally: can’t get urine pH below 5.5, stones.** **Type 2 = 2 (proximal) Fanconi: urine pH drops eventually, bones.** **Type 4 = 4 (high) K⁺: aldosterone.** Hypokalemia in 1 and 2; hyperkalemia only in 4.',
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
          title: 'Breathing, acid–base and the somatic system (beyond lecture)',
          items: [
            '**Respiratory compensation** depends on intact thoracic mechanics. **Rib, thoracic and diaphragm dysfunction** (e.g., after rib fractures, kyphosis, or in COPD) limits ventilation and can blunt compensation for metabolic acidosis. Rib raising, diaphragm doming and thoracic inlet release support ventilatory mechanics.',
            '**Hyperventilation-related respiratory alkalosis** (anxiety, pain) causes perioral numbness and carpopedal spasm (lower ionized Ca²⁺). Addressing pain and using **diaphragmatic breathing** and relaxation-based OMT can help.',
            '**Renal colic from RTA-related stones** (type 1): T10–L2 facilitation, psoas spasm. OMT only after obstruction and infection are excluded.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'With PCO₂ 40 mm Hg and HCO₃⁻ 24 mEq/L, the Henderson–Hasselbalch equation gives a pH of:',
      choices: [
        { text: '7.10', why: 'Ratio would be 10:1.' },
        { text: '7.40', why: 'Correct. 6.1 + log(24/1.2) = 6.1 + log 20 = 7.40.' },
        { text: '7.60', why: 'Ratio would be ~32:1.' },
        { text: '6.10', why: 'That is the pKa.' },
        { text: '7.20', why: 'Ratio would be ~12.6:1.' },
      ],
      answer: 1,
      explanation: 'pH depends on the HCO₃⁻ : 0.03·PCO₂ ratio (normally 20:1).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which statement about non-volatile acid is correct?',
      choices: [
        { text: 'It is excreted mainly by the lungs', why: 'Lungs excrete CO₂ only.' },
        { text: 'It is excreted only by the kidneys', why: 'Correct.' },
        { text: 'It is ~15,000 mmol/day', why: 'That is CO₂.' },
        { text: 'It is buffered mainly by hemoglobin', why: 'Mainly by HCO₃⁻.' },
        { text: 'It is excreted mainly in feces', why: 'No.' },
      ],
      answer: 1,
      explanation: '~70 mmol/day (~1 mEq/kg/day) excreted by the kidney.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Reabsorption of filtered HCO₃⁻ in the proximal tubule:',
      choices: [
        { text: 'Results in net acid excretion', why: 'The secreted H⁺ is consumed by filtered HCO₃⁻.' },
        { text: 'Requires H⁺ secretion but produces no net acid excretion', why: 'Correct.' },
        { text: 'Uses AE1 apically', why: 'AE1 is basolateral in α-IC.' },
        { text: 'Accounts for 10% of HCO₃⁻ reabsorption', why: 'PT does ~80%.' },
        { text: 'Is independent of carbonic anhydrase', why: 'CA is essential.' },
      ],
      answer: 1,
      explanation: 'HCO₃⁻ reclamation ≠ acid excretion.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which accounts for the largest portion of net acid excretion?',
      choices: [
        { text: 'Free H⁺', why: 'Negligible even at pH 4.5.' },
        { text: 'Titratable acid (H₂PO₄⁻)', why: 'About 1/3.' },
        { text: 'NH₄⁺', why: 'Correct. About 2/3.' },
        { text: 'HCO₃⁻ excretion', why: 'Subtracts from NAE.' },
        { text: 'Urea', why: 'Not an acid excretion form.' },
      ],
      answer: 2,
      explanation: 'NAE = NH₄⁺ + TA − HCO₃⁻.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'NH₄⁺ is not measured as titratable acid because:',
      choices: [
        { text: 'It is not excreted', why: 'It is the main form.' },
        { text: 'Its pKa (~9.2) is far above 7.4, so it stays protonated when urine is titrated to 7.4', why: 'Correct.' },
        { text: 'It is bound to albumin', why: 'No.' },
        { text: 'It is converted to urea in the urine', why: 'No.' },
        { text: 'It is a base', why: 'NH₃ is the base; NH₄⁺ is the acid.' },
      ],
      answer: 1,
      explanation: 'Titration back to 7.4 only recovers buffers with a pKa near urine pH (phosphate, pKa 6.8).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Renal ammoniagenesis from glutamine occurs mainly in the:',
      choices: [
        { text: 'Proximal tubule', why: 'Correct.' },
        { text: 'Thick ascending limb', why: 'The TAL reabsorbs NH₄⁺.' },
        { text: 'α-intercalated cells', why: 'They secrete H⁺ that traps NH₃.' },
        { text: 'Glomerulus', why: 'No.' },
        { text: 'Liver', why: 'The liver makes urea from NH₄⁺.' },
      ],
      answer: 0,
      explanation: 'Glutaminase/GDH → 2 NH₄⁺ + α-KG → 2 new HCO₃⁻.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Hyperkalemia affects renal acid excretion by:',
      choices: [
        { text: 'Stimulating ammoniagenesis', why: 'Hypokalemia stimulates it.' },
        { text: 'Suppressing proximal ammoniagenesis, reducing NH₄⁺ excretion', why: 'Correct. Contributes to type 4 RTA.' },
        { text: 'Increasing pendrin', why: 'No.' },
        { text: 'Increasing titratable acid', why: 'No.' },
        { text: 'No effect', why: 'It has an effect.' },
      ],
      answer: 1,
      explanation: 'K⁺ and H⁺ handling are linked; hyperkalemia → acidosis.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'β-intercalated cells secrete HCO₃⁻ through apical:',
      choices: [
        { text: 'AE1', why: 'Basolateral in α-cells.' },
        { text: 'Pendrin', why: 'Correct.' },
        { text: 'NHE3', why: 'PT/TAL H⁺ secretion.' },
        { text: 'NBCe1', why: 'Basolateral PT.' },
        { text: 'H⁺-ATPase', why: 'Basolateral in β-cells.' },
      ],
      answer: 1,
      explanation: 'Pendrin needs luminal Cl⁻: Cl⁻ depletion maintains metabolic alkalosis.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which mechanism maintains contraction alkalosis?',
      choices: [
        { text: 'Ang II increasing proximal HCO₃⁻ reabsorption and aldosterone increasing distal H⁺ secretion', why: 'Correct.' },
        { text: 'ANP increasing HCO₃⁻ reabsorption', why: 'ANP is low.' },
        { text: 'Increased pendrin activity', why: 'That would correct alkalosis.' },
        { text: 'Hyperkalemia', why: 'Contraction alkalosis is usually hypokalemic.' },
        { text: 'Increased GFR', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Volume depletion → RAAS → HCO₃⁻ retained.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A urine pH that cannot be lowered below 5.5 despite systemic acidosis suggests:',
      choices: [
        { text: 'Type 1 (distal) RTA', why: 'Correct.' },
        { text: 'Type 2 RTA at steady state', why: 'Can acidify once below threshold.' },
        { text: 'Type 4 RTA', why: 'Urine pH < 5.5.' },
        { text: 'Diarrhea', why: 'Urine is appropriately acidic.' },
        { text: 'Ketoacidosis', why: 'Kidney acidifies normally.' },
      ],
      answer: 0,
      explanation: 'Distal H⁺ secretion failure → urine stays alkaline.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The minimum urine pH achievable by the human kidney is about:',
      choices: [
        { text: '2.0', why: 'Gastric, not urinary.' },
        { text: '4.4–4.5', why: 'Correct.' },
        { text: '6.1', why: 'pKa of HCO₃⁻.' },
        { text: '7.0', why: 'Too high.' },
        { text: '5.5', why: 'That is the RTA cutoff.' },
      ],
      answer: 1,
      explanation: 'The H⁺-ATPase can pump against a ~1000-fold gradient; free H⁺ excretion stays trivial.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Acid–base regulation of renal acid secretion is primarily:',
      choices: [
        { text: 'Neural, via renal sympathetic reflexes', why: 'Not primary.' },
        { text: 'Intrinsic to tubular cells sensing pH, PCO₂ and HCO₃⁻', why: 'Correct.' },
        { text: 'Controlled by ADH', why: 'No.' },
        { text: 'Controlled by insulin', why: 'No.' },
        { text: 'Controlled by PTH', why: 'Minor.' },
      ],
      answer: 1,
      explanation: 'Aldosterone and Ang II modify it, but systemic acid–base status is the main driver.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 45-year-old woman with dry eyes and dry mouth has recurrent kidney stones. Labs: Na⁺ 139, Cl⁻ 113, HCO₃⁻ 14, K⁺ 2.9; urine pH 6.6; urine anion gap +18. Diagnosis?',
      choices: [
        { text: 'Type 1 (distal) RTA associated with Sjögren syndrome', why: 'Correct.' },
        { text: 'Type 2 RTA from multiple myeloma', why: 'Urine pH would eventually fall below 5.5; no Fanconi features.' },
        { text: 'Type 4 RTA', why: 'Would be hyperkalemic.' },
        { text: 'Diarrhea', why: 'UAG would be negative.' },
        { text: 'Lactic acidosis', why: 'Anion gap 12 is normal.' },
      ],
      answer: 0,
      explanation: 'Normal-gap acidosis + hypokalemia + alkaline urine + stones + positive UAG = distal RTA.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 66-year-old man with type 2 diabetes and CKD 3 on lisinopril has HCO₃⁻ 18, Cl⁻ 110, K⁺ 5.9, urine pH 5.2 and low renin and aldosterone. Which RTA, and what is the key mechanism?',
      choices: [
        { text: 'Type 4: hypoaldosteronism → ↓ K⁺ and H⁺ secretion; hyperkalemia suppresses ammoniagenesis', why: 'Correct.' },
        { text: 'Type 1: defective H⁺-ATPase', why: 'Hypokalemic, urine pH > 5.5.' },
        { text: 'Type 2: proximal HCO₃⁻ wasting', why: 'Hypokalemic.' },
        { text: 'Type 3: CA II deficiency', why: 'Congenital.' },
        { text: 'Contraction alkalosis', why: 'He is acidotic.' },
      ],
      answer: 0,
      explanation: 'Hyporeninemic hypoaldosteronism in diabetes, worsened by ACE inhibitors.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 68-year-old man with anemia, back pain and hypercalcemia has normoglycemic glycosuria, aminoaciduria, phosphaturia and HCO₃⁻ 16. Urine pH is 5.3 at steady state. Mechanism?',
      choices: [
        { text: 'Light chains injure the PT (Fanconi), lowering the HCO₃⁻ reabsorptive threshold: type 2 RTA', why: 'Correct.' },
        { text: 'Distal H⁺-ATPase failure', why: 'Urine pH would stay > 5.5.' },
        { text: 'Hypoaldosteronism', why: 'K⁺ would be high.' },
        { text: 'Diarrhea', why: 'No.' },
        { text: 'Ketoacidosis', why: 'No high anion gap.' },
      ],
      answer: 0,
      explanation: 'Multiple myeloma → Fanconi → proximal RTA (self-limited acidosis, urine pH < 5.5 at steady state).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 24-year-old woman with bulimia has HCO₃⁻ 38, Cl⁻ 88, K⁺ 2.8 and urine Cl⁻ 6 mEq/L. Why does her alkalosis persist, and what corrects it?',
      choices: [
        { text: 'Volume and Cl⁻ depletion plus hypokalemia maintain HCO₃⁻ reabsorption; correct with IV normal saline and KCl', why: 'Correct.' },
        { text: 'Primary hyperaldosteronism; give spironolactone', why: 'Urine Cl⁻ would be > 20; volume-expanded.' },
        { text: 'Respiratory alkalosis; give a paper bag', why: 'The primary change is metabolic.' },
        { text: 'Type 2 RTA; give bicarbonate', why: 'She is alkalotic.' },
        { text: 'Bartter syndrome; give indomethacin', why: 'Urine Cl⁻ would be high.' },
      ],
      answer: 0,
      explanation: 'Saline-responsive (urine Cl⁻ < 20) vs saline-resistant (> 20: hyperaldosteronism, Bartter/Gitelman, current diuretics).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 40-year-old man has 10 days of profuse watery diarrhea. HCO₃⁻ 15, Cl⁻ 116, K⁺ 3.0; urine anion gap −25. Which statement is correct?',
      choices: [
        { text: 'The kidney is responding appropriately with high NH₄⁺ excretion', why: 'Correct. Negative UAG = NH₄Cl excretion.' },
        { text: 'This is distal RTA', why: 'UAG would be positive.' },
        { text: 'This is type 4 RTA', why: 'Hypokalemia, negative UAG.' },
        { text: 'The anion gap is high', why: 'Normal-gap acidosis.' },
        { text: 'NAE is reduced', why: 'NAE is increased.' },
      ],
      answer: 0,
      explanation: 'GI HCO₃⁻ loss → normal-gap acidosis; healthy kidneys raise NH₄⁺ excretion ("neGUTive").',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 70-year-old woman with COPD has chronic hypercapnia (PaCO₂ 62). Her HCO₃⁻ is 34 and pH 7.36. Which renal change produced the HCO₃⁻ rise?',
      choices: [
        { text: 'Increased H⁺ secretion and NH₄⁺ excretion, generating new HCO₃⁻ (renal compensation over days)', why: 'Correct.' },
        { text: 'Pendrin activation', why: 'That lowers HCO₃⁻.' },
        { text: 'Hyperkalemia', why: 'No.' },
        { text: 'Decreased PT H⁺ secretion', why: 'Increased.' },
        { text: 'Increased HCO₃⁻ excretion', why: 'Decreased.' },
      ],
      answer: 0,
      explanation: 'Chronic respiratory acidosis: HCO₃⁻ rises about 3.5–4 mEq/L per 10 mm Hg PCO₂ (beyond lecture).',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 32-year-old woman is treated with amphotericin B for cryptococcal meningitis. She develops HCO₃⁻ 17, K⁺ 2.7 and urine pH 6.4. Mechanism?',
      choices: [
        { text: 'Amphotericin B makes the collecting duct membrane leaky, so secreted H⁺ back-diffuses: distal RTA', why: 'Correct.' },
        { text: 'Amphotericin B blocks carbonic anhydrase', why: 'No.' },
        { text: 'Amphotericin B causes hypoaldosteronism', why: 'It causes hypokalemia, not hyperkalemia.' },
        { text: 'Amphotericin B causes Fanconi syndrome', why: 'Not its classic effect.' },
        { text: 'Lactic acidosis', why: 'Normal gap.' },
      ],
      answer: 0,
      explanation: 'Amphotericin B: distal RTA + K⁺ and Mg²⁺ wasting.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 72-year-old woman with severe kyphosis and chronic rib restriction develops diabetic ketoacidosis. Her PaCO₂ is higher than predicted by the Winters formula. Which adjunct consideration is most relevant from an osteopathic standpoint once she is stabilized?',
      choices: [
        { text: 'Thoracic cage restriction can limit respiratory compensation; rib raising and diaphragm techniques may support ventilatory mechanics', why: 'Correct.' },
        { text: 'HVLA to correct kyphosis immediately during DKA', why: 'Inappropriate in an acutely ill, likely osteoporotic patient.' },
        { text: 'No relationship exists between thoracic mechanics and compensation', why: 'Ventilatory mechanics matter.' },
        { text: 'Lumbar techniques will correct ketoacidosis', why: 'No.' },
        { text: 'Lymphatic pump to remove ketones', why: 'Not a mechanism.' },
      ],
      answer: 0,
      explanation: 'A concurrent respiratory acidosis (inadequate compensation) can come from mechanical restriction; treat DKA first, then support mechanics.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
