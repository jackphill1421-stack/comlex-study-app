// Source: FMM3/Physiology_export (1).zip › PHY L#30 - Diffusion, gas transport and control of breathing Fall 2026.pptx — Fruzsina K. Johnson, MD (52 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const gxSvg = `<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left panel: blood partial pressure along the pulmonary capillary over a 0.75-second transit time, as a percentage of the alveolar partial pressure. Nitrous oxide equilibrates almost immediately (perfusion limited). Oxygen normally equilibrates by about one third of the way along the capillary, leaving a large reserve; with a thickened membrane (fibrosis) or during exercise with a shorter transit time, oxygen may not equilibrate (diffusion limited). Carbon monoxide barely rises in plasma because hemoglobin soaks it up, so its uptake is diffusion limited, which is why it is used to measure DLCO. Right panel: ventilation rises steeply and linearly as arterial PCO2 increases above 40 mm Hg, sensed mainly by central chemoreceptors; ventilation barely changes as arterial PO2 falls until PO2 drops below about 60 mm Hg, then rises steeply, sensed by the carotid bodies.">
<style>.gx-t{fill:var(--ink);font-size:13px;font-weight:700}.gx-h{fill:var(--ink);font-size:11px;font-weight:700}.gx-v{fill:var(--ink);font-size:10.5px}.gx-s{fill:var(--muted);font-size:10px}</style>
<text class="gx-t" x="340" y="18" text-anchor="middle">Gas uptake along the capillary, and the chemical control of ventilation</text>
<line x1="50" y1="270" x2="320" y2="270" stroke="var(--ink)"/><line x1="50" y1="270" x2="50" y2="54" stroke="var(--ink)"/>
<line x1="50" y1="60.0" x2="320" y2="60.0" stroke="var(--muted)" stroke-dasharray="4 3"/>
<text class="gx-s" x="320" y="55" text-anchor="end">alveolar P</text>
<text class="gx-s" x="50.0" y="284" text-anchor="middle">0</text>
<text class="gx-s" x="140.0" y="284" text-anchor="middle">0.25</text>
<text class="gx-s" x="230.0" y="284" text-anchor="middle">0.5</text>
<text class="gx-s" x="320.0" y="284" text-anchor="middle">0.75</text>
<text class="gx-v" x="185.0" y="300" text-anchor="middle">Time in capillary (s)</text>
<text class="gx-v" x="16" y="165.0" text-anchor="middle" style="writing-mode:vertical-rl">Blood P (fraction of alveolar)</text>
<polyline points="50.0,270.0 52.7,172.4 55.4,120.2 58.1,92.2 60.8,77.2 63.5,69.2 66.2,64.9 68.9,62.6 71.6,61.4 74.3,60.8 77.0,60.4 79.7,60.2 82.4,60.1 85.1,60.1 87.8,60.0 90.5,60.0 93.2,60.0 95.9,60.0 98.6,60.0 101.3,60.0 104.0,60.0 106.7,60.0 109.4,60.0 112.1,60.0 114.8,60.0 117.5,60.0 120.2,60.0 122.9,60.0 125.6,60.0 128.3,60.0 131.0,60.0 133.7,60.0 136.4,60.0 139.1,60.0 141.8,60.0 144.5,60.0 147.2,60.0 149.9,60.0 152.6,60.0 155.3,60.0 158.0,60.0 160.7,60.0 163.4,60.0 166.1,60.0 168.8,60.0 171.5,60.0 174.2,60.0 176.9,60.0 179.6,60.0 182.3,60.0 185.0,60.0 187.7,60.0 190.4,60.0 193.1,60.0 195.8,60.0 198.5,60.0 201.2,60.0 203.9,60.0 206.6,60.0 209.3,60.0 212.0,60.0 214.7,60.0 217.4,60.0 220.1,60.0 222.8,60.0 225.5,60.0 228.2,60.0 230.9,60.0 233.6,60.0 236.3,60.0 239.0,60.0 241.7,60.0 244.4,60.0 247.1,60.0 249.8,60.0 252.5,60.0 255.2,60.0 257.9,60.0 260.6,60.0 263.3,60.0 266.0,60.0 268.7,60.0 271.4,60.0 274.1,60.0 276.8,60.0 279.5,60.0 282.2,60.0 284.9,60.0 287.6,60.0 290.3,60.0 293.0,60.0 295.7,60.0 298.4,60.0 301.1,60.0 303.8,60.0 306.5,60.0 309.2,60.0 311.9,60.0 314.6,60.0 317.3,60.0 320.0,60.0" fill="none" stroke="var(--c3)" stroke-width="2.6"/>
<polyline points="50.0,190.2 52.7,174.9 55.4,161.4 58.1,149.5 60.8,139.0 63.5,129.7 66.2,121.5 68.9,114.3 71.6,107.9 74.3,102.3 77.0,97.3 79.7,92.9 82.4,89.1 85.1,85.6 87.8,82.6 90.5,80.0 93.2,77.6 95.9,75.6 98.6,73.7 101.3,72.1 104.0,70.7 106.7,69.4 109.4,68.3 112.1,67.3 114.8,66.5 117.5,65.7 120.2,65.0 122.9,64.5 125.6,63.9 128.3,63.5 131.0,63.1 133.7,62.7 136.4,62.4 139.1,62.1 141.8,61.9 144.5,61.6 147.2,61.4 149.9,61.3 152.6,61.1 155.3,61.0 158.0,60.9 160.7,60.8 163.4,60.7 166.1,60.6 168.8,60.5 171.5,60.5 174.2,60.4 176.9,60.4 179.6,60.3 182.3,60.3 185.0,60.3 187.7,60.2 190.4,60.2 193.1,60.2 195.8,60.2 198.5,60.1 201.2,60.1 203.9,60.1 206.6,60.1 209.3,60.1 212.0,60.1 214.7,60.1 217.4,60.1 220.1,60.0 222.8,60.0 225.5,60.0 228.2,60.0 230.9,60.0 233.6,60.0 236.3,60.0 239.0,60.0 241.7,60.0 244.4,60.0 247.1,60.0 249.8,60.0 252.5,60.0 255.2,60.0 257.9,60.0 260.6,60.0 263.3,60.0 266.0,60.0 268.7,60.0 271.4,60.0 274.1,60.0 276.8,60.0 279.5,60.0 282.2,60.0 284.9,60.0 287.6,60.0 290.3,60.0 293.0,60.0 295.7,60.0 298.4,60.0 301.1,60.0 303.8,60.0 306.5,60.0 309.2,60.0 311.9,60.0 314.6,60.0 317.3,60.0 320.0,60.0" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<polyline points="50.0,190.2 52.7,187.4 55.4,184.7 58.1,182.1 60.8,179.5 63.5,177.0 66.2,174.5 68.9,172.1 71.6,169.7 74.3,167.4 77.0,165.1 79.7,162.9 82.4,160.7 85.1,158.5 87.8,156.5 90.5,154.4 93.2,152.4 95.9,150.4 98.6,148.5 101.3,146.7 104.0,144.8 106.7,143.0 109.4,141.3 112.1,139.5 114.8,137.9 117.5,136.2 120.2,134.6 122.9,133.0 125.6,131.5 128.3,129.9 131.0,128.5 133.7,127.0 136.4,125.6 139.1,124.2 141.8,122.8 144.5,121.5 147.2,120.2 149.9,118.9 152.6,117.7 155.3,116.5 158.0,115.3 160.7,114.1 163.4,112.9 166.1,111.8 168.8,110.7 171.5,109.6 174.2,108.6 176.9,107.6 179.6,106.5 182.3,105.6 185.0,104.6 187.7,103.7 190.4,102.7 193.1,101.8 195.8,100.9 198.5,100.1 201.2,99.2 203.9,98.4 206.6,97.6 209.3,96.8 212.0,96.0 214.7,95.2 217.4,94.5 220.1,93.8 222.8,93.0 225.5,92.3 228.2,91.7 230.9,91.0 233.6,90.3 236.3,89.7 239.0,89.1 241.7,88.4 244.4,87.8 247.1,87.2 249.8,86.7 252.5,86.1 255.2,85.5 257.9,85.0 260.6,84.5 263.3,84.0 266.0,83.4 268.7,83.0 271.4,82.5 274.1,82.0 276.8,81.5 279.5,81.1 282.2,80.6 284.9,80.2 287.6,79.8 290.3,79.3 293.0,78.9 295.7,78.5 298.4,78.1 301.1,77.7 303.8,77.4 306.5,77.0 309.2,76.6 311.9,76.3 314.6,75.9 317.3,75.6 320.0,75.3" fill="none" stroke="var(--c1)" stroke-width="2.6" stroke-dasharray="6 4"/>
<polyline points="50.0,270.0 52.7,269.9 55.4,269.8 58.1,269.7 60.8,269.7 63.5,269.6 66.2,269.5 68.9,269.4 71.6,269.3 74.3,269.2 77.0,269.2 79.7,269.1 82.4,269.0 85.1,268.9 87.8,268.8 90.5,268.7 93.2,268.7 95.9,268.6 98.6,268.5 101.3,268.4 104.0,268.3 106.7,268.2 109.4,268.2 112.1,268.1 114.8,268.0 117.5,267.9 120.2,267.8 122.9,267.7 125.6,267.6 128.3,267.6 131.0,267.5 133.7,267.4 136.4,267.3 139.1,267.2 141.8,267.1 144.5,267.1 147.2,267.0 149.9,266.9 152.6,266.8 155.3,266.7 158.0,266.6 160.7,266.6 163.4,266.5 166.1,266.4 168.8,266.3 171.5,266.2 174.2,266.1 176.9,266.1 179.6,266.0 182.3,265.9 185.0,265.8 187.7,265.7 190.4,265.6 193.1,265.5 195.8,265.5 198.5,265.4 201.2,265.3 203.9,265.2 206.6,265.1 209.3,265.0 212.0,265.0 214.7,264.9 217.4,264.8 220.1,264.7 222.8,264.6 225.5,264.5 228.2,264.5 230.9,264.4 233.6,264.3 236.3,264.2 239.0,264.1 241.7,264.0 244.4,264.0 247.1,263.9 249.8,263.8 252.5,263.7 255.2,263.6 257.9,263.5 260.6,263.4 263.3,263.4 266.0,263.3 268.7,263.2 271.4,263.1 274.1,263.0 276.8,262.9 279.5,262.9 282.2,262.8 284.9,262.7 287.6,262.6 290.3,262.5 293.0,262.4 295.7,262.4 298.4,262.3 301.1,262.2 303.8,262.1 306.5,262.0 309.2,261.9 311.9,261.9 314.6,261.8 317.3,261.7 320.0,261.6" fill="none" stroke="var(--c4)" stroke-width="2.6"/>
<line x1="111.2" y1="167.3" x2="129.2" y2="167.3" stroke="var(--c3)" stroke-width="2.6"/>
<text class="gx-s" x="135.2" y="171.3" text-anchor="start">N₂O: equilibrates at once (perfusion limited)</text>
<line x1="111.2" y1="184.3" x2="129.2" y2="184.3" stroke="var(--c2)" stroke-width="2.6"/>
<text class="gx-s" x="135.2" y="188.3" text-anchor="start">O₂ normal: equilibrated by ~0.25 s</text>
<line x1="111.2" y1="201.3" x2="129.2" y2="201.3" stroke="var(--c1)" stroke-width="2.6" stroke-dasharray="6 4"/>
<text class="gx-s" x="135.2" y="205.3" text-anchor="start">O₂, thick membrane / short transit:</text>
<line x1="111.2" y1="230.3" x2="129.2" y2="230.3" stroke="var(--c4)" stroke-width="2.6"/>
<text class="gx-s" x="135.2" y="234.3" text-anchor="start">CO: diffusion limited (used for DLCO)</text>
<text class="gx-s" x="135.2" y="217.3" text-anchor="start">diffusion limited</text>
<line x1="400" y1="270" x2="650" y2="270" stroke="var(--ink)"/><line x1="400" y1="270" x2="400" y2="54" stroke="var(--ink)"/>
<text class="gx-v" x="392" y="165.0" text-anchor="middle" style="writing-mode:vertical-rl">Ventilation</text>
<polyline points="450.0,253.2 455.0,253.2 460.0,253.2 465.0,253.2 470.0,249.8 475.0,244.8 480.0,239.8 485.0,234.7 490.0,229.7 495.0,224.6 500.0,219.6 505.0,214.6 510.0,209.5 515.0,204.5 520.0,199.4 525.0,194.4 530.0,189.4 535.0,184.3 540.0,179.3 545.0,174.2 550.0,169.2 555.0,164.2 560.0,159.1 565.0,154.1 570.0,149.0 575.0,144.0 580.0,139.0 585.0,133.9 590.0,128.9 595.0,123.8 600.0,118.8 605.0,113.8 610.0,108.7 615.0,103.7 620.0,98.6 625.0,93.6 630.0,88.6 635.0,83.5 640.0,78.5 645.0,73.4 650.0,68.4" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<polyline points="400.0,248.0 405.6,247.9 411.1,247.8 416.7,247.6 422.2,247.5 427.8,247.3 433.3,247.2 438.9,247.0 444.4,246.9 450.0,246.7 455.6,246.5 461.1,246.3 466.7,246.1 472.2,245.8 477.8,245.6 483.3,245.3 488.9,245.1 494.4,244.8 500.0,244.4 505.6,244.1 511.1,243.7 516.7,243.4 522.2,242.9 527.8,242.5 533.3,242.0 538.9,241.5 544.4,240.9 550.0,240.2 555.6,239.5 561.1,238.7 566.7,237.8 572.2,236.8 577.8,235.7 583.3,234.5 588.9,233.0 594.4,231.4 600.0,229.4 605.6,227.1 611.1,224.4 616.7,221.0 622.2,216.9 627.8,211.6 633.3,204.7 638.9,195.3 644.4,181.8 650.0,161.0" fill="none" stroke="var(--c2)" stroke-width="2.6" stroke-dasharray="6 4"/>
<text class="gx-h" x="408" y="89.4" text-anchor="start" style="fill:var(--c1)">↑ PaCO₂ (40 → 60 mm Hg):</text>
<text class="gx-s" x="408" y="102.4" text-anchor="start">steep, linear; central</text>
<text class="gx-s" x="408" y="115.4" text-anchor="start">chemoreceptors (CSF H⁺)</text>
<line x1="566.7" y1="270" x2="566.7" y2="154.5" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="gx-s" x="570.7" y="264" text-anchor="start">PaO₂ 60</text>
<text class="gx-h" x="408" y="139.8" text-anchor="start" style="fill:var(--c2)">↓ PaO₂ (120 → 30 mm Hg):</text>
<text class="gx-s" x="408" y="152.8" text-anchor="start">flat until &lt; 60, then steep;</text>
<text class="gx-s" x="408" y="165.8" text-anchor="start">carotid bodies (CN IX)</text>
<text class="gx-s" x="525.0" y="284" text-anchor="middle">stimulus strength →</text>
</svg>`

export default {
  summary: [
    '**Alveolar gas equation**: P_AO₂ = FiO₂(P_atm − 47) − PaCO₂/R = **150 − 40/0.8 ≈ 100 mm Hg** on room air at sea level. **A–a gradient** = P_AO₂ − PaO₂. It is **normal (≈ 5–15, rises with age)** in hypoventilation and high altitude, and **↑** in diffusion defects, V/Q mismatch and shunt.',
    '**Fick’s law**: V̇gas = (D·A·ΔP)/Δx. Diffusion falls with **↑ thickness** (fibrosis, interstitial edema) or **↓ area** (emphysema, lung resection). **CO₂ diffuses ~20× faster** than O₂ (much higher solubility), so O₂ exchange fails first.',
    '**Perfusion-limited** gases equilibrate early in the capillary (N₂O; O₂ and CO₂ at rest): uptake rises only with more blood flow. **Diffusion-limited** gases never equilibrate (**CO**, and O₂ in fibrosis, exercise or high altitude). CO is therefore used to measure **DLCO**.',
    'O₂ content = **(1.34 × Hb × SaO₂) + (0.003 × PaO₂)**; ~98% rides on Hb. **CO** binds Hb ~240× more tightly than O₂: ↓ O₂ content, **left shift**, **normal PaO₂**, and **falsely normal pulse oximetry**. CO₂ travels mainly as **HCO₃⁻ (~70%)** via carbonic anhydrase plus the chloride shift, then carbamino-Hb and dissolved CO₂.',
    'Control: **medullary DRG** (inspiration, NTS, receives CN IX/X input), **VRG** with the **pre-Bötzinger complex** (rhythm generator), **pontine group** (smooths the pattern). **Central chemoreceptors** sense **CSF H⁺** from PaCO₂ (the minute-to-minute drive). **Carotid bodies** (CN IX) sense **PaO₂ < 60**, PaCO₂ and **H⁺ (metabolic acidosis)**.',
  ],
  sections: [
    {
      id: 'hypoxemia',
      title: 'Hypoxia, hypoxemia and the A–a gradient',
      nodes: [
        {
          type: 'list',
          items: [
            '**Hypoxia** = inadequate O₂ delivery to, or use by, tissues. **Hypoxemia** = ↓ arterial PO₂ (hypoxic hypoxia), one cause of hypoxia.',
            'Other types of hypoxia have a **normal PaO₂**: **anemic** (↓ Hb), **CO poisoning** (↓ functional Hb + left shift), **circulatory/ischemic** (↓ cardiac output or blood flow), **histotoxic** (**cyanide** blocks cytochrome c oxidase; venous PO₂ is *high* because tissues can’t extract O₂).',
            '**Alveolar gas equation**: **P_AO₂ = P_IO₂ − P_ACO₂/R**, where P_IO₂ = FiO₂ × (P_B − 47) and R (respiratory quotient) ≈ 0.8. **P_ACO₂ ≈ PaCO₂**.',
            '**Normal A–a gradient**: lecture says **0–10 mm Hg**. Board rule of thumb: ≈ **(age/4) + 4** (up to ~15–20 in older adults); it rises with FiO₂.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Types of hypoxia (Costanzo Table 4.5): ↓ cardiac output, hypoxemia, anemia, CO poisoning and cyanide poisoning, with their mechanisms.', identify: ['Hypoxemia: ↓ PaO₂', 'Anemia: ↓ Hb', 'CO: ↓ O₂ content + left shift', 'Cyanide: ↓ O₂ utilization'] },
        { type: 'slide', n: 6, caption: 'The alveolar gas equation: P_AO₂ = P_IO₂ − P_ACO₂/R, with R = CO₂ production / O₂ consumption ≈ 0.8.', identify: ['P_IO₂', 'P_ACO₂ ≈ PaCO₂', 'R = 0.8'] },
        { type: 'slide', n: 8, caption: 'Causes of hypoxemia with PaO₂ and A–a gradient: high altitude and hypoventilation (normal gradient); diffusion defect, V/Q defect and right-to-left shunt (increased gradient).', identify: ['High altitude', 'Hypoventilation', 'Diffusion defect', 'V/Q defect', 'Right-to-left shunt'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Work the A–a gradient (board arithmetic)',
          items: [
            'Room air, sea level: P_IO₂ = 0.21 × (760 − 47) = **150 mm Hg**. P_AO₂ = 150 − PaCO₂/0.8.',
            'Example 1, opioid overdose: PaCO₂ 80, PaO₂ 45 → P_AO₂ = 150 − 100 = 50 → A–a = **5 (normal)** → pure **hypoventilation**.',
            'Example 2, PE: PaCO₂ 30, PaO₂ 65 → P_AO₂ = 150 − 37.5 = 112.5 → A–a ≈ **48 (↑)** → V/Q mismatch.',
            '**Denver (≈ 5,280 ft)**: P_B ≈ 630 → P_IO₂ ≈ 0.21 × 583 ≈ 122 mm Hg. Altitude lowers PaO₂ with a normal gradient.',
            'Water vapor pressure at 37 °C is **47 mm Hg**. Know it even if the stem omits it.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'partial-pressures',
      title: 'Partial pressures from air to tissue',
      nodes: [
        {
          type: 'list',
          items: [
            '**Dalton’s law**: each gas’s partial pressure = total pressure × its fraction. Dry air at sea level: P_N₂ ≈ 600, **P_O₂ ≈ 160 mm Hg**.',
            'In the conducting airways, air is warmed and **saturated with water vapor (47 mm Hg)** → humidified inspired P_O₂ ≈ **150**.',
            'Mixing with the gas already in the alveoli (FRC) and continuous O₂ uptake/CO₂ addition → **P_AO₂ ≈ 100–104, P_ACO₂ ≈ 40**.',
            'Mixed venous: **PvO₂ ≈ 40, PvCO₂ ≈ 46**. Gradients at the start of the capillary: **O₂ ≈ 64 mm Hg, CO₂ ≈ 6 mm Hg**.',
            'Pulmonary capillary blood equilibrates at ≈ 104; the **bronchial/Thebesian shunt** lowers systemic arterial PO₂ to ≈ **100**.',
            'PO₂ swings widely (40–100) while **PCO₂ is held in a narrow 40–46 band**, because breathing is controlled mainly by PCO₂ (and therefore pH).',
          ],
        },
        { type: 'slide', n: 13, caption: 'Alveolar gas at standard barometric pressure: P_AO₂ 104, P_ACO₂ 40, P_N₂ 569, P_H₂O 47 mm Hg; mixed venous PO₂ 40 and PCO₂ 46 give initial gradients of 64 (O₂) and 6 (CO₂).', identify: ['P_AO₂ 104', 'P_ACO₂ 40', 'P_H₂O 47', 'Mixed venous 40/46'] },
        { type: 'slide', n: 14, caption: 'PO₂ and PCO₂ from inspired air through alveoli, pulmonary veins, systemic arteries, tissue capillaries and back to the pulmonary artery.', identify: ['Inspired (dry) air', 'Alveolar 105/40', 'Systemic arterial 100/40', 'Venous 40/46'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why the CO₂ gradient is so small (rewording a lecture line)',
          text: 'Slide 13 says the O₂ gradient is larger "because O₂ diffuses worse than CO₂". The causality runs the other way. The gradients are set by metabolism and ventilation (venous 40/46 vs alveolar 104/40). The point is that **a 6-mm Hg CO₂ gradient is enough** because CO₂ is ~20× more diffusible, so CO₂ still equilibrates as fast as O₂ despite a tenfold smaller driving pressure.',
        },
      ],
    },
    {
      id: 'diffusion',
      title: 'Diffusion: Fick’s law, perfusion vs diffusion limitation, DLCO',
      nodes: [
        {
          type: 'list',
          items: [
            '**Fick’s law**: **V̇gas = D × A × (P₁ − P₂) / Δx**. **D ∝ solubility / √MW**.',
            'Normal alveolar–capillary barrier is **0.3–0.5 µm** thick; alveolar surface area is **50–100 m²**.',
            '**↑ Δx**: **fibrosis** (collagen in the interstitium), **interstitial edema**. **↓ A**: **emphysema** (septal destruction), pneumonectomy, PE (fewer perfused capillaries).',
            '**↓ ΔP**: **high altitude** (low P_AO₂). Exercise at altitude is the classic setting where O₂ becomes diffusion limited in healthy people.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Fick’s law: gas transfer through a tissue sheet is proportional to area, a diffusion constant (∝ solubility/√MW) and the pressure difference, and inversely proportional to thickness.', identify: ['Area (A)', 'Thickness (T)', 'P₁ − P₂', 'D = solubility/√MW'] },
        { type: 'svg', title: 'Diffusion vs perfusion limitation, and ventilatory responses to CO₂ and O₂', svg: gxSvg },
        { type: 'slide', n: 17, caption: 'Diffusion-limited (gas does not equilibrate by the end of the capillary, e.g. CO) vs perfusion-limited (equilibrates early, e.g. N₂O) gas exchange.', identify: ['Diffusion limited: CO', 'Perfusion limited: N₂O', 'End of capillary'] },
        { type: 'slide', n: 19, caption: 'Uptake of CO, N₂O and O₂ along the pulmonary capillary (~0.75 s transit): N₂O equilibrates almost instantly, CO barely rises, and O₂ normally equilibrates by about one-third of the way but can become diffusion limited.', identify: ['N₂O curve', 'O₂ (normal) curve', 'O₂ (abnormal) curve', 'CO curve'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why CO is diffusion limited and N₂O perfusion limited',
          text: '**CO** binds Hb avidly, so as soon as it enters the blood it is soaked up and **plasma P_CO stays near zero**. The gradient never collapses, so the amount taken up depends only on how fast it can **cross the membrane**: that is DLCO. **N₂O** does not bind Hb, so plasma PN₂O rises almost instantly to the alveolar value. After that no more is taken up unless **new blood arrives**, so uptake depends on **flow**. **O₂** behaves in between: at rest it equilibrates within ~0.25 s of the 0.75-s transit (big safety margin). With a thick membrane, very low P_AO₂ (altitude) or short transit time (exercise), that reserve is used up and O₂ becomes diffusion limited.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture name: "Nitrogen oxide (N₂O)"',
          text: 'N₂O is **nitrous oxide** (laughing gas, the classic perfusion-limited gas). "Nitrogen oxide" usually means **nitric oxide (NO)**, the vasodilator used for pulmonary hypertension, a different molecule.',
          beyondLecture: true,
        },
        { type: 'slide', n: 21, caption: 'DLCO by the single-breath method: inhale dilute CO (plus helium to measure lung volume), hold 10 s, and calculate CO uptake from inspired vs expired concentrations.', identify: ['Single-breath CO', 'Helium for volume', 'Rate of CO disappearance'] },
        { type: 'slide', n: 23, caption: 'Pulmonary fibrosis: collagen and immune cells thicken the alveolar walls (↑ Δx), reducing gas diffusion.', identify: ['Normal thin alveolar walls', 'Fibrotic thickened walls'] },
        {
          type: 'table',
          title: 'DLCO interpretation',
          head: ['DLCO', 'Mechanism', 'Conditions'],
          rows: [
            ['**↓**', '↑ thickness', 'IPF/ILD, asbestosis, sarcoidosis, drug toxicity (**amiodarone, bleomycin, methotrexate, nitrofurantoin**)'],
            ['**↓**', '↓ surface area / capillary bed', '**Emphysema**, pulmonary vascular disease (**PE, pulmonary hypertension**), lung resection'],
            ['**↓**', '↓ Hb to bind CO', '**Anemia** (correct DLCO for Hb)'],
            ['**Normal**', 'Lungs themselves healthy', 'Asthma (or ↑), chronic bronchitis, chest wall/neuromuscular restriction, obesity'],
            ['**↑**', 'More Hb/blood in the lungs', '**Alveolar hemorrhage** (Goodpasture, GPA), **polycythemia**, **asthma**, left-to-right shunt, early CHF, exercise, obesity'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Pneumonia and alveolar edema are mainly shunt, not diffusion',
          text: 'Slide 24 explains hypoxemia in **pneumonia** and **alveolar pulmonary edema** as a thicker diffusion barrier. When alveoli are **filled with fluid or pus**, they receive **no ventilation at all**. Blood passing them is **shunted** (V/Q = 0), and that is why hypoxemia in lobar pneumonia, ARDS and flash pulmonary edema responds poorly to O₂. **Interstitial** edema (before the alveoli flood) does thicken the barrier and adds a diffusion component.',
          beyondLecture: true,
        },
        { type: 'slide', n: 29, caption: 'O₂ vs CO₂ exchange: both are perfusion limited normally, but O₂ becomes diffusion limited first; CO₂ stays perfusion limited until disease is advanced because it is ~20× more diffusible.', identify: ['Normal O₂ curve', 'Abnormal O₂ curve', 'Equilibration point'] },
      ],
    },
    {
      id: 'o2-transport',
      title: 'O₂ transport and carbon monoxide',
      nodes: [
        {
          type: 'list',
          items: [
            '**Dissolved O₂** = 0.003 mL O₂/dL/mm Hg × PaO₂ → only **0.3 mL/dL** at PaO₂ 100 (~**1.5–2%** of content).',
            '**Hb-bound O₂** = 1.34 mL O₂/g Hb × Hb × SaO₂ → ~**20 mL/dL** at Hb 15.',
            '**O₂ binding capacity** depends on **Hb concentration** (↓ in anemia, hemorrhage). **O₂ content** = bound + dissolved.',
            '**O₂ delivery (DO₂) = CO × CaO₂** (~1,000 mL/min at rest).',
            '**SaO₂** stays ≥ 90% until PaO₂ falls **below ~60 mm Hg** (the shoulder of the curve), which is also the threshold for carotid body activation.',
          ],
        },
        { type: 'slide', n: 31, caption: 'O₂ in blood: >98% bound to hemoglobin and <2% dissolved; dissolved O₂ alone cannot meet metabolic demand.', identify: ['Dissolved O₂ (~2%)', 'HbO₂', 'Capillary endothelium'] },
        { type: 'slide', n: 32, caption: 'Hb–O₂ dissociation curve: near 100% saturation at arterial PO₂; steep drop below PO₂ ≈ 60 mm Hg; venous blood (PO₂ 40) still ~75% saturated.', identify: ['Arterial point (100 mm Hg)', 'Venous point (40 mm Hg)', 'Steep portion < 60 mm Hg'] },
        {
          type: 'table',
          title: 'Hypoxia types by blood values',
          head: ['Condition', 'PaO₂', 'SaO₂ (measured)', 'O₂ content', 'Pulse ox (SpO₂)'],
          rows: [
            ['**Hypoxemia** (lung disease, altitude)', '↓', '↓', '↓', '↓'],
            ['**Anemia**', 'Normal', 'Normal', '**↓**', 'Normal'],
            ['**CO poisoning**', '**Normal**', '**↓** (co-oximetry)', '↓', '**Falsely normal**'],
            ['**Methemoglobinemia**', 'Normal', '↓', '↓', '**~85%** regardless'],
            ['**Cyanide**', 'Normal', 'Normal', 'Normal', 'Normal; **↑ venous PO₂**, lactic acidosis'],
            ['**Polycythemia**', 'Normal', 'Normal', '↑', 'Normal'],
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 33, caption: 'CO poisoning (example ~50% COHb): fewer sites available to carry O₂ and a left-shifted curve (↓ P50), so the remaining O₂ is unloaded poorly at the tissues.', identify: ['Normal curve', 'CO poisoning curve', 'Left shift / ↓ P50'] },
        { type: 'slide', n: 34, caption: 'Blood gases in CO poisoning: PaO₂ is normal and a standard two-wavelength pulse oximeter cannot detect carboxyhemoglobin; co-oximetry measures true saturation and COHb.', identify: ['Pulse oximeter', 'Co-oximetry', 'Normal PaO₂'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'CO poisoning on the boards',
          items: [
            'Setting: house fire, **winter furnace/space heater**, car exhaust, several family members with **headache, dizziness, nausea**; pets also sick.',
            '**Cherry-red skin** is classic but rare and late. Diagnosis needs **co-oximetry (COHb)**; pulse ox and PaO₂ are normal.',
            'Mechanism: CO binds Hb ~**240×** more tightly than O₂, causes a **left shift**, and also inhibits **cytochrome c oxidase**.',
            'Treatment: **100% O₂** by non-rebreather (COHb half-life falls from ~5 h to ~1 h); **hyperbaric O₂** for severe cases (LOC, neuro deficits, pregnancy, COHb > 25%).',
            'Delayed neuropsychiatric syndrome; **bilateral globus pallidus** lesions on MRI.',
            'Smoke inhalation can combine **CO + cyanide** → hydroxocobalamin.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'co2-transport',
      title: 'CO₂ transport',
      nodes: [
        {
          type: 'table',
          title: 'Forms of CO₂ in blood',
          head: ['Form', 'Share (lecture range)', 'Notes'],
          rows: [
            ['**Bicarbonate (HCO₃⁻)**', '**~60–87%** (texts: ~70%)', 'In RBCs: CO₂ + H₂O → H₂CO₃ (**carbonic anhydrase**) → H⁺ + HCO₃⁻. HCO₃⁻ leaves via the **Cl⁻/HCO₃⁻ exchanger (band 3) = chloride shift**; H⁺ is buffered by deoxy-Hb.'],
            ['**Carbamino-Hb**', '~5–30%', 'CO₂ binds the **N-terminal amino groups** of globin (not heme). Reduces Hb’s O₂ affinity.'],
            ['**Dissolved**', '~8–10%', '20× more soluble than O₂; sets PaCO₂.'],
          ],
        },
        { type: 'slide', n: 35, caption: 'CO₂ is carried dissolved, as carbamino-hemoglobin and mostly as bicarbonate; the pie and bar charts compare arterial and venous blood.', identify: ['Dissolved CO₂', 'Carbamino compounds', 'HCO₃⁻'] },
        { type: 'slide', n: 36, caption: 'CO₂ handling in the RBC: carbonic anhydrase forms H₂CO₃ → H⁺ + HCO₃⁻; HCO₃⁻ exits in exchange for Cl⁻ (chloride shift) and H⁺ binds deoxy-Hb; the process reverses in the lungs.', identify: ['Carbonic anhydrase', 'Chloride shift (band 3)', 'H⁺ buffered by Hb', 'Reversal in lung capillary'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Bohr and Haldane effects: the two sides of one coin',
          text: '**Bohr effect** (tissues): ↑ PCO₂ and H⁺ lower Hb’s affinity for O₂ → **right shift** → more O₂ unloaded where metabolism is high. **Haldane effect** (lungs): **oxygenation of Hb lowers its affinity for CO₂ and H⁺**, so binding O₂ in the lung pushes CO₂ off Hb (and H⁺ off Hb onto HCO₃⁻ → CO₂) for exhalation. That is also why **deoxygenated blood carries more CO₂**. Clinically, giving high-flow O₂ to a CO₂-retaining COPD patient releases CO₂ from Hb (Haldane), which adds to the PaCO₂ rise.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'control',
      title: 'Control of breathing',
      nodes: [
        {
          type: 'list',
          items: [
            '**Components**: sensors (chemoreceptors, mechanoreceptors) → **brainstem controller** (spontaneous rhythm + integration) → **effectors** (respiratory muscles). The cortex can temporarily override.',
            '**Medulla**: **DRG** (in the **nucleus tractus solitarius**, the old "inspiratory center") receives chemoreceptor and vagal/glossopharyngeal afferents and drives mainly the **diaphragm**. **VRG** (old "expiratory center") drives the other inspiratory and expiratory muscles. The **pre-Bötzinger complex** within the VRG contains the **pacemaker neurons (central pattern generator)**.',
            '**Pons**: **pontine respiratory group** smooths the pattern and relays input from cortex and limbic system.',
            'The brainstem alone sustains automatic breathing when higher centers are disconnected.',
          ],
        },
        { type: 'slide', n: 41, caption: 'Breathing persists when higher centers are disconnected: the brainstem generates rhythm and adjusts it from chemoreceptor and mechanoreceptor feedback.', identify: ['Higher centers', 'Medullary centers', 'Spinal motor neurons', 'Diaphragm'] },
        { type: 'slide', n: 42, caption: 'Brainstem respiratory centers: dorsal respiratory group (NTS), ventral respiratory group with the pre-Bötzinger complex (rhythm generator), and the pontine respiratory group.', identify: ['DRG (NTS)', 'VRG', 'Pre-Bötzinger complex', 'Pontine respiratory group'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Older center names still on boards (beyond lecture)',
          items: [
            '**Apneustic center** (lower pons): prolongs inspiration. Lesion above it with vagotomy → **apneustic breathing** (prolonged inspiratory gasps).',
            '**Pneumotaxic center** (upper pons, = PRG): limits inspiration and increases rate.',
            'Breathing patterns: **Cheyne–Stokes** (crescendo–decrescendo with apnea: heart failure, stroke, altitude), **Biot/ataxic** (irregular: medullary lesion), **Kussmaul** (deep and fast: metabolic acidosis, DKA), **central neurogenic hyperventilation** (pontine/midbrain lesion).',
            '**Ondine’s curse** (congenital central hypoventilation, PHOX2B): automatic breathing fails during sleep.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 40, caption: 'Other receptors: lung stretch receptors (Hering–Breuer: prolong expiration), joint/muscle receptors (anticipatory exercise response), irritant receptors (bronchoconstriction, cough) and J receptors (pulmonary capillary engorgement → rapid shallow breathing, dyspnea in left heart failure).', identify: ['Lung stretch receptors', 'Joint and muscle receptors', 'Irritant receptors', 'J receptors'] },
        {
          type: 'list',
          title: 'Cortical override',
          items: [
            '**Voluntary hyperventilation** → ↓ PaCO₂ → **respiratory alkalosis**. It is self-limiting: hypocapnia **constricts cerebral arterioles**, lowers cerebral blood flow and can cause light-headedness or syncope. (Also perioral/digital tingling and carpopedal spasm from ↓ ionized Ca²⁺.)',
            '**Breath holding** is harder: rising PaCO₂ and falling PaO₂ create a strong drive that overrides the cortex (the "breaking point").',
          ],
        },
      ],
    },
    {
      id: 'chemoreceptors',
      title: 'Central and peripheral chemoreceptors',
      nodes: [
        {
          type: 'table',
          title: 'Central vs peripheral chemoreceptors',
          head: ['', 'Central', 'Peripheral'],
          rows: [
            ['Location', '**Ventral surface of the medulla**, near the DRG', '**Carotid bodies** (bifurcation; **CN IX**) and **aortic bodies** (arch; **CN X**)'],
            ['Senses', '**CSF H⁺**, an indirect readout of **PaCO₂**', '**PaO₂ (< 60 mm Hg)**, PaCO₂, **arterial H⁺**'],
            ['Mechanism', 'CO₂ crosses the **blood–brain barrier**; H⁺ and HCO₃⁻ do not. In poorly buffered CSF, CO₂ + H₂O → H⁺ → stimulation', '**Glomus (type I) cells**: low O₂ closes O₂-sensitive **K⁺ channels** → depolarization → Ca²⁺ entry → neurotransmitter release'],
            ['Role', '**~70–80% of the CO₂ drive**; minute-to-minute control', '**Only O₂ sensor**; responds to **metabolic acidosis** (carotid bodies); fast response'],
            ['Adaptation', 'CSF HCO₃⁻ resets within **1–2 days** of chronic hypercapnia → blunted CO₂ response', 'Maintained (hypoxic drive becomes important in chronic CO₂ retainers)'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Central chemoreceptors in the medulla sense PCO₂ indirectly via CSF pH; peripheral chemoreceptors in the carotid and aortic bodies sense mainly PO₂ and pH.', identify: ['Central chemoreceptors (medulla)', 'Carotid bodies', 'Aortic bodies', 'Glossopharyngeal and vagus nerves'] },
        { type: 'slide', n: 45, caption: 'Central chemoreceptors: CO₂ diffuses across the blood–brain barrier while H⁺ and HCO₃⁻ do not; CO₂ hydration in CSF lowers pH and stimulates the receptors.', identify: ['Blood–brain barrier', 'CSF', 'CO₂ → H⁺ + HCO₃⁻', 'Chemoreceptor'] },
        { type: 'slide', n: 47, caption: 'Peripheral chemoreceptor (glomus cell) signaling: low PO₂ → K⁺ channel closure → depolarization → voltage-gated Ca²⁺ entry → transmitter release onto afferent nerve fibers (CN IX from carotid bodies).', identify: ['Glomus cell', 'O₂-sensitive K⁺ channel', 'Ca²⁺ entry', 'Afferent nerve (CN IX)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why PaCO₂, not PaO₂, sets your breathing',
          text: 'Ventilation rises **linearly and steeply** with PaCO₂ (~2–3 L/min per mm Hg). Even a few mm Hg rise is a strong stimulus, which keeps PaCO₂ (and pH) tightly at ~40. The PaO₂ response is **hyperbolic**: almost flat until PaO₂ drops below ~60 mm Hg (SaO₂ ~ 90%), then steep. This matches the Hb curve: above 60 mm Hg, saturation barely changes, so there is little to gain by breathing harder. **Hypoxia and hypercapnia interact**: hypoxemia makes the CO₂ response steeper.',
        },
        { type: 'slide', n: 51, caption: 'Arterial pH and ventilation: acidemia (sensed by peripheral chemoreceptors) increases ventilation steeply as compensation for metabolic acidosis; the response to alkalemia is weak because PaCO₂ control limits hypoventilation.', identify: ['Steep response in acidemia', 'Normal resting values', 'Small response to alkalemia'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'COPD and the "hypoxic drive" myth (beyond lecture)',
          text: 'The textbook story says chronic CO₂ retainers breathe on hypoxic drive, so giving O₂ removes their drive and they stop breathing. Studies show minute ventilation barely falls. **O₂-induced hypercapnia** comes mainly from (1) **loss of hypoxic pulmonary vasoconstriction** → more blood to poorly ventilated units → **↑ dead space/V/Q mismatch**, and (2) the **Haldane effect** releasing CO₂ from Hb. The practical rule is the same: titrate O₂ to **SpO₂ 88–92%** in COPD; never withhold O₂ from a hypoxemic patient.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'High altitude acclimatization',
          head: ['Time', 'Change'],
          rows: [
            ['Immediately', '↓ P_IO₂ → ↓ PaO₂ → **peripheral chemoreceptors → hyperventilation** → ↓ PaCO₂ → **respiratory alkalosis** (limits the initial hyperventilation)'],
            ['Days', '**Renal HCO₃⁻ excretion** corrects pH, allowing ventilation to rise further. **Acetazolamide** speeds this (prevents/treats acute mountain sickness).'],
            ['Days–weeks', '↑ **2,3-BPG** (right shift), ↑ **EPO** → polycythemia, ↑ capillary density, ↑ mitochondria'],
            ['Risk', '**Hypoxic pulmonary vasoconstriction** → pulmonary hypertension, RVH; **HAPE** (nifedipine, descent), **HACE** (dexamethasone, descent)'],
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
          title: 'Respiratory–circulatory model and the chemoreflexes (beyond lecture)',
          items: [
            'The **respiratory–circulatory model** aims to improve gas exchange by maximizing diaphragmatic excursion and fluid movement: **thoracic inlet → rib raising → diaphragm redoming → lymphatic pump**.',
            'The **carotid body afferents travel in CN IX**; the vagus carries aortic body and pulmonary stretch/irritant afferents. **OA/AA and cranial base** somatic dysfunction is addressed when vagal/glossopharyngeal influence is the target (e.g. suboccipital release).',
            '**Phrenic nerve (C3–C5)**: cervical somatic dysfunction can limit diaphragm function. Treat the cervical spine as part of the diaphragm workup.',
            '**Hyperventilation syndrome**: diaphragmatic breathing retraining and rib/diaphragm OMT can lower respiratory rate; check ABG for respiratory alkalosis first.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'On room air at sea level with PaCO₂ 40 mm Hg and R 0.8, the alveolar PO₂ is approximately:',
      choices: [
        { text: '160 mm Hg', why: 'Dry atmospheric PO₂.' },
        { text: '150 mm Hg', why: 'Humidified inspired PO₂, before subtracting PaCO₂/R.' },
        { text: '100 mm Hg', why: 'Correct. 150 − 40/0.8 = 100.' },
        { text: '40 mm Hg', why: 'Mixed venous PO₂.' },
        { text: '713 mm Hg', why: 'That is P_B − 47.' },
      ],
      answer: 2,
      explanation: 'P_AO₂ = FiO₂(P_B − 47) − PaCO₂/R.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which cause of hypoxemia has a normal A–a gradient?',
      choices: [
        { text: 'Pulmonary fibrosis', why: 'Diffusion defect: ↑ gradient.' },
        { text: 'High altitude', why: 'Correct.' },
        { text: 'Lobar pneumonia', why: 'Shunt: ↑ gradient.' },
        { text: 'Pulmonary embolism', why: 'V/Q mismatch: ↑ gradient.' },
        { text: 'Ventricular septal defect with Eisenmenger', why: 'Shunt.' },
      ],
      answer: 1,
      explanation: 'Low P_IO₂ and hypoventilation lower P_AO₂ itself, so the gradient stays normal.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'According to Fick’s law, gas transfer across the alveolar membrane is inversely proportional to:',
      choices: [
        { text: 'Surface area', why: 'Directly proportional.' },
        { text: 'Partial pressure gradient', why: 'Directly proportional.' },
        { text: 'Membrane thickness', why: 'Correct.' },
        { text: 'Gas solubility', why: 'Directly proportional (via D).' },
        { text: 'Diffusion coefficient', why: 'Directly proportional.' },
      ],
      answer: 2,
      explanation: 'V̇ = D·A·ΔP/Δx.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Carbon monoxide is used to measure diffusing capacity because its transfer is:',
      choices: [
        { text: 'Perfusion limited', why: 'Opposite.' },
        { text: 'Diffusion limited: Hb binding keeps plasma P_CO near zero so uptake depends on membrane properties', why: 'Correct.' },
        { text: 'Independent of hemoglobin', why: 'Hb binding is why it is diffusion limited.' },
        { text: 'Faster than CO₂', why: 'No.' },
        { text: 'Equal to N₂O', why: 'N₂O is perfusion limited.' },
      ],
      answer: 1,
      explanation: 'That makes CO uptake a measure of the membrane itself.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Under resting conditions, O₂ transfer in a healthy lung is:',
      choices: [
        { text: 'Diffusion limited', why: 'Becomes so only with disease, altitude or extreme exercise.' },
        { text: 'Perfusion limited; equilibration within about one-third of capillary transit', why: 'Correct.' },
        { text: 'Never completed', why: 'No.' },
        { text: 'Faster than CO₂ diffusion', why: 'CO₂ is ~20× more diffusible.' },
        { text: 'Independent of blood flow', why: 'Perfusion limited means flow-dependent.' },
      ],
      answer: 1,
      explanation: '~0.25 s of a ~0.75 s transit: a large reserve.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which condition increases DLCO?',
      choices: [
        { text: 'Emphysema', why: '↓ area.' },
        { text: 'Idiopathic pulmonary fibrosis', why: '↓.' },
        { text: 'Anemia', why: '↓.' },
        { text: 'Diffuse alveolar hemorrhage', why: 'Correct. Extra Hb in alveoli binds CO.' },
        { text: 'Pulmonary hypertension', why: '↓.' },
      ],
      answer: 3,
      explanation: 'Also polycythemia, asthma, left-to-right shunts.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f7',
      stem: 'Most O₂ in arterial blood is carried:',
      choices: [
        { text: 'Dissolved in plasma', why: '~1.5–2%.' },
        { text: 'Bound to hemoglobin', why: 'Correct. ~98%.' },
        { text: 'As bicarbonate', why: 'That is CO₂.' },
        { text: 'Bound to albumin', why: 'No.' },
        { text: 'As carbamino compounds', why: 'CO₂.' },
      ],
      answer: 1,
      explanation: 'Content = 1.34 × Hb × SaO₂ + 0.003 × PaO₂.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In carbon monoxide poisoning, which value is typically normal?',
      choices: [
        { text: 'O₂ content', why: '↓.' },
        { text: 'True O₂ saturation by co-oximetry', why: '↓.' },
        { text: 'PaO₂', why: 'Correct.' },
        { text: 'P50', why: '↓ (left shift).' },
        { text: 'Tissue O₂ delivery', why: '↓.' },
      ],
      answer: 2,
      explanation: 'PaO₂ reflects dissolved O₂, which is unaffected; standard pulse ox is also falsely normal.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The main form in which CO₂ is transported in blood is:',
      choices: [
        { text: 'Dissolved CO₂', why: '~5–10%.' },
        { text: 'Carbamino-Hb', why: '~5–30%.' },
        { text: 'Bicarbonate', why: 'Correct. ~70%.' },
        { text: 'Carbonic acid', why: 'Transient.' },
        { text: 'Bound to heme iron', why: 'CO₂ binds globin amino groups, not heme.' },
      ],
      answer: 2,
      explanation: 'Carbonic anhydrase in RBCs + chloride shift.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The pacemaker (central pattern generator) for respiratory rhythm is located in:',
      choices: [
        { text: 'Pneumotaxic center of the pons', why: 'Modulates; not the generator.' },
        { text: 'Pre-Bötzinger complex of the ventral medulla', why: 'Correct.' },
        { text: 'Motor cortex', why: 'Voluntary override.' },
        { text: 'Carotid body', why: 'Sensor.' },
        { text: 'Hypothalamus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Part of the VRG; sends input to the DRG.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Central chemoreceptors respond most directly to:',
      choices: [
        { text: 'Arterial PO₂', why: 'Peripheral.' },
        { text: 'CSF H⁺ produced from CO₂ that crossed the blood–brain barrier', why: 'Correct.' },
        { text: 'Arterial HCO₃⁻', why: 'Doesn’t cross the BBB readily.' },
        { text: 'Arterial H⁺ from lactic acid', why: 'Peripheral (carotid).' },
        { text: 'Lung stretch', why: 'Mechanoreceptors.' },
      ],
      answer: 1,
      explanation: 'They mediate most of the CO₂ drive.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The carotid bodies send afferent signals via:',
      choices: [
        { text: 'CN IX (glossopharyngeal)', why: 'Correct.' },
        { text: 'CN X (vagus)', why: 'Aortic bodies.' },
        { text: 'Phrenic nerve', why: 'Motor to the diaphragm.' },
        { text: 'CN XI', why: 'No.' },
        { text: 'Cervical sympathetic chain', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Via the carotid sinus nerve (Hering’s nerve).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A family of four comes to the ED in January with headache, nausea and dizziness that improve when they leave the house. The father’s SpO₂ is 99% on room air; ABG: PaO₂ 98 mm Hg, pH 7.32, lactate 4.1. Best next test?',
      choices: [
        { text: 'Co-oximetry for carboxyhemoglobin', why: 'Correct. CO poisoning.' },
        { text: 'Repeat pulse oximetry', why: 'Can’t detect COHb.' },
        { text: 'Chest CT', why: 'No.' },
        { text: 'DLCO', why: 'No.' },
        { text: 'Lumbar puncture', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with 100% O₂ (hyperbaric if severe). PaO₂ and SpO₂ are normal in CO poisoning.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 65-year-old with IPF has SpO₂ 94% at rest that falls to 84% while walking. Why does exercise unmask the hypoxemia?',
      choices: [
        { text: 'Shorter capillary transit time with a thickened membrane makes O₂ transfer diffusion limited', why: 'Correct.' },
        { text: 'Exercise causes hypoventilation', why: 'No.' },
        { text: 'Exercise increases the CO₂ diffusion barrier only', why: 'CO₂ is spared.' },
        { text: 'Exercise increases Hb affinity for O₂', why: 'Exercise right-shifts.' },
        { text: 'A new right-to-left shunt', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'The resting reserve (equilibration by ~0.25 s) is lost.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 19-year-old is found with pinpoint pupils and RR 5. ABG on room air: PaCO₂ 72, PaO₂ 52. Calculate the A–a gradient and identify the mechanism.',
      choices: [
        { text: '≈ 8 mm Hg: hypoventilation', why: 'Correct. P_AO₂ = 150 − 90 = 60; 60 − 52 = 8.' },
        { text: '≈ 98 mm Hg: shunt', why: 'Didn’t subtract PaCO₂/R.' },
        { text: '≈ 8 mm Hg: diffusion defect', why: 'Diffusion defects widen the gradient.' },
        { text: '≈ 30 mm Hg: V/Q mismatch', why: 'Miscalculated.' },
        { text: 'Cannot calculate', why: 'Room air FiO₂ is 0.21.' },
      ],
      answer: 0,
      explanation: 'Opioid overdose; give naloxone.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 24-year-old with type 1 diabetes has glucose 520, pH 7.08, HCO₃⁻ 6 and deep, rapid respirations. Which receptors drive this breathing pattern?',
      choices: [
        { text: 'Peripheral (carotid body) chemoreceptors responding to arterial H⁺', why: 'Correct. Kussmaul respirations.' },
        { text: 'Central chemoreceptors responding to arterial HCO₃⁻', why: 'HCO₃⁻ crosses the BBB poorly; carotid bodies sense the acute acidemia.' },
        { text: 'J receptors', why: 'Pulmonary congestion.' },
        { text: 'Lung stretch receptors', why: 'They limit inspiration.' },
        { text: 'Hypoxia sensed by aortic bodies', why: 'PaO₂ is normal.' },
      ],
      answer: 0,
      explanation: 'Expected PaCO₂ (Winter): 1.5 × 6 + 8 ± 2 = 15–19.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 70-year-old with severe COPD (baseline PaCO₂ 58) gets 15 L/min O₂ by non-rebreather for SpO₂ 82%. An hour later he is drowsy with PaCO₂ 78. The main mechanism is:',
      choices: [
        { text: 'Release of hypoxic pulmonary vasoconstriction worsening V/Q, plus the Haldane effect', why: 'Correct.' },
        { text: 'Complete loss of hypoxic drive stopping respiration', why: 'Ventilation falls only modestly.' },
        { text: 'Oxygen toxicity to type II cells', why: 'Takes longer.' },
        { text: 'Bohr effect increasing CO₂ binding', why: 'Haldane, not Bohr.' },
        { text: 'Pulmonary embolism', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Titrate O₂ to SpO₂ 88–92% in chronic CO₂ retainers.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'An anxious 22-year-old breathes rapidly before an exam and develops perioral tingling, carpal spasm and light-headedness. ABG: pH 7.55, PaCO₂ 24. The light-headedness is best explained by:',
      choices: [
        { text: 'Hypocapnic cerebral vasoconstriction reducing cerebral blood flow', why: 'Correct.' },
        { text: 'Hypoxemia', why: 'PaO₂ is high.' },
        { text: 'Hyperkalemia', why: 'Alkalosis lowers K⁺.' },
        { text: 'Metabolic acidosis', why: 'No.' },
        { text: 'Increased ionized calcium', why: 'Decreased.' },
      ],
      answer: 0,
      explanation: 'Tingling/spasm come from ↓ ionized Ca²⁺ (more albumin binding in alkalosis).',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A climber ascends rapidly to 4,000 m. On day 1 her ventilation rises; it increases further over the next 3 days as her serum HCO₃⁻ falls. What explains the further rise?',
      choices: [
        { text: 'Renal HCO₃⁻ excretion corrects the alkalosis that had limited the hypoxic ventilatory response', why: 'Correct.' },
        { text: 'Increased 2,3-BPG stimulating the carotid bodies', why: '2,3-BPG shifts the Hb curve; doesn’t drive ventilation.' },
        { text: 'Rising PaCO₂', why: 'PaCO₂ falls.' },
        { text: 'Polycythemia', why: 'Takes weeks.' },
        { text: 'Pulmonary edema', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Acetazolamide accelerates this acclimatization.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 59-year-old with chronic hiccups and dyspnea after cervical whiplash has an elevated right hemidiaphragm and C3–C4 somatic dysfunction with restricted rotation. Which structure links the cervical finding to the diaphragm, and which OMT step fits?',
      choices: [
        { text: 'Phrenic nerve (C3–C5); treat cervical somatic dysfunction (e.g., muscle energy) and then diaphragm redoming', why: 'Correct.' },
        { text: 'Vagus nerve; treat T10–L2', why: 'Wrong nerve and levels.' },
        { text: 'CN IX; treat the occiput only', why: 'CN IX carries carotid body afferents.' },
        { text: 'Intercostal nerves; treat ribs 11–12', why: 'Not the diaphragm’s motor supply.' },
        { text: 'No relationship; refer for surgery', why: 'Workup for phrenic palsy is reasonable, but the anatomy is clear.' },
      ],
      answer: 0,
      explanation: 'Still image the chest/neck to rule out a compressive lesion of the phrenic nerve.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
