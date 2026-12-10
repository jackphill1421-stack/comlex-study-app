// Source: FMM1/Physiology.zip › Visceral (autonomic) nervous system overview (Wednesday 8-19 1pm).pptx — Gabor Legradi, MD (23 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const chainSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-neuron chains. Sympathetic (thoracolumbar, T1 to L2 or L3 lateral horn): short preganglionic fiber releasing ACh onto nicotinic receptors in a paravertebral chain or prevertebral ganglion near the spinal cord, then a long postganglionic fiber releasing norepinephrine onto alpha or beta receptors; sweat glands get ACh onto muscarinic receptors; the adrenal medulla receives the preganglionic fiber directly and releases epinephrine 80 percent and norepinephrine 20 percent into blood. Parasympathetic (craniosacral: CN III, VII, IX, X and S2 to S4): long preganglionic fiber to a ganglion near or in the organ wall, ACh onto nicotinic, then a short postganglionic fiber releasing ACh onto muscarinic receptors. Somatic: one neuron, ACh onto nicotinic receptors in skeletal muscle">
<style>
.ch-t{fill:var(--ink);font-size:13px;font-weight:700}
.ch-s{fill:var(--muted);font-size:11px}
.ch-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="ch-t" x="340" y="18" text-anchor="middle">Two-neuron chains: where the ganglion sits decides fiber length</text>
<rect x="20" y="34" width="110" height="250" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ch-b" x="75" y="54" text-anchor="middle">CNS</text>
<text class="ch-b" x="600" y="54" text-anchor="middle">Target</text>
<text class="ch-b" x="30" y="84">Sympathetic</text>
<text class="ch-s" x="30" y="98">T1–L2/L3</text>
<text class="ch-s" x="30" y="110">lateral horn</text>
<circle cx="120" cy="92" r="6" fill="var(--c1)"/>
<line x1="120" y1="92" x2="200" y2="92" stroke="var(--c1)" stroke-width="2.5"/>
<circle cx="208" cy="92" r="10" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<text class="ch-s" x="160" y="84" text-anchor="middle">ACh → N</text>
<line x1="218" y1="92" x2="540" y2="92" stroke="var(--c1)" stroke-width="2.5" stroke-dasharray="7 4"/>
<text class="ch-s" x="380" y="84" text-anchor="middle">long postganglionic → NE → α/β</text>
<text class="ch-s" x="208" y="68" text-anchor="middle">chain/prevertebral ganglion (near cord)</text>
<rect x="545" y="78" width="120" height="28" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ch-s" x="605" y="96" text-anchor="middle">heart, vessels, gut</text>
<line x1="218" y1="96" x2="540" y2="140" stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="4 4"/>
<rect x="545" y="128" width="120" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ch-s" x="605" y="145" text-anchor="middle">sweat: ACh → M</text>
<line x1="120" y1="98" x2="300" y2="170" stroke="var(--c1)" stroke-width="2"/>
<ellipse cx="320" cy="174" rx="22" ry="14" fill="var(--fill4)" stroke="var(--c4)"/>
<text class="ch-s" x="320" y="198" text-anchor="middle">adrenal medulla</text>
<line x1="342" y1="174" x2="540" y2="174" stroke="var(--c4)" stroke-width="1.5"/>
<rect x="545" y="162" width="120" height="26" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ch-s" x="605" y="179" text-anchor="middle">blood: Epi 80, NE 20%</text>
<text class="ch-b" x="30" y="228">Parasymp.</text>
<text class="ch-s" x="30" y="242">CN III, VII,</text>
<text class="ch-s" x="30" y="254">IX, X; S2–S4</text>
<circle cx="120" cy="236" r="6" fill="var(--c3)"/>
<line x1="120" y1="236" x2="480" y2="236" stroke="var(--c3)" stroke-width="2.5"/>
<text class="ch-s" x="300" y="228" text-anchor="middle">long preganglionic → ACh → N</text>
<circle cx="490" cy="236" r="10" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<text class="ch-s" x="490" y="262" text-anchor="middle">ganglion in/near organ</text>
<line x1="500" y1="236" x2="540" y2="236" stroke="var(--c3)" stroke-width="2.5" stroke-dasharray="5 3"/>
<rect x="545" y="222" width="120" height="28" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ch-s" x="605" y="240" text-anchor="middle">short post → ACh → M</text>
<text class="ch-s" x="340" y="294" text-anchor="middle">solid = preganglionic (myelinated B fibers) · dashed = postganglionic (unmyelinated C fibers)</text>
</svg>`

export default {
  summary: [
    'The **visceral motor (autonomic) system** controls **cardiac muscle, smooth muscle and glands** to keep the internal milieu (pH, ions, osmolality, temperature, oxygenation) tightly regulated, working with the endocrine system. Simplified view: purely motor, involuntary, a **two-neuron chain** (preganglionic in the CNS releasing **ACh**; postganglionic/ganglion neuron in the PNS releasing **ACh or NE**, plus co-transmitters such as ATP and NPY).',
    '**Sympathetic (thoracolumbar):** preganglionic cell bodies in the **lateral horn of T1–L2/L3**; **short preganglionic** fibers to **paravertebral (chain)** or **prevertebral** ganglia near the aorta; **long postganglionic** fibers. The **superior cervical ganglion** supplies the head. The **adrenal medulla** is a "displaced sympathetic ganglion" (80% epinephrine, 20% NE). Effects are broad and amplified by circulating catecholamines.',
    '**Parasympathetic (craniosacral):** preganglionic neurons in brainstem nuclei (**CN III, VII, IX, X**) and **S2–S4**; **long preganglionic** fibers to ganglia in the head (ciliary, pterygopalatine, submandibular, otic) or **in the organ wall**; short postganglionic fibers. Restorative, energy-conserving, more localized. The **vagus** covers a huge territory.',
    '**Most viscera are dually innervated** with intrinsic activity that can be excited or inhibited, but **skin smooth muscle and glands and most blood vessels receive sympathetic innervation only**. Normally the sympathetic system gives continuous modulation; "fight or flight" is its extreme.',
    '**Enteric nervous system** (~100 million neurons): **myenteric** plexus (motility) and **submucosal** plexus (secretion, fluid balance) run reflexes (e.g., **peristaltic reflex**) fairly independently; **interstitial cells of Cajal** are the pacemakers. **Hirschsprung disease** = failed neural crest migration (**RET** mutations) → aganglionic megacolon.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'What the visceral motor system does',
      nodes: [
        {
          type: 'p',
          text: 'The nervous system is divided topographically (central vs peripheral), functionally (sensory, motor, integrative) and by its motor targets (**somatic** vs **visceral**). The **homeostatic process** keeps the **internal milieu** tightly regulated (pH, ion concentrations, osmotic balance, temperature, oxygenation) by adjusting **organ system functions** over a wider range: cardiovascular, respiratory, digestive, urinary and reproductive.',
        },
        {
          type: 'p',
          text: 'Langley\'s early-20th-century "autonomic nervous system" was defined as purely motor. The modern view (Blessing) treats it as a collection of afferent and efferent neurons linking the CNS with visceral effectors, with hierarchical control and close ties to the endocrine system. This lecture uses the simplified motor view.',
        },
        { type: 'slide', n: 8, caption: 'Somatic vs visceral motor outflow.', identify: ['Somatic: one motor neuron to skeletal muscle (excitatory only)', 'Visceral: preganglionic + ganglion neuron (excitatory or inhibitory)', 'Adrenal medulla: driven directly by preganglionic neurons'] },
        {
          type: 'table',
          head: ['Feature', 'Somatic motor', 'Visceral motor'],
          rows: [
            ['Neurons to target', '**One** (motor neuron)', '**Two** (preganglionic + ganglion neuron)'],
            ['Targets', 'Skeletal muscle (motor units)', '**Cardiac muscle, smooth muscle, glands**'],
            ['Effect on target', '**Excitatory only**', '**Excitatory or inhibitory**'],
            ['Control', 'Voluntary', 'Involuntary'],
            ['Junction', 'Neuromuscular junction (end plate)', 'Neuroeffector junction (varicosities)'],
          ],
        },
      ],
    },
    {
      id: 'divisions',
      title: 'Sympathetic and parasympathetic divisions',
      nodes: [
        { type: 'svg', title: 'Two-neuron chains compared', svg: chainSvg },
        {
          type: 'table',
          head: ['Feature', 'Sympathetic', 'Parasympathetic'],
          rows: [
            ['CNS origin', '**Thoracolumbar**: lateral horn (intermediolateral cell column) **T1–L2/L3**', '**Craniosacral**: brainstem nuclei of **CN III, VII, IX, X**; **S2–S4**'],
            ['Ganglia', '**Paravertebral** (sympathetic chain) and **prevertebral** (celiac, superior and inferior mesenteric, near the aorta)', 'Head ganglia (ciliary, pterygopalatine, submandibular, otic) or **intramural** (in the organ wall)'],
            ['Preganglionic fiber', '**Short**', '**Long**'],
            ['Postganglionic fiber', '**Long**', '**Short**'],
            ['Ganglionic transmitter/receptor', 'ACh → nicotinic', 'ACh → nicotinic'],
            ['Target transmitter/receptor', '**NE → α, β** (co-release ATP, NPY); sweat glands **ACh → M**', '**ACh → muscarinic**'],
            ['Scope of response', '**Broad**, amplified by adrenal catecholamines', '**Localized**'],
            ['Overall role', 'Continuous modulation; mobilize for stress ("fight or flight")', 'Restorative: conserve energy, build stores ("rest and digest")'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Summary of sympathetic and parasympathetic divisions.', identify: ['Thoracolumbar outflow', 'Craniosacral outflow', 'Dual innervation of viscera', 'Sympathetic-only skin and vessels'] },
        { type: 'slide', n: 11, caption: 'Sympathetic division: lateral horn T1–L3, chain and prevertebral ganglia, adrenal medulla.', identify: ['Lateral horn', 'White and gray rami', 'Sympathetic chain', 'Prevertebral ganglion', 'Superior cervical ganglion'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How a preganglionic sympathetic fiber reaches its ganglion (beyond lecture)',
          items: [
            'Leaves the cord in the **ventral root** → spinal nerve → **white ramus communicans** (myelinated; only T1–L2) → sympathetic chain.',
            'Then it either **synapses at that level**, **ascends or descends** in the chain to synapse at another level, or **passes through** as a **splanchnic nerve** to a prevertebral ganglion (greater T5–T9, lesser T10–T11, least T12, lumbar L1–L2).',
            'Postganglionic fibers rejoin spinal nerves via **gray rami** (unmyelinated; every level) to reach skin vessels, sweat glands and arrector pili.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 15, caption: 'Parasympathetic preganglionic neurons: CN III, VII, IX, X nuclei and S2–S4.', identify: ['CN III (ciliary ganglion)', 'CN VII and IX (head ganglia)', 'CN X (vagus)', 'S2–S4 pelvic splanchnic nerves'] },
        {
          type: 'table',
          title: 'Parasympathetic pathways (beyond lecture detail)',
          head: ['Nerve', 'Ganglion', 'Target'],
          rows: [
            ['**CN III** (Edinger-Westphal)', 'Ciliary', 'Pupillary sphincter (miosis), ciliary muscle (accommodation)'],
            ['**CN VII** (superior salivatory)', 'Pterygopalatine; submandibular', 'Lacrimal, nasal glands; submandibular and sublingual glands'],
            ['**CN IX** (inferior salivatory)', 'Otic', 'Parotid gland'],
            ['**CN X** (dorsal motor nucleus, nucleus ambiguus)', 'Intramural', 'Heart, lungs, GI tract to the **proximal ⅔ of the transverse colon**'],
            ['**Pelvic splanchnics S2–S4**', 'Intramural/pelvic', '**Distal ⅓ transverse colon to rectum**, bladder, erectile tissue ("**point**": parasympathetic erection)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Where dual innervation stops',
          items: [
            '**Sympathetic only:** most **blood vessels**, **sweat glands**, **arrector pili**, and the **adrenal medulla**. So vascular tone is changed mainly by turning sympathetic output **up or down**.',
            'In dually innervated organs the effects are usually **opposing** (heart rate, pupil size, gut motility) but sometimes **complementary** (salivary glands: both stimulate secretion; male sexual function: "**point** (parasympathetic) and **shoot** (sympathetic)").',
          ],
        },
        {
          type: 'table',
          title: 'Organ effects to know (beyond lecture)',
          head: ['Organ', 'Sympathetic', 'Parasympathetic'],
          rows: [
            ['Pupil', 'Dilation (α1, radial muscle)', 'Constriction (M3, sphincter)'],
            ['Heart', '↑ rate, contractility, conduction (β1)', '↓ rate and AV conduction (M2)'],
            ['Bronchioles', 'Dilation (β2)', 'Constriction and secretion (M3)'],
            ['GI wall / sphincters', '↓ motility (α2, β2) / contract sphincters (α1)', '↑ motility and secretion / relax sphincters (M3)'],
            ['Bladder', 'Relax detrusor (β2/β3), contract internal sphincter (α1)', 'Contract detrusor, relax sphincter (M3): voiding'],
            ['Liver / fat', 'Glycogenolysis, gluconeogenesis (β2, α1); lipolysis (β1, β3)', '–'],
            ['Kidney', 'Renin release (β1)', '–'],
            ['Male sex organs', 'Emission/ejaculation (α1)', 'Erection (NO via M3)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'enteric',
      title: 'The enteric nervous system',
      nodes: [
        {
          type: 'p',
          text: 'The **enteric** division is the most autonomous part of the ANS: about **100 million neurons** in the GI wall form networks that run reflexes relatively independently of parasympathetic or sympathetic input. It contains **excitatory and inhibitory motor neurons** (functionally parasympathetic postganglionic cells), **interneurons**, and **sensory neurons** with mechanoreceptors.',
        },
        { type: 'slide', n: 18, caption: 'Enteric nervous system: peristaltic reflex, interstitial cells of Cajal and Hirschsprung disease.', identify: ['Myenteric plexus', 'Submucosal plexus', 'Interstitial cells of Cajal', 'Aganglionic segment'] },
        {
          type: 'table',
          head: ['Component', 'Function'],
          rows: [
            ['**Myenteric (Auerbach) plexus**', 'Between longitudinal and circular muscle: **motility**'],
            ['**Submucosal (Meissner) plexus**', '**Secretion** and body fluid homeostasis (and local blood flow)'],
            ['**Interstitial cells of Cajal**', 'Smooth-muscle-like **pacemakers** generating slow waves'],
            ['**Peristaltic reflex**', 'Distension → contraction **above** (oral) and relaxation **below** (anal) the bolus → propels contents distally'],
            ['Modulation', 'Afferent input and **enteroendocrine** cells; serotonin is a major modulator'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Hirschsprung disease (congenital megacolon)',
          text: '**Neural crest** precursors fail to migrate the full length of the gut, so the distal colon (always including the **rectum**) lacks myenteric and submucosal ganglia. Without inhibitory neurons the segment stays **tonically contracted** → functional obstruction, **delayed meconium passage (>48 h)**, distension, an **empty rectal vault** with explosive stool on digital exam ("squirt sign"). Diagnosis: **rectal suction biopsy** (no ganglion cells). Associations: **RET** (the GDNF receptor) mutations, **Down syndrome**.',
        },
      ],
    },
    {
      id: 'coding',
      title: 'Chemical coding and receptors',
      nodes: [
        { type: 'slide', n: 20, caption: 'Efferent arm: chemical coding of sympathetic and parasympathetic pathways.', identify: ['Preganglionic ACh → N (both divisions)', 'Sympathetic postganglionic NA (+ATP, NPY) → α/β', 'Parasympathetic postganglionic ACh → M'] },
        {
          type: 'table',
          title: 'Receptors at the target (lecture summary)',
          head: ['Receptor', 'G protein', 'Signal'],
          rows: [
            ['**α1**', 'Gq', '→ PLC (IP₃/DAG, Ca²⁺)'],
            ['**α2**', 'Gi', 'Autoreceptor or heteroreceptor; ↓ cAMP (inhibits further release)'],
            ['**β1**', 'Gs', '↑ cAMP'],
            ['**β2**', 'Gs', '↑ cAMP'],
            ['**M2** (beyond)', 'Gi', '↓ cAMP, opens K⁺ channels (heart)'],
            ['**M1, M3** (beyond)', 'Gq', 'PLC → Ca²⁺'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Review: organization of the autonomic nervous system.', identify: ['Origin of preganglionic neurons', 'Ganglion location', 'Fiber lengths', 'Transmitters and receptors'] },
      ],
    },
    {
      id: 'omm',
      title: 'OPP integration: viscerosomatic reflexes and treatment',
      nodes: [
        {
          type: 'p',
          text: 'Because each organ\'s **sympathetic preganglionic neurons sit at specific spinal levels**, visceral afferents entering those same levels can facilitate the segment and produce **somatic findings** (paraspinal tissue texture change, tenderness, rib/vertebral restriction): a **viscerosomatic reflex**. Knowing the levels lets you read organ dysfunction from the back and choose where to treat.',
        },
        {
          type: 'table',
          title: 'Sympathetic (viscerosomatic) levels: high-yield for COMLEX',
          head: ['Organ', 'Sympathetic level'],
          rows: [
            ['Head and neck', 'T1–T4'],
            ['Heart', '**T1–T5** (often left)'],
            ['Lungs/bronchi', '**T2–T7**'],
            ['Upper GI: esophagus (distal), stomach, duodenum, **liver, gallbladder, pancreas, spleen**', '**T5–T9** (greater splanchnic)'],
            ['Middle GI: jejunum, ileum, ascending and proximal ⅔ transverse colon, appendix', '**T10–T11** (lesser splanchnic)'],
            ['Lower GI: distal ⅓ transverse, descending, sigmoid colon, rectum', '**T12–L2**'],
            ['Kidneys, upper ureters, gonads', '**T10–T11**'],
            ['Adrenal medulla', 'T10'],
            ['Bladder, uterus/cervix, prostate, lower ureter', '**T10–L2** (T11–L2 commonly cited)'],
            ['Upper extremity / lower extremity', 'T2–T8 / T11–L2'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Treating the autonomics',
          items: [
            '**Sympathetics:** **rib raising** (thoracic chain ganglia lie on the rib heads), **paraspinal inhibition**, **celiac/superior/inferior mesenteric ganglion release** (prevertebral ganglia), and treating somatic dysfunction at the matching levels. Goal: normalize, not abolish, sympathetic tone.',
            '**Parasympathetics (vagus):** **suboccipital release**, **OA/C1–C2** and occipitomastoid (jugular foramen) techniques, **condylar decompression** in infants.',
            '**Parasympathetics (sacral S2–S4):** **sacral rocking/inhibition**, sacral and pelvic diaphragm techniques.',
            '**Chapman reflexes**: anterior and posterior gangliform points (e.g., **appendix at the tip of the right 12th rib**) reflect visceral dysfunction.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Sympathetic preganglionic neurons are located in the:',
      choices: [
        { text: 'Anterior horn of C1–C8', why: 'Somatic motor neurons.' },
        { text: 'Lateral horn of T1–L2/L3', why: 'Correct.' },
        { text: 'Brainstem nuclei of CN III, VII, IX, X', why: 'Parasympathetic.' },
        { text: 'S2–S4 spinal segments', why: 'Parasympathetic.' },
        { text: 'Dorsal root ganglia', why: 'Sensory.' },
      ],
      answer: 1,
      explanation: 'Thoracolumbar outflow: intermediolateral cell column.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Compared with the parasympathetic division, the sympathetic division typically has:',
      choices: [
        { text: 'Long preganglionic and short postganglionic fibers', why: 'That is parasympathetic.' },
        { text: 'Short preganglionic and long postganglionic fibers', why: 'Correct.' },
        { text: 'Ganglia in the organ wall', why: 'Parasympathetic.' },
        { text: 'Only muscarinic receptors at targets', why: 'Mostly adrenergic.' },
        { text: 'No ganglia', why: 'Chain and prevertebral ganglia.' },
      ],
      answer: 1,
      explanation: 'Sympathetic ganglia lie near the cord (chain) or aorta (prevertebral).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structures receive sympathetic but not parasympathetic innervation?',
      choices: [
        { text: 'Heart and lungs', why: 'Dual.' },
        { text: 'Sweat glands, arrector pili and most blood vessels', why: 'Correct.' },
        { text: 'Stomach', why: 'Dual.' },
        { text: 'Bladder', why: 'Dual.' },
        { text: 'Iris', why: 'Dual.' },
      ],
      answer: 1,
      explanation: 'Skin smooth muscle/glands and most vessels: sympathetic only.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The adrenal medulla is innervated directly by:',
      choices: [
        { text: 'Postganglionic sympathetic fibers', why: 'It IS the postganglionic equivalent.' },
        { text: 'Preganglionic sympathetic fibers', why: 'Correct.' },
        { text: 'The vagus nerve', why: 'Not its controller.' },
        { text: 'Pelvic splanchnic nerves', why: 'Parasympathetic.' },
        { text: 'ACTH', why: 'Hormone for the cortex.' },
      ],
      answer: 1,
      explanation: '"Displaced sympathetic ganglion": preganglionic ACh → nicotinic → epinephrine/NE into blood.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which cranial nerve carries most of the body\'s parasympathetic outflow to thoracic and abdominal viscera?',
      choices: [
        { text: 'CN III', why: 'Eye.' },
        { text: 'CN VII', why: 'Lacrimal, salivary glands.' },
        { text: 'CN IX', why: 'Parotid.' },
        { text: 'CN X', why: 'Correct.' },
        { text: 'CN XI', why: 'No parasympathetic fibers.' },
      ],
      answer: 3,
      explanation: 'The vagus covers heart, lungs and gut to the proximal ⅔ of the transverse colon.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The superior cervical ganglion supplies postganglionic sympathetic fibers to the:',
      choices: [
        { text: 'Heart only', why: 'Cervical cardiac branches exist, but its key target is the head.' },
        { text: 'Head (pupil dilator, facial sweat glands, eyelid smooth muscle)', why: 'Correct.' },
        { text: 'Adrenal medulla', why: 'Preganglionic from T10ish.' },
        { text: 'Lower limbs', why: 'Lumbar/sacral chain.' },
        { text: 'Gut', why: 'Prevertebral ganglia.' },
      ],
      answer: 1,
      explanation: 'Damage → **Horner syndrome** (ptosis, miosis, anhidrosis).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which plexus primarily controls gut motility?',
      choices: [
        { text: 'Submucosal (Meissner)', why: 'Secretion.' },
        { text: 'Myenteric (Auerbach)', why: 'Correct.' },
        { text: 'Celiac', why: 'Prevertebral sympathetic.' },
        { text: 'Cardiac plexus', why: 'Heart.' },
        { text: 'Brachial plexus', why: 'Somatic.' },
      ],
      answer: 1,
      explanation: 'Myenteric = motility; submucosal = secretion.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The pacemaker cells of the gut that generate slow waves are:',
      choices: [
        { text: 'Enterochromaffin cells', why: 'Serotonin secretion.' },
        { text: 'Interstitial cells of Cajal', why: 'Correct.' },
        { text: 'Paneth cells', why: 'Antimicrobial.' },
        { text: 'Goblet cells', why: 'Mucus.' },
        { text: 'Chief cells', why: 'Pepsinogen.' },
      ],
      answer: 1,
      explanation: 'ICCs set GI rhythm; they are the cells of origin of GIST (c-KIT; beyond).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Hirschsprung disease results from:',
      choices: [
        { text: 'Smooth muscle hypertrophy', why: 'Secondary.' },
        { text: 'Failure of neural crest-derived enteric neuron precursors to migrate', why: 'Correct.' },
        { text: 'Autoimmune destruction of myenteric neurons in adults', why: 'Achalasia-like mechanism.' },
        { text: 'Excess acetylcholine', why: 'No.' },
        { text: 'Infection with Trypanosoma cruzi', why: 'Chagas: acquired megacolon.' },
      ],
      answer: 1,
      explanation: 'Aganglionic distal segment; **RET** mutations.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'α2 receptors on sympathetic nerve terminals function as:',
      choices: [
        { text: 'Gq receptors that increase NE release', why: 'α2 is Gi and inhibitory.' },
        { text: 'Gi autoreceptors that reduce further NE release', why: 'Correct.' },
        { text: 'Gs receptors on the heart', why: 'β1.' },
        { text: 'Ligand-gated channels', why: 'GPCR.' },
        { text: 'Muscarinic receptors', why: 'Adrenergic.' },
      ],
      answer: 1,
      explanation: 'Negative feedback at the terminal; clonidine exploits central α2.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Sympathetic innervation to the stomach, liver, gallbladder and pancreas arises mainly from:',
      choices: [
        { text: 'T1–T4', why: 'Head and neck.' },
        { text: 'T5–T9', why: 'Correct.' },
        { text: 'T10–T11', why: 'Small bowel, right colon, kidney.' },
        { text: 'T12–L2', why: 'Left colon, pelvis.' },
        { text: 'S2–S4', why: 'Parasympathetic.' },
      ],
      answer: 1,
      explanation: 'Greater splanchnic nerve → celiac ganglion.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'f12',
      stem: 'Parasympathetic supply to the descending colon comes from:',
      choices: [
        { text: 'Vagus nerve', why: 'Stops at the proximal ⅔ of the transverse colon.' },
        { text: 'Pelvic splanchnic nerves (S2–S4)', why: 'Correct.' },
        { text: 'Greater splanchnic nerve', why: 'Sympathetic.' },
        { text: 'CN IX', why: 'Parotid.' },
        { text: 'Lumbar splanchnics', why: 'Sympathetic.' },
      ],
      answer: 1,
      explanation: 'Sacral parasympathetics: distal ⅓ transverse colon to rectum, bladder, genitalia.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old heavy smoker has right shoulder pain radiating down the medial arm and hand weakness. Exam shows right ptosis, a small right pupil and a dry right side of the face. CXR shows a right apical mass. Which structure is interrupted?',
      choices: [
        { text: 'CN III parasympathetic fibers', why: 'Would cause a dilated pupil and severe ptosis with "down and out" eye.' },
        { text: 'The cervical sympathetic chain/stellate region supplying the superior cervical ganglion', why: 'Correct. Pancoast tumor → Horner syndrome.' },
        { text: 'The vagus nerve', why: 'Wouldn\'t cause miosis or anhidrosis.' },
        { text: 'Facial nerve', why: 'Facial palsy, not Horner.' },
        { text: 'Pelvic splanchnics', why: 'Irrelevant.' },
      ],
      answer: 1,
      explanation: 'Sympathetics to the head ascend from T1 via the chain to the superior cervical ganglion. Loss → **ptosis, miosis, anhidrosis**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 3-day-old full-term boy with Down syndrome has not passed meconium and has a distended abdomen with bilious vomiting. Digital rectal exam produces an explosive gush of stool. What is the next diagnostic step?',
      choices: [
        { text: 'Sweat chloride test', why: 'Meconium ileus/CF, but the rectal exam sign points elsewhere.' },
        { text: 'Rectal suction biopsy looking for absent ganglion cells', why: 'Correct.' },
        { text: 'Upper GI series for malrotation', why: 'Possible in bilious vomiting, but the picture is Hirschsprung.' },
        { text: 'Stool culture', why: 'Not infectious.' },
        { text: 'Thyroid function only', why: 'Hypothyroid constipation, not this.' },
      ],
      answer: 1,
      explanation: 'Hirschsprung: aganglionic distal segment (neural crest migration failure), associated with **Down syndrome** and **RET**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old woman has 2 days of right upper quadrant pain after fatty meals with nausea. On osteopathic exam, there is right-sided paraspinal tissue texture change and tenderness. At which levels is this viscerosomatic finding expected?',
      choices: [
        { text: 'T1–T4 right', why: 'Head/neck and upper heart.' },
        { text: 'T5–T9 right', why: 'Correct. Gallbladder.' },
        { text: 'T10–T11 left', why: 'Kidney/small bowel; wrong side.' },
        { text: 'T12–L2 left', why: 'Left colon/pelvic organs.' },
        { text: 'C3–C5', why: 'Phrenic: referred shoulder pain, not the sympathetic viscerosomatic level.' },
      ],
      answer: 1,
      explanation: 'Gallbladder sympathetics: **T5–T9 (right)**. Referred right shoulder pain is via the phrenic nerve (C3–C5) when the diaphragm is irritated.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old man with a complete T4 spinal cord injury develops pounding headache, BP 220/120 mm Hg, HR 48/min, sweating and flushing above the injury and pale cold skin below it when his urinary catheter becomes kinked. What explains the bradycardia?',
      choices: [
        { text: 'Sympathetic outflow below the lesion is unchecked; the baroreflex raises vagal output to the heart, which still works because the vagus exits the brainstem', why: 'Correct.' },
        { text: 'The vagus is cut by the spinal injury', why: 'The vagus is cranial; it is intact.' },
        { text: 'β1 receptors are blocked', why: 'No.' },
        { text: 'The adrenal medulla is denervated', why: 'Its preganglionics are below T4 and still fire reflexly.' },
        { text: 'Pelvic splanchnic overactivity slows the heart', why: 'They don\'t innervate the heart.' },
      ],
      answer: 0,
      explanation: '**Autonomic dysreflexia** (injury at or above T6): a noxious stimulus below the lesion triggers massive spinal sympathetic discharge that brain-descending inhibition can\'t reach. Fix the trigger (catheter), sit up.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 68-year-old woman who had an abdominal hysterectomy 2 days ago has abdominal distension, absent bowel sounds and no flatus (postoperative ileus). An osteopathic physician performs rib raising at T5–L2 and sacral inhibition. What is the rationale for the rib raising?',
      choices: [
        { text: 'To increase sympathetic outflow to the gut, raising motility', why: 'Sympathetic activity inhibits motility.' },
        { text: 'To normalize excessive sympathetic tone that inhibits GI motility after surgery', why: 'Correct.' },
        { text: 'To stimulate the vagus nerve directly', why: 'Rib raising targets thoracic sympathetic chain ganglia.' },
        { text: 'To block nicotinic receptors', why: 'Not a pharmacologic effect.' },
        { text: 'To activate pelvic splanchnics', why: 'Sacral techniques address those.' },
      ],
      answer: 1,
      explanation: 'Postoperative ileus is partly sympathetic hyperactivity. Rib raising aims to normalize chain ganglia output; sacral techniques address parasympathetic supply to the left colon.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old man with long-standing type 1 diabetes has lightheadedness on standing (BP falls from 132/80 to 98/62 with no rise in heart rate), early satiety with vomiting of undigested food, and erectile dysfunction. Which process explains all three?',
      choices: [
        { text: 'Autonomic neuropathy affecting both sympathetic and parasympathetic fibers', why: 'Correct.' },
        { text: 'Isolated vagal hyperactivity', why: 'Would not cause orthostatic hypotension without HR change.' },
        { text: 'Adrenal insufficiency', why: 'Wouldn\'t explain gastroparesis and ED together.' },
        { text: 'Hirschsprung disease', why: 'Congenital colon disease.' },
        { text: 'Pheochromocytoma', why: 'Opposite picture.' },
      ],
      answer: 0,
      explanation: 'Diabetic autonomic neuropathy: loss of sympathetic vasoconstriction/baroreflex (orthostasis, fixed HR), vagal gastroparesis, and loss of parasympathetic erectile function ("point").',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 30-year-old man becomes cold and pale in the fingers in winter. You explain that blood flow to the skin of the hands is regulated almost entirely by:',
      choices: [
        { text: 'Parasympathetic vasodilation and sympathetic vasoconstriction in balance', why: 'Skin vessels lack parasympathetic innervation.' },
        { text: 'Changes in sympathetic vasoconstrictor tone, up or down', why: 'Correct.' },
        { text: 'The vagus nerve', why: 'Doesn\'t supply limb vessels.' },
        { text: 'Somatic motor neurons', why: 'Skeletal muscle only.' },
        { text: 'The enteric nervous system', why: 'Gut only.' },
      ],
      answer: 1,
      explanation: 'Most blood vessels are **sympathetic-only**: dilation = withdrawal of sympathetic tone.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 64-year-old man with a 2-day history of retrosternal pressure has left paraspinal tissue texture change and tenderness from T2 to T4. Troponin is elevated. Which statement best links these findings?',
      choices: [
        { text: 'Cardiac sympathetic afferents enter T1–T5; facilitation of those segments produces a viscerosomatic reflex, often on the left', why: 'Correct.' },
        { text: 'The vagus nerve produces somatic findings at T2–T4', why: 'Vagal afferents enter the brainstem.' },
        { text: 'These findings indicate a primary rib fracture', why: 'Not with this history.' },
        { text: 'Heart viscerosomatic levels are T10–T11', why: 'That is the kidney/small bowel.' },
        { text: 'Paraspinal findings rule out cardiac disease', why: 'They support visceral origin.' },
      ],
      answer: 0,
      explanation: 'Heart: **T1–T5** sympathetics (left-sided findings common). Treat the MI first; OMT is adjunctive.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
