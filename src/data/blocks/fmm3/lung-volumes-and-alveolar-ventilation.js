// Source: FMM3/Physiology_export (1).zip › PHY#26 - Lung volumes and alveolar ventilation Fall 2026.pptx — Fruzsina K. Johnson, MD (52 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const luSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spirogram of static lung volumes (typical adult values, Levitzky): residual volume 1.5 L, expiratory reserve volume 1.5 L, tidal volume 0.5 L, inspiratory reserve volume 2.5 L. Capacities: functional residual capacity = RV + ERV = 3.0 L; inspiratory capacity = TV + IRV = 3.0 L; vital capacity = ERV + TV + IRV = 4.5 L; total lung capacity = all four = 6.0 L. A spirometer cannot measure RV, so it cannot measure FRC or TLC; these need helium dilution or body plethysmography. Obstructive disease raises RV, FRC and TLC (air trapping) while VC falls; restrictive disease lowers all volumes.">
<style>.lu-t{fill:var(--ink);font-size:13px;font-weight:700}.lu-h{fill:var(--ink);font-size:11px;font-weight:700}.lu-v{fill:var(--ink);font-size:10.5px}.lu-s{fill:var(--muted);font-size:10px}</style>
<text class="lu-t" x="340" y="18" text-anchor="middle">Static lung volumes and capacities (typical adult)</text>
<rect x="60" y="235.0" width="250" height="65.0" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lu-h" x="68" y="271.5" text-anchor="start">RV 1.5 L</text>
<rect x="60" y="170.0" width="250" height="65.0" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lu-h" x="68" y="206.5" text-anchor="start">ERV 1.5 L</text>
<rect x="60" y="148.3" width="250" height="21.7" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lu-h" x="68" y="163.2" text-anchor="start">TV 0.5 L</text>
<rect x="60" y="40.0" width="250" height="108.3" fill="var(--fill2)" stroke="var(--line)"/>
<text class="lu-h" x="68" y="98.2" text-anchor="start">IRV 2.5 L</text>
<polyline points="165.0,159.2 167.3,152.7 169.7,148.8 172.0,148.9 174.3,153.0 176.7,159.5 179.0,165.9 181.3,169.6 183.7,169.3 186.0,165.0 188.3,158.5 190.7,152.2 193.0,148.6 195.3,149.2 197.7,153.6 200.0,160.2 202.3,166.4 204.7,169.8 207.0,169.0 209.3,164.4 211.7,167.5 214.0,154.7 216.3,142.0 218.7,129.2 221.0,116.5 223.3,103.7 225.7,91.0 228.0,78.2 230.3,65.5 232.7,52.7 235.0,40.0 237.3,53.0 239.7,66.0 242.0,79.0 244.3,92.0 246.7,105.0 249.0,118.0 251.3,131.0 253.7,144.0 256.0,157.0 258.3,170.0 260.7,183.0 263.0,196.0 265.3,209.0 267.7,222.0 270.0,235.0 272.3,229.9 274.7,224.9 277.0,219.8 279.3,214.8 281.7,209.7 284.0,204.7 286.3,199.6 288.7,194.6 291.0,189.5 293.3,184.4 295.7,179.4 298.0,174.3 300.3,169.3 302.7,164.2 305.0,159.2" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
<line x1="330" y1="170.0" x2="330" y2="300.0" stroke="var(--c4)" stroke-width="3"/>
<line x1="325" y1="170.0" x2="335" y2="170.0" stroke="var(--c4)" stroke-width="2"/>
<line x1="325" y1="300.0" x2="335" y2="300.0" stroke="var(--c4)" stroke-width="2"/>
<text class="lu-h" x="338" y="239.0" text-anchor="start" style="fill:var(--c4)">FRC 3.0</text>
<line x1="330" y1="40.0" x2="330" y2="170.0" stroke="var(--c2)" stroke-width="3"/>
<line x1="325" y1="40.0" x2="335" y2="40.0" stroke="var(--c2)" stroke-width="2"/>
<line x1="325" y1="170.0" x2="335" y2="170.0" stroke="var(--c2)" stroke-width="2"/>
<text class="lu-h" x="338" y="109.0" text-anchor="start" style="fill:var(--c2)">IC 3.0</text>
<line x1="400" y1="40.0" x2="400" y2="235.0" stroke="var(--c3)" stroke-width="3"/>
<line x1="395" y1="40.0" x2="405" y2="40.0" stroke="var(--c3)" stroke-width="2"/>
<line x1="395" y1="235.0" x2="405" y2="235.0" stroke="var(--c3)" stroke-width="2"/>
<text class="lu-h" x="408" y="141.5" text-anchor="start" style="fill:var(--c3)">VC 4.5</text>
<line x1="470" y1="40.0" x2="470" y2="300.0" stroke="var(--c1)" stroke-width="3"/>
<line x1="465" y1="40.0" x2="475" y2="40.0" stroke="var(--c1)" stroke-width="2"/>
<line x1="465" y1="300.0" x2="475" y2="300.0" stroke="var(--c1)" stroke-width="2"/>
<text class="lu-h" x="478" y="174.0" text-anchor="start" style="fill:var(--c1)">TLC 6.0</text>
<text class="lu-s" x="54" y="304.0" text-anchor="end">0</text>
<text class="lu-s" x="54" y="260.7" text-anchor="end">1</text>
<text class="lu-s" x="54" y="217.3" text-anchor="end">2</text>
<text class="lu-s" x="54" y="174.0" text-anchor="end">3</text>
<text class="lu-s" x="54" y="130.7" text-anchor="end">4</text>
<text class="lu-s" x="54" y="87.3" text-anchor="end">5</text>
<text class="lu-s" x="54" y="44.0" text-anchor="end">6</text>
<text class="lu-v" x="22" y="170.0" text-anchor="middle" style="writing-mode:vertical-rl">Liters</text>
<rect x="534" y="40" width="146" height="120" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="lu-h" x="542" y="58" text-anchor="start">Spirometer measures</text>
<text class="lu-s" x="542" y="74" text-anchor="start">TV, IRV, ERV, IC, VC,</text>
<text class="lu-s" x="542" y="88" text-anchor="start">FVC, FEV₁</text>
<text class="lu-h" x="542" y="112" text-anchor="start" style="fill:var(--c1)">Cannot measure</text>
<text class="lu-s" x="542" y="128" text-anchor="start">RV → so not FRC or TLC</text>
<text class="lu-s" x="542" y="142" text-anchor="start">(He dilution / pleth)</text>
<rect x="534" y="172" width="146" height="128" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="lu-h" x="542" y="190" text-anchor="start">Obstructive</text>
<text class="lu-s" x="542" y="206" text-anchor="start">↑ RV, FRC, TLC</text>
<text class="lu-s" x="542" y="220" text-anchor="start">↓ VC, FEV₁/FVC &lt; 0.7</text>
<text class="lu-h" x="542" y="244" text-anchor="start">Restrictive</text>
<text class="lu-s" x="542" y="260" text-anchor="start">↓ all volumes</text>
<text class="lu-s" x="542" y="274" text-anchor="start">FEV₁/FVC normal</text>
<text class="lu-s" x="542" y="288" text-anchor="start">or ↑</text>
</svg>
`

export default {
  summary: [
    '**External respiration** is O₂/CO₂ exchange between air and blood. **Cellular respiration** is O₂ use in mitochondria. **Hypoxemia** = low arterial PO₂ (a failure of the respiratory system). **Hypoxia** = inadequate O₂ delivery to or use by tissues: hypoxemic, anemic, circulatory or histotoxic.',
    '**Conducting zone** (trachea → terminal bronchioles) = **anatomic dead space ~150 mL**, no gas exchange. **Respiratory zone** (respiratory bronchioles → alveoli) = gas exchange, ~2.5–3 L at rest. Non-respiratory functions include **ACE activation of Ang I** (and **bradykinin breakdown**: ACE-inhibitor cough), **serotonin inactivation** (which is why carcinoid heart disease is **right-sided**), and the thoracoabdominal pump.',
    'Volumes: **TV 0.5, IRV 2.5, ERV 1.5, RV 1.5 L**. Capacities: **FRC = RV + ERV (3.0)**, **IC = TV + IRV**, **VC = IRV + TV + ERV (4.5)**, **TLC (6.0)**. **Spirometry cannot measure RV, FRC or TLC**; use **helium dilution** (C₁V₁ = C₂(V₁ + FRC)) or **body plethysmography** (Boyle’s law).',
    '**Minute ventilation = VT × RR** (500 × 15 = 7.5 L/min). **Alveolar ventilation = (VT − VD) × RR** (350 × 15 = **5.25 L/min**). **Deeper breaths raise alveolar ventilation more efficiently than faster ones**, because dead space is fixed. **P_ACO₂ is inversely proportional to V̇_A**.',
    '**Physiologic dead space = anatomic + alveolar** (ventilated but unperfused alveoli, e.g., pulmonary embolus). **Bohr: V_D/V_T = (PaCO₂ − P_ECO₂) / PaCO₂**. In an upright lung, **ventilation is greater at the base** (more compliant alveoli on the steep part of the pressure–volume curve).',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Respiration, hypoxia and hypoxemia',
      nodes: [
        {
          type: 'list',
          items: [
            'The respiratory system **gets O₂** from the environment, **eliminates CO₂**, and by removing acid-forming CO₂ is essential to **acid–base balance**.',
            '**External respiration:** getting O₂ to the tissues and removing CO₂ from them. **Cellular respiration:** using O₂ to make lots of ATP (oxidative phosphorylation). Without O₂, cells fall back on **lactate**, a low-ATP pathway.',
            '**Ventilation:** moving air from the atmosphere to the exchange surface.',
            'Steps: **ventilation** (convection, driven by skeletal respiratory muscles; rhythm set by brainstem centers, adjusted by chemoreceptors) → **diffusion** across the alveolar–capillary unit → **blood transport** → **diffusion** to tissues.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Overview of respiration: ventilation brings air to the alveolo-capillary unit; diffusion exchanges O₂ and CO₂; blood carries gases; brainstem centers and chemoreceptors regulate ventilation.', identify: ['Ventilation', 'Alveolo-capillary diffusion', 'Blood transport', 'Brainstem control', 'Chemoreceptors'] },
        {
          type: 'table',
          title: 'Types of hypoxia',
          head: ['Type', 'Problem', 'PaO₂', 'Example'],
          rows: [
            ['**Hypoxemic (hypoxic) hypoxia**', '**Respiratory system** fails to oxygenate blood', '**Low**', 'Hypoventilation, V/Q mismatch, shunt, diffusion limit, altitude'],
            ['**Anemic hypoxia**', 'Low O₂-carrying capacity', 'Normal', 'Anemia, **CO poisoning** (normal PaO₂, low SaO₂/content)'],
            ['**Circulatory (stagnant) hypoxia**', 'Low blood flow', 'Normal', 'Shock, heart failure'],
            ['**Histotoxic hypoxia**', 'Cells cannot **use** O₂ (cellular respiration fails)', 'Normal', '**Cyanide** (complex IV)'],
          ],
          caption: 'The lecture names hypoxemic, anemic, hypoperfusion and histotoxic. The examples are beyond lecture.',
        },
      ],
    },
    {
      id: 'airways',
      title: 'Airway divisions and non-respiratory functions',
      nodes: [
        {
          type: 'table',
          title: 'Ways to divide the respiratory tract',
          head: ['Division', 'Parts', 'Why it matters'],
          rows: [
            ['**Anatomic (clinical)**', '**Upper** (nose, pharynx, larynx) vs **lower** (trachea and below)', 'Categorizes infections (URI vs LRTI)'],
            ['**Functional**', '**Conducting** (no exchange; dead space ~150 mL) vs **respiratory** zone (exchange; ~2.5–3 L)', 'Dead space and alveolar ventilation'],
            ['**Mechanical** (lower tract)', '**Extrathoracic** airways (surrounded by atmospheric pressure) vs **intrathoracic** airways (surrounded by **intrapleural** pressure: extrapulmonary and intrapulmonary)', 'Dynamic compression; **inspiratory vs expiratory** flow limitation on flow–volume loops'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Divisions of the respiratory system: anatomic (upper vs lower), functional (conducting vs respiratory zone), and mechanical (extrathoracic vs intrathoracic airways and the pressures around them).', identify: ['Extrathoracic airway', 'Intrathoracic airway', 'Inspiration vs expiration pressures'] },
        { type: 'slide', n: 13, caption: 'Conducting zone (generations 0–16: trachea to terminal bronchioles; anatomic dead space ~150 mL) vs respiratory zone (17–23: respiratory bronchioles to alveoli; most of the lung volume). Cross-sectional area explodes in the respiratory zone.', identify: ['Conducting zone', 'Respiratory zone', 'Total cross-sectional area curve'] },
        { type: 'slide', n: 14, caption: 'Mucociliary clearance: cilia beat toward the pharynx under a mucus layer that traps particles; impaired in smokers and the elderly.', identify: ['Cilia', 'Mucus layer', 'Goblet cells', 'Direction of transport'] },
        { type: 'slide', n: 15, caption: 'Airway wall components by level: cartilage prevents collapse; smooth muscle regulates resistance; as airways branch, cartilage disappears and smooth muscle becomes more prominent.', identify: ['Cartilage', 'Smooth muscle', 'Glands', 'BALT'] },
        {
          type: 'list',
          title: 'Non-respiratory functions',
          items: [
            '**Water loss and heat elimination**: inspired air is humidified, so exhaled air carries water. This is a major **insensible** water loss.',
            '**Thoracoabdominal pump**: breathing enhances **venous and lymphatic return**. Compromise it (e.g., **tension pneumothorax** raises intrapleural pressure) and **venous return can fall dramatically**.',
            '**Acid–base balance** via CO₂.',
            '**Speech**; the **nose** as the organ of smell.',
            '**Defense** against inhaled matter (mucociliary clearance, BALT, macrophages).',
            '**Activates and inactivates** circulating substances (pulmonary endothelium).',
          ],
        },
        { type: 'slide', n: 21, caption: 'Pneumothorax impairs venous return: positive pleural pressure collapses the lung, shifts the mediastinum, and compresses the great veins.', identify: ['Collapsed lung', 'Mediastinal shift', 'Compressed venous return'] },
        { type: 'slide', n: 23, caption: 'Fate of substances in the pulmonary circulation (West Table 4.1): Ang I converted; bradykinin up to 80% inactivated; serotonin almost completely removed; norepinephrine up to 30% removed; PGE₂ and PGF₂α almost completely removed; epinephrine, histamine, dopamine, PGI₂ and Ang II unaffected.', identify: ['Angiotensin I → II', 'Bradykinin inactivated', 'Serotonin removed', 'Prostaglandins removed'] },
        { type: 'slide', n: 24, caption: 'RAAS: angiotensin I is converted to angiotensin II mainly by ACE on pulmonary endothelial cells. Serum ACE can be followed in sarcoidosis.', identify: ['Liver: angiotensinogen', 'Kidney: renin', 'Lung: ACE', 'Adrenal: aldosterone'] },
        { type: 'slide', n: 26, caption: 'ACE inhibitors block bradykinin inactivation; bradykinin (B2 receptors → NO, ↑ permeability) accumulates, causing cough and rarely angioedema.', identify: ['Kininogen → bradykinin', 'ACE (kininase II)', 'B2 receptor', 'Cough / angioedema'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'ACE inhibitor cough and angioedema',
          items: [
            '**Dry cough** in ~5–20% of patients on ACE inhibitors; **switch to an ARB** (no bradykinin effect).',
            '**Angioedema** (lips, tongue, larynx) is rare (~0.1–0.7%) but can be fatal. It is **more common in Black patients**. It is a **contraindication** to any ACE inhibitor and to **sacubitril** (neprilysin also breaks down bradykinin). Epinephrine and antihistamines work poorly. Also contraindicated in **hereditary angioedema** (C1-esterase inhibitor deficiency).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 27, caption: 'Carcinoid heart disease: serotonin from carcinoid tumors (usually with liver metastases) causes fibrotic plaques on right-sided valves → tricuspid regurgitation and pulmonary stenosis; the lung inactivates serotonin, sparing the left side.', identify: ['Thickened tricuspid valve', 'Pulmonary valve', 'Right heart enlargement'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Carcinoid heart disease numbers',
          text: 'Slide 27 says carcinoid heart disease occurs in "**50% of patients with carcinoid tumors**" and calls it "a **major** cause of tricuspid regurgitation". More precisely, it affects up to about **half of patients with carcinoid syndrome**, which usually means **liver metastases** (only then does serotonin bypass hepatic MAO and reach the right heart). Most GI carcinoid tumors never cause the syndrome. Carcinoid is a **classic** cause of **primary (organic) TR plus pulmonary stenosis**. But the most common cause of TR overall is **functional (secondary)** TR from RV/annular dilation. **Left-sided** valve involvement points to a **PFO** or **bronchial carcinoid** (beyond lecture).',
        },
      ],
    },
    {
      id: 'volumes',
      title: 'Static lung volumes and capacities',
      nodes: [
        { type: 'svg', title: 'Lung volumes on a spirogram', svg: luSvg },
        {
          type: 'list',
          items: [
            '**Tidal volume (VT):** volume entering and leaving at rest, about **500 mL**.',
            '**Inspiratory reserve volume (IRV)** and **expiratory reserve volume (ERV)**: substantial reserves above and below VT.',
            '**Residual volume (RV):** the lungs **never completely empty**, because small airways collapse. Trapped air means gas exchange continues between breaths.',
            '**FRC = RV + ERV**: lung volume after a normal passive expiration. It is the "**resting**" volume, the **equilibrium point** where lung recoil inward balances chest-wall recoil outward.',
            '**IC = TV + IRV**; **VC = IRV + TV + ERV** (total air that can be moved in and out); **TLC = all four**.',
            'Breathing around FRC is efficient: **least work** to inflate partly inflated lungs, and **lowest pulmonary vascular resistance**.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Lung volumes and capacities (Levitzky Fig 3-1): TLC 6.0 L = IRV 2.5 + TV 0.5 + ERV 1.5 + RV 1.5; FRC 3.0, IC 3.0, VC 4.5.', identify: ['IRV', 'TV', 'ERV', 'RV', 'FRC', 'IC', 'VC', 'TLC'] },
        { type: 'slide', n: 30, caption: 'Normal spirogram with static volumes; RV cannot be measured with a spirometer, so FRC and TLC cannot be calculated from it.', identify: ['Maximal inspiration', 'Resting tidal breathing', 'Maximal expiration', 'RV (not measurable)'] },
        { type: 'slide', n: 33, caption: 'The traditional spirometer measures TV, IRV, IC, ERV, VC and dynamic parameters (FVC, FEV₁), but not RV or capacities that include RV (FRC, TLC).', identify: ['Spirometer bell', 'Kymograph tracing', 'FVC/FEV₁'] },
        {
          type: 'list',
          title: 'Pulmonary function tests (slide 32)',
          items: [
            '**Spirometry**: static volumes except RV (helps with **restrictive** disease), **dynamic tests** such as FVC and FEV₁ (diagnostic for **obstructive** disease), and **flow–volume loops** (distinguish fixed vs variable and intrathoracic vs extrathoracic obstruction).',
            '**Helium dilution** or **body plethysmography**: **RV, FRC, TLC**.',
            '**Diffusing capacity (DLCO)**: diffusion abnormalities (covered in later lectures).',
            '**Arterial blood gas**: PO₂, PCO₂, pH, HCO₃⁻, Hb, SaO₂. Distinguishes causes of hypoxia and acid–base disturbances.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Helium dilution ("be prepared to do this calculation on the boards")',
          text: 'Helium is **virtually insoluble in blood**, so none is lost. Start with a spirometer of volume **V₁** containing helium at concentration **C₁**. Connect the subject at **FRC** (end of a normal expiration) and let them breathe until the helium spreads evenly through spirometer + lungs to a new concentration **C₂**. Conservation of helium gives **C₁V₁ = C₂(V₁ + FRC)**, so **FRC = V₁(C₁ − C₂)/C₂**. **Example:** V₁ = 5 L, C₁ = 10%, C₂ = 6% → FRC = 5 × (10 − 6)/6 = **3.33 L**. Helium only reaches **communicating** airspaces, so it **underestimates** FRC when gas is trapped (emphysema, bullae).',
        },
        { type: 'slide', n: 34, caption: 'Helium dilution: before equilibration, helium is only in the spirometer (C₁, V₁); after, it is evenly mixed in spirometer + lungs (C₂, V₁ + FRC). C₁V₁ = C₂(V₁ + FRC).', identify: ['Before equilibration', 'After equilibration', 'C₁V₁ = C₂(V₁ + V₂)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Body plethysmography (Boyle’s law)',
          text: 'The subject sits in a **sealed box** and makes an inspiratory effort against a **closed mouthpiece** at FRC. Chest expansion **lowers alveolar pressure** (measured at the mouth) and **raises box pressure** by a measurable volume change. **P₁V₁ = P₂(V₁ + ΔV)** gives the thoracic gas volume. Because it counts **all** gas in the thorax, **including trapped gas**, it gives a **higher FRC than helium dilution in COPD**. The difference estimates the volume of **trapped, non-communicating gas** (beyond lecture: the comparison).',
        },
        { type: 'slide', n: 36, caption: 'Static lung volumes in restrictive vs obstructive disease compared with normal: restrictive lowers all volumes; obstructive raises RV, FRC and TLC (air trapping) while VC falls.', identify: ['Normal', 'Restrictive (all ↓)', 'Obstructive (RV, FRC, TLC ↑)'] },
        {
          type: 'table',
          title: 'Obstructive vs restrictive patterns',
          head: ['', 'Obstructive (COPD, asthma)', 'Restrictive (fibrosis, neuromuscular, chest wall)'],
          rows: [
            ['TLC', '**↑** (or normal)', '**↓** (defining feature)'],
            ['RV, FRC', '**↑** (air trapping, hyperinflation)', '↓ (parenchymal); RV may be normal or ↑ in neuromuscular disease'],
            ['VC / FVC', '↓', '↓'],
            ['FEV₁', '**↓↓**', '↓'],
            ['FEV₁/FVC', '**< 0.70**', '**Normal or ↑** (stiff lungs pull airways open)'],
            ['DLCO', '↓ in emphysema; normal or ↑ in asthma', '↓ in parenchymal (ILD); normal in extraparenchymal'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ventilation',
      title: 'Minute and alveolar ventilation',
      nodes: [
        {
          type: 'list',
          items: [
            '**Pulmonary (minute) ventilation** V̇_E = **VT × RR** = 500 mL × 15/min = **7,500 mL/min**. It is the respiratory equivalent of cardiac output and **sets the work of the respiratory muscles**.',
            'At the end of each inspiration, the **conducting airways are filled with fresh air** that never reaches the alveoli. So only **350 mL of each 500-mL breath** is fresh gas delivered to the alveoli.',
            '**Alveolar ventilation** V̇_A = **(VT − VD) × RR** = (500 − 150) × 15 = **5,250 mL/min**. This is the air available for **gas exchange**.',
            'You **must know** both equations.',
          ],
        },
        { type: 'slide', n: 39, caption: 'Dead space reduces alveolar ventilation: the last 150 mL of each inspired breath stays in the conducting airways, and the first 150 mL expired is dead-space air.', identify: ['Anatomic dead space (150 mL)', 'Fresh air reaching alveoli (350 mL)', 'Alveolar gas'] },
        { type: 'slide', n: 41, caption: 'Effect of breathing pattern (Sherwood Table 13-3): same minute ventilation (6000 mL/min) gives very different alveolar ventilation, from 4200 mL/min (quiet breathing) to 5250 (deep, slow) to 0 (shallow, rapid at VT = dead space).', identify: ['Quiet breathing', 'Deep, slow breathing', 'Shallow, rapid breathing', 'Alveolar ventilation column'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why depth beats rate',
          text: 'Dead space is a **fixed tax on every breath**. At **VT 150 mL × 40/min** (6 L/min of minute ventilation), **alveolar ventilation is zero**: every breath only moves air in and out of the airways. At **VT 1,200 × 5/min** (also 6 L/min), alveolar ventilation is **5.25 L/min**. This is why **rapid shallow breathing** (respiratory muscle fatigue, restrictive disease, opioids with tachypnea) causes **CO₂ retention** even when minute ventilation looks normal. It is also why mechanical ventilation targets adequate **tidal volume**.',
        },
        { type: 'slide', n: 42, caption: 'Alveolar ventilation determines alveolar PO₂ and PCO₂: hyperventilation raises P_AO₂ and lowers P_ACO₂; hypoventilation does the reverse (normal ~104 and 40 mm Hg).', identify: ['P_AO₂ curve', 'P_ACO₂ curve', 'Normal resting point', 'Hypo- vs hyperventilation'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The alveolar ventilation equation',
          text: '**P_ACO₂ = (V̇CO₂ × 0.863) / V̇_A**. At constant CO₂ production, **halving alveolar ventilation doubles P_ACO₂** (40 → 80). Combine with the **alveolar gas equation**: **P_AO₂ = F_IO₂(P_B − P_H₂O) − P_ACO₂/R = 0.21(760 − 47) − 40/0.8 ≈ 100 mm Hg**. The slide uses 104, the Guyton value. Hypoventilation raises P_ACO₂ and therefore lowers P_AO₂, with a **normal A–a gradient** (beyond lecture: the equations).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'dead-space',
      title: 'Dead space and the Bohr equation',
      nodes: [
        {
          type: 'list',
          items: [
            '**Dead space:** the volume of the respiratory system that is **ventilated but does not participate in gas exchange**.',
            '**Anatomic dead space** = the conducting airways, about **150 mL** (~1 mL per lb of ideal body weight; beyond lecture).',
            '**Alveolar dead space** = alveoli that are **ventilated but not perfused** (e.g., distal to a **pulmonary embolus**). These shrink the effective respiratory zone.',
            '**Physiologic (total, functional) dead space = anatomic + alveolar.** In a healthy person, alveolar dead space is almost zero, so physiologic ≈ anatomic. The lung apex contributes most of what little there is.',
          ],
        },
        { type: 'slide', n: 45, caption: 'Alveolar dead space: alveoli ventilated but not perfused, e.g., downstream of a pulmonary embolus.', identify: ['Pulmonary embolus', 'Unperfused ventilated region'] },
        { type: 'slide', n: 47, caption: 'Physiologic dead space by the Bohr equation: V_D = V_T × (PaCO₂ − P_ECO₂)/PaCO₂, assuming all expired CO₂ comes from functioning alveoli and inspired CO₂ ≈ 0.', identify: ['V_D', 'V_T', 'PaCO₂', 'P_ECO₂ (mixed expired)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the Bohr equation works',
          text: 'All exhaled CO₂ comes from **functioning alveoli**, whose PCO₂ equals arterial PCO₂ (~40). Dead-space gas contains **no CO₂**. So the **mixed expired PCO₂** is alveolar PCO₂ **diluted** by dead-space air. **Example:** PaCO₂ 40, P_ECO₂ 28, VT 500 → V_D/V_T = (40 − 28)/40 = 0.30 → **V_D = 150 mL**. A rise in V_D/V_T (normal ~0.2–0.35) signals **alveolar dead space**: PE, low cardiac output, or emphysema.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Must know" vs "do not need to calculate"',
          text: 'Slide 49 headlines "You must know these equations", while its speaker notes say you will not need to memorize or calculate the Bohr equation on **this course’s** exam. For **COMLEX/USMLE**, know all three (V̇_E, V̇_A, Bohr). Dead-space and alveolar-ventilation calculations are classic board items.',
        },
      ],
    },
    {
      id: 'regional',
      title: 'Regional differences in ventilation',
      nodes: [
        { type: 'slide', n: 51, caption: 'Regional ventilation with inhaled ¹³³Xe in an upright subject: ventilation per unit volume is highest in the lower zone and lowest at the apex.', identify: ['Lower zone (highest)', 'Middle zone', 'Upper zone (lowest)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the base ventilates better',
          text: 'Gravity makes **intrapleural pressure less negative at the base** (≈ −2.5 cm H₂O) than at the **apex** (≈ −10). So at FRC, **apical alveoli are already more distended**: they sit on the **flat, stiff top** of the pressure–volume curve. **Basal alveoli are smaller**, on the **steep, compliant** part. Each breath therefore **expands basal alveoli more**: **ventilation is greater at the base**. Perfusion is even more base-weighted. So **V/Q is highest at the apex** (where reactivation TB thrives) and lowest at the base. At very low lung volumes (near RV), basal airways close and the pattern reverses (beyond lecture: the mechanism).',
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
          title: 'Thoracic mechanics and ventilation (beyond lecture)',
          items: [
            '**Tidal volume depends on rib and diaphragm motion.** Upper ribs move in **pump-handle** (↑ AP diameter); lower ribs in **bucket-handle** (↑ transverse diameter). Rib dysfunction (inhalation or exhalation restriction) and a flattened diaphragm reduce **VT** and therefore **alveolar ventilation**.',
            'Techniques: **rib raising** (also normalizes T1–T6 sympathetic tone to the lungs), **muscle energy for rib dysfunction**, **diaphragm doming/redoming**, **thoracic inlet release**, and the **thoracic lymphatic pump** (enhances the thoracoabdominal pump the lecture describes).',
            '**Phrenic nerve C3–C5**: cervical somatic dysfunction is examined in patients with diaphragmatic weakness or hiccups.',
            'Avoid the thoracic pump with **rib fractures**, **pneumothorax**, or suspected malignancy at the site.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Functional residual capacity equals:',
      choices: [
        { text: 'RV + ERV', why: 'Correct.' },
        { text: 'TV + IRV', why: 'Inspiratory capacity.' },
        { text: 'IRV + TV + ERV', why: 'Vital capacity.' },
        { text: 'RV + TV', why: 'Not a named capacity.' },
        { text: 'TLC − RV', why: 'Vital capacity.' },
      ],
      answer: 0,
      explanation: 'FRC: volume after a passive tidal expiration (~3.0 L), the lung–chest wall equilibrium point.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which value CANNOT be obtained from simple spirometry?',
      choices: [
        { text: 'Vital capacity', why: 'Measurable.' },
        { text: 'Inspiratory capacity', why: 'Measurable.' },
        { text: 'FEV₁', why: 'Measurable.' },
        { text: 'Functional residual capacity', why: 'Correct. It contains RV.' },
        { text: 'Expiratory reserve volume', why: 'Measurable.' },
      ],
      answer: 3,
      explanation: 'RV, FRC and TLC need helium dilution, nitrogen washout or plethysmography.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A spirometer of 4 L contains 10% helium. After equilibration with the subject’s lungs at FRC, helium is 5%. FRC is:',
      choices: [
        { text: '2 L', why: 'Arithmetic slip.' },
        { text: '4 L', why: 'Correct. FRC = 4 × (10 − 5)/5 = 4 L.' },
        { text: '8 L', why: 'Used the wrong denominator.' },
        { text: '0.5 L', why: 'No.' },
        { text: '6 L', why: 'No.' },
      ],
      answer: 1,
      explanation: 'C₁V₁ = C₂(V₁ + FRC) → 0.4 = 0.05(4 + FRC) → FRC = 4 L.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'VT 600 mL, dead space 150 mL, RR 12/min. Alveolar ventilation is:',
      choices: [
        { text: '7,200 mL/min', why: 'That is minute ventilation.' },
        { text: '5,400 mL/min', why: 'Correct. (600 − 150) × 12.' },
        { text: '1,800 mL/min', why: 'Dead-space ventilation.' },
        { text: '4,500 mL/min', why: 'Arithmetic slip.' },
        { text: '6,000 mL/min', why: 'No.' },
      ],
      answer: 1,
      explanation: 'V̇_A = (VT − VD) × RR.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which breathing pattern gives the greatest alveolar ventilation at the same minute ventilation?',
      choices: [
        { text: 'VT 150 mL, RR 40', why: 'Alveolar ventilation is 0.' },
        { text: 'VT 300 mL, RR 20', why: '3,000 mL/min.' },
        { text: 'VT 600 mL, RR 10', why: 'Correct. 4,500 mL/min.' },
        { text: 'VT 200 mL, RR 30', why: '1,500 mL/min.' },
        { text: 'All are equal', why: 'Dead space makes them differ.' },
      ],
      answer: 2,
      explanation: 'Deeper breaths dilute the fixed dead space.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Physiologic dead space equals:',
      choices: [
        { text: 'Anatomic dead space only', why: 'True only in health.' },
        { text: 'Anatomic + alveolar dead space', why: 'Correct.' },
        { text: 'Residual volume', why: 'Different concept.' },
        { text: 'FRC − RV', why: 'That is ERV.' },
        { text: 'Tidal volume − anatomic dead space', why: 'That is the alveolar portion of a breath.' },
      ],
      answer: 1,
      explanation: 'Alveolar dead space = ventilated but unperfused alveoli.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'PaCO₂ 40 mm Hg, mixed expired PCO₂ 30 mm Hg, VT 600 mL. Physiologic dead space is:',
      choices: [
        { text: '100 mL', why: 'Arithmetic slip.' },
        { text: '150 mL', why: 'Correct. 600 × (40 − 30)/40.' },
        { text: '200 mL', why: 'No.' },
        { text: '450 mL', why: 'That is the alveolar part.' },
        { text: '300 mL', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bohr: V_D = V_T × (PaCO₂ − P_ECO₂)/PaCO₂.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'If alveolar ventilation is halved and CO₂ production is unchanged, P_ACO₂ will:',
      choices: [
        { text: 'Halve', why: 'Inverse relation.' },
        { text: 'Double', why: 'Correct.' },
        { text: 'Stay the same', why: 'No.' },
        { text: 'Rise by 10%', why: 'No.' },
        { text: 'Fall to zero', why: 'No.' },
      ],
      answer: 1,
      explanation: 'P_ACO₂ ∝ V̇CO₂/V̇_A.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In an upright person at rest, ventilation per unit lung volume is greatest at the:',
      choices: [
        { text: 'Apex', why: 'Apical alveoli are already distended (less compliant).' },
        { text: 'Base', why: 'Correct.' },
        { text: 'Hilum only', why: 'No.' },
        { text: 'Equal everywhere', why: 'Gravity creates a gradient.' },
        { text: 'Anterior segments only', why: 'Not the upright gradient.' },
      ],
      answer: 1,
      explanation: 'Basal alveoli sit on the steep part of the compliance curve.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Pulmonary endothelial ACE is responsible for:',
      choices: [
        { text: 'Converting angiotensinogen to Ang I', why: 'That is renin.' },
        { text: 'Converting Ang I to Ang II and inactivating bradykinin', why: 'Correct.' },
        { text: 'Inactivating Ang II', why: 'Ang II passes unaffected.' },
        { text: 'Producing surfactant', why: 'Type II pneumocytes.' },
        { text: 'Activating serotonin', why: 'The lung removes serotonin.' },
      ],
      answer: 1,
      explanation: 'ACE = kininase II. ACE inhibitors raise bradykinin → cough, angioedema.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Carcinoid heart disease mainly affects the right-sided valves because:',
      choices: [
        { text: 'The lung inactivates most serotonin before it reaches the left heart', why: 'Correct.' },
        { text: 'Left-sided valves lack serotonin receptors', why: 'No.' },
        { text: 'Right-sided pressures are higher', why: 'They are lower.' },
        { text: 'Carcinoid tumors arise in the right atrium', why: 'No.' },
        { text: 'Serotonin is made in the lung', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Left-sided disease suggests a PFO or bronchial carcinoid.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Anatomic dead space consists of:',
      choices: [
        { text: 'The conducting airways from nose/mouth to terminal bronchioles', why: 'Correct. ~150 mL.' },
        { text: 'Unperfused alveoli', why: 'That is alveolar dead space.' },
        { text: 'Residual volume', why: 'No.' },
        { text: 'The respiratory bronchioles and alveoli', why: 'That is the respiratory zone.' },
        { text: 'The pleural space', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Conducting zone = generations 0–16.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 67-year-old man with emphysema has FRC 4.8 L by body plethysmography but 3.6 L by helium dilution. What does the difference represent?',
      choices: [
        { text: 'Trapped gas in non-communicating airspaces (bullae), counted by plethysmography but not reached by helium', why: 'Correct.' },
        { text: 'Measurement error; the values should be equal', why: 'The difference is physiologic.' },
        { text: 'Helium dissolving in blood', why: 'Helium is nearly insoluble.' },
        { text: 'Dead space', why: 'Different concept.' },
        { text: 'Restrictive disease', why: 'FRC is high, not low.' },
      ],
      answer: 0,
      explanation: 'Plethysmography (Boyle’s law) counts all thoracic gas.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 58-year-old woman with dyspnea has FEV₁/FVC 0.82, TLC 62% predicted, and DLCO 45% predicted. Most likely pattern?',
      choices: [
        { text: 'Restrictive parenchymal disease (e.g., idiopathic pulmonary fibrosis)', why: 'Correct.' },
        { text: 'COPD', why: 'FEV₁/FVC would be < 0.7, TLC ↑.' },
        { text: 'Asthma', why: 'Obstructive, normal TLC, normal/↑ DLCO.' },
        { text: 'Neuromuscular weakness', why: 'Restrictive but usually normal DLCO.' },
        { text: 'Obesity hypoventilation', why: 'DLCO usually normal or ↑.' },
      ],
      answer: 0,
      explanation: 'Low TLC = restriction; low DLCO = parenchymal.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 34-year-old woman 2 weeks postpartum has sudden pleuritic chest pain and dyspnea. Her V_D/V_T ratio is 0.55 (normal ~0.3). Best explanation?',
      choices: [
        { text: 'Increased alveolar dead space from pulmonary embolism (ventilated, unperfused alveoli)', why: 'Correct.' },
        { text: 'Increased anatomic dead space', why: 'Airway volume is unchanged.' },
        { text: 'Shunt from atelectasis', why: 'Shunt does not raise V_D/V_T this way.' },
        { text: 'Reduced residual volume', why: 'Unrelated.' },
        { text: 'Hypoventilation', why: 'Would raise PaCO₂, not V_D/V_T.' },
      ],
      answer: 0,
      explanation: 'PE: ↑ alveolar dead space, often low P_ETCO₂.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 72-year-old woman on high-dose opioids after surgery breathes at 28/min with VT 200 mL. ABG: pH 7.24, PaCO₂ 66. Why is she hypercapnic despite a minute ventilation of 5.6 L/min?',
      choices: [
        { text: 'Shallow breaths mostly ventilate dead space: V̇_A = (200 − 150) × 28 = 1.4 L/min', why: 'Correct.' },
        { text: 'Her CO₂ production is very high', why: 'Not the main cause.' },
        { text: 'Pulmonary embolism', why: 'Not suggested.' },
        { text: 'Metabolic acidosis', why: 'The primary problem is respiratory.' },
        { text: 'Her minute ventilation is excessive', why: 'Minute ventilation is not the issue; alveolar ventilation is.' },
      ],
      answer: 0,
      explanation: 'Rapid shallow breathing → low alveolar ventilation → CO₂ retention.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 26-year-old man is stabbed in the left chest. He has absent breath sounds, tracheal deviation to the right, distended neck veins and BP 74/40 mm Hg. Why is he hypotensive?',
      choices: [
        { text: 'Positive intrapleural pressure compresses the great veins and abolishes the thoracoabdominal pump, reducing venous return', why: 'Correct. Tension pneumothorax.' },
        { text: 'Hypovolemia from blood loss alone', why: 'Distended neck veins argue against pure hypovolemia.' },
        { text: 'Increased alveolar ventilation', why: 'No.' },
        { text: 'Left ventricular failure', why: 'Obstructive shock.' },
        { text: 'Vasovagal syncope', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with immediate needle decompression, then a chest tube.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 59-year-old Black man starts lisinopril. Three weeks later he has sudden swelling of the lips and tongue with stridor. Mechanism?',
      choices: [
        { text: 'ACE inhibition prevents bradykinin breakdown; bradykinin increases vascular permeability', why: 'Correct.' },
        { text: 'IgE-mediated allergy to lisinopril', why: 'Not histamine/IgE-mediated.' },
        { text: 'Ang II excess', why: 'Ang II falls.' },
        { text: 'C1-esterase inhibitor overproduction', why: 'Deficiency causes HAE.' },
        { text: 'Pulmonary serotonin release', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Stop the ACE inhibitor permanently; secure the airway. Icatibant (B2 antagonist) may be considered. Avoid sacubitril.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 52-year-old man with flushing, diarrhea and wheezing has multiple liver masses and a holosystolic murmur at the left lower sternal border that increases with inspiration. Urine 5-HIAA is elevated. Why are the left-sided valves spared?',
      choices: [
        { text: 'Serotonin is largely inactivated in the pulmonary circulation', why: 'Correct.' },
        { text: 'The liver inactivates serotonin after it reaches the heart', why: 'Liver metastases bypass hepatic clearance; the lung clears it.' },
        { text: 'Left valves lack fibroblasts', why: 'No.' },
        { text: 'Systemic pressure destroys serotonin', why: 'No.' },
        { text: 'Serotonin only binds tricuspid tissue', why: 'Not the reason.' },
      ],
      answer: 0,
      explanation: 'Carcinoid syndrome with liver mets → right-sided valve plaques (TR, PS).',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 64-year-old woman with COPD has a low tidal volume, a flattened diaphragm and bilateral exhalation rib dysfunction of ribs 1–5. Which OMT approach best targets her alveolar ventilation?',
      choices: [
        { text: 'Muscle energy for the rib dysfunction, diaphragm doming, rib raising and thoracic inlet release, to improve tidal excursion and thoracic pumping', why: 'Correct.' },
        { text: 'Lumbar HVLA only', why: 'Does not address thoracic mechanics.' },
        { text: 'Vigorous thoracic pump during an acute exacerbation with pneumothorax', why: 'Contraindicated with pneumothorax.' },
        { text: 'Cervical HVLA to increase vagal tone and bronchoconstriction', why: 'Counterproductive.' },
        { text: 'Sacral rocking', why: 'Not targeted.' },
      ],
      answer: 0,
      explanation: 'Improving rib and diaphragm motion raises VT, which raises V̇_A more than raising rate does.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
