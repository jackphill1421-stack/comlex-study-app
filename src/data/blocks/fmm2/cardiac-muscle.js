// Source: FMM2/Physiology_export (1).zip › PHY#13 - Cardiac muscle Fall 2026 DSR.pptx — Fruzsina K. Johnson, MD (45 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ecSvg = `
<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excitation-contraction coupling in skeletal versus cardiac muscle. Skeletal: the action potential on the T-tubule changes the shape of the dihydropyridine receptor, which is mechanically linked to the ryanodine receptor RyR1 on the sarcoplasmic reticulum; Ca2+ comes only from the SR and no Ca2+ enters from outside, so the Ca2+ released per action potential is fairly fixed. Cardiac: during the plateau, L-type Ca2+ channels let trigger Ca2+ enter; that Ca2+ opens RyR2 on the SR (calcium-induced calcium release), and the amount released varies, which is how contractility is graded. Relaxation: SERCA pumps Ca2+ back into the SR (braked by phospholamban, released by PKA), the Na+-Ca2+ exchanger moves 1 Ca2+ out for 3 Na+ in, and the plasma membrane Ca2+-ATPase pumps Ca2+ out.">
<style>
.cm-t{fill:var(--ink);font-size:13px;font-weight:700}
.cm-n{fill:var(--ink);font-size:12px;font-weight:700}
.cm-s{fill:var(--muted);font-size:10.5px}
</style>
<defs>
<marker id="cm-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c5)"/></marker>
<marker id="cm-ag" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--c3)"/></marker>
</defs>
<text class="cm-t" x="170" y="20" text-anchor="middle">Skeletal muscle</text>
<text class="cm-t" x="510" y="20" text-anchor="middle">Cardiac muscle</text>
<line x1="340" y1="10" x2="340" y2="370" stroke="var(--line)" stroke-dasharray="4 4"/>
<text class="cm-s" x="40" y="46">extracellular (inside T-tubule)</text>
<rect x="30" y="56" width="280" height="22" fill="var(--fill4)" stroke="var(--c4)"/>
<rect x="116" y="50" width="40" height="34" rx="4" fill="var(--c4)"/>
<text class="cm-s" x="200" y="71">DHPR = voltage sensor</text>
<line x1="136" y1="84" x2="136" y2="116" stroke="var(--ink)" stroke-width="3"/>
<text class="cm-s" x="146" y="104">mechanical link</text>
<rect x="30" y="122" width="280" height="22" fill="var(--fill2)" stroke="var(--c2)"/>
<rect x="116" y="116" width="40" height="34" rx="4" fill="var(--c2)"/>
<text class="cm-s" x="200" y="137">SR · RyR1</text>
<line x1="136" y1="152" x2="136" y2="200" stroke="var(--c5)" stroke-width="4" marker-end="url(#cm-ar)"/>
<text class="cm-n" x="148" y="182">Ca²⁺ from SR only</text>
<rect x="70" y="210" width="200" height="30" rx="6" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="cm-n" x="170" y="230" text-anchor="middle">Ca²⁺ → troponin C</text>
<text class="cm-s" x="170" y="264" text-anchor="middle">No Ca²⁺ enters from outside</text>
<text class="cm-s" x="170" y="280" text-anchor="middle">~same Ca²⁺ every action potential</text>
<text class="cm-s" x="170" y="296" text-anchor="middle">force graded by motor unit recruitment</text>
<text class="cm-s" x="170" y="312" text-anchor="middle">and summation/tetanus</text>
<text class="cm-s" x="452" y="40">extracellular Ca²⁺</text>
<rect x="370" y="56" width="280" height="22" fill="var(--fill4)" stroke="var(--c4)"/>
<rect x="420" y="50" width="40" height="34" rx="4" fill="var(--c4)"/>
<line x1="440" y1="34" x2="440" y2="110" stroke="var(--c5)" stroke-width="2.5" marker-end="url(#cm-ar)"/>
<text class="cm-s" x="388" y="100">L-type</text>
<text class="cm-s" x="446" y="100">trigger Ca²⁺</text>
<rect x="590" y="50" width="44" height="34" rx="4" fill="var(--c3)"/>
<text class="cm-s" x="612" y="71" text-anchor="middle" style="fill:var(--paper)">NCX</text>
<line x1="600" y1="96" x2="600" y2="40" stroke="var(--c3)" stroke-width="2.5" marker-end="url(#cm-ag)"/>
<text class="cm-s" x="608" y="40">1 Ca²⁺ out</text>
<text class="cm-s" x="542" y="98">3 Na⁺ in</text>
<rect x="370" y="122" width="280" height="22" fill="var(--fill2)" stroke="var(--c2)"/>
<rect x="420" y="116" width="40" height="34" rx="4" fill="var(--c2)"/>
<text class="cm-s" x="470" y="137">RyR2</text>
<rect x="560" y="116" width="54" height="34" rx="4" fill="var(--c3)"/>
<text class="cm-s" x="587" y="137" text-anchor="middle" style="fill:var(--paper)">SERCA</text>
<line x1="587" y1="196" x2="587" y2="154" stroke="var(--c3)" stroke-width="2.5" marker-end="url(#cm-ag)"/>
<text class="cm-s" x="598" y="176">PLB brake</text>
<text class="cm-s" x="598" y="190">(PKA lifts it)</text>
<line x1="440" y1="152" x2="440" y2="200" stroke="var(--c5)" stroke-width="5" marker-end="url(#cm-ar)"/>
<text class="cm-n" x="452" y="176">CICR</text>
<text class="cm-s" x="452" y="190">most Ca²⁺ from SR</text>
<rect x="400" y="210" width="200" height="30" rx="6" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="cm-n" x="500" y="230" text-anchor="middle">Ca²⁺ → troponin C</text>
<text class="cm-s" x="510" y="264" text-anchor="middle">Amount of trigger and stored Ca²⁺ varies</text>
<text class="cm-s" x="510" y="280" text-anchor="middle">→ peak [Ca²⁺] varies = contractility</text>
<text class="cm-s" x="510" y="296" text-anchor="middle">β₁ → PKA: ↑ L-type current, phospholamban off</text>
<text class="cm-s" x="510" y="312" text-anchor="middle">Digoxin: ↓ Na⁺/K⁺-ATPase → ↑ Na⁺ᵢ → less NCX efflux</text>
<text class="cm-s" x="340" y="344" text-anchor="middle">Relaxation (cardiac): SERCA (most), NCX and plasma membrane Ca²⁺-ATPase (PMCA)</text>
<text class="cm-s" x="340" y="360" text-anchor="middle">Long plateau → long refractory period → no summation or tetanus in the heart</text>
</svg>`;

const fsSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cardiac function (Frank-Starling) curves: stroke volume rises with end-diastolic volume (preload). Moving from point A to point B along one curve is a change in preload. Increased contractility or decreased afterload shifts the whole curve up (more stroke volume at every fiber length); decreased contractility or increased afterload shifts it down.">
<style>
.fk-t{fill:var(--ink);font-size:13px;font-weight:700}
.fk-n{fill:var(--ink);font-size:12px;font-weight:700}
.fk-s{fill:var(--muted);font-size:10.5px}
</style>
<text class="fk-t" x="340" y="18" text-anchor="middle">Preload moves you along a curve; contractility and afterload move the curve</text>
<line x1="80" y1="40" x2="80" y2="250" stroke="var(--line)"/>
<line x1="80" y1="250" x2="430" y2="250" stroke="var(--line)"/>
<text class="fk-s" x="255" y="272" text-anchor="middle">End-diastolic volume (preload: fiber length, LVEDP, LAP, CVP)</text>
<text class="fk-s" x="60" y="150" text-anchor="middle" transform="rotate(-90 60 150)">Stroke volume (or CO)</text>
<path d="M80,236 C140,120 240,70 420,60" fill="none" stroke="var(--c3)" stroke-width="3"/>
<path d="M80,240 C150,150 250,110 420,100" fill="none" stroke="var(--c2)" stroke-width="3"/>
<path d="M80,244 C170,190 270,170 420,165" fill="none" stroke="var(--c1)" stroke-width="3"/>
<circle cx="152" cy="172" r="5" fill="var(--ink)"/><text class="fk-n" x="140" y="168" text-anchor="end">A</text>
<circle cx="247" cy="128" r="5" fill="var(--ink)"/><text class="fk-n" x="240" y="120" text-anchor="end">B</text>
<path d="M160,166 Q200,140 238,132" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="247" y1="128" x2="247" y2="83" stroke="var(--c3)" stroke-width="1.5" stroke-dasharray="3 3"/>
<line x1="247" y1="128" x2="247" y2="176" stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="3 3"/>
<rect x="452" y="52" width="16" height="6" fill="var(--c3)"/>
<text class="fk-n" x="476" y="60">↑ contractility or ↓ afterload</text>
<text class="fk-s" x="476" y="75">sympathetic/β₁, digoxin, ↓ BP</text>
<rect x="452" y="100" width="16" height="6" fill="var(--c2)"/>
<text class="fk-n" x="476" y="108">Normal</text>
<text class="fk-s" x="476" y="123">A → B = Frank-Starling (↑ preload)</text>
<rect x="452" y="148" width="16" height="6" fill="var(--c1)"/>
<text class="fk-n" x="476" y="156">↓ contractility or ↑ afterload</text>
<text class="fk-s" x="476" y="171">heart failure, ischemia, acidosis,</text>
<text class="fk-s" x="476" y="185">hypoxia, β-blockers, hypertension</text>
<text class="fk-s" x="452" y="220">Heart rests BELOW optimal length (Lo),</text>
<text class="fk-s" x="452" y="234">on the steep ascending limb, so stretch</text>
<text class="fk-s" x="452" y="248">raises force (skeletal muscle rests at Lo)</text>
</svg>`;

export default {
  summary: [
    '**Cardiac muscle** is **striated** like skeletal muscle (sarcomeres, T-tubules, SR) but **involuntary** like smooth muscle. Cells are short, **branched**, usually with **one central nucleus**, and joined by **intercalated discs**: **desmosomes** (mechanical) and **gap junctions** (electrical), so the atria and the ventricles each act as a **functional syncytium**; the fibrous skeleton separates them except at the conduction system.',
    'Built for **oxidative metabolism**: mitochondria up to **30% of cell volume**, **myoglobin**, and **~70% O₂ extraction at rest**. Because extraction is near-maximal, more O₂ can only come from **more coronary flow (coronary reserve)**.',
    'Contractile myocytes have a **resting potential ≈ −90 mV** and a **200–300 ms action potential** with a **plateau (phase 2)** carried by **L-type Ca²⁺ channels (Cav1.2)**. The long plateau and refractory period last almost as long as the contraction, so cardiac muscle **cannot summate or tetanize**.',
    '**EC coupling**: skeletal DHPR is a voltage sensor **mechanically linked to RyR1** (no Ca²⁺ entry; fixed release). Cardiac **L-type channels let "trigger Ca²⁺" in → RyR2 opens → Ca²⁺-induced Ca²⁺ release**. Because trigger Ca²⁺ and SR stores vary, **peak [Ca²⁺] varies = contractility**. Relaxation: **SERCA** (braked by **phospholamban**), **Na⁺/Ca²⁺ exchanger**, **PMCA**. **β₁ → cAMP → PKA** phosphorylates L-type channels and phospholamban (stronger and faster). **Digoxin** blocks Na⁺/K⁺-ATPase → ↑ Na⁺ᵢ → less NCX Ca²⁺ efflux → more SR Ca²⁺.',
    '**Stroke volume = f(preload, contractility, afterload)**. The heart rests **below optimal length** on the steep limb of the length–tension curve, so **↑ preload (EDV) → ↑ SV (Frank-Starling)**. **Contractility** is length-independent: ↑ shifts the function curve **up**. **Afterload** (≈ aortic pressure/MAP, or the valve in severe **aortic stenosis**) shifts it **down**.',
  ],
  sections: [
    {
      id: 'structure',
      title: 'Cardiac muscle structure',
      nodes: [
        {
          type: 'table',
          head: ['Feature', 'Skeletal', 'Cardiac', 'Smooth'],
          rows: [
            ['Striations / sarcomeres', 'Yes', '**Yes**', 'No'],
            ['Control', 'Voluntary (somatic motor neurons)', '**Involuntary** (intrinsic pacemaker; ANS modulates)', 'Involuntary'],
            ['Cell shape, nuclei', 'Long, **multinucleated**, peripheral nuclei', '**Short, branched, 1 (–2) central nucleus**', 'Spindle, 1 central nucleus'],
            ['Cell-to-cell junctions', 'None (each fiber innervated)', '**Intercalated discs**: desmosomes + **gap junctions**', 'Gap junctions (single-unit)'],
            ['T-tubules / SR', 'Well developed, triads', 'Present; **SR less developed**, fewer T-tubule–SR contacts (dyads, beyond)', 'No T-tubules; caveolae; sparse SR'],
            ['Ca²⁺ source', '**SR only**', '**Extracellular trigger + SR (CICR)**', 'Extracellular + SR (IP₃)'],
            ['Ca²⁺ sensor', 'Troponin C', '**Troponin C**', '**Calmodulin → MLCK**'],
            ['Force grading', 'Recruitment, summation, tetanus', '**[Ca²⁺] (contractility) and length (Frank-Starling)**', 'Ca²⁺ and MLCK/MLCP balance'],
            ['Tetanus possible?', 'Yes', '**No** (long refractory period)', 'Tonic contraction'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Branching cardiac muscle cells joined by intercalated discs containing desmosomes and gap junctions.', identify: ['Intercalated disc', 'Branching fibers', 'Central nucleus', 'Gap junction', 'Desmosome'] },
        {
          type: 'list',
          items: [
            '**Desmosomes**: strong mechanical adhesion that keeps cells from being pulled apart during contraction.',
            '**Gap junctions** (electrical synapses; connexin 43, beyond): let action potentials spread cell to cell, so the **two atria** and the **two ventricles** each work as a unit (**functional syncytium**), like single-unit smooth muscle.',
            'Atria and ventricles are **electrically separated by the fibrous rings** holding the mitral and tricuspid valves; their **only functional connection is the conduction system** (AV node–His bundle). An accessory pathway across the rings = **WPW** (beyond).',
          ],
        },
        {
          type: 'table',
          head: ['Band', 'Contains', 'During contraction'],
          rows: [
            ['**Sarcomere**', 'Z disk to Z disk', 'Shortens'],
            ['**A band**', 'Full length of the **thick (myosin) filaments**', '**Does NOT shorten**'],
            ['**H band**', 'Central part of the A band with **thick filaments only** (no thin-filament overlap)', 'Shortens'],
            ['**M line**', 'Middle of the H band; anchors the middle of the thick filaments', '—'],
            ['**I band**', '**Thin filaments only** (no myosin); spans two sarcomeres with the Z disk in the middle', 'Shortens'],
          ],
        },
        { type: 'slide', n: 8, caption: 'Sarcomere: thin filaments anchored at Z disks, thick filaments centered on the M line and tethered to Z disks by titin.', identify: ['Z disk', 'A band', 'I band', 'H band', 'M line', 'Titin'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Precise definition of the H band',
          text: 'The slide defines the H band as "the portion of thick filaments with no myosin heads." That narrower central region is the **bare zone**. The **H band** is the part of the A band where thick filaments are **not overlapped by thin filaments**; it shrinks as thin filaments slide in. Mnemonic: "**HI** shrink, **A** stays" (H and I bands shorten; the A band does not).',
        },
        {
          type: 'list',
          items: [
            '**Thin filament**: **F-actin** (two intertwined strands of G-actin "pearls") plus **tropomyosin** (covers the myosin-binding sites) and **troponin**: **TnI** (inhibitory, with tropomyosin), **TnT** (attaches the complex to tropomyosin), **TnC** (binds **Ca²⁺**, initiates contraction).',
            '**Thick filament**: **myosin** (2 heavy chains forming the tail, 2 pairs of light chains in the head). Each head has an **actin-binding site** and an **ATPase site**. **Titin** anchors thick filaments to Z disks and gives passive elasticity (beyond: titin stiffness shapes diastolic filling).',
          ],
        },
        { type: 'slide', n: 9, caption: 'Thin filament: F-actin with tropomyosin and the troponin complex (TnI, TnT, TnC).', identify: ['F-actin', 'Tropomyosin', 'Troponin I', 'Troponin T', 'Troponin C'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cardiac troponins (beyond lecture)',
          text: '**Cardiac troponin I and T** isoforms differ from skeletal ones, so serum **cTnI/cTnT** is the **most specific marker of myocardial injury**. It rises 3–4 h after injury, peaks ~24 h and stays elevated **7–10 days** (so it cannot time a reinfarction; CK-MB, back to normal in 2–3 days, can).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'metabolism',
      title: 'Oxidative metabolism and coronary reserve',
      nodes: [
        {
          type: 'list',
          items: [
            'Cardiac muscle is designed for **oxidative metabolism**: **mitochondria up to 30% of the volume**, giving more oxidative capacity than typical skeletal muscle.',
            'The heart contains **myoglobin**, like slow oxidative skeletal fibers.',
            'The heart’s **O₂ extraction (arteriovenous O₂ difference) is ~70% even at rest**, much higher than most tissues (~25%, beyond).',
            'So increased demand **must be met by increasing coronary blood flow**. The increase available during activity is the **coronary reserve**.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Coronary flow rises in proportion to cardiac work because O₂ extraction is already near-maximal at rest.', identify: ['Coronary blood flow', 'Activity level', 'Coronary reserve'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a stenosis causes exertional angina',
          text: 'At rest, a 70% coronary stenosis can be offset by **downstream arteriolar dilation**, which uses up part of the coronary reserve. When demand rises (exercise, tachycardia), the heart cannot extract more O₂ (already ~70%) and the arterioles are already dilated, so **flow cannot rise enough → ischemia → angina**. The **coronary sinus** has the **lowest O₂ saturation** of any venous blood (beyond).',
        },
      ],
    },
    {
      id: 'action-potential',
      title: 'The contractile myocyte action potential',
      nodes: [
        {
          type: 'list',
          items: [
            'Non-pacemaker (contractile) myocytes fire **"fast" action potentials** (fast relative to pacemaker cells).',
            'Duration **~200–300 ms**, versus **1–2 ms** for nerve and skeletal muscle, mainly because of a **plateau (phase 2)** that keeps the membrane near 0 mV.',
            'Resting membrane potential **≈ −90 mV** (vs ≈ −70 mV in neurons).',
            'The plateau is maintained by Ca²⁺ influx through **L-type Ca²⁺ channels (Cav1.2)**, the **dihydropyridine-sensitive** channel; that influx is also the **trigger for SR Ca²⁺ release**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Cardiac myocyte action potential (~200–300 ms, plateau, −90 mV rest) vs a nerve action potential (1–2 ms).', identify: ['Plateau (phase 2)', 'Cardiac myocyte', 'Nerve cell', '−90 mV resting potential'] },
        { type: 'slide', n: 16, caption: 'Skeletal muscle: the action potential ends before the twitch starts, allowing summation and tetanus. Cardiac muscle: the plateau and refractory period last almost as long as the contraction.', identify: ['Skeletal: action potential before twitch', 'Cardiac: refractory period covers contraction'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the heart cannot tetanize, and why that matters',
          text: 'A muscle can only summate if a new action potential can fire while the previous contraction is still going. In the heart, the **plateau keeps Na⁺ channels inactivated**, so the **effective refractory period lasts nearly the whole contraction**. The ventricle must therefore **relax and refill** before the next beat. A tetanized heart would pump nothing.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Context for the −90 mV comparison',
          text: 'The slide contrasts the myocyte’s −90 mV with −70 mV. That −70 mV figure is the **neuron**. **Skeletal muscle also rests near −90 mV**, so the resting potential is not what distinguishes cardiac from skeletal muscle; the **plateau** is. The deep −90 mV in both reflects a high resting **K⁺ conductance** (inward rectifier, beyond).',
        },
        { type: 'slide', n: 17, caption: 'L-type Cav1.2 carries the plateau Ca²⁺ current and the trigger Ca²⁺ for excitation-contraction coupling.', identify: ['L-type Ca²⁺ channel (Cav1.2)', 'Phase 2 plateau', 'Trigger Ca²⁺'] },
      ],
    },
    {
      id: 'ec-coupling',
      title: 'Excitation-contraction coupling',
      nodes: [
        {
          type: 'list',
          items: [
            'As in skeletal muscle, contraction starts when **cytosolic free Ca²⁺ rises**: Ca²⁺ binds **TnC** → conformational change in **TnI and TnT** → **tropomyosin moves** → myosin-binding sites on actin are exposed → cross-bridge cycling.',
            '**Cross-bridge cycle**: (1) myosin head binds actin; (2) **Pi release → power stroke** (head bends to 45°); (3) ADP dissociates; (4) tightly bound **rigor complex**; (5) **new ATP binds → detachment**; (6) **ATP hydrolysis** re-cocks the head to 90°.',
            '**Rigor mortis**: with no ATP, heads stay locked to actin at the end of the power stroke.',
            'T-tubules carry the action potential deep into the cell; the SR stores Ca²⁺ in terminal cisterns next to the myofilaments.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Cross-bridge cycle: binding, Pi release and power stroke, ADP release, rigor, ATP binding and detachment, ATP hydrolysis and re-cocking.', identify: ['Myosin binds actin', 'Power stroke', 'Rigor complex', 'ATP binding releases myosin'] },
        { type: 'svg', title: 'Skeletal vs cardiac excitation-contraction coupling', svg: ecSvg },
        {
          type: 'table',
          head: ['', 'Skeletal muscle', 'Cardiac muscle'],
          rows: [
            ['T-tubule receptor', '**DHPR = modified voltage-gated Ca²⁺ channel that does NOT let Ca²⁺ in**', '**L-type Ca²⁺ channel (DHPR) that DOES let Ca²⁺ in**'],
            ['Link to SR', 'DHPR **mechanically coupled one-to-one** to **RyR1**', 'Trigger Ca²⁺ opens **RyR2** (**Ca²⁺-induced Ca²⁺ release**)'],
            ['Ca²⁺ source', '**SR only**', 'Extracellular trigger Ca²⁺ + SR'],
            ['Ca²⁺ per beat', 'Roughly **standard**', '**Variable** (extracellular Ca²⁺, L-type activity, SR load)'],
            ['How force is graded', 'Motor unit **recruitment**, twitch **summation**', '**Intracellular Ca²⁺ level = contractility (inotropy)**'],
            ['Depends on extracellular Ca²⁺?', 'No (short term)', '**Yes**: no external Ca²⁺ → no contraction'],
          ],
        },
        { type: 'slide', n: 23, caption: 'Skeletal muscle: DHPR on the T-tubule is linked to RyR on the SR; Ca²⁺ comes only from intracellular stores.', identify: ['T tubule', 'Dihydropyridine receptor (DHPR)', 'Ryanodine receptor (RyR)', 'Sarcoplasmic reticulum'] },
        { type: 'slide', n: 25, caption: 'Cardiac muscle: Ca²⁺ influx through L-type channels during the plateau ("trigger Ca²⁺") opens SR ryanodine receptors.', identify: ['L-type Ca²⁺ channel', 'Trigger Ca²⁺', 'Ryanodine receptor', 'Sarcoplasmic reticulum'] },
        {
          type: 'list',
          items: [
            '**Relaxation**: most Ca²⁺ returns to the SR via **SERCA** (SR Ca²⁺-ATPase); some leaves the cell via the **Na⁺/Ca²⁺ exchanger (NCX)** and the **plasma membrane Ca²⁺-ATPase (PMCA)**.',
            '**Phospholamban (PLB)** normally **inhibits SERCA**. When **PKA** phosphorylates it (β₁ stimulation), the brake is released → **faster relaxation** (supports a higher heart rate; **positive lusitropy**, beyond) and **more Ca²⁺ stored** → stronger next contraction.',
            '**NCX** is **secondary active**: it uses the Na⁺ gradient built by the Na⁺/K⁺-ATPase to export Ca²⁺. **PMCA** is **primary active** (uses ATP).',
          ],
        },
        { type: 'slide', n: 26, caption: 'Ca²⁺ cycling: L-type influx and SR release in contraction; SERCA (regulated by phospholamban), NCX and PMCA in relaxation.', identify: ['L-type Ca²⁺ channel', 'Ryanodine receptor', 'SERCA', 'Phospholamban', 'Na⁺/Ca²⁺ exchanger', 'Ca²⁺-ATPase'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'NCX stoichiometry',
          text: 'The slide says NCX moves "2–3 Na⁺" per Ca²⁺. The accepted stoichiometry is **3 Na⁺ in : 1 Ca²⁺ out**, which makes the exchanger **electrogenic** (one net positive charge enters per cycle). In reverse mode during strong depolarization it can bring Ca²⁺ in (beyond).',
        },
      ],
    },
    {
      id: 'preload',
      title: 'Preload and the Frank-Starling law',
      nodes: [
        {
          type: 'list',
          items: [
            'Cardiac muscle has a **length–tension relationship** like skeletal muscle, because actin–myosin overlap matters the same way.',
            'The vital difference: **skeletal muscle rests at optimal length (Lo)**, so any length change lowers tension. **Cardiac muscle rests BELOW Lo**, on the **steep ascending limb**, so **stretch (A → B) increases tension**. The heart normally never operates on the descending limb.',
            '**Frank-Starling law**: increased ventricular filling (stretch) increases contractile force → **↑ preload → ↑ stroke volume** (as long as the ventricle is not overfilled).',
            'On the **cardiac function (Frank-Starling) curve**, the x-axis (fiber length) is replaced by **EDV** (or LVEDP, left atrial pressure, CVP), and the y-axis (tension) by **stroke volume** (or cardiac output = SV × HR).',
            '**Preload** = ventricular fiber length at end-diastole, reflected by **EDV, LVEDP, left/right atrial pressure, CVP and venous return**.',
          ],
        },
        { type: 'slide', n: 30, caption: 'Length–tension curves: cardiac muscle normally works below optimal length (stretch A → B raises SV); skeletal muscle rests at optimal length.', identify: ['Optimal length (Lo)', 'Normal cardiac resting length', 'Increase in EDV → increase in SV', 'Skeletal muscle resting length'] },
        { type: 'svg', title: 'Frank-Starling curves: preload, contractility and afterload', svg: fsSvg },
        { type: 'slide', n: 32, caption: 'Preload (EDV/LVEDP) vs stroke volume: increasing venous return moves the ventricle up its Frank-Starling curve.', identify: ['LVEDP (preload)', 'Stroke volume', 'Increased venous return'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why stretch makes the heart beat harder (beyond lecture)',
          items: [
            '**Better filament overlap**: at short lengths thin filaments overlap each other and interfere; stretch toward Lo restores optimal overlap.',
            '**Length-dependent activation**: stretch **increases troponin C’s Ca²⁺ sensitivity** and brings filaments closer (lattice spacing narrows; titin strain), so the same Ca²⁺ produces more force. This is the dominant mechanism.',
            'Purpose: it **matches right and left ventricular outputs** beat to beat. If RV output rises, LV filling rises and the LV automatically pumps more.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'contractility',
      title: 'Contractility (inotropy)',
      nodes: [
        {
          type: 'list',
          items: [
            '**Inotropism (contractility)** = the intrinsic ability of cardiac muscle to develop force **at a given muscle length**; it is **length-independent** and **directly related to cytosolic [Ca²⁺]**.',
            'Depends on (a) **Ca²⁺ entry during the plateau** (Ca²⁺-dependent Ca²⁺ release) and (b) the **amount of Ca²⁺ stored in the SR** after the previous contraction.',
            'On the cardiac function curve: **↑ contractility shifts the curve upward** (more SV at every fiber length); **↓ contractility shifts it downward**.',
          ],
        },
        { type: 'slide', n: 36, caption: 'Inotropic stimuli (sympathetic, digitalis) shift the cardiac function curve up; negative inotropes (hypoxia, coronary artery disease, acidosis) shift it down.', identify: ['Increased contractility', 'Normal', 'Decreased contractility'] },
        {
          type: 'table',
          head: ['Positive inotrope', 'Mechanism'],
          rows: [
            ['**Sympathetic (NE, epinephrine) via β₁**', 'Gs → cAMP → **PKA** phosphorylates **L-type channels** (more trigger Ca²⁺ → more SR release) and **phospholamban** (more SERCA activity → faster relaxation, more stored Ca²⁺). Also TnI (faster Ca²⁺ release from TnC) and RyR2 (beyond)'],
            ['**Digitalis (digoxin)**', 'Inhibits **Na⁺/K⁺-ATPase** → ↑ intracellular Na⁺ → smaller Na⁺ gradient → **NCX extrudes less Ca²⁺** → more Ca²⁺ loaded into the SR → bigger release next beat'],
            ['**↑ Heart rate** (Bowditch/treppe, beyond)', 'More beats per minute → more Ca²⁺ entry per minute, less time for extrusion → SR loading'],
            ['**↑ Extracellular Ca²⁺**', 'More trigger Ca²⁺'],
          ],
        },
        { type: 'slide', n: 37, caption: 'β₁ adrenergic signaling: cAMP–PKA phosphorylates L-type Ca²⁺ channels and phospholamban, increasing contractility and speeding relaxation.', identify: ['β₁ receptor', 'Adenylyl cyclase / cAMP', 'Protein kinase A', 'L-type Ca²⁺ channel', 'Phospholamban'] },
        { type: 'slide', n: 38, caption: 'Digitalis: Na⁺/K⁺-ATPase inhibition → ↑ Na⁺ᵢ → less Ca²⁺ efflux via NCX → more SR Ca²⁺ → stronger contraction.', identify: ['Na⁺/K⁺-ATPase (inhibited)', 'Na⁺/Ca²⁺ exchanger', 'Sarcoplasmic reticulum'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Inotropes and digoxin toxicity (beyond lecture)',
          items: [
            '**Negative inotropes**: **ischemia/hypoxia**, **acidosis** (H⁺ competes with Ca²⁺ at TnC), **heart failure** (↓ SERCA, ↓ SR Ca²⁺), **β-blockers**, **non-dihydropyridine CCBs** (verapamil, diltiazem), many anesthetics.',
            '**Digoxin toxicity**: nausea/vomiting, **yellow-green vision (xanthopsia)**, arrhythmias (atrial tachycardia with block, bidirectional VT), **hyperkalemia** in acute overdose (pump blocked). **Hypokalemia potentiates toxicity** (less K⁺ competing for the pump). Antidote: **digoxin immune Fab**.',
            '**Dobutamine** (β₁) and **milrinone** (PDE3 inhibitor → ↑ cAMP) are IV inotropes for cardiogenic shock.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'afterload',
      title: 'Afterload',
      nodes: [
        {
          type: 'list',
          items: [
            'In skeletal muscle, **afterload** is the load the muscle contracts against; heavier loads **slow shortening** and reduce shortening.',
            'In the heart, afterload is the **force that opposes ventricular ejection during systole**. **Almost always this is aortic blood pressure**, so **MAP is used as an index of afterload**.',
            'The exception: **severe aortic (LV outflow) stenosis**, where the **severity of the stenosis** is the primary determinant of afterload.',
            '**↑ Afterload shifts the cardiac function curve downward** (less SV at any fiber length); **↓ afterload shifts it upward**.',
            'Take-home: **preload is a large positive influence** on SV; **afterload is a negative influence**, especially when BP is high or the muscle is impaired.',
          ],
        },
        { type: 'slide', n: 43, caption: 'Afterload opposes ejection; aortic pressure is the usual determinant, except in severe aortic stenosis.', identify: ['Preload', 'Contractility', 'Afterload'] },
        { type: 'slide', n: 44, caption: 'Effect of afterload on the Frank-Starling curve: increased afterload shifts it down, decreased afterload shifts it up.', identify: ['Decreased afterload', 'Control', 'Increased afterload', 'LVEDP'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Afterload hurts a failing heart most (beyond lecture)',
          text: 'Wall stress (Laplace: **σ = P × r / 2h**) is the true afterload on each fiber. A healthy ventricle maintains SV despite higher pressure by using a bit more preload, but a **failing, dilated ventricle (large r, thin h)** already faces high wall stress and is **very afterload-sensitive**: a small drop in afterload (ACE inhibitor, hydralazine–nitrate, ARNI) produces a large rise in SV. Chronic pressure overload (hypertension, aortic stenosis) triggers **concentric hypertrophy**, which thickens the wall to normalize stress.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which structure allows action potentials to spread directly from one cardiac myocyte to the next?',
      choices: [
        { text: 'Desmosomes', why: 'Provide mechanical adhesion, not electrical coupling.' },
        { text: 'Gap junctions in the intercalated discs', why: 'Correct. Electrical synapses let current flow between cells, making a functional syncytium.' },
        { text: 'T-tubules', why: 'Carry the action potential into a single cell.' },
        { text: 'Neuromuscular junctions on each cell', why: 'Cardiac muscle has no motor end plates.' },
        { text: 'Tight junctions', why: 'Not the electrical connection between myocytes.' },
      ],
      answer: 1,
      explanation: 'Intercalated discs combine desmosomes (mechanical) and gap junctions (electrical).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'During cardiac contraction, which band keeps a constant width?',
      choices: [
        { text: 'H band', why: 'Shrinks as thin filaments slide in.' },
        { text: 'I band', why: 'Shrinks.' },
        { text: 'Sarcomere length', why: 'Shortens.' },
        { text: 'A band', why: 'Correct. It equals the length of the thick filaments, which do not change.' },
        { text: 'Distance between Z disks', why: 'That is the sarcomere, which shortens.' },
      ],
      answer: 3,
      explanation: '"HI shrink, A stays."',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which troponin subunit binds Ca²⁺ to initiate contraction?',
      choices: [
        { text: 'Troponin I', why: 'Inhibits actin–myosin binding.' },
        { text: 'Troponin T', why: 'Binds tropomyosin.' },
        { text: 'Troponin C', why: 'Correct.' },
        { text: 'Tropomyosin', why: 'Not a troponin subunit; covers the binding sites.' },
        { text: 'Calmodulin', why: 'The Ca²⁺ sensor in smooth muscle.' },
      ],
      answer: 2,
      explanation: 'Ca²⁺–TnC → conformational change in TnI/TnT → tropomyosin moves → binding sites exposed.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why must increased myocardial O₂ demand be met mainly by increased coronary blood flow?',
      choices: [
        { text: 'The heart lacks mitochondria', why: 'Up to 30% of its volume is mitochondria.' },
        { text: 'O₂ extraction is already about 70% at rest, leaving little room to extract more', why: 'Correct. Higher demand requires more flow (coronary reserve).' },
        { text: 'Myoglobin prevents O₂ release', why: 'Myoglobin stores and buffers O₂.' },
        { text: 'The heart relies on anaerobic glycolysis', why: 'It is overwhelmingly oxidative.' },
        { text: 'Coronary flow is fixed', why: 'It rises with metabolic demand.' },
      ],
      answer: 1,
      explanation: 'Coronary sinus blood has the lowest O₂ saturation in the body.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The plateau (phase 2) of the contractile cardiac myocyte action potential is maintained mainly by:',
      choices: [
        { text: 'Fast Na⁺ channels', why: 'They produce phase 0 and are inactivated during the plateau.' },
        { text: 'L-type (Cav1.2) Ca²⁺ channels', why: 'Correct. Inward Ca²⁺ current balances outward K⁺ current.' },
        { text: 'T-type Ca²⁺ channels', why: 'Mainly in pacemaker cells (beyond).' },
        { text: 'Funny (If) channels', why: 'Pacemaker current.' },
        { text: 'Na⁺/K⁺-ATPase', why: 'Maintains gradients; does not create the plateau.' },
      ],
      answer: 1,
      explanation: 'The same Ca²⁺ influx is the trigger for SR Ca²⁺ release.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Cardiac muscle cannot develop tetanus because:',
      choices: [
        { text: 'It lacks sarcomeres', why: 'Cardiac muscle is striated.' },
        { text: 'The long plateau keeps it refractory until the contraction is almost over', why: 'Correct. A new action potential cannot fire during the contraction, so summation is impossible.' },
        { text: 'It has no SR', why: 'It has SR (less developed).' },
        { text: 'Its resting potential is −90 mV', why: 'Skeletal muscle is similar and can tetanize.' },
        { text: 'Gap junctions block repeated firing', why: 'Gap junctions spread excitation.' },
      ],
      answer: 1,
      explanation: 'The ventricle must relax and refill between beats.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In cardiac muscle, Ca²⁺ release from the SR is triggered by:',
      choices: [
        { text: 'Mechanical coupling of DHPR to RyR1', why: 'That is skeletal muscle.' },
        { text: 'IP₃ from Gq receptors', why: 'The smooth muscle pathway.' },
        { text: 'Ca²⁺ entering through L-type channels, which opens RyR2 (Ca²⁺-induced Ca²⁺ release)', why: 'Correct.' },
        { text: 'Na⁺ entry through fast channels directly opening RyR', why: 'Na⁺ does not open RyR.' },
        { text: 'Calmodulin activating MLCK', why: 'Smooth muscle.' },
      ],
      answer: 2,
      explanation: 'Because trigger Ca²⁺ varies, cardiac force can be graded by intracellular Ca²⁺.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Phosphorylation of phospholamban by protein kinase A causes:',
      choices: [
        { text: 'Inhibition of SERCA and slower relaxation', why: 'Phosphorylation removes the inhibition.' },
        { text: 'Increased SERCA activity, faster relaxation and greater SR Ca²⁺ stores', why: 'Correct. The brake on SERCA is released.' },
        { text: 'Closure of L-type channels', why: 'PKA increases L-type current.' },
        { text: 'Decreased contractility', why: 'More SR Ca²⁺ means stronger contraction.' },
        { text: 'Blockade of Na⁺/K⁺-ATPase', why: 'That is digoxin.' },
      ],
      answer: 1,
      explanation: 'β₁ → cAMP → PKA → lusitropy and inotropy.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Digoxin increases cardiac contractility by:',
      choices: [
        { text: 'Stimulating β₁ receptors', why: 'Digoxin is not an adrenergic agonist.' },
        { text: 'Inhibiting Na⁺/K⁺-ATPase, which reduces Ca²⁺ extrusion by the Na⁺/Ca²⁺ exchanger', why: 'Correct. ↑ Na⁺ᵢ → smaller gradient → less NCX efflux → more SR Ca²⁺.' },
        { text: 'Opening L-type Ca²⁺ channels directly', why: 'Not the mechanism.' },
        { text: 'Inhibiting phosphodiesterase', why: 'That is milrinone.' },
        { text: 'Increasing troponin C’s affinity for Ca²⁺', why: 'That describes Ca²⁺ sensitizers such as levosimendan.' },
      ],
      answer: 1,
      explanation: 'Hypokalemia increases digoxin binding and toxicity.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The Frank-Starling mechanism works in the heart because cardiac muscle at rest operates:',
      choices: [
        { text: 'At its optimal length', why: 'That is skeletal muscle.' },
        { text: 'Below its optimal length, on the ascending limb of the length–tension curve', why: 'Correct. Stretch moves it toward Lo and increases force.' },
        { text: 'Above its optimal length, on the descending limb', why: 'The heart does not normally operate there.' },
        { text: 'Independently of length', why: 'That describes contractility, not Frank-Starling.' },
        { text: 'In tetanus', why: 'The heart cannot tetanize.' },
      ],
      answer: 1,
      explanation: '↑ EDV → ↑ SV.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'An increase in contractility appears on the cardiac function (Frank-Starling) curve as:',
      choices: [
        { text: 'A move to the right along the same curve', why: 'That is ↑ preload.' },
        { text: 'An upward shift of the curve (higher SV at every EDV)', why: 'Correct. Contractility is length-independent.' },
        { text: 'A downward shift of the curve', why: 'Decreased contractility or increased afterload.' },
        { text: 'No change', why: 'Contractility changes SV at a given length.' },
        { text: 'A move to the left along the same curve', why: 'That is ↓ preload.' },
      ],
      answer: 1,
      explanation: 'Preload moves along a curve; contractility and afterload shift the curve.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In a patient with normal valves, the best clinical index of left ventricular afterload is:',
      choices: [
        { text: 'Central venous pressure', why: 'An index of preload.' },
        { text: 'End-diastolic volume', why: 'Preload.' },
        { text: 'Mean arterial (aortic) pressure', why: 'Correct. Aortic pressure opposes ejection.' },
        { text: 'Heart rate', why: 'Not afterload.' },
        { text: 'Pulmonary capillary wedge pressure', why: 'An index of LV preload.' },
      ],
      answer: 2,
      explanation: 'With severe aortic stenosis, the valve becomes the main determinant of afterload.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old man with a 75% proximal LAD stenosis has no chest pain at rest but develops substernal pressure after climbing two flights of stairs; it resolves with rest. Why does ischemia appear only with exertion?',
      choices: [
        { text: 'Myocardial O₂ extraction rises to 100% during exercise', why: 'Extraction is already near-maximal (~70%) at rest and cannot rise much.' },
        { text: 'Demand rises but coronary flow cannot rise enough, because downstream arterioles already used part of the coronary reserve to compensate at rest', why: 'Correct. With extraction near-maximal, more O₂ requires more flow; the stenosis caps flow.' },
        { text: 'Exercise lowers myocardial O₂ demand', why: 'Exercise raises HR, contractility and wall stress, increasing demand.' },
        { text: 'Myoglobin is depleted at rest', why: 'Not the mechanism.' },
        { text: 'The heart switches to anaerobic metabolism during exercise', why: 'It has little anaerobic capacity; ischemia results.' },
      ],
      answer: 1,
      explanation: 'Stable angina = supply limited by fixed stenosis when demand rises.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 72-year-old woman on digoxin for heart failure and atrial fibrillation starts furosemide. A week later she has nausea, sees yellow halos around lights and has frequent PVCs. K⁺ is 2.9 mEq/L. Why did toxicity appear?',
      choices: [
        { text: 'Hypokalemia increases digoxin binding to the Na⁺/K⁺-ATPase', why: 'Correct. K⁺ competes with digoxin at the pump; low K⁺ enhances inhibition, Ca²⁺ overload and arrhythmias.' },
        { text: 'Furosemide increases L-type Ca²⁺ channel blockade', why: 'Not a furosemide effect.' },
        { text: 'Hypokalemia decreases digoxin absorption', why: 'Would lower levels.' },
        { text: 'Digoxin activates β₁ receptors', why: 'It is not an adrenergic agonist.' },
        { text: 'Phospholamban becomes permanently phosphorylated', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Correct K⁺ (and Mg²⁺); use digoxin immune Fab for severe toxicity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'An investigator removes Ca²⁺ from the solution bathing two isolated preparations: a skeletal muscle fiber and a ventricular papillary muscle. Both are stimulated electrically within the first minute. What happens?',
      choices: [
        { text: 'Both stop contracting immediately', why: 'Skeletal muscle uses SR Ca²⁺ only and keeps contracting briefly.' },
        { text: 'The skeletal fiber keeps contracting; the cardiac muscle stops', why: 'Correct. Cardiac contraction requires trigger Ca²⁺ entry; skeletal DHPR–RyR1 coupling needs no external Ca²⁺.' },
        { text: 'The cardiac muscle keeps contracting; the skeletal fiber stops', why: 'Reversed.' },
        { text: 'Both contract more strongly', why: 'Removing Ca²⁺ cannot increase force.' },
        { text: 'Neither is affected', why: 'Cardiac muscle depends on extracellular Ca²⁺.' },
      ],
      answer: 1,
      explanation: 'Ringer’s classic observation: the heart stops beating without extracellular Ca²⁺.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old man receives a 1 L saline bolus. His LVEDV rises from 120 to 150 mL; contractility and arterial pressure are unchanged, and SV rises from 70 to 88 mL. What explains the rise in stroke volume?',
      choices: [
        { text: 'Increased contractility from sympathetic activation', why: 'Contractility is unchanged by stipulation.' },
        { text: 'The Frank-Starling mechanism: greater stretch moves sarcomeres toward optimal length and increases Ca²⁺ sensitivity', why: 'Correct. ↑ preload → ↑ SV along the same curve.' },
        { text: 'Decreased afterload', why: 'Arterial pressure is unchanged.' },
        { text: 'Increased heart rate', why: 'SV, not HR, is the variable here.' },
        { text: 'Tetanic summation of beats', why: 'Cardiac muscle cannot summate.' },
      ],
      answer: 1,
      explanation: 'Ejection fraction stays ~59% (70/120 vs 88/150): same contractility, more preload.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 64-year-old man in cardiogenic shock after a large anterior MI has BP 82/54, cold extremities and pulmonary edema. A dobutamine infusion is started. Through which mechanism does dobutamine raise stroke volume?',
      choices: [
        { text: 'α₁-mediated vasoconstriction raising afterload', why: 'Raising afterload would lower SV; dobutamine is predominantly β₁.' },
        { text: 'β₁ → cAMP → PKA phosphorylating L-type Ca²⁺ channels and phospholamban, raising peak Ca²⁺ (shifting the Frank-Starling curve up)', why: 'Correct. A positive inotrope.' },
        { text: 'Inhibition of Na⁺/K⁺-ATPase', why: 'Digoxin mechanism.' },
        { text: 'Increasing preload through venoconstriction', why: 'Not its main action.' },
        { text: 'Blocking L-type Ca²⁺ channels', why: 'Would be negatively inotropic.' },
      ],
      answer: 1,
      explanation: 'Contractility shifts the cardiac function curve; preload moves along it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old man with dilated cardiomyopathy (EF 25%) has BP 158/96. After his blood pressure is lowered to 118/74, his stroke volume rises noticeably without any change in preload. What explains this?',
      choices: [
        { text: 'Lower afterload shifts the cardiac function curve upward, which is especially marked in a failing heart', why: 'Correct. Afterload is a negative influence on SV, especially when the muscle is impaired.' },
        { text: 'Increased preload', why: 'Preload is unchanged.' },
        { text: 'Increased intrinsic contractility', why: 'Unloading improves ejection without changing intrinsic inotropy.' },
        { text: 'Lower blood pressure increases coronary steal', why: 'Not the mechanism.' },
        { text: 'Increased heart rate', why: 'Not stated.' },
      ],
      answer: 0,
      explanation: 'Afterload reduction is a mainstay of HFrEF therapy.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An 80-year-old woman with exertional syncope has a harsh crescendo–decrescendo systolic murmur. Echo shows a calcified aortic valve area of 0.7 cm² with a mean gradient of 52 mmHg; her brachial BP is 128/76. What is the primary determinant of her LV afterload?',
      choices: [
        { text: 'Her mean arterial pressure (~93 mmHg)', why: 'Normally true, but in severe aortic stenosis the LV must also overcome the valve gradient.' },
        { text: 'The severity of the aortic valve stenosis', why: 'Correct. LV systolic pressure must exceed aortic pressure plus the transvalvular gradient.' },
        { text: 'Central venous pressure', why: 'Preload index.' },
        { text: 'Pulmonary artery pressure', why: 'RV afterload.' },
        { text: 'Left atrial pressure', why: 'LV preload.' },
      ],
      answer: 1,
      explanation: 'The lecture’s one exception to "afterload = aortic pressure."',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 60-year-old man on high-dose verapamil for rate control develops worsening dyspnea and edema. Which mechanism explains the reduced stroke volume?',
      choices: [
        { text: 'Increased trigger Ca²⁺ entry', why: 'Verapamil reduces it.' },
        { text: 'Blockade of L-type Ca²⁺ channels reduces trigger Ca²⁺ and SR release, lowering contractility (curve shifts down)', why: 'Correct. Non-dihydropyridine CCBs are negative inotropes.' },
        { text: 'Inhibition of SERCA through phospholamban dephosphorylation', why: 'Not its primary action.' },
        { text: 'Increased afterload from arteriolar constriction', why: 'Verapamil dilates arterioles modestly.' },
        { text: 'Decreased gap junction coupling', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Avoid non-dihydropyridine CCBs in HFrEF.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
