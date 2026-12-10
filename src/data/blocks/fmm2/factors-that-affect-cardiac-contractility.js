// Source: FMM2/Physiology_export (1).zip › Factors that affect cardiac contractility.pptx — Robert A. Johnson, PhD (37 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const baroSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The baroreceptor reflex responding to a rise in blood pressure. Stretch receptors in the carotid sinus (afferents in the glossopharyngeal nerve, CN IX, via the carotid sinus nerve of Hering) and aortic arch (vagus, CN X) fire faster as pressure rises. They synapse in the nucleus tractus solitarius of the medulla (glutamate). The NTS increases vagal output (nucleus ambiguus and dorsal motor nucleus) to the SA and AV nodes, slowing heart rate and AV conduction, and decreases sympathetic output (via inhibition of the rostral ventrolateral medulla), lowering heart rate, contractility, arteriolar tone and venous tone. Lower cardiac output and lower total peripheral resistance return pressure toward the set point. A fall in pressure produces the opposite. Separately, peripheral chemoreceptors in the carotid and aortic bodies respond to low PO2, high PCO2 and low pH, increasing ventilation and sympathetic vasoconstriction.">
<style>
.bf-t{fill:var(--ink);font-size:13px;font-weight:700}
.bf-n{fill:var(--ink);font-size:12px;font-weight:700}
.bf-s{fill:var(--muted);font-size:10.5px}
</style>
<defs><marker id="bf-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink)"/></marker></defs>
<text class="bf-t" x="340" y="18" text-anchor="middle">Baroreceptor reflex: response to ↑ blood pressure</text>
<rect x="20" y="34" width="190" height="120" rx="8" fill="var(--fill2)" stroke="var(--c2)"/>
<text class="bf-n" x="34" y="54">Stretch receptors</text>
<text class="bf-s" x="34" y="72">• Carotid sinus → CN IX</text>
<text class="bf-s" x="44" y="86">(Hering nerve)</text>
<text class="bf-s" x="34" y="102">• Aortic arch → CN X</text>
<text class="bf-s" x="34" y="122">↑ BP → ↑ stretch → ↑ firing</text>
<text class="bf-s" x="34" y="138">most sensitive near normal MAP</text>
<line x1="210" y1="94" x2="246" y2="94" stroke="var(--ink)" stroke-width="2" marker-end="url(#bf-ar)"/>
<rect x="250" y="64" width="160" height="62" rx="8" fill="var(--fill5)" stroke="var(--c5)"/>
<text class="bf-n" x="330" y="86" text-anchor="middle">NTS (medulla)</text>
<text class="bf-s" x="330" y="102" text-anchor="middle">integration center</text>
<text class="bf-s" x="330" y="116" text-anchor="middle">transmitter: L-glutamate</text>
<line x1="410" y1="80" x2="466" y2="60" stroke="var(--ink)" stroke-width="2" marker-end="url(#bf-ar)"/>
<line x1="410" y1="110" x2="466" y2="150" stroke="var(--ink)" stroke-width="2" marker-end="url(#bf-ar)"/>
<rect x="470" y="30" width="190" height="72" rx="8" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="bf-n" x="484" y="50">↑ Parasympathetic (vagus)</text>
<text class="bf-s" x="484" y="66">ACh → M₂ at SA and AV nodes</text>
<text class="bf-s" x="484" y="80">↓ heart rate, ↓ AV conduction</text>
<text class="bf-s" x="484" y="94">very fast (beat-to-beat)</text>
<rect x="470" y="114" width="190" height="100" rx="8" fill="var(--fill1)" stroke="var(--c1)"/>
<text class="bf-n" x="484" y="134">↓ Sympathetic outflow</text>
<text class="bf-s" x="484" y="150">↓ HR (β₁) and ↓ contractility</text>
<text class="bf-s" x="484" y="164">↓ arteriolar tone (α₁) → ↓ TPR</text>
<text class="bf-s" x="484" y="178">↓ venous tone → ↓ venous return</text>
<text class="bf-s" x="484" y="192">↓ renin (β₁ on JG cells)</text>
<text class="bf-s" x="484" y="206">(NTS → CVLM ⊣ RVLM, beyond)</text>
<rect x="250" y="236" width="410" height="40" rx="8" fill="var(--paper)" stroke="var(--line)"/>
<text class="bf-n" x="455" y="254" text-anchor="middle">↓ CO (HR × SV) and ↓ TPR → BP falls back toward the set point</text>
<text class="bf-s" x="455" y="270" text-anchor="middle">↓ BP (standing, hemorrhage): every arrow reverses</text>
<line x1="565" y1="214" x2="565" y2="232" stroke="var(--ink)" stroke-width="2" marker-end="url(#bf-ar)"/>
<rect x="20" y="176" width="210" height="140" rx="8" fill="var(--fill4)" stroke="var(--c4)"/>
<text class="bf-n" x="34" y="196">Peripheral chemoreceptors</text>
<text class="bf-s" x="34" y="214">Carotid bodies (CN IX), aortic</text>
<text class="bf-s" x="34" y="228">bodies (CN X); glomus cells</text>
<text class="bf-s" x="34" y="246">Stimuli: ↓ PO₂ (&lt; ~60 mmHg),</text>
<text class="bf-s" x="34" y="260">↑ PCO₂, ↓ pH, cyanide</text>
<text class="bf-s" x="34" y="278">→ ↑ ventilation (main effect)</text>
<text class="bf-s" x="34" y="292">→ sympathetic vasoconstriction</text>
<text class="bf-s" x="34" y="306">slower than the baroreflex</text>
<text class="bf-s" x="455" y="300" text-anchor="middle">Buffers moment-to-moment changes; resets in chronic hypertension (beyond)</text>
</svg>`;

export default {
  summary: [
    '**Neural control of the heart**: **sympathetic** catecholamines (NE, epinephrine) act on **β₁** receptors (Gs → cAMP; ↑ Ca²⁺ entry, ↑ If) → **↑ heart rate and ↑ contractility**. **Parasympathetic** ACh acts on **muscarinic (M₂)** receptors (↑ K⁺ conductance, ↓ Ca²⁺ entry) → **↓ heart rate** with **negligible effect on ventricular contractility**.',
    '**Baroreceptor reflex** (stretch-activated): receptors in the **carotid sinus** (afferents in **CN IX**) and **aortic arch** (**CN X**) fire faster as BP rises; the **nucleus tractus solitarius (NTS)** (glutamate) integrates; efferents increase **vagal** output and decrease **sympathetic** output → ↓ HR, contractility and TPR. It is **very fast**, operates best near normal MAP, and is the moment-to-moment BP buffer (standing up, hemorrhage).',
    '**Chemoreceptor reflex** ("chemically" activated): **carotid and aortic bodies** respond to **↓ O₂, ↑ CO₂ and ↓ pH** (and **cyanide**); the effect is **sympathetic-driven** and **a little slower**; its main job is to drive **ventilation**. Honorable mentions: the **Bainbridge reflex** (atrial stretch → ↑ HR via sympathetic activation; abolished by cutting the vagi) and the **ventricular reflex** (ventricular stretch → parasympathetic discharge).',
    '**Hormonal influences**: **glucagon** raises cAMP via its own receptor (↑ HR and contractility; bypasses β receptors); **insulin** raises intracellular Ca²⁺ via tyrosine kinase signaling (↑ contractility); **thyroxine** increases **β-receptor number and affinity** and shifts myosin isoforms → **hyperdynamic state**. **Intrinsic** mechanisms: the **Frank-Starling** effect and **treppe** (frequency-induced potentiation: higher rate → more Ca²⁺ for troponin C).',
    '**Heart rate vs stroke volume**: increases in heart rate **always shorten diastole**, so they **reduce preload and SV**. CO = HR × SV therefore rises with HR only up to a point (~120–180 bpm), then **falls** at very high rates (tachyarrhythmias).',
  ],
  sections: [
    {
      id: 'neural',
      title: 'Neural influences on cardiac output',
      nodes: [
        {
          type: 'table',
          head: ['', 'Sympathetic', 'Parasympathetic'],
          rows: [
            ['**Transmitter**', 'Catecholamines: **epinephrine, norepinephrine**', '**Acetylcholine**'],
            ['**Receptor**', '**β₁ adrenergic** (Gs → cAMP → PKA)', '**Muscarinic (M₂)** (Gi; Gβγ)'],
            ['**Mode of action**', '↓ K⁺ conductance, **↑ Ca²⁺ permeability** (also ↑ If, beyond)', '**↑ K⁺ conductance** (IK,ACh), **↓ Ca²⁺ permeability** (↓ cAMP)'],
            ['**Cardiac effect**', '**↑ Heart rate, ↑ contractility** (also ↑ AV conduction and relaxation)', '**↓ Heart rate**; **negligible effect on (ventricular) contractility**'],
          ],
        },
        { type: 'slide', n: 4, caption: 'Neural influences on cardiac output: sympathetic catecholamines (β₁) vs parasympathetic acetylcholine (muscarinic).', identify: ['Sympathetic: β₁ adrenergic receptors', 'Parasympathetic: muscarinic receptors', 'Increased HR and contractility', 'Decreased HR, negligible contractility effect'] },
        { type: 'slide', n: 19, caption: 'The sympathetic "net" to the heart: postganglionic fibers spread over the atria and ventricles.', identify: ['Sympathetic system', 'Postganglionic fiber', 'SA node', 'AV node'] },
      ],
    },
    {
      id: 'baroreceptor',
      title: 'The baroreceptor reflex',
      nodes: [
        { type: 'svg', title: 'Baroreceptor and chemoreceptor reflex arcs', svg: baroSvg },
        {
          type: 'list',
          items: [
            '**Stimulus**: **stretch** of the arterial wall by pressure (the reflex is "stretch-activated").',
            '**Sensors**: mechanoreceptors in the **carotid sinus** (at the bifurcation of the common carotid) and the **aortic arch**.',
            '**Afferents**: carotid sinus → **carotid sinus nerve (Hering) → glossopharyngeal (CN IX)**; aortic arch → **vagus (CN X)** (beyond detail).',
            '**Integration**: **nucleus tractus solitarius (NTS)** in the medulla; primary neurotransmitter **L-glutamate**. Other afferents to the NTS include chemoreceptors and pulmonary sensors.',
            '**Efferents**: **parasympathetic** (vagus to SA and AV nodes) and **sympathetic** (heart, arterioles, veins).',
            'At rest baroreceptors fire steadily; **increased pressure → increased stretch → increased firing rate** → more vagal and less sympathetic output → BP falls back.',
          ],
        },
        { type: 'slide', n: 7, caption: 'At rest: carotid sinus baroreceptors fire at a moderate rate.', identify: ['Carotid sinus', 'Baroreceptor firing rate'] },
        { type: 'slide', n: 8, caption: 'Increased pressure → increased stretch → increased baroreceptor firing rate.', identify: ['Increased pressure', 'Increased stretch', 'Increased firing rate'] },
        { type: 'slide', n: 9, caption: 'The nucleus tractus solitarius receives afferents (baroreceptors, chemoreceptors, pulmonary sensors) and drives sympathetic and parasympathetic efferents.', identify: ['Afferents', 'NTS', 'Efferents: sympathetic and parasympathetic'] },
        { type: 'slide', n: 11, caption: 'Standing: gravity pools blood below the heart, lowering venous return and cerebral arterial pressure; the baroreflex corrects it.', identify: ['Rest (supine)', 'Standing: ↓ venous pressure and cerebral arterial pressure', 'Reflexive correction'] },
        { type: 'slide', n: 12, caption: 'Carotid sinus and aortic arch receptors; afferent firing rises with mean arterial pressure.', identify: ['Carotid sinus', 'Carotid body', 'Aortic arch', 'Aortic body', 'Firing vs mean arterial pressure'] },
        { type: 'slide', n: 13, caption: 'Baroreflex function: heart rate vs MAP is steepest (most sensitive) around normal pressures.', identify: ['Heart rate', 'Mean arterial pressure', 'Steep (sensitive) range'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Baroreflex in the clinic (beyond lecture)',
          items: [
            '**Carotid sinus massage** ↑ baroreceptor firing → ↑ vagal tone → slows AV conduction (diagnose/terminate SVT). **Carotid sinus hypersensitivity** → syncope with shaving or tight collars.',
            '**Orthostatic hypotension**: failed baroreflex (autonomic neuropathy in diabetes, Parkinson, MSA; α-blockers; hypovolemia).',
            '**Resetting**: in chronic hypertension baroreceptors **reset** to the higher pressure within days, so the baroreflex defends against acute changes but **not** long-term BP (which is renal).',
            '**Hemorrhage**: ↓ firing → ↑ sympathetic (tachycardia, vasoconstriction, venoconstriction, renin) and ↓ vagal output.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'chemoreceptor',
      title: 'The chemoreceptor reflex',
      nodes: [
        {
          type: 'list',
          items: [
            '**Peripheral chemoreceptors** in the **carotid bodies** and **aortic bodies** normally respond to **increased CO₂**, **increased acidity (↓ pH)** and **↓ O₂**. They respond **extremely vigorously to cyanide**.',
            'The response is **sympathetic-driven** (vasoconstriction, ↑ BP) and **a little slower** than the baroreflex; the dominant effect is an **increase in ventilation** (respiratory block).',
          ],
        },
        { type: 'slide', n: 15, caption: 'Carotid chemoreceptors: respond to ↑ CO₂, ↑ acidity and (extremely vigorously) to cyanide; ascending fibers to the NTS drive sympathetic discharge.', identify: ['Carotid body', 'Chemoreceptor afferents', 'NTS', 'Sympathetic discharge'] },
        { type: 'slide', n: 16, caption: 'Lecture model: ATP is abundant when O₂ and pH are normal; when O₂ is limited, CO₂ accumulates or pH is disturbed (or with cyanide), ATP depletes and the reflex is stimulated.', identify: ['ATP abundant (O₂ available)', 'ATP depleted (hypoxia, ↑ CO₂, cyanide)'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'How carotid bodies actually sense hypoxia',
          text: 'The slide proposes that ATP in the carotid body **inhibits** the afferent fibers and that ATP depletion stimulates the reflex. The accepted mechanism is nearly the reverse: in **glomus (type I) cells**, hypoxia (and acidosis) **closes O₂-sensitive K⁺ channels** (with contributions from mitochondrial signaling) → **depolarization** → voltage-gated **Ca²⁺ entry** → release of **ATP** (and ACh, dopamine), and **ATP acting on P2X2/3 receptors excites** the afferent nerve. Cyanide works by blocking mitochondrial respiration in glomus cells, mimicking hypoxia (beyond). Know: carotid bodies sense **PaO₂** (not O₂ content) mainly below **~60 mmHg**, so **anemia and CO poisoning do not strongly stimulate them**.',
        },
        {
          type: 'table',
          head: ['', 'Baroreceptor reflex', 'Chemoreceptor reflex'],
          rows: [
            ['Sensor location', '**Carotid and aortic sinuses**', '**Carotid and aortic bodies**'],
            ['Stimulus', '**Stretch** (pressure)', '**Chemical**: ↓ PO₂, ↑ PCO₂, ↓ pH, cyanide'],
            ['Main efferent drive (lecture)', '**ACh (vagal)**-driven', '**Sympathetic**-driven'],
            ['Speed', '**Very fast**', '**A little slower**'],
            ['Main role', 'Moment-to-moment BP control', 'Ventilation; BP support in severe hypoxia/hypotension'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Review: baroreceptor vs chemoreceptor reflexes (location, transmitter drive, speed, stimulus).', identify: ['Carotid sinus', 'Carotid body', 'Aortic sinus', 'Aortic body'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Both arms of the baroreflex matter',
          text: 'The review slide labels the baroreflex "ACh driven." Its **fastest** component is indeed vagal (heart rate changes within one beat), but the baroreflex also **withdraws or increases sympathetic outflow** to the heart, arterioles, veins and kidney, which is how it changes **TPR and venous return**. Block either arm (atropine or sympathetic blockade) and the reflex is blunted.',
        },
        { type: 'slide', n: 21, caption: 'Feedback gain of pressure-control mechanisms over time: baroreceptors and chemoreceptors act in seconds; CNS ischemic response; renin–angiotensin, stress relaxation and capillary shift over minutes to hours; renal volume control over days (infinite gain).', identify: ['Baroreceptor', 'Chemoreceptor', 'CNS ischemic response', 'Renin–angiotensin', 'Renal volume retention'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'CNS ischemic response and Cushing reflex (beyond lecture)',
          text: 'When cerebral perfusion falls severely (MAP < ~60 mmHg or ↑ ICP), medullary ischemia triggers the most powerful sympathetic vasoconstriction the body can produce: the **CNS ischemic response**. With rising ICP it produces the **Cushing triad**: **hypertension**, reflex **bradycardia** (baroreflex) and **irregular respirations**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'other-reflexes',
      title: 'Other cardiac reflexes',
      nodes: [
        {
          type: 'table',
          head: ['Reflex', 'Receptor', 'Afferent → efferent', 'Response'],
          rows: [
            ['**Bainbridge reflex**', '**Stretch receptors in the atria** (venous–atrial junctions)', 'Vagal afferents (lecture: "B-fibers") → **sympathetic** to the heart', '**↑ Heart rate and contractility** with ↑ venous return; abolished by cutting the vagi (so it is a reflex)'],
            ['**Ventricular (Bezold–Jarisch) reflex**', '**Stretch (and chemical) receptors in the ventricles**', 'Vagal afferents distinct from baroreceptor fibers → **parasympathetic** discharge', '**Bradycardia, vasodilation, hypotension**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Terminology for the Bainbridge reflex',
          text: 'The atrial receptors are called **type B atrial receptors** (they fire during atrial filling); the afferents are **vagal**. Bainbridge and baroreflex responses to a volume load oppose each other: the Bainbridge raises HR (atrial stretch), the baroreflex lowers HR if arterial pressure rises. Which wins depends on the starting HR; it is most evident when HR is low and volume rises quickly (beyond).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Bezold–Jarisch in practice (beyond lecture)',
          text: 'Seen with **inferior-wall MI** (ventricular receptors on the inferoposterior wall) → bradycardia and hypotension; also contributes to **vasovagal syncope** (vigorous contraction of an underfilled ventricle) and hypotension during spinal anesthesia.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'hormonal',
      title: 'Hormonal and circulating influences',
      nodes: [
        {
          type: 'table',
          head: ['Hormone', 'Setting (lecture)', 'Mechanism', 'Effect'],
          rows: [
            ['**Glucagon**', 'Stress', '**↑ cAMP** (like epinephrine) via its **own receptor**', '↑ HR and contractility'],
            ['**Insulin**', 'Diabetes', '↑ **intracellular Ca²⁺** via **tyrosine kinase** signaling', '↑ Contractility'],
            ['**Thyroxine (T₄/T₃)**', 'Thyroid state', '↑ **number and affinity of β receptors**; alters **myosin isoforms** (↑ fast α-MHC, beyond); ↑ SERCA (beyond)', '**Hyperdynamic** state: ↑ HR, contractility, CO'],
          ],
        },
        { type: 'slide', n: 26, caption: 'Glucagon (↑ cAMP via its own receptor), insulin (↑ Ca²⁺ via tyrosine kinase) and thyroxine (↑ β receptors, myosin isoforms) all raise HR and/or contractility.', identify: ['Glucagon', 'Insulin', 'Thyroxine'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Clinical pearls (beyond lecture)',
          items: [
            '**β-blocker overdose**: give **glucagon**: its receptor raises cAMP without needing β receptors (also high-dose insulin–euglycemia therapy).',
            '**Hyperthyroidism**: tachycardia, wide pulse pressure, **atrial fibrillation**, high-output heart failure; treat symptoms with **propranolol** (also ↓ T₄ → T₃ conversion).',
            '**Hypothyroidism**: bradycardia, ↓ contractility, pericardial effusion, diastolic hypertension.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'intrinsic',
      title: 'Intrinsic mechanisms',
      nodes: [
        {
          type: 'list',
          items: [
            '**Frank-Starling**: the intrinsic mechanism by which increased chamber filling increases diastolic cardiomyocyte fiber length and therefore force (the slide says "contractility"; strictly a length-dependent force increase, not an inotropic change).',
            '**Frequency-induced potentiation (Treppe, staircase, Bowditch phenomenon)**: an increased heart rate leads to **enhanced intracellular Ca²⁺ availability** for binding to **troponin C** → **enhanced contractile force**.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Frank-Starling: right atrial pressure drives cardiac output through the heart’s intrinsic length–force relationship (Guyton model).', identify: ['Right atrial pressure', 'Cardiac output', 'Heart strength'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why faster beating loads more Ca²⁺ (beyond lecture)',
          text: 'Each beat lets Ca²⁺ in through L-type channels and brings Na⁺ in with every action potential. At higher rates there is **less time between beats for NCX and PMCA to extrude Ca²⁺**, and more Na⁺ accumulates (slowing NCX). The extra Ca²⁺ is pumped into the SR by SERCA, so each subsequent release is bigger. In **failing hearts** this relation is blunted or reversed (negative staircase), because SR Ca²⁺ handling is impaired.',
        },
      ],
    },
    {
      id: 'hr-sv',
      title: 'The dynamic influence of heart rate on stroke volume',
      nodes: [
        {
          type: 'list',
          items: [
            'At rest **systole ≈ ⅓** (generating force) and **diastole ≈ ⅔** (relaxation and filling) of the cycle.',
            '**Increases in heart rate ALWAYS decrease the period of diastole** (diastole shortens far more than systole).',
            'Since the heart fills during diastole, **increases in heart rate will also decrease filling (preload) and stroke volume, always**.',
            'It is certainly true that **CO = HR × SV** and **arterial pressure = CO × TPR**. But physiologically, increases in heart rate are **destined to reduce the duration of diastole** and thus preload and SV.',
            'Result: CO rises with HR only up to a point, then **falls** as SV collapses at very high rates.',
          ],
        },
        { type: 'slide', n: 33, caption: 'Percent of the cycle spent in diastole falls as heart rate rises.', identify: ['% diastole', 'Heart rate (bpm)'] },
        { type: 'slide', n: 34, caption: 'Stroke volume falls as heart rate rises (shorter filling time).', identify: ['Stroke volume', 'Heart rate'] },
        { type: 'slide', n: 36, caption: 'Stroke volume falls continuously with heart rate, so cardiac output rises, plateaus and then falls at very high rates.', identify: ['Stroke volume', 'Cardiac output', 'Heart rate'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why exercise tachycardia does not collapse SV',
          text: 'The lecture’s curves hold HR changes in isolation (e.g., pacing). In **exercise**, sympathetic drive simultaneously **↑ contractility** (smaller ESV), **↑ venous return** (muscle pump, venoconstriction) and **speeds relaxation** (phospholamban), so SV is maintained or even rises up to moderate HRs. In **pathologic tachycardias** (SVT, rapid AF, VT) none of those helpers apply, so SV and CO fall, causing hypotension and syncope (beyond).',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Sympathetic stimulation increases heart rate and contractility through which receptor?',
      choices: [
        { text: 'α₁ adrenergic', why: 'Vascular constriction; minor cardiac role.' },
        { text: 'β₁ adrenergic', why: 'Correct. Gs → cAMP → PKA.' },
        { text: 'β₂ adrenergic', why: 'Mainly vascular and bronchial smooth muscle.' },
        { text: 'M₂ muscarinic', why: 'Parasympathetic.' },
        { text: 'Nicotinic', why: 'Ganglionic and neuromuscular.' },
      ],
      answer: 1,
      explanation: 'β₁ increases Ca²⁺ entry and If.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Acetylcholine slows the heart mainly by:',
      choices: [
        { text: 'Decreasing K⁺ conductance', why: 'It increases K⁺ conductance.' },
        { text: 'Increasing K⁺ conductance and decreasing Ca²⁺ permeability', why: 'Correct.' },
        { text: 'Increasing ventricular contractility', why: 'Negligible ventricular effect.' },
        { text: 'Activating β₁ receptors', why: 'No.' },
        { text: 'Increasing If', why: 'It decreases If (↓ cAMP).' },
      ],
      answer: 1,
      explanation: 'Muscarinic (M₂) receptors at the SA and AV nodes.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Baroreceptors in the carotid sinus are activated by:',
      choices: [
        { text: 'Low arterial PO₂', why: 'Chemoreceptor stimulus.' },
        { text: 'Stretch of the arterial wall', why: 'Correct.' },
        { text: 'High PCO₂', why: 'Chemoreceptor stimulus.' },
        { text: 'Cyanide', why: 'Chemoreceptor stimulus.' },
        { text: 'Angiotensin II', why: 'Not the primary stimulus.' },
      ],
      answer: 1,
      explanation: '↑ BP → ↑ stretch → ↑ firing.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Afferent fibers from the carotid sinus travel in which cranial nerve?',
      choices: [
        { text: 'CN V', why: 'Trigeminal.' },
        { text: 'CN VII', why: 'Facial.' },
        { text: 'CN IX (via the carotid sinus nerve of Hering)', why: 'Correct.' },
        { text: 'CN X', why: 'Aortic arch baroreceptors.' },
        { text: 'CN XII', why: 'Hypoglossal.' },
      ],
      answer: 2,
      explanation: 'Aortic arch → vagus (CN X).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f5',
      stem: 'The primary integration center for the baroreceptor reflex is the:',
      choices: [
        { text: 'Hypothalamus', why: 'Modulates, but is not the primary center.' },
        { text: 'Nucleus tractus solitarius (medulla)', why: 'Correct. Primary transmitter L-glutamate.' },
        { text: 'Cerebral cortex', why: 'No.' },
        { text: 'SA node', why: 'An effector.' },
        { text: 'Spinal cord', why: 'Efferent sympathetic neurons lie there; integration is medullary.' },
      ],
      answer: 1,
      explanation: 'The NTS also receives chemoreceptor and pulmonary afferents.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'An abrupt rise in arterial pressure triggers the baroreflex to produce:',
      choices: [
        { text: '↑ HR and ↑ TPR', why: 'That is the response to a fall in pressure.' },
        { text: '↓ HR, ↓ contractility and ↓ TPR', why: 'Correct. ↑ Vagal, ↓ sympathetic outflow.' },
        { text: '↑ Ventilation only', why: 'Chemoreceptor effect.' },
        { text: '↑ Renin release', why: 'Renin falls with less sympathetic drive.' },
        { text: 'No change in heart rate', why: 'HR falls rapidly.' },
      ],
      answer: 1,
      explanation: 'Negative feedback toward the set point.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Peripheral chemoreceptors are located in the:',
      choices: [
        { text: 'Carotid sinus and aortic arch', why: 'Baroreceptors.' },
        { text: 'Carotid bodies and aortic bodies', why: 'Correct.' },
        { text: 'Right atrium', why: 'Atrial stretch receptors.' },
        { text: 'Medulla only', why: 'Central chemoreceptors (CO₂/pH of CSF).' },
        { text: 'Juxtaglomerular apparatus', why: 'Renal.' },
      ],
      answer: 1,
      explanation: 'They respond to ↓ PO₂, ↑ PCO₂, ↓ pH and cyanide.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Compared with the baroreceptor reflex, the chemoreceptor reflex is:',
      choices: [
        { text: 'Faster and vagally driven', why: 'Reversed.' },
        { text: 'A little slower and sympathetically driven', why: 'Correct (per the lecture).' },
        { text: 'Activated by stretch', why: 'Chemically activated.' },
        { text: 'Located in the sinuses', why: 'In the bodies.' },
        { text: 'Unrelated to ventilation', why: 'Ventilation is its main effect.' },
      ],
      answer: 1,
      explanation: 'Baroreflex: very fast, stretch-activated; chemoreflex: chemical, slower.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The Bainbridge reflex produces:',
      choices: [
        { text: 'Bradycardia in response to ventricular stretch', why: 'That is the ventricular (Bezold–Jarisch) reflex.' },
        { text: 'Increased heart rate in response to atrial stretch', why: 'Correct. Abolished by cutting the vagi.' },
        { text: 'Vasoconstriction in response to hypoxia', why: 'Chemoreflex.' },
        { text: 'Decreased heart rate when arterial pressure rises', why: 'Baroreflex.' },
        { text: 'Hyperventilation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Helps match heart rate to venous return.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Glucagon increases heart rate and contractility by:',
      choices: [
        { text: 'Acting on β₁ receptors', why: 'It has its own receptor.' },
        { text: 'Raising cAMP through its own Gs-coupled receptor', why: 'Correct.' },
        { text: 'Inhibiting Na⁺/K⁺-ATPase', why: 'That is digoxin.' },
        { text: 'Raising Ca²⁺ via tyrosine kinase', why: 'That is insulin.' },
        { text: 'Increasing β-receptor number', why: 'That is thyroxine.' },
      ],
      answer: 1,
      explanation: 'Useful in β-blocker overdose.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Treppe (the staircase or Bowditch phenomenon) is:',
      choices: [
        { text: 'Increased force with increased fiber length', why: 'Frank-Starling.' },
        { text: 'Increased contractile force with increased heart rate due to greater Ca²⁺ availability', why: 'Correct.' },
        { text: 'Decreased heart rate with increased BP', why: 'Baroreflex.' },
        { text: 'Increased heart rate with atrial stretch', why: 'Bainbridge.' },
        { text: 'Tetanic summation of cardiac contractions', why: 'The heart cannot tetanize.' },
      ],
      answer: 1,
      explanation: 'An intrinsic frequency-dependent inotropic mechanism.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Increasing heart rate by pacing, with no other changes, causes:',
      choices: [
        { text: 'Longer diastole and higher stroke volume', why: 'Diastole shortens.' },
        { text: 'Shorter diastole, lower preload and lower stroke volume', why: 'Correct.' },
        { text: 'No change in stroke volume', why: 'SV falls.' },
        { text: 'Continuously rising cardiac output at any rate', why: 'CO falls at very high rates.' },
        { text: 'Longer systole', why: 'Systole shortens slightly.' },
      ],
      answer: 1,
      explanation: 'Increases in heart rate always decrease the period of diastole.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 72-year-old man with diabetic autonomic neuropathy stands up and becomes lightheaded. Supine BP 138/82, HR 70; standing BP 96/58, HR 72. Which failure explains this?',
      choices: [
        { text: 'Failure of the baroreceptor reflex to increase sympathetic output on standing', why: 'Correct. No compensatory tachycardia or vasoconstriction.' },
        { text: 'Excess vagal tone', why: 'Would lower HR.' },
        { text: 'Chemoreceptor overactivity', why: 'Would raise BP.' },
        { text: 'Bainbridge reflex activation', why: 'Would raise HR.' },
        { text: 'Increased venous return', why: 'Venous return falls on standing.' },
      ],
      answer: 0,
      explanation: 'Neurogenic orthostatic hypotension: falling BP without rising HR.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 26-year-old woman has palpitations; ECG shows a narrow-complex regular tachycardia at 180 bpm. Right carotid sinus massage terminates it. What is the mechanism?',
      choices: [
        { text: 'Stimulating carotid sinus baroreceptors increases vagal output, slowing AV nodal conduction', why: 'Correct.' },
        { text: 'Stimulating carotid body chemoreceptors increases sympathetic tone', why: 'Would speed the heart.' },
        { text: 'Reducing venous return', why: 'Not the mechanism.' },
        { text: 'Blocking β₁ receptors', why: 'No drug was given.' },
        { text: 'Activating the Bainbridge reflex', why: 'Would raise HR.' },
      ],
      answer: 0,
      explanation: 'The brain interprets the massage as high BP and responds with vagal discharge.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 50-year-old man takes an intentional overdose of propranolol and presents with HR 38 and BP 70/40, unresponsive to atropine. Which agent can raise HR and contractility independently of β receptors, and how?',
      choices: [
        { text: 'Glucagon, which raises cAMP through its own receptor', why: 'Correct.' },
        { text: 'Epinephrine, because it bypasses β receptors', why: 'Epinephrine acts on β receptors, which are blocked.' },
        { text: 'Digoxin, by raising cAMP', why: 'Digoxin inhibits Na⁺/K⁺-ATPase and slows AV conduction.' },
        { text: 'Insulin, by blocking K⁺ channels', why: 'High-dose insulin helps via metabolic and Ca²⁺ effects, not K⁺ channel block.' },
        { text: 'Acetylcholine', why: 'Would slow the heart.' },
      ],
      answer: 0,
      explanation: 'Glucagon is the classic antidote for β-blocker toxicity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 38-year-old woman with Graves disease has HR 118, BP 152/58 and a hyperdynamic precordium. Which mechanism explains her increased cardiac contractility and rate?',
      choices: [
        { text: 'Thyroid hormone increases β-receptor number and affinity and shifts myosin isoforms', why: 'Correct. A hyperdynamic state.' },
        { text: 'Thyroid hormone blocks muscarinic receptors', why: 'No.' },
        { text: 'Increased afterload', why: 'TPR is typically reduced.' },
        { text: 'Increased vagal tone', why: 'Would slow the heart.' },
        { text: 'Baroreflex failure', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'β-blockers (propranolol) control the adrenergic symptoms.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 64-year-old woman with paroxysmal atrial fibrillation has a ventricular rate of 170 bpm and becomes hypotensive (82/50). Her stroke volume is markedly reduced. Why?',
      choices: [
        { text: 'The very high rate shortens diastole, reducing ventricular filling (preload) and stroke volume; the atrial kick is also lost', why: 'Correct.' },
        { text: 'High rate increases preload', why: 'Filling time falls.' },
        { text: 'High rate increases afterload', why: 'Not the main mechanism.' },
        { text: 'Treppe decreases contractility', why: 'Treppe increases force (in normal hearts).' },
        { text: 'Baroreflex causes bradycardia', why: 'HR is high.' },
      ],
      answer: 0,
      explanation: 'CO falls at very high rates despite CO = HR × SV.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 58-year-old man has an acute inferior-wall MI. Shortly after, his HR is 42 and BP 78/48, with warm extremities. Which reflex most likely contributes?',
      choices: [
        { text: 'Bezold–Jarisch (ventricular) reflex: ventricular receptors trigger parasympathetic discharge and vasodilation', why: 'Correct.' },
        { text: 'Bainbridge reflex', why: 'Would raise HR.' },
        { text: 'Chemoreceptor reflex', why: 'Would raise sympathetic tone.' },
        { text: 'Cushing reflex', why: 'Requires raised ICP.' },
        { text: 'Baroreceptor reflex to hypotension', why: 'Would cause tachycardia.' },
      ],
      answer: 0,
      explanation: 'Inferior MI also often involves the RCA, which supplies the SA and AV nodes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old man is brought from a house fire with confusion and lactic acidosis. His PaO₂ is 95 mmHg. A student says the carotid bodies should be silent because PaO₂ is normal. What is wrong with this reasoning?',
      choices: [
        { text: 'Cyanide from burning plastics blocks mitochondrial respiration in glomus cells, strongly stimulating chemoreceptors despite a normal PaO₂', why: 'Correct. Chemoreceptors respond extremely vigorously to cyanide.' },
        { text: 'Carotid bodies respond only to O₂ content, which is low', why: 'They sense PaO₂, not content.' },
        { text: 'Baroreceptors detect cyanide', why: 'Baroreceptors detect stretch.' },
        { text: 'Carotid bodies are inhibited by acidosis', why: 'Acidosis stimulates them.' },
        { text: 'Nothing; the carotid bodies are silent', why: 'They are stimulated by cyanide and acidosis.' },
      ],
      answer: 0,
      explanation: 'Treat suspected cyanide toxicity with hydroxocobalamin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 49-year-old woman with long-standing hypertension (BP 168/100) has a normal heart rate. Her baroreceptors are not producing a strong reflex to lower her BP. Why?',
      choices: [
        { text: 'Baroreceptors reset to the chronically elevated pressure, so they defend the new level rather than normal BP', why: 'Correct. Long-term BP is set by renal volume control.' },
        { text: 'Baroreceptors are destroyed by hypertension', why: 'They reset rather than disappear.' },
        { text: 'Chemoreceptors override baroreceptors', why: 'Not the mechanism.' },
        { text: 'The NTS stops releasing glutamate', why: 'No.' },
        { text: 'High BP stimulates the Bainbridge reflex', why: 'Unrelated.' },
      ],
      answer: 0,
      explanation: 'The baroreflex buffers acute changes; the kidney sets long-term pressure.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
