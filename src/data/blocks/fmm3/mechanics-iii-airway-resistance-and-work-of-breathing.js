// Source: FMM3/Physiology_export (1).zip › PHY#28 - Mechanics III - Airway resistance and work of breathing Fall 2026.pptx — Fruzsina K. Johnson, MD (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const rwSvg = `<svg viewBox="0 0 680 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow-volume loops with volume on the x axis running from total lung capacity on the left to residual volume on the right, expiratory flow above zero and inspiratory flow below. Normal: a sharp peak expiratory flow early, then a straight effort-independent descent, and a rounded inspiratory limb. Obstructive: the loop is shifted left to higher lung volumes (high TLC and RV), with low peak flow and a concave scooped-out expiratory limb. Restrictive: the loop is narrow and shifted right to lower volumes, with a normal shape and relatively preserved flow for the volume. Small panels show variable extrathoracic obstruction (flattened inspiratory limb, stridor), variable intrathoracic obstruction (flattened expiratory limb, wheeze), and fixed obstruction (both limbs flattened).">
<style>.rw-t{fill:var(--ink);font-size:13px;font-weight:700}.rw-h{fill:var(--ink);font-size:11px;font-weight:700}.rw-v{fill:var(--ink);font-size:10.5px}.rw-s{fill:var(--muted);font-size:10px}</style>
<text class="rw-t" x="340" y="18" text-anchor="middle">Flow–volume loops (volume axis: TLC on the left → RV on the right)</text>
<line x1="40" y1="170" x2="460" y2="170" stroke="var(--ink)"/>
<text class="rw-s" x="460.0" y="278" text-anchor="middle">0 L</text>
<text class="rw-s" x="355.0" y="278" text-anchor="middle">2 L</text>
<text class="rw-s" x="250.0" y="278" text-anchor="middle">4 L</text>
<text class="rw-s" x="145.0" y="278" text-anchor="middle">6 L</text>
<text class="rw-s" x="40.0" y="278" text-anchor="middle">8 L</text>
<line x1="40" y1="266" x2="460" y2="266" stroke="var(--line)"/>
<text class="rw-s" x="36" y="70" text-anchor="start">Exp.</text>
<text class="rw-s" x="36" y="260" text-anchor="start">Insp.</text>
<polyline points="145.0,170.0 148.9,152.5 152.9,135.0 156.8,117.5 160.8,100.0 164.7,82.5 168.6,65.0 172.6,66.9 176.5,68.9 180.4,70.8 184.4,72.8 188.3,74.7 192.3,76.7 196.2,78.6 200.1,80.6 204.1,82.5 208.0,84.4 211.9,86.4 215.9,88.3 219.8,90.3 223.8,92.2 227.7,94.2 231.6,96.1 235.6,98.1 239.5,100.0 243.4,101.9 247.4,103.9 251.3,105.8 255.2,107.8 259.2,109.7 263.1,111.7 267.1,113.6 271.0,115.6 274.9,117.5 278.9,119.4 282.8,121.4 286.8,123.3 290.7,125.3 294.6,127.2 298.6,129.2 302.5,131.1 306.4,133.1 310.4,135.0 314.3,136.9 318.2,138.9 322.2,140.8 326.1,142.8 330.1,144.7 334.0,146.7 337.9,148.6 341.9,150.6 345.8,152.5 349.8,154.4 353.7,156.4 357.6,158.3 361.6,160.3 365.5,162.2 369.4,164.2 373.4,166.1 377.3,168.1 381.2,170.0 381.2,170.0 377.3,174.1 373.4,178.2 369.4,182.3 365.5,186.4 361.6,190.4 357.6,194.3 353.7,198.2 349.8,202.0 345.8,205.8 341.9,209.4 337.9,212.9 334.0,216.3 330.1,219.6 326.1,222.7 322.2,225.7 318.2,228.5 314.3,231.2 310.4,233.7 306.4,236.0 302.5,238.2 298.6,240.2 294.6,241.9 290.7,243.5 286.8,244.9 282.8,246.1 278.9,247.0 274.9,247.8 271.0,248.3 267.1,248.6 263.1,248.8 259.2,248.6 255.2,248.3 251.3,247.8 247.4,247.0 243.4,246.1 239.5,244.9 235.6,243.5 231.6,241.9 227.7,240.2 223.8,238.2 219.8,236.0 215.9,233.7 211.9,231.2 208.0,228.5 204.1,225.7 200.1,222.7 196.2,219.6 192.3,216.3 188.3,212.9 184.4,209.4 180.4,205.8 176.5,202.0 172.6,198.2 168.6,194.3 164.7,190.4 160.8,186.4 156.8,182.3 152.9,178.2 148.9,174.1 145.0,170.0" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<polyline points="50.5,170.0 54.3,159.5 58.0,149.0 61.8,138.5 65.5,128.0 69.3,120.0 73.1,122.0 76.8,123.9 80.6,125.8 84.4,127.7 88.1,129.5 91.9,131.2 95.7,132.9 99.4,134.6 103.2,136.3 106.9,137.8 110.7,139.4 114.5,140.9 118.2,142.4 122.0,143.8 125.7,145.2 129.5,146.5 133.3,147.8 137.0,149.1 140.8,150.3 144.6,151.5 148.3,152.6 152.1,153.7 155.9,154.8 159.6,155.8 163.4,156.8 167.1,157.8 170.9,158.7 174.7,159.5 178.4,160.4 182.2,161.2 185.9,161.9 189.7,162.7 193.5,163.3 197.2,164.0 201.0,164.6 204.8,165.2 208.5,165.7 212.3,166.2 216.1,166.7 219.8,167.1 223.6,167.5 227.3,167.9 231.1,168.2 234.9,168.6 238.6,168.8 242.4,169.1 246.2,169.3 249.9,169.5 253.7,169.6 257.4,169.7 261.2,169.8 265.0,169.9 268.7,170.0 272.5,170.0 276.2,170.0 276.2,170.0 272.5,172.0 268.7,174.0 265.0,175.9 261.2,177.9 257.4,179.8 253.7,181.7 249.9,183.5 246.2,185.4 242.4,187.2 238.6,188.9 234.9,190.6 231.1,192.2 227.3,193.8 223.6,195.3 219.8,196.7 216.1,198.1 212.3,199.4 208.5,200.6 204.8,201.7 201.0,202.7 197.2,203.7 193.5,204.5 189.7,205.3 186.0,205.9 182.2,206.5 178.4,207.0 174.7,207.3 170.9,207.6 167.1,207.7 163.4,207.8 159.6,207.7 155.9,207.6 152.1,207.3 148.3,207.0 144.6,206.5 140.8,205.9 137.0,205.3 133.3,204.5 129.5,203.7 125.8,202.7 122.0,201.7 118.2,200.6 114.5,199.4 110.7,198.1 106.9,196.7 103.2,195.3 99.4,193.8 95.7,192.2 91.9,190.6 88.1,188.9 84.4,187.2 80.6,185.4 76.8,183.5 73.1,181.7 69.3,179.8 65.5,177.9 61.8,175.9 58.0,174.0 54.3,172.0 50.5,170.0" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<polyline points="250.0,170.0 252.6,158.3 255.2,146.7 257.9,135.0 260.5,123.3 263.1,111.7 265.8,100.0 268.4,101.3 271.0,102.6 273.6,103.9 276.2,105.2 278.9,106.5 281.5,107.8 284.1,109.1 286.8,110.4 289.4,111.7 292.0,113.0 294.6,114.3 297.2,115.6 299.9,116.9 302.5,118.1 305.1,119.4 307.8,120.7 310.4,122.0 313.0,123.3 315.6,124.6 318.2,125.9 320.9,127.2 323.5,128.5 326.1,129.8 328.8,131.1 331.4,132.4 334.0,133.7 336.6,135.0 339.2,136.3 341.9,137.6 344.5,138.9 347.1,140.2 349.8,141.5 352.4,142.8 355.0,144.1 357.6,145.4 360.2,146.7 362.9,148.0 365.5,149.3 368.1,150.6 370.8,151.9 373.4,153.1 376.0,154.4 378.6,155.7 381.2,157.0 383.9,158.3 386.5,159.6 389.1,160.9 391.8,162.2 394.4,163.5 397.0,164.8 399.6,166.1 402.2,167.4 404.9,168.7 407.5,170.0 407.5,170.0 404.9,172.7 402.2,175.5 399.6,178.2 397.0,180.9 394.4,183.6 391.8,186.2 389.1,188.8 386.5,191.4 383.9,193.8 381.2,196.2 378.6,198.6 376.0,200.9 373.4,203.0 370.8,205.1 368.1,207.1 365.5,209.0 362.9,210.8 360.2,212.5 357.6,214.0 355.0,215.5 352.4,216.8 349.8,218.0 347.1,219.0 344.5,219.9 341.9,220.7 339.2,221.4 336.6,221.9 334.0,222.2 331.4,222.4 328.8,222.5 326.1,222.4 323.5,222.2 320.9,221.9 318.2,221.4 315.6,220.7 313.0,219.9 310.4,219.0 307.8,218.0 305.1,216.8 302.5,215.5 299.9,214.0 297.2,212.5 294.6,210.8 292.0,209.0 289.4,207.1 286.8,205.1 284.1,203.0 281.5,200.9 278.9,198.6 276.2,196.2 273.6,193.8 271.0,191.4 268.4,188.8 265.8,186.2 263.1,183.6 260.5,180.9 257.9,178.2 255.2,175.5 252.6,172.7 250.0,170.0" fill="none" stroke="var(--c3)" stroke-width="2.6" stroke-dasharray="6 4"/>
<line x1="486" y1="50" x2="508" y2="50" stroke="var(--c2)" stroke-width="3"/>
<text class="rw-h" x="514" y="54" text-anchor="start">Normal</text>
<text class="rw-s" x="514" y="68" text-anchor="start">peak flow early, then</text>
<text class="rw-s" x="514" y="80" text-anchor="start">effort-independent fall</text>
<line x1="486" y1="98" x2="508" y2="98" stroke="var(--c1)" stroke-width="3"/>
<text class="rw-h" x="514" y="102" text-anchor="start">Obstructive</text>
<text class="rw-s" x="514" y="116" text-anchor="start">shifted LEFT (↑ TLC, RV),</text>
<text class="rw-s" x="514" y="128" text-anchor="start">scooped expiratory limb</text>
<line x1="486" y1="146" x2="508" y2="146" stroke="var(--c3)" stroke-width="3" stroke-dasharray="6 4"/>
<text class="rw-h" x="514" y="150" text-anchor="start">Restrictive</text>
<text class="rw-s" x="514" y="164" text-anchor="start">shifted RIGHT, narrow,</text>
<text class="rw-s" x="514" y="176" text-anchor="start">normal shape</text>
<rect x="40" y="290" width="200" height="52" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<polyline points="50.0,316.0 51.9,312.3 53.9,308.8 55.8,305.6 57.7,302.7 59.7,300.0 61.6,298.0 63.5,298.0 65.5,298.0 67.4,298.0 69.3,298.0 71.3,298.0 73.2,298.0 75.1,298.0 77.1,298.0 79.0,298.0 80.9,298.0 82.9,298.0 84.8,298.0 86.7,298.0 88.7,298.0 90.6,298.0 92.5,298.0 94.5,298.0 96.4,298.0 98.3,300.0 100.3,302.7 102.2,305.6 104.1,308.8 106.1,312.3 108.0,316.0 108.0,316.0 106.1,317.3 104.1,318.5 102.2,319.7 100.3,320.2 98.3,320.2 96.4,320.2 94.5,320.2 92.5,320.2 90.6,320.2 88.7,320.2 86.7,320.2 84.8,320.2 82.9,320.2 80.9,320.2 79.0,320.2 77.1,320.2 75.1,320.2 73.2,320.2 71.3,320.2 69.3,320.2 67.4,320.2 65.5,320.2 63.5,320.2 61.6,320.2 59.7,320.2 57.7,320.2 55.8,319.7 53.9,318.5 51.9,317.3 50.0,316.0" fill="none" stroke="var(--c4)" stroke-width="2"/>
<line x1="50" y1="316" x2="108" y2="316" stroke="var(--line)"/>
<text class="rw-h" x="116" y="308" text-anchor="start">Var. extrathoracic</text>
<text class="rw-s" x="116" y="324" text-anchor="start">flat INSP limb → stridor</text>
<rect x="250" y="290" width="200" height="52" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<polyline points="260.0,316.0 261.9,312.3 263.9,309.7 265.8,309.7 267.7,309.7 269.7,309.7 271.6,309.7 273.5,309.7 275.5,309.7 277.4,309.7 279.3,309.7 281.3,309.7 283.2,309.7 285.1,309.7 287.1,309.7 289.0,309.7 290.9,309.7 292.9,309.7 294.8,309.7 296.7,309.7 298.7,309.7 300.6,309.7 302.5,309.7 304.5,309.7 306.4,309.7 308.3,309.7 310.3,309.7 312.2,309.7 314.1,309.7 316.1,312.3 318.0,316.0 318.0,316.0 316.1,317.3 314.1,318.5 312.2,319.7 310.3,320.9 308.3,322.0 306.4,323.1 304.5,324.0 302.5,324.9 300.6,325.7 298.7,326.4 296.7,327.0 294.8,327.4 292.9,327.7 290.9,327.9 289.0,328.0 287.1,327.9 285.1,327.7 283.2,327.4 281.3,327.0 279.3,326.4 277.4,325.7 275.5,324.9 273.5,324.0 271.6,323.1 269.7,322.0 267.7,320.9 265.8,319.7 263.9,318.5 261.9,317.3 260.0,316.0" fill="none" stroke="var(--c4)" stroke-width="2"/>
<line x1="260" y1="316" x2="318" y2="316" stroke="var(--line)"/>
<text class="rw-h" x="326" y="308" text-anchor="start">Var. intrathoracic</text>
<text class="rw-s" x="326" y="324" text-anchor="start">flat EXP limb → wheeze</text>
<rect x="460" y="290" width="200" height="52" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<polyline points="470.0,316.0 471.9,312.3 473.9,309.7 475.8,309.7 477.7,309.7 479.7,309.7 481.6,309.7 483.5,309.7 485.5,309.7 487.4,309.7 489.3,309.7 491.3,309.7 493.2,309.7 495.1,309.7 497.1,309.7 499.0,309.7 500.9,309.7 502.9,309.7 504.8,309.7 506.7,309.7 508.7,309.7 510.6,309.7 512.5,309.7 514.5,309.7 516.4,309.7 518.3,309.7 520.3,309.7 522.2,309.7 524.1,309.7 526.1,312.3 528.0,316.0 528.0,316.0 526.1,317.3 524.1,318.5 522.2,319.7 520.3,320.2 518.3,320.2 516.4,320.2 514.5,320.2 512.5,320.2 510.6,320.2 508.7,320.2 506.7,320.2 504.8,320.2 502.9,320.2 500.9,320.2 499.0,320.2 497.1,320.2 495.1,320.2 493.2,320.2 491.3,320.2 489.3,320.2 487.4,320.2 485.5,320.2 483.5,320.2 481.6,320.2 479.7,320.2 477.7,320.2 475.8,319.7 473.9,318.5 471.9,317.3 470.0,316.0" fill="none" stroke="var(--c4)" stroke-width="2"/>
<line x1="470" y1="316" x2="528" y2="316" stroke="var(--line)"/>
<text class="rw-h" x="536" y="308" text-anchor="start">Fixed</text>
<text class="rw-s" x="536" y="324" text-anchor="start">both limbs flat</text>
</svg>`

export default {
  summary: [
    '**Ohm’s law for airflow**: flow = ΔP / R. **Poiseuille**: R = 8ηl / πr⁴. **Radius dominates**: halving the radius raises resistance **16×**. Normally resistance is so low that ~1–2 mm Hg moves a tidal volume.',
    'The **main site of airway resistance is the medium-sized bronchi** (around generations 3–5), **not** the terminal bronchioles. The small airways are in **parallel** with a huge total cross-section. Lecture wording says "medium-size bronchioles"; that is anatomically wrong; see the flag.',
    'Airway radius is set by **smooth muscle tone** (β₂ → cAMP → dilation; **M₃ → Gq → constriction**; histamine, **leukotrienes**), by **radial traction** (↑ lung volume → ↓ resistance; lost in **emphysema**), and by **transmural pressure** (**dynamic compression** in forced expiration).',
    '**Forced expiration** makes P_pl positive. At the **equal pressure point**, airway pressure = P_pl; downstream (toward the mouth), the airways are squeezed. So late expiratory flow is **effort-independent**. In obstructive disease the EPP moves **toward the alveoli** → **air trapping**, ↑ RV/FRC/TLC, scooped flow–volume loop.',
    '**PFTs**: **obstructive** = ↓↓ FEV₁, ↓ FVC, **FEV₁/FVC < 0.7**, ↑ RV/TLC. **Restrictive** = ↓ all volumes, **ratio normal or ↑**. **Variable extrathoracic** obstruction (croup) → **inspiratory** stridor. **Variable intrathoracic** → **expiratory** wheeze. **Fixed** (tumor, foreign body, goiter, stenosis) → **both limbs flattened**.',
  ],
  sections: [
    {
      id: 'ohm-poiseuille',
      title: 'Airflow, Ohm’s law and Poiseuille’s law',
      nodes: [
        {
          type: 'list',
          items: [
            'Air flows down a **pressure gradient**, just like blood: **V̇ = ΔP / R**. Flow ↑ with ΔP; flow ↓ with resistance.',
            'At rest, airway resistance is low: **~1–2 mm Hg (1.4–2.7 cm H₂O)** moves the tidal volume. When resistance rises, a **larger pressure swing** (more negative P_pl, more muscle work) is needed for the same flow.',
            '**Poiseuille’s law**: **R = 8ηl / πr⁴**. It assumes rigid tubes and laminar flow, which airways only approximate.',
            '**η (gas viscosity)** is small and constant; **l (length)** does not change quickly; **r⁴** is the dominant, fast-acting variable.',
            '**2× ↑ radius → 16× ↓ R**; **2× ↓ radius → 16× ↑ R**.',
          ],
        },
        { type: 'slide', n: 5, caption: 'At rest a small alveolar–atmospheric gradient (~1–2 mm Hg) moves the tidal volume; with higher airway resistance a larger gradient is required for the same flow.', identify: ['Alveolar pressure swings', 'Intrapleural pressure', 'Pressure gradient vs resistance'] },
        { type: 'slide', n: 7, caption: 'Poiseuille’s law: resistance varies inversely with the fourth power of radius, so doubling radius cuts resistance 16-fold.', identify: ['R = 8ηl/πr⁴', 'r vs 2r', '16× change'] },
        { type: 'slide', n: 8, caption: 'Resistance by airway generation: resistance peaks in the medium-sized bronchi (around generation 3–5, segmental and subsegmental bronchi) and falls sharply in the small airways because of their huge parallel cross-sectional area.', identify: ['Resistance vs airway generation', 'Peak at medium-sized bronchi', 'Low resistance in terminal bronchioles'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture wording: "medium-size bronchioles (4–5th generation)"',
          text: 'The idea is right; the anatomy term is wrong. Generations ~3–5 are **segmental and subsegmental bronchi** (they still have cartilage). Bronchioles start around generation 10–12. Boards phrase it as "**medium-sized bronchi**". The reason resistance is **not** highest in the tiny airways: **resistances in parallel add as reciprocals**. Thousands of small bronchioles side by side give a total cross-section far larger than the trachea, so their combined resistance is low. Air velocity is also slowest there, which is why flow in the terminal region is by **diffusion**. Clinical consequence: early small-airway disease is a "**silent zone**" that barely changes total resistance or FEV₁.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Laminar vs turbulent flow and heliox',
          text: 'Flow is **turbulent** in the trachea and large bronchi (high velocity, large radius; **Reynolds number** > 2000) and **laminar** in small airways. Turbulent flow depends on gas **density**, not viscosity. **Heliox** (helium–oxygen, low density) lowers Reynolds number and reduces work of breathing in **upper-airway obstruction** and severe asthma. Wheezes are produced by turbulent flow through narrowed airways.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'smooth-muscle',
      title: 'Smooth muscle tone: neural and humoral control',
      nodes: [
        {
          type: 'list',
          items: [
            'The primary resistance airways have **little or no cartilage** but plenty of **circular smooth muscle**. Contraction narrows them; relaxation widens them.',
            '**Sympathetic → β₂** (mainly **circulating epinephrine**; direct sympathetic innervation of human airway smooth muscle is sparse) → **Gs → ↑ cAMP → PKA → relaxation → bronchodilation**.',
            '**Parasympathetic (vagus) → M₃** → **Gq → IP₃/DAG → ↑ Ca²⁺ → bronchoconstriction** and ↑ mucus secretion.',
            '**Humoral constrictors** (from mast cells, epithelium, neuroendocrine cells, neutrophils, eosinophils): **histamine (H₁, Gq)**, serotonin, ACh, **thromboxane A₂**, **PGF₂α**, **leukotrienes** (LTC₄, LTD₄ are the cysteinyl leukotrienes, "slow-reacting substance of anaphylaxis"; LTB₄ is chemotactic rather than a direct constrictor).',
          ],
        },
        { type: 'slide', n: 11, caption: 'Autonomic innervation of the bronchi: parasympathetic (vagus) and sympathetic limbs both reach the airways.', identify: ['Vagus nerve (parasympathetic)', 'Sympathetic chain', 'Pulmonary plexus'] },
        { type: 'slide', n: 13, caption: 'Parasympathetic bronchoconstriction: vagal acetylcholine acts on M₃ receptors on airway smooth muscle (Gq → IP₃ → Ca²⁺) to increase resistance.', identify: ['Vagal fibers', 'Acetylcholine', 'M₃ receptor', 'Contraction'] },
        { type: 'slide', n: 17, caption: 'Drug targets for bronchial tone: β₂ agonists (↑ cAMP), theophylline (PDE inhibition, adenosine antagonism), muscarinic antagonists, and leukotriene antagonists.', identify: ['β₂ agonist → AC → cAMP', 'PDE / theophylline', 'Muscarinic antagonist', 'Leukotriene antagonist'] },
        {
          type: 'table',
          title: 'Bronchodilator and controller pharmacology (high-yield)',
          head: ['Drug class', 'Example', 'Mechanism', 'Board pearl'],
          rows: [
            ['**SABA**', 'Albuterol', 'β₂ → Gs → ↑ cAMP', 'Rescue; tremor, tachycardia, **hypokalemia**'],
            ['**LABA**', 'Salmeterol, formoterol', 'Long-acting β₂', '**Never as monotherapy in asthma** (↑ asthma deaths); pair with ICS'],
            ['**SAMA / LAMA**', 'Ipratropium / **tiotropium**', 'M₃ antagonist', 'First-line maintenance in **COPD**; dry mouth, urinary retention'],
            ['**ICS**', 'Fluticasone, budesonide', '↓ inflammatory gene transcription (NF-κB)', 'Mainstay of asthma control; **oral thrush**: rinse mouth'],
            ['**Leukotriene antagonist**', '**Montelukast**, zafirlukast', 'CysLT₁ receptor block', 'Aspirin-exacerbated respiratory disease; neuropsychiatric warning'],
            ['**5-LOX inhibitor**', 'Zileuton', '↓ leukotriene synthesis', 'Hepatotoxic: monitor LFTs'],
            ['**Methylxanthine**', 'Theophylline', 'PDE inhibition → ↑ cAMP; adenosine antagonism', '**Narrow therapeutic index**; seizures, arrhythmias; **CYP450** interactions'],
            ['**Anti-IgE / anti-IL-5**', 'Omalizumab / mepolizumab', 'Biologics', 'Severe allergic / eosinophilic asthma'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture claim: histamine is "a major component" of asthma',
          text: 'Histamine causes bronchoconstriction (H₁ → Gq) in the **early phase** of an allergic response. But **antihistamines are not asthma therapy**: they do not control asthma and are not in any asthma step-therapy guideline. The sustained bronchoconstriction, mucus and airway hyperresponsiveness of asthma are driven mainly by **cysteinyl leukotrienes**, **Th2 cytokines (IL-4, IL-5, IL-13)**, eosinophils and chronic inflammation. That is why **inhaled corticosteroids** and leukotriene antagonists work and diphenhydramine does not. Antihistamines are appropriate for **allergic rhinitis**, which often coexists with asthma.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'lung-volume',
      title: 'Lung volume and radial traction',
      nodes: [
        {
          type: 'list',
          items: [
            '**Lung volume ↑ → airway resistance ↓.** Small airways have no cartilage; they are held open by **radial traction** from the elastic alveolar septa tethered to their walls.',
            'At **low lung volumes**, traction falls and resistance rises. At the extreme (near RV), small airways close.',
            'COPD patients breathe at **higher lung volumes** partly because that lowers their airway resistance (at the cost of stiffer, less efficient mechanics near TLC).',
            '**Emphysema**: alveolar septa are destroyed → **loss of radial traction** → airways collapse in expiration → **high resistance despite high lung volume** → presents as obstructive disease. Compliance ↑ and elastic recoil ↓ (less driving pressure for expiration).',
          ],
        },
        { type: 'slide', n: 19, caption: 'Airway resistance falls (and conductance rises) as lung volume increases, because surrounding parenchyma pulls airways open by radial traction.', identify: ['Airway resistance curve', 'Conductance curve', 'Radial traction on airway'] },
        { type: 'slide', n: 20, caption: 'Emphysema erodes alveolar septa, so the elastic tethers that hold small airways open during expiration are lost: resistance is high despite increased lung volume.', identify: ['Normal alveolar septa', 'Emphysematous airspaces', 'Loss of airway tethering'] },
      ],
    },
    {
      id: 'dynamic-compression',
      title: 'Dynamic airway compression and the equal pressure point',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why you can’t blow out faster by trying harder',
          text: 'In **quiet breathing** P_pl stays negative, so airways are always distended. In **forced expiration**, the expiratory muscles make **P_pl strongly positive** (e.g. +30 cm H₂O). **P_alv = P_pl + elastic recoil pressure**, so it is even higher. Airway pressure then **falls progressively** from the alveoli toward the mouth as it overcomes resistance. At some point, **airway pressure = P_pl**: the **equal pressure point (EPP)**. **Downstream (mouthward)** of the EPP, P_pl exceeds airway pressure, so transmural pressure is negative and the airway is **compressed**. Blowing harder raises P_pl and P_alv **equally**, so the extra effort just squeezes the airway harder. The **driving pressure for flow becomes P_alv − P_pl = the lung’s elastic recoil pressure**. That is why the late part of the expiratory curve is **effort-independent** and why **elastic recoil** (lost in emphysema) and **airway resistance** set maximal flow.',
        },
        { type: 'slide', n: 24, caption: 'Normal maximal flow–volume loop: expiration above the axis peaks early (effort-dependent) then falls linearly (effort-independent); inspiration below the axis is effort-dependent throughout. Volume runs TLC (left) to RV (right).', identify: ['Peak expiratory flow', 'Effort-independent limb', 'Inspiratory limb', 'TLC', 'RV'] },
        { type: 'slide', n: 25, caption: 'Forced expiration: positive pleural pressure meets the falling airway pressure at the equal pressure point; airways downstream are dynamically compressed, so curves at different efforts converge.', identify: ['Equal pressure point', 'Positive P_pl', 'Dynamic compression', 'Convergent curves at lower volumes'] },
        { type: 'slide', n: 27, caption: 'In obstructive disease (raised resistance, lost traction, lower recoil), dynamic compression happens at lower efforts and closer to the alveoli, trapping air (↑ RV, FRC, TLC: dynamic hyperinflation).', identify: ['Normal EPP', 'EPP shifted toward alveoli', 'Air trapping', 'Hyperinflation'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'What actually sets RV',
          text: 'The lecture says dynamic compression is "the reason" we cannot exhale all our air and calls the trapped air RV. That is only half the story. In **young adults**, RV is set mostly by the **chest wall**: the expiratory muscles cannot compress the stiff chest wall any further. In **older adults** and in obstructive disease, **small-airway closure** (from lost elastic recoil and dynamic compression) dominates, and RV rises with age. Either way, RV ≈ 1.2 L normally and cannot be measured by spirometry.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pursed-lip breathing',
          text: 'Emphysema patients exhale against pursed lips. That adds resistance at the mouth, keeps airway pressure higher along the tree, and **moves the EPP toward the larger, cartilage-supported airways**, which resist compression. The result is less small-airway collapse and less air trapping. **Auto-PEEP** in ventilated COPD patients reflects the same problem (inadequate expiratory time).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'obstruction-types',
      title: 'Variable vs fixed upper-airway obstruction',
      nodes: [
        {
          type: 'list',
          items: [
            '**Extrathoracic airways** (larynx, extrathoracic trachea) are surrounded by **atmospheric pressure**. **Intrathoracic airways** are surrounded by **pleural pressure**.',
            '**Variable extrathoracic** obstruction (croup, vocal cord paralysis or dysfunction, laryngomalacia, tracheomalacia above the inlet): in **inspiration** airway pressure falls below atmospheric → the lesion **collapses inward** → **inspiratory stridor**; the **inspiratory limb is flattened**.',
            '**Variable intrathoracic** obstruction (asthma, COPD, intrathoracic tracheomalacia): in **expiration** positive P_pl compresses the airway → **expiratory wheeze**; the **expiratory limb is flattened/scooped**.',
            '**Fixed** obstruction (**foreign body**, **tumor** in the airway, **goiter** compressing the trachea, tracheal **stenosis** after intubation): narrowing does not change with the cycle → **both limbs flattened** ("boxlike" loop).',
          ],
        },
        { type: 'svg', title: 'Flow–volume loops: obstructive, restrictive and upper-airway patterns', svg: rwSvg },
        { type: 'slide', n: 29, caption: 'Variable obstructions: an extrathoracic lesion narrows when airway pressure falls below atmospheric in inspiration; an intrathoracic lesion narrows when pleural pressure exceeds airway pressure in expiration (flattened expiratory limb).', identify: ['Variable extrathoracic: P_aw < P_atm in inspiration', 'Variable intrathoracic: P_pl > P_aw in expiration', 'Flattened expiratory limb'] },
        { type: 'slide', n: 32, caption: 'Variable extrathoracic (inspiratory limb flattened: stridor) vs variable intrathoracic (expiratory limb flattened: wheezing) obstruction.', identify: ['Extrathoracic: P_aw < P_atm in inspiration', 'Intrathoracic: P_pl > P_aw in expiration'] },
        { type: 'slide', n: 33, caption: 'Croup: subglottic swelling gives variable extrathoracic obstruction with inspiratory stridor, barking cough and hoarseness; the neck radiograph shows the subglottic narrowing ("steeple sign").', identify: ['Steeple sign', 'Subglottic narrowing', 'Flattened inspiratory limb'] },
        { type: 'slide', n: 35, caption: 'Fixed obstruction (foreign body, tumor, goiter) limits inspiratory and expiratory flow equally, flattening both limbs of the loop.', identify: ['Fixed lesion', 'Flattened inspiratory and expiratory plateaus'] },
        {
          type: 'table',
          title: 'Breath sounds of airway obstruction',
          head: ['Sound', 'Phase', 'Site', 'Classic causes'],
          rows: [
            ['**Stridor**', '**Inspiratory**', 'Extrathoracic (larynx, upper trachea)', 'Croup (parainfluenza), epiglottitis, laryngomalacia, foreign body, anaphylaxis'],
            ['**Wheeze**', '**Expiratory** (mainly)', 'Intrathoracic airways', 'Asthma, COPD, bronchiolitis (RSV), CHF ("cardiac asthma")'],
            ['**Biphasic stridor**', 'Both', 'Fixed lesion or tracheal', 'Subglottic stenosis, tracheal tumor, vascular ring'],
            ['**Localized monophonic wheeze**', 'Fixed, one area', 'One bronchus', '**Aspirated foreign body** (right mainstem most common in adults), endobronchial tumor'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pfts',
      title: 'Pulmonary function tests',
      nodes: [
        {
          type: 'list',
          items: [
            '**Spirometry** measures VT, IRV, ERV, IC, VC and the dynamic tests (**FVC, FEV₁**) and flow–volume loops. It **cannot measure RV**, so it also cannot measure FRC or TLC.',
            '**Helium dilution** or **body plethysmography** measure RV, FRC and TLC. Plethysmography also catches trapped gas that helium cannot reach.',
            '**DLCO** tests diffusion (next lectures). **ABG** separates causes of hypoxemia and acid–base disorders.',
            '**FVC** ≈ VC in healthy people. **FEV₁** is normally **~80% of FVC**.',
          ],
        },
        { type: 'slide', n: 40, caption: 'Forced expiratory spirograms: normal (FEV₁/FVC ≈ 80%), obstructive (FEV₁ much reduced, ratio ≈ 42%), restrictive (both reduced proportionally, ratio ≈ 90%).', identify: ['FEV₁', 'FVC', 'Obstructive ratio ↓', 'Restrictive ratio normal/↑'] },
        { type: 'slide', n: 41, caption: 'Obstructive disease: FEV₁ falls more than FVC because of enhanced dynamic airway compression (and lost elastic recoil in emphysema), so FEV₁/FVC is low.', identify: ['Obstructive spirogram', 'Reduced FEV₁/FVC', 'Air trapping'] },
        { type: 'slide', n: 42, caption: 'Restrictive disease (intrapulmonary or extrapulmonary, including chest wall somatic dysfunction and kyphosis): FEV₁ and FVC fall proportionally, so FEV₁/FVC is normal or increased.', identify: ['Restrictive spirogram', 'Normal/high FEV₁/FVC', 'Reduced compliance'] },
        { type: 'slide', n: 45, caption: 'Maximal expiratory flow curves: obstruction shows a scooped (concave) descending limb shifted left to higher lung volumes; restriction has a normal shape, smaller and shifted right to lower volumes.', identify: ['Normal curve', 'Obstructive: scooped, left-shifted', 'Restrictive: narrow, right-shifted'] },
        { type: 'slide', n: 46, caption: 'Obstructive vs normal vs restrictive flow–volume loops side by side (dotted loop = tidal breathing).', identify: ['Obstructive loop', 'Normal loop', 'Restrictive loop', 'Tidal loop'] },
        {
          type: 'table',
          title: 'Obstructive vs restrictive PFT pattern',
          head: ['Measure', 'Obstructive', 'Restrictive (parenchymal)', 'Restrictive (extraparenchymal: neuromuscular, chest wall, obesity)'],
          rows: [
            ['FEV₁', '↓↓', '↓', '↓'],
            ['FVC', '↓ (or normal)', '↓', '↓'],
            ['**FEV₁/FVC**', '**↓ (< 0.70)**', '**Normal or ↑**', 'Normal'],
            ['TLC', '**↑** (hyperinflation)', '**↓**', '↓'],
            ['RV', '**↑↑** (air trapping)', '↓', 'Normal or ↑ (weak expiratory muscles)'],
            ['RV/TLC', '↑', 'Normal', '↑'],
            ['DLCO', '↓ emphysema; **normal/↑ asthma**; normal chronic bronchitis', '**↓** (fibrosis, ILD)', '**Normal**'],
            ['Bronchodilator response', 'Asthma: **≥ 12% and 200 mL** FEV₁ rise; COPD: incomplete', 'None', 'None'],
          ],
          caption: 'DLCO distinguishes the restrictive types: low in ILD, normal when the lungs themselves are healthy.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Board triggers',
          items: [
            '**Methacholine challenge** (M₃ agonist): ≥ 20% FEV₁ drop confirms **airway hyperresponsiveness** when baseline spirometry is normal.',
            '**GOLD COPD diagnosis**: **post-bronchodilator FEV₁/FVC < 0.70**.',
            'Asthma with **↑ DLCO** (increased pulmonary blood volume); emphysema with **↓ DLCO** (lost capillary bed).',
            '**Obesity** → ↓ ERV first (and FRC), mild restriction.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'work',
      title: 'Work of breathing',
      nodes: [
        {
          type: 'list',
          items: [
            '**Work = pressure × volume**: the area on the pressure–volume loop.',
            'Done by **skeletal muscles that can fatigue**. Fatigue is how patients in prolonged respiratory distress end up in **hypercapnic respiratory failure**.',
            '**Elastic work** overcomes recoil of the chest wall, parenchyma and alveolar surface tension. **Resistive work** overcomes airway and tissue resistance.',
            'Work ↑ when: **compliance ↓** (fibrosis: elastic work), **resistance ↑** (COPD, asthma: resistive work), **recoil ↓** (emphysema: active expiration needed), and **ventilation ↑** (exercise).',
          ],
        },
        { type: 'slide', n: 48, caption: 'Work of breathing on the P–V loop: elastic work (triangle to the compliance line) plus resistive work (area of the inspiratory loop bulge); expiration is normally powered by stored elastic energy.', identify: ['Compliance line', 'Elastic work area', 'Resistive work area', 'Expiratory limb'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why patients choose their breathing pattern',
          text: 'Elastic work rises with **tidal volume**; resistive work rises with **flow rate** (that is, with breathing frequency). Patients with **restrictive** disease (stiff lungs) minimize elastic work by **rapid, shallow breathing**. Patients with **obstructive** disease minimize resistive work by **slow, deep breathing** with a long expiration. Rapid shallow breathing raises **dead-space ventilation**, which is the price restrictive patients pay.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture number: work of breathing at rest',
          text: 'The slide says the work of breathing is **3–5%** of total body energy expenditure at rest. Standard texts (Guyton, West) give **~2–3% of resting O₂ consumption** (often quoted as 1–3%). The point to remember is that it is a small fraction in health but can rise to a large share (up to ~30%) in severe lung disease or heavy exercise, which drives fatigue.',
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
          title: 'OMT for obstructive airway disease (beyond lecture)',
          items: [
            '**Sympathetic** supply to the lungs is **T1–T6** (viscerosomatic level for the lungs **T2–T7**). Increased sympathetic tone causes **thick, sticky secretions** and vasoconstriction. **Rib raising** to T1–T6 normalizes sympathetic tone and improves rib excursion.',
            '**Parasympathetic** supply: **vagus** (OA/AA, C2 region; occipitomastoid suture). Excess vagal tone → bronchoconstriction and thin copious secretions. **Suboccipital release** or OA decompression is used to balance vagal output.',
            '**Chapman points** for the lungs: anterior **3rd–4th intercostal spaces** near the sternum (upper lung) and **4th–5th** (lower lung); bronchus **2nd ICS**.',
            'Lymphatics: **thoracic inlet release** first, then **diaphragm redoming**, then **thoracic or pedal lymphatic pump**. **Avoid pumps** with fracture, abscess, active TB, or a hyperacute asthma exacerbation needing emergent care.',
            'Expected exam findings in COPD: hyperkyphosis, flattened diaphragms, **exhalation-restricted** (stuck-up/inhaled) ribs, tissue texture changes T2–T7.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'If an airway’s radius is halved, its resistance (Poiseuille) changes by:',
      choices: [
        { text: '2-fold increase', why: 'Would be true if R ∝ 1/r.' },
        { text: '4-fold increase', why: 'R ∝ 1/r².' },
        { text: '8-fold increase', why: 'R ∝ 1/r³.' },
        { text: '16-fold increase', why: 'Correct. R ∝ 1/r⁴.' },
        { text: '16-fold decrease', why: 'Wrong direction.' },
      ],
      answer: 3,
      explanation: 'Radius is the dominant determinant of airway resistance.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The major site of airway resistance in a healthy lung is:',
      choices: [
        { text: 'Terminal bronchioles', why: 'Huge parallel cross-section → low total resistance.' },
        { text: 'Respiratory bronchioles', why: 'Even lower.' },
        { text: 'Medium-sized bronchi', why: 'Correct.' },
        { text: 'Alveolar ducts', why: 'Gas moves mostly by diffusion here.' },
        { text: 'Nasal passages only', why: 'The nose adds significant resistance, but the question is about the tracheobronchial tree.' },
      ],
      answer: 2,
      explanation: 'Resistances in parallel add as reciprocals.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Albuterol relaxes bronchial smooth muscle by:',
      choices: [
        { text: 'M₃ → Gq → ↑ IP₃', why: 'That is constriction.' },
        { text: 'β₂ → Gs → ↑ cAMP', why: 'Correct.' },
        { text: 'Blocking leukotriene receptors', why: 'Montelukast.' },
        { text: 'Inhibiting phosphodiesterase', why: 'Theophylline.' },
        { text: 'Blocking H₁ receptors', why: 'Antihistamines.' },
      ],
      answer: 1,
      explanation: 'cAMP → PKA → smooth muscle relaxation.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Ipratropium causes bronchodilation by blocking:',
      choices: [
        { text: 'β₁ receptors', why: 'No.' },
        { text: 'M₃ receptors', why: 'Correct.' },
        { text: 'H₂ receptors', why: 'No.' },
        { text: 'Nicotinic receptors', why: 'No.' },
        { text: 'α₁ receptors', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Antagonizes vagal (Gq) bronchoconstriction.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'As lung volume increases from FRC toward TLC, airway resistance:',
      choices: [
        { text: 'Increases because airways stretch longer', why: 'The radius effect dominates.' },
        { text: 'Decreases because radial traction pulls airways open', why: 'Correct.' },
        { text: 'Stays constant', why: 'No.' },
        { text: 'Increases because of dynamic compression', why: 'Compression happens in forced expiration.' },
        { text: 'Becomes zero', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tethering by alveolar septa.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'During forced expiration, the equal pressure point is where:',
      choices: [
        { text: 'Alveolar pressure equals atmospheric', why: 'End-expiration.' },
        { text: 'Airway pressure equals intrapleural pressure', why: 'Correct.' },
        { text: 'Intrapleural pressure equals atmospheric', why: 'No.' },
        { text: 'Flow equals zero', why: 'No.' },
        { text: 'Alveolar pressure equals intrapleural pressure', why: 'That would mean zero recoil.' },
      ],
      answer: 1,
      explanation: 'Mouthward of the EPP, airways are compressed.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The late portion of the maximal expiratory flow–volume curve is effort-independent because:',
      choices: [
        { text: 'Expiratory muscles fatigue', why: 'No.' },
        { text: 'Dynamic airway compression limits flow, so extra effort raises P_pl and P_alv equally', why: 'Correct.' },
        { text: 'Surfactant runs out', why: 'No.' },
        { text: 'The glottis closes', why: 'No.' },
        { text: 'Inspiratory muscles oppose expiration', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Flow is then set by elastic recoil and upstream resistance.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which PFT pattern indicates obstruction?',
      choices: [
        { text: 'FEV₁ ↓, FVC ↓, FEV₁/FVC normal, TLC ↓', why: 'Restrictive.' },
        { text: 'FEV₁ ↓↓, FVC ↓, FEV₁/FVC ↓, TLC ↑', why: 'Correct.' },
        { text: 'All normal', why: 'No.' },
        { text: 'FEV₁/FVC ↑, DLCO ↓', why: 'Fibrosis.' },
        { text: 'TLC ↓, RV ↓, DLCO normal', why: 'Extraparenchymal restriction.' },
      ],
      answer: 1,
      explanation: 'Ratio < 0.70 with hyperinflation.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which value cannot be measured by simple spirometry?',
      choices: [
        { text: 'Vital capacity', why: 'Measurable.' },
        { text: 'Tidal volume', why: 'Measurable.' },
        { text: 'Functional residual capacity', why: 'Correct. Contains RV.' },
        { text: 'Inspiratory capacity', why: 'Measurable.' },
        { text: 'FEV₁', why: 'Measurable.' },
      ],
      answer: 2,
      explanation: 'Use helium dilution or plethysmography for RV, FRC and TLC.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A variable extrathoracic obstruction (e.g., croup) flattens which part of the flow–volume loop?',
      choices: [
        { text: 'Expiratory limb', why: 'Intrathoracic.' },
        { text: 'Inspiratory limb', why: 'Correct.' },
        { text: 'Both limbs', why: 'Fixed obstruction.' },
        { text: 'Neither', why: 'No.' },
        { text: 'Only the tidal loop', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Subatmospheric airway pressure in inspiration collapses the extrathoracic lesion → stridor.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Work of breathing in pulmonary fibrosis is increased mainly because of:',
      choices: [
        { text: 'Elastic work from decreased compliance', why: 'Correct.' },
        { text: 'Resistive work from bronchospasm', why: 'Obstructive.' },
        { text: 'Active expiration from lost recoil', why: 'Emphysema.' },
        { text: 'Reduced ventilation demand', why: 'No.' },
        { text: 'Turbulent flow in alveoli', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Stiff lungs → high elastic work → rapid shallow breathing.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Theophylline increases bronchial smooth muscle cAMP by:',
      choices: [
        { text: 'Activating adenylyl cyclase via β₂', why: 'Albuterol.' },
        { text: 'Inhibiting phosphodiesterase', why: 'Correct.' },
        { text: 'Blocking M₃', why: 'Ipratropium.' },
        { text: 'Blocking CysLT₁', why: 'Montelukast.' },
        { text: 'Activating guanylyl cyclase', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Narrow therapeutic index; also an adenosine antagonist.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 2-year-old has 2 days of rhinorrhea, then a barking cough, hoarse voice and high-pitched noisy breathing on inspiration. AP neck film shows subglottic narrowing. What is the mechanism of the noisy breathing?',
      choices: [
        { text: 'Variable extrathoracic obstruction: inspiration lowers airway pressure below atmospheric, collapsing the swollen subglottis', why: 'Correct. Croup (parainfluenza).' },
        { text: 'Variable intrathoracic obstruction worsening in expiration', why: 'Would give expiratory wheeze.' },
        { text: 'Fixed obstruction from a foreign body', why: 'Prodrome and steeple sign point to croup.' },
        { text: 'Bronchospasm from histamine release', why: 'Not the mechanism.' },
        { text: 'Loss of radial traction', why: 'Emphysema.' },
      ],
      answer: 0,
      explanation: 'Treat with dexamethasone; nebulized racemic epinephrine if stridor at rest.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 68-year-old woman with a 60-pack-year history has FEV₁ 45% predicted, FEV₁/FVC 0.52, TLC 125%, RV 190% and DLCO 40%. Which best explains her low maximal expiratory flow?',
      choices: [
        { text: 'Loss of elastic recoil and radial traction moves the equal pressure point toward the alveoli, causing early dynamic compression', why: 'Correct. Emphysema.' },
        { text: 'Decreased lung compliance', why: 'Compliance is increased.' },
        { text: 'Restrictive chest wall', why: 'TLC is high.' },
        { text: 'Fixed tracheal stenosis', why: 'No.' },
        { text: 'Increased surfactant', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Low DLCO confirms parenchymal destruction (emphysema rather than chronic bronchitis).',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 54-year-old man has progressive dyspnea; flow–volume loop shows flattening of both the inspiratory and expiratory limbs. Neck exam reveals a large multinodular goiter extending substernally. Classification?',
      choices: [
        { text: 'Fixed upper-airway obstruction', why: 'Correct.' },
        { text: 'Variable extrathoracic obstruction', why: 'Only inspiratory flattening.' },
        { text: 'Variable intrathoracic obstruction', why: 'Only expiratory.' },
        { text: 'Restrictive disease', why: 'Loop would be narrow but normally shaped.' },
        { text: 'Emphysema', why: 'Scooped expiratory curve.' },
      ],
      answer: 0,
      explanation: 'Fixed lesions (goiter, stenosis, tumor) flatten both limbs.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 22-year-old woman with intermittent wheeze has normal spirometry today. Methacholine challenge causes a 25% fall in FEV₁ at a low dose. What does this show and through which receptor?',
      choices: [
        { text: 'Airway hyperresponsiveness; methacholine activates M₃ (Gq) on airway smooth muscle', why: 'Correct.' },
        { text: 'Normal response; β₂ activation', why: 'Methacholine is muscarinic.' },
        { text: 'Fixed obstruction; nicotinic receptors', why: 'No.' },
        { text: 'Restrictive disease; H₁ receptors', why: 'No.' },
        { text: 'Emphysema; loss of elastic recoil', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Supports asthma when baseline spirometry is normal.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 30-year-old man with asthma uses albuterol daily and wakes at night twice weekly. He asks whether his cetirizine will control his asthma. What is the best response and next controller?',
      choices: [
        { text: 'Antihistamines do not control asthma; start an inhaled corticosteroid (with formoterol per current guidelines)', why: 'Correct.' },
        { text: 'Increase cetirizine because histamine is the major asthma mediator', why: 'Antihistamines are not asthma therapy.' },
        { text: 'Start salmeterol alone', why: 'LABA monotherapy is contraindicated in asthma.' },
        { text: 'Start theophylline as first-line', why: 'Not first-line; narrow therapeutic index.' },
        { text: 'No change needed', why: 'Poorly controlled.' },
      ],
      answer: 0,
      explanation: 'Inflammation (Th2, leukotrienes, eosinophils) drives asthma: ICS is the cornerstone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 45-year-old man with severe emphysema exhales through pursed lips. Why does this reduce his dyspnea?',
      choices: [
        { text: 'It raises airway pressure, moving the equal pressure point toward cartilaginous airways and reducing small-airway collapse', why: 'Correct.' },
        { text: 'It increases lung compliance', why: 'No.' },
        { text: 'It increases surfactant', why: 'No.' },
        { text: 'It decreases dead space', why: 'Not the main mechanism.' },
        { text: 'It lowers intrapleural pressure in expiration', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Less air trapping, more effective expiration.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 4-year-old boy has sudden coughing and choking while eating peanuts, then persistent unilateral wheezing over the right lower chest. Expiratory chest X-ray shows a hyperlucent right lung. Most likely?',
      choices: [
        { text: 'Foreign body in the right mainstem bronchus acting as a ball-valve', why: 'Correct.' },
        { text: 'Asthma exacerbation', why: 'Would be diffuse and bilateral.' },
        { text: 'Croup', why: 'Inspiratory stridor, prodrome.' },
        { text: 'Pneumothorax', why: 'No lung markings, not hyperlucency with markings.' },
        { text: 'Pulmonary fibrosis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Remove by rigid bronchoscopy. Children aspirate into either mainstem; adults favor the right.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 70-year-old man with COPD has hyperkyphosis, tissue texture changes at T2–T6 and thick, tenacious sputum. Which OMT goal best targets the secretions?',
      choices: [
        { text: 'Rib raising T1–T6 to reduce sympathetic hyperactivity, which produces thick secretions', why: 'Correct.' },
        { text: 'Sacral rocking to enhance vagal tone', why: 'Pelvic splanchnics, not the lungs.' },
        { text: 'HVLA to the lumbar spine', why: 'Not related.' },
        { text: 'Celiac ganglion release', why: 'GI viscera.' },
        { text: 'Chapman point at the umbilicus', why: 'Not the lung point.' },
      ],
      answer: 0,
      explanation: 'Upper thoracic sympathetics (T1–T6) supply the lungs; rib raising also improves excursion.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
