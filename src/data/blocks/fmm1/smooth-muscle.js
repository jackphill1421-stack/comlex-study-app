// Source: FMM1/Physiology.zip › PHY#7 - Smooth muscle DSR OMS Fall 2026.pptx — Fruzsina K. Johnson, MD (48 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const mlcSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smooth muscle tone is the balance of myosin light chain kinase (contraction) and myosin light chain phosphatase (relaxation). Contracting inputs: Gq receptors (alpha1, AT1, V1, ETA, TP) raise IP3 which releases SR calcium, depolarization opens L-type calcium channels; calcium-calmodulin activates MLCK; Gq also activates Rho kinase which inhibits MLCP. Relaxing inputs: Gs receptors (beta2, A2 adenosine, IP prostacyclin) raise cAMP and PKA inhibits MLCK; NO via soluble guanylyl cyclase and ANP via particulate guanylyl cyclase raise cGMP and PKG activates MLCP">
<style>
.ml-t{fill:var(--ink);font-size:13px;font-weight:700}
.ml-s{fill:var(--muted);font-size:11px}
.ml-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs>
<marker id="ml-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker>
<marker id="ml-bar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.5"/></marker>
</defs>
<text class="ml-t" x="340" y="18" text-anchor="middle">Tone = MLCK (contract) vs MLC phosphatase (relax)</text>
<rect x="250" y="140" width="180" height="60" rx="10" fill="var(--fill5)" stroke="var(--ink)"/>
<text class="ml-b" x="340" y="164" text-anchor="middle">Myosin light chain</text>
<text class="ml-s" x="340" y="182" text-anchor="middle">MLC-P → cross-bridges</text>
<rect x="250" y="40" width="180" height="50" rx="8" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<text class="ml-b" x="340" y="62" text-anchor="middle">MLCK</text>
<text class="ml-s" x="340" y="78" text-anchor="middle">phosphorylates → contract</text>
<rect x="250" y="250" width="180" height="50" rx="8" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<text class="ml-b" x="340" y="272" text-anchor="middle">MLC phosphatase</text>
<text class="ml-s" x="340" y="288" text-anchor="middle">dephosphorylates → relax</text>
<line x1="340" y1="90" x2="340" y2="138" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ml-ar)"/>
<line x1="340" y1="248" x2="340" y2="202" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ml-ar)"/>
<rect x="20" y="34" width="200" height="94" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ml-b" x="30" y="52">Ca²⁺ → calmodulin</text>
<text class="ml-s" x="30" y="70">Gq (α1, AT1, V1, ETA, TP)</text>
<text class="ml-s" x="30" y="84">→ IP₃ → SR Ca²⁺ release</text>
<text class="ml-s" x="30" y="98">Depolarization → L-type</text>
<text class="ml-s" x="30" y="112">Ca²⁺ channels (+ RyR CICR)</text>
<line x1="220" y1="64" x2="248" y2="64" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ml-ar)"/>
<rect x="460" y="34" width="200" height="80" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ml-b" x="470" y="52">↑ cAMP → PKA</text>
<text class="ml-s" x="470" y="70">Gs: β2 (epinephrine),</text>
<text class="ml-s" x="470" y="84">A2 (adenosine), IP (PGI₂)</text>
<text class="ml-s" x="470" y="98">PKA inhibits MLCK</text>
<line x1="460" y1="64" x2="432" y2="64" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#ml-bar)"/>
<rect x="20" y="236" width="200" height="80" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ml-b" x="30" y="254">Rho kinase</text>
<text class="ml-s" x="30" y="272">activated by Gq</text>
<text class="ml-s" x="30" y="286">INHIBITS the phosphatase</text>
<text class="ml-s" x="30" y="300">= Ca²⁺ sensitization</text>
<line x1="220" y1="276" x2="248" y2="276" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#ml-bar)"/>
<rect x="460" y="236" width="200" height="80" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ml-b" x="470" y="254">↑ cGMP → PKG</text>
<text class="ml-s" x="470" y="272">NO → soluble GC (nitrates)</text>
<text class="ml-s" x="470" y="286">ANP → particulate GC</text>
<text class="ml-s" x="470" y="300">ACTIVATES the phosphatase</text>
<line x1="460" y1="276" x2="432" y2="276" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ml-ar)"/>
<text class="ml-s" x="340" y="330" text-anchor="middle">Shortcuts: ↑cAMP or ↑cGMP → relax · Gq → contract (IP₃ + Rho kinase)</text>
</svg>`

export default {
  summary: [
    '**Smooth muscle** lines hollow organs and vessels; it is **non-striated** (no sarcomeres), **involuntary** (autonomic nerves, hormones, local mediators), and its small spindle cells (one central nucleus) **can divide** (hyperplasia in atherosclerotic plaques). **Single-unit** (unitary; gap junctions, most smooth muscle: gut, uterus, bladder, small vessels) vs **multi-unit** (each cell innervated; fine control: iris, ciliary muscle, piloerectors).',
    '**Structure:** actin (with tropomyosin, **no troponin**; calponin and caldesmon) and longer side-polar myosin in a **diagonal lattice** anchored to **dense bodies** (α-actinin) held by desmin/vimentin; actin:myosin ≈ 10–15:1. Contraction makes the cell shorten and bulge between anchoring points.',
    '**E-C coupling is enzymatic and slow:** ↑ cytosolic Ca²⁺ → **Ca²⁺-calmodulin** → **myosin light chain kinase (MLCK)** phosphorylates the **regulatory light chain** (thick-filament regulation) → cross-bridges. **MLC phosphatase** dephosphorylates → relaxation. Ca²⁺ comes from **L-type channels** (ECF) and the **SR** (RyR via Ca²⁺-induced release, and **IP₃ receptors**).',
    '**Latch state:** dephosphorylated myosin can stay attached, so tone is held with **little ATP**: cross-bridges cycle ~10× slower and stay attached longer; force per area equals skeletal muscle. Length-tension is broad (works up to ~2.5× resting length); **stress relaxation** lets hollow organs fill.',
    '**Control patterns:** spike APs (Ca²⁺ upstroke, summate), **slow waves** (GI), tonic graded depolarization (vascular), and **pharmacomechanical coupling** (no voltage change; Gq agonists). **Shortcuts:** **↑cAMP (Gs: β2, A2, IP) or ↑cGMP (NO, ANP) → relaxation**; **Gq (α1, AT1, V1, ETA, TP) → contraction** via IP₃-Ca²⁺ and **Rho kinase** (inhibits MLCP).',
  ],
  sections: [
    {
      id: 'types',
      title: 'What smooth muscle is and does',
      nodes: [
        {
          type: 'table',
          title: 'Four jobs, four contraction patterns',
          head: ['Pattern', 'Example'],
          rows: [
            ['**Gates**: normally contracted, relax to let material pass', 'GI sphincters, urethral sphincter'],
            ['**Tone**: always partly contracted to set resistance', '**Arterioles**, airways'],
            ['**Phasic**: contract to mix and propel', 'Stomach, intestines during digestion'],
            ['**Fill then empty**: relaxed while filling, then contracts', '**Urinary bladder**'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Multi-unit vs single-unit (unitary) smooth muscle.', identify: ['Multi-unit: each cell innervated, electrically isolated', 'Single-unit: gap junctions, varicosities on some cells'] },
        {
          type: 'table',
          head: ['Feature', 'Multi-unit', 'Single-unit (unitary)'],
          rows: [
            ['Coupling', 'Cells **electrically isolated** (like skeletal)', 'Cells linked by **gap junctions** → contract as a unit (syncytium)'],
            ['Innervation', 'Each cell innervated', 'Not every cell needs a synapse'],
            ['Control', '**Fine, graded** control', 'Waves of contraction; often **pacemaker** activity'],
            ['Frequency', '**Rare**', '**Most** smooth muscle by far'],
            ['Examples', '**Iris**, **ciliary muscle**, **piloerector (arrector pili)** muscles; vas deferens and large arteries (beyond)', 'Walls of hollow organs: **gut, uterus, ureter, bladder**, small vessels'],
          ],
        },
        {
          type: 'p',
          text: 'Histology review: small spindle cells with **one central nucleus**, not running the length of the muscle, arranged in **sheets** (often layered). In arterioles they form **concentric** layers that set diameter; in the gut an inner **circular** layer squeezes and an outer **longitudinal** layer drives peristalsis.',
        },
      ],
    },
    {
      id: 'structure',
      title: 'Filaments, dense bodies and why there are no striations',
      nodes: [
        {
          type: 'table',
          head: ['Element', 'Smooth muscle', 'Skeletal muscle'],
          rows: [
            ['Thick filaments', '**Longer**, myosin heads arranged **side-polar** (pull actin in opposite directions on each side)', 'Bipolar, shorter'],
            ['Thin filaments', 'Actin + tropomyosin + **calponin, caldesmon**; **no troponin**', 'Actin + tropomyosin + **troponin**'],
            ['Actin : myosin', '**10–15 : 1**', '2 : 1'],
            ['Organization', 'No myofibrils, **no sarcomeres** → no striations; **diagonal lattice**', 'Sarcomeres in register → striations'],
            ['Anchors', '**Dense bodies** (cytoplasm) and dense plaques (membrane), made of **α-actinin**; held by desmin/vimentin', 'Z discs (α-actinin)'],
            ['Regulation site', '**Thick filament** (MLC phosphorylation)', '**Thin filament** (troponin/tropomyosin)'],
            ['Cell division', '**Yes** (hyperplasia)', 'No (satellite cells instead)'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Dense bodies anchor actin; thick and thin filaments form a diagonal lattice.', identify: ['Dense bodies', 'Intermediate filament scaffold', 'Thick and thin filaments'] },
        { type: 'slide', n: 11, caption: 'When the lattice shortens, the cell shortens and bulges between anchoring points.', identify: ['Relaxed cell', 'Contracted cell (puckered)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Smooth muscle hyperplasia in disease',
          items: [
            '**Atherosclerosis**: medial smooth muscle cells migrate into the intima and proliferate (lecture: **intimal hyperplasia**), making the fibrous cap; the same process drives **restenosis** after stenting (beyond).',
            '**Asthma**: airway smooth muscle hypertrophy/hyperplasia (remodeling) (beyond).',
            '**Leiomyoma** (fibroid) and **BPH** stromal smooth muscle growth (beyond).',
          ],
        },
      ],
    },
    {
      id: 'ecc',
      title: 'Excitation-contraction coupling: calmodulin and MLCK',
      nodes: [
        {
          type: 'p',
          text: 'Every muscle type contracts when cytosolic **Ca²⁺** rises. The difference is what Ca²⁺ does. In skeletal and cardiac muscle, Ca²⁺ binds **troponin C** and simply changes its shape: no enzyme, so it\'s **fast**. In smooth muscle, Ca²⁺ binds **calmodulin** (free in the cytoplasm, structurally similar to troponin C), and the Ca²⁺-calmodulin complex activates an **enzyme**, **myosin light chain kinase (MLCK)**, which **phosphorylates** the myosin regulatory light chains (at the "neck"). Only phosphorylated myosin can form cross-bridges. A chemical modification using ATP is **slow**.',
        },
        { type: 'slide', n: 17, caption: 'Ca²⁺-calmodulin activates MLCK; MLC phosphatase reverses it.', identify: ['Ca²⁺ + calmodulin', 'MLCK', 'Phosphorylated myosin light chain', 'Cross-bridge cycling', 'MLC phosphatase'] },
        {
          type: 'list',
          title: 'Contraction and relaxation, step by step',
          ordered: true,
          items: [
            'Cytosolic Ca²⁺ rises (influx and/or SR release).',
            'Ca²⁺ binds **calmodulin**; Ca²⁺-calmodulin also displaces **calponin** from actin (thin-filament regulation).',
            'Ca²⁺-calmodulin activates **MLCK** → myosin light chains phosphorylated → cross-bridges cycle as long as Ca²⁺ stays up.',
            'Ca²⁺ falls (pumped into the SR by SERCA and out of the cell) → MLCK inactivates.',
            '**MLC phosphatase (MLCP)** removes the phosphate → **relaxation**.',
          ],
        },
        { type: 'slide', n: 20, caption: 'The latch state: dephosphorylated cross-bridges stay attached and hold force cheaply.', identify: ['Phosphorylated cycling bridges', 'Dephosphorylated "latch" bridges', 'Maintained force'] },
        {
          type: 'table',
          title: 'Smooth muscle is slow and economical',
          head: ['Property', 'Smooth vs skeletal'],
          rows: [
            ['Cross-bridge cycling', '~**10× slower**'],
            ['Attachment time', '~**8× longer** (latch)'],
            ['Energy cost of holding force', 'Much lower'],
            ['Force per cross-sectional area', '**Same** as skeletal muscle'],
            ['Length range', 'Rests **below** optimal length; can be stretched to ~**2.5×** and still develop tension (long thick filaments keep overlapping)'],
            ['Response to stretch', 'May contract (myogenic) or relax; shows **stress relaxation** (tension falls back after a stretch, so hollow organs fill without pressure spikes)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Latch saves ATP; it doesn\'t eliminate it',
          text: 'Slide 20 says the latch state maintains force "without the use of ATP." Latch bridges detach very slowly, so ATP use per unit force falls dramatically (a fraction of what skeletal muscle spends), but some cycling, and some ATP use, continues. Also, slide 37 says Ca²⁺-calmodulin formation depends on **plasma** ionized Ca²⁺; it depends on **cytosolic** free Ca²⁺ (which plasma Ca²⁺ influx feeds).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'electrical',
      title: 'Where the Ca²⁺ comes from: electrical and pharmacomechanical control',
      nodes: [
        {
          type: 'p',
          text: 'Smooth muscle is controlled by **autonomic nerves** (usually both divisions; **systemic arterioles are an exception**, with sympathetic only), **hormones** (angiotensin II, vasopressin, ANP; oxytocin for the uterus), **local factors** (metabolic and myogenic regulation of blood flow) and its own **pacemaker** activity. Autonomic axons don\'t form neat end plates: they run along the muscle sheet with **varicosities** (bulges packed with vesicles, mitochondria and N/P-type Ca²⁺ channels) that release transmitter onto many cells.',
        },
        {
          type: 'table',
          title: 'Four electrical patterns',
          head: ['Pattern', 'What the membrane does', 'Example'],
          rows: [
            ['**A. Spike action potentials**', 'APs required; **upstroke is L-type Ca²⁺ influx**, not Na⁺; twitches can summate', 'Ureter, vas deferens, some vessels'],
            ['**B. Slow waves**', 'Spontaneous subthreshold oscillations (L-type Ca²⁺ + Ca²⁺-activated K⁺ channels) change force by themselves; bursts of APs on the crests add more', '**GI tract** (interstitial cells of Cajal; beyond)'],
            ['**C. Tonic**', 'No APs; membrane potential and force change **together** in graded fashion (neural, hormonal, paracrine, metabolites, stretch)', '**Vascular** smooth muscle'],
            ['**D. Pharmacomechanical coupling**', '**No change in membrane potential**; agonist changes Ca²⁺ (IP₃ release, ligand-gated channels) or MLCP activity', '**Angiotensin II (AT1)**, **vasopressin (V1)**: both Gq'],
          ],
        },
        { type: 'slide', n: 28, caption: 'Automaticity: pacemaker potentials vs slow waves.', identify: ['Pacemaker potential (no stable rest)', 'Slow waves with spike bursts'] },
        { type: 'slide', n: 31, caption: 'Slow waves change force on their own; spike bursts add more (GI smooth muscle).', identify: ['Slow waves', 'Spike bursts', 'Contractile force'] },
        { type: 'slide', n: 33, caption: 'Tonic smooth muscle: graded depolarization and force change in parallel without APs.', identify: ['Membrane potential', 'Contractile force'] },
        { type: 'slide', n: 34, caption: 'Pharmacomechanical coupling: force rises with no change in membrane potential.', identify: ['Agonist applied', 'Flat membrane potential', 'Rising force'] },
        { type: 'slide', n: 38, caption: 'Ca²⁺ sources: L-type channels from the ECF, and SR release via RyR (Ca²⁺-triggered) and IP₃ receptors.', identify: ['L-type Ca²⁺ channel', 'SERCA', 'Ryanodine receptor', 'IP₃ receptor', 'Gq receptor'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Two Ca²⁺ sources, unlike skeletal muscle',
          items: [
            '**Extracellular** Ca²⁺ through **voltage-gated L-type channels** (opened by depolarization, with or without an AP). This is why **dihydropyridine CCBs** (amlodipine, nifedipine) relax vascular smooth muscle (beyond).',
            '**SR** Ca²⁺ via **ryanodine receptors** (triggered by entering Ca²⁺, like the heart; not mechanical coupling) and via **IP₃ receptors** (Gq pathway).',
          ],
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Regulating tone: MLCK vs MLCP',
      nodes: [
        {
          type: 'p',
          text: 'At any moment, contractile strength reflects the **relative activity of MLCK and MLCP**. Anything that activates MLCK or inhibits MLCP contracts; anything that inhibits MLCK or activates MLCP relaxes. Because cytosolic Ca²⁺ can be adjusted incrementally, smooth muscle force can be tuned finely.',
        },
        { type: 'svg', title: 'The MLCK–MLCP balance', svg: mlcSvg },
        { type: 'slide', n: 39, caption: 'Second messengers act directly on the enzymes: PKA inhibits MLCK, PKG activates MLCP, Rho kinase inhibits MLCP.', identify: ['cAMP → PKA ⊣ MLCK', 'cGMP → PKG → MLCP', 'Rho kinase ⊣ MLCP'] },
        {
          type: 'table',
          title: 'Mediators that relax: ↑ cAMP (Gs) or ↑ cGMP',
          head: ['Mediator', 'Receptor', 'Messenger', 'Regulation', 'Source'],
          rows: [
            ['**Epinephrine**', '**β2**', '↑ cAMP (Gs)', 'Endocrine', 'Adrenal medulla'],
            ['**Adenosine**', '**A2**', '↑ cAMP (Gs)', 'Paracrine', 'Active tissue → **metabolic vasodilation**'],
            ['**Prostacyclin (PGI₂)**', '**IP**', '↑ cAMP (Gs)', 'Paracrine', 'Endothelium'],
            ['**Nitric oxide (NO)**', '**Soluble guanylyl cyclase** (cytoplasm; NO diffuses in)', '↑ cGMP', 'Paracrine', 'Endothelium'],
            ['**ANP**', '**NPR** (particulate guanylyl cyclase on the surface)', '↑ cGMP', 'Endocrine', 'Atrial myocytes'],
          ],
        },
        {
          type: 'table',
          title: 'Mediators that contract: Gq → IP₃ + Rho kinase',
          head: ['Mediator', 'Receptor', 'Regulation'],
          rows: [
            ['**Norepinephrine**', '**α1**', 'Neural (sympathetic)'],
            ['**Epinephrine** (high levels)', '**α1**', 'Endocrine'],
            ['**Angiotensin II**', '**AT1**', 'Endocrine'],
            ['**Vasopressin (ADH)**', '**V1**', 'Endocrine'],
            ['**Endothelin-1**', '**ETA**', 'Paracrine (endothelium)'],
            ['**Thromboxane A₂**', '**TP**', 'Paracrine (platelets)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'The lecture\'s two shortcuts',
          items: [
            '**Shortcut 1:** ↑ **cAMP or cGMP** (whatever the source) → smooth muscle **relaxes**; ↓ cAMP/cGMP → contracts.',
            '**Shortcut 2:** **Gq** receptors always **contract** smooth muscle, by IP₃-induced SR Ca²⁺ release **and** Rho kinase inhibition of MLCP.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Drugs that use these pathways (beyond lecture)',
          items: [
            '**Nitrates** (nitroglycerin, nitroprusside) → NO → sGC → ↑cGMP → venodilation (↓ preload) for angina.',
            '**PDE5 inhibitors** (sildenafil, tadalafil) keep cGMP high: erectile dysfunction, pulmonary hypertension. **Never with nitrates** (profound hypotension).',
            '**β2 agonists** (albuterol) → ↑cAMP: bronchodilation, tocolysis (terbutaline).',
            '**Prostacyclin analogs** (epoprostenol) for pulmonary arterial hypertension; **endothelin antagonists** (bosentan) block ETA.',
            '**α1 blockers** (prazosin, tamsulosin), **ARBs** (losartan, block AT1), **fasudil** (Rho kinase inhibitor, used in Japan for vasospasm).',
          ],
          beyondLecture: true,
        },
        {
          type: 'p',
          text: 'Vascular smooth muscle is innervated mostly by the **sympathetic** system, with opposite effects through two receptors: **α1** (mostly **NE** from nerve endings) → **vasoconstriction**, and **β2** (mostly circulating **epinephrine** from the adrenal medulla) → **vasodilation**.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In smooth muscle, the Ca²⁺-binding protein that initiates contraction is:',
      choices: [
        { text: 'Troponin C', why: 'Smooth muscle has no troponin.' },
        { text: 'Calmodulin', why: 'Correct.' },
        { text: 'Calsequestrin', why: 'SR storage protein.' },
        { text: 'Tropomyosin', why: 'Doesn\'t bind Ca²⁺.' },
        { text: 'Caldesmon', why: 'Thin-filament inhibitor; not the trigger.' },
      ],
      answer: 1,
      explanation: 'Ca²⁺-calmodulin activates **MLCK**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What does myosin light chain kinase do?',
      choices: [
        { text: 'Dephosphorylates myosin, causing relaxation', why: 'That\'s MLCP.' },
        { text: 'Phosphorylates myosin regulatory light chains, allowing cross-bridge formation', why: 'Correct.' },
        { text: 'Moves tropomyosin', why: 'Skeletal mechanism.' },
        { text: 'Pumps Ca²⁺ into the SR', why: 'SERCA.' },
        { text: 'Phosphorylates actin', why: 'Its substrate is myosin.' },
      ],
      answer: 1,
      explanation: 'Smooth muscle is regulated at the **thick filament**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Smooth muscle cells anchor actin filaments to:',
      choices: [
        { text: 'Z discs', why: 'Striated muscle.' },
        { text: 'Dense bodies containing α-actinin', why: 'Correct.' },
        { text: 'Intercalated discs', why: 'Cardiac.' },
        { text: 'M lines', why: 'Myosin anchors.' },
        { text: 'Hemidesmosomes', why: 'Epithelium.' },
      ],
      answer: 1,
      explanation: 'Dense bodies are the smooth-muscle Z-disc equivalent.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which type of smooth muscle is found in the iris and the piloerector muscles?',
      choices: [
        { text: 'Single-unit', why: 'Gut, uterus, bladder.' },
        { text: 'Multi-unit', why: 'Correct.' },
        { text: 'Cardiac', why: 'Not smooth muscle.' },
        { text: 'Tonic only', why: 'An electrical pattern, not a structural type.' },
        { text: 'Striated', why: 'Smooth muscle isn\'t striated.' },
      ],
      answer: 1,
      explanation: 'Multi-unit: each cell innervated → fine control.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The upstroke of a smooth muscle action potential is carried mainly by:',
      choices: [
        { text: 'Fast Na⁺ channels', why: 'Nerve and skeletal muscle.' },
        { text: 'L-type Ca²⁺ channels', why: 'Correct.' },
        { text: 'K⁺ channels', why: 'Repolarize.' },
        { text: 'Cl⁻ channels', why: 'Not the upstroke.' },
        { text: 'IP₃ receptors', why: 'SR release, not the AP.' },
      ],
      answer: 1,
      explanation: 'Ca²⁺ both depolarizes and supplies contractile Ca²⁺.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Contraction of smooth muscle with no change in membrane potential is called:',
      choices: [
        { text: 'Electromechanical coupling', why: 'Requires a voltage change.' },
        { text: 'Pharmacomechanical coupling', why: 'Correct.' },
        { text: 'Tetanus', why: 'Summation of twitches.' },
        { text: 'Latch', why: 'Force maintenance.' },
        { text: 'Stress relaxation', why: 'Response to stretch.' },
      ],
      answer: 1,
      explanation: 'E.g., angiotensin II (AT1, Gq) → IP₃-Ca²⁺ release.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Nitric oxide relaxes vascular smooth muscle by:',
      choices: [
        { text: 'Activating Gs and raising cAMP', why: 'β2/A2/IP pathway.' },
        { text: 'Activating soluble guanylyl cyclase → cGMP → PKG → MLC phosphatase', why: 'Correct.' },
        { text: 'Blocking α1 receptors', why: 'Not NO.' },
        { text: 'Inhibiting SERCA', why: 'Would contract.' },
        { text: 'Activating Rho kinase', why: 'Would contract.' },
      ],
      answer: 1,
      explanation: 'NO diffuses from endothelium into smooth muscle → sGC.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Rho kinase promotes smooth muscle contraction by:',
      choices: [
        { text: 'Activating MLCK', why: 'Not its main action.' },
        { text: 'Inhibiting myosin light chain phosphatase', why: 'Correct.' },
        { text: 'Raising cAMP', why: 'Would relax.' },
        { text: 'Opening L-type Ca²⁺ channels', why: 'Not its mechanism.' },
        { text: 'Binding troponin', why: 'None in smooth muscle.' },
      ],
      answer: 1,
      explanation: 'Less phosphatase → more phosphorylated myosin at the same Ca²⁺ (Ca²⁺ sensitization).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which mediator relaxes vascular smooth muscle via Gs and cAMP?',
      choices: [
        { text: 'Endothelin-1', why: 'ETA, Gq → contraction.' },
        { text: 'Prostacyclin', why: 'Correct. IP receptor.' },
        { text: 'Thromboxane A₂', why: 'TP, Gq → contraction.' },
        { text: 'Angiotensin II', why: 'AT1, Gq → contraction.' },
        { text: 'Vasopressin at V1', why: 'Gq → contraction.' },
      ],
      answer: 1,
      explanation: 'PGI₂ (endothelium) → IP → ↑cAMP. Also β2 and adenosine A2.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The "latch state" allows smooth muscle to:',
      choices: [
        { text: 'Contract faster than skeletal muscle', why: 'It is slower.' },
        { text: 'Maintain force with very little ATP use', why: 'Correct.' },
        { text: 'Tetanize', why: 'Not the concept.' },
        { text: 'Contract without Ca²⁺ ever rising', why: 'Ca²⁺ starts contraction.' },
        { text: 'Generate Na⁺ action potentials', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Dephosphorylated bridges stay attached → tone (e.g., vascular) held economically.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Compared with skeletal muscle, smooth muscle has:',
      choices: [
        { text: 'An actin:myosin ratio of 2:1', why: 'That is skeletal.' },
        { text: 'An actin:myosin ratio of about 10–15:1 and no troponin', why: 'Correct.' },
        { text: 'Sarcomeres and striations', why: 'None.' },
        { text: 'Multiple peripheral nuclei', why: 'One central nucleus.' },
        { text: 'No ability to divide', why: 'It can divide.' },
      ],
      answer: 1,
      explanation: 'Lots of actin, longer side-polar myosin, regulation by calmodulin/MLCK.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Slow waves in GI smooth muscle are generated mainly by:',
      choices: [
        { text: 'Fast Na⁺ channels', why: 'Not in smooth muscle.' },
        { text: 'L-type Ca²⁺ channels and Ca²⁺-activated K⁺ channels', why: 'Correct.' },
        { text: 'Nicotinic receptors', why: 'Ganglia/NMJ.' },
        { text: 'Rho kinase', why: 'Biochemical, not electrical.' },
        { text: 'SERCA alone', why: 'Not the oscillator.' },
      ],
      answer: 1,
      explanation: 'Subthreshold oscillations (paced by interstitial cells of Cajal) set GI contraction rhythm.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 64-year-old man taking isosorbide mononitrate for stable angina takes sildenafil obtained from a friend. An hour later he is lightheaded with BP 72/40 mm Hg. What explains the interaction?',
      choices: [
        { text: 'Both drugs raise cGMP in vascular smooth muscle: nitrates by making NO, sildenafil by blocking its breakdown (PDE5)', why: 'Correct.' },
        { text: 'Sildenafil blocks α1 receptors', why: 'Not its mechanism.' },
        { text: 'Nitrates raise cAMP', why: 'They raise cGMP.' },
        { text: 'Sildenafil activates Rho kinase', why: 'Would contract vessels.' },
        { text: 'Nitrates inhibit MLCK directly', why: 'Through PKG → MLCP.' },
      ],
      answer: 0,
      explanation: 'Shortcut 1: ↑cGMP → relaxation. Combined → profound vasodilation. Contraindicated together.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 32-year-old woman at 29 weeks\' gestation is in preterm labor. A drug is chosen to relax uterine smooth muscle by raising cAMP. Which receptor does it target?',
      choices: [
        { text: 'β2-adrenergic', why: 'Correct. Terbutaline.' },
        { text: 'Oxytocin receptor agonist', why: 'Would contract the uterus.' },
        { text: 'α1-adrenergic', why: 'Would contract.' },
        { text: 'V1', why: 'Would contract.' },
        { text: 'TP', why: 'Would contract.' },
      ],
      answer: 0,
      explanation: 'β2 → Gs → cAMP → PKA inhibits MLCK. (Nifedipine, indomethacin and magnesium are other tocolytics.)',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 58-year-old woman with septic shock remains hypotensive on norepinephrine. Vasopressin is added and her BP improves. Through which receptor and coupling mechanism does vasopressin constrict vessels?',
      choices: [
        { text: 'V2, Gs → cAMP', why: 'V2 is the renal aquaporin receptor; cAMP relaxes smooth muscle.' },
        { text: 'V1, Gq → IP₃ and Rho kinase (pharmacomechanical coupling)', why: 'Correct.' },
        { text: 'α1 directly', why: 'Vasopressin isn\'t an adrenergic agonist.' },
        { text: 'Nicotinic receptors on smooth muscle', why: 'No.' },
        { text: 'β2', why: 'Would dilate.' },
      ],
      answer: 1,
      explanation: 'V1 (Gq) raises Ca²⁺ and sensitizes via Rho kinase, adding to α1 vasoconstriction.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 70-year-old man with hypertension starts amlodipine. His BP falls and he develops ankle edema, but his skeletal muscle strength is unchanged. Why does amlodipine relax arterioles but not skeletal muscle?',
      choices: [
        { text: 'Vascular smooth muscle depends on Ca²⁺ influx through L-type channels; skeletal muscle uses SR Ca²⁺ released by mechanical DHPR-RyR1 coupling', why: 'Correct.' },
        { text: 'Skeletal muscle lacks DHPR', why: 'It has DHPR (as a voltage sensor).' },
        { text: 'Amlodipine raises cGMP', why: 'It blocks Ca²⁺ channels.' },
        { text: 'Smooth muscle has troponin', why: 'It doesn\'t.' },
        { text: 'Amlodipine activates MLCK in skeletal muscle', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Dihydropyridines block vascular L-type channels → less Ca²⁺-calmodulin-MLCK. Precapillary dilation raises capillary pressure → edema.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'An 8-week-old has had bilious vomiting and abdominal distension since birth, with delayed passage of meconium. Rectal biopsy shows absent ganglion cells in the submucosal and myenteric plexuses. Why is the affected segment contracted and obstructive?',
      choices: [
        { text: 'Without enteric inhibitory neurons (NO, VIP), the smooth muscle can\'t relax to let contents pass', why: 'Correct.' },
        { text: 'Smooth muscle cells are absent', why: 'Muscle is present; neurons are missing.' },
        { text: 'The muscle has excess troponin', why: 'No troponin in smooth muscle.' },
        { text: 'Slow waves are faster', why: 'Not the mechanism.' },
        { text: 'There is too much NO', why: 'NO is lacking.' },
      ],
      answer: 0,
      explanation: '**Hirschsprung disease**: failed neural crest migration → no inhibitory enteric neurons → tonically contracted ("gate" stays shut) aganglionic segment.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 35-year-old woman has 10 years of progressive dysphagia to both solids and liquids, regurgitation of undigested food and a "bird\'s beak" on barium swallow. Manometry shows a lower esophageal sphincter that fails to relax. Which loss best explains it?',
      choices: [
        { text: 'Loss of inhibitory myenteric neurons that release NO and VIP to relax the sphincter', why: 'Correct.' },
        { text: 'Loss of excitatory cholinergic neurons', why: 'Would weaken, not tighten, the sphincter.' },
        { text: 'Skeletal muscle weakness of the upper esophagus', why: 'Not achalasia.' },
        { text: 'Excess cAMP in sphincter muscle', why: 'Would relax it.' },
        { text: 'Gap junction loss', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: '**Achalasia**: the LES is a "gate" smooth muscle; without NO/VIP input it can\'t relax. Nitrates and CCBs help briefly by relaxing smooth muscle.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 46-year-old woman with a history of migraines has low-grade hypertension. During a stressful week she develops cold, pale fingers that turn blue then red in the cold. Which pathway most directly mediates the initial digital artery spasm?',
      choices: [
        { text: 'Sympathetic NE → α1 (Gq) → IP₃-Ca²⁺ and Rho kinase in digital artery smooth muscle', why: 'Correct.' },
        { text: 'Parasympathetic ACh → M3 on digital arteries', why: 'Systemic arterioles lack parasympathetic innervation.' },
        { text: 'Epinephrine → β2', why: 'Would dilate.' },
        { text: 'NO → cGMP', why: 'Would dilate.' },
        { text: 'Adenosine → A2', why: 'Would dilate.' },
      ],
      answer: 0,
      explanation: '**Raynaud phenomenon**: exaggerated sympathetic α1 (and α2c) vasoconstriction to cold/stress. Treat with CCBs or nitrates (relaxing shortcuts).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 60-year-old man with chronic constipation and bloating has tenderness and tissue texture changes over the left lower thoracic and upper lumbar paraspinals and a tight psoas. Which statement about autonomic control of his colonic smooth muscle supports OMT aimed at these regions?',
      choices: [
        { text: 'Sympathetic (T10–L2) input inhibits colonic motility, and the left colon\'s parasympathetic supply is pelvic splanchnic (S2–S4); treatment aims to reduce sympathetic facilitation and address sacral dysfunction', why: 'Correct.' },
        { text: 'Parasympathetic input to the entire colon is from the vagus', why: 'Vagus reaches only to the proximal ⅔ of the transverse colon.' },
        { text: 'Sympathetic input increases colonic peristalsis', why: 'Sympathetic input inhibits motility.' },
        { text: 'Colonic smooth muscle is multi-unit and needs a synapse on every cell', why: 'It is single-unit.' },
        { text: 'Colonic motility is purely voluntary', why: 'It is involuntary.' },
      ],
      answer: 0,
      explanation: 'Single-unit GI smooth muscle is modulated by the ANS: sympathetic ↓ motility (inferior mesenteric, T12–L2 for the left colon), parasympathetic ↑ motility (pelvic splanchnics S2–S4 for the left colon).',
      omm: true,
      beyondLecture: true,
    },
  ],
}
