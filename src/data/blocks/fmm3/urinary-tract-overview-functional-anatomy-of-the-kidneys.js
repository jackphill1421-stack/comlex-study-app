// Source: FMM3/Physiology_export (1).zip › L#31 Urinary tract overviewFunctional anatomy of the kidneys .pptx — Robert A. Johnson, PhD (38 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const nephronSvg = `
<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two nephron types placed on the cortex and medulla. A superficial cortical nephron (about 80 percent) has its glomerulus in the outer cortex and a short loop of Henle that turns in the outer medulla; its efferent arteriole feeds peritubular capillaries. A juxtamedullary nephron (about 20 percent) has a larger glomerulus near the corticomedullary border and a long loop that reaches the inner medulla and papilla; its efferent arteriole gives the vasa recta, hairpin capillaries that run beside the loop. Segments in order: proximal convoluted tubule and proximal straight tubule in the cortex, thin descending limb, thin ascending limb in the inner medulla only, thick ascending limb, macula densa where the thick limb touches its own glomerulus, distal convoluted tubule in the cortex, connecting tubule, cortical then medullary collecting duct, papillary duct. Interstitial osmolality rises from about 300 mOsm/kg in the cortex to about 1200 at the papilla.">
<style>.jg-t{fill:var(--ink);font-size:13px;font-weight:700}.jg-h{fill:var(--ink);font-size:11.5px;font-weight:700}.jg-v{fill:var(--ink);font-size:10.5px}.jg-s{fill:var(--muted);font-size:10px}</style>
<defs><marker id="jg-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<text class="jg-t" x="340" y="18" text-anchor="middle">Where each nephron segment lives</text>
<rect x="20" y="30" width="470" height="110" rx="0" fill="var(--fill2)" stroke="var(--line)"/>
<text class="jg-s" x="28" y="46" text-anchor="start">CORTEX</text>
<text class="jg-s" x="432" y="46" text-anchor="start">~300 mOsm</text>
<rect x="20" y="140" width="470" height="70" rx="0" fill="var(--fill5)" stroke="var(--line)"/>
<text class="jg-s" x="28" y="156" text-anchor="start">OUTER MEDULLA</text>
<text class="jg-s" x="432" y="156" text-anchor="start">~600 mOsm</text>
<rect x="20" y="210" width="470" height="140" rx="0" fill="var(--fill1)" stroke="var(--line)"/>
<text class="jg-s" x="28" y="226" text-anchor="start">INNER MEDULLA</text>
<text class="jg-s" x="432" y="226" text-anchor="start">~1200 mOsm</text>
<rect x="500" y="30.0" width="14" height="23" fill="var(--c1)" opacity="0.08"/>
<rect x="500" y="52.9" width="14" height="23" fill="var(--c1)" opacity="0.15"/>
<rect x="500" y="75.7" width="14" height="23" fill="var(--c1)" opacity="0.21"/>
<rect x="500" y="98.6" width="14" height="23" fill="var(--c1)" opacity="0.28"/>
<rect x="500" y="121.4" width="14" height="23" fill="var(--c1)" opacity="0.34"/>
<rect x="500" y="144.3" width="14" height="23" fill="var(--c1)" opacity="0.41"/>
<rect x="500" y="167.2" width="14" height="23" fill="var(--c1)" opacity="0.47"/>
<rect x="500" y="190.0" width="14" height="23" fill="var(--c1)" opacity="0.54"/>
<rect x="500" y="212.9" width="14" height="23" fill="var(--c1)" opacity="0.60"/>
<rect x="500" y="235.7" width="14" height="23" fill="var(--c1)" opacity="0.66"/>
<rect x="500" y="258.6" width="14" height="23" fill="var(--c1)" opacity="0.73"/>
<rect x="500" y="281.5" width="14" height="23" fill="var(--c1)" opacity="0.80"/>
<rect x="500" y="304.3" width="14" height="23" fill="var(--c1)" opacity="0.86"/>
<rect x="500" y="327.2" width="14" height="23" fill="var(--c1)" opacity="0.92"/>
<text class="jg-s" x="507" y="362" text-anchor="middle">osm</text>
<circle cx="110" cy="62" r="13" fill="var(--c2)" opacity="0.85"/>
<path d="M123 66 C150 60 150 90 135 96 C120 102 150 112 150 120 L150 190" fill="none" stroke="var(--c3)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M150 190 Q160 206 170 190" fill="none" stroke="var(--c4)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M170 190 L170 112" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="170" cy="100" r="5" fill="var(--c6)"/>
<path d="M170 100 C185 92 195 80 205 70 L225 70" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text class="jg-s" x="93" y="66" text-anchor="end">cortical (80%)</text>
<circle cx="290" cy="122" r="17" fill="var(--c2)" opacity="0.85"/>
<path d="M307 126 C335 118 335 148 320 154 C305 160 335 168 335 176 L335 320" fill="none" stroke="var(--c3)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M335 320 L345 330 L355 320" fill="none" stroke="var(--c4)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M355 320 L355 240" fill="none" stroke="var(--c4)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M355 240 L355 166" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="355" cy="156" r="5" fill="var(--c6)"/>
<path d="M355 156 C372 150 380 136 385 120 L385 70" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M225 70 L420 70" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M385 70 L420 70" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M420 50 L420 350" fill="none" stroke="var(--c4)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<text class="jg-s" x="290" y="96" text-anchor="middle">juxtamedullary (20%)</text>
<path d="M300 140 C305 200 312 300 318 336 C324 344 368 344 372 336 C378 300 372 200 368 170" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 3"/>
<text class="jg-s" x="300" y="300" text-anchor="end">vasa recta</text>
<text class="jg-h" x="530" y="36" text-anchor="start">Segments</text>
<rect x="530" y="44" width="12" height="8" rx="2" fill="var(--c2)"/>
<text class="jg-v" x="548" y="52" text-anchor="start">Glomerulus</text>
<text class="jg-s" x="548" y="64" text-anchor="start">(renal corpuscle)</text>
<rect x="530" y="76" width="12" height="8" rx="2" fill="var(--c3)"/>
<text class="jg-v" x="548" y="84" text-anchor="start">Proximal tubule</text>
<text class="jg-s" x="548" y="96" text-anchor="start">(PCT → straight)</text>
<rect x="530" y="108" width="12" height="8" rx="2" fill="var(--c4)"/>
<text class="jg-v" x="548" y="116" text-anchor="start">Thin limbs</text>
<text class="jg-s" x="548" y="128" text-anchor="start">(descending / ascending)</text>
<rect x="530" y="140" width="12" height="8" rx="2" fill="var(--c5)"/>
<text class="jg-v" x="548" y="148" text-anchor="start">Thick ascending limb</text>
<text class="jg-s" x="548" y="160" text-anchor="start">(TAL)</text>
<rect x="530" y="172" width="12" height="8" rx="2" fill="var(--c6)"/>
<text class="jg-v" x="548" y="180" text-anchor="start">Macula densa</text>
<text class="jg-s" x="548" y="192" text-anchor="start">(end of TAL)</text>
<rect x="530" y="204" width="12" height="8" rx="2" fill="var(--c2)"/>
<text class="jg-v" x="548" y="212" text-anchor="start">DCT → connecting tubule</text>
<rect x="530" y="224" width="12" height="8" rx="2" fill="var(--c4)"/>
<text class="jg-v" x="548" y="232" text-anchor="start">Collecting duct</text>
<text class="jg-s" x="548" y="244" text-anchor="start">(→ papillary duct)</text>
<rect x="530" y="254" width="12" height="8" rx="2" fill="var(--c1)"/>
<text class="jg-v" x="548" y="262" text-anchor="start">Vasa recta</text>
<text class="jg-s" x="548" y="274" text-anchor="start">(dashed)</text>
<text class="jg-h" x="530" y="290" text-anchor="start">Thin ascending limb:</text>
<text class="jg-s" x="530" y="304" text-anchor="start">inner medulla, long</text>
<text class="jg-s" x="530" y="316" text-anchor="start">loops only</text>
<text class="jg-h" x="530" y="336" text-anchor="start">Cortex is darker:</text>
<text class="jg-s" x="530" y="350" text-anchor="start">more mitochondria</text>
<text class="jg-s" x="530" y="362" text-anchor="start">(PCT, DCT); medulla</text>
<text class="jg-s" x="530" y="374" text-anchor="start">has more collagen</text>
</svg>
`

export default {
  summary: [
    'Kidney layers from outside in: **cortex** → **medulla** (8–10 **pyramids**) → **papilla** → **minor calyx → major calyx → renal pelvis → ureter**. Interstitial osmolality rises from about **300 mOsm/kg in the cortex to about 1200 at the papilla**: the **corticopapillary gradient** needed to concentrate urine.',
    'Nephron order: **glomerulus + Bowman capsule** (renal corpuscle) → **proximal tubule** (bulk reabsorption) → **loop of Henle** (descending, thin ascending, **thick ascending**) → **distal tubule** → **collecting duct** (shared by many nephrons; final adjustments). **Proximal tubule epithelium is leaky; distal epithelium is tight.**',
    '**Cortical nephrons (~80%)** have short loops reaching only the outer medulla. **Juxtamedullary nephrons (~20%)** have larger glomeruli and **long loops** reaching the inner medulla and papilla, plus **vasa recta**: they are the **urine-concentrating** nephrons.',
    'There are **two capillary beds in series**: **glomerular** capillaries (between the afferent and efferent arterioles → **filtration**), then **peritubular** capillaries (cortex → reabsorption) or **vasa recta** (medulla → preserve the gradient).',
    'The **JG apparatus** has three parts: **macula densa** (NaCl sensor) + **JG cells** (renin) + **mesangial cells**. **Tubuloglomerular feedback**: ↑GFR → ↑NaCl at the macula densa → **afferent constriction** → ↓GFR. **Excreted = filtered − reabsorbed + secreted.**',
  ],
  sections: [
    {
      id: 'macro',
      title: 'Macroscopic structure and the corticopapillary gradient',
      nodes: [
        {
          type: 'list',
          items: [
            'The kidneys are **retroperitoneal**. Vessels and the ureter enter and leave at the **hilum**.',
            '**Cortex:** the outer layer under the capsule; holds the glomeruli and convoluted tubules.',
            '**Medulla:** under the cortex, divided into **renal pyramids (8–10)**. It has an **outer medulla** (with **outer and inner stripes**) and an **inner medulla**.',
            '**Papilla:** the tip of each pyramid, perforated by the collecting ducts.',
            '**Collecting system:** minor calyx → major calyx → renal pelvis → ureter.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the medulla is salty, and why that matters',
          text: 'Urine can only be concentrated if water is drawn out of the collecting duct into a **hypertonic interstitium**. The medulla builds that interstitium by **actively accumulating electrolytes (NaCl, pumped out by the TAL) and urea**. Osmolality is **highest in the inner medulla** and falls toward the cortex. Two features keep the gradient from being washed away: **low medullary blood flow** and the **hairpin vasa recta** (countercurrent exchange). If the gradient collapses, the kidney **cannot concentrate urine**, and the patient has **polyuria**.',
        },
        { type: 'slide', n: 6, caption: 'The corticopapillary osmotic gradient: interstitial osmolality rises from the cortex (~300 mOsm/kg) toward the papilla (~1200).', identify: ['Cortex', 'Outer medulla (outer and inner stripe)', 'Inner medulla', 'Papilla', 'Osmolality scale'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Things that wash out the gradient',
          items: [
            '**Loop diuretics** (furosemide) block NKCC2 in the TAL, so the gradient is not built. They impair both concentration and dilution.',
            '**High medullary blood flow** (osmotic diuresis, some vasodilators) removes solute.',
            '**Low protein intake** means low urea, so less urea is recycled into the medulla.',
            'Chronic **hypokalemia** and **hypercalcemia** cause nephrogenic DI-like concentrating defects; so does **lithium**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'nephron',
      title: 'The nephron and its segments',
      nodes: [
        {
          type: 'list',
          items: [
            'The **nephron** is the smallest functional unit. The slide gives **800,000–1,000,000 nephrons**. That figure is **per kidney** (about 2 million in total), as the histology lecture clarifies.',
            'Major parts: **glomerular capillaries + Bowman capsule** (= **renal corpuscle**, the filtration unit), **tubules** (modify the fluid by secretion and reabsorption), and the **collecting duct** (shared by many nephrons).',
          ],
        },
        {
          type: 'table',
          title: 'Tubule segments in order of flow',
          head: ['Segment', 'Location', 'Main job (lecture)'],
          rows: [
            ['**Proximal tubule** (convoluted → straight)', 'Cortex (straight part dips into the outer medulla/rays)', 'Direct continuation of Bowman capsule. **Mass reabsorption** of what the body wants to keep: **glucose, amino acids, Na⁺, HCO₃⁻**'],
            ['**Loop of Henle**: thin descending limb', 'Medulla', 'Dips from the cortex toward the papilla'],
            ['Thin ascending limb', '**Inner medulla** (long loops only)', 'Returns toward the cortex'],
            ['**Thick ascending limb**', 'Outer medulla → cortex', 'Builds the gradient (urine concentration site)'],
            ['**Distal tubule**', 'Cortex', 'Na⁺ and K⁺ regulation (aldosterone)'],
            ['**Collecting duct**: cortical → medullary', 'Cortex → medulla → papilla', 'Many distal tubules drain into it; **final adjustments of water and electrolytes**'],
          ],
        },
        { type: 'svg', title: 'Nephron types on the cortex–medulla map', svg: nephronSvg },
        { type: 'slide', n: 8, caption: 'The nephron is the smallest functional unit: renal corpuscle (filtration), tubules (secretion/absorption), collecting duct (shared).', identify: ['Glomerular capillaries', 'Bowman capsule', 'Tubules', 'Collecting duct'] },
        { type: 'slide', n: 9, caption: 'Major tubule subdivisions in order of flow: proximal tubule, loop of Henle, distal tubule, collecting duct.', identify: ['Proximal tubule', 'Loop of Henle', 'Distal tubule', 'Collecting duct'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where aldosterone really acts',
          text: 'Slide 9 calls the **distal tubule** the "primary site" of aldosterone-regulated Na⁺/K⁺ handling. For boards, aldosterone acts mainly on the **principal cells** of the **late DCT, connecting tubule and cortical collecting duct**: it adds **ENaC** and ROMK channels and boosts the Na⁺/K⁺-ATPase. The **early DCT** reabsorbs NaCl via the thiazide-sensitive **NCC** and is the main site of **PTH-regulated Ca²⁺ reabsorption**.',
        },
      ],
    },
    {
      id: 'epithelium',
      title: 'Transport epithelia: leaky vs tight',
      nodes: [
        {
          type: 'list',
          items: [
            'Tubules are lined by **transport epithelium** (like the intestine) that moves large volumes of water and solute between the lumen and the blood via the interstitium. Most tubule cells contain **lots of mitochondria**.',
            'Cell type differs by segment, and so does the **paracellular (tight-junction) permeability**, which is measured as **electrical resistance**.',
          ],
        },
        {
          type: 'table',
          title: 'Leaky vs tight epithelium',
          head: ['', 'Leaky', 'Tight'],
          rows: [
            ['Resistance', '**< 10 Ω·cm²**', '**> 50,000 Ω·cm²**'],
            ['Example', '**Proximal tubule**', '**Distal tubule, collecting duct**'],
            ['Paracellular flow', 'Large; solutes and water move between cells', 'Restricted'],
            ['Good for', '**Large-volume, isosmotic reabsorption**', '**Highly selective** transport, steep gradients'],
            ['Builds a concentration gradient?', 'No (water follows solute immediately)', 'Yes (urine can end up very dilute or very concentrated)'],
          ],
          caption: 'Slide 13 gives the units as "Ohm". Transepithelial resistance is normalized to area (Ω·cm²).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Regulating leakiness',
          text: '**Claudins** in the tight junction set which sizes and charges pass. **Myosin light-chain kinase** tightens or loosens the junction by changing actomyosin tension. One board example: **claudin-16/19** in the TAL forms the paracellular channel for **Mg²⁺ and Ca²⁺** reabsorption, so mutations cause **familial hypomagnesemia with hypercalciuria** (beyond lecture).',
        },
        { type: 'slide', n: 13, caption: 'Leaky (proximal tubule) vs tight (distal tubule) epithelium, defined by electrical resistance; claudins and MLCK regulate junctional permeability.', identify: ['Paracellular pathway', 'Tight junction', 'Leaky vs tight comparison'] },
      ],
    },
    {
      id: 'nephron-types',
      title: 'Nephron types',
      nodes: [
        {
          type: 'table',
          title: 'Cortical vs juxtamedullary nephrons',
          head: ['Feature', 'Superficial (cortical)', 'Juxtamedullary'],
          rows: [
            ['Share', '**~80%** (majority)', '**~20%**'],
            ['Glomerulus', 'Outer cortex', '**Near the corticomedullary border**; **larger** (higher filtration)'],
            ['Loop of Henle', '**Short**; reaches only the **outer medulla**', '**Long**; reaches the **inner medulla and papilla**'],
            ['Thin ascending limb', 'Usually absent', 'Present'],
            ['Post-glomerular capillaries', '**Peritubular capillaries**', '**Vasa recta**'],
            ['Role', '**Not designed** for concentration', '**Essential for urine concentration**'],
          ],
        },
        { type: 'slide', n: 18, caption: 'Two basic nephron types: superficial (cortical) with short loops, and juxtamedullary with long loops into the inner medulla.', identify: ['Cortical nephron', 'Juxtamedullary nephron', 'Cortex', 'Outer medulla', 'Inner medulla'] },
        { type: 'slide', n: 22, caption: 'Cortical (80%) vs juxtamedullary (20%) nephrons and how far each loop reaches into the gradient.', identify: ['Cortical nephron loop', 'Juxtamedullary nephron loop', 'Vasa recta'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Juxtaglomerular ≠ juxtamedullary',
          text: '"Juxta" means "next to". **Juxtaglomerular (JG) cells** are renin-secreting modified smooth muscle in the **afferent arteriole**, part of the **JG apparatus**. **Juxtamedullary nephrons** are nephrons whose glomeruli sit **next to the medulla** and that concentrate urine. Do not mix them up in a question stem.',
        },
        {
          type: 'p',
          text: 'Some books add a **mid-cortical** nephron type in between. Per the speaker notes (from Danziger), **most renal blood flow goes through superficial and mid-cortical glomeruli**. Only a small fraction feeds the deep glomeruli whose efferents descend as vasa recta.',
        },
      ],
    },
    {
      id: 'vasculature',
      title: 'Renal vasculature: two capillary beds in series',
      nodes: [
        {
          type: 'list',
          ordered: true,
          title: 'Blood flow around the nephron',
          items: [
            'Small renal artery (interlobular) → **afferent arteriole**',
            '→ **glomerular capillaries** (filtration)',
            '→ **efferent arteriole**',
            '→ **peritubular capillaries** (cortical nephrons) **or vasa recta** (juxtamedullary nephrons)',
            '→ renal venules → renal vein',
          ],
        },
        {
          type: 'table',
          title: 'Three kinds of renal capillary',
          head: ['Capillary', 'Position', 'Function'],
          rows: [
            ['**Glomerular**', 'Uniquely **between two arterioles** (afferent and efferent)', '**Filtration**: high, nearly constant hydrostatic pressure'],
            ['**Peritubular**', 'Around the cortical tubules, after the efferent arteriole', 'Ordinary "supply" capillaries; take up **reabsorbed** fluid (low hydrostatic, high oncotic pressure)'],
            ['**Vasa recta**', 'Hairpins beside the long loops of juxtamedullary nephrons', 'Supply the medulla while **preserving the gradient** (countercurrent exchange)'],
          ],
        },
        { type: 'slide', n: 26, caption: 'Blood flow around the nephron: renal artery → afferent arteriole → glomerular capillaries → efferent arteriole → peritubular capillaries or vasa recta → venules.', identify: ['Afferent arteriole', 'Glomerular capillaries', 'Efferent arteriole', 'Peritubular capillaries', 'Vasa recta'] },
        { type: 'slide', n: 28, caption: 'The three capillary types: glomerular (filtration), peritubular (supply/reabsorption) and vasa recta (concentration).', identify: ['Glomerular capillaries', 'Peritubular capillaries', 'Vasa recta'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why put the arteriole after the capillary',
          text: 'With resistance **both before and after** the glomerulus, the kidney can tune glomerular pressure independently of systemic pressure. **Afferent constriction** lowers glomerular pressure and **lowers GFR and RPF**. **Efferent constriction** raises glomerular pressure (**raises GFR**) while lowering RPF, so the **filtration fraction rises**. That is how angiotensin II defends GFR when perfusion is low (beyond lecture: the details).',
        },
      ],
    },
    {
      id: 'jga',
      title: 'Juxtaglomerular apparatus and tubuloglomerular feedback',
      nodes: [
        {
          type: 'list',
          items: [
            'The **macula densa** cells (early distal tubule, end of the TAL) line up against the **JG cells** of the afferent arteriole.',
            '**JG cells** are modified smooth muscle cells that **sense decreased renal perfusion pressure** and release **renin**, which turns on the **renin–angiotensin II–aldosterone system (RAAS)**.',
            '**Macula densa + JG cells + mesangial cells = the JG apparatus**, which provides feedback control of GFR: **tubuloglomerular feedback (TGF)**.',
          ],
        },
        {
          type: 'list',
          ordered: true,
          title: 'TGF sequence (slide 31)',
          items: [
            '↑ GFR',
            '→ ↑ **NaCl delivery** sensed by the macula densa in the early distal tubule',
            '→ macula densa releases a paracrine signal (identity "still under debate"; **adenosine via A1 receptors** is the leading candidate, beyond lecture)',
            '→ **afferent arteriolar constriction** (↑ R_A)',
            '→ ↓ glomerular capillary hydrostatic pressure (P_GC)',
            '→ ↓ GFR back toward normal',
          ],
        },
        { type: 'slide', n: 30, caption: 'The juxtaglomerular apparatus: macula densa against the renin-secreting JG cells of the afferent arteriole, with mesangial cells.', identify: ['Macula densa', 'JG (granular) cells', 'Afferent arteriole', 'Efferent arteriole', 'Mesangial cells'] },
        { type: 'slide', n: 31, caption: 'Tubuloglomerular feedback: ↑GFR → ↑NaCl at the macula densa → afferent constriction → ↓P_GC → ↓GFR.', identify: ['Step 1: ↑GFR', 'Macula densa signal', 'Afferent constriction', '↓GFR'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The other macula densa arm: renin',
          text: 'When NaCl delivery to the macula densa **falls**, it signals JG cells to **release renin** (via **COX-2 prostaglandins**) and dilates the afferent arteriole. Three things raise renin: **low perfusion pressure** (JG baroreceptor), **low macula densa NaCl**, and **sympathetic β1 stimulation** of JG cells. That is why **β-blockers lower renin** and **loop diuretics raise it** (the macula densa uses NKCC2 to sense NaCl, so furosemide makes it "see" low NaCl).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'processes',
      title: 'Filtration, reabsorption, secretion and the math of excretion',
      nodes: [
        {
          type: 'list',
          items: [
            '**Filtration:** plasma is filtered from the glomerular capillaries into Bowman capsule (ultrafiltrate).',
            '**Reabsorption:** fluid and solutes move from the tubule back into the **peritubular capillaries**. Useful materials are reclaimed.',
            '**Secretion:** substances move from the peritubular capillaries **into** the tubular fluid, raising their urine concentration above plasma. Endogenous examples: **K⁺, H⁺, creatinine, norepinephrine, dopamine**. Exogenous examples: **PAH, salicylic acid, penicillin**.',
            '**Excretion:** what remains leaves via ureters, bladder and urethra.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The one equation',
          text: '**Excretion rate = filtered load − reabsorption + secretion.** **Filtered load = GFR × P_x** (for a freely filtered substance). If excretion < filtered load, there was **net reabsorption**; if excretion > filtered load, there was **net secretion**.',
        },
        { type: 'slide', n: 36, caption: 'The fundamental processes contributing to excretion of a substance: filtration, reabsorption, secretion.', identify: ['Filtration', 'Reabsorption', 'Secretion', 'Excretion'] },
        {
          type: 'table',
          title: 'Daily handling of selected substances (Guyton Table 28-1; glance, do not memorize)',
          head: ['Substance', 'Filtered/day', 'Excreted/day', '% reabsorbed'],
          rows: [
            ['**Glucose**', '180 g', '0', '**100%**'],
            ['**Bicarbonate**', '4320 mEq', '2 mEq', '> 99.9%'],
            ['**Sodium**', '25,560 mEq', '150 mEq', '99.4%'],
            ['**Chloride**', '19,440 mEq', '180 mEq', '99.1%'],
            ['**Potassium**', '756 mEq', '92 mEq', '87.8%'],
            ['**Urea**', '46.8 g', '23.4 g', '**50%**'],
            ['**Creatinine**', '1.8 g', '1.8 g', '**0%** (and some is secreted)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Worked example (beyond lecture)',
          text: 'GFR = 125 mL/min and plasma glucose = 100 mg/dL (1 mg/mL). The **filtered load** is 125 mg/min. Normal SGLT transport capacity (**Tm about 375 mg/min**) handles this, so **none is excreted**. Glucose appears in the urine above a plasma level of about **200 mg/dL** (the **threshold**). It appears before Tm is reached because of **splay**: nephrons differ in capacity. **SGLT2 inhibitors** (empagliflozin) lower Tm on purpose.',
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
          title: 'Renal autonomic supply (beyond lecture)',
          items: [
            '**Sympathetic (T10–L1)** fibers reach the kidney via the lesser and least splanchnic nerves and the aorticorenal ganglion. They **constrict the afferent arteriole** and **release renin (β1)**, so sympathetic hyperactivity lowers RBF and GFR and drives RAAS.',
            'The kidney has **little or no functional parasympathetic supply**. Somatic findings come from the sympathetic levels: **T10–L1 paraspinals**, the **Chapman point** (1 inch superior and 1 inch lateral to the umbilicus; posteriorly between T12 and L1).',
            'A **psoas** spasm and **lower thoracic/upper lumbar** restriction often accompany renal irritation. Rib raising (T10–T12) and **lymphatic** techniques are adjuncts; treat the underlying cause first.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Interstitial osmolality in the kidney is highest in the:',
      choices: [
        { text: 'Outer cortex', why: 'About 300 mOsm/kg, near plasma.' },
        { text: 'Inner medulla near the papilla', why: 'Correct. About 1200 mOsm/kg.' },
        { text: 'Outer stripe of the outer medulla', why: 'Intermediate.' },
        { text: 'Renal columns of Bertin', why: 'Cortical tissue.' },
        { text: 'Renal pelvis lumen', why: 'Urine, not interstitium.' },
      ],
      answer: 1,
      explanation: 'The corticopapillary gradient increases toward the papilla.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which two features maintain the medullary osmotic gradient against washout?',
      choices: [
        { text: 'High medullary blood flow and straight capillaries', why: 'High flow would wash out solute.' },
        { text: 'Low medullary blood flow and hairpin vasa recta', why: 'Correct. Countercurrent exchange.' },
        { text: 'Fenestrated glomerular capillaries and podocytes', why: 'Filtration features.' },
        { text: 'Leaky proximal epithelium and brush border', why: 'Isosmotic reabsorption; does not build the gradient.' },
        { text: 'Renin release and afferent dilation', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Low flow + hairpin vasa recta preserve the solute that the TAL and urea recycling deposit.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The proximal tubule epithelium is classified as "leaky" because it:',
      choices: [
        { text: 'Has a transepithelial resistance below about 10 Ω·cm², allowing large paracellular flow', why: 'Correct.' },
        { text: 'Lacks tight junctions entirely', why: 'It has tight junctions; they are permeable.' },
        { text: 'Secretes protein into the lumen', why: 'Not the definition.' },
        { text: 'Has resistance above 50,000 Ω·cm²', why: 'That is tight epithelium (distal).' },
        { text: 'Is impermeable to water', why: 'Very water-permeable (aquaporin-1).' },
      ],
      answer: 0,
      explanation: 'Leaky = large-volume isosmotic reabsorption; tight = selective transport with gradients.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Compared with cortical nephrons, juxtamedullary nephrons have:',
      choices: [
        { text: 'Smaller glomeruli and short loops', why: 'Reversed.' },
        { text: 'Larger glomeruli, long loops reaching the papilla, and vasa recta', why: 'Correct.' },
        { text: 'No thick ascending limb', why: 'All nephrons have a TAL.' },
        { text: 'Glomeruli in the inner medulla', why: 'Glomeruli are in the cortex, at its border with the medulla.' },
        { text: 'About 80% of the nephron population', why: 'They are about 20%.' },
      ],
      answer: 1,
      explanation: 'Juxtamedullary = ~20%, long loops, concentrate urine.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Glomerular capillaries differ from all other systemic capillaries because they:',
      choices: [
        { text: 'Drain into a venule', why: 'They drain into the efferent arteriole.' },
        { text: 'Lie between two arterioles', why: 'Correct. That keeps hydrostatic pressure high along the bed.' },
        { text: 'Have continuous non-fenestrated endothelium', why: 'They are fenestrated.' },
        { text: 'Carry deoxygenated blood', why: 'No.' },
        { text: 'Run in hairpins beside the loop', why: 'That is the vasa recta.' },
      ],
      answer: 1,
      explanation: 'Two capillary beds in series: glomerular (filter) → peritubular/vasa recta.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'In tubuloglomerular feedback, an increase in NaCl delivery to the macula densa causes:',
      choices: [
        { text: 'Afferent arteriolar dilation and increased GFR', why: 'The opposite.' },
        { text: 'Afferent arteriolar constriction and decreased GFR', why: 'Correct.' },
        { text: 'Efferent constriction and increased GFR', why: 'That is the angiotensin II pattern.' },
        { text: 'Increased renin release', why: 'High NaCl suppresses renin.' },
        { text: 'Increased ADH release', why: 'Not part of TGF.' },
      ],
      answer: 1,
      explanation: '↑GFR → ↑NaCl at the macula densa → afferent constriction → ↓P_GC → ↓GFR.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which cells directly sense renal perfusion pressure and secrete renin?',
      choices: [
        { text: 'Macula densa cells', why: 'They sense tubular NaCl.' },
        { text: 'Juxtaglomerular cells of the afferent arteriole', why: 'Correct.' },
        { text: 'Extraglomerular mesangial cells', why: 'Function uncertain.' },
        { text: 'Principal cells', why: 'Aldosterone targets.' },
        { text: 'Podocytes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'JG cells: intrarenal baroreceptor + renin source.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which substance is normally filtered and then completely reabsorbed, so its excretion is zero?',
      choices: [
        { text: 'Albumin', why: 'Essentially not filtered in the first place.' },
        { text: 'Glucose', why: 'Correct. Filtered, then 100% reabsorbed in the PCT below Tm.' },
        { text: 'Creatinine', why: 'Filtered and slightly secreted; not reabsorbed.' },
        { text: 'Urea', why: 'About 50% reabsorbed.' },
        { text: 'PAH', why: 'Filtered and secreted.' },
      ],
      answer: 1,
      explanation: 'Glucose: 180 g filtered/day, 0 excreted.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which is an example of an endogenous substance that is secreted by the tubules?',
      choices: [
        { text: 'Glucose', why: 'Reabsorbed.' },
        { text: 'Creatinine', why: 'Correct. Also K⁺, H⁺, norepinephrine and dopamine.' },
        { text: 'Albumin', why: 'Not filtered or secreted.' },
        { text: 'Inulin', why: 'Exogenous, and neither secreted nor reabsorbed.' },
        { text: 'Penicillin', why: 'Secreted, but exogenous.' },
      ],
      answer: 1,
      explanation: 'Secreted: endogenous K⁺, H⁺, creatinine, catecholamines; exogenous PAH, salicylate, penicillin.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Excretion rate of a substance equals:',
      choices: [
        { text: 'Filtered load + reabsorption − secretion', why: 'Signs reversed.' },
        { text: 'Filtered load − reabsorption + secretion', why: 'Correct.' },
        { text: 'GFR × urine concentration', why: 'Not a valid identity.' },
        { text: 'Renal plasma flow × plasma concentration', why: 'That is delivery, not excretion.' },
        { text: 'Secretion − filtration', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Excreted = filtered − reabsorbed + secreted; filtered load = GFR × P.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The vasa recta arise from:',
      choices: [
        { text: 'Efferent arterioles of juxtamedullary nephrons', why: 'Correct.' },
        { text: 'Afferent arterioles of cortical nephrons', why: 'Afferents feed glomeruli.' },
        { text: 'Arcuate veins', why: 'Veins drain them.' },
        { text: 'Peritubular capillaries of the outer cortex', why: 'Those come from cortical efferents.' },
        { text: 'Segmental arteries directly', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Deep (juxtamedullary) efferents → vasa recta. Superficial efferents → peritubular capillaries.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'About how many nephrons does each human kidney contain?',
      choices: [
        { text: '10,000', why: 'Far too few.' },
        { text: '100,000', why: 'Too few.' },
        { text: 'About 1 million', why: 'Correct. About 2 million in both kidneys.' },
        { text: '10 million', why: 'Too many.' },
        { text: '100 million', why: 'Too many.' },
      ],
      answer: 2,
      explanation: 'The slide’s "800,000–1,000,000 in the kidneys" is a per-kidney figure.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 52-year-old man with heart failure starts high-dose furosemide. Despite large urine volumes, he cannot produce maximally concentrated urine during water deprivation. What is the mechanism?',
      choices: [
        { text: 'Blockade of NKCC2 in the TAL prevents NaCl from building the medullary gradient', why: 'Correct. No gradient, so no concentration.' },
        { text: 'Blockade of ENaC in the collecting duct', why: 'That is amiloride; it does not wash out the gradient.' },
        { text: 'Inhibition of ADH release from the posterior pituitary', why: 'ADH is intact; the target tissue lacks a gradient.' },
        { text: 'Damage to the glomerular slit diaphragm', why: 'Not a loop diuretic effect.' },
        { text: 'Increased vasa recta countercurrent exchange', why: 'Would preserve the gradient.' },
      ],
      answer: 0,
      explanation: 'Loop diuretics impair both concentrating and diluting ability; thiazides impair only dilution.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 60-year-old woman with CKD stage 3 starts ibuprofen for knee pain while on lisinopril and a diuretic. Creatinine rises from 1.4 to 2.6 mg/dL in a week. Which arteriolar changes best explain the drop in GFR?',
      choices: [
        { text: 'Afferent constriction (lost prostaglandins) plus efferent dilation (lost angiotensin II)', why: 'Correct. Both reduce glomerular hydrostatic pressure: the "triple whammy".' },
        { text: 'Afferent dilation plus efferent constriction', why: 'That would raise GFR.' },
        { text: 'Efferent constriction alone', why: 'Raises P_GC.' },
        { text: 'Increased TGF sensitivity alone', why: 'Not the main mechanism.' },
        { text: 'Increased vasa recta flow', why: 'Irrelevant to GFR.' },
      ],
      answer: 0,
      explanation: 'NSAIDs remove afferent vasodilation; ACE inhibitors remove efferent tone; volume depletion worsens it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 22-year-old woman has hypokalemia (2.9 mEq/L), metabolic alkalosis, normal blood pressure, and hypercalciuria. Renin and aldosterone are high. Which segment and transporter is most likely defective?',
      choices: [
        { text: 'TAL, NKCC2 (Bartter syndrome)', why: 'Correct. Acts like a loop diuretic: salt wasting, high renin, hypercalciuria.' },
        { text: 'DCT, NCC (Gitelman syndrome)', why: 'Gitelman causes hypocalciuria and hypomagnesemia.' },
        { text: 'Collecting duct, ENaC gain of function (Liddle syndrome)', why: 'Liddle causes hypertension with low renin and low aldosterone.' },
        { text: 'PCT, SGLT2', why: 'Familial renal glucosuria.' },
        { text: 'Collecting duct, V2 receptor', why: 'Nephrogenic DI.' },
      ],
      answer: 0,
      explanation: 'Bartter = "loop" (TAL, hypercalciuria). Gitelman = "thiazide" (DCT, hypocalciuria, low Mg²⁺).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'In a micropuncture experiment, tubular fluid flow past the macula densa is increased by perfusing the loop with isotonic saline. Which response in the same nephron is expected within seconds?',
      choices: [
        { text: 'Afferent arteriolar constriction and decreased single-nephron GFR', why: 'Correct. Tubuloglomerular feedback.' },
        { text: 'Increased renin release', why: 'High NaCl suppresses renin.' },
        { text: 'Efferent dilation and increased GFR', why: 'Wrong direction.' },
        { text: 'Increased ADH secretion', why: 'Systemic; not a local seconds-scale response.' },
        { text: 'Podocyte contraction increasing filtration', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'TGF stabilizes distal NaCl delivery by adjusting afferent tone.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 45-year-old man with hypertension is started on metoprolol. His plasma renin activity falls. Which mechanism explains the fall?',
      choices: [
        { text: 'Blockade of β1 receptors on JG cells', why: 'Correct. Sympathetic β1 input stimulates renin release.' },
        { text: 'Increased NaCl delivery to the macula densa', why: 'Not the main effect of β-blockade.' },
        { text: 'Direct inhibition of ACE', why: 'That is lisinopril.' },
        { text: 'Blockade of AT1 receptors', why: 'That is losartan (and it raises renin).' },
        { text: 'Increased afferent arteriolar pressure', why: 'Not the primary mechanism.' },
      ],
      answer: 0,
      explanation: 'Renin stimuli: low perfusion pressure, low macula densa NaCl, β1 sympathetic. β-blockers lower renin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A patient’s plasma X is 2 mg/mL and GFR is 100 mL/min. X is freely filtered. Urine X is 50 mg/mL with a urine flow of 2 mL/min. How is X handled?',
      choices: [
        { text: 'Net reabsorption, because excretion (100 mg/min) is less than the filtered load (200 mg/min)', why: 'Correct.' },
        { text: 'Net secretion, because urine concentration exceeds plasma concentration', why: 'Concentration alone does not decide it; water was reabsorbed.' },
        { text: 'Filtered only, because excretion equals the filtered load', why: '100 ≠ 200.' },
        { text: 'Not filtered', why: 'It is freely filtered by definition.' },
        { text: 'Net secretion of 100 mg/min', why: 'Sign wrong.' },
      ],
      answer: 0,
      explanation: 'Filtered = 100 × 2 = 200 mg/min. Excreted = 50 × 2 = 100 mg/min. So 100 mg/min was reabsorbed.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 34-year-old woman with bipolar disorder on lithium for 10 years has 6 L/day of dilute urine. Urine osmolality stays below 150 mOsm/kg after water deprivation and barely rises after desmopressin. Which statement is correct?',
      choices: [
        { text: 'Central DI; ADH production is absent', why: 'Desmopressin would correct central DI.' },
        { text: 'Nephrogenic DI; collecting duct principal cells do not respond to ADH', why: 'Correct. Lithium enters via ENaC and impairs V2/aquaporin-2 signaling.' },
        { text: 'Primary polydipsia; the medullary gradient is overconcentrated', why: 'Water deprivation would concentrate urine.' },
        { text: 'SIADH', why: 'SIADH causes concentrated urine and hyponatremia.' },
        { text: 'Osmotic diuresis from glucose', why: 'Urine osmolality would be higher.' },
      ],
      answer: 1,
      explanation: 'Lithium → nephrogenic DI. Treat with thiazides or amiloride (which blocks lithium entry via ENaC).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 48-year-old man has chronic stress-related hypertension. Structural exam shows bilateral T10–L1 paraspinal hypertonicity with tissue texture changes. From an osteopathic standpoint, sympathetic hyperactivity at these levels would most directly:',
      choices: [
        { text: 'Constrict the afferent arterioles and stimulate renin release via β1 receptors', why: 'Correct. Renal sympathetics come from T10–L1.' },
        { text: 'Dilate the efferent arterioles and suppress renin', why: 'Wrong direction.' },
        { text: 'Increase vagal tone to the kidney', why: 'The kidney has little functional parasympathetic supply.' },
        { text: 'Increase bladder detrusor contraction', why: 'Parasympathetic S2–S4.' },
        { text: 'Increase urine concentration via ADH', why: 'ADH is hypothalamic, not spinal.' },
      ],
      answer: 0,
      explanation: 'Renal sympathetics (T10–L1) → afferent constriction, renin release and Na⁺ retention. OMT adjuncts aim to normalize this tone.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
