// Source: FMM1/Physiology.zip › PHY#5 -  Autonomic Nervous System.pptx — Robert A. Johnson, PhD (40 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Slides 5–6 (cartoon fight-or-flight figures) not reproduced.

const catSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Catecholamine synthesis: tyrosine to DOPA by tyrosine hydroxylase (rate-limiting, needs BH4), DOPA to dopamine by DOPA decarboxylase (B6), dopamine to norepinephrine by dopamine beta-hydroxylase (vitamin C, copper) inside vesicles, norepinephrine to epinephrine by PNMT (SAM) in the adrenal medulla, induced by cortisol from the adrenal portal circulation. Breakdown by MAO and COMT: dopamine to homovanillic acid, norepinephrine to normetanephrine, epinephrine to metanephrine, both ending as vanillylmandelic acid">
<style>
.ct-t{fill:var(--ink);font-size:13px;font-weight:700}
.ct-s{fill:var(--muted);font-size:11px}
.ct-b{fill:var(--ink);font-size:12.5px;font-weight:700}
.ct-e{fill:var(--c4);font-size:11px;font-weight:700}
</style>
<defs><marker id="ct2-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ct-t" x="340" y="18" text-anchor="middle">Catecholamines: made from tyrosine, broken down to metanephrines and VMA</text>
<g>
<rect x="20" y="40" width="100" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/><text class="ct-b" x="70" y="62" text-anchor="middle">Tyrosine</text>
<rect x="175" y="40" width="90" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/><text class="ct-b" x="220" y="62" text-anchor="middle">DOPA</text>
<rect x="320" y="40" width="100" height="34" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="ct-b" x="370" y="62" text-anchor="middle">Dopamine</text>
<rect x="320" y="134" width="130" height="34" rx="6" fill="var(--fill3)" stroke="var(--line)"/><text class="ct-b" x="385" y="156" text-anchor="middle">Norepinephrine</text>
<rect x="535" y="134" width="125" height="34" rx="6" fill="var(--fill1)" stroke="var(--line)"/><text class="ct-b" x="597" y="156" text-anchor="middle">Epinephrine</text>
</g>
<line x1="120" y1="57" x2="173" y2="57" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ct2-ar)"/>
<text class="ct-e" x="147" y="90" text-anchor="middle">tyrosine</text>
<text class="ct-e" x="147" y="103" text-anchor="middle">hydroxylase</text>
<text class="ct-s" x="147" y="117" text-anchor="middle">RATE-LIMITING</text>
<text class="ct-s" x="147" y="130" text-anchor="middle">(BH₄)</text>
<line x1="265" y1="57" x2="318" y2="57" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ct2-ar)"/>
<text class="ct-e" x="292" y="90" text-anchor="middle">DOPA</text>
<text class="ct-e" x="292" y="103" text-anchor="middle">decarboxylase</text>
<text class="ct-s" x="292" y="117" text-anchor="middle">(B6)</text>
<line x1="370" y1="74" x2="370" y2="132" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ct2-ar)"/>
<text class="ct-e" x="380" y="98">dopamine β-hydroxylase</text>
<text class="ct-s" x="380" y="112">(vitamin C, Cu²⁺; in vesicles)</text>
<line x1="450" y1="151" x2="533" y2="151" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ct2-ar)"/>
<text class="ct-e" x="492" y="128" text-anchor="middle">PNMT (SAM)</text>
<text class="ct-s" x="597" y="186" text-anchor="middle">adrenal medulla only;</text>
<text class="ct-s" x="597" y="200" text-anchor="middle">PNMT induced by cortisol</text>
<text class="ct-s" x="597" y="214" text-anchor="middle">via the adrenal portal flow</text>
<text class="ct-s" x="210" y="160" text-anchor="middle">neurons stop at dopamine (no DβH)</text>
<text class="ct-s" x="210" y="174" text-anchor="middle">or at NE (no PNMT)</text>
<line x1="20" y1="236" x2="660" y2="236" stroke="var(--line)"/>
<text class="ct-b" x="340" y="256" text-anchor="middle">Breakdown (MAO + COMT) → measured in urine/plasma</text>
<text class="ct-s" x="125" y="280" text-anchor="middle">Dopamine → homovanillic acid (HVA)</text>
<text class="ct-s" x="125" y="296" text-anchor="middle">↑ HVA: neuroblastoma</text>
<text class="ct-s" x="455" y="280" text-anchor="middle">NE → normetanephrine · Epi → metanephrine</text>
<text class="ct-s" x="455" y="296" text-anchor="middle">both → vanillylmandelic acid (VMA)</text>
<text class="ct-s" x="455" y="312" text-anchor="middle">↑ metanephrines: pheochromocytoma</text>
</svg>`

export default {
  summary: [
    '**ANS = sympathetic** ("fight or flight"), **parasympathetic** ("rest and digest," vegetative) and **enteric** (the gut\'s own plexuses; local reflexes). Both sympathetic and parasympathetic use a **two-neuron chain**: preganglionic neurons release **ACh onto nicotinic receptors** in the ganglion; postganglionic sympathetic fibers release **NE** onto **adrenergic** receptors, postganglionic parasympathetic fibers release **ACh** onto **muscarinic** receptors.',
    '**Exceptions:** sympathetic fibers to **sweat glands** release **ACh** (muscarinic). The **adrenal medulla** is a modified sympathetic ganglion: preganglionic ACh → nicotinic receptors on **chromaffin cells** (neural crest) → **~80% epinephrine, ~20% norepinephrine** into blood.',
    '**Adrenergic receptors:** **α1** (Gq; vasoconstriction), **α2** (Gi; ↓ sympathetic outflow), **β1** (Gs; ↑ HR, contractility, renin), **β2** (Gs; bronchodilation, vasodilation in skeletal muscle). **Low-dose epinephrine** dilates skeletal-muscle beds (β2) while **high doses constrict** (α1); **NE** mainly constricts (α1 ≫ β2) and raises diastolic pressure.',
    '**Cholinergic receptors:** **nicotinic** (ionotropic; ganglia, NMJ, adrenal medulla) vs **muscarinic** (metabotropic GPCRs; parasympathetic targets, sweat glands). ACh is rapidly destroyed by **cholinesterases**, so it doesn\'t act as a circulating hormone.',
    '**Catecholamine synthesis:** tyrosine → (**tyrosine hydroxylase, rate-limiting**) DOPA → dopamine → (DβH) NE → (**PNMT**, induced by **cortisol** via the adrenal portal circulation) epinephrine. **Pheochromocytoma**: episodic hypertension, headache, sweating, palpitations; diagnose with **plasma free or urine fractionated metanephrines**.',
  ],
  sections: [
    {
      id: 'divisions',
      title: 'Divisions of the autonomic nervous system',
      nodes: [
        {
          type: 'table',
          head: ['Division', 'Role', 'Typical effects'],
          rows: [
            ['**Sympathetic** (thoracolumbar, T1–L2; beyond)', '**Fight or flight**: mobilize for stress', '↑ HR and contractility, vasoconstriction (skin, gut), bronchodilation, pupil dilation, glycogenolysis/lipolysis, sweating, ↓ GI motility'],
            ['**Parasympathetic** (craniosacral: CN III, VII, IX, X; S2–S4; beyond)', '**Rest and digest** (vegetative)', '↓ HR, bronchoconstriction, pupil constriction, ↑ GI motility and secretions, bladder emptying, erection'],
            ['**Enteric**', 'The gut\'s intrinsic nervous system: **local gastric/intestinal reflexes**', '**Myenteric (Auerbach)** plexus → motility; **submucosal (Meissner)** plexus → secretion and blood flow (beyond). Modulated by sympathetic and parasympathetic input; serotonin is a major modulator'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Two limbs," three parts',
          text: 'Slide 4 says the ANS is "comprised of two limbs" and then lists three. Classic teaching counts sympathetic and parasympathetic as the two efferent limbs; the **enteric** nervous system is usually counted as a third division because it can run gut reflexes on its own.',
        },
        { type: 'slide', n: 7, caption: 'Enteric nervous system: myenteric and submucosal plexuses between the gut wall layers.', identify: ['Longitudinal muscle', 'Myenteric plexus', 'Circular muscle', 'Submucosal plexus'] },
        { type: 'slide', n: 33, caption: 'Organization of somatic vs autonomic efferents.', identify: ['Somatic: one neuron, ACh → N (skeletal muscle)', 'Sympathetic: ACh → N in ganglion, NE → α/β', 'Sympathetic to sweat glands: ACh → M', 'Parasympathetic: ACh → N, then ACh → M', 'Adrenal medulla: ACh → N → epinephrine 80%, NE 20%'] },
        {
          type: 'table',
          title: 'Neurotransmitters and receptors at each synapse',
          head: ['Pathway', 'Ganglion', 'Target organ'],
          rows: [
            ['**Somatic** motor', 'None (one neuron)', '**ACh → nicotinic (N_M)** on skeletal muscle'],
            ['**Sympathetic** (most)', 'ACh → **nicotinic (N_N)**', '**NE → α1, α2, β1, β2**'],
            ['**Sympathetic → sweat glands**', 'ACh → nicotinic', '**ACh → muscarinic** (thermoregulatory sweating)'],
            ['**Sympathetic → renal vasculature** (beyond)', 'ACh → nicotinic', 'Dopamine → D1'],
            ['**Parasympathetic**', 'ACh → nicotinic (ganglia **near or in** the target organ)', '**ACh → muscarinic**'],
            ['**Adrenal medulla**', 'Preganglionic ACh → **nicotinic** on chromaffin cells (no postganglionic axon)', '**Epinephrine (80%) + NE (20%)** into blood'],
          ],
        },
      ],
    },
    {
      id: 'sympathetic',
      title: 'Sympathetic transmitters and adrenergic receptors',
      nodes: [
        {
          type: 'list',
          title: 'Life cycle of norepinephrine at the synapse',
          ordered: true,
          items: [
            '**Release** from vesicles (Ca²⁺-triggered exocytosis).',
            '**Diffusion** across the cleft.',
            '**Binding** to adrenergic receptors.',
            '**Re-uptake** into the terminal (**NET, uptake 1**: the main way the signal ends; blocked by cocaine and TCAs, beyond).',
            '**Recycling** into vesicles (VMAT; reserpine blocks it, beyond), or degradation by **monoamine oxidase (MAO)** in the terminal.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Adrenergic receptor signaling: α1, α2, β1, β2.', identify: ['α1: PLC → ↑ Ca²⁺ (Gq)', 'α2: ↓ adenylyl cyclase, opens K⁺ channels (Gi)', 'β1: ↑ cAMP and Ca²⁺ (Gs)', 'β2: ↑ cAMP, ↓ intracellular Ca²⁺ in smooth muscle (Gs)'] },
        {
          type: 'table',
          title: 'Adrenergic receptors',
          head: ['Receptor', 'G protein', 'Key effects', 'Drugs (beyond lecture)'],
          rows: [
            ['**α1**', 'Gq → IP₃/Ca²⁺', '**Vasoconstriction** (minimal in CNS and coronary vessels), pupil dilation (radial muscle), urinary sphincter contraction', 'Phenylephrine (agonist); prazosin, tamsulosin (BPH)'],
            ['**α2**', 'Gi → ↓ cAMP', 'Presynaptic/CNS: **↓ sympathetic outflow**, ↓ NE release; ↓ insulin', 'Clonidine, dexmedetomidine; α-methyldopa (pregnancy)'],
            ['**β1**', 'Gs → ↑ cAMP', '**↑ HR, ↑ contractility**, ↑ AV conduction, ↑ **renin** release', 'Dobutamine; metoprolol, atenolol'],
            ['**β2**', 'Gs → ↑ cAMP', '**Vasodilation** (skeletal muscle, liver), **bronchodilation**, uterine relaxation, glycogenolysis, K⁺ uptake into cells', 'Albuterol, salmeterol, terbutaline'],
            ['**β3** (beyond)', 'Gs', 'Lipolysis, bladder detrusor relaxation', 'Mirabegron (overactive bladder)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Norepinephrine does circulate, and high levels aren\'t automatically a pheo',
          text: 'Slides 13–14 say norepinephrine and dopamine "do not circulate" and that increased circulating NE or dopamine "MUST be a pheochromocytoma." That isn\'t accurate. Most plasma NE is **spillover from sympathetic nerve terminals**, and the adrenal medulla itself releases **~20% NE** (as the lecture\'s own slide 33 shows). Plasma NE rises normally with **standing, exercise, pain, hypoglycemia** and in **heart failure, shock** and drug effects (TCAs, stimulants, clonidine withdrawal). Pheo diagnosis rests on **markedly elevated plasma free or 24-h urine fractionated metanephrines**, then imaging. Dopamine also circulates (mostly sulfate-conjugated, from gut and kidney). Keep the lecture\'s real lesson: **epinephrine is the main circulating catecholamine hormone**, and NE acts mostly locally at synapses.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Dopamine is "promiscuous": dose decides the receptor',
          items: [
            '**Low dose** (beyond): **D1** → renal and mesenteric vasodilation.',
            '**Medium dose**: **β1** → ↑ contractility and HR.',
            '**High dose**: **α1** → vasoconstriction.',
            'In the brain, dopamine is a central neurotransmitter (nigrostriatal, mesolimbic, tuberoinfundibular pathways).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'epi-ne',
      title: 'Epinephrine vs norepinephrine',
      nodes: [
        {
          type: 'p',
          text: 'Blood vessels in skeletal muscle carry both **β2** (dilate) and **α1** (constrict) receptors. **Epinephrine** binds β2 with higher affinity, so at **low concentrations** it activates β2 first (dilation); at **higher concentrations** α1 takes over (constriction). **Norepinephrine** has little β2 activity, so it **only constricts**.',
        },
        { type: 'slide', n: 19, caption: 'Epinephrine: β2 occupied first (low-level dilation), then α1 (vasoconstriction).', identify: ['β2 curve (left-shifted)', 'α1 curve'] },
        { type: 'slide', n: 20, caption: 'Norepinephrine: α1 dominates, just vasoconstriction.', identify: ['α1 curve (left-shifted)', 'β2 curve'] },
        {
          type: 'table',
          title: 'Hemodynamic effects (beyond lecture)',
          head: ['Drug', 'Receptors', 'Systolic BP', 'Diastolic BP', 'Heart rate'],
          rows: [
            ['**Low-dose epinephrine**', 'β1, β2 > α1', '↑', '**↓** (β2 dilation of muscle beds)', '↑ (β1)'],
            ['**High-dose epinephrine**', 'α1 + β1', '↑↑', '↑', '↑ (may reflex down)'],
            ['**Norepinephrine**', 'α1, β1 (little β2)', '↑↑', '↑↑', '**↓ (reflex bradycardia** via baroreceptors outweighs β1)'],
            ['**Isoproterenol**', 'β1 = β2', '↑ or ~', '↓↓', '↑↑'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Epinephrine\'s vasodilation isn\'t "very minor"',
          text: 'The slides call epinephrine\'s β2 vasodilation very minor. At physiologic and low infused levels it is enough to **lower total peripheral resistance and diastolic pressure** while systolic pressure rises from β1 effects, a classic board pattern. It is real "under unique circumstances" in the sense that it depends on dose.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Epinephrine reversal',
          text: 'Give an **α-blocker** (e.g., phentolamine) first and then epinephrine: α1 constriction is blocked, so the unopposed **β2 dilation** makes blood pressure **fall** ("epinephrine reversal"). The same α-before-β rule is why a **pheochromocytoma** is treated with **phenoxybenzamine (α) before any β-blocker**: β-blockade first leaves α1 constriction unopposed → hypertensive crisis.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'parasympathetic',
      title: 'The parasympathetic limb and cholinergic receptors',
      nodes: [
        {
          type: 'list',
          title: 'Acetylcholine at the synapse',
          ordered: true,
          items: [
            '**Release** (synthesized from acetyl-CoA + choline by choline acetyltransferase; beyond).',
            '**Diffusion** across the cleft.',
            '**Binding** to nicotinic or muscarinic receptors.',
            '**Destroyed by acetylcholinesterase** very fast, so ACh doesn\'t persist or circulate.',
            '**Choline re-uptake** into the terminal (Na⁺-choline cotransport).',
            '**Recycling** into new ACh.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which cholinesterase is in blood',
          text: 'The lecture says blood is "packed with acetylcholinesterase." Blood carries **acetylcholinesterase on red cells** and **butyrylcholinesterase (pseudocholinesterase)** in plasma, which rapidly destroy any ACh that escapes a synapse. Butyrylcholinesterase is the one that breaks down **succinylcholine**; patients with a genetic deficiency stay paralyzed for hours. The lecture\'s point stands: ACh is a local transmitter, not a circulating hormone.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Cholinergic receptors',
          head: ['Receptor', 'Type', 'Agonist that named it', 'Locations'],
          rows: [
            ['**Nicotinic (nAChR)**', '**Ionotropic**: ligand-gated cation channel', '**Nicotine** (*Nicotiana*, tobacco)', '**All autonomic ganglia**, **adrenal medulla** (N_N); **NMJ** (N_M)'],
            ['**Muscarinic (mAChR)**', '**Metabotropic**: GPCR (M1, M3, M5 Gq; M2, M4 Gi; beyond)', '**Muscarine** (mushroom alkaloid)', 'Parasympathetic targets (heart M2, smooth muscle and glands M3), **sweat glands**, CNS (M1)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Fly agaric isn\'t a muscarinic poisoning',
          text: 'Slide 27 credits *Amanita muscaria* (fly agaric) with muscarine, and the name does come from it, but the mushroom contains only **trace muscarine**. Fly agaric poisoning is mainly from **ibotenic acid** and **muscimol** (glutamate and GABA-A agonists): delirium, ataxia, hallucinations. A true **muscarinic syndrome** (SLUDGE-type salivation, sweating, bradycardia) comes from *Inocybe* and *Clitocybe* species, and is treated with **atropine**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cholinergic excess vs anticholinergic toxicity',
          items: [
            '**Cholinergic crisis** (organophosphates, nerve agents, muscarinic mushrooms): **DUMBBELSS** (diarrhea, urination, miosis, bronchospasm, bradycardia, emesis, lacrimation, salivation, sweating) plus **nicotinic** fasciculations and paralysis. Treat with **atropine** (muscarinic) + **pralidoxime** (regenerates AChE before "aging").',
            '**Anticholinergic toxicity** (atropine, diphenhydramine, TCAs, jimsonweed): "hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter, full as a flask" (hyperthermia, dry skin, flushing, mydriasis, delirium, urinary retention). Antidote: **physostigmine**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'adrenal',
      title: 'Adrenal medulla, catecholamine synthesis and pheochromocytoma',
      nodes: [
        {
          type: 'table',
          head: ['Part', 'Origin', 'Products', 'Control'],
          rows: [
            ['**Medulla** (~10%)', '**Neural crest** (chromaffin cells = modified postganglionic sympathetic neurons with no axon or dendrites)', '**Epinephrine** (main) and NE, secreted from granules', '**Preganglionic sympathetic** fibers (ACh → nicotinic)'],
            ['**Cortex** (~90%)', '**Mesoderm**', 'Aldosterone (glomerulosa), cortisol (fasciculata), androgens (reticularis); secreted by diffusion', '**ACTH** (and angiotensin II for aldosterone)'],
          ],
        },
        {
          type: 'p',
          text: 'The adrenal glands get **one of the highest blood flows per gram** of any organ. Blood from the cortex drains through the medulla (an **adrenal portal system**), so medullary cells are bathed in very high cortisol. Both parts are **essential for life**.',
        },
        { type: 'svg', title: 'Catecholamine synthesis and breakdown', svg: catSvg },
        { type: 'slide', n: 37, caption: 'Synthesis of catecholamines: tyrosine hydroxylase is rate-limiting; PNMT (adrenal medulla) is induced by cortisol.', identify: ['Tyrosine hydroxylase (rate-limiting)', 'DOPA decarboxylase', 'Dopamine β-hydroxylase', 'PNMT'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why epinephrine comes almost only from the adrenal medulla',
          text: 'Converting NE to epinephrine needs **PNMT**, and PNMT expression is **induced by very high local cortisol**, the concentration reached only in blood flowing from the cortex through the medulla. Sympathetic neurons lack PNMT, so they stop at NE (and dopaminergic neurons lack DβH, stopping at dopamine). Clinical corollary: **extra-adrenal paragangliomas** (no cortisol bath) usually secrete **NE**, not epinephrine (beyond).',
        },
        { type: 'slide', n: 39, caption: 'Catecholamine breakdown pathways: metabolites in urine help diagnose pheochromocytoma.', identify: ['MAO and COMT', 'Normetanephrine and metanephrine', 'Vanillylmandelic acid (VMA)', 'Homovanillic acid (HVA)'] },
        {
          type: 'table',
          title: 'Pheochromocytoma',
          head: ['Feature', 'Detail'],
          rows: [
            ['What', 'Catecholamine-secreting tumor of **chromaffin cells**, usually adrenal medulla (extra-adrenal = paraganglioma)'],
            ['Secretes', 'Epinephrine, NE or dopamine'],
            ['Symptoms (lecture)', '**Hypertension**, **paroxysmal** sympathetic attacks, ↑ metabolic rate, **hyperglycemia**'],
            ['Classic triad (beyond)', 'Episodic **headache, sweating, tachycardia/palpitations** ("pressure, pain, perspiration, palpitations, pallor")'],
            ['Diagnosis', '↑ **plasma free or urine fractionated metanephrines** (most sensitive); VMA is older/less sensitive; then CT/MRI'],
            ['Treatment (beyond)', '**α-blockade first** (phenoxybenzamine, irreversible), then β-blocker, then surgery'],
            ['Associations (beyond)', '"Rule of 10s" (outdated); **MEN2A/2B** (RET), **VHL**, **NF1**, SDH mutations'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which neurotransmitter and receptor are found at ALL autonomic ganglia?',
      choices: [
        { text: 'NE on α1 receptors', why: 'Sympathetic target organs.' },
        { text: 'ACh on nicotinic receptors', why: 'Correct.' },
        { text: 'ACh on muscarinic receptors', why: 'Parasympathetic target organs.' },
        { text: 'Epinephrine on β2 receptors', why: 'Circulating hormone at targets.' },
        { text: 'Dopamine on D1 receptors', why: 'Renal vasculature.' },
      ],
      answer: 1,
      explanation: 'Preganglionic neurons in both divisions release **ACh onto nicotinic (N_N)** receptors.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Sympathetic postganglionic fibers to eccrine sweat glands release:',
      choices: [
        { text: 'Norepinephrine', why: 'Most sympathetic targets, but not sweat glands.' },
        { text: 'Epinephrine', why: 'Adrenal hormone.' },
        { text: 'Acetylcholine, acting on muscarinic receptors', why: 'Correct.' },
        { text: 'Dopamine', why: 'Renal vessels.' },
        { text: 'Acetylcholine, acting on nicotinic receptors', why: 'Sweat glands are muscarinic.' },
      ],
      answer: 2,
      explanation: 'Sympathetic cholinergic exception → anticholinergics cause **dry, hot skin**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The adrenal medulla is best described as:',
      choices: [
        { text: 'A mesoderm-derived steroid gland', why: 'That is the cortex.' },
        { text: 'A modified sympathetic ganglion whose chromaffin cells release catecholamines into blood', why: 'Correct.' },
        { text: 'A parasympathetic ganglion', why: 'Sympathetic.' },
        { text: 'Controlled mainly by ACTH', why: 'Controlled by preganglionic sympathetic fibers.' },
        { text: 'Secretes mainly norepinephrine', why: '~80% epinephrine.' },
      ],
      answer: 1,
      explanation: 'Neural crest chromaffin cells, innervated by preganglionic ACh → nicotinic receptors.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which receptor mediates increased heart rate and contractility?',
      choices: [
        { text: 'α1', why: 'Vasoconstriction.' },
        { text: 'α2', why: '↓ sympathetic outflow.' },
        { text: 'β1', why: 'Correct.' },
        { text: 'β2', why: 'Smooth muscle relaxation.' },
        { text: 'M2', why: 'Slows the heart.' },
      ],
      answer: 2,
      explanation: '**β1 (Gs → cAMP)**: ↑ HR, contractility, AV conduction and renin.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Clonidine lowers blood pressure by stimulating which receptor?',
      choices: [
        { text: 'α1', why: 'Would raise BP.' },
        { text: 'α2 in the CNS', why: 'Correct.' },
        { text: 'β1', why: 'Would raise HR.' },
        { text: 'β2', why: 'Not clonidine\'s target.' },
        { text: 'Nicotinic', why: 'Not its target.' },
      ],
      answer: 1,
      explanation: 'Central **α2 (Gi)** → reduced sympathetic outflow.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f6',
      stem: 'What is the rate-limiting enzyme of catecholamine synthesis?',
      choices: [
        { text: 'DOPA decarboxylase', why: 'Not rate-limiting.' },
        { text: 'Dopamine β-hydroxylase', why: 'Not rate-limiting.' },
        { text: 'Tyrosine hydroxylase', why: 'Correct.' },
        { text: 'PNMT', why: 'Final step, adrenal only.' },
        { text: 'MAO', why: 'Degradation.' },
      ],
      answer: 2,
      explanation: 'Tyrosine → DOPA (BH₄-dependent) is rate-limiting.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'PNMT, which converts norepinephrine to epinephrine, is induced by:',
      choices: [
        { text: 'Aldosterone', why: 'Not the inducer.' },
        { text: 'High local cortisol from the adrenal cortex', why: 'Correct.' },
        { text: 'ACTH acting directly on the medulla', why: 'ACTH acts on the cortex.' },
        { text: 'Insulin', why: 'Not the inducer.' },
        { text: 'Vasopressin', why: 'Not the inducer.' },
      ],
      answer: 1,
      explanation: 'Cortisol reaches the medulla in very high concentration via the **adrenal portal** circulation.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Nicotinic acetylcholine receptors are:',
      choices: [
        { text: 'Gq-coupled receptors', why: 'Muscarinic M1/M3.' },
        { text: 'Ligand-gated cation channels (ionotropic)', why: 'Correct.' },
        { text: 'Receptor tyrosine kinases', why: 'No.' },
        { text: 'Nuclear receptors', why: 'No.' },
        { text: 'Gi-coupled receptors', why: 'Muscarinic M2.' },
      ],
      answer: 1,
      explanation: 'Nicotinic = **ionotropic**; muscarinic = **metabotropic** (GPCR).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Low-dose epinephrine infusion typically lowers diastolic pressure because of:',
      choices: [
        { text: 'α1 vasoconstriction', why: 'Would raise diastolic pressure.' },
        { text: 'β2 vasodilation in skeletal muscle vascular beds', why: 'Correct.' },
        { text: 'β1 bradycardia', why: 'β1 increases HR.' },
        { text: 'M2 activation', why: 'Epinephrine doesn\'t act on muscarinic receptors.' },
        { text: 'α2 activation in vessels', why: 'Not the dominant effect.' },
      ],
      answer: 1,
      explanation: 'Epinephrine prefers **β2** at low levels → ↓ TPR; α1 dominates only at higher doses.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The most sensitive test for pheochromocytoma is:',
      choices: [
        { text: 'Serum norepinephrine on one random sample', why: 'NE rises with many stresses (see the warning callout).' },
        { text: 'Plasma free or urine fractionated metanephrines', why: 'Correct.' },
        { text: 'Urine homovanillic acid', why: 'Neuroblastoma marker.' },
        { text: 'Serum cortisol', why: 'Adrenal cortex.' },
        { text: 'Plasma renin activity', why: 'Not diagnostic.' },
      ],
      answer: 1,
      explanation: 'Tumors metabolize catecholamines continuously to **metanephrines** even between paroxysms.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The enteric nervous system\'s myenteric (Auerbach) plexus mainly controls:',
      choices: [
        { text: 'Gut secretion', why: 'Submucosal plexus.' },
        { text: 'Gut motility', why: 'Correct.' },
        { text: 'Bile synthesis', why: 'Liver.' },
        { text: 'Pancreatic hormone release', why: 'Endocrine.' },
        { text: 'Heart rate', why: 'Not enteric.' },
      ],
      answer: 1,
      explanation: '**Myenteric** (between muscle layers) → motility; **submucosal** → secretion. Absent in **Hirschsprung** disease.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f12',
      stem: 'Norepinephrine\'s action at sympathetic synapses ends mainly by:',
      choices: [
        { text: 'Degradation by acetylcholinesterase', why: 'ACh.' },
        { text: 'Re-uptake into the presynaptic terminal', why: 'Correct.' },
        { text: 'Diffusion into the circulation only', why: 'A minor fraction (spillover).' },
        { text: 'COMT in the synaptic cleft', why: 'Minor.' },
        { text: 'Binding to α2 receptors', why: 'Feedback, not termination.' },
      ],
      answer: 1,
      explanation: 'The NE transporter (**re-uptake**, uptake 1) then recycling or MAO degradation.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 38-year-old woman has 6 months of episodic pounding headaches, palpitations and drenching sweats. BP during an episode is 220/120 mm Hg; between episodes it is 145/90. Fasting glucose is 132 mg/dL. Plasma free metanephrines are 6 times the upper limit of normal. Before surgery, which drug should be started first?',
      choices: [
        { text: 'Propranolol', why: 'β-blockade first leaves α1 unopposed → hypertensive crisis.' },
        { text: 'Phenoxybenzamine', why: 'Correct.' },
        { text: 'Hydrochlorothiazide', why: 'Doesn\'t address catecholamine excess.' },
        { text: 'Clonidine', why: 'Won\'t suppress autonomous tumor secretion.' },
        { text: 'Epinephrine', why: 'Would worsen.' },
      ],
      answer: 1,
      explanation: '**Pheochromocytoma**: α-blockade first (irreversible phenoxybenzamine), then β-blockade, then adrenalectomy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 72-year-old man with heart failure has plasma norepinephrine about twice the reference range. He has no headaches or paroxysmal symptoms, and plasma metanephrines are normal. What best explains the elevated norepinephrine?',
      choices: [
        { text: 'Pheochromocytoma; elevated NE must mean a tumor', why: 'The lecture\'s claim is wrong; metanephrines are normal.' },
        { text: 'Sympathetic nerve spillover from chronic sympathetic activation in heart failure', why: 'Correct.' },
        { text: 'Laboratory error, since NE doesn\'t circulate', why: 'NE does circulate.' },
        { text: 'Neuroblastoma', why: 'Pediatric; HVA/VMA.' },
        { text: 'Adrenal insufficiency', why: 'Not consistent.' },
      ],
      answer: 1,
      explanation: 'Plasma NE reflects sympathetic tone (spillover); it rises in heart failure and predicts mortality. Pheo needs high **metanephrines**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old farmer is brought in after spraying crops. He has pinpoint pupils, drooling, wheezing with copious secretions, vomiting, diarrhea, HR 44/min and muscle fasciculations. Which treatment pair is correct?',
      choices: [
        { text: 'Atropine plus pralidoxime', why: 'Correct.' },
        { text: 'Physostigmine plus atropine', why: 'Physostigmine would worsen cholinergic excess.' },
        { text: 'Epinephrine plus naloxone', why: 'Not the antidotes.' },
        { text: 'Propranolol plus diazepam', why: 'Not appropriate.' },
        { text: 'Pralidoxime alone', why: 'Atropine is needed for muscarinic effects.' },
      ],
      answer: 0,
      explanation: 'Organophosphate inhibits AChE → muscarinic (DUMBBELSS) + nicotinic (fasciculations) excess. Atropine blocks muscarinic receptors; pralidoxime reactivates AChE.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 19-year-old ate a red mushroom with white spots while camping. An hour later he is agitated, ataxic and hallucinating, then becomes drowsy. HR 96/min, pupils normal; no salivation or sweating. Which statement is correct?',
      choices: [
        { text: 'This is muscarinic poisoning; give atropine', why: 'He has no muscarinic signs; fly agaric has trace muscarine.' },
        { text: 'Fly agaric effects come mainly from ibotenic acid and muscimol; supportive care', why: 'Correct.' },
        { text: 'This is α-amanitin hepatotoxicity', why: 'That is the death cap: delayed GI then liver failure.' },
        { text: 'Give physostigmine', why: 'Not indicated.' },
        { text: 'This is nicotinic poisoning', why: 'Not the toxin.' },
      ],
      answer: 1,
      explanation: '*Amanita muscaria* named muscarine, but its clinical effects are glutamatergic/GABAergic (ibotenic acid, muscimol). Muscarinic syndromes come from *Inocybe*/*Clitocybe*.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 70-year-old man with septic shock is started on norepinephrine. His BP rises from 78/40 to 110/68 mm Hg, and his heart rate falls slightly from 112 to 104/min. Why didn\'t the heart rate rise?',
      choices: [
        { text: 'Norepinephrine blocks β1 receptors', why: 'It is a β1 agonist.' },
        { text: 'α1-mediated rise in pressure triggers a baroreceptor reflex that offsets β1 stimulation', why: 'Correct.' },
        { text: 'Norepinephrine stimulates M2 receptors', why: 'No.' },
        { text: 'Norepinephrine does not reach the heart', why: 'It does.' },
        { text: 'Sepsis abolishes β1 receptors', why: 'Not the explanation.' },
      ],
      answer: 1,
      explanation: 'NE: strong α1 constriction ↑ mean pressure → baroreflex vagal slowing balances its β1 effect.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 2-year-old has an abdominal mass that crosses the midline, periorbital ecchymoses ("raccoon eyes") and opsoclonus-myoclonus. Which urine findings support the diagnosis?',
      choices: [
        { text: 'Elevated HVA and VMA', why: 'Correct. Neuroblastoma.' },
        { text: 'Elevated 5-HIAA', why: 'Carcinoid.' },
        { text: 'Elevated 17-ketosteroids', why: 'Adrenal cortex.' },
        { text: 'Elevated metanephrines only, with paroxysmal hypertension', why: 'Pheo is rarer in toddlers; HVA points to neuroblastoma.' },
        { text: 'Bence Jones protein', why: 'Myeloma.' },
      ],
      answer: 0,
      explanation: 'Neural crest tumor of the adrenal medulla/sympathetic chain; dopamine metabolite **HVA** and **VMA** are elevated; N-myc amplification.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 25-year-old with asthma receives nebulized albuterol. Twenty minutes later his wheeze improves, his heart rate rises to 110/min and a repeat K⁺ is 3.3 mEq/L (from 4.0). Which receptor explains all three effects?',
      choices: [
        { text: 'α1', why: 'Would constrict, not dilate.' },
        { text: 'β2', why: 'Correct.' },
        { text: 'M3', why: 'Muscarinic M3 causes bronchoconstriction.' },
        { text: 'α2', why: 'Not these effects.' },
        { text: 'Nicotinic', why: 'No.' },
      ],
      answer: 1,
      explanation: '**β2**: bronchodilation; Na⁺/K⁺-ATPase stimulation shifts K⁺ into cells; tachycardia from β2 (and some β1) plus reflex.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old man with chronic gastritis has paraspinal tissue texture changes and tenderness at T5–T9 on the left. An osteopathic physician treats the area with paraspinal inhibition and rib raising. Which autonomic rationale supports this?',
      choices: [
        { text: 'The stomach\'s sympathetic preganglionic neurons arise from T5–T9; reducing segmental facilitation may normalize sympathetic tone to the stomach', why: 'Correct.' },
        { text: 'The stomach\'s parasympathetic supply arises from T5–T9', why: 'Parasympathetic is the vagus (CN X).' },
        { text: 'Rib raising directly increases vagal tone at T5–T9', why: 'Rib raising targets sympathetic chain ganglia.' },
        { text: 'The stomach has no autonomic innervation', why: 'It does.' },
        { text: 'Paraspinal inhibition blocks nicotinic receptors', why: 'Not a pharmacologic effect.' },
      ],
      answer: 0,
      explanation: 'Upper GI (stomach, duodenum, liver, gallbladder, pancreas) sympathetics: **T5–T9**. Rib raising aims to normalize sympathetic outflow via the chain ganglia on the rib heads.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
