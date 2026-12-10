// Source: FMM2/Physiology_export (1).zip › PHY#14 - Regulation of the Peripheral Circulation - Intrinsic control 2026.pptx — Robert A. Johnson (50 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const autoregSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autoregulation and the myogenic response. In a rigid tube, flow rises in a straight line with perfusion pressure. In an autoregulating organ such as kidney, brain or heart, flow stays nearly constant across a range of perfusion pressures (roughly 60 to 160 mmHg), because rising pressure stretches the arteriolar wall, opens stretch-activated cation channels, depolarizes the smooth muscle, opens L-type calcium channels and causes vasoconstriction; the rise in resistance offsets the rise in pressure. Below and above the range, flow follows pressure.">
<style>
.au-t{fill:var(--ink);font-size:13px;font-weight:700}
.au-n{fill:var(--ink);font-size:12px;font-weight:700}
.au-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="au-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c4)"/></marker></defs>
<text class="au-t" x="215" y="20" text-anchor="middle">Autoregulation of blood flow</text>
<rect x="157" y="40" width="145" height="200" fill="var(--fill5)"/>
<text class="au-s" x="230" y="56" text-anchor="middle">autoregulatory range</text>
<line x1="70" y1="40" x2="70" y2="240" stroke="var(--line)"/>
<line x1="70" y1="240" x2="360" y2="240" stroke="var(--line)"/>
<line x1="70" y1="240" x2="330" y2="60" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="au-s" x="250" y="96" text-anchor="end">rigid tube: flow ∝ pressure</text>
<path d="M70,240 L157,156 L302,140 L360,84" fill="none" stroke="var(--c4)" stroke-width="3.5"/>
<text class="au-n" x="230" y="134" text-anchor="middle">flow ≈ constant</text>
<text class="au-s" x="157" y="256" text-anchor="middle">~60</text>
<text class="au-s" x="302" y="256" text-anchor="middle">~160</text>
<text class="au-s" x="215" y="276" text-anchor="middle">Perfusion pressure (mmHg; range is organ-specific, beyond)</text>
<text class="au-s" x="56" y="140" text-anchor="middle" transform="rotate(-90 56 140)">Blood flow</text>
<text class="au-t" x="530" y="20" text-anchor="middle">Myogenic response</text>
<g fill="var(--fill4)" stroke="var(--c4)">
<rect x="410" y="32" width="240" height="34" rx="8"/>
<rect x="410" y="80" width="240" height="34" rx="8"/>
<rect x="410" y="128" width="240" height="34" rx="8"/>
<rect x="410" y="176" width="240" height="34" rx="8"/>
<rect x="410" y="224" width="240" height="34" rx="8"/>
</g>
<text class="au-n" x="530" y="54" text-anchor="middle">↑ Perfusion pressure</text>
<text class="au-s" x="530" y="101" text-anchor="middle">↑ Transmural pressure stretches the wall</text>
<text class="au-s" x="530" y="149" text-anchor="middle">Stretch-activated channels → depolarization</text>
<text class="au-s" x="530" y="197" text-anchor="middle">L-type Ca²⁺ channels open → ↑ [Ca²⁺]ᵢ</text>
<text class="au-n" x="530" y="246" text-anchor="middle">Constriction: ↑ R offsets ↑ P</text>
<g stroke="var(--c4)" stroke-width="2" marker-end="url(#au-ar)"><line x1="530" y1="66" x2="530" y2="78"/><line x1="530" y1="114" x2="530" y2="126"/><line x1="530" y1="162" x2="530" y2="174"/><line x1="530" y1="210" x2="530" y2="222"/></g>
<text class="au-s" x="530" y="278" text-anchor="middle">Endothelium-independent; prominent in kidney, brain, heart</text>
</svg>`;

const endoSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Endothelium-derived vasoactive factors. Shear stress and receptor agonists such as bradykinin (B2), histamine (H1) and acetylcholine (M3) raise endothelial calcium-calmodulin, activating endothelial nitric oxide synthase, which converts L-arginine to NO plus citrulline. NO diffuses to the smooth muscle, activates soluble guanylyl cyclase, raises cGMP and protein kinase G, and relaxes the muscle. Cyclooxygenase turns arachidonic acid into prostacyclin (PGI2), which raises cAMP in smooth muscle and relaxes it. Endothelin-1 acts on ETA receptors on smooth muscle through Gq and calcium to cause strong constriction.">
<style>
.eo-t{fill:var(--ink);font-size:13px;font-weight:700}
.eo-n{fill:var(--ink);font-size:12px;font-weight:700}
.eo-s{fill:var(--muted);font-size:10.5px}
</style>
<defs>
<marker id="eo-ag" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c3)"/></marker>
<marker id="eo-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c1)"/></marker>
<marker id="eo-ak" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink)"/></marker>
</defs>
<text class="eo-t" x="340" y="18" text-anchor="middle">What the endothelium tells the smooth muscle</text>
<text class="eo-s" x="30" y="36">Lumen: shear stress (flow) · bradykinin (B₂) · histamine (H₁) · ACh (M₃, pharmacologic) · thrombin</text>
<rect x="20" y="46" width="640" height="104" rx="8" fill="var(--fill2)" stroke="var(--c2)"/>
<text class="eo-n" x="34" y="66">Endothelial cell</text>
<text class="eo-s" x="34" y="84">Gq → ↑ Ca²⁺–calmodulin</text>
<text class="eo-s" x="34" y="98">(shear: Akt → eNOS)</text>
<line x1="200" y1="90" x2="224" y2="90" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#eo-ak)"/>
<rect x="228" y="62" width="160" height="56" rx="6" fill="var(--paper)" stroke="var(--c3)"/>
<text class="eo-n" x="308" y="82" text-anchor="middle">eNOS</text>
<text class="eo-s" x="308" y="98" text-anchor="middle">L-arginine → NO + citrulline</text>
<text class="eo-s" x="308" y="111" text-anchor="middle">(original "EDRF")</text>
<rect x="400" y="62" width="120" height="56" rx="6" fill="var(--paper)" stroke="var(--c3)"/>
<text class="eo-n" x="460" y="82" text-anchor="middle">COX</text>
<text class="eo-s" x="460" y="98" text-anchor="middle">arachidonic acid</text>
<text class="eo-s" x="460" y="111" text-anchor="middle">→ PGI₂</text>
<rect x="532" y="62" width="116" height="56" rx="6" fill="var(--paper)" stroke="var(--c1)"/>
<text class="eo-n" x="590" y="82" text-anchor="middle">Endothelin-1</text>
<text class="eo-s" x="590" y="98" text-anchor="middle">peptide; most potent</text>
<text class="eo-s" x="590" y="111" text-anchor="middle">vasoconstrictor</text>
<line x1="308" y1="120" x2="308" y2="196" stroke="var(--c3)" stroke-width="3" marker-end="url(#eo-ag)"/>
<text class="eo-n" x="316" y="168">NO (gas)</text>
<line x1="460" y1="120" x2="460" y2="196" stroke="var(--c3)" stroke-width="3" marker-end="url(#eo-ag)"/>
<text class="eo-n" x="468" y="168">PGI₂</text>
<line x1="590" y1="120" x2="590" y2="196" stroke="var(--c1)" stroke-width="3" marker-end="url(#eo-ar)"/>
<text class="eo-n" x="598" y="168">ET-1</text>
<rect x="20" y="200" width="640" height="104" rx="8" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="eo-n" x="34" y="222">Vascular smooth muscle</text>
<text class="eo-s" x="308" y="226" text-anchor="middle">soluble guanylyl cyclase</text>
<text class="eo-s" x="308" y="240" text-anchor="middle">GTP → cGMP → PKG</text>
<text class="eo-s" x="308" y="254" text-anchor="middle">↓ Ca²⁺, MLCP active</text>
<text class="eo-n" x="308" y="276" text-anchor="middle">RELAX</text>
<text class="eo-s" x="460" y="226" text-anchor="middle">IP receptor → Gs</text>
<text class="eo-s" x="460" y="240" text-anchor="middle">cAMP → PKA</text>
<text class="eo-s" x="460" y="254" text-anchor="middle">MLCK inhibited</text>
<text class="eo-n" x="460" y="276" text-anchor="middle">RELAX</text>
<text class="eo-s" x="590" y="226" text-anchor="middle">ETA receptor → Gq</text>
<text class="eo-s" x="590" y="240" text-anchor="middle">IP₃ → ↑ Ca²⁺</text>
<text class="eo-s" x="590" y="254" text-anchor="middle">→ MLCK</text>
<text class="eo-n" x="590" y="276" text-anchor="middle">CONTRACT</text>
<text class="eo-s" x="34" y="250">Drugs (beyond): nitrates and</text>
<text class="eo-s" x="34" y="264">nitroprusside give NO; sildenafil</text>
<text class="eo-s" x="34" y="278">blocks PDE5 (keeps cGMP); bosentan</text>
<text class="eo-s" x="34" y="292">blocks ETA (pulmonary HTN)</text>
</svg>`;

export default {
  summary: [
    'Cardiac output is **distributed** among parallel organs according to each organ’s **resistance**, which is set by its **arteriolar tone**. Distribution depends on **metabolic demand** and on how **vital** the organ is right now. In exercise (strong sympathetic drive): **brain unchanged**; **GI tract, liver and kidneys ↓**; **skeletal muscle, heart and skin ↑**.',
    'Arteriolar constriction **raises arterial pressure** (only if widespread) but **lowers capillary pressure** downstream; dilation does the reverse. **Systemic** regulators (sympathetic α₁/β, epinephrine, Ang II, vasopressin, ANP) set **TPR**; **local** regulators (myogenic, endothelial, metabolic) match **tissue flow to need**. During sympathetic activation, systemic control **overrides** local needs in **non-vital** beds (gut), while local control **overrides** systemic control in **vital** beds (**heart, brain**): coronary α₁ receptors exist but do not keep the coronaries constricted.',
    'Vascular smooth muscle tone is graded by **intracellular Ca²⁺** (voltage-gated channels, receptor-operated channels, IP₃-mediated SR release; no action potentials). **cAMP** (β₂, PGI₂, PDE inhibitors) and **cGMP** (NO) promote **relaxation**.',
    '**Myogenic response**: ↑ transmural pressure → stretch → depolarization → Ca²⁺ → **constriction**, independent of endothelium. It underlies **autoregulation** (flow held nearly constant over a range of perfusion pressures), notably in **kidney, brain, heart**.',
    '**Endothelium**: **NO** (EDRF; eNOS; triggered by **shear stress** [flow-induced dilation], bradykinin, histamine, ACh-M₃ → cGMP), **PGI₂** (vasodilator, anti-platelet) vs platelet **TXA₂** (constrictor), and **endothelin-1** (most potent constrictor; ETA; pulmonary hypertension). **Endothelial dysfunction = impaired NO** → atherosclerosis, hypertension, diabetic vasculopathy, erectile dysfunction. **Metabolic regulation** (↓ PO₂, adenosine, H⁺/lactate, ↑ CO₂, K⁺) is the **most important** match of flow to demand: **active** and **reactive hyperemia**.',
  ],
  sections: [
    {
      id: 'distribution',
      title: 'Distribution of blood flow',
      nodes: [
        {
          type: 'list',
          items: [
            'Distribution of cardiac output changes dynamically with the body’s needs; it is controlled by **systemic and local** mechanisms.',
            'Flow to an organ reflects (a) its **metabolic demand** and (b) the **necessity of its function** for current needs, sometimes for survival.',
            'Because organs are in **parallel**, each organ’s share of CO depends on its **vascular resistance** relative to the others.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Resting distribution of cardiac output among parallel organs (percent of CO, mL/min and mL/min/100 g).', identify: ['Brain', 'Heart', 'Kidneys', 'Liver and gut', 'Skeletal muscle', 'Skin'] },
        {
          type: 'table',
          head: ['Organ', 'Exercise vs rest', 'Why'],
          rows: [
            ['**Brain**', '**Unchanged**', 'Vital organ; strong autoregulation'],
            ['**GI tract, liver**', '**↓**', 'Active mainly in parasympathetic "rest and digest"; sympathetic α₁ constriction'],
            ['**Kidneys**', '**↓**', 'Filtering makes urine (fluid loss); turned down to conserve volume'],
            ['**Skin**', '**↑**', 'Thermoregulation: heat loss'],
            ['**Skeletal muscle**', '**↑↑**', 'Does the work: metabolic vasodilation overrides sympathetic tone'],
            ['**Heart**', '**↑**', 'Works much harder to raise CO; local metabolic control'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Redistribution of cardiac output during exercise vs rest: brain unchanged, gut and kidney reduced, muscle, heart and skin increased.', identify: ['Brain', 'Digestive tract', 'Kidneys', 'Skin', 'Skeletal muscle', 'Heart'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Skin flow in exercise is biphasic',
          text: 'At the **start** of exercise, sympathetic α₁ constriction **reduces** skin flow; only as core temperature rises does **thermoregulatory** vasodilation take over and skin flow climb. In very heavy exercise in the heat, skin and muscle compete for a limited CO, which is why heat exhaustion occurs (beyond).',
        },
      ],
    },
    {
      id: 'hierarchy',
      title: 'Arteriolar tone: systemic vs local control',
      nodes: [
        {
          type: 'list',
          items: [
            '**Long-term** BP regulation is **renal** (volume); **short-term** regulation acts on **cardiac performance** and on **blood flow distribution** via arteriolar tone.',
            'Arterioles are ~**70% of TPR** and the **largest pressure drop**; MAP = CO × TPR, and R ∝ 1/r⁴, so arteriolar radius is the fastest, most efficient control.',
          ],
        },
        {
          type: 'table',
          head: ['Arterioles', 'Arterial pressure', 'Capillary pressure'],
          rows: [
            ['**Constrict**', '↑ (only if widespread)', '**↓**'],
            ['**Dilate**', '↓ (only if widespread)', '**↑**'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Arteriolar constriction raises pressure upstream and lowers it downstream; dilation does the reverse.', identify: ['Arteriolar constriction', 'Arteriolar dilation', 'Capillary pressure'] },
        {
          type: 'table',
          head: ['Level', 'Regulators', 'Purpose'],
          rows: [
            ['**Systemic: neural**', 'Autonomic nervous system via **α₁** (constrict) and **β₂** (dilate) receptors', 'Set TPR, maintain MAP'],
            ['**Systemic: hormonal**', '**Epinephrine**, **angiotensin II**, **ADH (vasopressin)**, **ANP**', 'Set TPR and volume'],
            ['**Local: myogenic**', 'Stretch of smooth muscle', '**Autoregulation**'],
            ['**Local: endothelial**', '**NO** (hormones, **shear stress**), prostaglandins, endothelin', 'Flow-induced dilation, vascular health'],
            ['**Local: metabolic**', '**pH, PO₂, adenosine**, CO₂, K⁺, lactate', 'Match flow to metabolic demand'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Local factors adjust tissue flow to metabolic needs; humoral and neural factors adjust TPR to the body’s needs.', identify: ['Local factors', 'Humoral factors', 'Neural factors', 'Peripheral resistance'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Who wins when the two levels conflict?',
          text: 'During **sympathetic activation** (exercise, hemorrhage, fight-or-flight), **systemic control overrides local needs in non-vital tissues**: the gut and kidney are constricted even though they still need some flow. In **vital organs** (heart, brain), **local metabolic control overrides** systemic control: coronary arterioles have α₁ receptors, yet they dilate during sympathetic activation because the extra cardiac work produces vasodilator metabolites (adenosine) that override α₁ tone. This guarantees the heart and brain are fed first when CO is limited.',
        },
      ],
    },
    {
      id: 'vsm',
      title: 'Vascular smooth muscle signaling',
      nodes: [
        {
          type: 'list',
          items: [
            'Arteriolar tonic smooth muscle is **partly contracted at all times (basal vascular tone)**; local and systemic influences raise or lower tone from that basal state.',
            'It **does not depend on action potentials**; **incremental changes in intracellular Ca²⁺** are the main way tone (and resistance) is altered. Contraction is **proportional to [Ca²⁺]ᵢ**.',
            '**Three ways to raise [Ca²⁺]ᵢ**: (1) **voltage-gated Ca²⁺ channels** (depolarization: electromechanical coupling), (2) **receptor-operated Ca²⁺ channels**, (3) **Gq → PLC → IP₃ → SR Ca²⁺ release** (pharmacomechanical coupling).',
            '**cAMP and cGMP promote relaxation**. cAMP rises with **β₂ adrenergic stimulation** and **PDE inhibition**; cGMP rises with **NO** (soluble guanylyl cyclase) and natriuretic peptides.',
            'Vasoactive mediators come from the **smooth muscle itself** (myogenic), the **overlying endothelium**, and the **surrounding tissue** (metabolites); all converge on smooth muscle contractile state.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Electromechanical (voltage-gated Ca²⁺ channels, graded depolarization, not action potentials) and pharmacomechanical (receptor-operated channels, IP₃–SR release) coupling.', identify: ['Voltage-operated Ca²⁺ channel', 'Receptor-operated channel', 'IP₃ → SR Ca²⁺ release', 'Ca²⁺–calmodulin → MLCK'] },
        { type: 'slide', n: 23, caption: 'cAMP and cGMP promote smooth muscle relaxation; cAMP is raised by β₂ stimulation and PDE inhibition.', identify: ['cAMP', 'cGMP', 'β₂ receptor', 'Phosphodiesterase'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'cAMP has opposite effects in heart and vessels',
          text: 'In **cardiac muscle**, β₁ → cAMP → PKA **increases** contraction (more Ca²⁺). In **vascular (and airway) smooth muscle**, β₂ → cAMP → PKA **relaxes** (it inhibits MLCK and lowers Ca²⁺). That is why a PDE3 inhibitor such as **milrinone** is an **"inodilator"**: stronger heart, dilated vessels (beyond).',
        },
      ],
    },
    {
      id: 'myogenic',
      title: 'Myogenic response and autoregulation',
      nodes: [
        {
          type: 'list',
          items: [
            'The **myogenic response** is an **inherent property of vascular smooth muscle**, **independent of the endothelium**: increased **transmural pressure** (stretch) elicits **vasoconstriction**; decreased pressure elicits dilation.',
            'It contributes to **autoregulation**: changes in perfusion pressure evoke resistance changes that tend to **keep blood flow constant**.',
            'Organs of note: **kidney, brain, heart**.',
            'In a **rigid steel tube**, flow is directly proportional to perfusion pressure. In the **kidney**, pressure-related effects on flow are minimized **within the autoregulatory range**.',
          ],
        },
        { type: 'svg', title: 'Autoregulation and the myogenic mechanism', svg: autoregSvg },
        { type: 'slide', n: 27, caption: 'Myogenic response: arteriolar diameter falls as transmural pressure rises, whether or not the endothelium is intact.', identify: ['Endothelium intact', 'Endothelium removed', 'Diameter falls with pressure'] },
        { type: 'slide', n: 28, caption: 'Arteriole and capillary pressure: raising arterial pressure from 100 to 150 mmHg raises capillary pressure only transiently, until myogenic constriction restores it.', identify: ['Arteriolar constriction', 'Capillary pressure restored'] },
        { type: 'slide', n: 29, caption: 'Rigid tube (flow ∝ pressure) vs kidney (flow constant within the autoregulatory range).', identify: ['Static tube', 'Autoregulatory range'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Autoregulation in the clinic (beyond lecture)',
          items: [
            '**Brain** autoregulates over MAP ~**60–150 mmHg**. **Chronic hypertension shifts the curve right**, so lowering BP too fast to "normal" can cause cerebral ischemia in a chronic hypertensive; lower BP by no more than ~25% in the first hour of a hypertensive emergency.',
            '**Kidney** autoregulates renal blood flow and GFR over ~**80–180 mmHg** (myogenic + tubuloglomerular feedback).',
            'Cerebral flow is **most sensitive to PaCO₂**, not to metabolites or pressure: hyperventilation constricts cerebral arterioles (temporary ICP reduction).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'endothelium',
      title: 'Endothelium-mediated regulation',
      nodes: [
        {
          type: 'list',
          items: [
            'Endothelial cells produce vasoactive (dilator or constrictor) factors in response to **receptor** or **physical** stimulation.',
            'Includes **flow-induced dilation**: increased flow (**shear stress**) elicits vasodilation, mediated by **NO** and **prostaglandins**. In arterioles with **endothelial dysfunction (e.g., obesity)**, flow-induced dilation is lost.',
            'Key endothelium-derived factors: **(a) nitric oxide, (b) prostaglandins, (c) endothelin**.',
          ],
        },
        { type: 'svg', title: 'Endothelial NO, prostacyclin and endothelin', svg: endoSvg },
        {
          type: 'list',
          items: [
            '**NO** was first called **EDRF (endothelium-derived relaxing factor)**: acetylcholine relaxed an artery with intact endothelium but **constricted** an endothelium-**denuded** artery (ACh then acts directly on smooth muscle M₃ receptors).',
            'Receptors coupled to NO synthesis (Gq → ↑ endothelial Ca²⁺ → eNOS): **muscarinic M₃**, **histamine (H₁)**, **bradykinin (B₂)**, others.',
            'In the **airways**, ACh on smooth muscle M receptors → contraction. In the **vasculature**, ACh on **endothelial** M receptors → NO → relaxation. This is **not physiologic** (vessels receive little parasympathetic innervation); physiologically, **bradykinin and histamine** trigger the same pathway.',
            'Histamine and other mast-cell mediators in **type I hypersensitivity** cause hives, asthma and **anaphylactic shock**, a form of **distributive shock** with system-wide vasodilation.',
          ],
        },
        { type: 'slide', n: 33, caption: 'EDRF experiment: acetylcholine dilates an artery with intact endothelium but not a denuded artery.', identify: ['Endothelium intact: ACh dilates', 'Endothelium denuded: no dilation'] },
        { type: 'slide', n: 37, caption: 'Same agonist, opposite results: ACh contracts airway smooth muscle directly but relaxes vessels via endothelial NO.', identify: ['Airway smooth muscle M receptor: contraction', 'Endothelial M receptor → NO → relaxation'] },
        {
          type: 'table',
          head: ['Feature of endothelial dysfunction', 'Diseases it underlies'],
          rows: [
            ['**Impaired endothelium-dependent vasodilation** (↓ NO)', '**Atherosclerosis** (platelet aggregation, plaque formation, vascular remodeling)'],
            ['**Inflammation** (adhesion molecules, leukocyte adhesion)', '**Hypertension** and hypertensive end-organ damage'],
            ['**Atherosclerotic plaque formation**', '**Macro- and microvascular complications of diabetes**'],
            ['**Vascular remodeling**', '**Erectile dysfunction**'],
          ],
        },
        { type: 'slide', n: 44, caption: 'Flow-induced dilation: increasing flow dilates arterioles from lean animals (open circles) but not from obese animals with endothelial dysfunction (closed circles).', identify: ['Lean: dilation with flow', 'Obese: impaired (NO deficient)'] },
        {
          type: 'list',
          items: [
            '**Prostaglandins** come from **arachidonic acid** in the membrane; the first step is **cyclooxygenase (COX)**. **COX-1 and COX-2** are both blocked by **NSAIDs**; **COX-2 selective inhibitors** block only COX-2.',
            'Products act all over: uterus (labor), gastric mucosa (protection from ulcers), hypothalamus (fever).',
            'Two matter most for vascular tone: **prostacyclin (PGI₂)** from **endothelium** → **vasodilation** (and anti-platelet; signals through **cAMP**); **thromboxane A₂ (TXA₂)** from **platelets (COX-1)** → **vasoconstriction** (and platelet aggregation).',
            '**PGI₂ and PGE₂** dilate the **afferent arteriole** to help maintain **GFR**, especially when renal perfusion is low; **NSAIDs can reduce GFR → acute kidney injury**.',
          ],
        },
        { type: 'slide', n: 41, caption: 'Prostaglandin synthesis: arachidonic acid → COX → PGH₂ → prostacyclin (vasodilator) or thromboxane A₂ (vasoconstrictor).', identify: ['Arachidonic acid', 'COX-1 / COX-2', 'Prostacyclin (PGI₂)', 'Thromboxane A₂'] },
        {
          type: 'table',
          head: ['', 'COX-1', 'COX-2'],
          rows: [
            ['Main sites (lecture)', '**Stomach** (protective), **kidney** (vasodilator during failure), **platelets** (TXA₂)', '**Joints** (inflammation), **kidney** (vasodilator during failure), endothelium (PGI₂)'],
            ['Blocked by', '**Aspirin** (irreversible), **indomethacin**, other NSAIDs', 'Same NSAIDs + **COX-2 selective** (celecoxib; rofecoxib/Vioxx withdrawn 2004, beyond)'],
            ['Consequence of blocking', 'GI ulcers; ↓ platelet TXA₂ (aspirin’s anti-platelet effect)', '↓ inflammation; ↓ endothelial PGI₂ → **↑ MI and stroke risk** with COX-2 selectives'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Precision on the COX-2/PGI₂ point',
          text: 'The slides say PGI₂ is made "by COX-2" and TXA₂ "by COX-1." Endothelium actually uses **both isoforms** (shear stress strongly induces COX-2), whereas platelets have **only COX-1**. The clinical lesson stands: a **COX-2 selective** drug lowers endothelial **PGI₂** but **spares platelet TXA₂**, tipping the balance toward **vasoconstriction and thrombosis** (hence the cardiovascular events that pulled Vioxx). **Low-dose aspirin** does the reverse: platelets cannot make new COX, so TXA₂ stays suppressed for the platelet’s **~7–10-day life**, while endothelium regenerates COX and keeps making PGI₂ (beyond).',
        },
        {
          type: 'list',
          items: [
            '**Endothelin**: endothelium-derived **peptides**; **very potent vasoconstrictors** via **endothelin type A (ETA)** receptors on vascular smooth muscle; thought to play a role in **pulmonary hypertension**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Drugs on the endothelial pathways (beyond lecture)',
          items: [
            '**Nitrates, nitroprusside** → NO donors → cGMP (nitroprusside: cyanide toxicity).',
            '**Sildenafil/tadalafil** → PDE5 inhibition → cGMP ↑ (ED, pulmonary HTN). **Never with nitrates** (severe hypotension).',
            '**Bosentan, ambrisentan** → ETA antagonists (pulmonary arterial hypertension; hepatotoxic, teratogenic).',
            '**Epoprostenol, iloprost** → PGI₂ analogs (pulmonary HTN). **Alprostadil** (PGE₁) keeps a **PDA open**; **indomethacin** closes it.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'metabolic',
      title: 'Metabolic regulation and hyperemia',
      nodes: [
        {
          type: 'list',
          items: [
            '**Metabolic regulation is the most important mechanism matching blood flow to tissue metabolic demand.**',
            'Flow in a tissue is governed by its **metabolic activity**: increased activity → inadequate O₂ supply → formation of **vasodilator metabolites**: **hypoxia (low PO₂)**, **adenosine**, **lactate (H⁺)**, **K⁺** (and CO₂).',
            'In essential organs (**heart, brain**) metabolic regulation often **overrides all systemic mechanisms**: coronary arteries contain α₁ receptors but generally do not respond to sympathetic activation.',
            'Feedback loop: ↓ O₂ delivery or ↑ metabolism → ↓ tissue O₂ → relaxation of arterioles and precapillary sphincters → ↑ tissue blood flow → restores tissue O₂.',
          ],
        },
        {
          type: 'table',
          head: ['Local change', 'How it dilates'],
          rows: [
            ['**↓ PO₂**', '↓ intracellular ATP; ↑ **adenosine**, PGI₂ and NO release'],
            ['**↑ PCO₂**, **↓ pH**, ↑ **lactic acid**', '↓ extracellular pH'],
            ['**↑ extracellular K⁺**', 'Transient hyperpolarization (Kir channels, Na⁺/K⁺-ATPase) → closes voltage-gated Ca²⁺ channels'],
            ['**↓ intracellular ATP**', 'Opens **K_ATP** channels → hyperpolarization'],
            ['**↑ extracellular ATP/ADP**', 'Purinergic **P2Y** receptors (endothelial NO)'],
            ['**↑ adenosine**', '**A₂ receptors** → cAMP (key in **coronary** circulation)'],
          ],
        },
        { type: 'slide', n: 48, caption: 'Local metabolic changes that cause vasodilation and their mechanisms (Boron & Boulpaep table 20-9).', identify: ['↓ PO₂', '↑ PCO₂ / ↓ pH', '↑ K⁺', 'K_ATP channels', 'Adenosine A₂'] },
        {
          type: 'table',
          head: ['', 'Active (functional) hyperemia', 'Reactive hyperemia'],
          rows: [
            ['Trigger', '**Increased metabolic need** (muscle contraction, gland secretion)', '**Brief occlusion** of the arterial supply, then release'],
            ['Flow pattern', 'Rises and stays up **as long as activity continues**', '**Overshoot** far above baseline after release, then decays'],
            ['Mechanism', 'Metabolites produced by work', 'Metabolites accumulate (and myogenic tone falls) during occlusion; the "O₂ debt" is repaid'],
            ['Size', 'Proportional to activity', 'Proportional to the duration of occlusion'],
          ],
        },
        { type: 'slide', n: 47, caption: 'Reactive hyperemia after brief arterial occlusion vs active hyperemia during muscle stimulation.', identify: ['Reactive hyperemia', 'Active hyperemia', 'Artery occlusion', 'Muscle stimulation'] },
        { type: 'slide', n: 49, caption: 'Local feedback: ↓ O₂ delivery or ↑ metabolism → ↓ tissue O₂ → relaxation of metarterioles and precapillary sphincters → ↑ tissue blood flow.', identify: ['Metarteriole', 'Precapillary sphincter', 'Sidearm capillary', 'Tissue cells'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Organ-specific local controllers (beyond lecture)',
          items: [
            '**Heart**: adenosine, NO, ↓ O₂ (metabolic) dominate.',
            '**Brain**: **CO₂/pH** dominate (↑ CO₂ → dilation).',
            '**Skeletal muscle**: at rest sympathetic tone; during exercise **lactate, adenosine, K⁺**.',
            '**Kidney**: myogenic + tubuloglomerular feedback (autoregulation).',
            '**Lung**: **hypoxia CONSTRICTS** pulmonary arterioles (opposite of systemic) to divert flow to ventilated alveoli.',
            '**Skin**: sympathetic, temperature control.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'During strenuous exercise, blood flow to which organ remains essentially unchanged?',
      choices: [
        { text: 'Skeletal muscle', why: 'Rises many-fold.' },
        { text: 'Heart', why: 'Rises with cardiac work.' },
        { text: 'Kidney', why: 'Falls (sympathetic constriction).' },
        { text: 'Brain', why: 'Correct. A vital organ with strong autoregulation; flow is kept constant.' },
        { text: 'Gut', why: 'Falls.' },
      ],
      answer: 3,
      explanation: 'Redistribution: muscle, heart and skin up; gut, liver and kidney down; brain unchanged.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Constriction of the arterioles supplying a single vascular bed will:',
      choices: [
        { text: 'Raise capillary pressure in that bed', why: 'More pressure is dissipated upstream, so capillary pressure falls.' },
        { text: 'Lower capillary pressure in that bed, with little change in systemic arterial pressure', why: 'Correct. Arterial pressure only rises if constriction is widespread.' },
        { text: 'Lower arterial pressure', why: 'Constriction never lowers upstream pressure.' },
        { text: 'Raise flow through that bed', why: 'Higher resistance lowers flow.' },
        { text: 'Have no effect on that bed', why: 'It directly reduces flow and capillary pressure.' },
      ],
      answer: 1,
      explanation: 'Arteriolar tone has opposite effects on arterial and capillary pressure.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'During intense sympathetic activation, coronary arterioles dilate despite having α₁ receptors because:',
      choices: [
        { text: 'Coronary α₁ receptors are blocked by acetylcholine', why: 'No such blockade.' },
        { text: 'Local metabolic vasodilators produced by increased cardiac work override systemic α₁ constriction', why: 'Correct. In vital organs local control overrides systemic control.' },
        { text: 'Coronary vessels have no smooth muscle', why: 'They do.' },
        { text: 'Sympathetic nerves do not reach the heart', why: 'They do; they raise HR and contractility.' },
        { text: 'Norepinephrine causes coronary constriction only at rest', why: 'Not the explanation.' },
      ],
      answer: 1,
      explanation: 'Systemic regulation wins in non-vital beds; local regulation wins in the heart and brain.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which intracellular messenger promotes RELAXATION of vascular smooth muscle?',
      choices: [
        { text: 'IP₃', why: 'Releases SR Ca²⁺ → contraction.' },
        { text: 'Diacylglycerol', why: 'Activates PKC → contraction.' },
        { text: 'cGMP', why: 'Correct. Produced by soluble guanylyl cyclase in response to NO; activates PKG → relaxation.' },
        { text: 'Ca²⁺–calmodulin', why: 'Activates MLCK → contraction.' },
        { text: 'Rho-kinase', why: 'Inhibits MLCP → contraction.' },
      ],
      answer: 2,
      explanation: 'cAMP and cGMP promote relaxation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The myogenic response is best described as:',
      choices: [
        { text: 'Endothelium-dependent dilation in response to shear stress', why: 'That is flow-induced dilation.' },
        { text: 'Smooth muscle constriction in response to increased transmural pressure, independent of the endothelium', why: 'Correct.' },
        { text: 'Sympathetically mediated constriction', why: 'Neural, not myogenic.' },
        { text: 'Dilation in response to adenosine', why: 'Metabolic regulation.' },
        { text: 'Constriction caused by endothelin', why: 'Endothelium-mediated.' },
      ],
      answer: 1,
      explanation: 'The myogenic response contributes to autoregulation (kidney, brain, heart).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Autoregulation means that, within a certain range of perfusion pressures, an organ maintains nearly constant:',
      choices: [
        { text: 'Vascular resistance', why: 'Resistance changes in order to keep flow constant.' },
        { text: 'Blood flow', why: 'Correct.' },
        { text: 'Capillary oncotic pressure', why: 'Unrelated.' },
        { text: 'Arterial pressure', why: 'Arterial pressure is the variable that changes.' },
        { text: 'Metabolic rate', why: 'Not regulated by autoregulation.' },
      ],
      answer: 1,
      explanation: 'Flow = ΔP/R: as pressure rises, resistance rises proportionally.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Acetylcholine applied to an artery stripped of its endothelium causes:',
      choices: [
        { text: 'Dilation via NO', why: 'NO requires endothelium.' },
        { text: 'Constriction via smooth muscle muscarinic receptors', why: 'Correct. Without endothelium, ACh acts directly on smooth muscle (Gq) → contraction; this experiment revealed EDRF.' },
        { text: 'No response at all', why: 'Smooth muscle still responds.' },
        { text: 'Dilation via β₂ receptors', why: 'ACh is not a β agonist.' },
        { text: 'Dilation via prostacyclin', why: 'Endothelium-derived; absent here.' },
      ],
      answer: 1,
      explanation: 'With intact endothelium, ACh → endothelial M₃ → NO → relaxation.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Flow-induced (shear stress–induced) vasodilation is mediated mainly by:',
      choices: [
        { text: 'Endothelin-1', why: 'A constrictor.' },
        { text: 'Thromboxane A₂', why: 'A constrictor from platelets.' },
        { text: 'Nitric oxide and prostaglandins from the endothelium', why: 'Correct.' },
        { text: 'Norepinephrine', why: 'A constrictor (α₁).' },
        { text: 'Angiotensin II', why: 'A constrictor.' },
      ],
      answer: 2,
      explanation: 'It is impaired in endothelial dysfunction (e.g., obesity).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which pair correctly matches a prostanoid with its source and vascular effect?',
      choices: [
        { text: 'Prostacyclin: platelets; vasoconstriction', why: 'Prostacyclin comes from endothelium and dilates.' },
        { text: 'Thromboxane A₂: endothelium; vasodilation', why: 'TXA₂ comes from platelets and constricts.' },
        { text: 'Prostacyclin: endothelium; vasodilation', why: 'Correct. PGI₂ acts via cAMP; it also inhibits platelets.' },
        { text: 'Thromboxane A₂: platelets; vasodilation', why: 'TXA₂ constricts.' },
        { text: 'PGE₂: platelets; vasoconstriction', why: 'PGE₂ dilates the afferent arteriole.' },
      ],
      answer: 2,
      explanation: 'PGI₂ (endothelium, dilator) vs TXA₂ (platelet COX-1, constrictor).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The most potent endogenous vasoconstrictor produced by endothelium, implicated in pulmonary hypertension, acts via:',
      choices: [
        { text: 'Angiotensin II on AT1 receptors', why: 'Ang II is not endothelium-derived (formed by ACE in plasma/endothelium from renin products).' },
        { text: 'Endothelin-1 on ETA receptors', why: 'Correct.' },
        { text: 'Vasopressin on V₁ receptors', why: 'Pituitary hormone.' },
        { text: 'Thromboxane on TP receptors', why: 'From platelets.' },
        { text: 'NO on soluble guanylyl cyclase', why: 'NO is a dilator.' },
      ],
      answer: 1,
      explanation: 'ETA antagonists (bosentan) treat pulmonary arterial hypertension.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which local metabolic change causes arteriolar VASOCONSTRICTION in systemic tissues?',
      choices: [
        { text: 'Decreased PO₂', why: 'Dilates systemic arterioles.' },
        { text: 'Increased adenosine', why: 'Dilates.' },
        { text: 'Increased extracellular K⁺', why: 'Dilates (hyperpolarization).' },
        { text: 'Decreased H⁺ (alkalosis) and decreased CO₂', why: 'Correct. Removing acid metabolites raises tone; hypocapnia constricts, especially in the brain.' },
        { text: 'Increased lactate', why: 'Dilates.' },
      ],
      answer: 3,
      explanation: 'Metabolic vasodilators: ↓ O₂, ↑ CO₂, ↑ H⁺, ↑ K⁺, ↑ adenosine, lactate.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'After a 2-minute arterial occlusion is released, blood flow overshoots well above baseline before returning to normal. This is:',
      choices: [
        { text: 'Active hyperemia', why: 'Active hyperemia follows increased metabolic activity, not occlusion.' },
        { text: 'Reactive hyperemia', why: 'Correct. Metabolites accumulated during occlusion dilate the bed.' },
        { text: 'Autoregulatory escape', why: 'Not the term.' },
        { text: 'Myogenic constriction', why: 'Would lower flow.' },
        { text: 'Flow-induced constriction', why: 'Not a recognized response.' },
      ],
      answer: 1,
      explanation: 'The size and duration of reactive hyperemia scale with occlusion time.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 72-year-old woman with heart failure and chronic kidney disease (baseline creatinine 1.6 mg/dL) takes ibuprofen 800 mg three times daily for knee osteoarthritis. A week later her creatinine is 2.9 mg/dL. What mechanism explains the decline in GFR?',
      choices: [
        { text: 'Loss of prostaglandin-mediated afferent arteriolar dilation that was preserving GFR', why: 'Correct. In low-perfusion states PGI₂/PGE₂ keep the afferent arteriole open; NSAIDs remove this, so GFR falls.' },
        { text: 'Increased efferent arteriolar dilation', why: 'That is the ACE inhibitor mechanism.' },
        { text: 'Increased endothelial NO production', why: 'Would raise GFR.' },
        { text: 'Direct tubular obstruction by crystals', why: 'Not an ibuprofen mechanism.' },
        { text: 'Increased renal blood flow', why: 'Flow falls.' },
      ],
      answer: 0,
      explanation: 'NSAIDs can cause AKI, especially with heart failure, CKD, volume depletion, or ACEi/ARB + diuretic ("triple whammy").',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old man with rheumatoid arthritis took rofecoxib for 2 years before its withdrawal and then had an MI. Which imbalance explains the increased thrombotic risk of COX-2–selective inhibitors?',
      choices: [
        { text: 'Increased PGI₂ with decreased TXA₂', why: 'Reversed.' },
        { text: 'Suppressed endothelial PGI₂ while platelet TXA₂ (COX-1) is spared', why: 'Correct. Loss of the vasodilator/anti-platelet signal leaves the constrictor/pro-aggregation signal unopposed.' },
        { text: 'Irreversible acetylation of platelet COX-1', why: 'That is aspirin, which is anti-thrombotic.' },
        { text: 'Increased NO production', why: 'Would be protective.' },
        { text: 'Blockade of endothelin receptors', why: 'Not a COX-2 effect.' },
      ],
      answer: 1,
      explanation: 'COX-2 selectives spare the stomach but carry cardiovascular risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 66-year-old man with chronic stable angina asks whether he can use sildenafil for erectile dysfunction. He takes isosorbide mononitrate daily and carries sublingual nitroglycerin. What is the concern?',
      choices: [
        { text: 'Both drugs increase cGMP (nitrates make NO; sildenafil blocks its breakdown), causing profound vasodilation and hypotension', why: 'Correct. The combination is contraindicated.' },
        { text: 'Sildenafil blocks NO synthesis', why: 'It inhibits PDE5, increasing cGMP.' },
        { text: 'Nitrates increase PDE5 activity', why: 'No.' },
        { text: 'Sildenafil causes coronary vasoconstriction', why: 'It dilates.' },
        { text: 'There is no interaction', why: 'A dangerous interaction.' },
      ],
      answer: 0,
      explanation: 'Erectile dysfunction is itself often a marker of endothelial dysfunction (↓ NO).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 61-year-old man with long-standing poorly controlled hypertension presents with BP 230/130 and headache. His BP is lowered to 120/80 within 30 minutes; he then becomes confused and develops a left hemiparesis. What happened?',
      choices: [
        { text: 'His cerebral autoregulatory curve was shifted to higher pressures, so rapid lowering dropped cerebral flow below his autoregulatory range', why: 'Correct. Chronic hypertension resets autoregulation upward; BP should be lowered by ~25% in the first hour.' },
        { text: 'Hypertensive encephalopathy from persistently high pressure', why: 'His pressure was already lowered when symptoms began.' },
        { text: 'Endothelin-mediated vasospasm', why: 'Not the mechanism.' },
        { text: 'Increased cerebral blood flow causing edema', why: 'Flow fell.' },
        { text: 'Myogenic response failure from hypotension', why: 'The issue is the reset range, not total failure.' },
      ],
      answer: 0,
      explanation: 'Autoregulation keeps flow constant only within its range; outside it, flow follows pressure.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 52-year-old woman with obesity and type 2 diabetes has impaired flow-mediated brachial artery dilation on ultrasound. Which molecular defect best explains this finding?',
      choices: [
        { text: 'Excess endothelial NO production', why: 'Would enhance dilation.' },
        { text: 'Reduced bioavailability of endothelial NO (endothelial dysfunction)', why: 'Correct. Shear-stress–induced eNOS activation fails or NO is scavenged (oxidative stress).' },
        { text: 'Loss of the myogenic response', why: 'Myogenic responses are endothelium-independent.' },
        { text: 'Excess prostacyclin', why: 'Would dilate.' },
        { text: 'Decreased endothelin', why: 'Would favor dilation.' },
      ],
      answer: 1,
      explanation: 'Endothelial dysfunction underlies atherosclerosis, hypertension and diabetic vascular complications.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old man has a blood pressure cuff inflated on his forearm above systolic for 3 minutes during a study. When it is released, forearm blood flow rises to 5 times baseline and returns to normal over the next 2 minutes. Which mechanism explains the response?',
      choices: [
        { text: 'Sympathetic β₂ activation', why: 'Systemic; does not explain the occlusion-dependent overshoot.' },
        { text: 'Accumulation of vasodilator metabolites (adenosine, H⁺, K⁺, ↓ O₂) during ischemia, plus relaxed myogenic tone', why: 'Correct. Reactive hyperemia.' },
        { text: 'Increased endothelin', why: 'Would constrict.' },
        { text: 'Increased blood viscosity', why: 'Would reduce flow.' },
        { text: 'Angiotensin II', why: 'A constrictor.' },
      ],
      answer: 1,
      explanation: 'Reactive hyperemia repays the O₂ debt incurred during occlusion.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 34-year-old woman with progressive exertional dyspnea is diagnosed with idiopathic pulmonary arterial hypertension on right heart catheterization. Her plasma endothelin-1 is elevated. Which drug class directly targets this pathway?',
      choices: [
        { text: 'β-blockers', why: 'Not a PAH therapy.' },
        { text: 'Endothelin receptor (ETA) antagonists such as bosentan', why: 'Correct.' },
        { text: 'Thromboxane synthase inhibitors', why: 'Not standard PAH therapy.' },
        { text: 'COX-2 inhibitors', why: 'Would reduce PGI₂ and worsen PAH.' },
        { text: 'α₁ agonists', why: 'Constrictors.' },
      ],
      answer: 1,
      explanation: 'PAH therapies target three pathways: endothelin (bosentan), NO–cGMP (sildenafil, riociguat) and prostacyclin (epoprostenol).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 25-year-old woman stung by a bee develops urticaria, wheezing and BP 74/40. Histamine released from mast cells acts on H₁ receptors on the endothelium. Which pathway mediates the vasodilation?',
      choices: [
        { text: 'H₁ → Gq → ↑ endothelial Ca²⁺ → eNOS → NO → smooth muscle cGMP → relaxation', why: 'Correct. The same endothelial pathway used by bradykinin and ACh.' },
        { text: 'H₁ on smooth muscle → cAMP → relaxation', why: 'The dominant vasodilator mechanism is endothelial NO.' },
        { text: 'Histamine blocks α₁ receptors', why: 'No.' },
        { text: 'Histamine stimulates endothelin release', why: 'Would constrict.' },
        { text: 'Histamine activates the myogenic response', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Widespread vasodilation (and capillary leak) → distributive shock; epinephrine reverses it.',
      omm: false,
    },
  ],
};
