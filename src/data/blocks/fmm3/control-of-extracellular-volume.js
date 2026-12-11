// Source: FMM3/Physiology_export (1).zip › L#35 -Control of extracellular volume.pptx — Robert A. Johnson, PhD (38 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const pnSvg = `
<svg viewBox="0 0 680 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pressure natriuresis curves: sodium excretion (times normal) versus mean arterial pressure. The normal chronic curve is steep and crosses the normal-intake line at about 100 mm Hg; that crossing is the long-term set point for arterial pressure. A right-shifted curve (sympathetic activation, high angiotensin II, aldosterone, nephron loss, obesity) needs a higher pressure to excrete the same intake, so pressure settles higher (hypertension). A left-shifted curve (ANP, suppressed angiotensin II) excretes the intake at a lower pressure. With a steep normal curve, raising salt intake fourfold barely changes pressure; with a flattened salt-sensitive curve, the same intake raises pressure considerably.">
<style>.pn-t{fill:var(--ink);font-size:13px;font-weight:700}.pn-h{fill:var(--ink);font-size:11px;font-weight:700}.pn-v{fill:var(--ink);font-size:10.5px}.pn-s{fill:var(--muted);font-size:10px}</style>
<text class="pn-t" x="340" y="18" text-anchor="middle">Pressure natriuresis: the long-term set point for arterial pressure</text>
<line x1="70" y1="290" x2="450" y2="290" stroke="var(--ink)"/><line x1="70" y1="290" x2="70" y2="50" stroke="var(--ink)"/>
<text class="pn-s" x="70.0" y="305" text-anchor="middle">50</text>
<text class="pn-s" x="133.3" y="305" text-anchor="middle">75</text>
<text class="pn-s" x="196.7" y="305" text-anchor="middle">100</text>
<text class="pn-s" x="260.0" y="305" text-anchor="middle">125</text>
<text class="pn-s" x="323.3" y="305" text-anchor="middle">150</text>
<text class="pn-s" x="386.7" y="305" text-anchor="middle">175</text>
<text class="pn-s" x="450.0" y="305" text-anchor="middle">200</text>
<text class="pn-s" x="64" y="294.0" text-anchor="end">0</text>
<text class="pn-s" x="64" y="254.0" text-anchor="end">1</text>
<text class="pn-s" x="64" y="214.0" text-anchor="end">2</text>
<text class="pn-s" x="64" y="174.0" text-anchor="end">3</text>
<text class="pn-s" x="64" y="134.0" text-anchor="end">4</text>
<text class="pn-s" x="64" y="94.0" text-anchor="end">5</text>
<text class="pn-s" x="64" y="54.0" text-anchor="end">6</text>
<text class="pn-v" x="260.0" y="322" text-anchor="middle">Mean arterial pressure (mm Hg)</text>
<text class="pn-v" x="22" y="170.0" text-anchor="middle" style="writing-mode:vertical-rl">Na⁺ excretion (× normal)</text>
<polyline points="70.0,289.8 75.1,289.8 80.1,289.8 85.2,289.7 90.3,289.6 95.3,289.5 100.4,289.4 105.5,289.3 110.5,289.1 115.6,288.9 120.7,288.6 125.7,288.2 130.8,287.8 135.9,287.2 140.9,286.5 146.0,285.7 151.1,284.6 156.1,283.2 161.2,281.6 166.3,279.5 171.3,276.8 176.4,273.6 181.5,269.5 186.5,264.4 191.6,258.0 196.7,250.0 201.7,240.0 206.8,227.6 211.9,212.1 216.9,192.7 222.0,168.5 227.1,138.3 232.1,100.5 237.2,53.3" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<polyline points="70.0,290.0 75.1,290.0 80.1,290.0 85.2,290.0 90.3,290.0 95.3,290.0 100.4,290.0 105.5,290.0 110.5,289.9 115.6,289.9 120.7,289.9 125.7,289.9 130.8,289.9 135.9,289.8 140.9,289.8 146.0,289.7 151.1,289.7 156.1,289.6 161.2,289.5 166.3,289.3 171.3,289.2 176.4,289.0 181.5,288.7 186.5,288.4 191.6,288.0 196.7,287.5 201.7,286.9 206.8,286.1 211.9,285.2 216.9,284.0 222.0,282.4 227.1,280.6 232.1,278.2 237.2,275.3 242.3,271.6 247.3,267.0 252.4,261.3 257.5,254.2 262.5,245.3 267.6,234.2 272.7,220.3 277.7,202.9 282.8,181.3 287.9,154.2 292.9,120.4 298.0,78.2" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<polyline points="70.0,289.2 75.1,289.0 80.1,288.7 85.2,288.4 90.3,288.0 95.3,287.5 100.4,286.9 105.5,286.1 110.5,285.2 115.6,284.0 120.7,282.4 125.7,280.6 130.8,278.2 135.9,275.3 140.9,271.6 146.0,267.0 151.1,261.3 156.1,254.2 161.2,245.3 166.3,234.2 171.3,220.3 176.4,202.9 181.5,181.3 186.5,154.2 191.6,120.4 196.7,78.2" fill="none" stroke="var(--c3)" stroke-width="2.6"/>
<polyline points="70.0,281.6 75.1,281.1 80.1,280.5 85.2,279.9 90.3,279.2 95.3,278.5 100.4,277.8 105.5,277.0 110.5,276.2 115.6,275.3 120.7,274.3 125.7,273.3 130.8,272.3 135.9,271.1 140.9,269.9 146.0,268.6 151.1,267.2 156.1,265.7 161.2,264.2 166.3,262.5 171.3,260.7 176.4,258.8 181.5,256.8 186.5,254.7 191.6,252.4 196.7,250.0 201.7,247.4 206.8,244.7 211.9,241.8 216.9,238.6 222.0,235.3 227.1,231.8 232.1,228.0 237.2,224.1 242.3,219.8 247.3,215.3 252.4,210.5 257.5,205.3 262.5,199.9 267.6,194.0 272.7,187.9 277.7,181.3 282.8,174.3 287.9,166.8 292.9,158.8 298.0,150.4 303.1,141.4 308.1,131.8 313.2,121.6 318.3,110.7 323.3,99.2 328.4,86.9 333.5,73.8 338.5,59.8 343.6,45.0" fill="none" stroke="var(--c5)" stroke-width="2.6" stroke-dasharray="6 4"/>
<line x1="70" y1="250.0" x2="450" y2="250.0" stroke="var(--muted)" stroke-dasharray="3 4"/>
<text class="pn-s" x="446" y="245.0" text-anchor="end">normal intake</text>
<line x1="70" y1="130.0" x2="450" y2="130.0" stroke="var(--muted)" stroke-dasharray="3 4"/>
<text class="pn-s" x="446" y="125.0" text-anchor="end">4× intake</text>
<circle cx="196.7" cy="250.0" r="5" fill="var(--c2)"/>
<circle cx="260.0" cy="250.0" r="5" fill="var(--c1)"/>
<circle cx="158.7" cy="250.0" r="5" fill="var(--c3)"/>
<line x1="472" y1="52" x2="494" y2="52" stroke="var(--c2)" stroke-width="3"/>
<text class="pn-h" x="500" y="56" text-anchor="start">Normal (steep)</text>
<text class="pn-s" x="500" y="70" text-anchor="start">set point ~100 mm Hg</text>
<line x1="472" y1="90" x2="494" y2="90" stroke="var(--c1)" stroke-width="3"/>
<text class="pn-h" x="500" y="94" text-anchor="start">Right shift → retain Na⁺</text>
<text class="pn-s" x="500" y="108" text-anchor="start">SNS, Ang II, aldosterone,</text>
<text class="pn-s" x="500" y="122" text-anchor="start">nephron loss, obesity</text>
<line x1="472" y1="136" x2="494" y2="136" stroke="var(--c3)" stroke-width="3"/>
<text class="pn-h" x="500" y="140" text-anchor="start">Left shift → lose Na⁺</text>
<text class="pn-s" x="500" y="154" text-anchor="start">ANP, ↓ Ang II</text>
<line x1="472" y1="174" x2="494" y2="174" stroke="var(--c5)" stroke-width="3" stroke-dasharray="6 4"/>
<text class="pn-h" x="500" y="178" text-anchor="start">Flattened (salt-sensitive)</text>
<text class="pn-s" x="500" y="192" text-anchor="start">BP rises with salt intake</text>
<rect x="466" y="236" width="200" height="66" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="pn-v" x="474" y="254" text-anchor="start">Long-term BP sits where the</text>
<text class="pn-v" x="474" y="268" text-anchor="start">curve crosses intake. Only a</text>
<text class="pn-v" x="474" y="282" text-anchor="start">curve shift changes it for good</text>
<text class="pn-s" x="474" y="296" text-anchor="start">(Guyton: "renal regulation is king")</text>
</svg>
`

export default {
  summary: [
    '**Effective circulating volume (ECV)** is the part of the ECF in the arterial system that is actually **perfusing tissues**. It depends on **Na⁺ content** ("where goes the salt, so goes the water"), cardiac output, vascular capacity and capillary permeability. The kidney regulates **total Na⁺**, and that sets ECF volume.',
    '**Pressure natriuresis/diuresis**: a rise in renal perfusion pressure increases Na⁺ and water excretion. It is **intrinsic to the kidney** (no nerves or hormones needed) and **exceptionally sensitive**. Where the curve crosses Na⁺ intake sets the **long-term arterial pressure**, which is why Guyton called renal regulation "king".',
    'The curve is shifted **acutely** by the **SNS, Ang II, ADH and ANP**. It is shifted **chronically** by changes in renal protein synthesis (**aldosterone** remodeling), **obesity**, and **nephron loss**. **Right shift** = Na⁺ and water retained at a higher pressure (hypertension). **Left shift** = excreted at a lower pressure.',
    '**Low-pressure baroreceptors** (right atrium, pulmonary vessels) respond to stretch by **inhibiting RVLM sympathetic outflow to the kidney**: less renin, more Na⁺ and water excretion. The kidney’s reflex control is **purely sympathetic**; it has **no parasympathetic innervation**.',
    '**Heart failure**: low effective arterial volume activates the **SNS and RAAS** → Na⁺ and water retention plus renal remodeling. **Nephron loss** shifts the curve right and, beyond about **75% loss**, limits maximal Na⁺ excretion.',
  ],
  sections: [
    {
      id: 'ecv',
      title: 'Effective circulating volume',
      nodes: [
        {
          type: 'list',
          items: [
            '**Effective circulating volume:** the portion of ECF in the vascular system that is **effectively perfusing tissues**. The slide calls it "essentially the blood volume", dependent on vascular space, cardiac output and capillary permeability.',
            'Blood volume depends on **both water AND sodium**: "where goes the salt, so goes the water!"',
            '**Too much volume** raises capillary hydrostatic pressure and pushes fluid into the interstitium → **edema** (peripheral or pulmonary).',
            '**Too little volume** impairs delivery of nutrients and removal of wastes. It can be **deadly**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'ECV is not the same as blood volume',
          text: 'The slide’s "essentially the blood volume" works in health. The distinction matters clinically. In **heart failure, cirrhosis and nephrotic syndrome**, **total ECF and even blood volume are increased** (the patient is edematous), yet the **effective arterial volume is low**: low cardiac output, splanchnic vasodilation, or low oncotic pressure. The kidney senses the low *effective* volume and keeps **retaining Na⁺**. Hence the paradox of **edema plus avid Na⁺ retention (urine Na⁺ < 20 mEq/L, FENa < 1%)**.',
        },
        { type: 'slide', n: 5, caption: 'Blood volume vs extracellular fluid volume: above the normal value, extra ECF goes increasingly to the interstitium (edema); too little blood volume can be fatal.', identify: ['Normal value', 'Edema region', 'Death region'] },
        {
          type: 'list',
          ordered: true,
          title: 'How an intake change corrects itself (slide 7)',
          items: [
            'Increased fluid (and Na⁺) intake → transient accumulation of fluid.',
            'If intake exceeds urine output, fluid builds up in the blood and interstitium → **parallel rises in blood volume and ECF volume**.',
            'Blood volume sets **mean circulatory filling pressure** and **preload**.',
            'Preload influences **cardiac output**.',
            'Cardiac output is a major determinant of **arterial pressure**.',
            'Higher arterial pressure increases urine output via **pressure natriuresis/diuresis**, an exceptionally sensitive response.',
            'Excretion rises until it matches intake, and **balance is restored**. Fluid loss runs the same loop in reverse.',
          ],
        },
        { type: 'slide', n: 7, caption: 'The volume–pressure feedback loop: intake → blood and ECF volume → filling pressure → cardiac output → arterial pressure → pressure natriuresis → output.', identify: ['Fluid intake', 'Blood volume', 'Cardiac output', 'Arterial pressure', 'Renal output'] },
        { type: 'slide', n: 8, caption: 'Human diagram for circulation regulation: arterial pressure controls renal function, and renal function controls arterial pressure; pressure natriuresis is the central feature.', identify: ['Arterial pressure', 'Renal output curve', 'ECF volume', 'Cardiac output'] },
      ],
    },
    {
      id: 'pressure-natriuresis',
      title: 'Pressure natriuresis and diuresis',
      nodes: [
        {
          type: 'list',
          items: [
            '**Pressure diuresis:** the kidney increases **water** excretion when perfusion (arterial) pressure rises.',
            '**Pressure natriuresis:** the kidney increases **sodium** excretion when perfusion pressure rises.',
            'Both are **intrinsic to the kidney**. They do **not require renal nerves or circulating factors**.',
            'The response is **exceptionally sensitive** and has a **set point**. **Acute shifts** come from rapidly changing influences (SNS, RAAS). **Chronic shifts** come from changes in **renal protein synthesis**, and these are the **long-term** mechanism that sets baseline renal excretion.',
          ],
        },
        { type: 'svg', title: 'Pressure natriuresis curves', svg: pnSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the kidney "feels" pressure',
          text: 'A rise in renal perfusion pressure is only partly blocked by autoregulation. It reaches the **medulla and peritubular capillaries**, where flow is poorly autoregulated. **Renal interstitial hydrostatic pressure** rises, which **reduces proximal Na⁺ reabsorption**: transporters such as NHE3 are pulled off the apical membrane, and backleak through the tight junctions increases. Local **NO and prostaglandins** add to this. Ang II is suppressed at the same time. The result: more Na⁺ and water excreted at the higher pressure (beyond lecture: the mechanisms).',
        },
        { type: 'slide', n: 11, caption: 'Pressure diuresis/natriuresis: Na⁺ and water excretion rise steeply with arterial pressure, an intrinsic renal response.', identify: ['Normal operating point', 'Steep rise above ~100 mm Hg'] },
        { type: 'slide', n: 12, caption: 'Pure (chronic) pressure natriuresis is nearly vertical: a set point. Acute curves are flatter because extrinsic factors (SNS, RAAS) shift them.', identify: ['Chronic curve (set point)', 'Acute curve', 'Equilibrium point'] },
        {
          type: 'list',
          title: 'Two ways to change arterial pressure (slide 13)',
          items: [
            '**A. Shift the set point** of Na⁺/water balance to a higher or lower pressure. This is **persistent** and involves **protein synthesis**.',
            '**B. Change the intake** of Na⁺ and water. This is **acute and transient** if the curve is steep.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Arterial pressure changes either by shifting the renal function curve (persistent) or by changing intake (transient on a steep curve).', identify: ['Shifted curve (A)', 'Increased intake (B)', 'New equilibrium'] },
        { type: 'slide', n: 14, caption: 'Feedback gain of pressure-control systems over time: baroreceptor and chemoreceptor reflexes act in seconds to minutes; the renal volume mechanism is slow but has effectively infinite gain over days. Aldosterone effects rise in parallel.', identify: ['CNS ischemic response', 'Baroreceptors', 'Renin–angiotensin', 'Aldosterone', 'Renal volume mechanism'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Salt sensitivity',
          text: 'In **salt-sensitive** people (older adults, Black patients on average, CKD, diabetes, obesity, low-renin hypertension), the chronic curve is **flatter**. Each added gram of salt raises BP more. That is why **Na⁺ restriction**, **thiazides** and **MR antagonists** work well in these groups, and why **resistant hypertension** often responds to **spironolactone** (beyond lecture).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sns',
      title: 'Modifiers I: sympathetic nervous system and low-pressure receptors',
      nodes: [
        { type: 'slide', n: 18, caption: 'Elevated sympathetic activity right-shifts the pressure–natriuresis curve, promoting Na⁺ and water retention.', identify: ['Normal curve', 'Elevated SNS curve (right-shifted)'] },
        {
          type: 'list',
          items: [
            'Falls in arterial pressure trigger a **sympathetic reflex** via **low-pressure sensors** in the **right atrium** and **pulmonary vessels**.',
            '**Reflex control of the kidney is a SYMPATHETIC event**: the kidney has **no parasympathetic innervation**.',
            'Pathway: afferents → **NTS** (nucleus tractus solitarius) → **CVLM** (caudal ventrolateral medulla) → **RVLM** (rostral ventrolateral medulla), which drives sympathetic discharge.',
            'The classic carotid/aortic arch (high-pressure) baroreflex has a parasympathetic limb to the heart. It is **not the same reflex arc**.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Low-pressure baroreceptor pathway: atrial/pulmonary afferents → NTS → CVLM → RVLM → sympathetic outflow to the heart, vessels and kidney.', identify: ['Low-pressure receptors', 'NTS', 'CVLM', 'RVLM', 'Sympathetic outflow to kidney'] },
        {
          type: 'table',
          title: 'Effects of activating low-pressure (volume) receptors by stretch',
          head: ['Effect', 'Lecture’s certainty'],
          rows: [
            ['Afferents **inhibit** RVLM-mediated sympathetic discharge to the kidney', 'Established'],
            ['**Suppress β1-mediated renin release**', 'Established'],
            ['↑ GFR, ↑ renal blood flow', '"In theory"'],
            ['↓ Na⁺ and water reabsorption → **natriuresis and diuresis**', '"**ABSOLUTELY**"'],
            ['Most effective in the **first hours to days**', 'Adapts thereafter'],
            ['Failure of low-pressure sensors may promote mild chronic hypertension (via the RVLM)', 'Suggested'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Low-pressure sensors and sympathetic outflow: atrial and pulmonary stretch inhibits renal sympathetic discharge and renin, promoting Na⁺ and water excretion.', identify: ['Atrial/pulmonary stretch', 'Inhibited renal sympathetic outflow', 'Suppressed renin', 'Natriuresis'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Atrial stretch triggers three natriuretic signals at once',
          text: 'Stretching the atria (volume expansion, recumbency, **head-out water immersion**) does three things. It **cuts renal sympathetic outflow** (slides 19–20). It releases **ANP**. And it **suppresses ADH** through vagal afferents to the hypothalamus (the **Henry–Gauer reflex**; beyond lecture). That is why immersion or lying flat produces a diuresis, and why astronauts lose plasma volume in microgravity.',
        },
        {
          type: 'p',
          text: '**Lamina terminalis (slide 21):** circumventricular organs lack a blood–brain barrier, so circulating **Ang II** (and other peptides) can act there to influence sympathetic and renal function. The lecturer called this "**not on the exam**". Know only that Ang II also drives **thirst** and **ADH release** via these sites (beyond lecture).',
        },
      ],
    },
    {
      id: 'raas',
      title: 'Modifiers II: angiotensin II and aldosterone',
      nodes: [
        {
          type: 'table',
          title: 'Angiotensin effects on renal excretion (slide 23)',
          head: ['', '↓ Renal perfusion pressure', '↑ Renal perfusion pressure'],
          rows: [
            ['Renin', '**Stimulated** (helped by sympathetic discharge, low salt)', '**Inhibited** (helped by low SNS, high salt)'],
            ['GFR', 'Ang II may **decrease** GFR', 'May **enhance** GFR'],
            ['Tubular Na⁺', 'Ang II **promotes reabsorption**', '**Excretion** promoted'],
            ['Aldosterone', 'Ang II → adrenal cortex → aldosterone → **more Na⁺ reabsorption**', 'Less aldosterone → **more Na⁺ excretion**'],
          ],
        },
        { type: 'slide', n: 24, caption: 'Ang II acutely shifts and broadens the curve: high Ang II right-shifts (Na⁺ and water retention); Ang II blockade left-shifts (Na⁺ and water loss). Not the effect of aldosterone.', identify: ['Normal', 'High angiotensin II (right)', 'Angiotensin blockade (left)'] },
        {
          type: 'list',
          title: 'Aldosterone',
          items: [
            'Increases **ENaC** and **Na⁺/K⁺-ATPase** (see L#34).',
            'It **also promotes renal protein remodeling** (hypertrophy, as it does in the heart).',
            'That remodeling underlies the kidney’s **long-term** ability to readjust Na⁺ and water balance. Aldosterone-related effects therefore appear **in parallel with chronic changes** in renal function: "slow to show, but persistent".',
          ],
        },
        { type: 'slide', n: 25, caption: 'Aldosterone promotes ENaC and Na⁺/K⁺-ATPase and drives renal protein remodeling; its effects develop over hours to days in parallel with chronic renal changes.', identify: ['Aldosterone gain over time', 'Renal volume mechanism'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Aldosterone escape',
          text: 'In **primary hyperaldosteronism**, patients retain Na⁺ for a few days, then **"escape"**. Volume expansion raises BP (pressure natriuresis) and releases **ANP**, which overrides the aldosterone effect on Na⁺. So these patients have **hypertension and hypokalemia but no edema**. K⁺ wasting does **not** escape (beyond lecture).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'adh-anp',
      title: 'Modifiers III: vasopressin and ANP',
      nodes: [
        {
          type: 'table',
          title: 'Vasopressin vs ANP on the pressure curves',
          head: ['', 'Vasopressin (ADH)', 'Atrial natriuretic peptide (ANP)'],
          rows: [
            ['Main stimulus', '**↑ Plasma osmolality**', '**↑ Atrial stretch** (↑ circulating volume)'],
            ['Effect', '**Water retention**: dilutes plasma back toward normal', '**Na⁺ loss**, with some water'],
            ['If suppressed', '↓ Osmolality → ADH suppressed → **water diuresis**', '↓ Atrial stretch → ANP falls → Na⁺ excretion returns toward normal'],
            ['Curve affected', 'Acutely shifts the **pressure–diuresis** (water) curve', 'Acutely shifts the **pressure–natriuresis** (Na⁺) curve'],
          ],
        },
        { type: 'slide', n: 29, caption: 'Suppression of vasopressin preferentially enhances water diuresis (left-shifts the water excretion curve).', identify: ['Normal', 'Suppressed vasopressin'] },
        { type: 'slide', n: 32, caption: 'Elevated natriuretic peptide left-shifts the sodium excretion curve.', identify: ['Normal', 'Elevated ANP'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Two control systems, two variables',
          text: 'Keep these apart. **Volume** is controlled by **Na⁺ content**: sensed by baroreceptors and the JGA, corrected by the SNS, RAAS and ANP. **Osmolality** is controlled by **water**: sensed by hypothalamic osmoreceptors, corrected by ADH and thirst. Na⁺ **concentration** is a **water** problem; Na⁺ **content** is a **volume** problem. The bridge is that a **large fall in effective volume (about 10% or more)** also releases ADH, overriding osmolality. That is why hypovolemia can cause **hyponatremia** (beyond lecture).',
        },
      ],
    },
    {
      id: 'disorders',
      title: 'Conditions that reset the curve',
      nodes: [
        {
          type: 'list',
          items: [
            '**Obesity** can chronically reset the curve to a higher pressure → **hypertension**. Mechanisms include SNS activation, leptin, RAAS and renal compression by perirenal fat (beyond lecture: mechanisms).',
            '**Loss of nephrons** causes a **right shift**: Na⁺ and water are retained at an inappropriately high BP.',
            '**Renal failure** also causes **endocrine derangements** that affect renal function.',
            'Loss of nephrons **reduces the maximal capacity to excrete Na⁺ and water**, generally after **more than ~75% loss**. Before that, the remaining nephrons adapt by hyperfiltering and raising per-nephron Na⁺ excretion.',
          ],
        },
        { type: 'slide', n: 35, caption: 'Disorders that alter the chronic pressure–natriuresis curve: obesity and nephron loss shift it right and flatten it; with high salt intake pressure rises further.', identify: ['Normal curve', 'Obesity', 'Obesity + nephron loss', 'Normal vs high intake'] },
        {
          type: 'list',
          title: 'Congestive heart failure (slide 36)',
          items: [
            'The slide says HF is "generally accompanied by reduced arterial pressure". More precisely, **effective arterial filling** falls (low cardiac output, low pressure at the baroreceptors). This activates the **SNS and RAAS**, which also drive **renal remodeling**.',
            'The result is **Na⁺ and water retention**: congestion and edema.',
            'HF may cause renal damage, or be worsened by it (**cardiorenal syndrome**).',
            'The slide says HF is "commonly treated with converting enzyme inhibitors".',
          ],
        },
        { type: 'slide', n: 36, caption: 'Heart failure pathophysiology: reduced cardiac output activates the SNS and RAAS, causing vasoconstriction, Na⁺ and water retention, and maladaptive remodeling.', identify: ['↓ Cardiac output', 'SNS + RAAS activation', 'Na⁺/water retention', 'BNP/ANP release'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'HF treatment has moved beyond ACE inhibitors',
          text: 'For **HFrEF**, current US guidelines (2022 AHA/ACC/HFSA) use **four pillars**, each with a mortality benefit. **ARNI (sacubitril/valsartan)** is preferred over an ACE inhibitor or ARB. The others are **evidence-based β-blockers** (carvedilol, metoprolol succinate, bisoprolol), **MR antagonists** (spironolactone, eplerenone) and **SGLT2 inhibitors** (dapagliflozin, empagliflozin). **Loop diuretics** relieve congestion but do not improve survival. Many HF patients, especially with **HFpEF**, are **hypertensive**, not hypotensive. "Reduced arterial pressure" describes *effective* underfilling, not measured BP.',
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
          title: 'Volume, sympathetics and lymphatics (beyond lecture)',
          items: [
            'The **sympathetic** limb of volume control (RVLM → **T10–L1** renal nerves) is the reason osteopaths look for **thoracolumbar facilitation** in hypertension and fluid-retaining states. Rib raising and paraspinal inhibition aim to reduce renal sympathetic tone. Evidence is modest; use as an adjunct.',
            '**Edema** is interstitial volume the lymphatics have not returned. Treat in this order: **thoracic inlet** (terminal drainage) → **diaphragm** (pressure pump) → **pedal and thoracic pumps**. Be gentle in **decompensated HF**.',
            'The **vagus** carries the low-pressure receptor afferents to the NTS. Suboccipital/OA techniques are sometimes used for autonomic balance, but the kidney itself has no parasympathetic supply.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Pressure natriuresis is best described as:',
      choices: [
        { text: 'A reflex requiring intact renal sympathetic nerves', why: 'It is intrinsic and needs no nerves.' },
        { text: 'An intrinsic renal increase in Na⁺ excretion when perfusion pressure rises', why: 'Correct.' },
        { text: 'Aldosterone-driven Na⁺ retention at high pressure', why: 'Opposite.' },
        { text: 'ANP-mediated natriuresis only', why: 'ANP modifies the curve; it is not the mechanism itself.' },
        { text: 'A fall in Na⁺ excretion when pressure rises', why: 'Opposite.' },
      ],
      answer: 1,
      explanation: 'Intrinsic, exceptionally sensitive, and the long-term setter of arterial pressure.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'According to the renal function curve concept, long-term arterial pressure is set where:',
      choices: [
        { text: 'Cardiac output equals venous return', why: 'That sets acute CO (Guyton cardiac/venous curves).' },
        { text: 'The renal Na⁺/water output curve intersects the intake line', why: 'Correct.' },
        { text: 'Baroreceptor firing is maximal', why: 'Baroreceptors reset within days.' },
        { text: 'Renin is maximal', why: 'No.' },
        { text: 'GFR equals RPF', why: 'Never.' },
      ],
      answer: 1,
      explanation: 'Only a shift of the curve (or a change in intake on a flat curve) changes long-term pressure.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which change produces a persistent (chronic) rightward shift of the pressure–natriuresis curve?',
      choices: [
        { text: 'A single salty meal', why: 'A transient intake change.' },
        { text: 'Loss of functioning nephrons', why: 'Correct.' },
        { text: 'Acute atrial stretch', why: 'Left-shifts acutely.' },
        { text: 'ACE inhibitor therapy', why: 'Left-shifts.' },
        { text: 'Suppression of ADH', why: 'Left-shifts the water curve.' },
      ],
      answer: 1,
      explanation: 'Nephron loss, obesity and aldosterone remodeling are chronic right-shifters.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Stretch of right atrial and pulmonary low-pressure receptors causes:',
      choices: [
        { text: 'Increased renal sympathetic outflow and renin release', why: 'Opposite.' },
        { text: 'Decreased renal sympathetic outflow, suppressed renin, and natriuresis', why: 'Correct.' },
        { text: 'Parasympathetic renal vasodilation', why: 'The kidney has no parasympathetic supply.' },
        { text: 'Increased ADH', why: 'Stretch suppresses ADH.' },
        { text: 'Increased aldosterone', why: 'Suppressed.' },
      ],
      answer: 1,
      explanation: 'Volume expansion → stretch → ↓ RVLM sympathetic → natriuresis.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which brainstem region directly drives sympathetic outflow to the kidney?',
      choices: [
        { text: 'Nucleus tractus solitarius', why: 'Receives baroreceptor afferents.' },
        { text: 'Caudal ventrolateral medulla', why: 'Inhibitory relay to the RVLM.' },
        { text: 'Rostral ventrolateral medulla', why: 'Correct.' },
        { text: 'Nucleus ambiguus', why: 'Vagal cardiac motor neurons.' },
        { text: 'Supraoptic nucleus', why: 'ADH synthesis.' },
      ],
      answer: 2,
      explanation: 'NTS → CVLM (inhibitory) → RVLM → spinal sympathetic outflow.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The kidney’s reflex autonomic control is:',
      choices: [
        { text: 'Mainly parasympathetic via the vagus', why: 'No functional parasympathetic supply.' },
        { text: 'Purely sympathetic', why: 'Correct.' },
        { text: 'Equally sympathetic and parasympathetic', why: 'No.' },
        { text: 'Pelvic splanchnic (S2–S4)', why: 'Those serve the bladder.' },
        { text: 'Absent', why: 'Sympathetic nerves are prominent.' },
      ],
      answer: 1,
      explanation: 'Renal nerves are sympathetic (T10–L1).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Increased renal perfusion pressure leads to:',
      choices: [
        { text: 'Increased renin and aldosterone', why: 'Both are suppressed.' },
        { text: 'Suppressed renin, less aldosterone, increased Na⁺ excretion', why: 'Correct.' },
        { text: 'Decreased GFR and Na⁺ retention', why: 'Opposite.' },
        { text: 'Increased ADH', why: 'Not the main effect.' },
        { text: 'Efferent constriction', why: 'Ang II falls.' },
      ],
      answer: 1,
      explanation: 'High pressure: ↓ renin → ↓ Ang II/aldosterone → natriuresis.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Why do aldosterone effects on Na⁺ balance develop over hours to days?',
      choices: [
        { text: 'Aldosterone must first be cleaved by renin', why: 'Renin cleaves angiotensinogen.' },
        { text: 'Aldosterone acts through gene transcription and renal protein synthesis and remodeling', why: 'Correct.' },
        { text: 'Aldosterone needs ADH to act', why: 'No.' },
        { text: 'Aldosterone acts only on the heart', why: 'No.' },
        { text: 'Aldosterone is stored in the kidney', why: 'It is made in the adrenal cortex.' },
      ],
      answer: 1,
      explanation: '"Slow to show, but persistent".',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Suppression of vasopressin preferentially increases excretion of:',
      choices: [
        { text: 'Sodium', why: 'ANP is the Na⁺ natriuretic.' },
        { text: 'Water', why: 'Correct. Water diuresis.' },
        { text: 'Potassium', why: 'Not the main effect.' },
        { text: 'Urea', why: 'Not the main effect.' },
        { text: 'Glucose', why: 'No.' },
      ],
      answer: 1,
      explanation: 'ADH governs water; ANP governs Na⁺.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'ANP is released in response to:',
      choices: [
        { text: 'Hypoosmolality', why: 'That suppresses ADH.' },
        { text: 'Atrial stretch from increased circulating volume', why: 'Correct.' },
        { text: 'Hyperkalemia', why: 'That stimulates aldosterone.' },
        { text: 'Low renal perfusion pressure', why: 'That stimulates renin.' },
        { text: 'Sympathetic β1 activity', why: 'That stimulates renin.' },
      ],
      answer: 1,
      explanation: 'ANP left-shifts the natriuresis curve.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Maximal renal capacity to excrete Na⁺ and water is generally limited only after loss of about what fraction of nephrons?',
      choices: [
        { text: '10%', why: 'Too small; others compensate.' },
        { text: '25%', why: 'Still well compensated.' },
        { text: '50%', why: 'Kidney donors (50% loss) excrete normally.' },
        { text: 'More than 75%', why: 'Correct.' },
        { text: '100%', why: 'Then no excretion at all.' },
      ],
      answer: 3,
      explanation: 'Remaining nephrons adapt until reserve is exhausted.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Excessive blood volume most directly promotes edema by:',
      choices: [
        { text: 'Raising capillary hydrostatic pressure and filtration into the interstitium', why: 'Correct.' },
        { text: 'Raising plasma oncotic pressure', why: 'That opposes edema.' },
        { text: 'Lowering venous pressure', why: 'Opposite.' },
        { text: 'Increasing lymph flow only', why: 'Lymph flow rises as a protective response.' },
        { text: 'Decreasing capillary permeability', why: 'Opposite.' },
      ],
      answer: 0,
      explanation: 'Starling: ↑ P_c → net filtration → interstitial fluid accumulation once lymph is overwhelmed.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 58-year-old man with alcoholic cirrhosis has tense ascites and 3+ leg edema. BP is 98/60 mm Hg. Urine Na⁺ is 6 mEq/L despite a total-body Na⁺ excess. Which statement best explains his avid Na⁺ retention?',
      choices: [
        { text: 'Splanchnic vasodilation lowers effective arterial volume, activating the SNS and RAAS', why: 'Correct.' },
        { text: 'His total blood volume is low', why: 'Total volume is high; effective volume is low.' },
        { text: 'High ANP suppresses natriuresis', why: 'ANP promotes natriuresis.' },
        { text: 'His kidneys have lost pressure natriuresis entirely', why: 'Not the mechanism.' },
        { text: 'Primary hyperaldosteronism', why: 'Secondary, not primary.' },
      ],
      answer: 0,
      explanation: 'Low ECV with high total volume: cirrhosis, HF, nephrosis. Treat with Na⁺ restriction and spironolactone plus furosemide.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 46-year-old woman has resistant hypertension (on 3 drugs), K⁺ 3.1 mEq/L and no edema. Aldosterone is high and renin suppressed. Why does she not have edema despite high aldosterone?',
      choices: [
        { text: 'Aldosterone escape: higher BP (pressure natriuresis) and ANP offset continued Na⁺ retention', why: 'Correct.' },
        { text: 'Aldosterone does not affect Na⁺', why: 'It does.' },
        { text: 'Her ADH is suppressed', why: 'Not the explanation.' },
        { text: 'She has lost all nephrons', why: 'No.' },
        { text: 'Aldosterone causes vasodilation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Primary aldosteronism: HTN + hypokalemia + no edema. Na⁺ escapes; K⁺ does not.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 52-year-old man with a BMI of 38 has new hypertension. Which renal change best explains a chronic rise in his BP?',
      choices: [
        { text: 'A right shift of the chronic pressure–natriuresis curve (SNS, RAAS, renal compression)', why: 'Correct.' },
        { text: 'A left shift of the curve', why: 'That would lower BP.' },
        { text: 'Loss of the baroreceptor reflex alone', why: 'Baroreceptors reset; they do not set long-term BP.' },
        { text: 'Increased ANP', why: 'Natriuretic.' },
        { text: 'Increased dietary water only', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Obesity-related hypertension: weight loss shifts the curve back.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A healthy 30-year-old man is immersed to the neck in thermoneutral water for 2 hours. His urine output triples and Na⁺ excretion doubles. Which mechanism is primarily responsible?',
      choices: [
        { text: 'Central blood volume shifts stretch the atria: renal sympathetic outflow falls, ANP rises and ADH is suppressed', why: 'Correct.' },
        { text: 'Cold-induced diuresis', why: 'The water is thermoneutral.' },
        { text: 'Increased renin', why: 'Renin falls.' },
        { text: 'Increased aldosterone', why: 'Falls.' },
        { text: 'Decreased GFR', why: 'Not decreased.' },
      ],
      answer: 0,
      explanation: 'Low-pressure receptor activation is natriuretic and diuretic, most effective in the first hours to days.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 66-year-old woman with HFrEF (EF 25%) is on lisinopril and furosemide. Which change to her regimen is best supported by current evidence to reduce mortality?',
      choices: [
        { text: 'Switch the ACE inhibitor to sacubitril/valsartan and ensure an evidence-based β-blocker, MRA and SGLT2 inhibitor', why: 'Correct. Four pillars of GDMT.' },
        { text: 'Increase furosemide; loop diuretics reduce mortality', why: 'They relieve symptoms only.' },
        { text: 'Add an NSAID for edema', why: 'Harmful in HF.' },
        { text: 'Add low-dose dopamine', why: 'No mortality benefit.' },
        { text: 'Stop the ACE inhibitor because HF lowers BP', why: 'RAAS blockade is cornerstone therapy.' },
      ],
      answer: 0,
      explanation: '2022 AHA/ACC/HFSA: ARNI (or ACEi/ARB), β-blocker, MRA and SGLT2 inhibitor.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 60-year-old with stage 4 CKD (eGFR 22) eats a high-salt holiday meal and develops pulmonary edema within 24 hours. A healthy sibling eating the same meal has no problem. Why?',
      choices: [
        { text: 'Nephron loss has right-shifted and flattened his pressure–natriuresis curve and reduced maximal Na⁺ excretory capacity', why: 'Correct.' },
        { text: 'His ANP is absent', why: 'ANP is typically high in CKD.' },
        { text: 'His aldosterone is zero', why: 'No.' },
        { text: 'He lacks low-pressure receptors', why: 'No.' },
        { text: 'High salt lowers GFR in everyone', why: 'No.' },
      ],
      answer: 0,
      explanation: '> 75% nephron loss → limited Na⁺ excretion → volume overload with salt loads.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 75-year-old woman has 3 days of vomiting and diarrhea. BP 88/54 mm Hg lying, HR 118. Na⁺ 128 mEq/L. Why is she hyponatremic despite losing salt?',
      choices: [
        { text: 'A large fall in effective volume triggers non-osmotic ADH release, causing water retention despite low osmolality', why: 'Correct.' },
        { text: 'ANP is very high', why: 'Low with hypovolemia.' },
        { text: 'Aldosterone causes water loss', why: 'No.' },
        { text: 'She has SIADH', why: 'SIADH is euvolemic; she is hypovolemic.' },
        { text: 'Pressure diuresis is increased', why: 'BP is low.' },
      ],
      answer: 0,
      explanation: 'Volume trumps osmolality when depletion is substantial. Treat with isotonic saline.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 55-year-old man with stage 1 hypertension wants adjunctive OMT. Exam shows bilateral T10–L1 paraspinal hypertonicity and rib restriction. Which rationale is most consistent with this lecture’s physiology?',
      choices: [
        { text: 'Reducing renal sympathetic tone could left-shift the pressure–natriuresis relationship by lowering renin and tubular Na⁺ reabsorption', why: 'Correct. A modest adjunct to lifestyle and medication.' },
        { text: 'Increasing renal parasympathetic tone dilates renal vessels', why: 'There is no renal parasympathetic supply.' },
        { text: 'OMT directly removes Na⁺ from the body', why: 'No.' },
        { text: 'OMT raises ADH to promote diuresis', why: 'ADH is antidiuretic.' },
        { text: 'OMT replaces antihypertensive drugs', why: 'Adjunct only.' },
      ],
      answer: 0,
      explanation: 'Renal sympathetics (T10–L1): renin (β1), afferent constriction (α1), proximal Na⁺ reabsorption (α1).',
      omm: true,
      beyondLecture: true,
    },
  ],
}
