// Source: FMM2/Physiology_export (1).zip › PHY#8 - Overview  of the Cardiovascular System.pptx — Robert A. Johnson, PhD FAHA (42 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const circuitSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The cardiovascular circuit. The right heart pumps blood through the pulmonary circulation, which receives 100 percent of cardiac output, to the left heart: the two circuits are in series, so right and left ventricular outputs are equal. The left ventricle pumps into the aorta, which supplies the systemic organs (brain, heart, gut and liver, kidneys, muscle and skin) arranged in parallel between the aorta and the venae cavae, which return blood to the right atrium. Typical pressures: right atrium 0 to 5, right ventricle 25 over 0 to 5, left atrium 5 to 10, left ventricle 120 over 5 to 10, aorta 120 over 80 mmHg.">
<style>
.cq-t{fill:var(--ink);font-size:13px;font-weight:700}
.cq-n{fill:var(--ink);font-size:12px;font-weight:700}
.cq-s{fill:var(--muted);font-size:10.5px}
.cq-o{fill:none;stroke:var(--c1);stroke-width:4}
.cq-d{fill:none;stroke:var(--c2);stroke-width:4}
</style>
<defs>
<marker id="cq-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker>
<marker id="cq-ab" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c2)"/></marker>
</defs>
<text class="cq-t" x="340" y="18" text-anchor="middle">Two pumps in series; systemic organs in parallel</text>
<rect x="230" y="34" width="220" height="56" rx="10" fill="var(--fill4)" stroke="var(--c4)"/>
<text class="cq-n" x="340" y="54" text-anchor="middle">Pulmonary circulation</text>
<text class="cq-s" x="340" y="70" text-anchor="middle">gets 100% of CO · gas exchange</text>
<text class="cq-s" x="340" y="83" text-anchor="middle">low pressure, resistance spread evenly</text>
<path class="cq-d" d="M105,150 L105,62 L222,62" marker-end="url(#cq-ab)"/>
<text class="cq-s" x="112" y="100">pulmonary</text>
<text class="cq-s" x="112" y="112">artery 25/10</text>
<path class="cq-o" d="M450,62 L575,62 L575,142" marker-end="url(#cq-ar)"/>
<text class="cq-s" x="490" y="100">pulmonary</text>
<text class="cq-s" x="490" y="112">veins</text>
<rect x="40" y="150" width="130" height="80" rx="10" fill="var(--fill2)" stroke="var(--c2)"/>
<text class="cq-n" x="105" y="172" text-anchor="middle">Right heart</text>
<text class="cq-s" x="105" y="190" text-anchor="middle">RA 0–5</text>
<text class="cq-s" x="105" y="204" text-anchor="middle">RV 25/0–5</text>
<text class="cq-s" x="105" y="220" text-anchor="middle">low-pressure pump</text>
<rect x="510" y="150" width="130" height="80" rx="10" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="cq-n" x="575" y="172" text-anchor="middle">Left heart</text>
<text class="cq-s" x="575" y="190" text-anchor="middle">LA 5–10</text>
<text class="cq-s" x="575" y="204" text-anchor="middle">LV 120/5–10</text>
<text class="cq-s" x="575" y="220" text-anchor="middle">high-pressure pump</text>
<text class="cq-n" x="340" y="140" text-anchor="middle">In series: RV output = LV output</text>
<text class="cq-s" x="340" y="156" text-anchor="middle">same HR × same SV → same CO (~5 L/min)</text>
<text class="cq-s" x="340" y="170" text-anchor="middle">(LV slightly more: bronchial + Thebesian venous</text>
<text class="cq-s" x="340" y="182" text-anchor="middle">blood drains to the left side, ~1–2%)</text>
<path class="cq-o" d="M575,230 L575,262 L196,262"/>
<text class="cq-s" x="592" y="252">aorta 120/80</text>
<g>
<path class="cq-o" d="M220,262 L220,284" marker-end="url(#cq-ar)"/>
<path class="cq-o" d="M290,262 L290,284" marker-end="url(#cq-ar)"/>
<path class="cq-o" d="M360,262 L360,284" marker-end="url(#cq-ar)"/>
<path class="cq-o" d="M430,262 L430,284" marker-end="url(#cq-ar)"/>
<path class="cq-o" d="M500,262 L500,284" marker-end="url(#cq-ar)"/>
</g>
<g fill="var(--fill5)" stroke="var(--c5)">
<rect x="192" y="288" width="56" height="44" rx="6"/>
<rect x="262" y="288" width="56" height="44" rx="6"/>
<rect x="332" y="288" width="56" height="44" rx="6"/>
<rect x="402" y="288" width="56" height="44" rx="6"/>
<rect x="472" y="288" width="56" height="44" rx="6"/>
</g>
<text class="cq-n" x="220" y="306" text-anchor="middle">Brain</text>
<text class="cq-s" x="220" y="322" text-anchor="middle">~15%</text>
<text class="cq-n" x="290" y="306" text-anchor="middle">Heart</text>
<text class="cq-s" x="290" y="322" text-anchor="middle">~5%</text>
<text class="cq-n" x="360" y="306" text-anchor="middle">Gut/liver</text>
<text class="cq-s" x="360" y="322" text-anchor="middle">~25%</text>
<text class="cq-n" x="430" y="306" text-anchor="middle">Kidney</text>
<text class="cq-s" x="430" y="322" text-anchor="middle">~20%</text>
<text class="cq-n" x="500" y="306" text-anchor="middle">Muscle</text>
<text class="cq-s" x="500" y="322" text-anchor="middle">~15–20%</text>
<g class="cq-d"><path d="M220,332 L220,356"/><path d="M290,332 L290,356"/><path d="M360,332 L360,356"/><path d="M430,332 L430,356"/><path d="M500,332 L500,356"/></g>
<path class="cq-d" d="M500,356 L105,356 L105,238" marker-end="url(#cq-ab)"/>
<text class="cq-s" x="96" y="282" text-anchor="end">venae cavae</text>
<text class="cq-s" x="96" y="296" text-anchor="end">veins hold</text>
<text class="cq-s" x="96" y="310" text-anchor="end">~64% of</text>
<text class="cq-s" x="96" y="324" text-anchor="end">blood volume</text>
<text class="cq-s" x="360" y="378" text-anchor="middle">Parallel beds: every organ gets full arterial pressure and fresh O₂ and sets its own resistance</text>
<text class="cq-s" x="360" y="392" text-anchor="middle">Resting % of cardiac output and chamber pressures (mmHg) are typical values (beyond lecture)</text>
</svg>`;

export default {
  summary: [
    'The whole point of the cardiovascular system is **adequate tissue blood flow matched to current metabolic demand**. Its primary job is distributing O₂ and fuels; failing at that is **ischemia**, which produces tissue **hypoxia**. Secondary jobs: carrying hormones, moving heat from core to skin, and immune surveillance.',
    'The **pulmonary** and **systemic** circuits are coupled **in series**, so the **pulmonary circulation receives 100% of cardiac output**, and **right and left ventricular outputs are equal** (same HR, same SV). Within the systemic circuit, organs are coupled **in parallel**. The **LV is the high-pressure pump**; the **RV is the low-pressure pump**.',
    'Each segment has one job. **Aorta and large arteries**: conduits and **pressure reservoirs** (elastic recoil keeps diastolic pressure up). **Arterioles**: the **adjustable resistance**, about **70% of TPR** and the **largest pressure drop**. **Capillaries**: exchange, at the **greatest total cross-sectional area and slowest velocity** (v = Q/A). **Veins**: low-pressure **volume reservoirs** holding about **64–65% of blood volume**.',
    '**Compliance** (ΔV/ΔP) is how easily a vessel stretches; **elasticity** is how well it springs back. **Veins**: high compliance, little elastic tissue (volume reservoir). **Arteries**: thick wall and lower compliance but lots of elastic fibers (pressure reservoir).',
    '**Ohm’s law for the circulation:** flow = ΔP / R, which becomes **MAP = CO × TPR** (strictly, ΔP = MAP − CVP), with **CO = HR × SV**. So blood pressure = **HR × SV × TPR**. **Hypoxemia** (low arterial PO₂) is a respiratory failure; **hypoxia** (low tissue O₂ use) can come from any step: **hypoxic, circulatory, anemic, histotoxic**.',
  ],
  sections: [
    {
      id: 'functions',
      title: 'What the cardiovascular system is for',
      nodes: [
        {
          type: 'list',
          items: [
            '**Primary function**: distribute dissolved gases and nutrients so each tissue gets flow **appropriate to its current metabolic demand**. Failure = **ischemia**: tissues do not receive enough O₂ (**hypoxia**) or metabolic fuel.',
            '**Secondary functions**: systemic **cell-to-cell communication** via hormones; **dissipation of heat** (a byproduct of metabolism) from the core to the body surface; **immune** functions (carrying leukocytes and antibodies).',
            'Three parts: the **heart** (pump), **blood** (circulated liquid) and the **vasculature** (a series of containers). Together they form two circuits: the **systemic circulation** (pressure head from the **left ventricle**, designed to supply tissues) and the **pulmonary circulation** (pressure head from the **right ventricle**, designed to **oxygenate blood, NOT to nourish lung tissue**; the lung parenchyma is fed by the **bronchial arteries**, beyond).',
          ],
        },
        { type: 'slide', n: 4, caption: 'Concept map: tissue blood flow depends on arterial pressure and tissue resistance; arterial pressure = cardiac output × total peripheral resistance; cardiac output = heart rate × stroke volume, each with its own determinants.', identify: ['Tissue blood flow', 'Arterial blood pressure', 'Cardiac output', 'Total peripheral resistance', 'Heart rate', 'Stroke volume'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Read the concept map from the bottom up',
          text: 'Every cardiovascular reflex and drug ultimately acts on one goal: **tissue blood flow = arterial pressure ÷ tissue vascular resistance**. Arterial pressure, in turn, is **CO × TPR**, and CO is **HR × SV** (SV set by **preload, afterload, contractility**). Any question about "what happens to blood pressure" is answered by asking which of these terms changed, and which reflex will push the others to compensate.',
        },
      ],
    },
    {
      id: 'hypoxia',
      title: 'Hypoxemia vs hypoxia',
      nodes: [
        {
          type: 'list',
          items: [
            '**Hypoxemia** = a decrease in **arterial PO₂** (PaO₂): a failure of the **respiratory system** (external respiration).',
            '**Hypoxia** = a decrease in **O₂ utilization (oxidative metabolism) by the tissues**: a failure of **internal respiration**. It can result from a problem at **any step** from the alveolus to the mitochondrion.',
            'So **hypoxemia is one cause of hypoxia**, but hypoxia can occur with a **normal PaO₂** (bad circulation, low hemoglobin, or poisoned mitochondria).',
          ],
        },
        { type: 'slide', n: 10, caption: 'Four types of hypoxia mapped onto the O₂ pathway: (1) hypoxic (lung), (2) circulatory (convection), (3) anemic (hemoglobin), (4) histotoxic (mitochondria).', identify: ['Hypoxic hypoxia: low PaO₂', 'Circulatory hypoxia: low delivery', 'Anemic hypoxia: low CaO₂', 'Histotoxic hypoxia: low O₂ use'] },
        {
          type: 'table',
          head: ['Type', 'Example causes', 'PaO₂', 'CaO₂', 'O₂ delivered', 'O₂ use', 'Key clue'],
          rows: [
            ['**Hypoxic (hypoxemic)**', 'Lung disease with ↓V/Q, hypoventilation, altitude', '**↓**', '↓', '↓', 'Normal capacity', 'Low PaO₂ and SaO₂ (pulse ox reads low)'],
            ['**Circulatory (stagnant/ischemic)**', 'Vascular disease, shock, heart failure, systemic AV shunt', 'Normal', 'Normal', '**↓** (low flow)', 'Normal capacity', 'Normal blood gas; low flow → high O₂ extraction, **low venous O₂**'],
            ['**Anemic**', 'Anemia; **CO poisoning**', 'Normal', '**↓**', '↓ (see note)', 'Normal capacity', 'Normal PaO₂ with low O₂ content'],
            ['**Histotoxic**', '**Cyanide**, sodium azide', 'Normal', 'Normal', 'Normal', '**↓**', 'Cells cannot use O₂ → **high venous O₂**, lactic acidosis'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Correction: anemic hypoxia does reduce O₂ delivery',
          text: 'The slide’s table (Berne & Levy) lists O₂ delivered as **normal** in anemic hypoxia. But **O₂ delivery = CO × CaO₂**, so a low CaO₂ **lowers delivery** unless cardiac output rises enough to compensate (which is exactly why anemic patients are tachycardic with a high-output state). The table’s "O₂ used = normal" column is also best read as **the cells’ capacity to use O₂ is intact**; in hypoxic, circulatory and anemic hypoxia the problem is supply, while in histotoxic hypoxia the supply is fine and the mitochondria fail.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'High-yield: CO and cyanide (beyond lecture)',
          items: [
            '**Carbon monoxide**: binds Hb ~200–250× more avidly than O₂ → **↓ O₂ content** with a **normal PaO₂**; also **left-shifts** the dissociation curve so the O₂ that is bound unloads poorly. Standard **pulse oximetry reads falsely normal** (COHb looks like oxyHb); need **co-oximetry**. Headache, confusion in a house fire, winter space heater, or car exhaust; treat with **100% O₂ / hyperbaric O₂**.',
            '**Cyanide**: blocks **cytochrome c oxidase (complex IV)** → no oxidative phosphorylation → **lactic acidosis**, **bright-red venous blood** with a high venous O₂ saturation (tissues are not extracting). Sources: house fires, **nitroprusside**. Treat with **hydroxocobalamin** (or nitrites + thiosulfate).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'volume',
      title: 'Blood volume vs vascular capacity: distributive shock',
      nodes: [
        {
          type: 'p',
          text: 'Humans do **NOT have enough blood to fill the entire circulatory system at once**. Instead, **parallel vascular beds open and close** to send flow where it is needed most (distribution of blood flow). This only works because most beds are partly constricted at any moment.',
        },
        { type: 'slide', n: 7, caption: 'Mismatch between blood volume and the capacity of the CV system: when all parallel beds open (distributive shock), blood pools, venous return and preload fall, and cardiac output drops.', identify: ['Arteries and veins with normal tone', 'Loss of arterial and venous tone', 'Pooling of blood in the periphery'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why opening every bed drops cardiac output',
          text: 'In **distributive shock** (e.g., **anaphylaxis**, **sepsis**, neurogenic shock) mediators open essentially **all parallel vascular beds at once**. The container suddenly becomes much larger than the blood volume: **TPR falls** (arterioles dilate) and blood **pools in dilated veins**, so **venous return ↓ → preload ↓ → stroke volume ↓ → cardiac output ↓**. With both CO and TPR falling, **MAP = CO × TPR** collapses. (In early septic shock CO is often high once fluids are given; beyond.)',
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Shock type', 'Primary problem', 'CO', 'SVR (TPR)', 'Preload (CVP/PCWP)', 'Skin'],
          rows: [
            ['**Hypovolemic**', 'Lost volume (hemorrhage, burns, vomiting)', '↓', '↑ (compensatory)', '**↓**', 'Cold, clammy'],
            ['**Cardiogenic**', 'Pump failure (MI, arrhythmia)', '**↓**', '↑', '**↑**', 'Cold, clammy'],
            ['**Obstructive**', 'Tamponade, tension pneumothorax, massive PE', '↓', '↑', '↑ (CVP)', 'Cold'],
            ['**Distributive**', 'Container too big (sepsis, anaphylaxis, neurogenic)', 'Variable (↑ in treated sepsis)', '**↓**', '↓', '**Warm**, flushed (neurogenic: warm with **bradycardia**)'],
          ],
        },
      ],
    },
    {
      id: 'circuits',
      title: 'Series and parallel circuits',
      nodes: [
        { type: 'svg', title: 'The cardiovascular circuit', svg: circuitSvg },
        {
          type: 'list',
          items: [
            'The **systemic and pulmonary circulations are coupled in series**: blood goes RA → RV → lungs → LA → LV → systemic organs → RA. Therefore the **pulmonary circulation receives 100% of the cardiac output**.',
            'The **two ventricles generate very different pressures** (LV high, RV low), but their **outputs are the same** under normal conditions, because HR and SV are the same on both sides and CO = HR × SV. The lecture cites a ~1% difference due to physiologic shunts.',
            'Within the **systemic circulation**, organs are coupled **in parallel**: each organ is a separate branch from the aorta. This lets every organ receive **arterial blood at full pressure and full O₂ content**, and lets each organ **regulate its own flow** by changing its own arteriolar resistance without starving the others.',
            'Three ways to divide the system: **functionally** (systemic = LV to RA, supplies organs; pulmonary = RV to LA, oxygenates blood), **by pressure/structure** (arteries = high pressure; veins = low pressure), and **by oxygenation** (right side = low O₂ "venous" blood; left side = high O₂ "arterial" blood).',
          ],
        },
        { type: 'slide', n: 12, caption: 'Systemic and pulmonary circulations in series; organs of the systemic circulation in parallel.', identify: ['Pulmonary circulation', 'Systemic organs in parallel', 'Right heart', 'Left heart'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Exceptions: beds in series (portal systems) (beyond lecture)',
          text: 'A few beds are arranged **in series**, where blood passes through two capillary beds before returning: the **hepatic portal system** (gut capillaries → portal vein → liver sinusoids), the **hypothalamic–hypophyseal portal system**, and the **kidney** (glomerular capillaries → efferent arteriole → peritubular capillaries). The downstream bed always receives **lower pressure and lower O₂**, which is why the liver also has the hepatic artery and why the renal medulla is so vulnerable to ischemia.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which way does the physiologic shunt go?',
          text: 'The lecture calls the ~1% difference a "physiologic **right-to-left** shunt." That is correct: deoxygenated **bronchial venous** blood (draining into pulmonary veins) and **Thebesian venous** blood (draining into the left-sided chambers) reach the left heart without passing alveoli. Two consequences (beyond): **LV output is slightly greater than RV output**, and normal **arterial PO₂ is a few mmHg below alveolar PO₂** (part of the normal A–a gradient).',
        },
      ],
    },
    {
      id: 'shunts',
      title: 'Shunts and failures of delivery',
      nodes: [
        {
          type: 'p',
          text: 'A **shunt** is when blood gets from one side (right/low O₂ or left/high O₂) to the other **without passing through the respective capillary bed**.',
        },
        {
          type: 'table',
          head: ['', 'Right-to-left shunt', 'Left-to-right shunt'],
          rows: [
            ['What crosses', 'Low-O₂ blood bypasses the lungs and enters the left side', 'High-O₂ blood from the left side re-enters the right side and goes back through the lungs'],
            ['Effect on systemic O₂', '**Mixing lowers left-sided O₂ saturation → hypoxemia**', 'None at first (blood is re-oxygenated)'],
            ['Main problem', 'Hypoxemia, **early cyanosis**; **paradoxical emboli** (beyond)', '**Volume overload** of the circuit carrying the extra flow → **heart failure**; pulmonary hypertension'],
            ['Cyanosis', '**Early**', '**Late** (only if pressures reverse: **Eisenmenger syndrome**, beyond)'],
            ['Examples (beyond lecture)', 'Tetralogy of Fallot, transposition, truncus arteriosus, tricuspid atresia, TAPVR ("5 Ts")', '**VSD** (most common), ASD, PDA'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Shunts: right-to-left (low-O₂ blood bypasses the lungs; early hypoxemia and cyanosis) vs left-to-right (re-circulates through the lungs; volume overload, late cyanosis).', identify: ['Right side: low O₂ content', 'Left side: high O₂ content', 'Direction of shunt flow'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a left-to-right shunt eventually turns blue',
          text: 'Extra flow through the pulmonary circuit (often 2–3× normal) damages pulmonary arterioles over years: **medial hypertrophy and intimal fibrosis raise pulmonary vascular resistance**. When right-sided pressure exceeds left-sided pressure, the shunt **reverses to right-to-left** (**Eisenmenger syndrome**) and late cyanosis with **clubbing and polycythemia** appears. Closing the defect at that stage no longer helps (beyond).',
        },
        {
          type: 'table',
          head: ['Failure', 'Where the back-up or clot goes', 'Result'],
          rows: [
            ['**Left ventricular failure**', 'Back pressure into the **pulmonary** circulation', '**Pulmonary edema** (dyspnea, orthopnea, crackles)'],
            ['**Right ventricular failure**', 'Back pressure into the **systemic** veins', '**Peripheral edema**, JVD, hepatomegaly (beyond)'],
            ['**Thromboembolus from systemic veins** (e.g., DVT)', 'Travels to the right heart → **pulmonary circulation**', '**Pulmonary embolism**'],
            ['**Thromboembolus from the left atrium** (e.g., atrial fibrillation)', 'Travels to the **systemic circulation**', '**Stroke**, mesenteric or limb ischemia'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Potential failures in blood delivery: ventricular failure backs blood up into the circuit upstream of it; emboli lodge in the first capillary bed downstream of their origin.', identify: ['Pulmonary circulation', 'Systemic circulation', 'Left heart', 'Right heart'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'The rule for both failures and emboli',
          text: 'A failing ventricle backs blood up into the **circuit that drains into it** (LV ← lungs; RV ← body). A clot stops in the **first capillary bed downstream** of where it formed (venous clot → lungs; left-heart clot → body). The exception is a clot that crosses a **PFO** or other R→L shunt: a leg DVT causing a stroke = **paradoxical embolism** (beyond).',
        },
      ],
    },
    {
      id: 'segments',
      title: 'Each segment and its job',
      nodes: [
        {
          type: 'table',
          head: ['Segment', 'Primary function(s)', 'Key fact'],
          rows: [
            ['**Aorta and large arteries**', '**Conduits** carrying blood to tissues at high pressure; **pressure reservoirs** that maintain diastolic pressure and flow', 'Elastic recoil during diastole (Windkessel)'],
            ['**Systemic arterioles**', 'Primary site of **rapidly adjustable resistance**: control **tissue blood flow** and maintain **MAP**', 'Contribute about **70% of TPR**; the **largest pressure drop**'],
            ['**Systemic capillaries**', '**Exchange**: deliver nutrients, remove wastes', 'Greatest **total cross-sectional area**, slowest velocity'],
            ['**Systemic venules and veins**', '**Conduits** back to the heart; **low-pressure volume reservoirs**', 'Hold about **64–65% of blood volume**; venoconstriction raises preload'],
            ['**Pulmonary circulation**', '**Gas exchange** for the whole body (not lung nutrition)', 'Gets **100% of CO**; low pressure; resistance **evenly distributed** among segments'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why capillaries are slowest even though each one is tiny',
          text: 'Flow (Q) is the same through each **level** of the circuit in series (all of the CO passes through "the arteries," then "the arterioles," then "the capillaries"). **Velocity = flow ÷ total cross-sectional area** (v = Q/A). Branching multiplies the number of vessels so fast that the **summed** area of billions of capillaries is ~1000× that of the aorta, so velocity drops to under 1 mm/s. Slow transit and enormous surface area give **time and room for diffusion**. Velocity rises again as veins converge, but the venae cavae have a larger area than the aorta, so venous velocity stays lower.',
        },
        { type: 'slide', n: 19, caption: 'Total cross-sectional area rises as arteries branch (peaking at the capillaries) while velocity falls, mirror images of each other.', identify: ['Total cross-sectional area', 'Blood velocity', 'Capillaries'] },
        {
          type: 'table',
          head: ['Where the blood is', '% of total blood volume'],
          rows: [
            ['**Systemic circulation** (total)', '**84–85%**'],
            ['↳ Systemic **veins** and venules', '**~64–65%**'],
            ['↳ Systemic arteries', '~13%'],
            ['↳ Arterioles and capillaries', '~7%'],
            ['**Pulmonary circulation**', '**9–10%**'],
            ['**Heart chambers**', '**5–7%**'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Distribution of blood volume: systemic veins hold ~64–65% of the total.', identify: ['Systemic veins', 'Systemic arteries', 'Pulmonary circulation', 'Heart'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The venous reservoir is the body’s transfusion bank',
          text: 'Because two-thirds of the blood sits in compliant veins at low pressure, **sympathetic venoconstriction** (α₁) can shift several hundred mL toward the heart within seconds. That **raises venous return and preload** without any extra blood, which is how CO rises in **exercise** and how preload is defended early in **hemorrhage**.',
        },
        {
          type: 'list',
          items: [
            'Pressure is **higher on the arterial side** of both circuits, and systemic arterial pressures are **much higher** than pulmonary arterial pressures.',
            'In the aorta and pulmonary artery the pressure **drops much less during diastole** than in the ventricles, thanks to the pressure-reservoir function of their elastic walls.',
            '**Systemic**: the **major pressure drop occurs across the arterioles** → they are the primary site (~70%) of systemic vascular resistance. **Pulmonary**: no single big drop; **resistance is distributed evenly** among arteries, capillaries and veins.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Pressure profiles: a steep drop across systemic arterioles vs an even, gentle decline in the pulmonary vasculature.', identify: ['Systemic arterioles: largest pressure drop', 'Pulmonary circulation: even resistance distribution'] },
        { type: 'slide', n: 23, caption: 'Pressure, velocity and total cross-sectional area plotted along the systemic circuit together.', identify: ['Pressure falls most across arterioles', 'Velocity is lowest in capillaries', 'Cross-sectional area is greatest in capillaries'] },
      ],
    },
    {
      id: 'arteries-veins',
      title: 'Arteries vs veins: compliance vs elasticity',
      nodes: [
        {
          type: 'table',
          head: ['Property', 'Definition', 'Aorta in action'],
          rows: [
            ['**Compliance** (distensibility)', 'The capability of a material to change its dimension when force is applied: **C = ΔV / ΔP**', 'The aorta **stretches** to take up stroke volume during **systole**'],
            ['**Elasticity**', 'The ability of a structure to **return to its original size and shape** after being distended', 'The aorta **recoils** and propels blood toward the periphery during **diastole**'],
          ],
        },
        {
          type: 'table',
          head: ['', 'Large arteries', 'Veins'],
          rows: [
            ['Wall', 'Thick, lots of smooth muscle', 'Thin, little smooth muscle'],
            ['Elastic fibers', '**Many → high elasticity**', 'Minimal → low elasticity'],
            ['Compliance', 'Relatively **low**', '**High** (~20–30× arteries, beyond)'],
            ['Reservoir role', '**Pressure reservoir**: store energy in systole, return it in diastole', '**Volume reservoir**: hold most of the blood at low pressure'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Relative compliance of arteries and veins: veins take up large volumes with little rise in pressure.', identify: ['Arteries: elastic, lower compliance', 'Veins: high compliance, volume reservoir'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Stretch in, snap back',
          text: '**Compliance** = how much it **stretches in** (volume per pressure). **Elasticity** = how hard it **snaps back**. A balloon is compliant and elastic; a paper bag is compliant but not elastic; a steel pipe is neither. An aging aorta loses both (beyond) → higher systolic and pulse pressure.',
        },
      ],
    },
    {
      id: 'equations',
      title: 'The cardiovascular equations',
      nodes: [
        {
          type: 'list',
          items: [
            '**Ohm’s law** (electricity): current = voltage difference ÷ resistance. In the circulation: **flow (F) = pressure difference (ΔP) ÷ resistance (R)**.',
            'For the whole systemic circuit: flow = **cardiac output (CO)**, ΔP = **MAP − CVP**, resistance = **total peripheral resistance (TPR)** = systemic vascular resistance (SVR).',
            'Because CVP is near zero, we usually write **MAP = CO × TPR**. And since **CO = HR × SV**: **blood pressure = HR × SV × TPR**.',
            '**Systolic** = maximum (ejection phase); **diastolic** = minimum (aortic valve closed); **pulse pressure** = systolic − diastolic; **MAP** = the average pressure driving flow.',
            '"Blood pressure" technically differs at every point in the circuit; the clinical number is the **max and min pressure in a large artery** during a cardiac cycle, since pressure barely drops between the aortic valve and the large arteries.',
          ],
        },
        { type: 'slide', n: 38, caption: 'Indices of arterial pressure: systolic, diastolic, pulse pressure and mean arterial pressure.', identify: ['Systolic pressure', 'Diastolic pressure', 'Pulse pressure', 'Mean arterial pressure'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Rearrange it three ways',
          items: [
            '**MAP = CO × TPR** → TPR = (MAP − CVP) ÷ CO → CO = (MAP − CVP) ÷ TPR.',
            'Worked example: MAP 95 mmHg, CVP 5 mmHg, CO 5 L/min → **TPR = 90 ÷ 5 = 18 mmHg·min/L**.',
            'Exercise: CO triples but MAP rises only modestly → **TPR must have fallen** (metabolic vasodilation in muscle).',
            'Septic shock: MAP low with high CO → TPR is very low. Cardiogenic shock: MAP low with low CO and high TPR.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'The equation assumes CVP ≈ 0',
          text: 'The lecture’s shortcut MAP = CO × TPR works because normal CVP (~0–5 mmHg) is tiny next to MAP. When CVP is high (right heart failure, tamponade, volume overload), use **ΔP = MAP − CVP**, or you will **overestimate TPR**.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What fraction of the cardiac output passes through the pulmonary circulation?',
      choices: [
        { text: 'About 5%, the share used to nourish lung tissue', why: 'Lung tissue is nourished mainly by the bronchial arteries (a small systemic branch). The pulmonary circulation is for gas exchange, not lung nutrition.' },
        { text: 'About 25%, similar to the splanchnic circulation', why: 'That is roughly the gut and liver share of systemic flow. The pulmonary circuit is not one of the parallel systemic beds.' },
        { text: 'About 50%, half from each ventricle', why: 'The ventricles are in series, not in parallel; each pumps the whole cardiac output.' },
        { text: '100%', why: 'Correct. The pulmonary and systemic circuits are in series, so every drop of blood pumped by the RV goes through the lungs.' },
        { text: 'It varies widely with posture, from 20 to 80%', why: 'Posture changes the distribution within the lung, not the fraction of cardiac output reaching it.' },
      ],
      answer: 3,
      explanation: 'Series coupling means the RV and LV outputs are equal and the lungs receive 100% of cardiac output.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'At rest, which part of the circulation contains the largest fraction of the total blood volume?',
      choices: [
        { text: 'Heart chambers', why: 'Only about 5–7% of the blood volume.' },
        { text: 'Pulmonary circulation', why: 'About 9–10%.' },
        { text: 'Systemic arteries', why: 'About 13%; arteries are low-compliance pressure reservoirs.' },
        { text: 'Systemic capillaries', why: 'Large area but tiny volume (about 5%).' },
        { text: 'Systemic veins and venules', why: 'Correct. About 64–65% of blood volume sits in compliant veins, the low-pressure volume reservoir.' },
      ],
      answer: 4,
      explanation: 'Veins are highly compliant, so they hold most of the blood at low pressure and can return it by venoconstriction.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The single largest drop in pressure across the systemic circulation occurs across which segment?',
      choices: [
        { text: 'Aorta', why: 'Pressure barely falls between the aortic valve and the large arteries.' },
        { text: 'Large arteries', why: 'They are conduits with low resistance; mean pressure falls only a few mmHg.' },
        { text: 'Arterioles', why: 'Correct. Arterioles provide about 70% of TPR, so the largest pressure drop occurs across them.' },
        { text: 'Capillaries', why: 'A moderate drop; capillaries are many in parallel, so their combined resistance is less than that of arterioles.' },
        { text: 'Venae cavae', why: 'Pressure there is already near zero.' },
      ],
      answer: 2,
      explanation: 'By Ohm’s law, the pressure drop across a segment is flow × that segment’s resistance; arterioles have the most resistance.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Blood velocity is lowest in the capillaries because:',
      choices: [
        { text: 'Capillary walls create the most friction', why: 'Friction affects resistance, not the velocity relationship v = Q/A.' },
        { text: 'Total cross-sectional area is greatest there', why: 'Correct. With the same flow through each level of the circuit, v = Q/A, so the huge summed area of capillaries makes velocity lowest.' },
        { text: 'Blood pressure is lowest in the capillaries', why: 'Pressure is lowest in the central veins, not the capillaries, and velocity does not follow pressure.' },
        { text: 'Each capillary has the smallest radius', why: 'Within one tube a smaller radius raises velocity; what matters across the circuit is the total area.' },
        { text: 'Less blood flows through capillaries than through the aorta', why: 'The same total flow (the cardiac output) passes through every level in series.' },
      ],
      answer: 1,
      explanation: 'Slow capillary velocity plus a large surface area provides time for diffusional exchange.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Vascular compliance is defined as:',
      choices: [
        { text: 'The ability to return to original shape after stretch', why: 'That is elasticity.' },
        { text: 'Pressure change per unit volume change (ΔP/ΔV)', why: 'This is the inverse of compliance, often called elastance.' },
        { text: 'Volume change per unit pressure change (ΔV/ΔP)', why: 'Correct. Compliance = ΔV/ΔP; veins have high compliance.' },
        { text: 'Flow divided by pressure difference', why: 'That is conductance (1/R).' },
        { text: 'Wall tension divided by radius', why: 'That rearranges Laplace’s law, not compliance.' },
      ],
      answer: 2,
      explanation: 'Compliance tells how much volume a vessel accepts for a given rise in pressure.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'During diastole the aorta recoils and keeps blood flowing to the periphery. This property is:',
      choices: [
        { text: 'Compliance', why: 'Compliance describes stretching during systole, not recoil.' },
        { text: 'Elasticity', why: 'Correct. Elasticity is the ability to return to original size and shape after distension.' },
        { text: 'Viscosity', why: 'A property of the blood, not the wall.' },
        { text: 'Autoregulation', why: 'Local control of arteriolar diameter, not passive aortic recoil.' },
        { text: 'Capacitance', why: 'Essentially a synonym for compliance (volume-storing capacity), not recoil.' },
      ],
      answer: 1,
      explanation: 'The aorta stretches (compliance) in systole and recoils (elasticity) in diastole, the pressure-reservoir function.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A patient has MAP 95 mmHg, CVP 5 mmHg and cardiac output 5 L/min. What is the total peripheral resistance?',
      choices: [
        { text: '0.05 mmHg·min/L', why: 'This divides CO by ΔP, which is conductance, not resistance.' },
        { text: '9 mmHg·min/L', why: 'Halves the correct answer; arithmetic error.' },
        { text: '18 mmHg·min/L', why: 'Correct. TPR = (MAP − CVP)/CO = (95 − 5)/5 = 18.' },
        { text: '19 mmHg·min/L', why: 'Uses MAP alone (95/5) and ignores CVP; close, but the precise answer subtracts CVP.' },
        { text: '475 mmHg·min/L', why: 'Multiplies MAP by CO instead of dividing.' },
      ],
      answer: 2,
      explanation: 'Ohm’s law: R = ΔP / F, with ΔP = MAP − CVP and F = CO.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Hypoxemia is best defined as:',
      choices: [
        { text: 'Decreased O₂ use by the tissues', why: 'That is hypoxia.' },
        { text: 'Decreased arterial PO₂', why: 'Correct. Hypoxemia = low PaO₂, a failure of the respiratory system (external respiration).' },
        { text: 'Decreased hemoglobin concentration', why: 'That is anemia, which lowers O₂ content without lowering PaO₂.' },
        { text: 'Decreased tissue blood flow', why: 'That is ischemia, causing circulatory hypoxia.' },
        { text: 'Inability of mitochondria to use O₂', why: 'Histotoxic hypoxia.' },
      ],
      answer: 1,
      explanation: 'Hypoxemia (low PaO₂) is only one cause of tissue hypoxia.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which pattern is expected in cyanide poisoning?',
      choices: [
        { text: 'Low PaO₂, low CaO₂, low delivery, normal use', why: 'Hypoxic hypoxia.' },
        { text: 'Normal PaO₂, low CaO₂, normal use', why: 'Anemic hypoxia (anemia, CO).' },
        { text: 'Normal PaO₂, normal CaO₂, low delivery', why: 'Circulatory hypoxia.' },
        { text: 'Normal PaO₂, normal CaO₂, normal delivery, low O₂ use', why: 'Correct. Histotoxic hypoxia: cyanide blocks complex IV, so cells cannot use the O₂ delivered.' },
        { text: 'High PaO₂, high CaO₂, high use', why: 'Not a hypoxia pattern.' },
      ],
      answer: 3,
      explanation: 'Because tissues cannot extract O₂, venous blood stays highly saturated and lactic acidosis develops.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'An uncorrected left-to-right shunt primarily causes:',
      choices: [
        { text: 'Immediate systemic hypoxemia and early cyanosis', why: 'That is a right-to-left shunt.' },
        { text: 'Volume overload of the circuit receiving the extra flow, with late cyanosis', why: 'Correct. Oxygenated blood recirculates through the lungs; the extra volume causes heart failure and, eventually, pulmonary hypertension.' },
        { text: 'Paradoxical emboli to the brain', why: 'Requires right-to-left passage.' },
        { text: 'Decreased pulmonary blood flow', why: 'Pulmonary flow is increased.' },
        { text: 'No hemodynamic consequence', why: 'Large shunts cause volume overload and heart failure.' },
      ],
      answer: 1,
      explanation: 'Cyanosis appears late only if pulmonary pressures rise enough to reverse the shunt (Eisenmenger).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Failure of the left ventricle backs blood up into which circulation, producing which sign?',
      choices: [
        { text: 'Systemic veins → peripheral edema', why: 'That is right ventricular failure.' },
        { text: 'Pulmonary circulation → pulmonary edema', why: 'Correct. The LV is fed by the pulmonary veins, so pressure backs up into the lungs.' },
        { text: 'Portal circulation → ascites', why: 'Ascites from congestion reflects right-sided failure or liver disease.' },
        { text: 'Coronary circulation → angina', why: 'Not the back-pressure pathway.' },
        { text: 'Cerebral circulation → stroke', why: 'Not a back-pressure effect.' },
      ],
      answer: 1,
      explanation: 'A failing ventricle backs blood into the circuit that drains into it.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In anaphylactic (distributive) shock, cardiac output falls mainly because:',
      choices: [
        { text: 'Histamine directly depresses myocardial contractility', why: 'Not the primary mechanism in the lecture; the problem is the container, not the pump.' },
        { text: 'Blood volume is lost from the body', why: 'That is hypovolemic shock; in distributive shock volume is initially normal.' },
        { text: 'All parallel beds open, blood pools, and venous return and preload fall', why: 'Correct. The vascular container exceeds the blood volume, so VR ↓ → preload ↓ → SV ↓ → CO ↓.' },
        { text: 'Arterioles constrict, raising afterload', why: 'Arterioles dilate in anaphylaxis.' },
        { text: 'The pulmonary circulation is obstructed', why: 'That is obstructive shock (e.g., massive PE).' },
      ],
      answer: 2,
      explanation: 'Humans lack the blood to fill all beds at once, so widespread vasodilation causes pooling.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old man is brought in from a garage where he was running a generator. He has a headache, confusion and nausea. BP 128/80, HR 110, RR 22. Pulse oximetry reads 99%. ABG: PaO₂ 98 mmHg. Co-oximetry shows carboxyhemoglobin 28%. Which best describes his hypoxia?',
      choices: [
        { text: 'Hypoxic hypoxia from impaired gas exchange', why: 'His PaO₂ is normal, so the lungs are exchanging gas normally.' },
        { text: 'Circulatory hypoxia from low cardiac output', why: 'BP and HR suggest adequate (even high) output; flow is not the problem.' },
        { text: 'Anemic hypoxia: normal PaO₂ but low O₂ content and impaired unloading', why: 'Correct. CO occupies Hb binding sites (↓ CaO₂) and left-shifts the curve; PaO₂ reflects dissolved O₂ and stays normal.' },
        { text: 'Histotoxic hypoxia from blocked cytochrome oxidase', why: 'CO has some mitochondrial effects, but the dominant board mechanism is reduced O₂ content; cyanide is the classic histotoxic agent.' },
        { text: 'No hypoxia, since the saturation is 99%', why: 'Standard pulse oximetry cannot tell COHb from oxyHb and reads falsely normal.' },
      ],
      answer: 2,
      explanation: 'Treat with 100% O₂ (hyperbaric for severe cases), which shortens COHb half-life.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 62-year-old woman in the ICU has been on a nitroprusside infusion for 3 days for a hypertensive emergency. She becomes confused and tachypneic. ABG: pH 7.21, PaO₂ 104 mmHg, lactate 9 mmol/L. Central venous O₂ saturation is 88% (normal ~70%). What is the mechanism of her hypoxia?',
      choices: [
        { text: 'Ventilation–perfusion mismatch lowering PaO₂', why: 'PaO₂ is normal.' },
        { text: 'Low cardiac output with increased O₂ extraction', why: 'That would make venous saturation low, not high.' },
        { text: 'Reduced hemoglobin O₂ content', why: 'Nothing suggests anemia, and anemic hypoxia also lowers venous saturation through higher extraction.' },
        { text: 'Inhibition of mitochondrial O₂ use (histotoxic hypoxia)', why: 'Correct. Cyanide from nitroprusside blocks complex IV; O₂ is delivered but not extracted, so venous O₂ stays high and lactate rises.' },
        { text: 'Right-to-left intracardiac shunt', why: 'That would lower arterial saturation and PaO₂.' },
      ],
      answer: 3,
      explanation: 'High venous O₂ saturation with lactic acidosis is the histotoxic signature. Treat with hydroxocobalamin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'Minutes after a bee sting, a 30-year-old woman has diffuse urticaria, warm flushed skin and wheezing. BP 70/35, HR 132. Her neck veins are flat. Which mechanism best explains her low blood pressure?',
      choices: [
        { text: 'Loss of blood volume from the circulation', why: 'Some fluid leaks from capillaries, but the main problem is that the container suddenly enlarged, not that she lost blood.' },
        { text: 'Widespread vasodilation lowering TPR, plus venous pooling that lowers venous return and preload', why: 'Correct. Opening all parallel beds lowers TPR, and pooling lowers preload and CO; with MAP = CO × TPR, both fall.' },
        { text: 'Acute left ventricular pump failure', why: 'Cardiogenic shock gives cold skin and distended neck veins with pulmonary congestion.' },
        { text: 'Obstruction to pulmonary outflow', why: 'Obstructive shock gives distended neck veins.' },
        { text: 'Bradycardia from vagal activation', why: 'She is tachycardic.' },
      ],
      answer: 1,
      explanation: 'Distributive shock: warm skin and flat neck veins. Treat with IM epinephrine (α₁ constricts vessels; β effects support the heart and airways).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old woman develops sudden right arm weakness and aphasia 2 days after a long flight. Her left calf is swollen and tender. Bubble echocardiography shows saline bubbles crossing from the right to the left atrium. What explains the stroke?',
      choices: [
        { text: 'A left atrial thrombus from atrial fibrillation', why: 'Possible in general, but the calf DVT and interatrial bubble passage point to a venous source.' },
        { text: 'A venous thrombus that crossed a patent foramen ovale (paradoxical embolism)', why: 'Correct. A venous clot normally stops in the lungs; a right-to-left shunt lets it bypass the pulmonary capillaries and enter the systemic circulation.' },
        { text: 'Pulmonary embolism causing hypoxic brain injury', why: 'Focal deficits like aphasia indicate an embolus in a cerebral artery, not global hypoxia.' },
        { text: 'A left-to-right shunt overloading the left heart', why: 'The bubbles crossed right to left.' },
        { text: 'Carotid atherosclerosis', why: 'Unlikely at 34 with this setting.' },
      ],
      answer: 1,
      explanation: 'Emboli lodge in the first capillary bed downstream of their origin unless a right-to-left shunt lets them skip the lungs.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 22-year-old with an unrepaired ventricular septal defect, acyanotic as a child, now has exertional dyspnea, central cyanosis, digital clubbing and a hematocrit of 61%. Echocardiography shows severe pulmonary hypertension with bidirectional flow across the VSD. What explains the late cyanosis?',
      choices: [
        { text: 'Years of excess pulmonary flow remodeled the pulmonary arterioles, raising right-sided pressure until the shunt reversed', why: 'Correct. Eisenmenger syndrome: the left-to-right shunt becomes right-to-left, causing hypoxemia, polycythemia and clubbing.' },
        { text: 'The VSD has closed spontaneously', why: 'A closed VSD would not cause cyanosis or shunting.' },
        { text: 'Left ventricular failure causing pulmonary edema', why: 'Edema can lower PaO₂, but the echo shows reversed shunting from pulmonary hypertension.' },
        { text: 'Iron-deficiency anemia', why: 'His hematocrit is high (secondary polycythemia).' },
        { text: 'Histotoxic hypoxia', why: 'No toxin; the problem is mixing of deoxygenated blood.' },
      ],
      answer: 0,
      explanation: 'Left-to-right shunts cause volume overload first and cyanosis late; once Eisenmenger develops, closure is contraindicated.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 25-year-old runner at rest has HR 60, SV 80 mL and MAP 90 mmHg. During a hard run, HR is 170, SV 115 mL and MAP 110 mmHg. Assuming CVP ≈ 0, what happened to total peripheral resistance?',
      choices: [
        { text: 'It rose about twofold', why: 'MAP rose only 22% while CO quadrupled, so TPR must have fallen.' },
        { text: 'It stayed the same', why: 'Then MAP would have quadrupled along with CO.' },
        { text: 'It fell to roughly one-third of its resting value', why: 'Correct. Rest: CO 4.8 L/min, TPR ≈ 18.8. Exercise: CO ≈ 19.6 L/min, TPR ≈ 5.6, about 30% of rest, from metabolic vasodilation in active muscle.' },
        { text: 'It fell to nearly zero', why: 'TPR fell substantially but is still about 5–6 mmHg·min/L.' },
        { text: 'It cannot be calculated without blood viscosity', why: 'TPR = MAP/CO is calculated directly from the measured values.' },
      ],
      answer: 2,
      explanation: 'Exercise: CO rises a lot, TPR falls a lot, and MAP rises modestly.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 68-year-old man with long-standing COPD has bilateral pitting ankle edema, jugular venous distension to the angle of the jaw and tender hepatomegaly. His lungs are hyperinflated without crackles. Where is the primary failure, and why do these signs appear?',
      choices: [
        { text: 'Left ventricle; blood backs up into the pulmonary veins', why: 'That would cause pulmonary edema with crackles, which he lacks.' },
        { text: 'Right ventricle; blood backs up into the systemic veins', why: 'Correct. Cor pulmonale: RV failure raises systemic venous pressure, causing JVD, hepatic congestion and peripheral edema.' },
        { text: 'Aortic valve; low runoff into systemic arteries', why: 'Would not produce systemic venous congestion.' },
        { text: 'Systemic arterioles; excessive dilation', why: 'Would produce low TPR, not venous congestion.' },
        { text: 'Lymphatic obstruction in the legs only', why: 'Does not explain JVD or hepatomegaly.' },
      ],
      answer: 1,
      explanation: 'A failing ventricle backs blood up into the circuit that drains into it; for the RV that is the systemic venous system.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 40-year-old man loses about 700 mL of blood from a scalp laceration. HR 108, BP 118/86, skin cool. Which response most directly preserves his preload despite the loss?',
      choices: [
        { text: 'Vasodilation of skeletal muscle arterioles', why: 'This would lower TPR and BP; hemorrhage triggers constriction.' },
        { text: 'Sympathetic venoconstriction shifting blood from the venous reservoir toward the heart', why: 'Correct. Veins hold ~64–65% of blood volume; α₁ venoconstriction lowers their capacity and raises venous return.' },
        { text: 'Increased pulmonary vascular compliance', why: 'Would pool blood in the lungs rather than return it to the LV.' },
        { text: 'Release of ANP from the atria', why: 'ANP is released by atrial stretch (volume excess) and promotes natriuresis; it would worsen volume loss.' },
        { text: 'Increased aortic elasticity', why: 'Aortic elasticity is a structural property that does not change acutely.' },
      ],
      answer: 1,
      explanation: 'Venoconstriction plus tachycardia and arteriolar constriction maintain MAP early in hemorrhage; the narrowed pulse pressure (32) reflects reduced SV with high TPR.',
      omm: false,
    },
  ],
};
