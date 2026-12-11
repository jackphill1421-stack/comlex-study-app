// Source: FMM3/Biochemistry_export (1).zip › Acidoses and alkaloses LG (10-22 11am).pptx — FMM3 Biochemistry (24 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const metSvg = `<svg viewBox="0 0 680 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Subtypes of metabolic acid-base disorders. Metabolic acidosis: calculate the anion gap, sodium minus chloride plus bicarbonate, normal 12 plus or minus 2. A high anion gap (normochloremic) acidosis adds an unmeasured anion: lactate, ketoacids (beta-hydroxybutyrate, acetoacetate), formate from methanol, glycolate and oxalate from ethylene glycol, salicylate, and sulfate, phosphate, urate and hippurate in renal failure. A normal anion gap (hyperchloremic) acidosis loses bicarbonate and retains chloride: diarrhea, renal tubular acidosis, added HCl or ammonium chloride. Metabolic alkalosis: check spot urine chloride. Below 10 is chloride-responsive (saline-responsive): vomiting or nasogastric suction, prior diuretic use. Above 20 is chloride-resistant: aldosterone excess, severe potassium deficiency, current diuretic use, Bartter syndrome."><defs><marker id="ma-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="var(--muted)"/></marker></defs><style>.ma-h{fill:var(--ink);font-size:13px;font-weight:700}.ma-b{fill:var(--ink);font-size:12px;font-weight:700}.ma-v{fill:var(--ink);font-size:11.5px}.ma-s{fill:var(--muted);font-size:10.5px}</style>
<rect x="20" y="14" width="310" height="34" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ma-h" x="175" y="36" text-anchor="middle">Metabolic acidosis (↓ HCO₃⁻)</text>
<rect x="350" y="14" width="310" height="34" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ma-h" x="505" y="36" text-anchor="middle">Metabolic alkalosis (↑ HCO₃⁻)</text>
<text class="ma-b" x="175" y="70" text-anchor="middle">Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻)</text>
<text class="ma-s" x="175" y="86" text-anchor="middle">normal 12 ± 2 (lab range 8–16)</text>
<text class="ma-b" x="505" y="70" text-anchor="middle">Spot urine Cl⁻</text>
<text class="ma-s" x="505" y="86" text-anchor="middle">is chloride being lost or retained?</text>
<line x1="120" y1="92" x2="95" y2="110" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ma-ar)"/>
<line x1="230" y1="92" x2="255" y2="110" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ma-ar)"/>
<line x1="450" y1="92" x2="425" y2="110" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ma-ar)"/>
<line x1="560" y1="92" x2="585" y2="110" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ma-ar)"/>
<rect x="20" y="112" width="150" height="250" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ma-b" x="95" y="132" text-anchor="middle">High AG</text>
<text class="ma-s" x="95" y="147" text-anchor="middle">(normochloremic)</text>
<text class="ma-v" x="30" y="170" text-anchor="start">Lactic acidosis</text>
<text class="ma-s" x="30" y="184" text-anchor="start">lactate</text>
<text class="ma-v" x="30" y="202" text-anchor="start">Ketoacidosis (DKA)</text>
<text class="ma-s" x="30" y="216" text-anchor="start">β-OHB, acetoacetate</text>
<text class="ma-v" x="30" y="234" text-anchor="start">Methanol</text>
<text class="ma-s" x="30" y="248" text-anchor="start">formate</text>
<text class="ma-v" x="30" y="266" text-anchor="start">Ethylene glycol</text>
<text class="ma-s" x="30" y="280" text-anchor="start">glycolate, oxalate</text>
<text class="ma-v" x="30" y="298" text-anchor="start">Salicylate</text>
<text class="ma-s" x="30" y="312" text-anchor="start">salicylate, lactate</text>
<text class="ma-v" x="30" y="330" text-anchor="start">Renal failure</text>
<text class="ma-s" x="30" y="344" text-anchor="start">SO₄²⁻, PO₄³⁻, urate</text>
<rect x="180" y="112" width="150" height="250" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ma-b" x="255" y="132" text-anchor="middle">Normal AG</text>
<text class="ma-s" x="255" y="147" text-anchor="middle">(hyperchloremic)</text>
<text class="ma-v" x="190" y="170" text-anchor="start">Diarrhea</text>
<text class="ma-s" x="190" y="184" text-anchor="start">GI HCO₃⁻ loss</text>
<text class="ma-v" x="190" y="202" text-anchor="start">Renal tubular acidosis</text>
<text class="ma-s" x="190" y="216" text-anchor="start">renal H⁺/HCO₃⁻ handling</text>
<text class="ma-v" x="190" y="234" text-anchor="start">Added HCl or NH₄Cl</text>
<text class="ma-s" x="190" y="248" text-anchor="start">acid with Cl⁻ as its anion</text>
<text class="ma-s" x="190" y="290" text-anchor="start">Cl⁻ replaces the lost</text>
<text class="ma-s" x="190" y="304" text-anchor="start">HCO₃⁻, so the gap</text>
<text class="ma-s" x="190" y="318" text-anchor="start">stays normal</text>
<rect x="350" y="112" width="150" height="250" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ma-b" x="425" y="132" text-anchor="middle">Urine Cl⁻ &lt; 10</text>
<text class="ma-s" x="425" y="147" text-anchor="middle">chloride-responsive</text>
<text class="ma-v" x="360" y="170" text-anchor="start">Vomiting / NG suction</text>
<text class="ma-s" x="360" y="184" text-anchor="start">~90% of cases</text>
<text class="ma-v" x="360" y="202" text-anchor="start">Prior diuretic therapy</text>
<text class="ma-s" x="360" y="216" text-anchor="start">diuretic now stopped</text>
<text class="ma-v" x="360" y="234" text-anchor="start">Responds to saline</text>
<text class="ma-s" x="360" y="248" text-anchor="start">NaCl restores Cl⁻</text>
<text class="ma-s" x="360" y="290" text-anchor="start">Cl⁻ depletion makes</text>
<text class="ma-s" x="360" y="304" text-anchor="start">the kidney keep Na⁺</text>
<text class="ma-s" x="360" y="318" text-anchor="start">with HCO₃⁻</text>
<rect x="510" y="112" width="150" height="250" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ma-b" x="585" y="132" text-anchor="middle">Urine Cl⁻ > 20</text>
<text class="ma-s" x="585" y="147" text-anchor="middle">chloride-resistant</text>
<text class="ma-v" x="520" y="170" text-anchor="start">Aldosterone excess</text>
<text class="ma-s" x="520" y="184" text-anchor="start">H⁺/K⁺ wasting</text>
<text class="ma-v" x="520" y="202" text-anchor="start">Severe K⁺ deficiency</text>
<text class="ma-v" x="520" y="234" text-anchor="start">Current diuretic use</text>
<text class="ma-s" x="520" y="248" text-anchor="start">drug still acting</text>
<text class="ma-v" x="520" y="266" text-anchor="start">Bartter syndrome</text>
<text class="ma-s" x="520" y="280" text-anchor="start">NKCC2 defect</text>
</svg>`;

export default {
  summary: [
    '**Respiratory = think pCO₂; metabolic = think HCO₃⁻.** Metabolic acidosis = ↓HCO₃⁻; metabolic alkalosis = ↑HCO₃⁻; respiratory acidosis = ↑pCO₂; respiratory alkalosis = ↓pCO₂. Defense speed: **chemical buffers instantly**, **lungs minutes–hours**, **kidneys hours–days**.',
    '**Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻) = 12 ± 2.** Every added H⁺ brings an anion. If that anion is **unmeasured** (lactate, ketoacids, formate, glycolate/oxalate, salicylate, sulfate/phosphate/urate), the gap **rises**: **high-AG (normochloremic)** acidosis. If the acid is HCl or HCO₃⁻ is lost (diarrhea, RTA), **Cl⁻ rises** to replace it and the gap stays **normal (hyperchloremic)**.',
    '**Expected compensation (lecture table)**: respiratory acidosis HCO₃⁻ ↑ **1–2 (acute) / 3–4 (chronic)** per 10 mmHg pCO₂; respiratory alkalosis HCO₃⁻ ↓ **1–2 (acute) / 4–5 (chronic)** per 10 mmHg; metabolic acidosis pCO₂ ↓ **1.2** per 1 mEq/L HCO₃⁻; metabolic alkalosis pCO₂ ↑ **0.6–0.75** per 1 mEq/L (rarely above **55 mmHg**).',
    '**Metabolic alkalosis by urine Cl⁻**: **< 10 mEq/L = chloride-responsive** (vomiting ~90%, prior diuretics; Cl⁻ depletion makes the kidney hold Na⁺ with HCO₃⁻) → **saline fixes it**. **> 20 mEq/L = chloride-resistant** (aldosterone excess, severe K⁺ deficiency, **current** diuretics, Bartter) → saline does **not** fix it.',
    '**Metabolic acidosis shifts H⁺ into cells and K⁺ out → hyperkalemia** (transient). Respiratory acidosis: ARDS, pulmonary edema, pneumothorax, **COPD**, opioids/sedatives, myasthenia, inadequate ventilation, malignant hyperthermia (↑CO₂ production). Respiratory alkalosis: hyperventilation from CNS stimulation (salicylates), **hypoxemia** (peripheral chemoreceptors), **PE**, excessive mechanical ventilation.',
  ],
  sections: [
    {
      id: 'framework',
      title: 'Framework: the four disorders and how the body defends pH',
      nodes: [
        { type: 'slide', n: 2, caption: 'Net bicarbonate/carbon dioxide equation: H⁺ + HCO₃⁻ ⇌ H₂O + CO₂. HCO₃⁻ is the base; CO₂ is the (volatile) acid.', identify: ['HCO₃⁻ (base)', 'CO₂ (acid)'] },
        {
          type: 'table',
          head: ['Disorder', 'Primary change', 'Think', 'Compensation'],
          rows: [
            ['**Metabolic acidosis**', '↓ HCO₃⁻', 'HCO₃⁻', 'Hyperventilation (↓pCO₂); renal H⁺ excretion'],
            ['**Metabolic alkalosis**', '↑ HCO₃⁻', 'HCO₃⁻', 'Hypoventilation (↑pCO₂)'],
            ['**Respiratory acidosis**', '↑ pCO₂', 'pCO₂', 'Kidneys retain HCO₃⁻'],
            ['**Respiratory alkalosis**', '↓ pCO₂', 'pCO₂', 'Kidneys excrete HCO₃⁻'],
          ],
        },
        {
          type: 'table',
          head: ['Defense', 'Speed'],
          rows: [
            ['**Chemical buffers** (HCO₃⁻, proteins/Hb, phosphate)', '**Almost instantaneous**'],
            ['**Respiratory** (ventilation changes pCO₂)', '**Minutes to hours**'],
            ['**Renal** (H⁺ excretion, HCO₃⁻ reabsorption/generation)', '**Hours to days** (maximal 3–5 days)'],
          ],
        },
        {
          type: 'list',
          items: [
            'Acidosis: pH **< 7.35**; alkalosis: pH **> 7.45**.',
            'The body’s response is **compensation**: **complete** if pH is brought back **within** normal limits, **partial** if it is still outside.',
            'If the problem is **metabolic**, the lungs compensate (hyper- or hypoventilation); if **respiratory**, the kidneys compensate (metabolic compensation).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Complete" compensation vs "never over-corrects"',
          items: [
            'The lecture allows **complete** compensation (pH back inside 7.35–7.45); the ABG handout says compensation **never over-corrects** past 7.40. Both hold: a fully compensated **primary acidosis** sits at **7.35–7.39**, and a fully compensated **primary alkalosis** at **7.41–7.45**. A pH on the "wrong" side of 7.40 means a **second primary disorder**.',
            'Full compensation is most often seen in **chronic respiratory alkalosis** (e.g., high altitude, pregnancy).',
          ],
        },
        {
          type: 'table',
          head: ['Parameter', 'Reference range', 'Reference point'],
          rows: [
            ['pH', '7.35–7.45', '**7.40**'],
            ['pCO₂', '33–44 mmHg', '**40 mmHg**'],
            ['pO₂', '75–105 mmHg', '**100 mmHg**'],
            ['HCO₃⁻', '22–28 mEq/L', '**24 mEq/L**'],
            ['Anion gap', '8–16 mEq/L', '**12 mEq/L**'],
          ],
        },
      ],
    },
    {
      id: 'compensation',
      title: 'Expected compensation',
      nodes: [
        {
          type: 'table',
          head: ['Primary disturbance', 'pH', 'HCO₃⁻', 'pCO₂', 'Expected compensation'],
          rows: [
            ['**Respiratory acidosis**', '< 7.35', 'Compensatory ↑', '**Primary ↑**', 'Acute: HCO₃⁻ ↑ **1–2** per 10 mmHg ↑pCO₂. Chronic: ↑ **3–4** per 10 mmHg'],
            ['**Respiratory alkalosis**', '> 7.45', 'Compensatory ↓', '**Primary ↓**', 'Acute: HCO₃⁻ ↓ **1–2** per 10 mmHg ↓pCO₂. Chronic: ↓ **4–5** per 10 mmHg'],
            ['**Metabolic acidosis**', '< 7.35', '**Primary ↓**', 'Compensatory ↓', 'pCO₂ ↓ **1.2** mmHg per 1 mEq/L ↓HCO₃⁻'],
            ['**Metabolic alkalosis**', '> 7.45', '**Primary ↑**', 'Compensatory ↑', 'pCO₂ ↑ **0.6–0.75** mmHg per 1 mEq/L ↑HCO₃⁻; pCO₂ should not exceed **~55 mmHg** from compensation alone'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why renal compensation is bigger when chronic',
          items: [
            '**Acute** respiratory acidosis: only **chemical buffering** (mostly Hb) raises HCO₃⁻, by ~1 mEq/L per 10 mmHg.',
            '**Chronic**: over 3–5 days the kidney **increases H⁺ secretion** and **ammoniagenesis** (NH₄⁺ excretion), generating **new HCO₃⁻**: ~3.5 mEq/L per 10 mmHg.',
            'Metabolic compensation for respiratory **alkalosis** works the other way: the kidney **reduces HCO₃⁻ reabsorption**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Winter’s formula is the lecture’s 1.2 rule (beyond lecture)',
          items: [
            'Metabolic acidosis: **expected pCO₂ = 1.5 × HCO₃⁻ + 8 ± 2**. Same answer as "pCO₂ falls ~1.2 per 1 mEq/L" across the usual range.',
            'Measured pCO₂ **higher** than expected → **added respiratory acidosis**; **lower** → **added respiratory alkalosis** (e.g., salicylates).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 12, caption: 'Compensation table: direction of the primary and compensatory changes and the expected size of compensation for each disorder.', identify: ['Respiratory acidosis', 'Respiratory alkalosis', 'Metabolic acidosis', 'Metabolic alkalosis'] },
      ],
    },
    {
      id: 'respiratory',
      title: 'Respiratory acidosis and alkalosis',
      nodes: [
        {
          type: 'table',
          head: ['Mechanism', 'Respiratory acidosis (pCO₂ higher than expected)'],
          rows: [
            ['**Excess CO₂ in inspired air**', 'Rebreathing expired air, CO₂ added to inspired gas, CO₂ insufflation into a body cavity (laparoscopy)'],
            ['**Decreased alveolar ventilation**', '**CNS depression** (opiates, sedatives, anesthetics); **nerve/muscle** disorders (**myasthenia gravis**); **lung/chest wall** (restrictive disease); **airway** (bronchospasm/asthma); external (inadequate mechanical ventilation)'],
            ['**Increased CO₂ production**', 'Hypercatabolic states, e.g., **malignant hyperthermia**'],
            ['**Acute conditions**', '**ARDS**, **pulmonary edema**, **pneumothorax**'],
            ['**Chronic**', '**COPD** (chronic bronchitis, emphysema)'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Respiratory acidosis: pCO₂ is high. Arrows show the compensation to come: renal HCO₃⁻ rises and pH moves back toward (but stays below) normal.', identify: ['↑ pCO₂ (primary)', '↑ HCO₃⁻ (compensation)', 'pH below normal'] },
        {
          type: 'table',
          head: ['Mechanism', 'Respiratory alkalosis (pCO₂ lower than expected)'],
          rows: [
            ['**Central** (direct on respiratory center)', 'Drugs: **salicylate intoxication**, analeptics; anxiety; CNS disease'],
            ['**Hypoxemia** (peripheral chemoreceptors)', 'High altitude, pneumonia, heart failure'],
            ['**Pulmonary** (intrapulmonary receptors)', '**Pulmonary embolism**'],
            ['**Iatrogenic**', '**Excessive controlled (mechanical) ventilation**'],
          ],
        },
        { type: 'slide', n: 17, caption: 'Respiratory alkalosis, uncompensated vs compensated: pCO₂ low; compensation lowers HCO₃⁻ and brings pH back toward normal.', identify: ['↓ pCO₂ (primary)', '↓ HCO₃⁻ (compensation)', 'pH'] },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM link (beyond lecture)',
          items: [
            'Chronic respiratory acidosis in **COPD** comes with a hyperinflated, flattened diaphragm and restricted rib motion. **Rib raising** (thoracic sympathetic chain, T1–T12), **diaphragm doming/release** and **thoracic lymphatic pump** (avoid vigorous pump in severe disease) are adjuncts to improve ventilatory mechanics.',
            '**Thoracic inlet** and **C3–C5** (phrenic) somatic dysfunction can impair diaphragm function.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'metabolic',
      title: 'Metabolic acidosis, metabolic alkalosis and the anion gap',
      nodes: [
        { type: 'svg', title: 'Metabolic disorders: anion gap and urine chloride', svg: metSvg },
        { type: 'slide', n: 8, caption: 'Anion gap of plasma (gamblegram): cations (mostly Na⁺) equal anions; Cl⁻ and HCO₃⁻ are measured, the "gap" is unmeasured anions (protein, phosphate, citrate, sulfate).', identify: ['Na⁺', 'Cl⁻', 'HCO₃⁻', 'Anion gap'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the gap rises in some acidoses and not others',
          items: [
            'Electroneutrality: total cations = total anions. The **gap** is just the anions we don’t routinely measure (mainly **albumin**).',
            'A strong acid **HA** dissociates to H⁺ + A⁻. The H⁺ is buffered by HCO₃⁻ (HCO₃⁻ falls), and **A⁻ takes its place**. If A⁻ is lactate, a ketoacid or formate, it is **unmeasured → gap rises**.',
            'If the acid is **HCl** or HCO₃⁻ is lost (stool, urine), **Cl⁻** rises reciprocally: measured anion → **gap stays normal** = **hyperchloremic** acidosis.',
          ],
        },
        {
          type: 'table',
          head: ['High-AG metabolic acidosis', 'Unmeasured anion'],
          rows: [
            ['**Lactic acidosis**', 'Lactate'],
            ['**Ketoacidosis** (DKA, alcoholic, starvation)', 'β-hydroxybutyrate, acetoacetate'],
            ['**Methanol**', '**Formate**'],
            ['**Ethylene glycol**', '**Oxalate**, glycolate, glyoxylate'],
            ['**Salicylate**', 'Salicylate, lactate'],
            ['**Renal failure** (uremia)', 'Hippurate, sulfate, phosphate, urate'],
          ],
        },
        {
          type: 'list',
          items: [
            'Metabolic acidosis = plasma HCO₃⁻ **lower than expected**, from **gain of strong acid** or **loss of base**.',
            '"Non-anion-gap metabolic acidosis" means the gap is **normal**, not absent.',
            'Normal-AG (hyperchloremic) causes: **renal** (renal tubular acidosis), **GI** (severe **diarrhea**), other (added **HCl, NH₄Cl**).',
            'Compensation: **↑ ventilation**; **renal H⁺ excretion** if the kidneys work; and **K⁺–H⁺ exchange**: H⁺ moves into cells, K⁺ moves out → **temporary hyperkalemia**.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Metabolic acidosis: HCO₃⁻ low; respiratory compensation lowers pCO₂ and moves pH back toward normal.', identify: ['↓ HCO₃⁻ (primary)', '↓ pCO₂ (compensation)', 'pH'] },
        {
          type: 'list',
          items: [
            'Metabolic alkalosis: HCO₃⁻ **> 26 mEq/L**.',
            'Causes: **vomiting** (loss of HCl), excess alkaline drugs/**antacids**, **diuretics** causing hypokalemia, **endocrine** disorders (hyperaldosteronism, Cushing), **severe dehydration** (contraction alkalosis).',
            '**Urine Cl⁻ < 10 mEq/L**: Cl⁻ lost out of proportion to Na⁺; the Cl⁻-depleted kidney conserves Na⁺ and reabsorbs HCO₃⁻ with it → **chloride (saline)-responsive**; vomiting and **previous** thiazide use (~90%).',
            '**Urine Cl⁻ > 20 mEq/L**: the kidney is directly driven to retain HCO₃⁻ regardless of intake → **chloride-resistant**: aldosterone excess, severe K⁺ deficiency, **current** diuretics, Bartter syndrome.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Metabolic alkalosis with respiratory compensation: HCO₃⁻ high; hypoventilation raises pCO₂ and brings pH back toward normal.', identify: ['↑ HCO₃⁻ (primary)', '↑ pCO₂ (compensation)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why vomiting keeps the alkalosis going (beyond lecture)',
          items: [
            '**Generation**: losing gastric HCl leaves the HCO₃⁻ made by parietal cells in the blood.',
            '**Maintenance**: volume depletion → **aldosterone** → Na⁺ reabsorption with **H⁺ and K⁺ secretion** (paradoxical aciduria, hypokalemia); **Cl⁻ depletion** means Na⁺ must be reabsorbed with HCO₃⁻. Giving **NaCl** restores volume and Cl⁻, so the kidney can finally excrete HCO₃⁻.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Mnemonics (beyond lecture)',
          items: [
            '**High-AG: MUDPILES / GOLDMARK** (Glycols, Oxoproline, L-lactate, D-lactate, Methanol, Aspirin, Renal failure, Ketoacids).',
            '**Normal-AG: HARDASS** (Hyperalimentation, Acetazolamide, RTA, Diarrhea, Addison, Spironolactone, Saline infusion).',
            'Toxic alcohols also raise the **osmolal gap** (measured − calculated osmolality).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'algorithm',
      title: 'Decision algorithm',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Is the **pH** low (acidosis) or high (alkalosis)?',
            'Which value, **pCO₂ or HCO₃⁻**, is outside normal **and** could cause that pH? pCO₂ → **respiratory**; HCO₃⁻ → **metabolic**.',
            'Look at the value that **doesn’t** match the pH change: **normal → no compensation**; **abnormal → (partial) compensation**.',
            'Metabolic acidosis → **anion gap**. Metabolic alkalosis → **urine Cl⁻**. Check whether compensation is **appropriate** (table/Winter’s); if not, there is a **second disorder**.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: '"Respiratory" acid–base disorders are defined by a primary change in:',
      choices: [
        { text: 'HCO₃⁻', why: 'Metabolic.' },
        { text: 'pCO₂', why: 'Correct.' },
        { text: 'pO₂', why: 'Oxygenation, not acid–base.' },
        { text: 'Anion gap', why: 'Subtypes metabolic acidosis.' },
        { text: 'Chloride', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Respiratory → pCO₂; metabolic → HCO₃⁻.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Rank the defenses against a pH change from fastest to slowest.',
      choices: [
        { text: 'Renal → respiratory → buffers', why: 'Reversed.' },
        { text: 'Buffers → respiratory → renal', why: 'Correct.' },
        { text: 'Respiratory → buffers → renal', why: 'Buffers are instantaneous.' },
        { text: 'Buffers → renal → respiratory', why: 'Lungs act before kidneys.' },
        { text: 'All are equally fast', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Instantly; minutes–hours; hours–days.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Na⁺ 138, Cl⁻ 110, HCO₃⁻ 16. Anion gap and type?',
      choices: [
        { text: '12: normal-AG (hyperchloremic) metabolic acidosis', why: 'Correct. 138 − 126 = 12.' },
        { text: '28: high-AG', why: 'Arithmetic error.' },
        { text: '12: high-AG', why: '12 is normal.' },
        { text: '22: high-AG', why: 'Arithmetic error.' },
        { text: '12: metabolic alkalosis', why: 'HCO₃⁻ is low.' },
      ],
      answer: 0,
      explanation: 'Think diarrhea or RTA.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which unmeasured anion accumulates in methanol poisoning?',
      choices: [
        { text: 'Oxalate', why: 'Ethylene glycol.' },
        { text: 'Formate', why: 'Correct.' },
        { text: 'Lactate', why: 'Lactic acidosis.' },
        { text: 'β-hydroxybutyrate', why: 'Ketoacidosis.' },
        { text: 'Hippurate', why: 'Renal failure.' },
      ],
      answer: 1,
      explanation: 'Formate is retinotoxic: methanol → blindness.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which acidosis has a NORMAL anion gap?',
      choices: [
        { text: 'Diabetic ketoacidosis', why: 'High AG.' },
        { text: 'Severe diarrhea', why: 'Correct. HCO₃⁻ loss, Cl⁻ retention.' },
        { text: 'Lactic acidosis', why: 'High AG.' },
        { text: 'Ethylene glycol', why: 'High AG.' },
        { text: 'Uremia', why: 'High AG.' },
      ],
      answer: 1,
      explanation: 'Normal-AG: diarrhea, RTA, HCl/NH₄Cl.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why can metabolic acidosis cause hyperkalemia?',
      choices: [
        { text: 'Aldosterone falls', why: 'Not the lecture’s mechanism.' },
        { text: 'H⁺ shifts into cells in exchange for K⁺ moving out', why: 'Correct.' },
        { text: 'K⁺ intake rises', why: 'No.' },
        { text: 'Hemolysis', why: 'No.' },
        { text: 'Respiratory compensation releases K⁺', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Transcellular shift; total-body K⁺ can still be low (e.g., DKA).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Acute respiratory acidosis raises pCO₂ from 40 to 60 mmHg. Expected HCO₃⁻ per the lecture?',
      choices: [
        { text: '24', why: 'No compensation.' },
        { text: '26–28', why: 'Correct. 1–2 per 10 mmHg × 2.' },
        { text: '30–32', why: 'Chronic.' },
        { text: '20', why: 'Wrong direction.' },
        { text: '36', why: 'Too high.' },
      ],
      answer: 1,
      explanation: 'Chronic would be +3–4 per 10 mmHg → 30–32.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Metabolic acidosis lowers HCO₃⁻ from 24 to 14. Expected pCO₂ by the lecture’s rule?',
      choices: [
        { text: '40', why: 'No compensation.' },
        { text: '~28', why: 'Correct. 40 − 1.2 × 10.' },
        { text: '~34', why: 'Too little.' },
        { text: '~20', why: 'Too much.' },
        { text: '~50', why: 'Wrong direction.' },
      ],
      answer: 1,
      explanation: 'Winter’s: 1.5 × 14 + 8 = 29 ± 2. Same answer.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A metabolic alkalosis has a spot urine Cl⁻ of 5 mEq/L. Which is true?',
      choices: [
        { text: 'Chloride-resistant; caused by hyperaldosteronism', why: 'That has urine Cl⁻ > 20.' },
        { text: 'Chloride-responsive; likely vomiting; corrects with saline', why: 'Correct.' },
        { text: 'Indicates current diuretic use', why: 'Current diuretics raise urine Cl⁻.' },
        { text: 'Bartter syndrome', why: 'Chloride-resistant.' },
        { text: 'Cannot be interpreted', why: 'It can.' },
      ],
      answer: 1,
      explanation: 'Cl⁻ depletion forces Na⁺ to be reabsorbed with HCO₃⁻.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In metabolic alkalosis, respiratory compensation alone rarely raises pCO₂ above:',
      choices: [
        { text: '45 mmHg', why: 'Often exceeded.' },
        { text: '~55 mmHg', why: 'Correct (lecture).' },
        { text: '80 mmHg', why: 'Too high.' },
        { text: '100 mmHg', why: 'No.' },
        { text: 'There is no limit', why: 'Hypoxemia limits hypoventilation.' },
      ],
      answer: 1,
      explanation: 'The notes mention debate; some evidence allows higher values.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which mechanism causes respiratory acidosis by INCREASED CO₂ production?',
      choices: [
        { text: 'Opioid overdose', why: 'Hypoventilation.' },
        { text: 'Myasthenia gravis', why: 'Hypoventilation.' },
        { text: 'Malignant hyperthermia', why: 'Correct. Hypercatabolic state.' },
        { text: 'Pneumothorax', why: 'Hypoventilation/V/Q.' },
        { text: 'Rebreathing', why: 'Excess inspired CO₂.' },
      ],
      answer: 2,
      explanation: 'Rising end-tidal CO₂ is an early sign of malignant hyperthermia.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'A patient with respiratory alkalosis has a low pCO₂ and a normal HCO₃⁻. What does the normal HCO₃⁻ indicate?',
      choices: [
        { text: 'Full compensation', why: 'Compensation would lower HCO₃⁻.' },
        { text: 'No compensation yet (acute)', why: 'Correct.' },
        { text: 'A second metabolic acidosis', why: 'HCO₃⁻ would be low.' },
        { text: 'Lab error', why: 'No.' },
        { text: 'Metabolic alkalosis', why: 'HCO₃⁻ would be high.' },
      ],
      answer: 1,
      explanation: 'Lecture algorithm step 3.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 42-year-old man is brought in after drinking antifreeze. He is confused; urinalysis shows envelope-shaped crystals. ABG 7.18 / 22 / 98 / 8; Na⁺ 140, Cl⁻ 102. Which acid–base pattern and anion?',
      choices: [
        { text: 'High-AG metabolic acidosis (AG 30) with appropriate respiratory compensation; oxalate/glycolate', why: 'Correct. Expected pCO₂ 1.5×8+8 = 20 ± 2.' },
        { text: 'Normal-AG acidosis; chloride', why: 'AG = 30.' },
        { text: 'High-AG acidosis; formate', why: 'Methanol.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ is low.' },
        { text: 'Mixed metabolic and respiratory acidosis', why: 'pCO₂ is appropriate.' },
      ],
      answer: 0,
      explanation: 'Calcium oxalate crystals; treat with fomepizole (beyond).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 30-year-old woman with 5 days of profuse watery diarrhea has HCO₃⁻ 14, Na⁺ 136, Cl⁻ 112, K⁺ 3.0, pCO₂ 29. Interpretation?',
      choices: [
        { text: 'Normal-AG (hyperchloremic) metabolic acidosis with appropriate respiratory compensation', why: 'Correct. AG 10; expected pCO₂ 29 ± 2.' },
        { text: 'High-AG metabolic acidosis', why: 'AG = 10.' },
        { text: 'Metabolic alkalosis', why: 'HCO₃⁻ low.' },
        { text: 'Respiratory alkalosis with compensation', why: 'Primary is the HCO₃⁻.' },
        { text: 'Mixed acidosis', why: 'Compensation is appropriate.' },
      ],
      answer: 0,
      explanation: 'Stool HCO₃⁻ and K⁺ loss.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 22-year-old woman with bulimia has HCO₃⁻ 36, pCO₂ 47, pH 7.50, K⁺ 2.9 and urine Cl⁻ 6 mEq/L. Best treatment for the alkalosis?',
      choices: [
        { text: 'Normal saline with K⁺ replacement', why: 'Correct. Chloride-responsive.' },
        { text: 'Spironolactone', why: 'Used for chloride-resistant aldosterone excess.' },
        { text: 'Acetazolamide first-line', why: 'Not first-line here.' },
        { text: 'Hyperventilation', why: 'Wrong direction.' },
        { text: 'Sodium bicarbonate', why: 'Worsens alkalosis.' },
      ],
      answer: 0,
      explanation: 'Urine Cl⁻ < 10 = chloride-responsive.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 48-year-old man with resistant hypertension has HCO₃⁻ 33, K⁺ 2.8, urine Cl⁻ 40 mEq/L and suppressed renin. Category and cause?',
      choices: [
        { text: 'Chloride-resistant metabolic alkalosis from primary hyperaldosteronism', why: 'Correct.' },
        { text: 'Chloride-responsive alkalosis from vomiting', why: 'Urine Cl⁻ would be < 10.' },
        { text: 'Respiratory alkalosis', why: 'HCO₃⁻ high.' },
        { text: 'Normal-AG acidosis', why: 'HCO₃⁻ high.' },
        { text: 'Bartter syndrome', why: 'Bartter is normotensive with high renin.' },
      ],
      answer: 0,
      explanation: 'Saline will not correct it; treat the aldosterone excess.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 70-year-old man with severe COPD has ABG 7.36 / 60 / 58 / 32. Interpretation?',
      choices: [
        { text: 'Chronic respiratory acidosis with appropriate renal compensation', why: 'Correct. +2 × 3–4 = 30–32.' },
        { text: 'Acute respiratory acidosis', why: 'HCO₃⁻ would be 26–28.' },
        { text: 'Metabolic alkalosis with compensation', why: 'pH < 7.40.' },
        { text: 'Mixed respiratory acidosis and metabolic alkalosis', why: 'HCO₃⁻ matches chronic compensation.' },
        { text: 'Normal', why: 'pCO₂ high.' },
      ],
      answer: 0,
      explanation: 'Near-complete compensation; pH stays on the acid side of 7.40.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 65-year-old woman ingests a large amount of aspirin. ABG 7.48 / 24 / 100 / 17; Na⁺ 140, Cl⁻ 103. Interpretation?',
      choices: [
        { text: 'Mixed respiratory alkalosis (central stimulation) and high-AG metabolic acidosis (AG 20)', why: 'Correct.' },
        { text: 'Respiratory alkalosis with renal compensation only', why: 'The AG of 20 means a primary metabolic acidosis too.' },
        { text: 'Metabolic alkalosis', why: 'HCO₃⁻ low.' },
        { text: 'Normal-AG acidosis', why: 'AG 20.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ low.' },
      ],
      answer: 0,
      explanation: 'Salicylates stimulate the respiratory center and add organic acids (salicylate, lactate).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An anesthetized 18-year-old develops masseter rigidity, tachycardia, fever and a rapidly rising end-tidal CO₂ after succinylcholine and sevoflurane. Mechanism of the respiratory acidosis?',
      choices: [
        { text: 'Increased CO₂ production from a hypercatabolic state (malignant hyperthermia)', why: 'Correct.' },
        { text: 'Decreased alveolar ventilation from opioids', why: 'He is ventilated.' },
        { text: 'Rebreathing', why: 'Not suggested.' },
        { text: 'Neuromuscular weakness', why: 'Rigidity, not weakness.' },
        { text: 'Pulmonary embolism', why: 'Causes alkalosis.' },
      ],
      answer: 0,
      explanation: 'RYR1 mutation; dantrolene (beyond).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 27-year-old woman, 10 days after a long flight, has sudden pleuritic chest pain and tachypnea; SpO₂ 89%. ABG 7.49 / 30 / 62 / 23. Which mechanism best explains the acid–base finding?',
      choices: [
        { text: 'Acute respiratory alkalosis: hypoxemia (peripheral chemoreceptors) and intrapulmonary receptor stimulation from pulmonary embolism', why: 'Correct.' },
        { text: 'Chronic respiratory alkalosis', why: 'HCO₃⁻ near normal: acute.' },
        { text: 'Metabolic alkalosis', why: 'HCO₃⁻ normal.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ low.' },
        { text: 'Normal ABG', why: 'pH and pCO₂ abnormal.' },
      ],
      answer: 0,
      explanation: 'Acute: HCO₃⁻ ↓ 1–2 per 10 mmHg → 22–23.',
      omm: false,
    },
  ],
};
