// Source: FMM2/Histology.zip › Nervous_Tissue_Histology_Fall_2026_August_27_10am (1).pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (79 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const nerveSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peripheral nerve in cross section. Epineurium is dense irregular connective tissue around the whole nerve and between fascicles, carrying larger vessels. Perineurium wraps each fascicle with layers of flattened cells joined by tight junctions, forming the blood-nerve barrier. Endoneurium is delicate loose connective tissue around individual nerve fibers, with capillaries. Inside, each myelinated axon is wrapped by its own Schwann cell; unmyelinated axons sit in grooves of a shared Schwann cell (Remak bundle)">
<style>
.nv-t{fill:var(--ink);font-size:13px;font-weight:700}
.nv-n{fill:var(--ink);font-size:12px;font-weight:700}
.nv-s{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="nv-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="nv-t" x="170" y="18" text-anchor="middle">Peripheral nerve wrappings</text>
<ellipse cx="170" cy="160" rx="150" ry="124" fill="var(--fill4)" stroke="var(--ink)" stroke-width="2"/>
<circle cx="120" cy="120" r="52" fill="var(--fill5)" stroke="var(--c1)" stroke-width="3"/>
<circle cx="220" cy="140" r="44" fill="var(--fill5)" stroke="var(--c1)" stroke-width="3"/>
<circle cx="150" cy="220" r="40" fill="var(--fill5)" stroke="var(--c1)" stroke-width="3"/>
<g fill="var(--paper)" stroke="var(--ink)" stroke-width="3">
<circle cx="104" cy="104" r="9"/><circle cx="132" cy="100" r="8"/><circle cx="110" cy="136" r="9"/><circle cx="140" cy="128" r="7"/>
<circle cx="208" cy="128" r="8"/><circle cx="234" cy="150" r="9"/><circle cx="210" cy="160" r="7"/>
<circle cx="140" cy="210" r="8"/><circle cx="164" cy="230" r="9"/>
</g>
<circle cx="90" cy="120" r="3" fill="var(--c2)"/><circle cx="240" cy="124" r="3" fill="var(--c2)"/><circle cx="130" cy="236" r="3" fill="var(--c2)"/>
<circle cx="276" cy="210" r="7" fill="var(--c2)" opacity="0.6"/><circle cx="60" cy="210" r="6" fill="var(--c2)" opacity="0.6"/>
<text class="nv-n" x="350" y="70">Epineurium</text>
<text class="nv-s" x="350" y="86">dense irregular CT around whole nerve</text>
<text class="nv-s" x="350" y="100">and between fascicles; larger vessels, fat</text>
<line x1="346" y1="74" x2="300" y2="96" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#nv-ar)"/>
<text class="nv-n" x="350" y="140" style="fill:var(--c1)">Perineurium</text>
<text class="nv-s" x="350" y="156">flat epithelioid cells + tight junctions</text>
<text class="nv-s" x="350" y="170">around each FASCICLE: blood–nerve barrier</text>
<line x1="346" y1="144" x2="266" y2="144" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#nv-ar)"/>
<text class="nv-n" x="350" y="210">Endoneurium</text>
<text class="nv-s" x="350" y="226">wispy loose CT around each FIBER;</text>
<text class="nv-s" x="350" y="240">capillaries (dots) run here</text>
<line x1="346" y1="214" x2="182" y2="214" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#nv-ar)"/>
<text class="nv-s" x="350" y="268">Nuclei inside a fascicle: Schwann cells</text>
<text class="nv-s" x="350" y="282">and capillary endothelium. Same pattern</text>
<text class="nv-s" x="350" y="296">as epi-/peri-/endomysium in muscle.</text>
</svg>`

const myelinSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Myelin in the PNS versus CNS. A Schwann cell wraps its own body many times around one segment (internode) of one axon, squeezing out cytoplasm to leave compact layers of membrane; nodes of Ranvier are the gaps between Schwann cells. An oligodendrocyte sends a few processes, each forming an internode on a different axon, so one cell myelinates many axons. Unmyelinated PNS axons lie in troughs of a single Schwann cell">
<style>
.my-t{fill:var(--ink);font-size:13px;font-weight:700}
.my-n{fill:var(--ink);font-size:12px;font-weight:700}
.my-s{fill:var(--muted);font-size:11px}
</style>
<text class="my-t" x="170" y="18" text-anchor="middle">PNS: Schwann cell (1 cell : 1 internode)</text>
<text class="my-t" x="510" y="18" text-anchor="middle">CNS: oligodendrocyte (1 cell : many axons)</text>
<line x1="340" y1="26" x2="340" y2="220" stroke="var(--line)" stroke-dasharray="4 3"/>
<line x1="20" y1="80" x2="320" y2="80" stroke="var(--ink)" stroke-width="4"/>
<rect x="30" y="66" width="120" height="28" rx="12" fill="var(--fill3)" stroke="var(--ink)"/>
<rect x="166" y="66" width="120" height="28" rx="12" fill="var(--fill3)" stroke="var(--ink)"/>
<ellipse cx="90" cy="102" rx="12" ry="6" fill="var(--c2)"/><ellipse cx="226" cy="102" rx="12" ry="6" fill="var(--c2)"/>
<line x1="158" y1="50" x2="158" y2="70" stroke="var(--c1)" stroke-width="2"/>
<text class="my-n" x="158" y="44" text-anchor="middle" style="fill:var(--c1)">node of Ranvier</text>
<text class="my-s" x="90" y="124" text-anchor="middle">Schwann nucleus</text>
<text class="my-s" x="170" y="146" text-anchor="middle">Each Schwann cell wraps ONE internode;</text>
<text class="my-s" x="170" y="160" text-anchor="middle">has a basal lamina (guides regeneration)</text>
<circle cx="80" cy="196" r="22" fill="var(--fill3)" stroke="var(--ink)"/>
<circle cx="66" cy="190" r="5" fill="var(--paper)" stroke="var(--ink)"/><circle cx="84" cy="184" r="5" fill="var(--paper)" stroke="var(--ink)"/><circle cx="90" cy="204" r="5" fill="var(--paper)" stroke="var(--ink)"/>
<text class="my-s" x="110" y="192">Unmyelinated: several axons</text>
<text class="my-s" x="110" y="206">in troughs of ONE Schwann cell</text>
<text class="my-s" x="110" y="220">(autonomic, pain C fibers)</text>
<circle cx="510" cy="130" r="16" fill="var(--fill2)" stroke="var(--ink)"/>
<ellipse cx="510" cy="130" rx="7" ry="6" fill="var(--c5)"/>
<line x1="380" y1="60" x2="640" y2="60" stroke="var(--ink)" stroke-width="4"/>
<line x1="380" y1="200" x2="640" y2="200" stroke="var(--ink)" stroke-width="4"/>
<line x1="380" y1="130" x2="490" y2="130" stroke="var(--ink)" stroke-width="4"/>
<rect x="420" y="48" width="80" height="24" rx="10" fill="var(--fill2)" stroke="var(--ink)"/>
<rect x="540" y="188" width="80" height="24" rx="10" fill="var(--fill2)" stroke="var(--ink)"/>
<rect x="400" y="118" width="70" height="24" rx="10" fill="var(--fill2)" stroke="var(--ink)"/>
<line x1="502" y1="116" x2="470" y2="72" stroke="var(--ink)"/><line x1="512" y1="146" x2="548" y2="188" stroke="var(--ink)"/><line x1="494" y1="130" x2="470" y2="130" stroke="var(--ink)"/>
<text class="my-n" x="560" y="104">oligodendrocyte</text>
<text class="my-s" x="560" y="120">few processes,</text>
<text class="my-s" x="560" y="134">each an internode</text>
<text class="my-s" x="560" y="148">on a different axon;</text>
<text class="my-s" x="560" y="162">no basal lamina</text>
</svg>`

export default {
  summary: [
    '**Neurons:** dendrites bring signals in, the **perikaryon** (cell body) maintains the cell (big euchromatic nucleus, prominent **nucleolus**, **Nissl substance** = RER + free ribosomes), and a single **axon** sends signals out. **Nissl extends into dendrites but stops at the axon hillock.** Axons depend on **axoplasmic transport** along **microtubules**; **neurofilaments** keep their caliber.',
    '**Peripheral nerve:** **Schwann cells** make PNS myelin (one cell per internode); gaps between them are **nodes of Ranvier**. Connective tissue mirrors muscle: **epineurium** (whole nerve), **perineurium** (each fascicle; barrier), **endoneurium** (each fiber, with capillaries). Unmyelinated fibers (common in **autonomic** nerves) share one Schwann cell.',
    '**CNS glia:** **astrocytes** (star-shaped, **GFAP**+, **end-feet** on capillaries, **glymphatic** clearance), **oligodendrocytes** (myelinate many CNS axons; small dark nuclei with a pale halo), **ependyma** (ciliated cuboidal lining of ventricles and central canal; **choroid plexus** makes CSF), **microglia** (resident macrophages; need special stains). PNS: Schwann and **satellite cells**.',
    '**Gray matter** contains neuron cell bodies; **white matter** does not (myelinated tracts; **Luxol fast blue** stains it). **Neocortex** has **6 layers** (archi-/paleocortex 3); **cerebellar cortex**: molecular layer, **Purkinje** cells (the output), granular layer. Spinal cord: **H-shaped** gray matter with **anterior horn** motor neurons.',
    '**Ganglia and coverings:** **dorsal root ganglia** (large round pseudounipolar neurons, central nucleus, ringed by **satellite cells**; sensory), **sympathetic trunk** (nerve-like with scattered ganglion neurons). **Meninges:** **pia** (single flat layer on brain), **arachnoid** (spidery; **arachnoid granulations** reabsorb CSF), **dura** (dense collagen). **Virchow-Robin** perivascular spaces are a route for infection.',
  ],
  sections: [
    {
      id: 'neuron',
      title: 'Neurons, synapses and the NMJ',
      nodes: [
        {
          type: 'list',
          items: [
            'Nerves send instructions to muscle, but muscles differ in dependence: the **uninnervated heart still beats**; **denervated smooth muscle** contracts according to local conditions; **denervated skeletal muscle** only twitches occasionally (fibrillation) and atrophies.',
            'At the **neuromuscular junction (motor end plate)**, **acetylcholine** from presynaptic vesicles triggers the muscle fiber to release Ca²⁺ from the sarcoplasmic reticulum.',
            'A **motor unit** = one motor neuron plus **all** the muscle fibers its axon branches supply.',
            'A **synapse** is where a neuron communicates with another cell; on EM look for **synaptic vesicles**, the **cleft**, and pre- and postsynaptic densities.',
          ],
        },
        { type: 'slide', n: 6, caption: 'The motor unit: one motor neuron and all the muscle fibers its branches innervate.', identify: ['Motor neuron', 'Branches of motor neuron', 'Muscle fibers', 'Myofibrils'] },
        { type: 'slide', n: 9, caption: 'Synapse on electron microscopy: synaptic vesicles, the synaptic gap, and the cytoplasm of the two neurons.', identify: ['Presynaptic terminal with vesicles', 'Synaptic cleft', 'Postsynaptic cell'] },
        {
          type: 'table',
          title: 'Parts of a neuron',
          head: ['Part', 'Function', 'What you see'],
          rows: [
            ['**Dendrites**', 'Bring signals **in**', 'Branching; contain **Nissl**; **dendritic spines** (sites of synapses) on silver stains'],
            ['**Perikaryon** (cell body)', 'Maintains the cell', '**Large, pale (euchromatic) nucleus**, prominent **nucleolus**, abundant **Nissl substance**'],
            ['**Axon hillock**', 'Where the axon arises (action potential initiation; beyond)', '**Pale: Nissl stops here**'],
            ['**Axon**', 'Single process sending the signal **out**', 'No Nissl; **microtubules** (transport tracks) and **neurofilaments** (caliber)'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Nissl substance (RER plus free ribosomes) shows best with a metachromatic stain: coarse blue clumps in the neuron cytoplasm.', identify: ['Nissl substance', 'Nucleus with prominent nucleolus'] },
        { type: 'slide', n: 43, caption: 'Spinal cord neuron: Nissl substance extends into dendrites but stops at the paler axon hillock.', identify: ['Soma', 'Dendrites', 'Axon hillock (lighter staining)', 'Axon'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a neuron looks like a protein factory',
          text: 'An axon can be a meter long and has **no ribosomes**, so every axonal protein is made in the **perikaryon** and shipped out by **axoplasmic transport** on **microtubules** (anterograde by kinesin, retrograde by dynein; beyond). That workload explains the **huge euchromatic nucleus**, big **nucleolus** (ribosome assembly) and dense **Nissl** (RER). Cut the axon and the cell body swells with dispersed Nissl (**chromatolysis**; beyond) as it ramps up repair.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Axonal transport in disease (beyond lecture)',
          text: '**Retrograde** transport carries **rabies virus, tetanus toxin, HSV and poliovirus** from nerve endings to the cell body. Microtubule poisons (**vincristine**, taxanes) and neurofilament/transport defects cause **length-dependent peripheral neuropathy** (longest axons fail first: "stocking-glove").',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pns',
      title: 'Peripheral nerve and myelin',
      nodes: [
        { type: 'svg', title: 'Peripheral nerve layers', svg: nerveSvg },
        { type: 'svg', title: 'Schwann cells vs oligodendrocytes', svg: myelinSvg },
        {
          type: 'p',
          text: '**Schwann cells** wrap their bodies around an axon many times, squeezing the cytoplasm out and leaving **layer upon layer of lipid-rich membrane**: that is **myelin**, which speeds conduction. The gaps between neighboring Schwann cells are the **nodes of Ranvier**. Not all Schwann cells make myelin: **unmyelinated** fibers sit in troughs of a shared Schwann cell, common in **autonomic** nerves where speed matters less.',
        },
        { type: 'slide', n: 14, caption: 'Myelinated axon on EM: Schwann cell cytoplasm (red arrow), axolemma (blue arrow), myelin between them; inside the axon, microtubules (small blue arrow) and neurofilaments (small red arrow).', identify: ['Schwann cell cytoplasm', 'Myelin', 'Axon membrane', 'Microtubule', 'Neurofilament'] },
        { type: 'slide', n: 19, caption: 'Silver-stained nerve cross section: epineurium, perineurium around fascicles, endoneurium, axons and myelin.', identify: ['Epineurium', 'Perineurium', 'Fascicle', 'Axon', 'Myelin', 'Endoneurium'] },
        { type: 'slide', n: 22, caption: 'Teased myelinated nerve: myelin sheaths with nodes of Ranvier between them.', identify: ['Myelin sheath', 'Node of Ranvier'] },
        { type: 'slide', n: 24, caption: 'EM of a nerve in which most axons are unmyelinated, typical of autonomic nerves.', identify: ['Unmyelinated axons in Schwann cell troughs'] },
        { type: 'slide', n: 26, caption: 'Nerve fascicles surrounded by perineurium; epineurium surrounds the whole nerve.', identify: ['Epineurium', 'Perineurium'] },
        { type: 'slide', n: 27, caption: 'Trichrome: wispy endoneurium carries capillaries among the nerve fibers.', identify: ['Perineurium', 'Endoneurium', 'Blood vessels'] },
        { type: 'slide', n: 29, caption: 'Osmium stains myelin black: most fibers in this fascicle are myelinated; perineurium is red.', identify: ['Myelinated fibers (black rings)', 'Perineurium'] },
        {
          type: 'list',
          title: 'Recognizing peripheral nerve on H&E',
          items: [
            'Longitudinally cut nerve is **wavy**; nuclei within a bundle belong to **Schwann cells and capillary endothelium**.',
            'Myelin appears as pale, frothy rings (lipid dissolved by processing) around a central axon; easy to see on a good H&E.',
            '**Schmidt-Lanterman clefts** (zipper-like pattern of trapped Schwann cytoplasm) can be ignored.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Demyelination by location (beyond lecture)',
          text: '**Guillain-Barré** and Charcot-Marie-Tooth (PMP22) attack **Schwann cell** (PNS) myelin; **multiple sclerosis**, PML (JC virus kills **oligodendrocytes**) and leukodystrophies attack **CNS** myelin. PNS axons can **regenerate** (~1 mm/day) along the Schwann cell **basal lamina** tube; CNS axons largely cannot.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'glia',
      title: 'CNS cells: neurons and glia',
      nodes: [
        {
          type: 'table',
          head: ['Cell', 'Job', 'Recognition'],
          rows: [
            ['**Neurons**', 'Signaling; cell bodies in **gray matter** (and ganglia)', 'Large cell, big pale nucleus, nucleolus, Nissl'],
            ['**Astrocytes**', '**End-feet** on capillaries (blood-brain barrier support), K⁺ and glutamate buffering, scarring (gliosis), **glymphatic** channels', 'Star-shaped processes on silver or **GFAP** stain; on H&E only **big, pale nuclei** (often near vessels)'],
            ['**Oligodendrocytes**', '**Myelinate CNS axons** (each process wraps a different axon)', '**Small, dark round nucleus** with a **pale halo**; often next to neurons (satellites) and in rows in white matter'],
            ['**Ependyma**', 'Ciliated cuboidal lining of **ventricles and central canal**; modified as **choroid plexus** epithelium', 'Microvilli, cilia, desmosomes, gap junctions'],
            ['**Microglia**', 'Resident **macrophages** (CNS immune defense)', 'Rarely seen without special stains; rod-shaped nuclei, branched when stained'],
            ['Schwann cells, satellite cells (PNS)', 'PNS myelin; support ganglion neurons', 'Nuclei along nerves; small cells ringing DRG neurons'],
          ],
        },
        { type: 'slide', n: 47, caption: 'GFAP (glial fibrillary acidic protein) immunostain lights up astrocytes and their star-shaped processes.', identify: ['Astrocyte cell bodies', 'Processes'] },
        { type: 'slide', n: 51, caption: 'The glymphatic system: astrocyte end-feet (aquaporin-4) form channels that move fluid from periarterial to perivenous spaces, clearing solutes such as β-amyloid.', identify: ['Periarterial space', 'Astrocyte end-feet (AQP4)', 'Perivenous efflux'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the brain needs a "glymphatic" system',
          text: 'The CNS has **no endothelium-lined lymphatic vessels** in its parenchyma. Instead, CSF enters along the spaces around **arteries**, flows through brain tissue via **astrocyte end-foot channels** (aquaporin-4), and leaves along the spaces around **veins**, carrying metabolic waste. Flow is reported to increase greatly during **sleep**, one proposed reason we need it (and a link to amyloid clearance).',
        },
        { type: 'slide', n: 54, caption: 'Oligodendroglia on H&E: dark round nuclei with a rim of pale cytoplasm, next to a neuron in gray matter (left) and in white matter (right).', identify: ['Oligodendrocyte nucleus with halo', 'Neuron', 'White matter'] },
        { type: 'slide', n: 58, caption: 'Ependyma: cuboidal cells lining the ventricles and central canal.', identify: ['Ependymal cells', 'Ventricular lumen'] },
        { type: 'slide', n: 60, caption: 'Choroid plexus: ependyma wrapped around fenestrated capillaries, arborizing like a tree; it makes CSF.', identify: ['Choroid epithelium (cuboidal)', 'Fenestrated capillaries', 'Fronds'] },
        { type: 'slide', n: 65, caption: 'Microglia require special stains to see: small branched cells.', identify: ['Microglial processes'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where CNS cells come from',
          items: [
            'Slide 58 says other CNS cells "derive from ependyma and migrate outward." More precisely, neurons, astrocytes, oligodendrocytes and ependyma all arise from the **neuroepithelium** (ventricular zone) of the neural tube; ependyma is what remains lining the ventricles.',
            'Slide 65 says microglia "wander in from the bloodstream (they\'re monocytes)." Most microglia descend from **yolk-sac macrophage progenitors** that colonize the brain **before birth** and then **self-renew**; blood monocytes contribute mainly when the barrier is damaged. Boards phrase it as "**mesoderm**-derived CNS macrophages," so the take-home (macrophage lineage, not neuroectoderm) still holds.',
            '**Neural crest** gives rise to Schwann cells, satellite cells, DRG and autonomic ganglion neurons, and the pia/arachnoid in part (beyond).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 64, caption: 'Virchow-Robin (perivascular) space around a vessel entering gray matter; dilated on the left. It is a common route for infection.', identify: ['Perivascular (Virchow-Robin) space', 'Vessel'] },
      ],
    },
    {
      id: 'regions',
      title: 'Gray matter, white matter, cortex and spinal cord',
      nodes: [
        {
          type: 'list',
          items: [
            '**Gray matter** contains **neuron cell bodies** in **neuropil** (tangle of processes and glia). **White matter** has **no neuron cell bodies** (myelinated tracts and glia).',
            '**Neocortex** has **6 neuronal layers**; the older **archicortex** (hippocampus) and **paleocortex** (olfactory) have **3**.',
            '**Cerebellar cortex**: outer **molecular layer** (few cells), middle row of large **Purkinje cells** (the **only output** of the cerebellar cortex), inner **granular layer** (packed tiny neurons). Deep white matter contains nuclei (e.g., dentate).',
            '**Spinal cord**: **H-shaped gray matter** inside, white matter outside; **anterior horn cells** are large motor neurons sending axons to skeletal muscle.',
          ],
        },
        { type: 'slide', n: 67, caption: 'Neocortex has six layers: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.', identify: ['I molecular', 'II external granular', 'III external pyramidal', 'IV internal granular', 'V internal pyramidal', 'VI multiform'] },
        { type: 'slide', n: 68, caption: 'Cerebellar cortex: molecular layer, Purkinje cell bodies with dendrites spreading into the molecular layer, granule cell layer.', identify: ['Molecular layer', 'Purkinje cell bodies and dendrites', 'Granule cell layer'] },
        { type: 'slide', n: 70, caption: 'Spinal cord stained with Luxol fast blue: white matter (myelin) blue, H-shaped gray matter pink; surrounded by spinal nerves and dura.', identify: ['Gray matter (H)', 'White matter', 'Spinal nerve roots', 'Dura'] },
        { type: 'slide', n: 71, caption: 'Anterior horn cells (large multipolar motor neurons) shown by metachromasia.', identify: ['Anterior horn cell bodies', 'Nissl'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Cortex layers',
          text: 'Neocortex **I–VI**: "**M**y **E**ager **E**ditor **I**s **I**n **M**adrid" (Molecular, External granular, External pyramidal, Internal granular, Internal pyramidal, Multiform; beyond). Layer **IV** receives thalamic input (thick in sensory cortex); layer **V** holds the big pyramidal (Betz) output cells (thick in motor cortex).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ganglia',
      title: 'Ganglia and meninges',
      nodes: [
        { type: 'slide', n: 45, caption: 'Peripheral neuron cell bodies: sympathetic trunk (eccentric nuclei, brown lipofuscin), myenteric plexus (between muscle layers), dorsal root ganglion (large round neurons with central nuclei).', identify: ['Sympathetic ganglion neurons', 'Myenteric (Auerbach) plexus', 'Dorsal root ganglion neurons'] },
        { type: 'slide', n: 72, caption: 'Dorsal root ganglion: large sensory neuron cell bodies (pseudounipolar; one process runs from the toe to the brainstem).', identify: ['Neuron cell bodies', 'Nucleolus', 'Satellite cells'] },
        {
          type: 'table',
          title: 'DRG vs autonomic (sympathetic) ganglion (beyond detail)',
          head: ['', 'Dorsal root ganglion', 'Sympathetic ganglion'],
          rows: [
            ['Neuron shape', '**Pseudounipolar**, large, round', '**Multipolar**, smaller'],
            ['Nucleus', '**Central**', 'Often **eccentric**'],
            ['Satellite cells', '**Complete ring**', 'Incomplete'],
            ['Synapses inside', '**None** (no synapses in DRG)', 'Yes (preganglionic → postganglionic)'],
            ['Look', 'Clusters of big neurons separated by fiber bundles', 'Looks like a nerve with **scattered ganglion cells**'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where neuron cell bodies live',
          text: 'Slide 10 says nerve cell bodies are "all in the central nervous system and autonomic ganglia." Add the **sensory ganglia**: dorsal root ganglia and cranial nerve ganglia (e.g., trigeminal) hold the cell bodies of primary sensory neurons, as this lecture\'s own DRG slides show. The **enteric** plexuses (myenteric, submucosal) also contain neuron cell bodies.',
          beyondLecture: true,
        },
        { type: 'slide', n: 76, caption: 'Pia mater: a single layer of flat cells on the brain surface (the separation is an artifact).', identify: ['Pia mater', 'Separation artifact'] },
        { type: 'slide', n: 78, caption: 'Dura around a mouse spinal cord (trichrome): dense collagen stains blue; arachnoid (A) lies between it and the cord.', identify: ['Dura mater (DM)', 'Arachnoid (A)', 'White matter (WM)'] },
        {
          type: 'table',
          title: 'Meninges',
          head: ['Layer', 'Histology', 'Notes'],
          rows: [
            ['**Dura**', 'Big, tough, **dense collagenous** layer', 'Outermost; epidural/subdural spaces (beyond)'],
            ['**Arachnoid**', 'Spiderweb-like cells and trabeculae', '**Arachnoid granulations** (little whorls) **reabsorb CSF** into venous sinuses; subarachnoid space holds CSF'],
            ['**Pia**', '**Single layer of flat cells** on the brain surface', 'Follows vessels inward (Virchow-Robin spaces)'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Nissl substance is composed of:',
      choices: [
        { text: 'Neurofilaments', why: 'Cytoskeleton.' },
        { text: 'Rough ER and free ribosomes', why: 'Correct.' },
        { text: 'Lipofuscin', why: 'Wear-and-tear pigment.' },
        { text: 'Synaptic vesicles', why: 'In terminals.' },
        { text: 'Myelin', why: 'Schwann/oligodendrocyte membrane.' },
      ],
      answer: 1,
      explanation: 'Stains with basic (metachromatic) dyes.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Nissl substance is found in the perikaryon and dendrites but is absent from:',
      choices: [
        { text: 'The nucleolus', why: 'Different structure.' },
        { text: 'The axon hillock and axon', why: 'Correct.' },
        { text: 'Dendritic branches', why: 'Present.' },
        { text: 'The soma', why: 'Present.' },
        { text: 'Anterior horn cells', why: 'Abundant.' },
      ],
      answer: 1,
      explanation: 'A classic way to identify the axon.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which connective tissue layer surrounds each nerve fascicle and forms a diffusion barrier?',
      choices: [
        { text: 'Epineurium', why: 'Whole nerve.' },
        { text: 'Perineurium', why: 'Correct.' },
        { text: 'Endoneurium', why: 'Individual fibers.' },
        { text: 'Dura', why: 'CNS.' },
        { text: 'Pia', why: 'CNS surface.' },
      ],
      answer: 1,
      explanation: 'Flattened cells with tight junctions.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Capillaries among individual nerve fibers run in the:',
      choices: [
        { text: 'Epineurium', why: 'Larger vessels.' },
        { text: 'Perineurium', why: 'Around fascicles.' },
        { text: 'Endoneurium', why: 'Correct.' },
        { text: 'Myelin', why: 'No.' },
        { text: 'Axoplasm', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Wispy loose CT.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which cell forms myelin around many different axons in the CNS?',
      choices: [
        { text: 'Schwann cell', why: 'PNS; one internode.' },
        { text: 'Astrocyte', why: 'Support, end-feet.' },
        { text: 'Oligodendrocyte', why: 'Correct.' },
        { text: 'Microglia', why: 'Macrophages.' },
        { text: 'Ependymal cell', why: 'Lining.' },
      ],
      answer: 2,
      explanation: 'Each process myelinates a different axon.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which stain specifically highlights astrocytes?',
      choices: [
        { text: 'Osmium', why: 'Myelin.' },
        { text: 'Luxol fast blue', why: 'Myelin.' },
        { text: 'GFAP immunostain', why: 'Correct.' },
        { text: 'Trichrome', why: 'Collagen.' },
        { text: 'Glycophorin', why: 'Erythroid.' },
      ],
      answer: 2,
      explanation: 'Glial fibrillary acidic protein (intermediate filament).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Microtubules in an axon primarily serve to:',
      choices: [
        { text: 'Maintain axon diameter', why: 'Neurofilaments.' },
        { text: 'Act as tracks for axoplasmic transport', why: 'Correct.' },
        { text: 'Form myelin', why: 'No.' },
        { text: 'Synthesize protein', why: 'No ribosomes.' },
        { text: 'Store neurotransmitter', why: 'Vesicles.' },
      ],
      answer: 1,
      explanation: 'Made mostly of tubulin.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Where is unmyelinated nerve especially common?',
      choices: [
        { text: 'Motor nerves to limb muscles', why: 'Myelinated.' },
        { text: 'Autonomic nerves', why: 'Correct.' },
        { text: 'Optic nerve', why: 'Myelinated (CNS).' },
        { text: 'Corticospinal tract', why: 'Myelinated.' },
        { text: 'Dorsal columns', why: 'Myelinated.' },
      ],
      answer: 1,
      explanation: 'Speed less critical.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The choroid plexus is made of:',
      choices: [
        { text: 'Astrocytes around continuous capillaries', why: 'No.' },
        { text: 'Ependymal epithelium wrapped around fenestrated capillaries', why: 'Correct.' },
        { text: 'Arachnoid cells', why: 'Granulations.' },
        { text: 'Pia only', why: 'No.' },
        { text: 'Oligodendrocytes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Produces CSF.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The output neurons of the cerebellar cortex are:',
      choices: [
        { text: 'Granule cells', why: 'Input relay.' },
        { text: 'Purkinje cells', why: 'Correct.' },
        { text: 'Betz cells', why: 'Motor cortex.' },
        { text: 'Anterior horn cells', why: 'Spinal cord.' },
        { text: 'Pyramidal cells of layer III', why: 'Cerebrum.' },
      ],
      answer: 1,
      explanation: 'Between molecular and granular layers.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'How many layers does the neocortex have?',
      choices: [
        { text: '2', why: 'No.' },
        { text: '3', why: 'Archicortex/paleocortex.' },
        { text: '4', why: 'No.' },
        { text: '6', why: 'Correct.' },
        { text: '10', why: 'No.' },
      ],
      answer: 3,
      explanation: 'Molecular → multiform.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Arachnoid granulations function to:',
      choices: [
        { text: 'Produce CSF', why: 'Choroid plexus.' },
        { text: 'Reabsorb CSF into the venous system', why: 'Correct.' },
        { text: 'Form the blood-brain barrier', why: 'Endothelium/astrocytes.' },
        { text: 'Myelinate axons', why: 'No.' },
        { text: 'Anchor the spinal cord', why: 'Denticulate ligaments (pia).' },
      ],
      answer: 1,
      explanation: 'Into dural venous sinuses.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'On a biopsy slide you see clusters of very large round neurons with central nuclei and prominent nucleoli, each ringed completely by small cells, separated by bundles of nerve fibers. No synapses are found among them. What is the tissue?',
      choices: [
        { text: 'Sympathetic ganglion', why: 'Multipolar neurons, eccentric nuclei, synapses present.' },
        { text: 'Dorsal root ganglion', why: 'Correct.' },
        { text: 'Cerebellar cortex', why: 'Layers.' },
        { text: 'Anterior horn', why: 'Within CNS gray matter.' },
        { text: 'Myenteric plexus', why: 'Between muscle layers.' },
      ],
      answer: 1,
      explanation: 'Pseudounipolar sensory neurons with satellite cells.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 4-year-old has a rapidly progressive flaccid paralysis after a febrile illness. Autopsy shows loss of large neurons in the anterior horns of the spinal cord. Which cells were lost?',
      choices: [
        { text: 'Lower motor neurons (anterior horn cells)', why: 'Correct. Poliomyelitis pattern.' },
        { text: 'Purkinje cells', why: 'Cerebellum.' },
        { text: 'Dorsal root ganglion neurons', why: 'Sensory.' },
        { text: 'Oligodendrocytes', why: 'Demyelination.' },
        { text: 'Ependymal cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Poliovirus reaches them via retrograde transport/viremia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 52-year-old man\'s median nerve is cut at the wrist and repaired. Recovery of sensation progresses distally over months. Which structure most enables PNS axons to regenerate, unlike CNS axons?',
      choices: [
        { text: 'Oligodendrocyte myelin', why: 'CNS; inhibits regrowth.' },
        { text: 'Schwann cells and their basal lamina tubes', why: 'Correct.' },
        { text: 'Astrocyte scar', why: 'Inhibits regrowth (CNS).' },
        { text: 'Microglia', why: 'No.' },
        { text: 'Dura', why: 'No.' },
      ],
      answer: 1,
      explanation: '~1 mm/day along bands of Büngner.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old woman has optic neuritis and, a year later, leg weakness. MRI shows periventricular white-matter plaques. Which cell is the main target of the disease?',
      choices: [
        { text: 'Schwann cell', why: 'PNS (Guillain-Barré).' },
        { text: 'Oligodendrocyte (CNS myelin)', why: 'Correct. Multiple sclerosis.' },
        { text: 'Astrocyte only', why: 'Gliosis follows.' },
        { text: 'Anterior horn cell', why: 'ALS, polio.' },
        { text: 'Ependyma', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Optic nerve is CNS tissue myelinated by oligodendrocytes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'An HIV patient with CD4 count 30 develops progressive multifocal neurologic deficits; MRI shows nonenhancing white-matter lesions. Brain biopsy shows enlarged nuclei with viral inclusions in which glial cells?',
      choices: [
        { text: 'Oligodendrocytes (JC virus)', why: 'Correct. PML.' },
        { text: 'Purkinje cells (HSV)', why: 'No.' },
        { text: 'Ependymal cells (CMV only)', why: 'CMV ventriculitis is different.' },
        { text: 'Microglia (HIV)', why: 'HIV encephalitis forms microglial nodules.' },
        { text: 'Schwann cells', why: 'PNS.' },
      ],
      answer: 0,
      explanation: 'Loss of oligodendrocytes → demyelination.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A patient with bacterial meningitis develops cerebritis as organisms travel from the subarachnoid space into the brain along penetrating vessels. Which anatomic route did they use?',
      choices: [
        { text: 'Virchow-Robin (perivascular) spaces', why: 'Correct.' },
        { text: 'Arachnoid granulations', why: 'CSF outflow.' },
        { text: 'Choroid plexus', why: 'CSF production.' },
        { text: 'Epineurium', why: 'PNS.' },
        { text: 'Central canal', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The lecture\'s "usual invasion route for nasty bugs."',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 68-year-old receiving vincristine develops numbness and tingling in both feet that slowly spreads to the hands. Which cellular structure is disrupted, and why do the feet go first?',
      choices: [
        { text: 'Microtubules for axoplasmic transport; the longest axons fail first', why: 'Correct.' },
        { text: 'Myelin of the spinal cord', why: 'No.' },
        { text: 'Nissl substance in DRG', why: 'Not the target.' },
        { text: 'Perineurial barrier', why: 'No.' },
        { text: 'Neurofilaments only in the brain', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Length-dependent "stocking-glove" neuropathy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'An older adult with chronically poor sleep is found to have accumulated β-amyloid. Which CNS clearance mechanism, most active during sleep, depends on astrocyte end-feet?',
      choices: [
        { text: 'The glymphatic system', why: 'Correct.' },
        { text: 'Choroid plexus secretion', why: 'Makes CSF.' },
        { text: 'Meningeal lymphatic capillaries in the parenchyma', why: 'Brain parenchyma lacks them.' },
        { text: 'Microglial migration to lymph nodes', why: 'No.' },
        { text: 'Axonal transport', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Periarterial → perivenous flow via aquaporin-4.',
      omm: false,
    },
  ],
}
