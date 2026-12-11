// Source: FMM3/Physiology_export (1).zip › L#36- Control of extracellular osmolarity.pptx — Robert A. Johnson, PhD (47 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const fwSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tubular fluid osmolality along the nephron in high and low vasopressin states. Proximal tubule: about 300 mOsm/kg, iso-osmotic, in both. Thin descending limb: rises to about 1200 at the bend of a long loop (less in water diuresis because the gradient is smaller, about 600). Thick ascending limb: falls to about 100. Early distal tubule: about 100 or lower in both states. With high ADH, water leaves the cortical collecting duct until fluid equals cortical interstitium (about 300), then the medullary collecting duct concentrates urine up to about 1200. With low ADH, the collecting duct stays water-impermeable and keeps reabsorbing solute, so urine falls to about 50 to 100. Free water clearance equals urine flow minus osmolar clearance: negative when urine is concentrated, positive when dilute, zero when isosmotic.">
<style>.fw-t{fill:var(--ink);font-size:13px;font-weight:700}.fw-h{fill:var(--ink);font-size:11px;font-weight:700}.fw-v{fill:var(--ink);font-size:10.5px}.fw-s{fill:var(--muted);font-size:10px}</style>
<text class="fw-t" x="340" y="18" text-anchor="middle">Tubular fluid osmolality along the nephron</text>
<line x1="70" y1="250" x2="490" y2="250" stroke="var(--ink)"/><line x1="70" y1="250" x2="70" y2="50" stroke="var(--ink)"/>
<text class="fw-s" x="64" y="254.0" text-anchor="end">0</text>
<text class="fw-s" x="64" y="207.8" text-anchor="end">300</text>
<line x1="70" y1="203.8" x2="490" y2="203.8" stroke="var(--line)" stroke-dasharray="2 4"/>
<text class="fw-s" x="64" y="161.7" text-anchor="end">600</text>
<line x1="70" y1="157.7" x2="490" y2="157.7" stroke="var(--line)" stroke-dasharray="2 4"/>
<text class="fw-s" x="64" y="115.5" text-anchor="end">900</text>
<line x1="70" y1="111.5" x2="490" y2="111.5" stroke="var(--line)" stroke-dasharray="2 4"/>
<text class="fw-s" x="64" y="69.4" text-anchor="end">1200</text>
<line x1="70" y1="65.4" x2="490" y2="65.4" stroke="var(--line)" stroke-dasharray="2 4"/>
<text class="fw-s" x="70.0" y="266" text-anchor="middle">PT</text>
<text class="fw-s" x="154.0" y="266" text-anchor="middle">Desc. limb</text>
<text class="fw-s" x="238.0" y="266" text-anchor="middle">TAL</text>
<text class="fw-s" x="322.0" y="266" text-anchor="middle">Early DCT</text>
<text class="fw-s" x="406.0" y="266" text-anchor="middle">CCD</text>
<text class="fw-s" x="490.0" y="266" text-anchor="middle">MCD → urine</text>
<text class="fw-v" x="24" y="150.0" text-anchor="middle" style="writing-mode:vertical-rl">mOsm/kg</text>
<polyline points="70.0,203.8 154.0,65.4 238.0,234.6 322.0,234.6 406.0,203.8 490.0,65.4" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<circle cx="70.0" cy="203.8" r="4" fill="var(--c1)"/>
<circle cx="154.0" cy="65.4" r="4" fill="var(--c1)"/>
<circle cx="238.0" cy="234.6" r="4" fill="var(--c1)"/>
<circle cx="322.0" cy="234.6" r="4" fill="var(--c1)"/>
<circle cx="406.0" cy="203.8" r="4" fill="var(--c1)"/>
<circle cx="490.0" cy="65.4" r="4" fill="var(--c1)"/>
<polyline points="70.0,203.8 154.0,157.7 238.0,234.6 322.0,236.2 406.0,239.2 490.0,242.3" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<circle cx="70.0" cy="203.8" r="4" fill="var(--c2)"/>
<circle cx="154.0" cy="157.7" r="4" fill="var(--c2)"/>
<circle cx="238.0" cy="234.6" r="4" fill="var(--c2)"/>
<circle cx="322.0" cy="236.2" r="4" fill="var(--c2)"/>
<circle cx="406.0" cy="239.2" r="4" fill="var(--c2)"/>
<circle cx="490.0" cy="242.3" r="4" fill="var(--c2)"/>
<text class="fw-h" x="482.0" y="57.4" text-anchor="end" style="fill:var(--c1)">≈1200</text>
<text class="fw-h" x="482.0" y="234.3" text-anchor="end" style="fill:var(--c2)">≈50</text>
<line x1="512" y1="54" x2="534" y2="54" stroke="var(--c1)" stroke-width="3"/>
<text class="fw-h" x="540" y="58" text-anchor="start">High ADH (antidiuresis)</text>
<text class="fw-s" x="540" y="72" text-anchor="start">CD water-permeable</text>
<line x1="512" y1="94" x2="534" y2="94" stroke="var(--c2)" stroke-width="3"/>
<text class="fw-h" x="540" y="98" text-anchor="start">Low ADH (water diuresis)</text>
<text class="fw-s" x="540" y="112" text-anchor="start">CD water-impermeable</text>
<rect x="506" y="130" width="166" height="118" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fw-v" x="514" y="148" text-anchor="start">TAL + early DCT always</text>
<text class="fw-v" x="514" y="162" text-anchor="start">dilute (~100): only the</text>
<text class="fw-v" x="514" y="176" text-anchor="start">collecting duct changes</text>
<text class="fw-v" x="514" y="190" text-anchor="start">with ADH.</text>
<text class="fw-s" x="514" y="212" text-anchor="start">PT is iso-osmotic in</text>
<text class="fw-s" x="514" y="226" text-anchor="start">every state.</text>
<rect x="20" y="278" width="640" height="54" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fw-h" x="32" y="296" text-anchor="start">C_osm = (U_osm × V̇) / P_osm    ·    C_H₂O = V̇ − C_osm</text>
<text class="fw-v" x="32" y="314" text-anchor="start">C_H₂O &lt; 0 → concentrated urine, free water retained (ADH, SIADH).  C_H₂O > 0 → dilute urine (no ADH, DI).</text>
<text class="fw-v" x="32" y="328" text-anchor="start">C_H₂O ≈ 0 → isosmotic urine (loop diuretics, osmotic diuresis).</text>
</svg>
`

export default {
  summary: [
    '**Free water clearance**: **C_H₂O = V̇ − C_osm**, where **C_osm = U_osm × V̇ / P_osm**. It is **negative** when urine is concentrated (water retained: ADH, SIADH), **positive** when dilute (no ADH, DI), and **zero** when isosmotic (loop diuretics). Plasma osmolality is about **275–295 mOsm/kg** (exam values will be given).',
    'Tubular fluid osmolality: **iso-osmotic** in the PT → **concentrated** at the bend of a long loop (up to ~1200) → **dilute** (~100) after the TAL/early DCT, **whatever the ADH level** → **ADH decides** the collecting duct. With high ADH, water leaves and urine reaches **up to ~1200**; with low ADH, urine falls to **~50**.',
    '**Countercurrent multiplier**: the descending limb lets water out (impermeable to solute); the TAL pumps NaCl out (impermeable to water). That builds the **medullary gradient**. **Urea recycling** (ADH-induced UT-A in the IMCD) and hairpin **vasa recta** with **slow flow** (countercurrent exchange) preserve it.',
    '**Vasopressin (ADH)**: from the **posterior pituitary** in response to **↑ osmolality** (and ↓ volume/BP). **V2** → cAMP → **AQP2** in the collecting duct (water retention); **V1** → vasoconstriction. It also induces **urea transporters** so water reabsorption does not wash out the medulla.',
    '**Central DI** (no ADH) and **nephrogenic DI** (no renal response, e.g., **lithium**) both cause **> 3 L/day of dilute urine**; only central DI responds to desmopressin. **SIADH** causes **euvolemic hyponatremia** with inappropriately concentrated urine. Water retention leads to secondary **natriuresis** (ANP, RAAS suppression). Treat with **fluid restriction** and **vaptans**, and correct slowly.',
  ],
  sections: [
    {
      id: 'tonicity',
      title: 'Osmolality, tonicity and fluid shifts',
      nodes: [
        {
          type: 'table',
          title: 'Tonicity and cell volume',
          head: ['Solution', 'Effective osmoles vs cells', 'Water moves', 'RBC result'],
          rows: [
            ['**Isotonic** (e.g., 0.9% saline)', 'Equal', 'No net shift', 'Unchanged'],
            ['**Hypotonic**', 'Fewer', '**Into** cells', 'Swell and may **burst** (hemolysis)'],
            ['**Hypertonic**', 'More', '**Out of** cells', '**Shrink** (crenate)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Osmolality vs tonicity',
          text: '**Osmolality** counts all solute particles. **Tonicity** counts only **effective** osmoles, those that cannot cross cell membranes freely and therefore pull water (Na⁺, glucose without insulin, mannitol). **Urea** crosses membranes, so it raises osmolality but **not tonicity**. Calculated plasma osmolality ≈ **2[Na⁺] + glucose/18 + BUN/2.8**. An **osmolar gap > 10** suggests unmeasured osmoles such as **ethanol, methanol or ethylene glycol** (beyond lecture).',
        },
      ],
    },
    {
      id: 'free-water',
      title: 'Free water clearance',
      nodes: [
        {
          type: 'list',
          items: [
            '**Definition:** the volume of plasma cleared of **solute-free water** per unit time. It measures the kidney’s ability to **dilute** (or concentrate) urine and is used to assess **hydration status**.',
            'Think of urine as **two parts**. Part 1 is the volume needed to dissolve all the excreted solutes at **plasma osmolality**: that is **C_osm**. Part 2 is the volume of **pure water** that must be **added (or subtracted)** to reach the actual urine volume: that is **C_H₂O**.',
            '**C_osm = U_osm × V̇ / P_osm**. It is just another clearance, like creatinine or PAH ("YOU BETTER" remember them).',
            '**C_H₂O = V̇ − C_osm**',
          ],
        },
        {
          type: 'table',
          title: 'Worked examples (slide 11; P_osm = 300)',
          head: ['Patient', 'U_osm', 'V̇ (mL/min)', 'C_osm (mL/min)', 'C_H₂O', 'Meaning'],
          rows: [
            ['1', '300', '2', '(300 × 2)/300 = **2**', '**0**', '**Even water balance** (isosmotic urine)'],
            ['2', '150', '4', '(150 × 4)/300 = **2**', '**+2**', '**Free water excretion** (dilute urine)'],
            ['3', '600', '1', '(600 × 1)/300 = **2**', '**−1**', '**Free water retention** (concentrated urine)'],
          ],
          caption: 'Solute clearance is identical in all three; only water handling differs. Negative C_H₂O is sometimes written as T^c_H₂O (free water reabsorption).',
        },
        { type: 'slide', n: 11, caption: 'Free water clearance examples: equal solute clearance (2 mL/min) with even balance, free water excretion, or free water retention.', identify: ['C_osm = U_osm × V̇ / P_osm', 'Patient 1: even balance', 'Patient 2: free water excretion', 'Patient 3: free water retention'] },
        {
          type: 'table',
          title: 'What sets the sign of C_H₂O',
          head: ['State', 'Urine', 'C_H₂O'],
          rows: [
            ['**ADH present** (dehydration, SIADH)', 'Concentrated', '**< 0**: free water retained'],
            ['**ADH absent** (water load, DI)', 'Dilute', '**> 0**: free water excreted'],
            ['**Loop diuretics**', '**Isotonic** (both diluting and concentrating are impaired)', '**≈ 0**'],
          ],
        },
        {
          type: 'list',
          items: [
            'Approximate normal **plasma osmolality: 275–300 mOsm/kg**. It varies by lab; **exam questions will give it**.',
            '**Diagnostic use:** plasma and urine osmolality reflect (1) **water intake** and (2) **renal water handling**. Comparing them tells you whether hydration status is driven by intake or by the kidney. It is also a good probe for **vasopressin disorders**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Electrolyte-free water clearance (beyond lecture)',
          text: 'In hyponatremia, the more useful version replaces osmoles with Na⁺ + K⁺: **C_e-H₂O = V̇ × [1 − (U_Na + U_K)/P_Na]**. If **(U_Na + U_K) > P_Na**, the kidney is excreting **hypertonic** urine relative to plasma Na⁺, so **any** free water given will **lower Na⁺ further**. This is why **normal saline can worsen SIADH**: the salt is excreted in concentrated urine and the water is kept.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'tubular-osm',
      title: 'Osmolality along the tubule',
      nodes: [
        { type: 'svg', title: 'Tubular fluid osmolality with high vs low ADH', svg: fwSvg },
        {
          type: 'list',
          items: [
            'The higher the **TF_osm/P_osm** ratio, the more water has been absorbed from the tubule.',
            '**Water restriction (antidiuresis):** urine is concentrated, up to ~**1200 mOsm/kg** in humans.',
            '**Water loading (diuresis):** urine is dilute.',
          ],
        },
        { type: 'slide', n: 15, caption: 'TF/P osmolality along the nephron: iso-osmotic in the PT, rising in the loop, dilute after the TAL; the collecting duct concentrates (water restriction) or stays dilute (water loading).', identify: ['Proximal tubule (TF/P = 1)', 'Loop', 'Distal tubule (dilute)', 'Collecting duct: restriction vs loading'] },
        { type: 'slide', n: 16, caption: 'Elevated vasopressin (water restriction): AQP2 in the collecting duct lets water leave into the hypertonic medulla; urine reaches ~1200 mOsm.', identify: ['AQP2 in the collecting duct', 'Medullary gradient to 1200', 'Concentrated urine'] },
        { type: 'slide', n: 17, caption: 'Low vasopressin (water diuresis): the collecting duct stays water-impermeable and keeps reabsorbing NaCl, so urine falls to ~50 mOsm.', identify: ['No AQP2', 'Continued NaCl reabsorption', 'Dilute urine'] },
      ],
    },
    {
      id: 'countercurrent',
      title: 'Countercurrent multiplier, urea recycling and vasa recta',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Multiplying a small gradient into a large one',
          text: 'At any level of the loop, the **TAL** can pump NaCl out until the interstitium is about **200 mOsm/kg higher** than its own lumen (the "single effect"). The **descending limb** next to it is **water-permeable but solute-impermeable**, so it loses water and its fluid concentrates to match the interstitium. That concentrated fluid **flows down and around the bend** into the TAL, where pumping starts from a higher baseline. Repeated along the length of the loop, a small **horizontal** difference is **multiplied** into a large **vertical** gradient (300 → 1200). **Longer loops** give a bigger gradient: desert rodents concentrate far more than beavers (beyond lecture: the 200 mOsm figure).',
        },
        { type: 'slide', n: 23, caption: 'The loop of Henle: the descending limb loses water to the medullary interstitium; the ascending limb is water-impermeable and pumps NaCl out.', identify: ['Descending limb: water out', 'Ascending limb: NaCl out', 'Interstitial osmolality 300 → 1200'] },
        {
          type: 'p',
          text: 'The **cortical collecting duct** reabsorbs **lots of water (and Na⁺)** when ADH is present. That could **dilute** the medulla. How is that prevented? **UREA!**',
        },
        {
          type: 'list',
          title: 'Closer look at urea (slide 26)',
          items: [
            '**Proximal tubule:** urea is passively reabsorbed when water "drags" it.',
            '**Loop of Henle:** a **UT2 (UT-A2)** transporter **secretes urea back into the tubule**. The slide says the ascending limb; most texts place UT-A2 in the **thin descending limb** (see L#34 II).',
            '**Medullary collecting duct:** urea is **reabsorbed via UT transporters** (UT-A1/A3), which **drives and preserves high medullary osmolality**.',
            'The collecting duct UT transporter is **induced by vasopressin**. This **reduces medullary washout** when vasopressin drives water reabsorption.',
            'In antidiuresis, the kidney excretes about **15% of filtered urea**. The rest is recycled or reabsorbed.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Urea recycling in antidiuresis: segment fractions reabsorbed (yellow), secreted by the thin limbs (red), carried off by vasa recta (brown), and remaining (green); ~15% of filtered urea is excreted.', identify: ['PT reabsorption', 'Thin-limb secretion', 'IMCD reabsorption', 'Vasa recta removal', '~15% excreted'] },
        {
          type: 'list',
          title: 'Vasa recta: the countercurrent exchanger',
          items: [
            'These vessels must supply blood **without washing out** the medullary gradient.',
            '**Slow blood flow** (compared with the cortex) minimizes washout.',
            'The **hairpin** configuration mimics the osmotic gradient. Blood descending gains solute and loses water; blood ascending gives solute back and regains water. Little solute is carried away (passive **countercurrent exchange**).',
          ],
        },
        { type: 'slide', n: 27, caption: 'Hypothetical countercurrent exchanger: vasa recta equilibrate with the interstitium on the way down (gain solute) and on the way up (lose solute), so the gradient is preserved.', identify: ['Descending vasa recta', 'Ascending vasa recta', 'Water and solute exchange'] },
        {
          type: 'table',
          title: 'Factors that modulate urine concentration (slide 28)',
          head: ['Factor', '↑ Concentrating ability', '↓ Concentrating ability'],
          rows: [
            ['**Loop length**', 'Long loops (desert rodents)', 'Short loops (beaver)'],
            ['**TAL NaCl reabsorption**', 'High Na⁺ delivery to the TAL; high Na⁺/K⁺ pump turnover', 'Low GFR, high proximal reabsorption; **loop diuretics**'],
            ['**Dietary protein**', 'High protein (up to a point) → more urea in the inner medulla', 'Low protein'],
            ['**Medullary blood flow**', 'Low flow', 'High flow washes out solute'],
            ['**Collecting duct water permeability**', '**AVP** (AQP2)', 'No AVP or no response'],
            ['**Luminal flow**', 'Normal', 'High flow (**osmotic diuresis**) blunts the multiplier and cuts equilibration time'],
            ['**Pathology**', '—', '**Central DI** (↓ AVP), **nephrogenic DI** (↓ response)'],
          ],
        },
      ],
    },
    {
      id: 'vasopressin',
      title: 'Vasopressin',
      nodes: [
        {
          type: 'list',
          items: [
            '**Arginine vasopressin (AVP)** is a 9-amino-acid peptide with a disulfide ring. Humans make the **arginine** form; pigs make lysine vasopressin. It is synthesized in the **supraoptic and paraventricular** hypothalamic nuclei and released from the **posterior pituitary** (beyond lecture: nuclei).',
            '**Stimuli:** **↑ plasma osmolarity** (most sensitive: about 1–2% change); hypothalamic input; **"cardiac volume receptors"** whose **stretch suppresses** it. Large falls in volume or BP stimulate it. Nausea, pain and some drugs also stimulate it (beyond lecture).',
            '**V1 receptors** (Gq → IP₃/Ca²⁺) → **vasoconstriction**.',
            '**V2 receptors** (Gs → **cAMP** → PKA) → **synthesis and insertion of aquaporin-2** in the collecting duct principal cells → water reabsorption → plasma osmolarity restored.',
          ],
        },
        { type: 'slide', n: 31, caption: 'Lysine vs arginine vasopressin: nine-amino-acid peptides with a disulfide bridge; humans use arginine vasopressin.', identify: ['Arginine vasopressin', 'Disulfide bridge', 'Position 8 (Arg vs Lys)'] },
        { type: 'slide', n: 39, caption: 'Principal cell response to vasopressin: V2 → Gs → adenylyl cyclase → cAMP → PKA → AQP2 vesicles fuse with the apical membrane and AQP2 transcription rises; AQP3/AQP4 on the basolateral side.', identify: ['V2 receptor', 'cAMP / PKA', 'AQP2 vesicles', 'Apical AQP2', 'Basolateral AQP3/4'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two details on slides 32 and 39',
          items: [
            '**Location:** the slides say cortical collecting duct. ADH acts on principal cells of the **connecting tubule and the cortical AND medullary collecting ducts**. Inner medullary AQP2 is what reaches maximal (1200) concentration.',
            '**Apical vs basolateral:** AQP2 is the **regulated apical** channel (inserted with ADH). **AQP3/AQP4** sit **constitutively** on the basolateral membrane. Slide 39 says "various aquaporins inserted on both apical and basolateral regions"; only the apical step is ADH-gated.',
            '**V1 and renin:** slide 39 says V1 receptors raise macula densa Ca²⁺ and suppress renin. That is a research-level finding. For boards: **V1 = vasoconstriction** (and platelet/liver effects); **V2 = water** (and vWF/factor VIII release, which is why desmopressin treats mild hemophilia A and vWD).',
          ],
        },
      ],
    },
    {
      id: 'disorders',
      title: 'Vasopressin disorders: DI and SIADH',
      nodes: [
        {
          type: 'table',
          title: 'Central DI vs nephrogenic DI vs SIADH',
          head: ['', 'Central DI', 'Nephrogenic DI', 'SIADH'],
          rows: [
            ['Problem', '↓ Pituitary **AVP** production or release', '↓ **Renal responsiveness** to AVP', '**Inappropriately high** AVP'],
            ['Causes (lecture)', 'Head trauma, drugs, alcohol, genetic', 'Metabolic, drugs (**lithium**), genetic', 'Lecture: "unclear" (see note)'],
            ['Urine', '**> 3 L/day**, **dilute** (< 300 mOsm/kg)', '> 3 L/day, dilute', '**Concentrated** (inappropriately, > 100 mOsm/kg)'],
            ['Serum Na⁺', 'Normal to **high**', 'Normal to **high**', '**Low** (hyponatremia)'],
            ['Symptoms', 'Polydipsia, polyuria, nocturia; dehydration and shock if water is unavailable', 'Same', 'Nausea, confusion → **seizures, coma, brain edema** if acute or severe'],
            ['Response to desmopressin', '**Urine concentrates**', '**No response**', 'N/A'],
            ['Treatment', '**Desmopressin**', '**Thiazides**, low-salt/low-protein diet; **amiloride** for lithium; NSAIDs (beyond lecture)', '**Fluid restriction**, **vaptans** (V2 antagonists), salt tablets/urea (beyond lecture)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'SIADH causes are well known',
          text: 'Slide 43 lists the cause of SIADH as "unclear". The causes are well characterized and heavily tested. **Ectopic ADH from small cell lung carcinoma**. **CNS disorders**: meningitis, subarachnoid hemorrhage, trauma, stroke. **Pulmonary disease**: pneumonia, TB. **Drugs**: SSRIs, carbamazepine/oxcarbazepine, cyclophosphamide, vincristine, NSAIDs, MDMA. **Postoperative state, pain and nausea**. Diagnose with **euvolemic hyponatremia, P_osm < 275, U_osm > 100, urine Na⁺ > 30**, after excluding hypothyroidism and adrenal insufficiency.',
        },
        { type: 'slide', n: 44, caption: 'Chronically elevated AVP: water retention (V2) and plasma dilution, plus ANP release (atrial stretch) and RAAS suppression, cause natriuresis, together producing hyponatremia.', identify: ['Water retention (V2)', 'ANP release', 'RAAS suppression', 'Natriuresis', 'Hyponatremia'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why SIADH patients look euvolemic',
          text: 'Retained water spreads across **all** body water (two-thirds intracellular). The extra ECF volume is modest. It triggers **ANP release and RAAS suppression** (and pressure natriuresis), so the patient **excretes Na⁺** and re-establishes near-normal volume. The net result is **low Na⁺ concentration with near-normal volume and no edema**, plus high urine Na⁺. That is why **hyponatremia is distinctive for SIADH** among vasopressin disorders, and why it can be catastrophic if untreated.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Correcting sodium safely',
          items: [
            '**Chronic hyponatremia (> 48 h):** raise Na⁺ by no more than about **8 mEq/L in 24 h** (lower limits in high-risk patients). Overcorrection risks **osmotic demyelination syndrome** (pontine: dysarthria, dysphagia, quadriparesis, "locked-in").',
            '**Acute or severely symptomatic** (seizures): **3% hypertonic saline** in boluses to raise Na⁺ by 4–6 mEq/L quickly, then slow down.',
            '**Hypernatremia** from DI: correct slowly (about **10 mEq/L/day**) to avoid **cerebral edema**.',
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
          title: 'Pituitary, cranial work and water balance (beyond lecture)',
          items: [
            'The posterior pituitary sits in the **sella turcica** on the sphenoid body. Head trauma that disrupts the stalk causes **central DI**, which can be triphasic: DI, then SIADH-like, then permanent DI.',
            'Osteopathic cranial approaches (e.g., **CV4**) have been proposed to influence autonomic and fluid dynamics. Evidence for an effect on ADH or water balance is **weak**. Never delay diagnosis or treatment of DI or SIADH.',
            'In **postoperative patients** (a common SIADH setting), **pain and nausea** drive ADH. Gentle OMT for pain and ileus may reduce these stimuli as an adjunct to standard care.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'U_osm = 600 mOsm/kg, V̇ = 1 mL/min, P_osm = 300 mOsm/kg. Free water clearance is:',
      choices: [
        { text: '+1 mL/min', why: 'Sign error.' },
        { text: '0 mL/min', why: 'Urine is not isosmotic.' },
        { text: '−1 mL/min', why: 'Correct. C_osm = 2; C_H₂O = 1 − 2.' },
        { text: '−2 mL/min', why: 'Forgot V̇.' },
        { text: '+2 mL/min', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Negative C_H₂O = free water retained (concentrated urine).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Free water clearance is approximately zero during:',
      choices: [
        { text: 'High ADH states', why: 'Negative.' },
        { text: 'Central diabetes insipidus', why: 'Positive.' },
        { text: 'Loop diuretic therapy', why: 'Correct. Isotonic urine.' },
        { text: 'Water loading', why: 'Positive.' },
        { text: 'SIADH', why: 'Negative.' },
      ],
      answer: 2,
      explanation: 'Loop diuretics impair both dilution and concentration → isosmotic urine.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Tubular fluid leaving the thick ascending limb is:',
      choices: [
        { text: 'Hypertonic (~1200 mOsm/kg)', why: 'That is at the bend of a long loop.' },
        { text: 'Isotonic', why: 'That is the end of the PT.' },
        { text: 'Hypotonic (~100 mOsm/kg), regardless of ADH', why: 'Correct.' },
        { text: 'Hypertonic only with ADH', why: 'ADH does not act on the TAL.' },
        { text: 'Protein-rich', why: 'No.' },
      ],
      answer: 2,
      explanation: 'The TAL is the diluting segment in every state.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In the countercurrent multiplier, the descending limb is:',
      choices: [
        { text: 'Permeable to water, impermeable to solute', why: 'Correct.' },
        { text: 'Impermeable to water, pumps NaCl', why: 'That is the TAL.' },
        { text: 'Impermeable to both', why: 'No.' },
        { text: 'ADH-dependent', why: 'AQP1 is constitutive.' },
        { text: 'Where urea is maximally reabsorbed', why: 'That is the IMCD.' },
      ],
      answer: 0,
      explanation: 'Water leaves the descending limb; NaCl leaves the TAL.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Vasopressin prevents medullary washout during antidiuresis by:',
      choices: [
        { text: 'Increasing medullary blood flow', why: 'That would wash out the gradient.' },
        { text: 'Inducing urea transporters in the inner medullary collecting duct', why: 'Correct.' },
        { text: 'Blocking NKCC2', why: 'No.' },
        { text: 'Reducing GFR', why: 'Not the mechanism.' },
        { text: 'Inserting AQP2 in the TAL', why: 'The TAL lacks AQP2.' },
      ],
      answer: 1,
      explanation: 'Urea into the medulla offsets the dilution from reabsorbed water.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The vasa recta preserve the medullary gradient mainly because of:',
      choices: [
        { text: 'High blood flow and straight course', why: 'Would wash out the gradient.' },
        { text: 'Slow flow and a hairpin countercurrent exchange arrangement', why: 'Correct.' },
        { text: 'Active NaCl pumping', why: 'Vasa recta exchange passively.' },
        { text: 'Impermeable walls', why: 'They are permeable; that is how exchange works.' },
        { text: 'ADH receptors', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Countercurrent exchange: solute in on the way down, out on the way up.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Vasopressin increases collecting duct water permeability through:',
      choices: [
        { text: 'V1 → IP₃ → aquaporin-1', why: 'V1 mediates vasoconstriction.' },
        { text: 'V2 → Gs → cAMP → apical aquaporin-2', why: 'Correct.' },
        { text: 'Mineralocorticoid receptor → ENaC', why: 'Aldosterone.' },
        { text: 'cGMP', why: 'ANP.' },
        { text: 'Basolateral AQP3 insertion', why: 'Constitutive.' },
      ],
      answer: 1,
      explanation: 'V2 = water; V1 = vessels.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The most sensitive stimulus for ADH release is:',
      choices: [
        { text: 'A 1–2% rise in plasma osmolality', why: 'Correct.' },
        { text: 'A 1–2% fall in blood volume', why: 'Volume needs about a 10% change.' },
        { text: 'Atrial stretch', why: 'Suppresses ADH.' },
        { text: 'Hypokalemia', why: 'No.' },
        { text: 'High ANP', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Osmoreceptors are exquisitely sensitive; baroreceptors override only with larger changes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f9',
      stem: 'Which factor reduces maximal urine concentrating ability?',
      choices: [
        { text: 'Long loops of Henle', why: 'Increases it.' },
        { text: 'High-protein diet (moderate)', why: 'Increases urea → increases it.' },
        { text: 'Osmotic diuresis with high tubular flow', why: 'Correct.' },
        { text: 'Low medullary blood flow', why: 'Preserves the gradient.' },
        { text: 'High AVP', why: 'Increases it.' },
      ],
      answer: 2,
      explanation: 'High flow blunts the multiplier and shortens equilibration time.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A patient with polyuria produces dilute urine after water deprivation; after desmopressin, urine osmolality doubles. The diagnosis is:',
      choices: [
        { text: 'Nephrogenic DI', why: 'Would not respond to desmopressin.' },
        { text: 'Central DI', why: 'Correct.' },
        { text: 'Primary polydipsia', why: 'Would concentrate with deprivation.' },
        { text: 'SIADH', why: 'Hyponatremia with concentrated urine.' },
        { text: 'Osmotic diuresis', why: 'Urine is not dilute.' },
      ],
      answer: 1,
      explanation: 'Central DI: the kidney responds once ADH is supplied.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Hyponatremia is the distinctive finding among vasopressin disorders for:',
      choices: [
        { text: 'Central DI', why: 'Tends toward hypernatremia.' },
        { text: 'Nephrogenic DI', why: 'Tends toward hypernatremia.' },
        { text: 'SIADH', why: 'Correct.' },
        { text: 'Primary aldosteronism', why: 'Not a vasopressin disorder (Na⁺ is normal-high).' },
        { text: 'Pheochromocytoma', why: 'Not related.' },
      ],
      answer: 2,
      explanation: 'Water retention + secondary natriuresis → hyponatremia.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about urea and tonicity is correct?',
      choices: [
        { text: 'Urea is an effective osmole that shrinks cells', why: 'It crosses membranes.' },
        { text: 'Urea raises osmolality but contributes little to tonicity', why: 'Correct.' },
        { text: 'Urea is the main determinant of plasma tonicity', why: 'Na⁺ is.' },
        { text: 'Urea cannot be filtered', why: 'Freely filtered.' },
        { text: 'Urea lowers medullary osmolality', why: 'It raises it.' },
      ],
      answer: 1,
      explanation: 'Uremia raises osmolality without causing water shifts.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 64-year-old man with a 50 pack-year smoking history has confusion and a central lung mass. Na⁺ 122 mEq/L, P_osm 255, U_osm 480, urine Na⁺ 55 mEq/L. He looks euvolemic; TSH and cortisol are normal. Best initial management?',
      choices: [
        { text: 'Fluid restriction, avoiding a rise in Na⁺ > 8 mEq/L in 24 h', why: 'Correct. SIADH from small cell carcinoma.' },
        { text: 'Two liters of 0.9% saline', why: 'U_osm > saline osmolality → the salt is excreted, the water kept → Na⁺ may fall.' },
        { text: 'Desmopressin', why: 'Worsens SIADH.' },
        { text: 'Furosemide alone with free water', why: 'Free water worsens it.' },
        { text: 'Rapid 3% saline to normalize Na⁺ in 6 hours', why: 'Risks osmotic demyelination.' },
      ],
      answer: 0,
      explanation: 'Mild–moderate SIADH: fluid restriction ± salt tablets/urea/vaptans. Hypertonic saline only for severe symptoms.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 38-year-old woman on lithium for 12 years has 7 L/day of urine. After water deprivation U_osm is 160; after desmopressin it is 175. Which treatment approach fits the mechanism?',
      choices: [
        { text: 'Desmopressin at higher doses', why: 'The kidney is unresponsive.' },
        { text: 'Amiloride, which blocks lithium entry into principal cells via ENaC, and/or a thiazide', why: 'Correct.' },
        { text: 'Fluid restriction', why: 'Dangerous in DI.' },
        { text: 'Hypertonic saline', why: 'Worsens hypernatremia.' },
        { text: 'Demeclocycline', why: 'Causes nephrogenic DI.' },
      ],
      answer: 1,
      explanation: 'Thiazides cause mild volume depletion → more proximal reabsorption → less water reaches the collecting duct.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 24-year-old man has polyuria (8 L/day) 2 days after a severe head injury. Na⁺ is 151 mEq/L and U_osm 110. What is the expected response to desmopressin and why?',
      choices: [
        { text: 'Urine concentrates; posterior pituitary ADH release is lost but V2 receptors are intact', why: 'Correct. Central DI.' },
        { text: 'No response; V2 receptors are damaged', why: 'That is nephrogenic DI.' },
        { text: 'Urine becomes more dilute', why: 'No.' },
        { text: 'Hyperkalemia develops', why: 'No.' },
        { text: 'GFR falls to zero', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Post-traumatic central DI can be triphasic. Monitor Na⁺ closely.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 29-year-old woman with schizophrenia drinks 12 L/day. Na⁺ 131 mEq/L, U_osm 70. With supervised water restriction, U_osm rises to 650 over 8 hours. Diagnosis?',
      choices: [
        { text: 'Primary (psychogenic) polydipsia', why: 'Correct. She concentrates appropriately once intake stops.' },
        { text: 'Central DI', why: 'Would not concentrate without desmopressin.' },
        { text: 'Nephrogenic DI', why: 'Would not concentrate.' },
        { text: 'SIADH', why: 'SIADH urine is inappropriately concentrated at baseline.' },
        { text: 'Cerebral salt wasting', why: 'Hypovolemic, high urine Na⁺.' },
      ],
      answer: 0,
      explanation: 'Chronic over-drinking can partially wash out the medulla, so the peak may be below normal but still rises.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 70-year-old woman with SIADH (Na⁺ 112) is treated aggressively; Na⁺ rises to 130 in 24 hours. Three days later she develops dysarthria, dysphagia and quadriparesis. What happened?',
      choices: [
        { text: 'Osmotic demyelination from overly rapid correction of chronic hyponatremia', why: 'Correct.' },
        { text: 'Cerebral edema from hyponatremia', why: 'That occurs before correction.' },
        { text: 'Ischemic stroke from hypernatremia', why: 'She is not hypernatremic.' },
        { text: 'Guillain–Barré syndrome', why: 'Not linked.' },
        { text: 'Central DI', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Brain cells shed osmolytes in chronic hyponatremia; rapid correction shrinks them → pontine myelinolysis. Limit to about 8 mEq/L/24 h.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 45-year-old man with poorly controlled diabetes (glucose 520 mg/dL) cannot concentrate his urine despite dehydration and high ADH. What is the best explanation?',
      choices: [
        { text: 'Osmotic diuresis: high tubular flow blunts the countercurrent multiplier and shortens equilibration in the collecting duct', why: 'Correct.' },
        { text: 'Glucose blocks V2 receptors', why: 'No.' },
        { text: 'Insulin deficiency destroys AQP2', why: 'No.' },
        { text: 'He has central DI', why: 'ADH is high.' },
        { text: 'Hyperglycemia increases medullary urea', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Unreabsorbed glucose holds water in the lumen; urine stays near-isosmotic.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'An 18-year-old woman collapses at a dance festival after taking MDMA and drinking 4 L of water. She seizes; Na⁺ is 119 mEq/L. Which combination produced the hyponatremia?',
      choices: [
        { text: 'MDMA-induced ADH release plus a large free-water intake', why: 'Correct.' },
        { text: 'MDMA-induced nephrogenic DI', why: 'That would cause hypernatremia.' },
        { text: 'Salt loss in sweat alone', why: 'Contributes, but the main driver is water + ADH.' },
        { text: 'Primary aldosteronism', why: 'No.' },
        { text: 'Hyperglycemia', why: 'Not indicated.' },
      ],
      answer: 0,
      explanation: 'Acute symptomatic hyponatremia (seizure) → 3% saline boluses.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 72-year-old man is 2 days after hip surgery with severe pain, nausea and Na⁺ 128 mEq/L. He is euvolemic; urine is concentrated. Which adjunct best targets a reversible ADH stimulus?',
      choices: [
        { text: 'Better control of pain and nausea (analgesia, antiemetics, gentle OMT for postoperative pain), with hypotonic fluids avoided', why: 'Correct. Pain and nausea are potent non-osmotic ADH triggers.' },
        { text: 'Give 3 L of 5% dextrose in water', why: 'Free water worsens hyponatremia.' },
        { text: 'Start desmopressin', why: 'Worsens it.' },
        { text: 'HVLA to the cervical spine to suppress the pituitary', why: 'Not physiologic.' },
        { text: 'Encourage high oral water intake', why: 'Worsens it.' },
      ],
      answer: 0,
      explanation: 'Postoperative SIADH-like states are common; restrict free water and treat the triggers.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
