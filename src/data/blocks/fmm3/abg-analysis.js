// Source: FMM3/Biochemistry_export (1).zip › ABG_Analysis.pdf — "Arterial Blood Gas Analysis" handout, J. Waechter, MD (teachingmedicine.com, 2011; 6 pages)
// The handout stops at identifying compensation. Expected-compensation formulas and the anion gap are marked beyondLecture.

const abgSvg = `<svg viewBox="0 0 680 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-step ABG analysis. The carbonic acid equilibrium: H plus and bicarbonate form carbonic acid, which carbonic anhydrase converts to water and carbon dioxide. Lower bicarbonate or higher CO2 shifts the reaction left and raises H plus. Step 1, pH: below 7.35 is acidemia, 7.35 to 7.45 is normal range, above 7.45 is alkalemia. Step 2: in acidemia, pCO2 above 45 means respiratory acidosis and bicarbonate below 22 means metabolic acidosis; in alkalemia, pCO2 below 35 means respiratory alkalosis and bicarbonate above 26 means metabolic alkalosis; if both drive the pH the same way, it is mixed. Step 3: compensation is the other system moving in the same direction as the primary value, opposing the pH change, never overcorrecting; lungs act in minutes to hours, kidneys over 3 to 5 days.">
<defs><marker id="bg-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="var(--muted)"/></marker></defs>
<style>.bg-e{fill:var(--ink);font-size:15px;font-weight:700}.bg-h{fill:var(--ink);font-size:12.5px;font-weight:700}.bg-v{fill:var(--ink);font-size:12px}.bg-s{fill:var(--muted);font-size:10.5px}</style>
<text class="bg-e" x="340" y="26" text-anchor="middle">H⁺ + HCO₃⁻ ⇌ H₂CO₃ ⇌ H₂O + CO₂</text>
<text class="bg-s" x="436" y="42" text-anchor="middle">carbonic anhydrase</text>
<text class="bg-s" x="340" y="58" text-anchor="middle">↓ HCO₃⁻ (metabolic) or ↑ CO₂ (respiratory) → reaction shifts left → ↑ H⁺ → acidosis; the reverse → alkalosis</text>
<rect x="250" y="74" width="180" height="32" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="bg-h" x="340.0" y="94.0" text-anchor="middle">Step 1 · look at the pH</text>
<rect x="80" y="132" width="170" height="40" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="bg-h" x="165.0" y="148.0" text-anchor="middle">pH &lt; 7.35</text>
<text class="bg-v" x="165.0" y="165.0" text-anchor="middle">acidemia</text>
<rect x="270" y="132" width="140" height="40" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="bg-h" x="340.0" y="148.0" text-anchor="middle">7.35–7.45</text>
<text class="bg-v" x="340.0" y="165.0" text-anchor="middle">normal range*</text>
<rect x="430" y="132" width="170" height="40" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="bg-h" x="515.0" y="148.0" text-anchor="middle">pH > 7.45</text>
<text class="bg-v" x="515.0" y="165.0" text-anchor="middle">alkalemia</text>
<line x1="300" y1="106" x2="175" y2="130" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<line x1="340" y1="106" x2="340" y2="130" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<line x1="380" y1="106" x2="515" y2="130" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<text class="bg-h" x="340" y="200" text-anchor="middle">Step 2 · what explains it?</text>
<rect x="20" y="214" width="150" height="46" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="bg-h" x="95.0" y="233.0" text-anchor="middle">pCO₂ > 45</text>
<text class="bg-v" x="95.0" y="250.0" text-anchor="middle">Respiratory acidosis</text>
<rect x="180" y="214" width="150" height="46" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="bg-h" x="255.0" y="233.0" text-anchor="middle">HCO₃⁻ &lt; 22</text>
<text class="bg-v" x="255.0" y="250.0" text-anchor="middle">Metabolic acidosis</text>
<rect x="350" y="214" width="150" height="46" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="bg-h" x="425.0" y="233.0" text-anchor="middle">pCO₂ &lt; 35</text>
<text class="bg-v" x="425.0" y="250.0" text-anchor="middle">Respiratory alkalosis</text>
<rect x="510" y="214" width="150" height="46" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="bg-h" x="585.0" y="233.0" text-anchor="middle">HCO₃⁻ > 26</text>
<text class="bg-v" x="585.0" y="250.0" text-anchor="middle">Metabolic alkalosis</text>
<line x1="150" y1="172" x2="95" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<line x1="200" y1="172" x2="255" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<line x1="490" y1="172" x2="425" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<line x1="540" y1="172" x2="585" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bg-ar)"/>
<text class="bg-s" x="175" y="276" text-anchor="middle">both abnormal in the acid direction → mixed acidosis</text>
<text class="bg-s" x="505" y="276" text-anchor="middle">both abnormal in the alkaline direction → mixed alkalosis</text>
<rect x="20" y="288" width="640" height="62" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="bg-h" x="34" y="307">Step 3 · compensation</text>
<text class="bg-v" x="34" y="325">The OTHER system shifts its value the SAME direction as the primary one (e.g., ↓HCO₃⁻ → ↓pCO₂),</text>
<text class="bg-v" x="34" y="342">opposing the pH change; it never over-corrects. Lungs: minutes–12 h. Kidneys: 3–5 days.</text>
<text class="bg-s" x="340" y="366" text-anchor="middle">*normal pH with abnormal pCO₂ and HCO₃⁻ → think mixed disorder</text>
</svg>`;

export default {
  summary: [
    'An ABG is written **pH / pCO₂ / pO₂ / HCO₃⁻**; normal is **7.40 / 40 / 100 / 24** (pO₂ in mmHg is **not** the same as SpO₂ in %). Normal pH range **7.35–7.45**: below = **acidemia**, above = **alkalemia**.',
    '**Mechanism first**: H⁺ + HCO₃⁻ ⇌ H₂CO₃ ⇌ H₂O + CO₂. **Lowering HCO₃⁻** or **raising CO₂** pushes the equilibrium **left**, raising H⁺: **metabolic acidosis** (↓HCO₃⁻) or **respiratory acidosis** (↑pCO₂, because ventilation sets CO₂). The reverse gives **metabolic alkalosis** (↑HCO₃⁻) or **respiratory alkalosis** (↓pCO₂).',
    '**Three steps**: (1) **pH**: acid or alkaline? (2) **Which value explains it?** pCO₂ > 45 in acidemia = respiratory; HCO₃⁻ < 22 = metabolic (and vice versa for alkalemia). If **both** push the pH the same way → **mixed** disorder. (3) **Compensation**: the **other** system moves its value in the **same direction** as the primary value, which opposes the pH change.',
    '**Compensation rules**: always by the **other system**; **never over-corrects** (primary acidosis stays < 7.40, primary alkalosis > 7.40). An apparently over-corrected pH means a **second primary disorder**. **Lungs** start within minutes and are maximal in ~12–24 h; **kidneys** need **3–5 days**.',
    '**Boards add-ons (beyond handout)**: **Winter’s formula** for metabolic acidosis, expected pCO₂ = **1.5 × HCO₃⁻ + 8 ± 2**; metabolic alkalosis pCO₂ ↑ ~0.7 per 1 mEq/L HCO₃⁻; respiratory disorders: HCO₃⁻ changes **1 (acute) or 3.5 (chronic) per 10 mmHg** in acidosis, **2 (acute) or 4–5 (chronic)** in alkalosis. In metabolic acidosis, always calculate the **anion gap** (Na⁺ − [Cl⁻ + HCO₃⁻], normal ~12).',
  ],
  sections: [
    {
      id: 'basics',
      title: 'Reading the ABG and the chemistry behind it',
      nodes: [
        {
          type: 'table',
          head: ['Value', 'Normal', 'What it tells you'],
          rows: [
            ['**pH**', '**7.40** (7.35–7.45)', 'The acid–base **state** (acidemia vs alkalemia)'],
            ['**pCO₂**', '**40 mmHg** (35–45)', 'The **respiratory** component (set by alveolar ventilation)'],
            ['**pO₂**', '**~100 mmHg** (80–100 on room air)', 'Oxygenation; not needed for acid–base analysis'],
            ['**HCO₃⁻**', '**24 mmol/L** (22–26)', 'The **metabolic** component (set by kidneys, acid load)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'pO₂ vs SpO₂',
          items: [
            '**pO₂** is the dissolved O₂ partial pressure in mmHg; **SpO₂/SaO₂** is the % of hemoglobin saturated. They are related by the **oxyhemoglobin dissociation curve** but are not equal (e.g., pO₂ 60 mmHg ≈ 90% saturation).',
          ],
        },
        { type: 'svg', title: 'Equilibrium and the three-step approach', svg: abgSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the equilibrium explains everything',
          items: [
            'Le Chatelier: **removing a reactant on the left (HCO₃⁻)** or **adding a product on the right (CO₂)** pushes the reaction **left**, generating H⁺ → acidosis.',
            '**Adding HCO₃⁻** or **removing CO₂** (hyperventilation) pushes it **right**, consuming H⁺ → alkalosis.',
            'Water is fixed, so pH depends on the **ratio** of HCO₃⁻ to CO₂. Henderson–Hasselbalch: **pH = 6.1 + log [HCO₃⁻ / (0.03 × pCO₂)]**. Given two of the three variables, the third is fixed.',
          ],
        },
        {
          type: 'table',
          head: ['Primary disorder', 'Primary change', 'pH', 'Compensation'],
          rows: [
            ['**Metabolic acidosis**', '**↓ HCO₃⁻**', '↓', '**↓ pCO₂** (hyperventilation; Kussmaul breathing)'],
            ['**Respiratory acidosis**', '**↑ pCO₂**', '↓', '**↑ HCO₃⁻** (renal H⁺ excretion, HCO₃⁻ generation)'],
            ['**Metabolic alkalosis**', '**↑ HCO₃⁻**', '↑', '**↑ pCO₂** (hypoventilation)'],
            ['**Respiratory alkalosis**', '**↓ pCO₂**', '↑', '**↓ HCO₃⁻** (renal HCO₃⁻ excretion)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'ROME',
          items: [
            '**R**espiratory **O**pposite: pH and pCO₂ move in **opposite** directions (↑pCO₂, ↓pH).',
            '**M**etabolic **E**qual: pH and HCO₃⁻ move in the **same** direction (↓HCO₃⁻, ↓pH).',
            'And compensation always moves the second value **the same direction** as the first (both down or both up).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'practice',
      title: 'Worked practice from the handout',
      nodes: [
        {
          type: 'table',
          head: ['ABG (pH / pCO₂ / pO₂ / HCO₃⁻)', 'Primary', 'Compensation (Step 3)'],
          rows: [
            ['7.29 / 52 / x / 24', '**Respiratory acidosis**', 'None (HCO₃⁻ normal): **acute**'],
            ['7.28 / 40 / x / 18', '**Metabolic acidosis**', 'None (pCO₂ normal)'],
            ['7.40 / 40 / x / 24', 'Normal', '—'],
            ['7.59 / 26 / x / 24', '**Respiratory alkalosis**', 'None'],
            ['7.54 / 40 / x / 33', '**Metabolic alkalosis**', 'None'],
            ['7.38 / 42 / x / 24', 'Normal (pH in range)', '—'],
            ['7.33 / 33 / x / 17', '**Metabolic acidosis**', '**Respiratory** (↓pCO₂)'],
            ['7.47 / 33 / x / 23', '**Respiratory alkalosis**', 'Minimal'],
            ['7.47 / 28 / x / 21', '**Respiratory alkalosis**', '**Metabolic** (↓HCO₃⁻)'],
            ['7.50 / 48 / x / 36', '**Metabolic alkalosis**', '**Respiratory** (↑pCO₂)'],
            ['7.32 / 72 / x / 36', '**Respiratory acidosis**', '**Metabolic** (↑HCO₃⁻): chronic'],
            ['7.10 / 47 / x / 14', '**Mixed respiratory + metabolic acidosis**', 'Both push pH down'],
            ['7.70 / 29 / x / 35', '**Mixed respiratory + metabolic alkalosis**', 'Both push pH up'],
          ],
        },
        {
          type: 'list',
          items: [
            'In **acidemia**: if pCO₂ is **high**, pCO₂ is causing it; if HCO₃⁻ is **low**, HCO₃⁻ is causing it. A **low pCO₂** or **high HCO₃⁻** in acidemia is an **alkalotic** change, so it is **compensation**, not the cause.',
            'The same logic applies in reverse for alkalemia.',
            'If **both** values push the pH the same way, you have a **mixed** disorder (e.g., cardiac arrest: CO₂ retention plus lactic acidosis).',
          ],
        },
      ],
    },
    {
      id: 'compensation',
      title: 'Compensation: how much is enough?',
      nodes: [
        {
          type: 'list',
          items: [
            'Compensation is **always opposite in pH effect** to the primary disturbance.',
            'A **respiratory** primary disorder is compensated **metabolically** (kidneys); a **metabolic** primary disorder is compensated **respiratorily** (ventilation).',
            'Compensation **never over-corrects**: primary acidosis keeps pH < 7.40; primary alkalosis keeps pH > 7.40. Over-correction = an **additional primary disorder**.',
            'Timing: respiratory compensation begins within **~30 minutes** and is maximal by **~12 hours**; metabolic (renal) compensation takes **3–5 days**.',
          ],
        },
        {
          type: 'table',
          head: ['Primary disorder', 'Expected compensation', 'Example'],
          rows: [
            ['**Metabolic acidosis**', '**Winter’s: pCO₂ = 1.5 × HCO₃⁻ + 8 ± 2** (≈ last two digits of pH)', 'HCO₃⁻ 12 → pCO₂ 24–28. Higher = superimposed respiratory acidosis; lower = superimposed respiratory alkalosis'],
            ['**Metabolic alkalosis**', 'pCO₂ ↑ **~0.7** per 1 mEq/L ↑ HCO₃⁻', 'HCO₃⁻ 34 (+10) → pCO₂ ≈ 47'],
            ['**Acute respiratory acidosis**', 'HCO₃⁻ ↑ **1** per 10 mmHg ↑ pCO₂', 'pCO₂ 60 → HCO₃⁻ ≈ 26'],
            ['**Chronic respiratory acidosis**', 'HCO₃⁻ ↑ **3.5** per 10 mmHg', 'pCO₂ 60 → HCO₃⁻ ≈ 31'],
            ['**Acute respiratory alkalosis**', 'HCO₃⁻ ↓ **2** per 10 mmHg ↓ pCO₂', 'pCO₂ 30 → HCO₃⁻ ≈ 22'],
            ['**Chronic respiratory alkalosis**', 'HCO₃⁻ ↓ **4–5** per 10 mmHg', 'pCO₂ 30 → HCO₃⁻ ≈ 19–20'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'After the primary disorder: the anion gap (beyond handout)',
          items: [
            '**AG = Na⁺ − (Cl⁻ + HCO₃⁻)**; normal **~8–12 mEq/L** (adjust down ~2.5 per 1 g/dL fall in albumin).',
            '**High-AG metabolic acidosis** ("**MUDPILES**" / "**GOLDMARK**"): methanol, uremia, **DKA**, propylene glycol, isoniazid/iron, **lactic acidosis**, ethylene glycol, **salicylates** (late).',
            '**Normal-AG (hyperchloremic)**: **diarrhea**, **renal tubular acidosis**, acetazolamide, saline infusion, Addison disease ("HARDASS").',
            '**Salicylate toxicity**: early **respiratory alkalosis** (respiratory-center stimulation) + **high-AG metabolic acidosis**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Disorder', 'Classic causes (beyond handout)'],
          rows: [
            ['**Respiratory acidosis**', 'Hypoventilation: **COPD**, opioid/benzodiazepine overdose, neuromuscular weakness (Guillain–Barré, myasthenia), airway obstruction, chest-wall disease'],
            ['**Respiratory alkalosis**', 'Hyperventilation: **anxiety/panic**, **pulmonary embolism**, **high altitude**, early salicylates, sepsis, pregnancy, cirrhosis'],
            ['**Metabolic alkalosis**', '**Vomiting/NG suction**, **loop or thiazide diuretics**, hyperaldosteronism, antacid use'],
            ['**Metabolic acidosis**', 'High AG (DKA, lactate, uremia, toxic alcohols, salicylates) or normal AG (diarrhea, RTA)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM link: rib raising and the respiratory pump (beyond lecture)',
          items: [
            'Respiratory compensation depends on an effective **thoracic pump**. In patients retaining CO₂ (e.g., COPD), restricted rib motion and a flattened diaphragm reduce ventilation. **Rib raising** (sympathetic normalization, T1–T12 chain) and **diaphragm doming** are used as adjuncts to improve rib-cage excursion; they never replace oxygen, bronchodilators or ventilatory support.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The ABG 7.40 / 40 / 100 / 24 lists its values in which order?',
      choices: [
        { text: 'pH / HCO₃⁻ / pO₂ / pCO₂', why: 'Order is wrong.' },
        { text: 'pH / pCO₂ / pO₂ / HCO₃⁻', why: 'Correct.' },
        { text: 'pH / pO₂ / pCO₂ / HCO₃⁻', why: 'Order is wrong.' },
        { text: 'pH / SpO₂ / pCO₂ / HCO₃⁻', why: 'SpO₂ is a percentage, not part of the ABG string.' },
        { text: 'HCO₃⁻ / pCO₂ / pO₂ / pH', why: 'Reversed.' },
      ],
      answer: 1,
      explanation: 'Normal: 7.40 / 40 / 100 / 24.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Using H⁺ + HCO₃⁻ ⇌ H₂O + CO₂, which change produces acidosis?',
      choices: [
        { text: 'Raising HCO₃⁻', why: 'Shifts right: alkalosis.' },
        { text: 'Lowering CO₂', why: 'Shifts right: alkalosis.' },
        { text: 'Raising CO₂', why: 'Correct. Shifts left, ↑H⁺.' },
        { text: 'Raising water', why: 'Water is fixed.' },
        { text: 'Lowering H⁺', why: 'That is alkalosis.' },
      ],
      answer: 2,
      explanation: '↑CO₂ = respiratory acidosis; ↓HCO₃⁻ = metabolic acidosis.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'ABG 7.29 / 52 / x / 24. Interpretation?',
      choices: [
        { text: 'Respiratory acidosis, uncompensated', why: 'Correct.' },
        { text: 'Metabolic acidosis', why: 'HCO₃⁻ is normal.' },
        { text: 'Respiratory alkalosis', why: 'pH is low.' },
        { text: 'Mixed acidosis', why: 'HCO₃⁻ is normal.' },
        { text: 'Normal', why: 'pH < 7.35.' },
      ],
      answer: 0,
      explanation: 'High pCO₂ explains the acidemia; HCO₃⁻ has not had time to rise (acute).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'ABG 7.28 / 40 / x / 18. Interpretation?',
      choices: [
        { text: 'Metabolic acidosis without respiratory compensation', why: 'Correct.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ normal.' },
        { text: 'Metabolic acidosis with full compensation', why: 'pCO₂ has not fallen.' },
        { text: 'Metabolic alkalosis', why: 'pH low.' },
        { text: 'Normal', why: 'pH low.' },
      ],
      answer: 0,
      explanation: 'Winter’s would predict pCO₂ ≈ 35 ± 2; 40 suggests a superimposed respiratory acidosis (beyond).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'ABG 7.54 / 40 / x / 33. Interpretation?',
      choices: [
        { text: 'Respiratory alkalosis', why: 'pCO₂ normal.' },
        { text: 'Metabolic alkalosis', why: 'Correct.' },
        { text: 'Metabolic acidosis', why: 'pH high.' },
        { text: 'Mixed alkalosis', why: 'pCO₂ normal.' },
        { text: 'Compensated respiratory acidosis', why: 'pH would be < 7.40.' },
      ],
      answer: 1,
      explanation: 'High HCO₃⁻ explains alkalemia.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'ABG 7.33 / 33 / x / 17. What is the primary disorder and is there compensation?',
      choices: [
        { text: 'Respiratory alkalosis with metabolic compensation', why: 'pH is acidemic.' },
        { text: 'Metabolic acidosis with respiratory compensation', why: 'Correct.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ is low.' },
        { text: 'Mixed acidosis', why: 'Low pCO₂ is an alkalotic change.' },
        { text: 'Normal', why: 'pH low.' },
      ],
      answer: 1,
      explanation: 'Low HCO₃⁻ causes the acidemia; low pCO₂ is compensation.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'ABG 7.32 / 72 / x / 36. Interpretation?',
      choices: [
        { text: 'Metabolic alkalosis with respiratory compensation', why: 'pH is acidemic.' },
        { text: 'Respiratory acidosis with metabolic compensation', why: 'Correct. Chronic CO₂ retention.' },
        { text: 'Mixed acidosis', why: 'High HCO₃⁻ is alkalotic.' },
        { text: 'Respiratory acidosis, acute', why: 'HCO₃⁻ has risen a lot.' },
        { text: 'Normal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Chronic: ~3.5 mEq/L HCO₃⁻ per 10 mmHg pCO₂ (beyond).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'ABG 7.10 / 47 / x / 14. Interpretation?',
      choices: [
        { text: 'Metabolic acidosis with respiratory compensation', why: 'pCO₂ is high, not low.' },
        { text: 'Mixed respiratory and metabolic acidosis', why: 'Correct.' },
        { text: 'Respiratory acidosis with metabolic compensation', why: 'HCO₃⁻ is low.' },
        { text: 'Mixed alkalosis', why: 'pH is low.' },
        { text: 'Metabolic alkalosis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Both values push pH down.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which statement about compensation is TRUE?',
      choices: [
        { text: 'It can over-correct the pH', why: 'Never.' },
        { text: 'A respiratory disorder is compensated by the lungs', why: 'By the kidneys.' },
        { text: 'It is always by the other system and in the opposite pH direction', why: 'Correct.' },
        { text: 'Renal compensation is complete in 30 minutes', why: '3–5 days.' },
        { text: 'It always returns pH exactly to 7.40', why: 'It never fully normalizes.' },
      ],
      answer: 2,
      explanation: 'An over-corrected pH reveals a second primary disorder.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'How fast are respiratory and renal compensation?',
      choices: [
        { text: 'Both within minutes', why: 'Kidneys are slow.' },
        { text: 'Respiratory within ~30 min (max ~12 h); renal 3–5 days', why: 'Correct.' },
        { text: 'Renal within minutes; respiratory in days', why: 'Reversed.' },
        { text: 'Both take a week', why: 'No.' },
        { text: 'Neither occurs in acute illness', why: 'Respiratory compensation is fast.' },
      ],
      answer: 1,
      explanation: 'That is why acute respiratory acidosis shows almost no HCO₃⁻ change.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'A patient has metabolic acidosis with HCO₃⁻ 12. Winter’s formula predicts a pCO₂ of:',
      choices: [
        { text: '18 ± 2', why: 'Miscalculation.' },
        { text: '26 ± 2', why: 'Correct. 1.5 × 12 + 8 = 26.' },
        { text: '40', why: 'No compensation.' },
        { text: '12', why: 'No.' },
        { text: '34 ± 2', why: 'Adds 16.' },
      ],
      answer: 1,
      explanation: 'Measured pCO₂ above the range = added respiratory acidosis; below = added respiratory alkalosis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f12',
      stem: 'Na⁺ 140, Cl⁻ 100, HCO₃⁻ 12. What is the anion gap?',
      choices: [
        { text: '12', why: 'Normal; miscalculation.' },
        { text: '28', why: 'Correct. 140 − 112.' },
        { text: '40', why: 'Omits HCO₃⁻.' },
        { text: '52', why: 'Adds.' },
        { text: '8', why: 'No.' },
      ],
      answer: 1,
      explanation: 'High-AG metabolic acidosis: think DKA, lactate, toxic alcohols, salicylates, uremia.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 19-year-old woman with type 1 diabetes has vomiting, abdominal pain and deep, rapid breathing. Glucose 480 mg/dL. ABG 7.18 / 20 / 102 / 7; Na⁺ 136, Cl⁻ 100. Interpretation?',
      choices: [
        { text: 'High-AG metabolic acidosis (AG 29) with appropriate respiratory compensation (Winter’s 18.5 ± 2)', why: 'Correct. DKA with Kussmaul breathing.' },
        { text: 'Respiratory alkalosis', why: 'pH is low.' },
        { text: 'Normal-AG metabolic acidosis', why: 'AG = 136 − 107 = 29.' },
        { text: 'Mixed metabolic and respiratory acidosis', why: 'pCO₂ is appropriately low.' },
        { text: 'Metabolic alkalosis from vomiting only', why: 'pH low.' },
      ],
      answer: 0,
      explanation: 'Ketoacids consume HCO₃⁻; hyperventilation lowers CO₂.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 68-year-old man with severe COPD at baseline has ABG 7.34 / 64 / 58 / 33. Which interpretation fits?',
      choices: [
        { text: 'Chronic respiratory acidosis with metabolic (renal) compensation', why: 'Correct. HCO₃⁻ up ~3.5 per 10 mmHg.' },
        { text: 'Acute respiratory acidosis', why: 'HCO₃⁻ would be ~26.' },
        { text: 'Metabolic alkalosis with respiratory compensation', why: 'pH < 7.40.' },
        { text: 'Mixed alkalosis', why: 'pH low.' },
        { text: 'Normal ABG', why: 'pH and pCO₂ abnormal.' },
      ],
      answer: 0,
      explanation: 'Expected HCO₃⁻ ≈ 24 + 3.5 × 2.4 ≈ 32.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 24-year-old woman has a panic attack with tingling around the mouth and carpal spasm. ABG 7.56 / 24 / 110 / 22. Interpretation and cause of her symptoms?',
      choices: [
        { text: 'Acute respiratory alkalosis; alkalemia increases albumin binding of Ca²⁺, lowering ionized Ca²⁺', why: 'Correct.' },
        { text: 'Metabolic alkalosis; hypokalemia', why: 'HCO₃⁻ is normal-low.' },
        { text: 'Respiratory acidosis; hypercalcemia', why: 'pH high.' },
        { text: 'Mixed alkalosis', why: 'HCO₃⁻ not high.' },
        { text: 'Metabolic acidosis', why: 'pH high.' },
      ],
      answer: 0,
      explanation: 'Expected acute HCO₃⁻ ≈ 24 − 2 × 1.6 ≈ 21: appropriate.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 35-year-old woman with 4 days of persistent vomiting has ABG 7.52 / 48 / 88 / 38. Interpretation?',
      choices: [
        { text: 'Metabolic alkalosis with respiratory compensation (hypoventilation)', why: 'Correct. Loss of gastric HCl.' },
        { text: 'Respiratory acidosis with metabolic compensation', why: 'pH > 7.40.' },
        { text: 'Mixed alkalosis', why: 'pCO₂ high is acidotic, so it is compensation.' },
        { text: 'Respiratory alkalosis', why: 'pCO₂ high.' },
        { text: 'Normal-AG metabolic acidosis', why: 'pH high.' },
      ],
      answer: 0,
      explanation: 'Expected pCO₂ ≈ 40 + 0.7 × 14 ≈ 50: appropriate.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 45-year-old man is found unresponsive after a heroin overdose; respirations 4/min. ABG 7.21 / 70 / 55 / 26. Interpretation?',
      choices: [
        { text: 'Acute respiratory acidosis (no renal compensation yet)', why: 'Correct. HCO₃⁻ up ~1 per 10 mmHg.' },
        { text: 'Chronic respiratory acidosis', why: 'HCO₃⁻ would be ~34.' },
        { text: 'Metabolic acidosis', why: 'HCO₃⁻ normal.' },
        { text: 'Mixed alkalosis', why: 'pH low.' },
        { text: 'Respiratory alkalosis', why: 'pCO₂ high.' },
      ],
      answer: 0,
      explanation: 'Treat with ventilation and naloxone.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 58-year-old man has a witnessed cardiac arrest; after 10 minutes of CPR his ABG is 7.02 / 62 / 70 / 15. Interpretation?',
      choices: [
        { text: 'Mixed respiratory and metabolic (lactic) acidosis', why: 'Correct. Both values push pH down.' },
        { text: 'Metabolic acidosis with respiratory compensation', why: 'pCO₂ is high.' },
        { text: 'Respiratory acidosis with metabolic compensation', why: 'HCO₃⁻ is low.' },
        { text: 'Mixed alkalosis', why: 'pH low.' },
        { text: 'Normal', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Inadequate ventilation retains CO₂; tissue hypoperfusion produces lactate.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 72-year-old woman with chronic aspirin use is confused and tachypneic. ABG 7.45 / 22 / 95 / 15; Na⁺ 140, Cl⁻ 102. Interpretation?',
      choices: [
        { text: 'Mixed respiratory alkalosis and high-AG metabolic acidosis (salicylate toxicity)', why: 'Correct. pH "normal" but both values are abnormal; AG 23.' },
        { text: 'Normal ABG', why: 'pCO₂ and HCO₃⁻ are both abnormal.' },
        { text: 'Respiratory alkalosis with appropriate compensation only', why: 'AG is 23, so there is also a primary metabolic acidosis.' },
        { text: 'Metabolic alkalosis', why: 'HCO₃⁻ low.' },
        { text: 'Respiratory acidosis', why: 'pCO₂ low.' },
      ],
      answer: 0,
      explanation: 'Handout rule: a pH that looks "too corrected" signals a second primary process.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 66-year-old man with COPD and CO₂ retention has a restricted, barrel-shaped chest with poor rib excursion. His physician adds rib raising to his inpatient care. Which statement best describes its role?',
      choices: [
        { text: 'Adjunct to improve thoracic cage motion and ventilation mechanics; it does not replace oxygen, bronchodilators or ventilatory support', why: 'Correct.' },
        { text: 'Primary treatment that corrects respiratory acidosis', why: 'Overstates the evidence.' },
        { text: 'Contraindicated in all COPD patients', why: 'Not contraindicated in general.' },
        { text: 'Works mainly by increasing renal HCO₃⁻ reabsorption', why: 'No.' },
        { text: 'Decreases ventilation to raise pCO₂', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Rib raising targets the thoracic sympathetic chain and rib mobility.',
      omm: true,
      beyondLecture: true,
    },
  ],
};
