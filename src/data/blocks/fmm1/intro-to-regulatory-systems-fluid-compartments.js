// Source: FMM1/Physiology.zip › PHY#1 - Intro to regulatory systems, fluid compartments Fall 2026.pptx — Fruzsina K. Johnson, MD (46 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const compSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The 60-40-20 rule for a 70 kg man. Total body water 42 L is 60 percent of body weight. Intracellular fluid 28 L, 40 percent of body weight, two thirds of total body water. Extracellular fluid 14 L, 20 percent of body weight, one third of total body water, divided into interstitial fluid 10.5 L (three quarters) and plasma 3.5 L (one quarter). The cell membrane separating ICF and ECF passes water but not electrolytes, so sodium is the effective osmole. The capillary wall separating interstitial fluid and plasma passes water and electrolytes but not protein, so albumin is the effective osmole">
<style>
.fc-t{fill:var(--ink);font-size:13px;font-weight:700}
.fc-s{fill:var(--muted);font-size:11px}
.fc-b{fill:var(--ink);font-size:12.5px;font-weight:700}
</style>
<text class="fc-t" x="340" y="18" text-anchor="middle">60-40-20: where 42 L of water lives in a 70-kg man</text>
<rect x="30" y="40" width="620" height="28" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="fc-b" x="340" y="59" text-anchor="middle">Total body water (TBW) = 60% of body weight = 42 L</text>
<rect x="30" y="86" width="410" height="120" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="fc-b" x="235" y="128" text-anchor="middle">Intracellular fluid (ICF)</text>
<text class="fc-s" x="235" y="148" text-anchor="middle">40% of body weight · ⅔ of TBW · 28 L</text>
<text class="fc-s" x="235" y="166" text-anchor="middle">K⁺, Mg²⁺, phosphate, protein</text>
<line x1="450" y1="80" x2="450" y2="212" stroke="var(--c4)" stroke-width="4"/>
<rect x="460" y="86" width="190" height="120" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fc-b" x="555" y="106" text-anchor="middle">ECF: 20% · ⅓ TBW · 14 L</text>
<rect x="468" y="116" width="118" height="82" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fc-b" x="527" y="146" text-anchor="middle">Interstitial</text>
<text class="fc-s" x="527" y="164" text-anchor="middle">¾ of ECF</text>
<text class="fc-s" x="527" y="180" text-anchor="middle">10.5 L</text>
<line x1="594" y1="112" x2="594" y2="202" stroke="var(--c1)" stroke-width="3" stroke-dasharray="5 3"/>
<rect x="600" y="116" width="44" height="82" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="fc-b" x="622" y="146" text-anchor="middle">PV</text>
<text class="fc-s" x="622" y="164" text-anchor="middle">¼</text>
<text class="fc-s" x="622" y="180" text-anchor="middle">3.5 L</text>
<rect x="30" y="226" width="300" height="92" rx="8" fill="var(--paper)" stroke="var(--c4)" stroke-width="2"/>
<text class="fc-b" x="180" y="246" text-anchor="middle">Cell membrane (ICF | ECF)</text>
<text class="fc-s" x="180" y="264" text-anchor="middle">water passes (aquaporins); ions do NOT</text>
<text class="fc-s" x="180" y="280" text-anchor="middle">effective osmole = Na⁺ (plasma osmolality)</text>
<text class="fc-s" x="180" y="296" text-anchor="middle">→ sets ICF vs ECF volume</text>
<rect x="350" y="226" width="300" height="92" rx="8" fill="var(--paper)" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 3"/>
<text class="fc-b" x="500" y="246" text-anchor="middle">Capillary wall (ISF | plasma)</text>
<text class="fc-s" x="500" y="264" text-anchor="middle">water and ions pass; protein does NOT</text>
<text class="fc-s" x="500" y="280" text-anchor="middle">effective osmole = albumin (oncotic pressure)</text>
<text class="fc-s" x="500" y="296" text-anchor="middle">vs capillary hydrostatic pressure</text>
</svg>`

const fbSvg = `
<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three control strategies. Negative feedback: a change is sensed and the response opposes it, restoring the set point; example body temperature or blood pressure. Positive feedback: the response amplifies the change until an endpoint; example oxytocin in labor (Ferguson reflex). Feedforward: the response starts before the change, in anticipation; example incretins raise insulin before glucose rises">
<style>
.fb-t{fill:var(--ink);font-size:13px;font-weight:700}
.fb-s{fill:var(--muted);font-size:11px}
.fb-b{fill:var(--ink);font-size:12.5px;font-weight:700}
</style>
<defs><marker id="fb-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="fb-t" x="340" y="18" text-anchor="middle">Three control strategies</text>
<g>
<rect x="20" y="34" width="200" height="176" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="fb-b" x="120" y="54" text-anchor="middle">Negative feedback</text>
<text class="fb-s" x="120" y="70" text-anchor="middle">responds AFTER a change,</text>
<text class="fb-s" x="120" y="84" text-anchor="middle">OPPOSES it → set point</text>
<path d="M40,130 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="var(--c3)" stroke-width="2"/>
<path d="M40,128 h140" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="fb-s" x="120" y="160" text-anchor="middle">most homeostatic loops:</text>
<text class="fb-s" x="120" y="174" text-anchor="middle">baroreflex, temperature,</text>
<text class="fb-s" x="120" y="188" text-anchor="middle">hormone axes (cortisol ⊣ ACTH)</text>
</g>
<g>
<rect x="240" y="34" width="200" height="176" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="fb-b" x="340" y="54" text-anchor="middle">Positive feedback</text>
<text class="fb-s" x="340" y="70" text-anchor="middle">responds AFTER a change,</text>
<text class="fb-s" x="340" y="84" text-anchor="middle">AMPLIFIES it → "explosive"</text>
<path d="M260,140 q40,0 70,-12 t60,-40" fill="none" stroke="var(--c1)" stroke-width="2.5" marker-end="url(#fb-ar)"/>
<text class="fb-s" x="340" y="160" text-anchor="middle">oxytocin in labor (Ferguson),</text>
<text class="fb-s" x="340" y="174" text-anchor="middle">Na⁺ channels in the AP upstroke,</text>
<text class="fb-s" x="340" y="188" text-anchor="middle">LH surge, clotting (beyond)</text>
</g>
<g>
<rect x="460" y="34" width="200" height="176" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fb-b" x="560" y="54" text-anchor="middle">Feedforward</text>
<text class="fb-s" x="560" y="70" text-anchor="middle">responds BEFORE the change,</text>
<text class="fb-s" x="560" y="84" text-anchor="middle">in anticipation</text>
<path d="M480,128 h50" stroke="var(--c4)" stroke-width="2.5" marker-end="url(#fb-ar)"/>
<text class="fb-s" x="555" y="118" text-anchor="start">meal</text>
<path d="M540,140 q30,-30 60,0" stroke="var(--c6)" stroke-width="2" fill="none"/>
<text class="fb-s" x="560" y="160" text-anchor="middle">gut incretins (GIP, GLP-1)</text>
<text class="fb-s" x="560" y="174" text-anchor="middle">raise insulin before glucose</text>
<text class="fb-s" x="560" y="188" text-anchor="middle">rises; anticipatory ↑HR in exercise</text>
</g>
</svg>`

export default {
  summary: [
    '**Homeostasis** (Cannon) = keeping the **internal environment** (the **extracellular fluid**, Claude Bernard) within a narrow range so every cell can live. Almost every organ system exists to do this, by exchanging with the outside world or by coordinating other systems (the **reproductive system** is the exception).',
    '**Control strategies:** **negative feedback** opposes a change (most loops); **positive feedback** amplifies it ("explosive": oxytocin in labor via the **Ferguson reflex**); **feedforward** acts **before** the change (incretins → **oral glucose gives a bigger insulin response than IV**). **Local (intrinsic)** control optimizes one organ; **systemic (extrinsic)** control (nervous, endocrine, neuroendocrine via the **hypothalamus**) coordinates many.',
    '**Osmosis** = water diffusing down its own concentration gradient across a membrane that blocks the solute. Osmotic pressure depends on **concentration × number of particles** (osmolarity). Only solutes that **can\'t cross** the membrane (**effective osmoles**) move water. **Estimated plasma osmolality = 2[Na⁺] + glucose/18 + BUN/2.8** (~285–295); a **gap > 10** points to unmeasured osmoles (toxic alcohols).',
    '**60-40-20 rule:** TBW **60%** of body weight (higher in infants, lower in women, elderly and obese), ICF **40%** (⅔), ECF **20%** (⅓; **interstitial ¾, plasma ¼**). **Transcellular fluid** (CSF, synovial) sits behind tight epithelium; **third spacing** = ECF pooling in pleura/peritoneum (ascites).',
    '**Two membranes, two effective osmoles:** the **cell membrane** passes water but not ions, so **Na⁺** (plasma osmolality) sets **ICF vs ECF** volume; the **capillary wall** passes water and ions but not protein, so **albumin** (oncotic pressure) vs **capillary hydrostatic pressure** sets **plasma vs interstitial** volume.',
  ],
  sections: [
    {
      id: 'homeostasis',
      title: 'Homeostasis and the internal environment',
      nodes: [
        {
          type: 'p',
          text: 'A single-celled organism does everything itself because it touches the outside world directly. In a multicellular organism, almost every cell touches only the **extracellular fluid (ECF)**, which Claude Bernard called the **internal environment**: cells take up nutrients from it and dump wastes into it. **Homeostasis** (Walter Cannon) is keeping the ECF\'s physical variables (temperature, pressure) and chemical variables (pH, ions, nutrients) within a **narrow range** that is optimal for cells, while the external environment swings widely.',
        },
        {
          type: 'p',
          text: '"All for one, and one for all": organ systems specialize in particular exchanges (lungs: O₂/CO₂; GI: nutrients; kidneys: water, electrolytes, wastes) or in coordination (nervous and endocrine systems) for the good of all cells. **Physiology is the study of homeostasis.** The one system that doesn\'t serve the individual\'s homeostasis is the **reproductive** system.',
        },
        { type: 'svg', title: 'Negative, positive and feedforward control', svg: fbSvg },
        {
          type: 'table',
          head: ['Strategy', 'Timing', 'Effect', 'Lecture example'],
          rows: [
            ['**Negative feedback**', 'After the change', '**Opposes** the change, restores balance (dynamic steady state)', 'The majority of homeostatic regulation'],
            ['**Positive feedback**', 'After the change', '**Amplifies** the change (explosive); much rarer, but fairly common in immune and (neuro)hormonal systems', '**Oxytocin release during birth** (Ferguson reflex: cervical stretch → oxytocin → stronger contractions → more stretch)'],
            ['**Feedforward**', '**Before** the change', 'Prepares the body for an anticipated change', '**Insulin** secretion during a meal via gut hormones (GIP, GLP-1)'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Positive feedback: the Ferguson reflex during birth.', identify: ['Fetal head stretches cervix', 'Nerve impulses to brain', 'Posterior pituitary releases oxytocin', 'Stronger contractions'] },
        { type: 'slide', n: 14, caption: 'Feedforward: incretins raise insulin before glucose rises; oral glucose evokes more insulin than IV.', identify: ['GIP, GLP-1 from gut', 'Insulin response, oral vs IV'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why oral glucose beats IV glucose for insulin release (the incretin effect)',
          text: 'Glucose in the gut lumen triggers **K cells** (duodenum) to release **GIP** and **L cells** (ileum, colon) to release **GLP-1**. Both act on β-cell GPCRs (Gs → cAMP) to amplify glucose-stimulated insulin release. IV glucose bypasses the gut, so it gets no incretin boost: the same blood glucose produces less insulin. That is the basis for **GLP-1 agonists** (semaglutide, liraglutide) and **DPP-4 inhibitors** (-gliptins) in type 2 diabetes.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Control by location',
          head: ['Type', 'Where it acts', 'Purpose', 'Example'],
          rows: [
            ['**Local (intrinsic)**', 'Inherent to one organ; doesn\'t directly affect others', 'Optimize that organ\'s function', '**Local regulation of muscle blood flow** (metabolic vasodilation)'],
            ['**Systemic (extrinsic)**', 'Outside the organ; affects many organs at once', 'Coordinate organs toward the body\'s current needs', '**Nervous** and **endocrine** systems (+ **neuroendocrine**)'],
          ],
        },
        {
          type: 'table',
          title: 'The systemic regulators',
          head: ['System', 'Input', 'Output'],
          rows: [
            ['**Somatic nervous system**', 'Somatosensory (touch, heat, pain), special senses', '**Skeletal muscle**'],
            ['**Autonomic nervous system**', 'Visceral sensory (blood pressure, plasma osmolality)', '**Cardiac and smooth muscle, glands**'],
            ['**Endocrine system**', 'Ductless glands release hormones into blood → distant targets', 'Slower, longer-lasting effects'],
            ['**Neuroendocrine (hypothalamus)**', 'CNS, hypothalamic receptors, feedback from peripheral glands', 'Autonomic, somatic and pituitary output: **THE link** between nervous and endocrine systems'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Osteopathic tenets as homeostasis',
          items: [
            '"The body possesses **self-regulatory mechanisms** that are self-healing in nature" is a restatement of homeostasis.',
            '"The body is a **unit**": dysfunction of one system disrupts homeostasis for all (e.g., sudden cardiac pump failure injures the brain within minutes; circulatory **shock** → **multiple organ failure**).',
            '"**Structure and function** are interrelated": somatic dysfunction can alter autonomic tone and visceral function; OMT aims to remove obstacles to the body\'s own regulation.',
          ],
        },
        {
          type: 'table',
          title: 'Clinical points about homeostasis',
          head: ['Principle', 'Meaning'],
          rows: [
            ['Deviations diagnose', 'Each organ system guards particular variables (kidney: Na⁺, K⁺, osmolality; lungs: Pco₂, pH), so characteristic deviations point to the failing organ'],
            ['Symptoms are often compensation', 'Many signs reflect the **compensatory response**, not the primary problem: ↓ cardiac output → **↑ heart rate**'],
            ['Magnitude = severity', 'Size of the deviation estimates severity (degree of fever, WBC count)'],
            ['**Homeostenosis** (Jack Rowe)', '"Normal" aging = gradual loss of homeostatic reserve starting in early adulthood; redundancy hides it until the loss is extensive, then a small stress tips the elderly patient into failure'],
          ],
        },
      ],
    },
    {
      id: 'osmosis',
      title: 'Osmosis, osmolarity and effective osmoles',
      nodes: [
        {
          type: 'p',
          text: 'Start with water itself: pure water is 100% water; normal saline (0.9% NaCl) is 99.1% water. As solute rises, **water concentration falls**. **Osmosis** is water diffusing **down its own concentration gradient** across a **semipermeable membrane** (permeable to water, not to the solute). The saline side exerts **osmotic pressure** (a "sucking" pressure) that draws water in; Na⁺ and Cl⁻ act as **effective osmoles** because they can\'t cross.',
        },
        {
          type: 'table',
          head: ['Term', 'Definition'],
          rows: [
            ['**Osmotic pressure** (van \'t Hoff: π = nCRT)', 'Set mainly by **solute concentration (C)** and **number of particles per molecule (n)**; R, T constant'],
            ['**Osmolarity**', 'Osmoles **per liter of solution** = concentration × number of dissociated particles. 1 mmol/L NaCl = **2 mOsm/L**'],
            ['**Osmolality**', 'Osmoles **per kg of solvent**. Since 1 L water ≈ 1 kg, **used interchangeably** in medicine'],
            ['**Effective osmole**', 'A solute that **cannot cross** the membrane in question, so it holds water on its side'],
            ['**Ineffective osmole**', 'Crosses freely (e.g., **urea** across cell membranes): contributes to osmolality but doesn\'t shift water (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Ideal vs real solutions',
          text: 'Body fluids aren\'t ideal solutions: NaCl doesn\'t dissociate completely and ions interact (the osmotic coefficient is ~0.93), so measured osmolality is a bit less than the arithmetic predicts. Boards ignore this; so does the lecture.',
        },
        {
          type: 'p',
          text: 'Clinically, the **basic metabolic panel** contains the main plasma (ECF) osmoles. **Na⁺** is the most abundant, and it is **doubled** to account for its accompanying anions (Cl⁻, HCO₃⁻). Glucose and urea are converted from mg/dL to mmol/L by dividing by their molecular weights/10 (18 and 2.8).',
        },
        { type: 'slide', n: 40, caption: 'Estimated plasma osmolality from the basic metabolic panel.', identify: ['2 × [Na⁺]', 'Glucose ÷ 18', 'BUN ÷ 2.8'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Estimated osmolality and the osmolal gap',
          items: [
            '**Estimated P_osm = 2[Na⁺] + glucose/18 + BUN/2.8** (≈ 2[Na⁺] + 0.055·glucose + 0.36·BUN). Normal ≈ **285–295 mOsm/kg**.',
            '**Osmolal gap = measured − estimated.** Normal is about **≤ 10**.',
            'An elevated gap means **unmeasured osmoles**: **ethanol**, **methanol**, **ethylene glycol**, isopropyl alcohol, mannitol, propylene glycol.',
            'Methanol and ethylene glycol give **high gap + high anion gap metabolic acidosis** (toxic metabolites); isopropyl alcohol gives a gap with **no acidosis** and ketosis.',
            '**Effective** osmolality (tonicity) = 2[Na⁺] + glucose/18: **urea doesn\'t count**, because it crosses cell membranes (so uremia doesn\'t shrink cells).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'compartments',
      title: 'Body fluid compartments',
      nodes: [
        {
          type: 'p',
          text: '**Total body water** is about **60% of body weight**. Because **fat contains very little water**, TBW is **higher in infants** (~75%) and falls with age, is **lower in women** than men at every age, and is **much lower in obese** people. For the same reason many **drug doses are based on lean body mass**, not total weight.',
        },
        { type: 'svg', title: 'The 60-40-20 rule', svg: compSvg },
        { type: 'slide', n: 33, caption: '"You need to know these proportions!" Volumes for a typical 70-kg man.', identify: ['TBW 42 L', 'ICF 28 L', 'ECF 14 L', 'ISF 10.5 L', 'Plasma 3.5 L'] },
        {
          type: 'table',
          title: 'Other "spaces"',
          head: ['Space', 'What it is', 'Key point'],
          rows: [
            ['**Transcellular fluid**', 'Fluid behind **tight epithelium**: CSF, synovial fluid (also aqueous humor, GI secretions; beyond)', 'Volume and composition set by **epithelial transport**, not by osmosis'],
            ['**Third space**', 'Pathologic ECF pooling where fluid doesn\'t normally collect and isn\'t easily reabsorbed', '**Ascites** (liver disease), pleural effusion; still counts as ECF but is functionally lost from the circulation'],
          ],
        },
        { type: 'slide', n: 36, caption: 'Three membranes with different permeability separate the compartments.', identify: ['Cell membrane (ICF | ECF)', 'Capillary membrane (ISF | plasma)', 'Epithelium (transcellular fluid)'] },
        {
          type: 'table',
          head: ['Barrier', 'Water', 'Electrolytes', 'Proteins', 'Effective osmole → what it sets'],
          rows: [
            ['**Cell membrane** (ICF | ECF)', 'Yes (aquaporins)', '**No** (only via regulated transporters)', 'No', '**Na⁺** → **ICF vs ECF** volume'],
            ['**Capillary wall** (ISF | plasma)', 'Yes', '**Yes**', '**No**', '**Albumin** (oncotic pressure) → **plasma vs ISF** volume'],
            ['**Tight epithelium** (transcellular)', 'Regulated', 'Regulated', 'Regulated', 'Epithelial transport, not osmosis'],
          ],
        },
      ],
    },
    {
      id: 'icf-ecf',
      title: 'Water between cells and ECF: plasma osmolality rules',
      nodes: [
        {
          type: 'p',
          text: 'Because the cell membrane passes water freely but not electrolytes, water moves until **ICF and ECF osmolality are equal**. Changes start in the ECF (where we drink, infuse, sweat and excrete), and water then shifts across cell membranes. **Plasma Na⁺ concentration is therefore the main determinant of cell volume.** A drop in plasma osmolality swells cells (cerebral edema in acute hyponatremia); a rise shrinks them.',
        },
        {
          type: 'table',
          title: 'Volume changes after common disturbances (Darrow-Yannet, beyond lecture)',
          head: ['Event', 'ECF volume', 'ICF volume', 'Body osmolality'],
          rows: [
            ['**Isotonic** saline infusion / isotonic loss (diarrhea, hemorrhage)', '↑ / ↓', 'No change', 'No change'],
            ['**Hypertonic** saline infusion / excess NaCl intake', '↑', '↓ (water leaves cells)', '↑'],
            ['**Hypotonic** gain (SIADH, water intoxication)', '↑', '↑', '↓'],
            ['**Hypotonic** loss: water loss (sweating, diabetes insipidus, dehydration)', '↓', '↓', '↑'],
            ['**Hypertonic** loss: adrenal insufficiency (NaCl loss)', '↓', '↑', '↓'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why normal saline expands plasma but D5W barely does',
          text: '**0.9% saline** is isotonic and its Na⁺ stays in the ECF, so all of it stays extracellular: ~¼ stays in plasma, ¾ moves to the interstitium. **D5W** (5% dextrose) is isotonic in the bag, but the glucose is metabolized, leaving **free water** that distributes across **total body water** (⅔ into cells), so only ~1/12 stays in plasma. Use isotonic crystalloid for volume, free water for a free-water deficit. Too much free water (or hypotonic fluids in a patient with high ADH) → **hyponatremia**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'capillary',
      title: 'Water between plasma and interstitium: oncotic vs hydrostatic pressure',
      nodes: [
        {
          type: 'p',
          text: 'The capillary wall lets water and electrolytes through but not **plasma proteins**, so plasma proteins (mostly **albumin**) are the effective osmoles there. Two forces dominate: **capillary hydrostatic (blood) pressure** pushes fluid **out** (regulated by arteriolar and venous resistance), and **plasma colloid osmotic (oncotic) pressure** pulls fluid **in** (set by plasma protein, chiefly albumin). Normally they are close to balance; the small net filtration is returned by **lymphatics**.',
        },
        { type: 'slide', n: 44, caption: 'Capillary fluid exchange: hydrostatic pressure out, oncotic pressure in, lymph drains the excess.', identify: ['Arteriole end (filtration)', 'Venule end (reabsorption)', 'Oncotic pressure', 'Lymphatic'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Starling equation and the four causes of edema',
          items: [
            '**J_v = K_f [(P_c − P_i) − σ(π_c − π_i)]**: positive = filtration out of the capillary.',
            '**↑ Capillary hydrostatic pressure (P_c):** heart failure, venous obstruction (DVT), volume overload, arteriolar dilation (dihydropyridine CCB ankle edema).',
            '**↓ Plasma oncotic pressure (π_c):** **nephrotic syndrome** (albumin lost in urine), **cirrhosis** (albumin not made), protein malnutrition (kwashiorkor).',
            '**↑ Capillary permeability (K_f, ↓σ):** inflammation, burns, sepsis, angioedema.',
            '**↓ Lymphatic drainage:** lymph node dissection/radiation, filariasis, tumor.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Lymphatic OMT and edema',
          text: 'Lymphatic techniques (thoracic inlet release, thoracic/pedal pump, redoming the diaphragm) aim to improve the drainage limb of capillary fluid exchange: open the terminal outflow (thoracic inlet) first, then increase pressure gradients. They help edema from impaired drainage or immobility, but don\'t fix a low-albumin or high-hydrostatic cause; treat that cause. Avoid lymphatic pumps with untreated **DVT** (embolism risk) or certain cancers.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Claude Bernard\'s "internal environment" refers to:',
      choices: [
        { text: 'The intracellular fluid', why: 'Cells live in the ECF; they don\'t live in their own cytoplasm.' },
        { text: 'The extracellular fluid', why: 'Correct.' },
        { text: 'Plasma only', why: 'Plasma is one part of the ECF.' },
        { text: 'The gut lumen', why: 'Technically the external environment.' },
        { text: 'Transcellular fluid', why: 'A specialized compartment.' },
      ],
      answer: 1,
      explanation: 'Every cell exchanges with the **ECF**, the internal environment that homeostasis protects.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which is an example of positive feedback?',
      choices: [
        { text: 'Baroreceptor reflex after a drop in blood pressure', why: 'Negative feedback.' },
        { text: 'Oxytocin release during labor', why: 'Correct.' },
        { text: 'Insulin release from incretins during a meal', why: 'Feedforward.' },
        { text: 'Cortisol suppressing ACTH', why: 'Negative feedback.' },
        { text: 'Shivering when cold', why: 'Negative feedback.' },
      ],
      answer: 1,
      explanation: 'Cervical stretch → oxytocin → contractions → more stretch (**Ferguson reflex**) until delivery ends the loop.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Oral glucose produces a larger insulin response than the same glucose given IV. This is an example of:',
      choices: [
        { text: 'Negative feedback', why: 'Feedback acts after glucose rises.' },
        { text: 'Positive feedback', why: 'Not amplification of a deviation.' },
        { text: 'Feedforward regulation', why: 'Correct.' },
        { text: 'Local intrinsic regulation', why: 'Systemic hormonal control.' },
        { text: 'Homeostenosis', why: 'Age-related loss of reserve.' },
      ],
      answer: 2,
      explanation: 'Gut incretins (GIP, GLP-1) prime β-cells **before** plasma glucose rises.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'What is the osmolarity of a 150 mmol/L NaCl solution (assume complete dissociation)?',
      choices: [
        { text: '75 mOsm/L', why: 'Halved instead of doubled.' },
        { text: '150 mOsm/L', why: 'Ignores dissociation.' },
        { text: '300 mOsm/L', why: 'Correct.' },
        { text: '450 mOsm/L', why: 'NaCl gives 2 particles, not 3.' },
        { text: '600 mOsm/L', why: 'Multiplied twice.' },
      ],
      answer: 2,
      explanation: 'Osmolarity = concentration × particles = 150 × 2.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In a 70-kg man, what is the approximate plasma volume?',
      choices: [
        { text: '42 L', why: 'Total body water.' },
        { text: '28 L', why: 'ICF.' },
        { text: '14 L', why: 'ECF.' },
        { text: '10.5 L', why: 'Interstitial fluid.' },
        { text: '3.5 L', why: 'Correct. ¼ of ECF.' },
      ],
      answer: 4,
      explanation: 'TBW 42 → ICF 28 + ECF 14 → ISF 10.5 + plasma 3.5.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Total body water as a fraction of body weight is lowest in:',
      choices: [
        { text: 'A newborn', why: 'Highest (~75%).' },
        { text: 'A lean young man', why: '~60%.' },
        { text: 'A lean young woman', why: 'Lower than men, but not lowest here.' },
        { text: 'An obese elderly woman', why: 'Correct. More fat, older, female.' },
        { text: 'A muscular athlete', why: 'Muscle is water-rich.' },
      ],
      answer: 3,
      explanation: 'Fat holds little water: TBW falls with fat, age and female sex.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which solute is the main effective osmole across the capillary wall?',
      choices: [
        { text: 'Sodium', why: 'Crosses the capillary wall freely.' },
        { text: 'Glucose', why: 'Crosses freely.' },
        { text: 'Albumin', why: 'Correct.' },
        { text: 'Urea', why: 'Crosses freely.' },
        { text: 'Chloride', why: 'Crosses freely.' },
      ],
      answer: 2,
      explanation: 'Capillaries block protein → **albumin** sets plasma **oncotic** pressure.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which solute is the main determinant of water distribution between ICF and ECF?',
      choices: [
        { text: 'Albumin', why: 'Determines plasma vs interstitium.' },
        { text: 'Sodium', why: 'Correct.' },
        { text: 'Urea', why: 'Crosses cell membranes (ineffective osmole).' },
        { text: 'Potassium', why: 'Main ICF cation, but plasma [Na⁺] is what we regulate and measure.' },
        { text: 'Bicarbonate', why: 'Minor contributor.' },
      ],
      answer: 1,
      explanation: 'Na⁺ is confined to the ECF by the cell membrane → plasma osmolality ≈ 2[Na⁺].',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Cerebrospinal fluid is classified as:',
      choices: [
        { text: 'Intracellular fluid', why: 'It is outside cells.' },
        { text: 'Plasma', why: 'Separate compartment.' },
        { text: 'Transcellular fluid', why: 'Correct.' },
        { text: 'Third-space fluid', why: 'Third space is pathologic pooling.' },
        { text: 'Interstitial fluid', why: 'CSF sits behind a tight epithelium (choroid plexus).' },
      ],
      answer: 2,
      explanation: 'Transcellular fluids (CSF, synovial) are set by epithelial transport, not simple osmosis.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which is the correct estimate of plasma osmolality (Na⁺ in mEq/L; glucose and BUN in mg/dL)?',
      choices: [
        { text: '[Na⁺] + glucose/18 + BUN/2.8', why: 'Na⁺ must be doubled for its anions.' },
        { text: '2[Na⁺] + glucose/18 + BUN/2.8', why: 'Correct.' },
        { text: '2[Na⁺] + glucose/2.8 + BUN/18', why: 'Divisors swapped.' },
        { text: '2[Na⁺] + [K⁺] + [Cl⁻]', why: 'Double-counts anions; ignores glucose and urea.' },
        { text: '[Na⁺] + [Cl⁻] + [HCO₃⁻]', why: 'Not the standard estimate.' },
      ],
      answer: 1,
      explanation: '≈ 2(140) + 90/18 + 14/2.8 ≈ 290 mOsm/kg.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'An increase in heart rate after a myocardial infarction that reduces stroke volume is best described as:',
      choices: [
        { text: 'The primary disease', why: 'The primary problem is pump failure.' },
        { text: 'A compensatory homeostatic response', why: 'Correct.' },
        { text: 'Positive feedback', why: 'It opposes the drop in cardiac output.' },
        { text: 'Feedforward', why: 'It follows the change.' },
        { text: 'Homeostenosis', why: 'Age-related reserve loss.' },
      ],
      answer: 1,
      explanation: 'Many signs are **compensation** (negative feedback restoring cardiac output), not the disease itself.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which osteopathic tenet most directly restates the concept of homeostasis?',
      choices: [
        { text: 'The body is a unit', why: 'Related, but about integration.' },
        { text: 'The body possesses self-regulatory mechanisms that are self-healing in nature', why: 'Correct.' },
        { text: 'Structure and function are reciprocally interrelated', why: 'Related, but about structure.' },
        { text: 'Rational treatment is based on these principles', why: 'The application tenet.' },
        { text: 'The rule of the artery is supreme', why: 'Still\'s principle, not one of the four tenets.' },
      ],
      answer: 1,
      explanation: 'Self-regulation = homeostasis.',
      omm: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old man is brought in after drinking an unknown liquid from his garage. He is confused; RR 28/min. Na⁺ 140 mEq/L, glucose 90 mg/dL, BUN 14 mg/dL, HCO₃⁻ 10 mEq/L, Cl⁻ 102 mEq/L. Measured serum osmolality is 330 mOsm/kg. Urinalysis shows envelope-shaped crystals. Which is the best explanation?',
      choices: [
        { text: 'Ethylene glycol: elevated osmolal gap and high anion gap acidosis', why: 'Correct.' },
        { text: 'Isopropyl alcohol: high gap with severe acidosis', why: 'Isopropanol causes ketosis without acidosis.' },
        { text: 'Diabetic ketoacidosis', why: 'Glucose is normal.' },
        { text: 'Pseudohyponatremia', why: 'Na⁺ is normal.' },
        { text: 'Hypertonic saline infusion', why: 'Na⁺ would be high.' },
      ],
      answer: 0,
      explanation: 'Estimated = 280 + 5 + 5 = 290; **gap = 40** (unmeasured osmole). Anion gap = 140 − 112 = 28. Calcium oxalate crystals → **ethylene glycol**; treat with fomepizole ± dialysis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 45-year-old woman with nephrotic syndrome has pitting edema of her legs and periorbital swelling. Serum albumin is 1.8 g/dL. Which change in Starling forces explains her edema?',
      choices: [
        { text: 'Increased capillary hydrostatic pressure', why: 'Heart failure mechanism.' },
        { text: 'Decreased plasma oncotic pressure', why: 'Correct.' },
        { text: 'Increased interstitial oncotic pressure from inflammation', why: 'Permeability edema.' },
        { text: 'Lymphatic obstruction', why: 'Not suggested.' },
        { text: 'Increased plasma osmolality', why: 'Would pull water out of cells, not cause edema.' },
      ],
      answer: 1,
      explanation: 'Albumin is the capillary\'s effective osmole; losing it lets hydrostatic pressure win → interstitial fluid accumulates.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 70-kg man has a 1-L hemorrhage and receives 1 L of D5W. Approximately how much of the infused volume remains in his plasma after the glucose is metabolized?',
      choices: [
        { text: '1,000 mL', why: 'Would require a colloid that stays intravascular.' },
        { text: '750 mL', why: 'Interstitial share, not plasma.' },
        { text: '250 mL', why: 'Isotonic saline would leave ~250 mL in plasma.' },
        { text: 'About 80 mL', why: 'Correct.' },
        { text: '0 mL', why: 'Some stays.' },
      ],
      answer: 3,
      explanation: 'Free water spreads over TBW: ⅓ ECF × ¼ plasma = **1/12** ≈ 83 mL. Use isotonic crystalloid or blood for volume.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 23-year-old marathon runner drinks large volumes of water during a race. She becomes confused and vomits; serum Na⁺ is 121 mEq/L. Compared with before the race, what happened to her ICF and ECF volumes and to body osmolality?',
      choices: [
        { text: 'ECF ↑, ICF ↑, osmolality ↓', why: 'Correct.' },
        { text: 'ECF ↑, ICF ↓, osmolality ↑', why: 'Hypertonic gain.' },
        { text: 'ECF ↓, ICF ↓, osmolality ↑', why: 'Water loss/dehydration.' },
        { text: 'ECF ↑, ICF unchanged, osmolality unchanged', why: 'Isotonic gain.' },
        { text: 'ECF ↓, ICF ↑, osmolality ↓', why: 'Salt loss (adrenal insufficiency).' },
      ],
      answer: 0,
      explanation: 'Hypotonic gain: ECF osmolality falls, water moves into cells → **cerebral edema** (confusion, vomiting).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'An 84-year-old woman who lived independently develops delirium, a fall and acute kidney injury after a mild urinary tract infection that her 40-year-old daughter would have shrugged off. Which concept best explains the difference?',
      choices: [
        { text: 'Positive feedback', why: 'Not the concept.' },
        { text: 'Homeostenosis: age-related loss of homeostatic reserve', why: 'Correct.' },
        { text: 'Feedforward regulation', why: 'Not the concept.' },
        { text: 'Third spacing', why: 'Fluid pooling.' },
        { text: 'Transcellular fluid shift', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: '**Homeostenosis** (Rowe): reserves shrink from early adulthood; redundancy hides it until a modest stressor exceeds the remaining capacity.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 56-year-old man with alcoholic cirrhosis has a distended abdomen with shifting dullness. Paracentesis removes 6 L of fluid. How is this fluid classified, and what is the main reason it accumulated?',
      choices: [
        { text: 'Transcellular fluid; epithelial secretion', why: 'Ascites is a third space, not a transcellular compartment.' },
        { text: 'Third-space ECF; portal hypertension plus low albumin', why: 'Correct.' },
        { text: 'ICF; cell lysis', why: 'Not intracellular.' },
        { text: 'Plasma; vascular leak', why: 'Outside vessels.' },
        { text: 'Lymph; thoracic duct obstruction', why: 'Chylous ascites is a different cause.' },
      ],
      answer: 1,
      explanation: '**Third spacing** (lecture\'s example): ECF pooled in the peritoneum from ↑ hydrostatic (portal) pressure and ↓ oncotic pressure (albumin not made).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 62-year-old man with heart failure has bilateral pitting ankle edema. On osteopathic exam he has a restricted thoracic inlet and a flattened diaphragm. Lymphatic OMT is planned. Which is the correct principle?',
      choices: [
        { text: 'Start with pedal pump before releasing the thoracic inlet', why: 'Open the outflow (thoracic inlet) first.' },
        { text: 'Release the thoracic inlet first, then use techniques that improve pressure gradients; OMT supports, but doesn\'t replace, treating the high hydrostatic pressure', why: 'Correct.' },
        { text: 'Lymphatic pump fixes the low oncotic pressure', why: 'His mechanism is high hydrostatic pressure; OMT doesn\'t change albumin.' },
        { text: 'Lymphatic techniques are absolutely contraindicated in heart failure', why: 'Used cautiously; untreated DVT is a key contraindication.' },
        { text: 'Edema from heart failure is due to increased capillary permeability', why: 'It is mainly hydrostatic.' },
      ],
      answer: 1,
      explanation: 'Starling: ↑ venous/capillary hydrostatic pressure → filtration exceeds lymph return. Open the terminal lymphatic drainage first; diuretics treat the cause.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 31-year-old woman with poorly controlled type 1 diabetes has glucose 900 mg/dL, Na⁺ 128 mEq/L and BUN 28 mg/dL. Which best describes her plasma osmolality and the direction of water movement?',
      choices: [
        { text: 'Low osmolality; water moves into cells', why: 'Glucose raises osmolality despite low Na⁺.' },
        { text: 'High osmolality (~316 mOsm/kg); water moves out of cells, diluting plasma Na⁺', why: 'Correct.' },
        { text: 'Normal osmolality; no water shift', why: 'Glucose adds 50 mOsm.' },
        { text: 'High osmolality from urea, which pulls water out of cells', why: 'Urea is an ineffective osmole.' },
        { text: 'Low osmolality from sodium loss alone', why: 'Ignores glucose.' },
      ],
      answer: 1,
      explanation: '2(128) + 900/18 + 28/2.8 = 256 + 50 + 10 = **316**. Glucose is an effective osmole (without insulin): water leaves cells → **dilutional (translocational) hyponatremia**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
