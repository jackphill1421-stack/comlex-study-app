// Source: FMM2/Physiology_export (1).zip › PHY#16 - Cardiac action potentials Fall 2026.pptx — Fruzsina K. Johnson, MD (49 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const apSvg = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fast versus slow cardiac action potentials. Ventricular myocyte (fast response): phase 4 stable resting potential near minus 90 mV from inward rectifier K+ current IK1; phase 0 rapid upstroke from fast Na+ current through Nav1.5; phase 1 brief notch from transient outward K+ current Ito; phase 2 plateau where inward L-type Ca2+ current balances outward K+ currents; phase 3 repolarization through delayed rectifier K+ currents IKr and IKs. SA node cell (slow response): no stable rest, maximum diastolic potential about minus 65 mV; phase 4 pacemaker depolarization from the funny current through HCN channels, T-type Ca2+ current and declining K+ current; phase 0 slow upstroke from L-type Ca2+ current at a threshold near minus 40 mV; no phases 1 or 2; phase 3 repolarization through K+ currents.">
<style>
.fp-t{fill:var(--ink);font-size:13px;font-weight:700}
.fp-n{fill:var(--ink);font-size:12px;font-weight:700}
.fp-s{fill:var(--muted);font-size:10.5px}
.fp-p{fill:var(--c4);font-size:13px;font-weight:700}
</style>
<text class="fp-t" x="180" y="20" text-anchor="middle">Fast response: ventricular myocyte</text>
<text class="fp-t" x="510" y="20" text-anchor="middle">Slow response: SA/AV node</text>
<g stroke="var(--line)" stroke-dasharray="3 4">
<line x1="40" y1="100" x2="320" y2="100"/><line x1="40" y1="280" x2="320" y2="280"/>
<line x1="370" y1="100" x2="660" y2="100"/><line x1="370" y1="180" x2="660" y2="180"/><line x1="370" y1="230" x2="660" y2="230"/>
</g>
<text class="fp-s" x="36" y="104" text-anchor="end">0</text>
<text class="fp-s" x="36" y="284" text-anchor="end">−90</text>
<text class="fp-s" x="366" y="104" text-anchor="end">0</text>
<text class="fp-s" x="366" y="184" text-anchor="end">−40</text>
<text class="fp-s" x="366" y="234" text-anchor="end">−65</text>
<path d="M40,280 L80,280 L86,60 L96,92 C120,96 170,102 200,118 C225,140 245,250 262,276 C270,280 300,280 320,280" fill="none" stroke="var(--c1)" stroke-width="3"/>
<text class="fp-p" x="72" y="270">4</text>
<text class="fp-p" x="70" y="150">0</text>
<text class="fp-p" x="96" y="80">1</text>
<text class="fp-p" x="150" y="90">2</text>
<text class="fp-p" x="248" y="190">3</text>
<text class="fp-s" x="104" y="130">0: I_Na in (Nav1.5)</text>
<text class="fp-s" x="104" y="144">1: I_to K⁺ out</text>
<text class="fp-s" x="104" y="158">2: I_Ca,L in ≈ I_K out</text>
<text class="fp-s" x="104" y="172">3: I_Kr, I_Ks out</text>
<text class="fp-s" x="104" y="186">4: I_K1 (inward rectifier)</text>
<text class="fp-s" x="180" y="304" text-anchor="middle">~200–300 ms · stable rest −90 mV · plateau</text>
<text class="fp-s" x="180" y="318" text-anchor="middle">plateau keeps Na⁺ channels inactivated → long refractory period</text>
<path d="M370,230 C400,226 430,205 450,180 C455,150 465,100 476,84 C492,92 512,165 530,230 C560,226 590,205 610,180 C615,150 625,100 636,84 C646,92 652,110 658,130" fill="none" stroke="var(--c2)" stroke-width="3"/>
<text class="fp-p" x="410" y="246">4</text>
<text class="fp-p" x="452" y="130">0</text>
<text class="fp-p" x="512" y="160">3</text>
<text class="fp-s" x="540" y="254">4: I_f (HCN, Na⁺ in) → I_Ca,T → ↓ I_K</text>
<text class="fp-s" x="540" y="268">0: I_Ca,L in (slow upstroke)</text>
<text class="fp-s" x="540" y="282">3: I_K out · no phases 1 or 2</text>
<text class="fp-s" x="404" y="174">threshold</text>
<text class="fp-s" x="510" y="304" text-anchor="middle">no stable rest · max diastolic potential ≈ −65 mV</text>
<text class="fp-s" x="510" y="318" text-anchor="middle">phase 4 slope sets heart rate</text>
</svg>`;

export default {
  summary: [
    'The myocardium has three functional cell types: **contractile** atrial and ventricular cells (**99%**, force), **pacemaker** cells of the **SA and AV nodes** (<1%, spontaneous impulse generation), and the **conduction system** (internodal pathways, His bundle, bundle branches, **Purkinje fibers**; very rapid conduction). Contractile and conducting cells fire **fast-response** action potentials; **SA/AV nodal cells fire slow-response** action potentials.',
    '**Fast response (stable rest ≈ −90 mV)**: **phase 0** fast Na⁺ influx (**Nav1.5**) → **phase 1** transient outward K⁺ (**Ito**) → **phase 2 plateau** where **L-type Ca²⁺** influx balances outward K⁺ → **phase 3** K⁺ efflux (**IKs, IKr**) → **phase 4** resting potential held by K⁺ leak and **inward rectifier (IK1)** channels. Na⁺ channel **inactivation during the plateau** gives a long **absolute refractory period** that prevents tetanus.',
    '**Refractory periods**: **ARP** (no AP however strong the stimulus), **ERP** (ARP + the part of the RRP where only a local response occurs), **RRP** (AP possible with a larger stimulus), **supranormal period** (a smaller stimulus can trigger an AP). **Extracellular Ca²⁺** reduces Nav open probability: **hypocalcemia → more excitable**; **hypercalcemia → less excitable**.',
    '**Slow response (max diastolic potential ≈ −65 mV, no plateau)**: **phase 4** spontaneous depolarization from **↑ funny current (If, HCN; cAMP-gated)** (most important), **↑ T-type Ca²⁺** current (later part) and **↓ K⁺ current**; **phase 0** = **L-type Ca²⁺** influx; phases 1 and 2 absent; **phase 3** = K⁺ efflux.',
    '**Autonomic control**: **sympathetic NE/epinephrine → β₁ → Gs → cAMP → PKA**: ↑ If (**steeper phase 4**), ↑ L-type current (**threshold more negative**) → **↑ HR**; also ↑ contractility in ventricles. **Vagal ACh → M₂ → Gi**: ↓ cAMP (flatter phase 4, threshold more positive) and **opens muscarinic K⁺ channels (IK,ACh)** → hyperpolarized **MDP** → **↓ HR**. Vagus innervates **SA and AV nodes (and atria), not ventricular myocytes**. **Ivabradine** blocks If → slows HR without changing contractility.',
  ],
  sections: [
    {
      id: 'cell-types',
      title: 'Cardiac cell types and their action potentials',
      nodes: [
        {
          type: 'table',
          head: ['Cell type', 'Share', 'Function', 'Action potential'],
          rows: [
            ['**Contractile cells**: atrial and ventricular muscle', '~99%', 'Generate force', '**Fast** (stable −90 mV, plateau)'],
            ['**Pacemaker (autorhythmic) cells**: **SA node, AV node**', '<1%', 'Spontaneously generate the impulse', '**Slow** (no stable rest, MDP ≈ −65 mV, no plateau)'],
            ['**Conduction system**: internodal/interatrial pathways, **His bundle, bundle branches, Purkinje fibers**', 'small', 'Very rapid conduction', '**Fast** (electrophysiologically like contractile cells)'],
          ],
        },
        { type: 'slide', n: 4, caption: 'Action potential shapes around the heart: SA node and AV node (slow) vs atrial muscle, bundle of His, Purkinje fibers and ventricular muscle (fast).', identify: ['SA node', 'AV node', 'Atrial muscle', 'Purkinje fibers', 'Ventricular muscle'] },
        { type: 'slide', n: 5, caption: 'Pacemaker cells: no stable resting potential (MDP ≈ −65 mV), no plateau. Contractile cells: stable rest ≈ −90 mV, plateau.', identify: ['SA node action potential', 'Ventricular myocyte action potential', 'Plateau'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Intrinsic rates and conduction speeds (beyond lecture)',
          items: [
            'Intrinsic firing rates: **SA node 60–100** > AV node 40–60 > Purkinje/ventricle 20–40 bpm. The fastest pacemaker **overdrive-suppresses** the others.',
            'Conduction velocity: **Purkinje fastest** (~2–4 m/s; "Park AT Venture AVenue": Purkinje > atria > ventricles > AV node) and **AV node slowest** (~0.05 m/s), giving time for ventricular filling (the PR interval).',
            'AV nodal slowness comes from its Ca²⁺-dependent (slow) upstroke, small cells and few gap junctions.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'fast',
      title: 'Fast-response action potential (contractile cells)',
      nodes: [
        { type: 'svg', title: 'Fast vs slow cardiac action potentials and their currents', svg: apSvg },
        {
          type: 'table',
          head: ['Phase', 'Event', 'Current', 'Channel'],
          rows: [
            ['**0**', 'Upstroke: rapid depolarization', '**Inward Na⁺ (INa)**', '**Fast voltage-gated Na⁺ channel (Nav1.5)**'],
            ['**1**', 'Rapid (transient) repolarization: the notch', '**Transient outward K⁺ (Ito)**', 'Transient outward K⁺ channel (Kto)'],
            ['**2**', 'Plateau', '**Inward Ca²⁺ (ICa,L)** balances outward K⁺', '**L-type Ca²⁺ channel (Cav1.2)** + slowly opening K⁺ channels'],
            ['**3**', 'Repolarization', '**Outward K⁺**: **IKs** then **IKr** (and a little IK1)', 'Multiple delayed rectifier K⁺ channels (KCNQ1, hERG)'],
            ['**4**', 'Electrical diastole: resting potential', 'Stable outward K⁺', '**K⁺ leak** and **inward rectifier (IK1)** channels'],
          ],
        },
        { type: 'slide', n: 8, caption: 'Ion currents during the fast-response action potential: INa, ICa,L, IK1, Ito, IKs and IKr.', identify: ['Phase 0: INa', 'Phase 1: Ito', 'Phase 2: ICa,L', 'Phase 3: IKr, IKs', 'Phase 4: IK1'] },
        {
          type: 'list',
          items: [
            '**Phase 0**: voltage-gated fast Na⁺ channels, very similar to those in nerve and skeletal muscle, open with depolarization and carry a large, fast inward Na⁺ current. They have **activation and inactivation gates**.',
            '**Inactivation** of fast Na⁺ channels is responsible for the **refractory periods**. During the plateau the membrane stays depolarized, so Na⁺ channels **stay inactivated** → **absolute refractory period prolonged** → **no tetanus** in cardiac muscle.',
            '**Phase 1**: transient (briefly open) voltage-gated K⁺ channels → small, transient outward K⁺ current (**Ito**).',
            '**Phase 2**: Ito channels close; the large repolarizing K⁺ channels begin to open slowly; their outward current is balanced by a large inward **L-type Ca²⁺ current**, so Vm stays near 0. This Ca²⁺ is **vital for excitation-contraction coupling** (Ca²⁺-induced Ca²⁺ release) and a **critical determinant of contractility**.',
            '**Phase 3**: K⁺ efflux through several K⁺ channel types. The first to open produce **IKs**; channels that open later but have **greater conductance** produce **IKr**.',
            '**Phase 4**: K⁺ leak and **inward rectifier (IK1)** channels hold Vm close to the **K⁺ equilibrium potential**. Inward rectifiers are open when the membrane is most negative; during depolarization **intracellular Mg²⁺** (and polyamines, beyond) block their outward current, which keeps the plateau energetically cheap. IK1 stabilizes Vm; dysfunction is linked to **ventricular premature beats**.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Phase 3: outward K⁺ currents IKs (KvLQT1/KCNQ1 + minK) and IKr (hERG/KCNH2 + MiRP1).', identify: ['IKs', 'IKr', 'hERG (KCNH2)', 'KCNQ1'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why "rapid" IKr flows later than "slow" IKs',
          text: 'The **r** and **s** describe how fast the channels **activate**, not when their current peaks. **IKr (hERG)** activates rapidly but also **inactivates rapidly at positive voltages**, so little current flows during the plateau; as Vm falls in phase 3 the channels **recover from inactivation** and a large outward current appears. **IKs** activates slowly during the plateau and contributes early. That is why the slide shows IKs first and IKr larger and later (beyond detail).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Long QT and the K⁺ channels (beyond lecture)',
          items: [
            '**hERG (IKr) blockade** is the most common cause of **drug-induced long QT** → **torsades de pointes**: class IA/III antiarrhythmics (sotalol, dofetilide), macrolides, fluoroquinolones, ondansetron, haloperidol, methadone, TCAs.',
            'Congenital: **LQT1 = KCNQ1 (IKs)** (events with exercise/swimming), **LQT2 = KCNH2 (IKr)** (auditory triggers, postpartum), **LQT3 = SCN5A** gain of function (events at rest). **Jervell and Lange-Nielsen** = recessive KCNQ1/KCNE1 + **sensorineural deafness**.',
            '**Brugada syndrome**: SCN5A loss of function; coved ST elevation V1–V3; sudden death; ICD.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'refractory',
      title: 'Refractory periods and excitability',
      nodes: [
        {
          type: 'list',
          items: [
            'Excitability in phase 3 depends on **Na⁺ channel recovery from inactivation**: the more channels have recovered, the greater the chance of another AP.',
            '**Absolute refractory period (ARP)**: no AP no matter how large the stimulus.',
            '**Effective refractory period (ERP)**: the ARP plus the part of the RRP in which a large stimulus depolarizes the membrane but **no propagated AP occurs**.',
            '**Relative refractory period (RRP)**: an AP can be generated, but only by a **larger-than-normal** stimulus.',
            '**Supranormal period**: a **smaller-than-normal** stimulus can trigger an AP (Vm is close to threshold while most Na⁺ channels have recovered).',
          ],
        },
        { type: 'slide', n: 12, caption: 'Refractory periods of the ventricular action potential: effective (absolute) refractory period, relative refractory period and supranormal period.', identify: ['Absolute refractory period', 'Effective refractory period', 'Relative refractory period', 'Supranormal period'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the RRP and supranormal period are dangerous',
          text: 'A premature stimulus during the **RRP** (the **T wave**) finds some tissue recovered and some not, so conduction is slow and patchy, the substrate for **re-entry**. This is the "**R-on-T**" phenomenon that can trigger ventricular fibrillation, and why **synchronized** cardioversion times the shock to the **QRS**, avoiding the T wave (beyond).',
        },
        {
          type: 'list',
          items: [
            '**Extracellular Ca²⁺ binds to Nav** (outer surface) and **decreases its open probability**.',
            '**Hypocalcemia** → higher open probability → threshold moves **closer to the resting potential** → **more excitable** (tetany, paresthesias, seizures, arrhythmias).',
            '**Hypercalcemia** → lower open probability → threshold moves **away from the resting potential** → **less excitable** (weakness, hyporeflexia).',
          ],
        },
        { type: 'slide', n: 13, caption: 'Extracellular Ca²⁺ shifts Nav activation: hypocalcemia lowers the threshold (more excitable), hypercalcemia raises it (less excitable).', identify: ['Hypocalcemia: threshold closer to rest', 'Normal', 'Hypercalcemia: threshold farther from rest'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Potassium and the resting potential (beyond lecture)',
          items: [
            '**Hyperkalemia** depolarizes the resting membrane (Ek less negative) → partial **Na⁺ channel inactivation** → slower upstroke and conduction → **peaked T waves**, wide QRS, sine wave, asystole/VF. First treatment: **IV calcium** (raises threshold back toward normal, stabilizing the membrane) before shifting K⁺ into cells.',
            '**Hypokalemia** → U waves, prolonged repolarization, arrhythmias; potentiates **digoxin** toxicity.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'slow',
      title: 'Slow-response action potential (SA and AV nodes)',
      nodes: [
        {
          type: 'table',
          head: ['Phase', 'Event', 'Current(s)'],
          rows: [
            ['**4**', '**Spontaneous diastolic depolarization (pacemaker potential)**', '**↑ Funny current If** (HCN; inward Na⁺; most important) + **↑ T-type Ca²⁺** (ICa,T; later part) + **↓ outward K⁺** (least important)'],
            ['**0**', 'Upstroke (slow)', '**Inward Ca²⁺ via L-type channels (ICa,L, Cav1.2)**: the same channels as the fast-response plateau'],
            ['**1, 2**', '**Missing**', '—'],
            ['**3**', 'Repolarization', 'Outward K⁺ (same repolarizing K⁺ channels as contractile cells)'],
          ],
        },
        { type: 'slide', n: 26, caption: 'Slow-response action potential: phase 4 pacemaker potential, phase 0 Ca²⁺ upstroke, phase 3 K⁺ repolarization; phases 1 and 2 absent.', identify: ['Phase 4: pacemaker potential', 'Phase 0: Ca²⁺ inward', 'Phase 3: K⁺ outward', 'Threshold'] },
        {
          type: 'list',
          items: [
            '**Maximum diastolic potential** (≈ −65 mV) is the most negative Vm these cells reach; they have **no stable resting potential**.',
            '**Funny current (If)** flows through **HCN channels** (**h**yperpolarization-activated, **c**yclic **n**ucleotide-gated): a non-selective cation channel carrying a slow **inward Na⁺** current during phase 4. "Funny" because, unlike fast Na⁺ channels (opened by depolarization), these are **opened by hyperpolarization**. It is directly affected by **cAMP**.',
            '**T-type (transient) Ca²⁺** channels add inward Ca²⁺ current in the **second part** of the pacemaker potential; they are different from the L-type channels that make the upstroke.',
            'A **diminishing outward K⁺ current** also lets the membrane drift toward threshold.',
            'Voltage-gated Ca²⁺ channels have **α1** (pore, Nav-like), α2, β, γ and δ subunits; α1 isoforms define the types **L (long-lasting), T (transient), N, P/Q, R**. Cardiac cells have **both L- and T-type**.',
          ],
        },
        { type: 'slide', n: 33, caption: 'If is carried by HCN channels: hyperpolarization-activated, cAMP-gated, non-selective cation channels.', identify: ['HCN channel', 'Cyclic nucleotide-binding domain', 'If (inward Na⁺)'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which K⁺ current declines in phase 4?',
          text: 'The lecture names the **inward rectifier (IK1)** as the declining K⁺ current. Nodal cells actually have **very little IK1**, which is exactly why their MDP is only ≈ −65 mV instead of −90 mV. Most texts attribute the declining outward current in phase 4 to **deactivation of the delayed rectifier (IK)** that repolarized the previous beat. Either way the principle holds: **less outward K⁺ + more inward If and ICa,T = depolarization toward threshold** (beyond detail).',
        },
        {
          type: 'list',
          items: [
            '**Ivabradine** selectively **inhibits If** → flatter phase 4 → **slower heart rate without affecting contractility** (used in HFrEF with HR ≥70 despite β-blocker; adverse effect: luminous visual phenomena/phosphenes via retinal HCN, beyond).',
            '**L-type Ca²⁺ channel blockers** (verapamil, diltiazem) slow nodal upstroke → slower SA rate and **AV conduction**; they are also **negative inotropes** in ventricular cells (plateau Ca²⁺).',
          ],
        },
      ],
    },
    {
      id: 'autonomic',
      title: 'Autonomic regulation of the action potential',
      nodes: [
        {
          type: 'list',
          items: [
            '**Sympathetic fibers** innervate the **SA node, AV node and ventricular contractile cells**.',
            '**Parasympathetic fibers (vagus)** innervate the **SA node and AV node** (and atria), **NOT the ventricular fibers**.',
          ],
        },
        { type: 'slide', n: 45, caption: 'Autonomic innervation: sympathetic fibers reach the SA node, AV node and ventricles; vagal fibers reach the SA and AV nodes only.', identify: ['Vagus nerves', 'Sympathetic nerves', 'SA node', 'AV node'] },
        {
          type: 'table',
          head: ['Target', 'Sympathetic (NE/epi → β₁ → Gs → ↑ cAMP → PKA)', 'Parasympathetic (ACh → M₂ → Gi → ↓ cAMP)'],
          rows: [
            ['**HCN channels (If)**', '↑ activity → **steeper phase 4 slope**', '↓ activity → **flatter slope**'],
            ['**L-type Ca²⁺ channels**', 'Phosphorylated → ↑ open probability → **threshold more negative** (closer to MDP)', '↓ activity → **threshold more positive**'],
            ['**Muscarinic K⁺ channels (IK,ACh, via Gβγ)**', '—', '**Open → K⁺ efflux → hyperpolarized (more negative) MDP**'],
            ['**Net heart rate**', '**↑ (positive chronotropy)**', '**↓ (negative chronotropy)**'],
            ['**Ventricular contractility**', '**↑** (L-type, phospholamban)', 'Little direct effect (ACh lowers **atrial**, not ventricular, contractility)'],
          ],
        },
        { type: 'slide', n: 48, caption: 'Parasympathetic: decreased phase 4 slope, more positive threshold, more negative MDP → slower rate. Sympathetic: increased slope, more negative threshold → faster rate.', identify: ['Inherent pacemaker activity', 'Parasympathetic stimulation', 'Sympathetic stimulation', 'Threshold potential'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Three dials that set heart rate',
          text: 'Time to threshold, and therefore rate, depends on **(1) where phase 4 starts (MDP)**, **(2) how steeply it rises (If, ICa,T)** and **(3) where threshold sits (L-type channels)**. Sympathetic drive turns two dials toward "fast" (steeper slope, lower threshold). Vagal ACh turns all three toward "slow" (deeper MDP via IK,ACh, flatter slope, higher threshold). At rest **vagal tone dominates**: a denervated (transplanted) heart beats at the SA node’s intrinsic ~100 bpm (beyond).',
        },
        {
          type: 'list',
          items: [
            '**Contractility link**: β₁/PKA phosphorylates **L-type channels** (more trigger Ca²⁺) and **phospholamban** (more SERCA activity) → positive inotropy; **β-blockers** reduce L-type current and contractility; **verapamil/diltiazem** directly reduce plateau Ca²⁺ entry (negative inotropy).',
          ],
        },
        {
          type: 'table',
          beyondLecture: true,
          head: ['Antiarrhythmic class', 'Target', 'Main AP effect'],
          rows: [
            ['**I** (A: procainamide; B: lidocaine; C: flecainide)', 'Fast Na⁺ channels', '↓ phase 0 slope / conduction (IA and III also prolong AP)'],
            ['**II** (metoprolol, esmolol)', 'β₁ receptors', '↓ phase 4 slope in nodes; ↑ AV refractoriness (↑ PR)'],
            ['**III** (amiodarone, sotalol, dofetilide)', 'K⁺ channels (IKr)', '↑ AP duration and ERP (↑ QT)'],
            ['**IV** (verapamil, diltiazem)', 'L-type Ca²⁺ channels', '↓ nodal phase 0 and AV conduction (↑ PR)'],
            ['Other: **adenosine**', 'A₁ → IK,ACh-like K⁺ current', 'Transient AV block (terminates SVT)'],
            ['Other: **ivabradine**', 'HCN (If)', '↓ SA rate only'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which cardiac cells normally display a slow-response action potential?',
      choices: [
        { text: 'Ventricular myocytes', why: 'Fast response with a plateau.' },
        { text: 'Purkinje fibers', why: 'Fast response (conduction system).' },
        { text: 'SA and AV nodal cells', why: 'Correct. Ca²⁺-dependent upstroke, no stable resting potential.' },
        { text: 'Atrial myocytes', why: 'Fast response.' },
        { text: 'Bundle of His', why: 'Fast response.' },
      ],
      answer: 2,
      explanation: 'Contractile and conduction cells: fast. SA and AV nodes: slow.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Phase 0 of the ventricular action potential is caused by:',
      choices: [
        { text: 'Inward Ca²⁺ through L-type channels', why: 'That is phase 0 of nodal cells and phase 2 of ventricular cells.' },
        { text: 'Inward Na⁺ through fast voltage-gated Na⁺ channels (Nav1.5)', why: 'Correct.' },
        { text: 'Outward K⁺ through Ito', why: 'Phase 1.' },
        { text: 'Inward Na⁺ through HCN channels', why: 'Pacemaker phase 4.' },
        { text: 'Outward K⁺ through IK1', why: 'Phase 4.' },
      ],
      answer: 1,
      explanation: 'Class I antiarrhythmics block this current.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The plateau (phase 2) of the ventricular action potential results from:',
      choices: [
        { text: 'Inactivation of all K⁺ channels', why: 'K⁺ currents continue; they are balanced.' },
        { text: 'Inward L-type Ca²⁺ current balancing outward K⁺ currents', why: 'Correct.' },
        { text: 'Persistent fast Na⁺ current', why: 'Fast Na⁺ channels are inactivated during the plateau (only a small late current, beyond).' },
        { text: 'The funny current', why: 'Pacemaker current.' },
        { text: 'Na⁺/K⁺-ATPase stopping', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'This Ca²⁺ triggers SR release (CICR).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why can cardiac muscle not be tetanized?',
      choices: [
        { text: 'Cardiac muscle lacks fast Na⁺ channels', why: 'It has them (Nav1.5).' },
        { text: 'The plateau keeps fast Na⁺ channels inactivated, prolonging the absolute refractory period until contraction is nearly over', why: 'Correct.' },
        { text: 'Gap junctions block repetitive firing', why: 'Gap junctions spread excitation.' },
        { text: 'The resting potential is −90 mV', why: 'Skeletal muscle also rests near −90 mV and can tetanize.' },
        { text: 'Calcium cannot enter the cell', why: 'It does, in phase 2.' },
      ],
      answer: 1,
      explanation: 'Refractoriness depends on Na⁺ channel recovery from inactivation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A stimulus smaller than normal triggers an action potential. This occurred during the:',
      choices: [
        { text: 'Absolute refractory period', why: 'No AP is possible.' },
        { text: 'Effective refractory period', why: 'No propagated AP.' },
        { text: 'Relative refractory period', why: 'Requires a larger stimulus.' },
        { text: 'Supranormal period', why: 'Correct. Vm is near threshold while most Na⁺ channels have recovered.' },
        { text: 'Plateau', why: 'Within the ARP.' },
      ],
      answer: 3,
      explanation: 'The supranormal period occurs at the very end of repolarization.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Hypocalcemia makes cardiac and nerve membranes more excitable because:',
      choices: [
        { text: 'It hyperpolarizes the resting membrane', why: 'Not the mechanism.' },
        { text: 'Less Ca²⁺ is bound to Nav channels, raising their open probability and moving threshold closer to the resting potential', why: 'Correct.' },
        { text: 'It increases L-type Ca²⁺ current', why: 'Less extracellular Ca²⁺ lowers ICa.' },
        { text: 'It inactivates K⁺ channels', why: 'Not the mechanism.' },
        { text: 'It increases Na⁺/K⁺-ATPase activity', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Hypercalcemia does the reverse (less excitable).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The inward rectifier K⁺ current (IK1) in ventricular cells:',
      choices: [
        { text: 'Produces the phase 0 upstroke', why: 'Na⁺ does that.' },
        { text: 'Holds the resting potential near the K⁺ equilibrium potential in phase 4', why: 'Correct. Its outward current is blocked by intracellular Mg²⁺ during depolarization.' },
        { text: 'Is the main current of the plateau', why: 'The plateau is ICa,L balanced by delayed rectifiers.' },
        { text: 'Is activated by hyperpolarization to carry Na⁺', why: 'That describes HCN.' },
        { text: 'Is opened by acetylcholine', why: 'That is IK,ACh.' },
      ],
      answer: 1,
      explanation: 'IK1 dysfunction is linked to ventricular premature beats.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The most important current producing phase 4 depolarization in SA node cells is:',
      choices: [
        { text: 'Fast Na⁺ current', why: 'Nodal cells rely on Ca²⁺ for the upstroke; fast Na⁺ channels are inactivated at −65 mV.' },
        { text: 'The funny current (If) through HCN channels', why: 'Correct. A hyperpolarization-activated, cAMP-gated inward Na⁺ current.' },
        { text: 'L-type Ca²⁺ current', why: 'Phase 0 in nodal cells.' },
        { text: 'Ito', why: 'Phase 1 in ventricular cells.' },
        { text: 'IKr', why: 'Repolarizing.' },
      ],
      answer: 1,
      explanation: 'T-type Ca²⁺ current contributes later in phase 4.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Phase 0 of the SA node action potential is caused by:',
      choices: [
        { text: 'Nav1.5 Na⁺ influx', why: 'Ventricular phase 0.' },
        { text: 'L-type (Cav1.2) Ca²⁺ influx', why: 'Correct. The same channel type as the ventricular plateau.' },
        { text: 'T-type Ca²⁺ influx', why: 'Contributes to late phase 4.' },
        { text: 'If', why: 'Phase 4.' },
        { text: 'K⁺ efflux', why: 'Repolarization.' },
      ],
      answer: 1,
      explanation: 'Slow upstroke = slow conduction (especially in the AV node).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Sympathetic stimulation increases SA node firing rate by:',
      choices: [
        { text: 'Hyperpolarizing the maximum diastolic potential', why: 'That is the vagal effect.' },
        { text: 'Increasing If (steeper phase 4) and shifting threshold more negative via L-type channel phosphorylation', why: 'Correct. β₁ → cAMP → PKA.' },
        { text: 'Opening muscarinic K⁺ channels', why: 'Vagal effect.' },
        { text: 'Blocking HCN channels', why: 'That slows the rate (ivabradine).' },
        { text: 'Lengthening phase 2', why: 'Nodal cells have no phase 2.' },
      ],
      answer: 1,
      explanation: 'Spontaneous depolarization reaches threshold sooner.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Acetylcholine slows the SA node by all of the following EXCEPT:',
      choices: [
        { text: 'Opening muscarinic K⁺ channels, making the MDP more negative', why: 'A real effect.' },
        { text: 'Lowering cAMP, flattening the phase 4 slope', why: 'A real effect.' },
        { text: 'Shifting threshold to more positive values', why: 'A real effect.' },
        { text: 'Directly blocking fast Na⁺ channels in the SA node', why: 'Correct choice. SA node cells do not depend on fast Na⁺ channels; ACh acts via M₂/Gi.' },
        { text: 'Acting through M₂ receptors coupled to Gi', why: 'A real feature.' },
      ],
      answer: 3,
      explanation: 'ACh: deeper MDP, flatter slope, higher threshold.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about cardiac autonomic innervation is correct?',
      choices: [
        { text: 'The vagus richly innervates ventricular myocytes', why: 'Vagal fibers reach the SA and AV nodes, not ventricular fibers.' },
        { text: 'Sympathetic fibers innervate the SA node, AV node and ventricular muscle', why: 'Correct.' },
        { text: 'Parasympathetic fibers increase ventricular contractility', why: 'ACh lowers atrial, not ventricular, contractility.' },
        { text: 'The SA node has no parasympathetic input', why: 'It is the main vagal target.' },
        { text: 'β₂ receptors dominate the heart', why: 'β₁ dominates.' },
      ],
      answer: 1,
      explanation: 'That is why vagal maneuvers affect rate and AV conduction but not ventricular force.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 64-year-old woman with HFrEF (EF 30%) remains at HR 82 on maximally tolerated carvedilol, with BP 98/60. Her cardiologist adds a drug that slows the sinus rate without lowering contractility or blood pressure. Which drug and target?',
      choices: [
        { text: 'Verapamil; L-type Ca²⁺ channels', why: 'Negative inotrope; avoided in HFrEF.' },
        { text: 'Ivabradine; HCN channels (If)', why: 'Correct. Flattens phase 4 in the SA node only.' },
        { text: 'Digoxin; Na⁺/K⁺-ATPase', why: 'Increases contractility; slows AV conduction via vagal effects.' },
        { text: 'Amiodarone; K⁺ channels', why: 'Not used for this purpose.' },
        { text: 'Atropine; M₂ receptors', why: 'Raises HR.' },
      ],
      answer: 1,
      explanation: 'Inhibition of If slows HR without affecting contractility.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old woman taking azithromycin and ondansetron develops palpitations and syncope. ECG shows QTc 560 ms and runs of polymorphic VT twisting around the baseline. Which current is primarily blocked?',
      choices: [
        { text: 'INa (Nav1.5)', why: 'Na⁺ blockade widens QRS.' },
        { text: 'IKr (hERG)', why: 'Correct. hERG blockade prolongs phase 3 and the QT → torsades de pointes.' },
        { text: 'If (HCN)', why: 'Slows HR, does not prolong QT.' },
        { text: 'ICa,L', why: 'Blockade shortens the plateau.' },
        { text: 'IK1', why: 'Not the typical drug target.' },
      ],
      answer: 1,
      explanation: 'Treat torsades with IV magnesium; stop offending drugs; correct K⁺ and Mg²⁺.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 70-year-old man with CKD has K⁺ 7.4 mEq/L, peaked T waves and a widening QRS. IV calcium gluconate is given first. Why?',
      choices: [
        { text: 'Calcium lowers serum K⁺', why: 'It does not change K⁺ levels.' },
        { text: 'Extracellular Ca²⁺ reduces Nav open probability, moving threshold away from the depolarized resting potential and stabilizing the membrane', why: 'Correct.' },
        { text: 'Calcium hyperpolarizes the resting membrane', why: 'Resting potential is set by K⁺.' },
        { text: 'Calcium increases If', why: 'No.' },
        { text: 'Calcium blocks hERG', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Then shift K⁺ into cells (insulin + glucose, β₂ agonists) and remove it (binders, dialysis).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 45-year-old man after thyroidectomy has perioral tingling and carpopedal spasm; a positive Chvostek sign; total Ca²⁺ 6.8 mg/dL. Which change in membrane excitability explains his symptoms?',
      choices: [
        { text: 'Hypocalcemia raises Na⁺ channel open probability, lowering threshold and increasing excitability', why: 'Correct.' },
        { text: 'Hypocalcemia hyperpolarizes nerves', why: 'Not the mechanism.' },
        { text: 'Hypocalcemia blocks Na⁺ channels', why: 'Reversed.' },
        { text: 'Hypocalcemia increases L-type current', why: 'Less extracellular Ca²⁺ lowers ICa.' },
        { text: 'Hypocalcemia shortens the QT', why: 'It prolongs the QT (beyond).' },
      ],
      answer: 0,
      explanation: 'Post-thyroidectomy hypoparathyroidism; treat with IV calcium.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 22-year-old with paroxysmal SVT at HR 190 receives a 6 mg rapid IV adenosine bolus, which transiently blocks AV conduction and terminates the tachycardia. Adenosine acts on A₁ receptors in the AV node that activate the same K⁺ current as acetylcholine. What is the electrophysiologic effect?',
      choices: [
        { text: 'Opening of IK,ACh-type K⁺ channels and reduced cAMP, hyperpolarizing nodal cells and slowing conduction', why: 'Correct.' },
        { text: 'Block of fast Na⁺ channels', why: 'Nodal cells use Ca²⁺ for the upstroke.' },
        { text: 'Increase in If', why: 'Would speed nodal firing.' },
        { text: 'Increased L-type Ca²⁺ current', why: 'Reduced.' },
        { text: 'Block of hERG', why: 'Not adenosine’s mechanism.' },
      ],
      answer: 0,
      explanation: 'Like vagal stimulation: deeper MDP, less cAMP; ultra-short half-life.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old man undergoes heart transplantation. Six months later his resting heart rate is 98 bpm and rises only slowly with exercise. Why?',
      choices: [
        { text: 'The denervated SA node fires at its intrinsic rate without resting vagal tone; the exercise rise relies on circulating catecholamines', why: 'Correct. Vagal tone normally keeps resting HR below the intrinsic rate.' },
        { text: 'Rejection has damaged the SA node', why: 'Would cause bradycardia or block.' },
        { text: 'Increased IK1 in the SA node', why: 'Not the explanation.' },
        { text: 'β₁ receptors are absent after transplant', why: 'Receptors are present (and may be upregulated).' },
        { text: 'Ivabradine effect', why: 'Not given.' },
      ],
      answer: 0,
      explanation: 'At rest, parasympathetic tone dominates the SA node.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 60-year-old woman with atrial fibrillation and preserved EF is started on diltiazem for rate control. Her ventricular rate falls from 128 to 84. Which effect is primarily responsible?',
      choices: [
        { text: 'Slowed Ca²⁺-dependent upstroke and longer refractoriness of AV nodal cells, so fewer atrial impulses pass', why: 'Correct. L-type blockade slows AV conduction.' },
        { text: 'Block of atrial fast Na⁺ channels', why: 'Not its target.' },
        { text: 'Increased vagal tone', why: 'Not the mechanism.' },
        { text: 'Increased If', why: 'Would raise rate.' },
        { text: 'Prolonged ventricular QT', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'AV nodal phase 0 is L-type Ca²⁺-dependent.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old woman doing breath-hold diving develops syncope. Genetic testing shows a loss-of-function KCNQ1 mutation. Which current is impaired, and why might exercise trigger events?',
      choices: [
        { text: 'IKs; with sympathetic stimulation IKs normally increases to shorten the AP at high heart rates, so its loss prolongs repolarization when HR rises', why: 'Correct. LQT1 events are classically triggered by exercise and swimming.' },
        { text: 'INa; gain of function at rest', why: 'That is LQT3.' },
        { text: 'IKr; triggered by loud noises', why: 'That is LQT2.' },
        { text: 'If; bradycardia', why: 'Not KCNQ1.' },
        { text: 'ICa,L; Timothy syndrome', why: 'CACNA1C.' },
      ],
      answer: 0,
      explanation: 'β-blockers are protective in LQT1.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
