// Source: FMM1/Physiology.zip › PHY#3 - Resting membrane potential, excitable membranes Fall 2026 DSR.pptx — Fruzsina K. Johnson, MD (52 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const lineSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Voltage number line from minus 100 to plus 130 millivolts. Potassium equilibrium potential about minus 90, chloride about minus 70 to minus 80, neuron resting potential about minus 70, skeletal and cardiac muscle resting potential about minus 90, sodium equilibrium potential about plus 60, calcium about plus 120. Opening channels for an ion pulls membrane potential toward that ion's equilibrium potential; the distance between Vm and E is the driving force">
<style>
.nl-t{fill:var(--ink);font-size:13px;font-weight:700}
.nl-s{fill:var(--muted);font-size:11px}
.nl-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="nl-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="nl-t" x="340" y="18" text-anchor="middle">Every ion pulls Vm toward its own equilibrium potential</text>
<line x1="40" y1="110" x2="650" y2="110" stroke="var(--ink)" stroke-width="2"/>
<g class="nl-s" text-anchor="middle">
<line x1="54" y1="104" x2="54" y2="116" stroke="var(--ink)"/><text x="54" y="132">−100</text>
<line x1="186" y1="104" x2="186" y2="116" stroke="var(--ink)"/><text x="186" y="132">−50</text>
<line x1="319" y1="104" x2="319" y2="116" stroke="var(--ink)"/><text x="319" y="132">0 mV</text>
<line x1="451" y1="104" x2="451" y2="116" stroke="var(--ink)"/><text x="451" y="132">+50</text>
<line x1="584" y1="104" x2="584" y2="116" stroke="var(--ink)"/><text x="584" y="132">+100</text>
</g>
<circle cx="80" cy="110" r="7" fill="var(--c3)"/>
<text class="nl-b" x="80" y="88" text-anchor="middle">E_K ≈ −90</text>
<circle cx="120" cy="110" r="6" fill="var(--c6)"/>
<text class="nl-s" x="120" y="66" text-anchor="middle">E_Cl ≈ −70 to −80</text>
<line x1="120" y1="70" x2="120" y2="102" stroke="var(--line)"/>
<circle cx="478" cy="110" r="7" fill="var(--c1)"/>
<text class="nl-b" x="478" y="88" text-anchor="middle">E_Na ≈ +60</text>
<circle cx="637" cy="110" r="7" fill="var(--c4)"/>
<text class="nl-b" x="630" y="88" text-anchor="middle">E_Ca ≈ +120</text>
<path d="M80,150 v12 h53 v-12" fill="none" stroke="var(--c3)"/>
<text class="nl-s" x="106" y="178" text-anchor="middle">muscle Vm −90 · neuron −70</text>
<path d="M133,200 h330" stroke="var(--c1)" stroke-width="2" marker-end="url(#nl-ar)"/>
<text class="nl-s" x="300" y="192" text-anchor="middle">open Na⁺ (or Ca²⁺) channels → depolarize toward E_Na</text>
<path d="M300,238 h-205" stroke="var(--c3)" stroke-width="2" marker-end="url(#nl-ar)"/>
<text class="nl-s" x="200" y="230" text-anchor="middle">open K⁺ (or Cl⁻) channels → repolarize/hyperpolarize</text>
</svg>`

const apSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neuron action potential. Resting potential minus 70 mV, a stimulus reaches threshold about minus 55, upstroke from Na influx through opening voltage-gated Na channels overshoots to about plus 30, downstroke from Na channel inactivation and K efflux through delayed voltage-gated K channels, then a hyperpolarizing afterpotential toward E K before returning to rest. Absolute refractory period spans upstroke and most of the downstroke when Na channels are open or inactivated; relative refractory period follows during the afterpotential when some Na channels have recovered and K channels remain open. Below, the three states of the Na channel: closed (activation gate closed, inactivation gate open) at rest, open (both open) during upstroke, inactivated (inactivation gate closed) at the peak, and recovery to closed requires repolarization">
<style>
.ap-t{fill:var(--ink);font-size:13px;font-weight:700}
.ap-s{fill:var(--muted);font-size:11px}
.ap-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ap-t" x="340" y="18" text-anchor="middle">A "typical" (neuron) action potential and the Na⁺ channel behind it</text>
<line x1="60" y1="36" x2="60" y2="226" stroke="var(--ink)"/>
<g class="ap-s" text-anchor="end">
<text x="54" y="62">+30</text><text x="54" y="92">0</text><text x="54" y="160">−55</text><text x="54" y="190">−70</text><text x="54" y="218">−90</text>
</g>
<line x1="60" y1="88" x2="640" y2="88" stroke="var(--line)" stroke-dasharray="3 3"/>
<line x1="60" y1="156" x2="640" y2="156" stroke="var(--c6)" stroke-dasharray="4 3"/>
<text class="ap-s" x="66" y="152">threshold</text>
<line x1="60" y1="214" x2="640" y2="214" stroke="var(--c3)" stroke-dasharray="2 4"/>
<text class="ap-s" x="636" y="226" text-anchor="end">E_K</text>
<rect x="196" y="40" width="142" height="186" fill="var(--c1)" opacity="0.1"/>
<rect x="338" y="40" width="130" height="186" fill="var(--c6)" opacity="0.12"/>
<text class="ap-b" x="267" y="236" text-anchor="middle">Absolute refractory</text>
<text class="ap-b" x="403" y="236" text-anchor="middle">Relative refractory</text>
<path d="M60,186 L150,186 Q175,186 196,156 Q210,120 222,60 Q232,52 244,64 Q290,170 338,208 Q380,226 430,204 Q470,190 520,186 L640,186" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
<text class="ap-s" x="150" y="178" text-anchor="middle">stimulus</text>
<text class="ap-b" x="168" y="122">Upstroke</text>
<text class="ap-s" x="140" y="136">Na⁺ in (+ feedback)</text>
<text class="ap-b" x="252" y="56">Overshoot</text>
<text class="ap-b" x="282" y="124">Downstroke</text>
<text class="ap-s" x="282" y="138">Na⁺ inactivation + K⁺ out</text>
<text class="ap-b" x="480" y="132">After-hyperpolarization</text>
<text class="ap-s" x="480" y="146">K⁺ channels slow to close</text>
<g>
<rect x="70" y="262" width="170" height="84" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ap-b" x="155" y="280" text-anchor="middle">1. Closed (rest)</text>
<rect x="120" y="290" width="70" height="26" fill="var(--paper)" stroke="var(--ink)"/>
<line x1="122" y1="316" x2="188" y2="316" stroke="var(--c1)" stroke-width="5"/>
<text class="ap-s" x="155" y="334" text-anchor="middle">m gate shut, h gate open</text>
</g>
<g>
<rect x="255" y="262" width="170" height="84" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ap-b" x="340" y="280" text-anchor="middle">2. Open (upstroke)</text>
<rect x="305" y="290" width="70" height="26" fill="var(--paper)" stroke="var(--ink)"/>
<path d="M340,292 v22" stroke="var(--c1)" stroke-width="2"/>
<text class="ap-s" x="340" y="334" text-anchor="middle">both gates open: Na⁺ flows in</text>
</g>
<g>
<rect x="440" y="262" width="170" height="84" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ap-b" x="525" y="280" text-anchor="middle">3. Inactivated (peak)</text>
<rect x="490" y="290" width="70" height="26" fill="var(--paper)" stroke="var(--ink)"/>
<circle cx="525" cy="312" r="7" fill="var(--c4)"/>
<text class="ap-s" x="525" y="334" text-anchor="middle">h gate shut until repolarized</text>
</g>
</svg>`

export default {
  summary: [
    '**Why there is a membrane potential:** a high-resistance membrane separates ICF and ECF with **different ion concentrations** (made by active transport): **Na⁺ and Cl⁻ high outside, K⁺ high inside**, plus trapped **negative intracellular proteins**. Osmolarity is the same on both sides. Convention: ECF = 0 mV, so resting **Vm is negative** (neurons ≈ **−70 mV**, skeletal/cardiac muscle ≈ **−90 mV**, cardiac pacemaker ≈ **−65 mV**).',
    '**Nernst equation:** E_x = (61/z)·log([X]out/[X]in) → **E_K ≈ −90 mV**, **E_Na ≈ +60 mV**, E_Ca ≈ +120 mV. At E_x there is no net movement of that ion. **Driving force = Vm − E_x**; current I = g·(Vm − E_x).',
    '**Goldman-Hodgkin-Katz (chord conductance):** Vm is the **conductance-weighted average** of all equilibrium potentials. At rest, **K⁺ leak channels** dominate, so **Vm ≈ E_K**. ↑ECF K⁺ (**hyperkalemia**) **depolarizes**; hypokalemia **hyperpolarizes**. The **Na⁺/K⁺-ATPase** (3:2, electrogenic) maintains the gradients and adds a few mV of negativity.',
    '**Action potential:** threshold → **voltage-gated Na⁺ channels** open (positive feedback) → upstroke and **overshoot** → Na⁺ channels **inactivate** while slower **voltage-gated K⁺ channels** open → repolarization → **after-hyperpolarization**. Na⁺ channels have **3 states** (closed → open → inactivated; must repolarize to reset); K⁺ channels have 2.',
    '**Refractory periods:** **absolute** (most Na⁺ channels inactivated: no stimulus works) and **relative** (some recovered, K⁺ still open: a bigger stimulus works). **Extracellular Ca²⁺** stabilizes Na⁺ channels: **hypocalcemia → hyperexcitability** (tetany, Chvostek/Trousseau); hypercalcemia → less excitable. **Local anesthetics** block Na⁺ channels with **use dependence**.',
  ],
  sections: [
    {
      id: 'origin',
      title: 'Where the resting membrane potential comes from',
      nodes: [
        { type: 'slide', n: 5, caption: '"Vital to remember": ICF vs ECF composition at rest.', identify: ['Na⁺ 15 inside vs 145 mM outside', 'K⁺ 120 inside vs 4.2 mM outside', 'Cl⁻ 20 inside vs 113 mM outside', 'Protein inside only', 'Osmolarity 285 both sides'] },
        {
          type: 'list',
          title: 'Three ingredients',
          items: [
            'Two water compartments (ECF and ICF) separated by a membrane with **high resistance** (low conductance) to ions.',
            '**Very different ion concentrations** on each side (especially Na⁺, K⁺, Cl⁻, Ca²⁺), created and maintained by **active transport**.',
            '**Negatively charged intracellular proteins** that can\'t leave.',
          ],
        },
        {
          type: 'table',
          title: 'Resting membrane potentials',
          head: ['Cell', 'Typical Vm'],
          rows: [
            ['Range across human cells', '−40 to −90 mV'],
            ['**Neurons**', '≈ **−70 mV**'],
            ['**Skeletal and cardiac (working) muscle**', '≈ **−90 mV**'],
            ['**Cardiac pacemaker cells**', '≈ −65 mV (unstable: drift toward threshold; beyond)'],
          ],
        },
        {
          type: 'p',
          text: 'Most cells have a resting potential, but **excitable cells** (neurons, skeletal, smooth and cardiac muscle; also sensory and secretory cells) can rapidly and selectively change ion permeability to signal. Sensory cells produce **receptor potentials**, neurons produce **action potentials**, and muscle and secretory cells use voltage changes to raise intracellular **Ca²⁺** for contraction or secretion. Vm stays "resting" only until a current changes it.',
        },
      ],
    },
    {
      id: 'channels',
      title: 'Ion channels',
      nodes: [
        {
          type: 'p',
          text: 'Ions cross the membrane **passively through channels** (down their electrochemical gradients) or **actively through pumps** (against them). Channels are hydrophilic passageways that are always present in the membrane and are opened or closed by **gating**; they give **high permeability** and very fast transport.',
        },
        {
          type: 'table',
          head: ['Property', 'Meaning', 'Example'],
          rows: [
            ['**Selectivity**', 'Which ions pass: highly selective (Na⁺, K⁺, Ca²⁺ channels) or **nonselective** (groups of cations or anions)', '**Nicotinic ACh receptor** at the motor end plate: nonselective cation channel (Na⁺ in, K⁺ out)'],
            ['**Conductance (g)**', 'How many ions pass; measured in picosiemens (1 to >100 pS). Can differ by direction; modified by phosphorylation', '**Inward rectifier**: conducts better into the cell than out'],
            ['**Gating**', 'What opens or closes the channel', 'Voltage-gated; **ligand-gated** (extracellular agonist, e.g., ACh); intracellular messengers (Ca²⁺, ATP, cGMP, phosphorylation); **mechanical stretch**'],
            ['**Number**', 'Channel insertion or removal also changes permeability', ''],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Succinylcholine and hyperkalemia',
          text: 'The lecture\'s pharmacology hook: **succinylcholine** is a **depolarizing** neuromuscular blocker that holds nicotinic receptors **open**. Because that channel is nonselective, **K⁺ leaks out** of every muscle fiber → serum K⁺ rises ~0.5 mEq/L normally. In patients with **upregulated, extrajunctional receptors** (burns, crush injury, denervation, prolonged immobilization, myopathies like Duchenne) the rise can be massive → **cardiac arrest**. Avoid it in those settings.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'nernst',
      title: 'Equilibrium potentials: the Nernst equation',
      nodes: [
        {
          type: 'p',
          text: 'Two forces act on an ion: its **chemical gradient** (concentration difference, Fick\'s law) and the **electrical gradient** (charges attract or repel). The net flux depends on the combination. The **equilibrium potential (E_x)** is the membrane voltage at which those forces balance exactly, so there is **no net movement** of that ion.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Nernst, simplified for 37 °C',
          items: [
            '**E_x = (61 / z) · log₁₀([X]outside / [X]inside)** in mV; z = valence (+1 Na⁺, K⁺; +2 Ca²⁺; −1 Cl⁻).',
            '**E_Na = 61 log(145/15) ≈ +60 mV**: Na⁺ wants to go in, so the inside must be positive to stop it.',
            '**E_K = 61 log(5/150) ≈ −90 mV**: K⁺ wants to go out, so the inside must be negative to hold it.',
            'A tenfold gradient = 61 mV for a monovalent ion; 30.5 mV for Ca²⁺.',
            'Nernst assumes the membrane is **freely permeable** to that ion; real permeability varies.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Equilibrium potentials for Na⁺ (+60 mV) and K⁺ (−90 mV).', identify: ['E_Na = +60 mV', 'E_K = −90 mV'] },
        { type: 'svg', title: 'Equilibrium potentials on a voltage line', svg: lineSvg },
        { type: 'slide', n: 24, caption: 'Driving force = Vm − E_x; ions move only when their channels open. At rest, K⁺ leak channels are open.', identify: ['Vm (dashed line)', 'Na⁺ and Ca²⁺ driven in', 'K⁺ driven out'] },
        {
          type: 'table',
          title: 'What happens when a channel opens',
          head: ['Ion', 'E_x', 'Flow when channels open', 'Effect on Vm'],
          rows: [
            ['**K⁺**', '≈ −90 mV', '**Out** (efflux)', 'Repolarization or **hyperpolarization**'],
            ['**Na⁺**', '≈ +60 mV', '**In**', '**Depolarization**'],
            ['**Ca²⁺**', '≈ +120 mV', '**In**', '**Depolarization**'],
            ['**Cl⁻**', '≈ −70 to −80 mV', '**In** (in most mature neurons)', '**Hyperpolarization** (inhibition)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"Everything moves inward except K⁺"',
          text: 'When channels open in an excitable cell, Na⁺, Ca²⁺ and Cl⁻ flow **in**; only **K⁺ flows out**. Cation in = depolarize; K⁺ out or Cl⁻ in = toward hyperpolarization.',
        },
      ],
    },
    {
      id: 'rmp',
      title: 'Putting it together: GHK and the resting potential',
      nodes: [
        {
          type: 'p',
          text: 'Ions moving through channels are **currents: I_x = g_x (Vm − E_x)**. Conductance (g) depends on how many channels for that ion are present and open. The membrane potential at any moment is the **weighted average** of every ion\'s equilibrium potential, weighted by its share of total conductance (the chord conductance form of the **Goldman-Hodgkin-Katz** equation):',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Vm = (g_Na/g_T)·E_Na + (g_K/g_T)·E_K + (g_Ca/g_T)·E_Ca + (g_Cl/g_T)·E_Cl',
          text: 'At rest, **K⁺ leak channels** are open and Na⁺ and Ca²⁺ channels are mostly closed, so the K⁺ term dominates and **Vm sits near E_K**. Neurons rest a bit above E_K (−70 vs −90) because they have some resting Na⁺ (and Cl⁻) permeability. During an action potential, g_Na briefly dominates, so Vm swings toward E_Na. **Whichever ion has the highest conductance controls Vm.**',
        },
        { type: 'slide', n: 31, caption: 'Changing ECF K⁺ shifts E_K and therefore the resting potential.', identify: ['Hypokalemia: hyperpolarized', 'Normal', 'Hyperkalemia: depolarized'] },
        {
          type: 'table',
          title: 'Extracellular K⁺ and the resting potential',
          head: ['State', 'E_K', 'Resting Vm', 'Excitability (beyond lecture)'],
          rows: [
            ['**Hypokalemia** (↓ ECF K⁺)', 'More negative (bigger gradient)', '**Hyperpolarized**', 'Harder to reach threshold → **muscle weakness**, ileus; cardiac: U waves, arrhythmias'],
            ['**Hyperkalemia** (↑ ECF K⁺)', 'Less negative', '**Depolarized**', 'Mild: more excitable. Sustained: Na⁺ channels **inactivate** → paralysis, **peaked T waves**, wide QRS, sine wave, **asystole/VF**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why severe hyperkalemia paralyzes instead of excites',
          text: 'Depolarization moves Vm closer to threshold, which at first makes cells **more** excitable. But a sustained depolarization also closes the Na⁺ channels\' **inactivation gates**, and they can\'t reset until the membrane repolarizes. With fewer available Na⁺ channels, action potentials get weaker and slower, then fail. That is why the emergency treatment starts with **IV calcium** (stabilizes the membrane by raising the threshold), then shifts K⁺ into cells (**insulin + glucose**, β2 agonists) and removes it.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'The Na⁺/K⁺-ATPase\'s role in the resting potential',
          head: ['Effect', 'Detail'],
          rows: [
            ['**Indirect (main)**', 'Maintains the Na⁺ and K⁺ gradients that create every equilibrium potential'],
            ['**Direct (small)**', '**Electrogenic**: 3 Na⁺ out for 2 K⁺ in makes the inside a few mV more negative'],
            ['When it fails', '**Digitalis** blocks it; **low O₂/ATP** (ischemia) compromises it → gradients run down, cells depolarize and swell'],
          ],
        },
      ],
    },
    {
      id: 'ap',
      title: 'The action potential',
      nodes: [
        {
          type: 'table',
          title: 'Terminology (you must know this)',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Depolarization**', 'Cation **influx** (inward current) neutralizes inside negativity → Vm less negative (upward deflection)'],
            ['**Hyperpolarization**', 'Cation **efflux** (outward current) or anion influx → Vm more negative (downward deflection)'],
            ['**Threshold potential**', 'Vm at which an action potential becomes **inevitable**'],
            ['**Upstroke**', 'Rapid depolarization'],
            ['**Overshoot**', 'Portion above 0 mV: polarity reversed, inside positive'],
            ['**Downstroke**', 'Repolarization'],
            ['**(Hyperpolarizing) afterpotential**', 'Vm dips below rest toward E_K before recovering'],
          ],
        },
        { type: 'slide', n: 37, caption: 'Action potential terminology.', identify: ['Resting potential', 'Threshold', 'Upstroke', 'Overshoot', 'Downstroke', 'Afterpotential'] },
        { type: 'svg', title: 'Action potential, refractory periods and Na⁺ channel states', svg: apSvg },
        {
          type: 'p',
          text: 'Action potentials are **all-or-none**, ~100 mV events (much larger than graded potentials) used for information transmission in nerves and all muscle types. They depend on coordinated opening and closing of **voltage-gated Na⁺ and K⁺ channels**.',
        },
        {
          type: 'table',
          head: ['Phase', 'Channel events', 'Result'],
          rows: [
            ['**Upstroke**', 'Depolarization to threshold opens **voltage-gated Na⁺ channels**; Na⁺ influx depolarizes further, opening more Na⁺ channels (**positive feedback**)', 'Vm races toward E_Na (+60); overshoot'],
            ['**Downstroke**', 'Na⁺ channels **inactivate** (fast, within ~1 ms); **voltage-gated K⁺ channels** (slower to open) now open; K⁺ efflux (**negative feedback**: repolarization removes the stimulus that opened them)', 'Vm falls toward E_K'],
            ['**After-hyperpolarization**', 'K⁺ channels are slow to close; g_K stays above resting levels', 'Vm undershoots toward −90, then returns to rest'],
          ],
        },
        { type: 'slide', n: 40, caption: 'Na⁺ and K⁺ conductance changes during the action potential.', identify: ['g_Na rises fast, falls fast', 'g_K rises later, stays up longer', 'Vm toward E_Na then E_K'] },
        { type: 'slide', n: 47, caption: 'Fast Na⁺ channel gating: closed, open, inactivated.', identify: ['Activation gate', 'Inactivation gate', 'Closed (1) → open (2) → inactivated (3) → back to closed (1)'] },
        {
          type: 'table',
          title: 'Voltage-gated channel states',
          head: ['Channel', 'States', 'Kinetics'],
          rows: [
            ['**Voltage-gated Na⁺ (Nav)**', '**3: closed, open, inactivated**. Na⁺ passes only when **both gates** are open. An inactivated channel **can\'t reopen** until Vm returns near rest', 'Open and inactivate **very fast**'],
            ['**Voltage-gated K⁺ (delayed rectifier)**', '**2: closed, open**', '**Slower** to open and to close'],
          ],
        },
        {
          type: 'p',
          text: 'Nav channels are an **α subunit** (pore; isoforms Nav1.1–1.9 from **SCN1A–SCN11A**, expressed in different tissues) plus **2 β subunits**. Phosphorylation (PKA, PKC, tyrosine kinases) can increase their activity.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Nav channel diseases and drugs (beyond lecture)',
          items: [
            '**SCN1A** loss of function → **Dravet syndrome** (infant febrile/myoclonic seizures; avoid Na⁺ channel-blocking anticonvulsants).',
            '**SCN5A** (cardiac Nav1.5) → **Brugada** syndrome (loss) and **long QT 3** (gain).',
            '**SCN9A** (Nav1.7): loss → congenital insensitivity to pain; gain → erythromelalgia.',
            'Na⁺ channel blockers: **local anesthetics**, class I antiarrhythmics, phenytoin, carbamazepine, lamotrigine; **tetrodotoxin** (pufferfish) and saxitoxin.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'refractory',
      title: 'Refractory periods, calcium and local anesthetics',
      nodes: [
        {
          type: 'table',
          head: ['Period', 'Channel status', 'Can a second AP fire?'],
          rows: [
            ['**Absolute refractory period (ARP)**', 'Most Na⁺ channels **open or inactivated**', '**No**, no matter how large the stimulus'],
            ['**Relative refractory period (RRP)**', 'Some Na⁺ channels still inactivated; **K⁺ channels still open**', '**Yes**, but only with a **larger-than-normal** stimulus, and the AP is smaller'],
          ],
        },
        { type: 'slide', n: 50, caption: 'Excitability through the action potential: absolute then relative refractory period.', identify: ['Absolute refractory period', 'Relative refractory period'] },
        { type: 'slide', n: 51, caption: 'Paired-pulse protocol: no second AP during the ARP; a larger stimulus succeeds during the RRP.', identify: ['ARP: no response', 'RRP: larger stimulus, smaller AP'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why refractory periods matter',
          items: [
            'They **limit firing frequency** (a neuron can\'t fire faster than its ARP allows).',
            'They make conduction **one-way**: the patch just behind the advancing AP is refractory, so the impulse can\'t turn back.',
            'In the heart, the long plateau makes the ARP last almost as long as contraction, preventing **tetany** of the ventricle (beyond).',
          ],
        },
        { type: 'slide', n: 44, caption: 'Extracellular Ca²⁺ binds Nav channels and reduces their open probability.', identify: ['Hypocalcemia: threshold closer to rest', 'Hypercalcemia: threshold farther from rest'] },
        {
          type: 'table',
          title: 'Extracellular Ca²⁺ and excitability',
          head: ['State', 'Nav open probability', 'Threshold', 'Clinical picture (beyond lecture)'],
          rows: [
            ['**Hypocalcemia**', '↑', '**Lowered** (closer to Vm) → **more excitable**', '**Tetany**, perioral/fingertip tingling, **Chvostek** (facial twitch on tapping CN VII), **Trousseau** (carpal spasm with a BP cuff), seizures, prolonged QT'],
            ['**Hypercalcemia**', '↓', '**Raised** (farther from Vm) → **less excitable**', '"Stones, bones, groans, psychiatric overtones": weakness, constipation, confusion, short QT'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why hyperventilation causes tingling',
          text: 'Alkalosis (e.g., panic hyperventilation) makes albumin bind more Ca²⁺, lowering **ionized** Ca²⁺ even though total Ca²⁺ is normal → perioral numbness and carpopedal spasm by the same Nav mechanism.',
          beyondLecture: true,
        },
        { type: 'slide', n: 45, caption: 'Local anesthetics block Nav channels; block deepens with repeated opening (use dependence).', identify: ['Local anesthetic structure', 'Use-dependent block'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Local anesthetics: use dependence and practical rules',
          items: [
            '**Use dependence** (lecture): the drug reaches its binding site best when channels are **open or inactivated**, so rapidly firing pain fibers are blocked more: "the more painful, the better it works."',
            'They cross the membrane in the **uncharged** form; **infected (acidic) tissue** traps them as charged ions outside → **less effective** (beyond).',
            'Small, myelinated fibers are blocked first: **pain and temperature before touch, pressure and motor** (beyond).',
            '**Epinephrine** co-injection vasoconstricts → longer block, less systemic toxicity; avoid in end-arterial sites per local protocol (beyond).',
            'Toxicity: perioral numbness and tinnitus → seizures → cardiovascular collapse (bupivacaine is most cardiotoxic; treat with **lipid emulsion**) (beyond).',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Facilitated segments and excitability',
          text: 'The osteopathic concept of a **facilitated segment** describes spinal cord neurons held closer to threshold by sustained afferent input (e.g., from a viscus or somatic dysfunction). They fire with less additional stimulus, a membrane-level picture of hyperexcitability that explains segmental tenderness, increased muscle tone and viscerosomatic reflexes at the same level.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which ion distribution is correct for a typical cell at rest?',
      choices: [
        { text: 'High Na⁺ inside, high K⁺ outside', why: 'Reversed.' },
        { text: 'High K⁺ inside, high Na⁺ and Cl⁻ outside', why: 'Correct.' },
        { text: 'High Cl⁻ inside', why: 'Cl⁻ is mostly outside.' },
        { text: 'Proteins mostly outside', why: 'Proteins are inside.' },
        { text: 'Higher osmolarity inside', why: 'Osmolarity is equal on both sides.' },
      ],
      answer: 1,
      explanation: 'K⁺ ~120–150 mM inside; Na⁺ ~145 and Cl⁻ ~113 outside; osmolarity equal.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Using [K⁺]out = 5 mM and [K⁺]in = 150 mM, the K⁺ equilibrium potential is approximately:',
      choices: [
        { text: '+60 mV', why: 'E_Na.' },
        { text: '0 mV', why: 'Only if concentrations were equal.' },
        { text: '−70 mV', why: 'Neuronal resting Vm, not E_K.' },
        { text: '−90 mV', why: 'Correct.' },
        { text: '−120 mV', why: 'Too negative.' },
      ],
      answer: 3,
      explanation: '61 × log(5/150) = 61 × (−1.48) ≈ **−90 mV**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The resting membrane potential of skeletal muscle is close to E_K mainly because:',
      choices: [
        { text: 'The Na⁺/K⁺-ATPase pumps K⁺ out', why: 'It pumps K⁺ in.' },
        { text: 'Resting K⁺ conductance through leak channels is much higher than that of other ions', why: 'Correct.' },
        { text: 'K⁺ is at equilibrium in all cells', why: 'Not exactly; Vm ≠ E_K in neurons.' },
        { text: 'Na⁺ channels are open at rest', why: 'They are mostly closed.' },
        { text: 'Intracellular proteins are positively charged', why: 'They are negative.' },
      ],
      answer: 1,
      explanation: 'GHK: the ion with the highest conductance dominates Vm. At rest that is K⁺.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The driving force on an ion is:',
      choices: [
        { text: 'Its equilibrium potential', why: 'Only one term.' },
        { text: 'Vm − E_x', why: 'Correct.' },
        { text: 'Its conductance', why: 'Conductance scales the current, not the driving force.' },
        { text: 'Its concentration inside the cell', why: 'Only part of E_x.' },
        { text: 'The Na⁺/K⁺-ATPase rate', why: 'Not the definition.' },
      ],
      answer: 1,
      explanation: 'I_x = g_x (Vm − E_x). Zero driving force at Vm = E_x.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Raising extracellular K⁺ from 4 to 8 mEq/L will:',
      choices: [
        { text: 'Hyperpolarize the resting membrane', why: 'Hypokalemia does that.' },
        { text: 'Depolarize the resting membrane', why: 'Correct.' },
        { text: 'Not change Vm', why: 'Vm tracks E_K.' },
        { text: 'Make E_K more negative', why: 'E_K becomes less negative.' },
        { text: 'Close K⁺ leak channels', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Smaller K⁺ gradient → E_K less negative → Vm depolarizes.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The upstroke of a nerve action potential is caused by:',
      choices: [
        { text: 'K⁺ efflux through voltage-gated K⁺ channels', why: 'Repolarization.' },
        { text: 'Na⁺ influx through voltage-gated Na⁺ channels', why: 'Correct.' },
        { text: 'Ca²⁺ influx through L-type channels', why: 'Cardiac plateau / pacemaker upstroke.' },
        { text: 'Cl⁻ influx', why: 'Hyperpolarizes.' },
        { text: 'Na⁺/K⁺-ATPase activity', why: 'Too slow; maintains gradients.' },
      ],
      answer: 1,
      explanation: 'Positive-feedback opening of Nav channels drives Vm toward E_Na.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'During the absolute refractory period, most voltage-gated Na⁺ channels are:',
      choices: [
        { text: 'Closed and ready to open', why: 'That is the resting state.' },
        { text: 'Open or inactivated', why: 'Correct.' },
        { text: 'Permanently removed from the membrane', why: 'No.' },
        { text: 'Blocked by K⁺', why: 'No.' },
        { text: 'Phosphorylated', why: 'Not the gating mechanism.' },
      ],
      answer: 1,
      explanation: 'Inactivated Nav channels can\'t reopen until the membrane repolarizes → no AP regardless of stimulus.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A second action potential can be triggered by a larger-than-normal stimulus during the:',
      choices: [
        { text: 'Absolute refractory period', why: 'Impossible then.' },
        { text: 'Relative refractory period', why: 'Correct.' },
        { text: 'Upstroke', why: 'Within the ARP.' },
        { text: 'Overshoot', why: 'Within the ARP.' },
        { text: 'Never', why: 'Possible during the RRP.' },
      ],
      answer: 1,
      explanation: 'Some Nav channels have recovered, but open K⁺ channels oppose depolarization.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Hypocalcemia increases neuromuscular excitability because:',
      choices: [
        { text: 'It hyperpolarizes the resting membrane', why: 'Resting Vm barely changes.' },
        { text: 'Less Ca²⁺ is bound to Nav channels, increasing their open probability and lowering threshold', why: 'Correct.' },
        { text: 'It blocks K⁺ leak channels', why: 'Not the lecture mechanism.' },
        { text: 'It increases E_Na', why: 'Not related.' },
        { text: 'It activates the Na⁺/K⁺-ATPase', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Extracellular Ca²⁺ stabilizes Nav; less Ca²⁺ → threshold closer to rest → tetany.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Opening chloride channels in a mature neuron typically causes:',
      choices: [
        { text: 'Depolarization from Cl⁻ efflux', why: 'Cl⁻ usually moves in.' },
        { text: 'Hyperpolarization (or stabilization) from Cl⁻ influx', why: 'Correct.' },
        { text: 'An action potential', why: 'Inhibitory.' },
        { text: 'No change, because Cl⁻ is not charged', why: 'It is an anion.' },
        { text: 'Release of Ca²⁺ from the ER', why: 'Not related.' },
      ],
      answer: 1,
      explanation: '"Everything moves inward except K⁺": Cl⁻ in → more negative (GABA-A, glycine receptors).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Voltage-gated K⁺ channels in a nerve differ from voltage-gated Na⁺ channels in that they:',
      choices: [
        { text: 'Open faster', why: 'They open more slowly.' },
        { text: 'Have only two states (closed and open) and are slower', why: 'Correct.' },
        { text: 'Have an inactivated state that requires repolarization', why: 'That is the Na⁺ channel.' },
        { text: 'Cause the upstroke', why: 'Na⁺ does.' },
        { text: 'Are ligand-gated', why: 'Voltage-gated.' },
      ],
      answer: 1,
      explanation: 'Delayed rectifier K⁺ channels open late and close slowly → repolarization and after-hyperpolarization.',
      omm: false,
    },
    {
      id: 'f12',
      stem: '"Use dependence" of local anesthetics means that:',
      choices: [
        { text: 'Repeated injections are needed', why: 'Not the meaning.' },
        { text: 'Block is stronger in nerves firing at high frequency', why: 'Correct.' },
        { text: 'They work only on motor nerves', why: 'Pain fibers are blocked first.' },
        { text: 'They are metabolized faster with use', why: 'Not the meaning.' },
        { text: 'They block K⁺ channels', why: 'They block Na⁺ channels.' },
      ],
      answer: 1,
      explanation: 'Open/inactivated channels bind the drug better → busy pain fibers are blocked best.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 67-year-old man with CKD stage 4 who started spironolactone and lisinopril has generalized weakness. K⁺ is 7.8 mEq/L. ECG shows peaked T waves and a widened QRS. What should be given first, and why?',
      choices: [
        { text: 'IV calcium gluconate, to stabilize cardiac membranes by restoring the threshold–Vm gap', why: 'Correct.' },
        { text: 'Oral potassium binder first', why: 'Too slow for ECG changes.' },
        { text: 'IV normal saline to dilute K⁺', why: 'Not first-line.' },
        { text: 'Digoxin to slow the heart', why: 'Worsens hyperkalemia.' },
        { text: 'Succinylcholine for intubation', why: 'Raises K⁺ further.' },
      ],
      answer: 0,
      explanation: 'Hyperkalemia depolarizes → Nav inactivation → conduction failure. **Ca²⁺** raises threshold (membrane stabilization); then insulin + glucose and β2 agonists shift K⁺ in, and binders/dialysis remove it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 45-year-old woman develops perioral tingling and carpal spasm when a blood pressure cuff is inflated, 1 day after total thyroidectomy. Which mechanism explains her symptoms?',
      choices: [
        { text: 'Hypercalcemia raising Nav threshold', why: 'Would reduce excitability.' },
        { text: 'Hypocalcemia increasing Nav open probability, bringing threshold closer to resting Vm', why: 'Correct.' },
        { text: 'Hyperkalemia inactivating Nav channels', why: 'Causes weakness, not tetany.' },
        { text: 'Hypokalemia hyperpolarizing nerves', why: 'Reduces excitability.' },
        { text: 'Hypomagnesemia blocking K⁺ channels only', why: 'Mg²⁺ matters, but the scenario is parathyroid injury → low Ca²⁺.' },
      ],
      answer: 1,
      explanation: '**Trousseau sign** from post-surgical hypoparathyroidism: low extracellular Ca²⁺ → hyperexcitable nerves.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 22-year-old man with severe burns over 40% of his body two weeks ago needs urgent intubation. Which drug should be avoided, and why?',
      choices: [
        { text: 'Rocuronium, because it causes hyperkalemia', why: 'Nondepolarizing; no K⁺ surge.' },
        { text: 'Succinylcholine, because upregulated nicotinic receptors held open release large amounts of K⁺', why: 'Correct.' },
        { text: 'Propofol, because it blocks Na⁺/K⁺-ATPase', why: 'Not the mechanism.' },
        { text: 'Etomidate, because it opens Cl⁻ channels', why: 'Not the concern here.' },
        { text: 'Lidocaine, because it is use-dependent', why: 'Not the concern.' },
      ],
      answer: 1,
      explanation: 'Nicotinic receptors are **nonselective cation channels** (lecture): when held open, K⁺ leaks out. Burns/denervation multiply receptors → life-threatening hyperkalemia.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A dentist has difficulty anesthetizing a 30-year-old man with a large periapical abscess; lidocaine that works for routine fillings gives little effect. What best explains the failure?',
      choices: [
        { text: 'Acidic infected tissue keeps lidocaine charged, so less crosses the nerve membrane', why: 'Correct.' },
        { text: 'Inflamed nerves lack Na⁺ channels', why: 'They have more, if anything.' },
        { text: 'Use dependence makes painful nerves resistant', why: 'Use dependence makes active nerves more sensitive.' },
        { text: 'Lidocaine blocks K⁺ channels instead', why: 'It blocks Na⁺ channels.' },
        { text: 'Pus metabolizes amides', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Local anesthetics (weak bases) must be **uncharged** to cross the membrane; low pH traps them as cations outside.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 35-year-old woman with recurrent vomiting has profound muscle weakness and constipation. K⁺ is 2.1 mEq/L. How does the resting membrane potential of her skeletal muscle change, and why is she weak?',
      choices: [
        { text: 'Depolarized; Nav channels inactivate', why: 'That is hyperkalemia.' },
        { text: 'Hyperpolarized; larger stimulus needed to reach threshold', why: 'Correct.' },
        { text: 'Unchanged; weakness is from low Na⁺', why: 'K⁺ sets Vm.' },
        { text: 'Hyperpolarized; Nav channels open spontaneously', why: 'Hyperpolarization doesn\'t open them.' },
        { text: 'Depolarized; K⁺ channels close', why: 'Opposite direction.' },
      ],
      answer: 1,
      explanation: 'Low ECF K⁺ → E_K more negative → Vm hyperpolarized → harder to reach threshold → weakness, ileus.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 9-month-old has prolonged febrile seizures that worsen when she is started on carbamazepine. Genetic testing shows a loss-of-function SCN1A mutation affecting Nav1.1 in inhibitory interneurons. Why did the drug make things worse?',
      choices: [
        { text: 'Carbamazepine opens Na⁺ channels', why: 'It blocks them.' },
        { text: 'Blocking the remaining Na⁺ channels further silences inhibitory interneurons, increasing net excitation', why: 'Correct.' },
        { text: 'Carbamazepine raises extracellular K⁺', why: 'Not the mechanism.' },
        { text: 'It causes hypocalcemia', why: 'Not the mechanism.' },
        { text: 'It blocks GABA-B receptors', why: 'Not its action.' },
      ],
      answer: 1,
      explanation: '**Dravet syndrome**: inhibitory neurons are already Nav-deficient; Na⁺ channel blockers worsen seizures.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 26-year-old woman becomes anxious and hyperventilates during an exam. She develops numbness around her mouth and spasm of her hands. Total serum calcium is normal. What is happening?',
      choices: [
        { text: 'Respiratory alkalosis increases albumin binding of Ca²⁺, lowering ionized Ca²⁺ and raising Nav excitability', why: 'Correct.' },
        { text: 'Respiratory acidosis lowers total calcium', why: 'Hyperventilation causes alkalosis.' },
        { text: 'Hyperkalemia from anxiety', why: 'Alkalosis shifts K⁺ into cells.' },
        { text: 'Hypercalcemia', why: 'Would reduce excitability.' },
        { text: 'Panic opens Cl⁻ channels', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Ionized Ca²⁺ is what stabilizes Nav channels; alkalosis lowers it without changing total Ca²⁺.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 54-year-old man with a 3-week history of epigastric pain has persistent paraspinal tenderness and increased tissue tension at T6–T8 on the right that reproduce with minimal palpation pressure. Which membrane-level explanation fits the osteopathic concept of a facilitated segment?',
      choices: [
        { text: 'Spinal neurons at that level are held closer to threshold by sustained visceral afferent input, so smaller additional stimuli trigger firing', why: 'Correct.' },
        { text: 'Neurons at that level are hyperpolarized and silent', why: 'Facilitation is the opposite.' },
        { text: 'Nav channels at that level are permanently inactivated', why: 'Would block firing.' },
        { text: 'Local hypercalcemia raises threshold', why: 'Would reduce excitability.' },
        { text: 'Muscle spindles are denervated', why: 'Not the concept.' },
      ],
      answer: 0,
      explanation: 'Visceral afferents (stomach/duodenum: T5–T9) facilitate segmental neurons → lowered effective threshold → tenderness and tone at those levels (viscerosomatic reflex).',
      omm: true,
      beyondLecture: true,
    },
  ],
}
