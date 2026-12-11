// Source: FMM3/Physiology_export (1).zip › PHY L#29 - Ventilation (V) -perfusion (Q) relationships Fall 2026.pptx — Fruzsina K. Johnson, MD (48 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const vqSvg = `<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="West zones of the upright lung. Zone 1 at the apex: alveolar pressure exceeds arterial pressure exceeds venous pressure (PA > Pa > Pv), no flow; normally absent but appears with hemorrhage, positive-pressure ventilation or high PEEP. Zone 2: Pa > PA > Pv, flow driven by arterial minus alveolar pressure (waterfall). Zone 3 at the base: Pa > Pv > PA, flow driven by arterial minus venous pressure, highest flow. Right panel: both ventilation and perfusion per unit volume increase from apex to base, but perfusion increases more steeply, so V/Q is about 3 at the apex, about 0.8 overall, and about 0.6 at the base. Apex: higher PO2, lower PCO2 (reactivation TB). Base: lower PO2, higher PCO2.">
<style>.vq-t{fill:var(--ink);font-size:13px;font-weight:700}.vq-h{fill:var(--ink);font-size:11.5px;font-weight:700}.vq-v{fill:var(--ink);font-size:10.5px}.vq-s{fill:var(--muted);font-size:10px}</style>
<text class="vq-t" x="340" y="18" text-anchor="middle">Gravity, West zones and the V/Q gradient (upright lung)</text>
<rect x="20" y="34" width="300" height="84" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="vq-h" x="32" y="54" text-anchor="start">Zone 1 (apex)</text>
<text class="vq-h" x="200" y="54" text-anchor="start">P_A > P_a > P_v</text>
<text class="vq-v" x="32" y="76" text-anchor="start">no flow: only with ↓ P_a</text>
<text class="vq-s" x="32" y="94" text-anchor="start">or ↑ P_A (hemorrhage, PPV/PEEP)</text>
<rect x="20" y="124" width="300" height="84" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="vq-h" x="32" y="144" text-anchor="start">Zone 2</text>
<text class="vq-h" x="200" y="144" text-anchor="start">P_a > P_A > P_v</text>
<text class="vq-v" x="32" y="166" text-anchor="start">flow ∝ P_a − P_A</text>
<text class="vq-s" x="32" y="184" text-anchor="start">("waterfall"); normal apex</text>
<rect x="20" y="214" width="300" height="84" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="vq-h" x="32" y="234" text-anchor="start">Zone 3 (base)</text>
<text class="vq-h" x="200" y="234" text-anchor="start">P_a > P_v > P_A</text>
<text class="vq-v" x="32" y="256" text-anchor="start">flow ∝ P_a − P_v</text>
<text class="vq-s" x="32" y="274" text-anchor="start">highest flow</text>
<line x1="380" y1="296" x2="640" y2="296" stroke="var(--ink)"/><line x1="380" y1="296" x2="380" y2="46" stroke="var(--ink)"/>
<text class="vq-s" x="384" y="310" text-anchor="start">Base</text>
<text class="vq-s" x="640" y="310" text-anchor="end">Apex</text>
<text class="vq-s" x="510.0" y="324" text-anchor="middle">height in lung →</text>
<polyline points="380.0,141.0 386.5,143.2 393.0,145.5 399.5,147.8 406.0,150.0 412.5,152.2 419.0,154.5 425.5,156.8 432.0,159.0 438.5,161.2 445.0,163.5 451.5,165.8 458.0,168.0 464.5,170.2 471.0,172.5 477.5,174.8 484.0,177.0 490.5,179.2 497.0,181.5 503.5,183.8 510.0,186.0 516.5,188.2 523.0,190.5 529.5,192.8 536.0,195.0 542.5,197.2 549.0,199.5 555.5,201.8 562.0,204.0 568.5,206.2 575.0,208.5 581.5,210.8 588.0,213.0 594.5,215.2 601.0,217.5 607.5,219.8 614.0,222.0 620.5,224.2 627.0,226.5 633.5,228.8 640.0,231.0" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<polyline points="380.0,91.0 386.5,95.7 393.0,100.4 399.5,105.1 406.0,109.8 412.5,114.4 419.0,119.1 425.5,123.8 432.0,128.5 438.5,133.2 445.0,137.9 451.5,142.6 458.0,147.2 464.5,151.9 471.0,156.6 477.5,161.3 484.0,166.0 490.5,170.7 497.0,175.4 503.5,180.1 510.0,184.8 516.5,189.4 523.0,194.1 529.5,198.8 536.0,203.5 542.5,208.2 549.0,212.9 555.5,217.6 562.0,222.2 568.5,226.9 575.0,231.6 581.5,236.3 588.0,241.0 594.5,245.7 601.0,250.4 607.5,255.1 614.0,259.8 620.5,264.4 627.0,269.1 633.5,273.8 640.0,278.5" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<polyline points="380.0,245.0 386.5,244.5 393.0,244.1 399.5,243.6 406.0,243.1 412.5,242.6 419.0,242.0 425.5,241.4 432.0,240.8 438.5,240.1 445.0,239.4 451.5,238.7 458.0,237.9 464.5,237.1 471.0,236.2 477.5,235.2 484.0,234.2 490.5,233.1 497.0,231.9 503.5,230.6 510.0,229.3 516.5,227.7 523.0,226.1 529.5,224.3 536.0,222.3 542.5,220.1 549.0,217.6 555.5,214.9 562.0,211.8 568.5,208.3 575.0,204.3 581.5,199.6 588.0,194.1 594.5,187.7 601.0,179.9 607.5,170.3 614.0,158.2 620.5,142.6 627.0,121.4 633.5,91.4 640.0,58.5" fill="none" stroke="var(--c5)" stroke-width="2.6" stroke-dasharray="6 4"/>
<text class="vq-h" x="386" y="85.0" text-anchor="start" style="fill:var(--c1)">Q (blood flow)</text>
<text class="vq-h" x="386" y="193.5" text-anchor="start" style="fill:var(--c2)">V (ventilation)</text>
<text class="vq-h" x="636" y="52.5" text-anchor="end" style="fill:var(--c5)">V/Q ≈ 3 at apex</text>
<text class="vq-s" x="386" y="221.0" text-anchor="start" style="fill:var(--c5)">V/Q ≈ 0.6 at base</text>
</svg>`

export default {
  summary: [
    'The **pulmonary circulation** takes **100% of cardiac output** at **~1/10 the pressure** of the systemic circuit (PA ~25/8, mean ~15 mm Hg). **PVR** is low and spread evenly through arteries, capillaries and veins; arterioles carry only ~30% of it. **Bronchial veins** draining into pulmonary veins create a **normal anatomic shunt** (PO₂ ~104 → ~100 mm Hg).',
    '**PVR falls as flow rises** (**recruitment and distension**). PVR is **lowest at FRC**: **alveolar (capillary) vessels** are squeezed at high volume, **extra-alveolar vessels** narrow at low volume. **Hypoxic pulmonary vasoconstriction** is the opposite of the systemic response and diverts blood to ventilated alveoli. Chronic HPV → **pulmonary hypertension → cor pulmonale**.',
    '**West zones** (upright): **Zone 1** P_A > Pa > Pv: **no flow**; normally absent, appears with ↓ Pa (hemorrhage) or ↑ P_A (PEEP). **Zone 2** Pa > P_A > Pv: flow set by **Pa − P_A** (waterfall). **Zone 3** Pa > Pv > P_A: flow set by **Pa − Pv**. Lecture labels "reduced / ideal / excess" are misleading; see the flag.',
    'Both V and Q rise toward the **base**, but **Q rises more**. So **V/Q is high at the apex (~3)**, about **0.8 overall** and low at the base (~0.6). The apex has **higher P_AO₂** (where **reactivation TB** lives) and lower P_ACO₂.',
    '**V/Q = 0 → shunt** (blood leaves with venous gases; **little response to 100% O₂**). **V/Q = ∞ → dead space** (PE). **V/Q mismatch is the most common cause of hypoxemia** and responds to O₂. **↑ A–a gradient**: V/Q mismatch, shunt, diffusion limit. **Normal A–a**: hypoventilation, high altitude.',
  ],
  sections: [
    {
      id: 'circulations',
      title: 'Pulmonary vs bronchial circulation',
      nodes: [
        {
          type: 'list',
          items: [
            '**Pulmonary circulation**: RV → pulmonary trunk → arteries that follow the airways to the terminal bronchioles → a dense alveolar capillary **sheet** (described as a "sheet of blood interrupted by posts") → pulmonary veins (4) → LA. Its job is **gas exchange**, not nourishing the lung.',
            '**Bronchial circulation**: **systemic** arteries from the **aorta** (and intercostals) supply the bronchial tree down to the terminal bronchioles, plus the visceral pleura and the walls of the large vessels.',
            'Bronchial venous blood drains largely into the **pulmonary veins** (**bronchopulmonary anastomoses**). This **normal anatomic right-to-left shunt** lowers PaO₂ by ~4 mm Hg (≈104 → 100) and saturation by ~1%.',
          ],
        },
        { type: 'slide', n: 4, caption: 'Pulmonary circulation anatomy: mixed venous blood from the pulmonary artery passes through a dense alveolar capillary network and returns oxygenated via the pulmonary veins to the left atrium.', identify: ['Pulmonary artery (deoxygenated)', 'Alveolar capillary network', 'Pulmonary vein (oxygenated)'] },
        { type: 'slide', n: 5, caption: 'Bronchial circulation: systemic bronchial arteries supply the airways; bronchial veins drain partly into pulmonary veins, creating a small normal right-to-left shunt (pulmonary capillary PO₂ ≈ 104 → systemic arterial ≈ 100 mm Hg).', identify: ['Bronchial artery (from aorta)', 'Bronchopulmonary anastomosis', 'Pulmonary vein', 'Shunted blood'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Other normal shunt: Thebesian veins',
          text: 'Some **coronary venous blood** drains through the **Thebesian (venae cordis minimae) veins** directly into the **left** heart chambers. Together with the bronchial drainage this makes up the **physiologic shunt (~2–5% of cardiac output)**. It explains why a **normal A–a gradient is not zero** (about 5–15 mm Hg in young adults; rises with age: roughly **age/4 + 4**).',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Dual blood supply and massive hemoptysis',
          text: 'Because the lung has two blood supplies, a **pulmonary embolus usually does not infarct** lung tissue: bronchial arteries keep it alive. Infarction happens when bronchial supply is also compromised (heart failure, peripheral PE). **Massive hemoptysis** comes from the **high-pressure bronchial arteries** in ~90% of cases (bronchiectasis, TB, CF, cancer) and is treated by **bronchial artery embolization**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pressures',
      title: 'Pressures and resistance in the pulmonary circulation',
      nodes: [
        {
          type: 'table',
          title: 'Pulmonary vs systemic circulation',
          head: ['', 'Pulmonary', 'Systemic'],
          rows: [
            ['Flow', '**100% of CO** (~5 L/min)', '100% of CO'],
            ['Arterial pressure', '**~25/8, mean ~15 mm Hg**', '~120/80, mean ~93 mm Hg'],
            ['Driving pressure', 'Mean PA − LA ≈ 15 − 5 = **~10 mm Hg**', '~90 mm Hg'],
            ['Resistance', '**~1/10** of systemic', 'High'],
            ['Site of resistance', '**Evenly distributed**; arterioles only ~30%', 'Arterioles ~70%'],
            ['Response to hypoxia', '**Vasoconstriction** (HPV)', '**Vasodilation**'],
            ['Wall', 'Thin, little smooth muscle, very distensible', 'Thick, muscular'],
          ],
        },
        { type: 'slide', n: 7, caption: 'Pressures in the pulmonary circulation (PA 25/8, mean ~15; LA ~5 mm Hg) compared with the systemic circulation (120/0 LV, mean arterial ~100 mm Hg).', identify: ['Pulmonary artery 25/8', 'Right ventricle 25/0', 'Left atrium', 'Systemic artery 120/80'] },
        { type: 'slide', n: 10, caption: 'Pressure profile along the circulation: systemic pressure falls steeply across the arterioles (~70% of resistance), whereas in the pulmonary circuit the drop is spread across arteries, capillaries and veins.', identify: ['Systemic arteriolar pressure drop', 'Pulmonary pressure profile', 'Distribution of resistance'] },
        {
          type: 'list',
          title: 'Ohm’s law in the lung',
          items: [
            '**P_PA = CO × PVR** (more precisely, mean PA − LA pressure = CO × PVR). At a fixed resting CO, **PA pressure is set by PVR**.',
            'The thin-walled RV is built for low pressure. A sustained ↑ PVR → **pulmonary arterial hypertension (mean PA > 20 mm Hg at rest)** → RV hypertrophy → **cor pulmonale** (RV failure from lung disease).',
          ],
        },
      ],
    },
    {
      id: 'pvr',
      title: 'Determinants of pulmonary vascular resistance',
      nodes: [
        {
          type: 'list',
          items: [
            '**Blood flow**: ↑ CO (exercise) → **↓ PVR** by **recruitment** (opening closed capillaries, mostly in the upper lung) and **distension** (widening open ones). Pulmonary pressure rises only slightly even when CO triples.',
            '**Lung volume**: PVR is **lowest at FRC**. **Alveolar (intra-alveolar) vessels**, the capillaries in the septa, are **compressed** and stretched thin as alveoli enlarge, so their resistance **rises with lung volume**. **Extra-alveolar vessels** (arteries and veins in the interstitium) are **pulled open** by radial traction, so their resistance **falls with lung volume** and they narrow at low volumes.',
            'So **restrictive disease (↓ FRC)** and **obstructive hyperinflation (↑ FRC)** both raise PVR.',
            '**Chemical/humoral**: **constrictors**: **hypoxia (most important)**, hypercapnia/acidosis, thromboxane A₂, endothelin, α-agonists, angiotensin II, histamine (in the lung, mainly constrictor). **Dilators**: **NO**, **prostacyclin (PGI₂)**, ACh (via endothelial NO), bradykinin, β-agonists, high O₂.',
            '**Gravity**: the hydrostatic column means pressures (and flow) are lowest at the apex, highest at the base (West zones).',
          ],
        },
        { type: 'slide', n: 13, caption: 'Increased pulmonary blood flow lowers PVR by recruitment of previously closed capillaries and distension of open ones.', identify: ['PVR vs pulmonary arterial pressure', 'Recruitment', 'Distension'] },
        { type: 'slide', n: 16, caption: 'Alveolar vs extra-alveolar vessels: at low lung volume extra-alveolar vessels narrow; at high volume alveolar septal capillaries are compressed and stretched.', identify: ['Extra-alveolar vessel', 'Alveolar (septal) capillary', 'Low vs high lung volume'] },
        { type: 'slide', n: 17, caption: 'Total PVR is the sum of alveolar-vessel resistance (rising with volume) and extra-alveolar resistance (falling with volume), giving a U-shaped curve with its minimum at FRC.', identify: ['Alveolar vessel curve', 'Extra-alveolar vessel curve', 'Total PVR minimum at FRC', 'RV', 'TLC'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Hypoxic pulmonary vasoconstriction (HPV)',
          text: 'Pulmonary arteriolar smooth muscle senses **alveolar PO₂ (P_AO₂)** more than mixed venous PO₂. Hypoxia **inhibits O₂-sensitive K⁺ channels** → depolarization → **L-type Ca²⁺ entry** → contraction (beyond lecture: mechanism). The logic is the reverse of systemic tissue: in the lung, **low O₂ means an under-ventilated unit**, so constricting its vessel **redirects blood to better-ventilated alveoli**. Low V/Q units get less Q, which partly restores matching. In the **fetus**, global HPV keeps PVR high and sends blood across the ductus. **At birth**, the first breath raises P_AO₂ → PVR collapses.',
        },
        { type: 'slide', n: 21, caption: 'Opposite effects of low O₂: pulmonary arterioles constrict (reroute blood to ventilated areas) while systemic arterioles dilate (deliver more O₂ to needy tissue).', identify: ['Pulmonary arterioles: hypoxia → constriction', 'Systemic arterioles: hypoxia → dilation'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'When HPV turns pathologic',
          items: [
            '**Global** alveolar hypoxia (COPD, **high altitude**, obesity hypoventilation, **OSA**) → widespread HPV → **pulmonary hypertension (WHO group 3)** → RV hypertrophy, **cor pulmonale**: JVD, hepatomegaly, peripheral edema, loud P₂.',
            '**High-altitude pulmonary edema**: uneven HPV overperfuses the unconstricted beds → capillary stress failure. Prevent/treat with **nifedipine**, descent, O₂.',
            'Dilators used clinically for PAH: **inhaled NO**, **prostacyclin analogs (epoprostenol)**, **endothelin antagonists (bosentan)**, **PDE-5 inhibitors (sildenafil)**.',
            'Long-term **O₂ therapy in COPD** (PaO₂ ≤ 55 or SaO₂ ≤ 88%) **improves survival** partly by relieving HPV.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'west-zones',
      title: 'Gravity and West zones',
      nodes: [
        { type: 'svg', title: 'West zones and regional V, Q and V/Q in the upright lung', svg: vqSvg },
        { type: 'slide', n: 24, caption: 'West zones of the upright lung defined by alveolar (P_A), pulmonary arterial (Pa) and venous (Pv) pressures; flow increases from apex (zone 1) to base (zone 3).', identify: ['Zone 1: P_A > Pa > Pv', 'Zone 2: Pa > P_A > Pv', 'Zone 3: Pa > Pv > P_A', 'Blood flow vs height'] },
        {
          type: 'table',
          title: 'West zones: what controls flow',
          head: ['Zone', 'Pressures', 'Flow determined by', 'Where / when'],
          rows: [
            ['**1**', '**P_A > Pa > Pv**', '**No flow**: capillaries collapsed → **alveolar dead space**', '**Normally absent**. Appears with ↓ Pa (**hemorrhage**, hypovolemia) or ↑ P_A (**positive-pressure ventilation, PEEP**)'],
            ['**2**', 'Pa > **P_A** > Pv', '**Pa − P_A** (**"waterfall"** or Starling resistor: venous pressure is irrelevant)', 'Upper-middle lung; flow rises steeply down the zone as Pa rises'],
            ['**3**', 'Pa > Pv > **P_A**', '**Pa − Pv** (classic arteriovenous gradient); vessels distended', 'Lower lung; most of the lung when supine; **where PA catheter tips should sit** (for wedge pressure to reflect LA)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture labels: "reduced / ideal / excess perfusion"',
          items: [
            '**Zone 1 is not "reduced" perfusion; it is zero perfusion.** In a healthy upright person, apical arterial pressure still exceeds alveolar pressure, so a true Zone 1 is **normally absent**. Apical perfusion is merely low (that is upper Zone 2).',
            '**Zone 2 is not "ideal".** Its flow is limited by alveolar pressure (the waterfall effect). The region with V/Q closest to the overall average (~0.8) is the **mid-lung**, but that is not what defines Zone 2.',
            '**Zone 3 is not "excess"** in any harmful sense; it is simply where flow is driven by the arterial–venous gradient. Bases have **low V/Q** (relative overperfusion), which is the accurate statement.',
            'Boards test zones by their **pressure inequalities** and by **what converts lung to Zone 1** (hemorrhage, PEEP).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Regional ventilation',
          items: [
            'Ventilation also rises toward the **base**. Pleural pressure is **less negative at the base** (lung weight), so basal alveoli start **smaller**, sit on the **steep part of the compliance curve**, and expand more per breath. **Apical alveoli** start **bigger** (more negative P_pl) and are near the flat top of the curve.',
            '**Perfusion is more affected by gravity than ventilation**. Blood is ~800× denser than air, so the hydrostatic gradient is large. Result: **V/Q rises from base to apex**.',
          ],
        },
        { type: 'slide', n: 33, caption: 'Regional ventilation and blood flow fall from base to apex, blood flow more steeply, so V/Q rises from ~0.6 at the base to ~3 at the apex.', identify: ['Blood flow line', 'Ventilation line', 'V/Q curve', 'Rib number (height)'] },
        { type: 'slide', n: 35, caption: 'V/Q distribution in the upright lung: apex has the highest V/Q, highest P_AO₂ and lowest P_ACO₂; base has the lowest V/Q and the most blood flow.', identify: ['Apex: high V/Q, high P_AO₂', 'Base: low V/Q, high Q', 'Regional P_O₂ and P_CO₂'] },
        { type: 'slide', n: 36, caption: 'Summary of regional Q, V, V/Q, P_AO₂ and P_ACO₂ from apex (Zone 1) to base (Zone 3).', identify: ['Q ↑ toward base', 'V ↑ toward base', 'V/Q ↑ toward apex', 'P_AO₂ ↑ apex'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why the apex matters clinically',
          text: 'The apex has the **highest P_AO₂** (and poor lymphatic clearance), which suits the **obligate aerobe Mycobacterium tuberculosis**: **reactivation TB** (Simon focus → cavitation) favors the **apices and posterior upper lobes**. (Primary TB, the Ghon focus, is typically in the **lower lobes** where most inhaled bacilli land.) The lecturer notes this point will not be on the exam, but it is a classic Step/COMLEX association. Note: during **exercise**, increased CO recruits apical vessels and V/Q becomes more uniform.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vq',
      title: 'The V/Q ratio',
      nodes: [
        {
          type: 'list',
          items: [
            'Alveolar gas composition is set by the balance of **ventilation (brings O₂ in, takes CO₂ out)** and **perfusion (brings CO₂ in, takes O₂ out)**. **V/Q** is the critical determinant of gas exchange.',
            'Normal overall: **alveolar ventilation ~4 L/min ÷ CO ~5 L/min ≈ 0.8**.',
            '**↓ V/Q** (airway obstruction): alveolar gas approaches **mixed venous** (P_AO₂ ≈ 40, P_ACO₂ ≈ 45). The extreme, **V/Q = 0**, is a **shunt**.',
            '**↑ V/Q** (vascular obstruction): alveolar gas approaches **inspired air** (P_AO₂ ≈ 150, P_ACO₂ ≈ 0). The extreme, **V/Q = ∞**, is **alveolar dead space**.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Effect of V/Q on alveolar gas: airway obstruction (V/Q → 0) drives alveolar gas toward mixed venous values (shunt); vascular obstruction (V/Q → ∞) drives it toward inspired air (dead space).', identify: ['V/Q = 0 (shunt): PO₂ 40, PCO₂ 45', 'Normal: PO₂ 100, PCO₂ 40', 'V/Q = ∞ (dead space): PO₂ 150, PCO₂ 0'] },
        { type: 'slide', n: 28, caption: 'O₂–CO₂ diagram: every alveolus lies on the V/Q line between mixed venous (shunt, V/Q = 0) and inspired gas (dead space, V/Q = ∞).', identify: ['Shunt point', 'Normal point (100/40)', 'Dead space point (150/0)', 'Increasing V/Q direction'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Local feedback that keeps V/Q matched',
          text: '**Low V/Q unit**: P_AO₂ falls → **vessels constrict** (HPV) → Q ↓; P_ACO₂ rises → **bronchioles dilate** → V ↑. **High V/Q unit**: P_ACO₂ falls → **bronchioles constrict** → V ↓ (directs air to perfused units); P_AO₂ rises → vessels dilate. Vessels respond mainly to **O₂**, airways mainly to **CO₂**, and the two always act to restore V/Q toward normal. Mismatch becomes clinically apparent when disease overwhelms these local controls.',
        },
        { type: 'slide', n: 40, caption: 'Decreased V/Q (airway obstruction): low local P_AO₂ constricts arterioles (less flow) and high P_ACO₂ dilates bronchioles (more airflow), shifting V/Q back toward normal.', identify: ['Airway obstruction', '↓ P_AO₂ → vasoconstriction', '↑ P_ACO₂ → bronchodilation'] },
        { type: 'slide', n: 41, caption: 'Increased V/Q (vascular obstruction): low local P_ACO₂ constricts bronchioles (less airflow) and high P_AO₂ dilates arterioles, shifting V/Q back toward normal.', identify: ['Vascular obstruction', '↓ P_ACO₂ → bronchoconstriction', '↑ P_AO₂ → vasodilation'] },
      ],
    },
    {
      id: 'hypoxemia',
      title: 'Causes of hypoxemia: V/Q mismatch, shunt and dead space',
      nodes: [
        { type: 'slide', n: 43, caption: 'Causes of hypoxemia with PaO₂ and A–a gradient: high altitude and hypoventilation (normal gradient); diffusion defect, V/Q defect and right-to-left shunt (increased gradient).', identify: ['High altitude', 'Hypoventilation', 'Diffusion defect', 'V/Q defect', 'Right-to-left shunt', 'A–a gradient'] },
        {
          type: 'table',
          title: 'The 5 causes of hypoxemia',
          head: ['Cause', 'PaO₂', 'PaCO₂', '**A–a gradient**', 'Response to 100% O₂', 'Examples'],
          rows: [
            ['**↓ PiO₂**', '↓', '↓ (hyperventilation)', '**Normal**', 'Corrects', 'High altitude'],
            ['**Hypoventilation**', '↓', '**↑**', '**Normal**', 'Corrects', 'Opioid/benzodiazepine overdose, neuromuscular disease, obesity hypoventilation'],
            ['**Diffusion limitation**', '↓ (esp. exercise)', 'Normal/↓', '**↑**', 'Corrects', 'ILD/fibrosis, emphysema (↓ surface area)'],
            ['**V/Q mismatch**', '↓', 'Normal/↓ (usually)', '**↑**', '**Corrects**', 'COPD, asthma, pneumonia (partial), **PE**'],
            ['**Shunt** (V/Q = 0)', '↓↓', 'Normal/↓ (usually)', '**↑**', '**Poor**; refractory', 'Atelectasis, lobar pneumonia, ARDS, pulmonary edema, AVM, intracardiac R→L'],
          ],
          caption: 'A–a gradient = P_AO₂ − PaO₂, with P_AO₂ = FiO₂(P_atm − 47) − PaCO₂/0.8 = 150 − PaCO₂/0.8 on room air at sea level.',
          beyondLecture: true,
        },
        { type: 'slide', n: 44, caption: 'Extremes of V/Q mismatch: airway obstruction (V/Q = 0, shunt; end-capillary blood stays at venous values) vs vascular obstruction (V/Q = ∞, dead space; alveolar gas equals inspired air).', identify: ['Airway obstruction: shunt', 'Normal unit', 'Vascular obstruction: dead space'] },
        { type: 'slide', n: 45, caption: 'Shunt: half the blood passes an unventilated unit (PO₂ 40, SO₂ 0.75) and mixes with blood from the normal unit (PO₂ 100, SO₂ ≈ 1.0), giving arterial SO₂ ≈ 0.875 and PO₂ ≈ 58 mm Hg.', identify: ['Normal unit', 'Shunted unit', 'Mixed arterial blood', 'Venous admixture'] },
        { type: 'slide', n: 46, caption: 'Breathing 100% O₂ raises PO₂ in the ventilated unit to ~650 mm Hg but adds little O₂ content because Hb is already saturated; the shunted blood never sees the O₂, so arterial PO₂ only reaches ~59 mm Hg.', identify: ['Ventilated unit at FiO₂ 1.0', 'Shunted unit unchanged', 'Refractory hypoxemia'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why shunt hypoxemia is refractory to O₂ and V/Q mismatch is not',
          text: 'Blood leaving normal alveoli is already **~97–98% saturated**. Raising its PO₂ to 600 mm Hg adds only a little **dissolved O₂** (0.003 mL/dL per mm Hg). The **shunted blood** passes alveoli that receive **no ventilation**, so extra FiO₂ never reaches it; mixing still drags arterial content down. In **low-V/Q units**, by contrast, some fresh gas arrives, and raising FiO₂ raises P_AO₂ in those units enough to saturate their blood. **Rule of thumb**: a shunt > ~30% of CO gives hypoxemia that barely moves on 100% O₂.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture claim: shunt causes hypercapnia',
          text: 'In principle, shunted blood carries venous PCO₂ into the arteries. In practice, **PaCO₂ is usually normal or low** in shunt and in V/Q mismatch. **Central chemoreceptors** detect any rise in PaCO₂ and increase ventilation of the healthy units. Because the **CO₂ dissociation curve is nearly linear**, the well-ventilated units can unload extra CO₂ and compensate, which they cannot do for O₂ (Hb is already saturated). Hypoxemia also stimulates hyperventilation, so patients with pneumonia, PE or atelectasis are typically **hypoxemic with a normal or low PaCO₂** (respiratory alkalosis). **Hypercapnia** points to **hypoventilation** or severe V/Q mismatch with fatigue (end-stage COPD, an exhausted asthmatic, whose "normal" PaCO₂ is an ominous sign).',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Dead space recap',
          items: [
            '**Physiologic dead space = anatomic + alveolar** dead space. Alveolar dead space comes from **high-V/Q** and unperfused (V/Q = ∞) units.',
            '**Bohr equation**: V_D/V_T = (PaCO₂ − P_ECO₂)/PaCO₂. Normal ~0.3; rises with PE, emphysema and Zone 1 conditions.',
            '**PE hypoxemia is mainly from V/Q mismatch**, not dead space itself. Blood diverted from the embolized region **overperfuses** the rest of the lung (low V/Q there), plus atelectasis and sometimes shunt (e.g., through a PFO). **Classic PE ABG**: hypoxemia, **↑ A–a gradient**, **respiratory alkalosis** (hyperventilation).',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Lecture summary: common causes',
          head: ['V/Q mismatch (O₂-responsive)', 'Shunt (O₂-refractory)'],
          rows: [
            ['COPD', 'Atelectasis'],
            ['Asthma', 'Pneumonia (consolidated lobe)'],
            ['Pulmonary embolism', 'Pulmonary edema / ARDS'],
          ],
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
          title: 'Improving V/Q with OMT and positioning (beyond lecture)',
          items: [
            '**Rib raising (T1–T6)** and **thoracic inlet / diaphragm** release improve chest wall excursion and lymphatic drainage. They help **atelectasis and pneumonia** (shunt physiology) mainly by improving ventilation of dependent units; studies of OMT in elderly pneumonia (MOPSE) showed shorter hospital stay in some subgroups.',
            '**Positioning**: in **unilateral lung disease**, lay the patient with the **good lung down** ("down with the good lung"). Gravity sends more perfusion to the dependent, well-ventilated lung → better V/Q. **Prone positioning in ARDS** recruits dorsal units and improves oxygenation.',
            '**Contraindications**: avoid lymphatic pumps with **acute PE**/DVT risk, rib fractures and unstable patients. **Do not** perform pedal pump on a patient with a fresh DVT.',
            'Pulmonary hypertension and cor pulmonale: right heart venous congestion is addressed with lymphatic techniques **only** after the cardiopulmonary status is stable.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Typical mean pulmonary arterial pressure at rest is approximately:',
      choices: [
        { text: '5 mm Hg', why: 'That is LA pressure.' },
        { text: '15 mm Hg', why: 'Correct.' },
        { text: '40 mm Hg', why: 'Pulmonary hypertension.' },
        { text: '93 mm Hg', why: 'Systemic MAP.' },
        { text: '120 mm Hg', why: 'Systemic systolic.' },
      ],
      answer: 1,
      explanation: 'PA ≈ 25/8, mean ~15 mm Hg.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The bronchial veins draining into the pulmonary veins produce:',
      choices: [
        { text: 'A normal left-to-right shunt', why: 'Direction wrong.' },
        { text: 'A normal anatomic right-to-left shunt that slightly lowers PaO₂', why: 'Correct.' },
        { text: 'Alveolar dead space', why: 'No.' },
        { text: 'Pulmonary hypertension', why: 'No.' },
        { text: 'A diffusion limitation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Deoxygenated bronchial blood joins oxygenated pulmonary venous blood (PO₂ 104 → ~100).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'When cardiac output rises during exercise, PVR:',
      choices: [
        { text: 'Rises sharply', why: 'No.' },
        { text: 'Falls because of recruitment and distension of pulmonary capillaries', why: 'Correct.' },
        { text: 'Stays constant', why: 'No.' },
        { text: 'Falls because of hypoxic vasodilation', why: 'Hypoxia constricts in the lung.' },
        { text: 'Rises because of sympathetic vasoconstriction', why: 'Minor.' },
      ],
      answer: 1,
      explanation: 'Keeps PA pressure from rising much.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Pulmonary vascular resistance is lowest at:',
      choices: [
        { text: 'Residual volume', why: 'Extra-alveolar vessels narrow.' },
        { text: 'Functional residual capacity', why: 'Correct.' },
        { text: 'Total lung capacity', why: 'Alveolar vessels compressed.' },
        { text: 'Any volume equally', why: 'No.' },
        { text: 'Halfway between FRC and RV', why: 'No.' },
      ],
      answer: 1,
      explanation: 'U-shaped curve with its minimum at FRC.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Hypoxia causes which response in pulmonary vs systemic arterioles?',
      choices: [
        { text: 'Pulmonary dilation; systemic constriction', why: 'Reversed.' },
        { text: 'Pulmonary constriction; systemic dilation', why: 'Correct.' },
        { text: 'Both dilate', why: 'No.' },
        { text: 'Both constrict', why: 'No.' },
        { text: 'No effect on pulmonary vessels', why: 'HPV is strong.' },
      ],
      answer: 1,
      explanation: 'HPV diverts blood from poorly ventilated alveoli.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'In West zone 2, blood flow is determined by:',
      choices: [
        { text: 'Pa − Pv', why: 'Zone 3.' },
        { text: 'Pa − P_A', why: 'Correct. Waterfall effect.' },
        { text: 'P_A − Pv', why: 'No.' },
        { text: 'Pv alone', why: 'No.' },
        { text: 'Flow is zero', why: 'Zone 1.' },
      ],
      answer: 1,
      explanation: 'Venous pressure is below alveolar pressure and does not affect flow.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f7',
      stem: 'Which condition converts lung regions to West zone 1?',
      choices: [
        { text: 'Exercise', why: 'Recruits apical flow.' },
        { text: 'Hemorrhage with low pulmonary arterial pressure', why: 'Correct.' },
        { text: 'Supine position', why: 'Makes most of the lung Zone 3.' },
        { text: 'Left heart failure', why: 'Raises Pv.' },
        { text: 'Hypoventilation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Zone 1 needs P_A > Pa: ↓ Pa (hemorrhage) or ↑ P_A (PEEP).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f8',
      stem: 'In the upright lung, the V/Q ratio is highest at:',
      choices: [
        { text: 'The base', why: 'Lowest V/Q.' },
        { text: 'The apex', why: 'Correct. ~3.' },
        { text: 'The hilum', why: 'No.' },
        { text: 'Uniform throughout', why: 'No.' },
        { text: 'The middle lobe only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Perfusion falls off with height more steeply than ventilation.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Compared with the base, the apex of the upright lung has:',
      choices: [
        { text: 'Higher P_AO₂ and lower P_ACO₂', why: 'Correct.' },
        { text: 'Lower P_AO₂ and higher P_ACO₂', why: 'Reversed.' },
        { text: 'More blood flow', why: 'Less.' },
        { text: 'More ventilation', why: 'Less.' },
        { text: 'Lower V/Q', why: 'Higher.' },
      ],
      answer: 0,
      explanation: 'High V/Q moves alveolar gas toward inspired air.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A lung unit with V/Q = 0 has end-capillary gas tensions equal to:',
      choices: [
        { text: 'Inspired air', why: 'V/Q = ∞.' },
        { text: 'Mixed venous blood', why: 'Correct.' },
        { text: 'Normal arterial blood', why: 'No.' },
        { text: 'Expired air', why: 'No.' },
        { text: 'Zero', why: 'No.' },
      ],
      answer: 1,
      explanation: 'No ventilation → no gas exchange → shunt.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which cause of hypoxemia has a normal A–a gradient?',
      choices: [
        { text: 'Pulmonary embolism', why: '↑ A–a.' },
        { text: 'Pneumonia', why: '↑ A–a.' },
        { text: 'Opioid-induced hypoventilation', why: 'Correct.' },
        { text: 'Pulmonary fibrosis', why: '↑ A–a.' },
        { text: 'Intracardiac right-to-left shunt', why: '↑ A–a.' },
      ],
      answer: 2,
      explanation: 'Normal-gradient causes: hypoventilation and low PiO₂.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f12',
      stem: 'Which hypoxemia responds least to 100% oxygen?',
      choices: [
        { text: 'V/Q mismatch from asthma', why: 'Corrects.' },
        { text: 'Hypoventilation', why: 'Corrects.' },
        { text: 'High altitude', why: 'Corrects.' },
        { text: 'Large right-to-left shunt', why: 'Correct.' },
        { text: 'Mild diffusion limitation', why: 'Corrects.' },
      ],
      answer: 3,
      explanation: 'Shunted blood never contacts the enriched alveolar gas.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 34-year-old woman 5 days postpartum has sudden pleuritic chest pain and dyspnea. HR 118, RR 28, SpO₂ 89% on room air. ABG: pH 7.49, PaCO₂ 30, PaO₂ 62. Her hypoxemia is mainly due to:',
      choices: [
        { text: 'V/Q mismatch: blood diverted from embolized regions overperfuses the remaining lung', why: 'Correct. Classic PE.' },
        { text: 'Hypoventilation', why: 'PaCO₂ is low.' },
        { text: 'Pure dead space, which directly lowers PaO₂', why: 'Dead space alone raises PaCO₂ rather than causing hypoxemia.' },
        { text: 'Low inspired O₂', why: 'No.' },
        { text: 'Diffusion limitation', why: 'Not primary.' },
      ],
      answer: 0,
      explanation: 'PE ABG: hypoxemia, ↑ A–a gradient, respiratory alkalosis.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 60-year-old man with right lower lobe consolidation has PaO₂ 55 mm Hg on room air that rises only to 70 mm Hg on 100% O₂ by non-rebreather. PaCO₂ 33. What best explains the poor response?',
      choices: [
        { text: 'Intrapulmonary shunt: blood perfuses consolidated, unventilated alveoli', why: 'Correct.' },
        { text: 'Hypoventilation', why: 'PaCO₂ low; would correct.' },
        { text: 'Diffusion limitation', why: 'Would correct with O₂.' },
        { text: 'Dead space', why: 'No.' },
        { text: 'Low PiO₂', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Refractory hypoxemia = shunt. Low PaCO₂ reflects chemoreceptor-driven compensation.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 23-year-old found unresponsive after heroin use has RR 6. ABG on room air: PaCO₂ 70, PaO₂ 58. Calculate the A–a gradient and identify the mechanism (sea level, RQ 0.8).',
      choices: [
        { text: 'A–a ≈ 5 mm Hg; hypoventilation', why: 'Correct. P_AO₂ = 150 − 70/0.8 = 62.5; 62.5 − 58 ≈ 5.' },
        { text: 'A–a ≈ 40 mm Hg; shunt', why: 'Miscalculated.' },
        { text: 'A–a ≈ 92 mm Hg; V/Q mismatch', why: 'Used 150 − 58.' },
        { text: 'A–a ≈ 5 mm Hg; diffusion limit', why: 'Diffusion limitation raises the gradient.' },
        { text: 'Cannot be calculated without FiO₂', why: 'Room air: 0.21.' },
      ],
      answer: 0,
      explanation: 'Normal gradient with high PaCO₂ = pure hypoventilation. Give naloxone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 66-year-old with severe COPD (PaO₂ 50 at rest) develops JVD, hepatomegaly, peripheral edema and a loud P₂. Echo shows RV hypertrophy. The primary mechanism of his pulmonary hypertension is:',
      choices: [
        { text: 'Chronic global alveolar hypoxia causing hypoxic pulmonary vasoconstriction and vascular remodeling', why: 'Correct. Group 3 PH → cor pulmonale.' },
        { text: 'Left heart failure', why: 'Group 2; not this history.' },
        { text: 'Recurrent pulmonary emboli', why: 'Group 4.' },
        { text: 'Decreased cardiac output lowering PVR', why: 'No.' },
        { text: 'Increased bronchial blood flow', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Long-term O₂ therapy improves survival in part by reducing HPV.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 25-year-old trauma patient loses 2 L of blood. Pulmonary arterial pressure falls. On mechanical ventilation with PEEP 12, end-tidal CO₂ drops markedly relative to PaCO₂. Why?',
      choices: [
        { text: 'Low Pa plus raised P_A creates West zone 1 (ventilated, unperfused) → ↑ alveolar dead space', why: 'Correct.' },
        { text: 'A new shunt', why: 'Would not widen the PaCO₂–ETCO₂ gap this way.' },
        { text: 'Hypoventilation', why: 'No.' },
        { text: 'Increased diffusion capacity', why: 'No.' },
        { text: 'Atelectasis', why: 'Shunt.' },
      ],
      answer: 0,
      explanation: 'Zone 1 needs P_A > Pa: hypovolemia and PEEP both favor it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 30-year-old man’s chest X-ray shows a right upper lobe cavitary lesion; sputum shows acid-fast bacilli. He was exposed years ago. Why does reactivation favor this location?',
      choices: [
        { text: 'The apex has the highest V/Q and highest alveolar PO₂, favoring the aerobic organism', why: 'Correct.' },
        { text: 'The apex has the most blood flow', why: 'Least.' },
        { text: 'The apex has the lowest V/Q', why: 'Highest.' },
        { text: 'Gravity carries bacilli to the apex', why: 'No.' },
        { text: 'The apex has the most surfactant', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Mycobacterium tuberculosis is an obligate aerobe; poor apical lymph flow also contributes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 72-year-old woman with left lower lobe pneumonia is hypoxemic (SpO₂ 88%). In which position will her oxygenation improve most?',
      choices: [
        { text: 'Right side down (good lung dependent)', why: 'Correct. Gravity directs perfusion to the healthy lung.' },
        { text: 'Left side down', why: 'Perfuses the consolidated lung → more shunt.' },
        { text: 'Trendelenburg', why: 'No benefit; worsens diaphragm mechanics.' },
        { text: 'Supine flat', why: 'Less favorable.' },
        { text: 'Position does not affect V/Q', why: 'It does.' },
      ],
      answer: 0,
      explanation: '"Down with the good lung."',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'An 82-year-old nursing home resident with pneumonia, no rib fractures and stable vitals has restricted rib excursion and tissue texture changes from T2–T6. Which OMT is most appropriate as an adjunct to antibiotics?',
      choices: [
        { text: 'Rib raising followed by thoracic inlet release, diaphragm redoming and lymphatic pump', why: 'Correct.' },
        { text: 'HVLA thrust to the thoracic spine in a frail osteoporotic patient', why: 'Risk of fracture.' },
        { text: 'Pedal pump only, without addressing the thoracic inlet first', why: 'Open the inlet first.' },
        { text: 'Sacral rocking', why: 'Not targeted.' },
        { text: 'No OMT; pneumonia is a contraindication', why: 'Not a contraindication in a stable patient.' },
      ],
      answer: 0,
      explanation: 'Improves rib motion and lymphatic return; sequence: inlet → diaphragm → pump.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
