// Source: FMM1/Physiology.zip › PHY#6 - Skeletal muscle Fall 2026.pptx — Fruzsina K. Johnson, MD (55 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const eccSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skeletal muscle excitation-contraction coupling in eight steps: 1 motor neuron action potential opens presynaptic voltage-gated calcium channels, 2 acetylcholine release, 3 ACh binds nicotinic receptors producing an end-plate potential, 4 muscle action potential spreads along the sarcolemma and down T tubules, 5 dihydropyridine receptor changes shape and mechanically opens the ryanodine receptor, 6 calcium leaves the sarcoplasmic reticulum, 7 calcium binds troponin C, tropomyosin moves and cross-bridges cycle, 8 relaxation as SERCA pumps calcium back and AChE ends the signal">
<style>
.ec-t{fill:var(--ink);font-size:13px;font-weight:700}
.ec-s{fill:var(--muted);font-size:11px}
.ec-b{fill:var(--ink);font-size:12px;font-weight:700}
.ec-n{fill:var(--paper);font-size:12px;font-weight:700}
</style>
<defs><marker id="ec-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ec-t" x="340" y="18" text-anchor="middle">From motor neuron spike to cross-bridge: excitation-contraction coupling</text>
<g>
<rect x="20" y="36" width="150" height="104" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="38" cy="54" r="11" fill="var(--c3)"/><text class="ec-n" x="38" y="58" text-anchor="middle">1</text>
<text class="ec-b" x="56" y="58">Nerve AP</text>
<text class="ec-s" x="30" y="78">opens presynaptic</text>
<text class="ec-s" x="30" y="92">voltage-gated Ca²⁺</text>
<text class="ec-s" x="30" y="106">channels (P/Q)</text>
<text class="ec-s" x="30" y="126">⊗ Lambert-Eaton</text>
</g>
<g>
<rect x="186" y="36" width="150" height="104" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="204" cy="54" r="11" fill="var(--c3)"/><text class="ec-n" x="204" y="58" text-anchor="middle">2</text>
<text class="ec-b" x="222" y="58">ACh release</text>
<text class="ec-s" x="196" y="78">Ca²⁺ → SNARE-driven</text>
<text class="ec-s" x="196" y="92">vesicle fusion</text>
<text class="ec-s" x="196" y="106">(~200 quanta)</text>
<text class="ec-s" x="196" y="126">⊗ botulinum toxin</text>
</g>
<g>
<rect x="352" y="36" width="150" height="104" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="370" cy="54" r="11" fill="var(--c3)"/><text class="ec-n" x="370" y="58" text-anchor="middle">3</text>
<text class="ec-b" x="388" y="58">End-plate potential</text>
<text class="ec-s" x="362" y="78">ACh → nicotinic receptor</text>
<text class="ec-s" x="362" y="92">(Na⁺ in, K⁺ out); one EPP</text>
<text class="ec-s" x="362" y="106">always reaches threshold</text>
<text class="ec-s" x="362" y="126">⊗ myasthenia, curare</text>
</g>
<g>
<rect x="518" y="36" width="142" height="104" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="536" cy="54" r="11" fill="var(--c3)"/><text class="ec-n" x="536" y="58" text-anchor="middle">4</text>
<text class="ec-b" x="554" y="58">Muscle AP</text>
<text class="ec-s" x="528" y="78">Nav channels fire;</text>
<text class="ec-s" x="528" y="92">AP spreads along the</text>
<text class="ec-s" x="528" y="106">sarcolemma and down</text>
<text class="ec-s" x="528" y="120">T tubules</text>
</g>
<line x1="170" y1="88" x2="184" y2="88" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<line x1="336" y1="88" x2="350" y2="88" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<line x1="502" y1="88" x2="516" y2="88" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<line x1="590" y1="140" x2="590" y2="158" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<g>
<rect x="518" y="160" width="142" height="104" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<circle cx="536" cy="178" r="11" fill="var(--c4)"/><text class="ec-n" x="536" y="182" text-anchor="middle">5</text>
<text class="ec-b" x="554" y="182">DHPR → RyR1</text>
<text class="ec-s" x="528" y="202">voltage sensor tugs</text>
<text class="ec-s" x="528" y="216">the SR release channel</text>
<text class="ec-s" x="528" y="230">open (no Ca²⁺ entry</text>
<text class="ec-s" x="528" y="244">needed); ⊗ dantrolene</text>
</g>
<g>
<rect x="352" y="160" width="150" height="104" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<circle cx="370" cy="178" r="11" fill="var(--c4)"/><text class="ec-n" x="370" y="182" text-anchor="middle">6</text>
<text class="ec-b" x="388" y="182">SR Ca²⁺ release</text>
<text class="ec-s" x="362" y="202">all contraction Ca²⁺</text>
<text class="ec-s" x="362" y="216">comes from the SR in</text>
<text class="ec-s" x="362" y="230">skeletal muscle</text>
</g>
<g>
<rect x="186" y="160" width="150" height="104" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<circle cx="204" cy="178" r="11" fill="var(--c1)"/><text class="ec-n" x="204" y="182" text-anchor="middle">7</text>
<text class="ec-b" x="222" y="182">Troponin C</text>
<text class="ec-s" x="196" y="202">binds Ca²⁺ → tropomyosin</text>
<text class="ec-s" x="196" y="216">slides off myosin-binding</text>
<text class="ec-s" x="196" y="230">sites → cross-bridges</text>
<text class="ec-s" x="196" y="244">cycle (needs ATP)</text>
</g>
<g>
<rect x="20" y="160" width="150" height="104" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<circle cx="38" cy="178" r="11" fill="var(--c6)"/><text class="ec-n" x="38" y="182" text-anchor="middle">8</text>
<text class="ec-b" x="56" y="182">Relaxation</text>
<text class="ec-s" x="30" y="202">AChE ends the signal;</text>
<text class="ec-s" x="30" y="216">SERCA (ATP) pumps Ca²⁺</text>
<text class="ec-s" x="30" y="230">back; calsequestrin</text>
<text class="ec-s" x="30" y="244">stores it in the SR</text>
</g>
<line x1="518" y1="212" x2="504" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<line x1="352" y1="212" x2="338" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<line x1="186" y1="212" x2="172" y2="212" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#ec-ar)"/>
<text class="ec-s" x="340" y="290" text-anchor="middle">ATP is needed twice: to detach each cross-bridge and to pump Ca²⁺ back into the SR</text>
</svg>`

const xbSvg = `
<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-bridge cycle in four states. A: resting, myosin head cocked with ADP and Pi after hydrolyzing ATP. B: calcium exposes actin binding sites, myosin binds actin. C: power stroke as Pi then ADP are released, actin pulled toward the M line. D: rigor state, myosin still bound with no nucleotide; new ATP binding releases the head, then hydrolysis re-cocks it. Without ATP the cycle stops in rigor">
<style>
.xb-t{fill:var(--ink);font-size:13px;font-weight:700}
.xb-s{fill:var(--muted);font-size:11px}
.xb-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="xb-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="xb-t" x="340" y="18" text-anchor="middle">The cross-bridge cycle: ATP releases, hydrolysis re-cocks</text>
<g>
<rect x="30" y="40" width="270" height="80" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="xb-b" x="44" y="60">A. Cocked (resting)</text>
<text class="xb-s" x="44" y="78">ATP already hydrolyzed: head holds</text>
<text class="xb-s" x="44" y="92">ADP + Pi and is "energized"</text>
<text class="xb-s" x="44" y="106">waiting for Ca²⁺ to expose actin</text>
</g>
<g>
<rect x="380" y="40" width="270" height="80" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="xb-b" x="394" y="60">B. Attach</text>
<text class="xb-s" x="394" y="78">Ca²⁺–troponin C moves tropomyosin;</text>
<text class="xb-s" x="394" y="92">head binds the nearest actin</text>
<text class="xb-s" x="394" y="106">(cross-bridge formed)</text>
</g>
<g>
<rect x="380" y="150" width="270" height="80" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="xb-b" x="394" y="170">C. Power stroke</text>
<text class="xb-s" x="394" y="188">Pi release → head pivots, actin slides</text>
<text class="xb-s" x="394" y="202">toward the M line; ADP released</text>
<text class="xb-s" x="394" y="216">at the end of the stroke</text>
</g>
<g>
<rect x="30" y="150" width="270" height="80" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="xb-b" x="44" y="170">D. Rigor → release</text>
<text class="xb-s" x="44" y="188">head stays bound with no nucleotide</text>
<text class="xb-s" x="44" y="202">until NEW ATP binds and detaches it;</text>
<text class="xb-s" x="44" y="216">no ATP → rigor mortis</text>
</g>
<line x1="300" y1="80" x2="378" y2="80" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#xb-ar)"/>
<line x1="515" y1="120" x2="515" y2="148" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#xb-ar)"/>
<line x1="380" y1="190" x2="302" y2="190" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#xb-ar)"/>
<line x1="165" y1="150" x2="165" y2="122" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#xb-ar)"/>
<text class="xb-s" x="172" y="140">ATP hydrolysis re-cocks</text>
</svg>`

export default {
  summary: [
    '**Neuromuscular junction:** nerve AP → presynaptic **voltage-gated Ca²⁺ channels** → Ca²⁺ influx → **ACh release** (SNARE-dependent) → **nicotinic receptors** (nonselective cation channels) at the **motor end plate** → **end-plate potential** (one EPP is always suprathreshold: the **safety factor**) → muscle AP. ACh is ended by **acetylcholinesterase**; choline is recycled.',
    '**Motor unit** = one α motor neuron + all the fibers it innervates. Force rises by **recruiting** more motor units (and by firing frequency); losing innervation → **flaccid paralysis** and later atrophy.',
    '**Filaments:** thin = **actin** + **tropomyosin** (covers myosin-binding sites) + **troponin** (**I** inhibitory, **T** binds tropomyosin, **C** binds Ca²⁺); thick = **myosin** (heads with actin-binding and **ATPase** sites). Cytoskeleton: **titin** (Z to M; anchors thick filaments, elastic), **nebulin** (thin filament ruler), **α-actinin** (Z disc), **dystrophin** (links to membrane; Duchenne).',
    '**E-C coupling:** AP down **T tubules** → **DHPR** (voltage sensor) mechanically opens **RyR1** on the SR → Ca²⁺ release (skeletal muscle needs **no extracellular Ca²⁺**) → Ca²⁺ binds **troponin C** → tropomyosin moves → cross-bridge cycling. **ATP** is needed to **detach** myosin (no ATP = **rigor**) and for **SERCA** to re-sequester Ca²⁺. **Malignant hyperthermia** = RyR1 (or DHPR) defect triggered by volatile anesthetics/succinylcholine.',
    '**Mechanics:** the AP ends before the twitch, so twitches **summate → tetanus**. **Length-tension**: active force peaks at **optimal overlap (L₀)**, where most skeletal muscles rest; total = active + passive. **Force-velocity**: shortening is fastest at zero afterload and slows as load rises → **isometric** → **eccentric** (lengthening).',
  ],
  sections: [
    {
      id: 'nmj',
      title: 'The neuromuscular junction',
      nodes: [
        {
          type: 'table',
          title: 'Two kinds of synapse',
          head: ['Type', 'Speed', 'Direction', 'Where'],
          rows: [
            ['**Electrical** (gap junctions)', 'Fast, no delay', 'Usually **bidirectional**', 'Cardiac muscle, smooth muscle, some CNS'],
            ['**Chemical** (most synapses)', '**Synaptic delay**', '**Unidirectional**', 'NMJ, most neurons: electrical → chemical → electrical'],
          ],
        },
        { type: 'slide', n: 10, caption: 'The motor unit: an α motor neuron and the fibers it innervates.', identify: ['α motor neuron', 'Muscle fibers of one motor unit'] },
        {
          type: 'table',
          title: 'Motor control vocabulary',
          head: ['Term', 'Meaning'],
          rows: [
            ['**α motor neuron**', 'Cell body in the spinal cord **anterior horn** (head/neck muscles: brainstem motor nuclei); every skeletal fiber needs one to contract'],
            ['**Motor unit**', 'One α motor neuron + all fibers it innervates (fibers scattered among other units)'],
            ['**Motor neuron pool**', 'All motor neurons supplying one muscle'],
            ['**Recruitment**', 'Adding motor units increases force; **asynchronous** recruitment (units take turns) delays fatigue. Small units are recruited first (**size principle**; beyond)'],
            ['**Denervation**', '**Flaccid paralysis**, then atrophy (and fasciculations/fibrillations; beyond) if innervation isn\'t restored'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Neuromuscular junction sequence of events.', identify: ['AP in motor nerve', 'Voltage-gated Ca²⁺ channels', 'ACh release', 'Nicotinic receptors', 'End-plate potential', 'AChE', 'Choline re-uptake'] },
        { type: 'svg', title: 'Excitation-contraction coupling', svg: eccSvg },
        {
          type: 'list',
          title: 'NMJ step by step',
          ordered: true,
          items: [
            'The AP arrives at the nerve terminal (the voltage-gated **Ca²⁺ channels** are at the terminal only, not along the axon).',
            'Depolarization opens them; Ca²⁺ rushes in down its huge electrochemical gradient.',
            'Ca²⁺ triggers **ACh** release from synaptic vesicles.',
            'ACh diffuses to the **motor end plate** and binds **nicotinic receptors**: ligand-gated, **nonselective cation channels** (Na⁺ in, K⁺ out).',
            'Na⁺ entry produces the **end-plate potential (EPP)**, which spreads to voltage-gated Na⁺ channels just beyond the end plate → muscle AP.',
            '**Acetylcholinesterase** in the junctional folds hydrolyzes ACh; **choline** returns to the terminal by **Na⁺-choline cotransport**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'NMJ structure: postjunctional folds increase surface area and hold acetylcholinesterase.', identify: ['Motor nerve terminal', 'Synaptic vesicles', 'Junctional folds', 'ACh receptors at fold crests', 'AChE'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Ionotropic, not "inotropic"',
          text: 'Slide 13 calls nicotinic receptors "inotropic." The term is **ionotropic** (ligand-gated ion channel). **Inotropic** means affecting the force of cardiac contraction.',
        },
        { type: 'slide', n: 16, caption: 'Quantal release and the safety factor.', identify: ['One quantum ≈ 10,000 ACh molecules ≈ 0.4 mV', '~200 quanta → ~80 mV EPP', 'Safety factor = EPP beyond threshold'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The safety factor and why myasthenia worsens with use',
          items: [
            'One quantum (one vesicle, ~10,000 ACh) → ~0.4 mV. A normal nerve AP releases ~200 quanta → ~80 mV EPP, far beyond what\'s needed: "overkill." The excess is the **safety factor**.',
            'With **repeated** firing, fewer vesicles are released per AP, so the EPP shrinks. Normally the safety factor absorbs this.',
            'In **myasthenia gravis**, antibodies destroy and block **nicotinic receptors**, so the safety factor is already thin: as release falls with use, more fibers fail → **fatigable weakness** (ptosis, diplopia late in the day; decremental response on repetitive nerve stimulation).',
            '**AChE inhibitors** (pyridostigmine; neostigmine) let ACh linger and bind the remaining receptors → strength improves.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Agents affecting neuromuscular transmission.', identify: ['Botulinum toxin: blocks ACh release', 'Curare: competes for ACh receptors', 'Neostigmine: inhibits AChE', 'Hemicholinium: blocks choline re-uptake'] },
        {
          type: 'table',
          title: 'Agents at the NMJ',
          head: ['Agent', 'Action', 'Effect'],
          rows: [
            ['**Botulinum toxin**', 'Cleaves **SNARE** proteins → no ACh release', 'Descending **flaccid paralysis**; adults: preformed toxin in food; **infants: spores (raw honey)** colonize the gut and make toxin ("floppy baby")'],
            ['**Curare-like drugs** (rocuronium, vecuronium)', '**Competitive** nicotinic antagonists', 'Surgical paralysis; reversed by neostigmine (or sugammadex for rocuronium; beyond)'],
            ['**Succinylcholine** (beyond)', 'Depolarizing nicotinic **agonist**, holds channels open → Na⁺ channels inactivate', 'Fasciculations then paralysis; **hyperkalemia** risk; malignant hyperthermia trigger'],
            ['**Neostigmine / pyridostigmine**', 'Inhibit **AChE**', 'Treat **myasthenia gravis**; reverse nondepolarizing block'],
            ['**Hemicholinium**', 'Blocks **choline re-uptake**', 'ACh stores run down'],
            ['**Lambert-Eaton** antibodies (beyond)', 'Against presynaptic **P/Q Ca²⁺ channels** → less ACh release', 'Proximal weakness that **improves with repeated effort**; small cell lung cancer'],
          ],
        },
      ],
    },
    {
      id: 'filaments',
      title: 'Thick and thin filaments and the sarcomere',
      nodes: [
        { type: 'slide', n: 20, caption: 'Thin filament: F-actin with tropomyosin and the troponin complex.', identify: ['G-actin beads forming F-actin', 'Tropomyosin', 'Troponin I, T, C'] },
        { type: 'slide', n: 21, caption: 'Thick filament: myosin heavy chains, light chains and heads.', identify: ['Heavy chains (tail)', 'Light chains', 'Head: actin-binding site', 'Head: ATPase site'] },
        {
          type: 'table',
          head: ['Protein', 'Location', 'Role'],
          rows: [
            ['**Actin** (G → F)', 'Thin filament', 'Two intertwined strands of "pearls"; myosin-binding sites'],
            ['**Tropomyosin**', 'Thin filament', 'Thread that **covers myosin-binding sites** at rest'],
            ['**Troponin I**', 'Thin filament', '**Inhibits** actin-myosin binding (with tropomyosin)'],
            ['**Troponin T**', 'Thin filament', 'Attaches troponin to **tropomyosin**'],
            ['**Troponin C**', 'Thin filament', 'Binds **Ca²⁺** (4 per molecule) → starts contraction'],
            ['**Myosin**', 'Thick filament', '2 heavy chains + 2 pairs of light chains; head = **actin-binding site + ATPase** (the "molecular motor")'],
            ['**Titin**', 'Z disc to M line', 'Elastic; anchors **thick** filaments; longitudinal force transmission; titinopathies'],
            ['**Nebulin**', 'Along the thin filament', '"Molecular ruler" for thin filament length'],
            ['**α-actinin, CapZ**', 'Z disc', 'Anchor thin filaments to the Z disc'],
            ['**Dystrophin** (+ γ-actin)', 'Under the sarcolemma', 'Anchors the myofibrils to the membrane; **lateral** force transmission; defective in **Duchenne/Becker**'],
            ['**Intermediate filaments** (desmin)', 'Between Z discs', 'Hold sarcomeres in register'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Titin: this lecture has it right',
          text: 'This lecture correctly says titin links the **thick filaments** to the Z disc. The histology lecture\'s slide said titin anchors actin, which is wrong. Actin is anchored by **α-actinin**.',
        },
        { type: 'slide', n: 27, caption: 'Cytoskeletal muscle proteins transmit force longitudinally (titin) and laterally (dystrophin complex).', identify: ['Dystrophin', 'Dystroglycan complex', 'Titin', 'Nebulin', 'α-actinin'] },
        {
          type: 'p',
          text: 'Sliding-filament recap: the **A band** (full length of myosin) never shortens; the **I band** and **H zone** shorten as thin filaments slide toward the M line. The filaments themselves don\'t shorten.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Dystrophin disorders',
          items: [
            '**Duchenne**: X-linked, **frameshift** deletion → no dystrophin; onset before 5 years, **Gowers sign**, calf **pseudohypertrophy** (fibrofatty replacement), very high CK, dilated cardiomyopathy, death in early adulthood.',
            '**Becker**: **in-frame** deletion → partially functional dystrophin; later onset, milder.',
            'The dystrophin gene is the **largest** human gene, so spontaneous mutations are common.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ecc',
      title: 'Excitation-contraction coupling',
      nodes: [
        {
          type: 'p',
          text: 'Resting cytosolic Ca²⁺ is ~**25,000 times lower** than extracellular Ca²⁺. Two membrane systems sit right next to the myofibrils: **T tubules** (invaginations of the sarcolemma that carry the AP deep into the fiber) and the **sarcoplasmic reticulum** (specialized SER that stores Ca²⁺).',
        },
        { type: 'slide', n: 30, caption: 'DHPR in the T tubule linked one-to-one to RyR in the SR.', identify: ['T tubule', 'Dihydropyridine receptor (DHPR)', 'Ryanodine receptor (RyR1)', 'Terminal cisterna of SR'] },
        {
          type: 'table',
          head: ['Component', 'What it is', 'Role'],
          rows: [
            ['**DHPR** (dihydropyridine receptor)', 'Modified L-type voltage-gated Ca²⁺ channel in the **T tubule**', '**Voltage sensor**; in skeletal muscle it does **not** need to let Ca²⁺ in'],
            ['**RyR1** (ryanodine receptor)', 'Ca²⁺ release channel in the **SR membrane**', 'Mechanically linked to DHPR; opens when DHPR changes shape'],
            ['**SERCA**', 'SR Ca²⁺-ATPase (primary active)', 'Pumps Ca²⁺ back into the SR → relaxation'],
            ['**Calsequestrin**', 'Ca²⁺-binding protein inside the SR', 'Stores Ca²⁺ and lowers free SR Ca²⁺ so SERCA pumps against a smaller gradient'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Skeletal vs cardiac coupling',
          text: 'In **skeletal** muscle, DHPR **physically pulls** RyR1 open, so contraction runs entirely on **SR Ca²⁺** and continues even without extracellular Ca²⁺. In **cardiac** muscle, Ca²⁺ entering through L-type channels is the **trigger** for RyR2 (**Ca²⁺-induced Ca²⁺ release**), so the heart depends on extracellular Ca²⁺ and is weakened by L-type Ca²⁺ channel blockers (verapamil), while skeletal muscle is not (beyond).',
          beyondLecture: true,
        },
        { type: 'slide', n: 35, caption: 'Timing: action potential first, then the Ca²⁺ transient, then tension.', identify: ['Muscle AP (brief)', 'Intracellular Ca²⁺ rise', 'Tension (slower, longer)'] },
        { type: 'slide', n: 37, caption: 'Ca²⁺ binds troponin C, tropomyosin moves, myosin binds actin.', identify: ['Ca²⁺ on troponin C', 'Tropomyosin shifted', 'Exposed binding site', 'Cross-bridge'] },
        { type: 'svg', title: 'Cross-bridge cycle', svg: xbSvg },
        { type: 'slide', n: 41, caption: 'The cross-bridge cycle (states a–d).', identify: ['Resting: ADP + Pi bound', 'Attachment', 'Power stroke (ratchet)', 'ATP binding → release'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Rigor mortis',
          text: 'After death, ATP runs out. Myosin heads finish their power stroke and **stay bound** to actin (the rigor complex) because only **fresh ATP** can detach them. Stiffness appears ~2–6 h after death and resolves after 24–48 h as proteins degrade (beyond).',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Malignant hyperthermia: know the drug',
          items: [
            'Inherited (autosomal dominant) defect, usually in **RyR1** (sometimes **DHPR**, CACNA1S). Volatile anesthetics (halothane, sevoflurane, ether) and **succinylcholine** trigger uncontrolled SR Ca²⁺ release.',
            'Result: rigidity (masseter spasm), rising **end-tidal CO₂**, tachycardia, hyperthermia, hyperkalemia, rhabdomyolysis, acidosis. Lethal if untreated.',
            'Lecture incidence: about 1 in 15,000 children and 1 in 50,000 adults given anesthetics; diagnosed with caffeine-halothane contracture testing of a muscle biopsy.',
            'Treatment (beyond lecture): stop the trigger and give **dantrolene**, which **blocks RyR1**; cool and correct K⁺.',
          ],
        },
      ],
    },
    {
      id: 'mechanics',
      title: 'Muscle mechanics',
      nodes: [
        { type: 'slide', n: 47, caption: 'Twitch summation and tetanus with increasing stimulation frequency.', identify: ['Single twitch', 'Summation', 'Partially fused tetanus', 'Fused tetanus'] },
        { type: 'slide', n: 48, caption: 'The AP is over before contraction begins, so twitches can summate.', identify: ['AP (short) and refractory period', 'Twitch (long)', '1 AP = 1 fiber twitch'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why skeletal muscle can be tetanized but the heart can\'t',
          text: 'A skeletal muscle AP lasts ~2 ms, but the twitch lasts ~20–100 ms, so the membrane is **excitable again long before the fiber relaxes**. A new AP releases more Ca²⁺ before the old Ca²⁺ is fully pumped away → forces add up → at high frequency, a smooth **fused tetanus**. Cardiac APs have a long plateau and refractory period nearly as long as the contraction, so tetanus is impossible: the ventricle must relax and refill (beyond).',
        },
        { type: 'slide', n: 51, caption: 'Length-tension: active tension depends on actin-myosin overlap; total = active + passive.', identify: ['Active tension (peaks at L₀)', 'Passive tension', 'Total tension'] },
        {
          type: 'table',
          title: 'Length-tension (preload)',
          head: ['Sarcomere length', 'Overlap', 'Active tension'],
          rows: [
            ['**Too short**', 'Thin filaments overlap each other and collide with Z discs', 'Low'],
            ['**Optimal (L₀)**: most skeletal muscles rest here', 'Every myosin head can reach actin', '**Maximal**'],
            ['**Too long** (overstretched)', 'Few myosin heads reach actin', 'Low (passive tension rises)'],
          ],
        },
        { type: 'slide', n: 54, caption: 'Force-velocity: fastest shortening at zero afterload; isometric when the load equals maximal force.', identify: ['Vmax at zero afterload', 'Velocity falls as afterload rises', 'Isometric point', 'Eccentric (lengthening) region'] },
        {
          type: 'table',
          title: 'Force-velocity (afterload)',
          head: ['Afterload', 'Result'],
          rows: [
            ['**Zero**', '**Maximal shortening velocity**'],
            ['Increasing', 'Slower shortening'],
            ['Equal to maximal force', '**Isometric** contraction (no shortening)'],
            ['Greater than maximal force', '**Eccentric** (lengthening) contraction'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Contraction types in muscle energy technique',
          items: [
            '**Isometric** (post-isometric relaxation): the patient pushes against equal operator counterforce; no motion. Used in most muscle energy setups.',
            '**Concentric (isotonic)**: the patient wins, the muscle shortens; used to tone a weak muscle.',
            '**Eccentric (isolytic)**: the operator\'s force exceeds the patient\'s, so the contracting muscle lengthens; used to stretch fibrotic tissue. Eccentric contractions generate the most force and the most delayed-onset soreness.',
            'Patient effort is gentle (a few pounds), held **3–5 s**, repeated **3–5 times**, re-engaging the new barrier each time.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Release of ACh from the motor nerve terminal is directly triggered by:',
      choices: [
        { text: 'Na⁺ influx through nicotinic receptors', why: 'Postsynaptic.' },
        { text: 'Ca²⁺ influx through presynaptic voltage-gated Ca²⁺ channels', why: 'Correct.' },
        { text: 'K⁺ efflux', why: 'Repolarization.' },
        { text: 'SR Ca²⁺ release', why: 'Muscle, not nerve.' },
        { text: 'AChE activity', why: 'Ends the signal.' },
      ],
      answer: 1,
      explanation: 'Ca²⁺ entry → SNARE-mediated vesicle fusion.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The nicotinic receptor at the motor end plate is a:',
      choices: [
        { text: 'Gq-coupled receptor', why: 'Muscarinic M1/M3.' },
        { text: 'Nonselective cation channel letting Na⁺ in and K⁺ out', why: 'Correct.' },
        { text: 'Selective K⁺ channel', why: 'Not selective.' },
        { text: 'Voltage-gated Na⁺ channel', why: 'Ligand-gated.' },
        { text: 'Cl⁻ channel', why: 'Would inhibit.' },
      ],
      answer: 1,
      explanation: 'Net inward current (Na⁺) → end-plate potential.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which troponin subunit binds Ca²⁺?',
      choices: [
        { text: 'Troponin I', why: 'Inhibitory.' },
        { text: 'Troponin T', why: 'Binds tropomyosin.' },
        { text: 'Troponin C', why: 'Correct.' },
        { text: 'Tropomyosin', why: 'Not a troponin subunit.' },
        { text: 'Calmodulin', why: 'Smooth muscle.' },
      ],
      answer: 2,
      explanation: '**C = Ca²⁺**, I = inhibitory, T = tropomyosin.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In skeletal muscle, the dihydropyridine receptor functions mainly as a:',
      choices: [
        { text: 'Source of extracellular Ca²⁺ for contraction', why: 'Skeletal DHPR doesn\'t need to conduct Ca²⁺.' },
        { text: 'Voltage sensor mechanically coupled to the ryanodine receptor', why: 'Correct.' },
        { text: 'Ca²⁺ pump', why: 'SERCA.' },
        { text: 'ACh receptor', why: 'Nicotinic receptor.' },
        { text: 'Ca²⁺ storage protein', why: 'Calsequestrin.' },
      ],
      answer: 1,
      explanation: 'DHPR (T tubule) → conformational change → RyR1 (SR) opens.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'ATP is required for which step of the cross-bridge cycle?',
      choices: [
        { text: 'Ca²⁺ binding to troponin C', why: 'No ATP needed.' },
        { text: 'Detachment of myosin from actin', why: 'Correct.' },
        { text: 'Tropomyosin movement', why: 'Driven by Ca²⁺-troponin.' },
        { text: 'DHPR conformational change', why: 'Voltage-driven.' },
        { text: 'ACh binding', why: 'No ATP.' },
      ],
      answer: 1,
      explanation: 'Fresh ATP binding releases the head; hydrolysis re-cocks it. No ATP → **rigor**.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which protein pumps Ca²⁺ back into the sarcoplasmic reticulum?',
      choices: [
        { text: 'Calsequestrin', why: 'Stores Ca²⁺ inside the SR.' },
        { text: 'Ryanodine receptor', why: 'Releases Ca²⁺.' },
        { text: 'SERCA', why: 'Correct.' },
        { text: 'Na⁺/Ca²⁺ exchanger', why: 'Plasma membrane, minor in skeletal relaxation.' },
        { text: 'Troponin C', why: 'Binds Ca²⁺ on the filament.' },
      ],
      answer: 2,
      explanation: '**SERCA** (primary active, ATP) → relaxation.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which band shortens during skeletal muscle contraction?',
      choices: [
        { text: 'A band', why: 'Constant.' },
        { text: 'I band', why: 'Correct.' },
        { text: 'Thick filament', why: 'Doesn\'t shorten.' },
        { text: 'Thin filament', why: 'Doesn\'t shorten.' },
        { text: 'M line', why: 'A line, not a band length.' },
      ],
      answer: 1,
      explanation: 'I band and H zone shorten; filaments slide.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A motor unit is defined as:',
      choices: [
        { text: 'All motor neurons to one muscle', why: 'Motor neuron pool.' },
        { text: 'One α motor neuron and all the muscle fibers it innervates', why: 'Correct.' },
        { text: 'One muscle fiber and its sarcomeres', why: 'Not the definition.' },
        { text: 'A muscle spindle and its afferent', why: 'Sensory.' },
        { text: 'A fascicle', why: 'Anatomic grouping.' },
      ],
      answer: 1,
      explanation: 'Force is graded by recruiting more motor units.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Skeletal muscle can be tetanized because:',
      choices: [
        { text: 'Its action potential lasts longer than the twitch', why: 'The reverse.' },
        { text: 'The action potential and refractory period end before the twitch is over, so twitches summate', why: 'Correct.' },
        { text: 'It lacks SERCA', why: 'It has SERCA.' },
        { text: 'It has gap junctions', why: 'Skeletal muscle doesn\'t.' },
        { text: 'Ca²⁺ comes from outside the cell', why: 'It comes from the SR.' },
      ],
      answer: 1,
      explanation: 'A new AP arrives before relaxation → more Ca²⁺ → fused tetanus.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Maximal shortening velocity of skeletal muscle occurs when afterload is:',
      choices: [
        { text: 'Zero', why: 'Correct.' },
        { text: 'Equal to maximal isometric force', why: 'Velocity is zero (isometric).' },
        { text: 'Greater than maximal force', why: 'Eccentric lengthening.' },
        { text: 'At L₀ preload only', why: 'Preload affects force, not this definition.' },
        { text: 'Half of maximal force', why: 'Intermediate velocity.' },
      ],
      answer: 0,
      explanation: 'Force-velocity: inverse relationship; Vmax at zero load.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Botulinum toxin causes paralysis by:',
      choices: [
        { text: 'Blocking nicotinic receptors', why: 'Curare.' },
        { text: 'Cleaving SNARE proteins so ACh isn\'t released', why: 'Correct.' },
        { text: 'Inhibiting AChE', why: 'Neostigmine/organophosphates.' },
        { text: 'Blocking choline re-uptake', why: 'Hemicholinium.' },
        { text: 'Opening RyR1', why: 'Malignant hyperthermia.' },
      ],
      answer: 1,
      explanation: 'No vesicle fusion → flaccid paralysis.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which protein anchors the myofibrils to the sarcolemma and is absent in Duchenne muscular dystrophy?',
      choices: [
        { text: 'Titin', why: 'Z to M line.' },
        { text: 'Nebulin', why: 'Thin filament ruler.' },
        { text: 'Dystrophin', why: 'Correct.' },
        { text: 'α-actinin', why: 'Z disc.' },
        { text: 'Calsequestrin', why: 'SR Ca²⁺ storage.' },
      ],
      answer: 2,
      explanation: 'Dystrophin transmits force laterally to the membrane and protects it during contraction.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old woman has drooping eyelids and double vision that worsen through the day and improve after rest. Repetitive nerve stimulation shows a decremental response. Which mechanism underlies her fatigability?',
      choices: [
        { text: 'Fewer functional nicotinic receptors shrink the safety factor, so normal run-down of ACh release causes transmission failure', why: 'Correct.' },
        { text: 'Antibodies against presynaptic Ca²⁺ channels', why: 'Lambert-Eaton: improves with use.' },
        { text: 'Loss of dystrophin', why: 'Duchenne.' },
        { text: 'RyR1 defect', why: 'Malignant hyperthermia.' },
        { text: 'Excess AChE inhibitor', why: 'Cholinergic crisis.' },
      ],
      answer: 0,
      explanation: 'Myasthenia gravis: anti-AChR antibodies. Treat with **pyridostigmine** (AChE inhibitor); check for **thymoma**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 4-month-old breast-fed infant who recently started eating honey-sweetened rice cereal has constipation, a weak cry, poor suck, ptosis and generalized hypotonia. Which statement is correct?',
      choices: [
        { text: 'Preformed toxin in the honey is the main source', why: 'Infant botulism comes from spores germinating in the gut.' },
        { text: 'Spores colonize the infant gut and produce toxin that blocks ACh release', why: 'Correct.' },
        { text: 'Antibodies block nicotinic receptors', why: 'That is myasthenia gravis.' },
        { text: 'The toxin inhibits AChE', why: 'No.' },
        { text: 'Toxin blocks Na⁺ channels', why: 'Tetrodotoxin.' },
      ],
      answer: 1,
      explanation: '**Infant botulism**: *C. botulinum* spores (honey) colonize the gut; toxin cleaves SNAREs. Treat with botulism immune globulin; no honey before age 1.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'Ten minutes into general anesthesia with sevoflurane after a succinylcholine intubation, a 16-year-old develops masseter rigidity, end-tidal CO₂ rising to 72 mm Hg, HR 150/min and temperature climbing from 37.0 to 39.2 °C. Which drug is the specific treatment and what does it block?',
      choices: [
        { text: 'Dantrolene; it blocks the ryanodine receptor (RyR1)', why: 'Correct.' },
        { text: 'Neostigmine; it inhibits AChE', why: 'Would not stop SR Ca²⁺ release.' },
        { text: 'Verapamil; it blocks DHPR', why: 'Not effective; dangerous with dantrolene.' },
        { text: 'Acetaminophen; it lowers the hypothalamic set point', why: 'Heat comes from muscle, not the set point.' },
        { text: 'Rocuronium; it blocks nicotinic receptors', why: 'Doesn\'t stop the SR leak.' },
      ],
      answer: 0,
      explanation: '**Malignant hyperthermia**: RyR1 defect → uncontrolled SR Ca²⁺ release, hypermetabolism. **Dantrolene** closes RyR1.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 60-year-old smoker has proximal leg weakness that briefly improves after he squeezes the examiner\'s hand repeatedly. He has dry mouth. Reflexes are reduced but increase after exercise. Which structure is the antibody target?',
      choices: [
        { text: 'Nicotinic ACh receptors', why: 'Myasthenia: worsens with use.' },
        { text: 'Presynaptic voltage-gated P/Q-type Ca²⁺ channels', why: 'Correct.' },
        { text: 'Muscle-specific kinase (MuSK)', why: 'Seronegative myasthenia variant.' },
        { text: 'Ryanodine receptors', why: 'Not autoimmune targets.' },
        { text: 'Dystrophin', why: 'Genetic, not antibody.' },
      ],
      answer: 1,
      explanation: '**Lambert-Eaton** (paraneoplastic, small cell lung cancer): less ACh release; repeated firing builds up presynaptic Ca²⁺ → improvement.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A forensic pathologist notes that a body found in a warm room has stiff jaw and limb muscles that resist flexion. Which molecular state explains the stiffness?',
      choices: [
        { text: 'Sustained Ca²⁺ binding to troponin C with active cycling', why: 'Cycling requires ATP.' },
        { text: 'Myosin heads bound to actin that can\'t detach without ATP', why: 'Correct.' },
        { text: 'Titin contraction', why: 'Titin is elastic, not contractile.' },
        { text: 'Tetanic stimulation', why: 'No nerve activity.' },
        { text: 'Calsequestrin precipitation', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: '**Rigor complex**: ATP is needed for release.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 6-year-old boy rises from the floor by pushing on his thighs, has enlarged firm calves and CK of 22,000 U/L. Which protein is most likely absent?',
      choices: [
        { text: 'Dystrophin', why: 'Correct. Duchenne.' },
        { text: 'Titin', why: 'Titinopathies are rarer, often later onset.' },
        { text: 'RyR1', why: 'Central core disease / MH.' },
        { text: 'Acetylcholine receptor', why: 'Myasthenia.' },
        { text: 'SERCA1', why: 'Brody myopathy (exercise-induced stiffness).' },
      ],
      answer: 0,
      explanation: 'Without dystrophin, the membrane tears with contraction → fiber necrosis, fibrofatty replacement (**pseudohypertrophy**), Gowers sign.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 32-year-old has right hamstring tightness that restricts straight-leg raise to 60°. The physician has him push his heel gently down into the physician\'s hand for 4 seconds with no movement, then relax, after which the leg is raised to a new barrier. This is repeated three times. Which type of contraction is used?',
      choices: [
        { text: 'Concentric isotonic', why: 'The muscle would shorten with motion.' },
        { text: 'Isometric', why: 'Correct.' },
        { text: 'Eccentric isolytic', why: 'Would require the operator to overpower and lengthen the muscle.' },
        { text: 'Tetanic', why: 'Not a technique classification.' },
        { text: 'Plyometric', why: 'Not used here.' },
      ],
      answer: 1,
      explanation: 'Force-velocity: when afterload equals the patient\'s force, there is no shortening → **isometric** (post-isometric relaxation muscle energy).',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 74-year-old man receiving verapamil for rate control has slower heart rate and reduced cardiac contractility, but no skeletal muscle weakness. Why are skeletal muscles spared?',
      choices: [
        { text: 'Skeletal muscle lacks DHPR', why: 'It has DHPR in T tubules.' },
        { text: 'Skeletal muscle contraction uses SR Ca²⁺ released by mechanical DHPR-RyR1 coupling, not Ca²⁺ influx', why: 'Correct.' },
        { text: 'Verapamil can\'t reach skeletal muscle', why: 'It distributes widely.' },
        { text: 'Skeletal muscle uses calmodulin', why: 'Troponin C.' },
        { text: 'Skeletal muscle has no T tubules', why: 'It does.' },
      ],
      answer: 1,
      explanation: 'Heart: Ca²⁺-induced Ca²⁺ release needs L-type influx; skeletal: mechanical coupling.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
