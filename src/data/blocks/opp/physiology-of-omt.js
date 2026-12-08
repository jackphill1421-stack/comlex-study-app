// Source: OPP/KMP26 - Physiology of OMT.pptx — Kristie Petree, DO (75 slides; Part I Nociception, Pain and Neuromuscular Reflexes; Part II The Autonomic System and Facilitation)
// Content marked beyondLecture is board-standard material not on the slides.

const arcSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Viscerosomatic reflex and spinal facilitation loop">
<style>
.vs-t{fill:var(--ink);font-size:13px;font-weight:700}
.vs-s{fill:var(--muted);font-size:11px}
</style>
<rect x="250" y="110" width="180" height="120" rx="10" fill="var(--fill2)" stroke="var(--line)" stroke-width="2"/>
<text class="vs-t" x="340" y="134" text-anchor="middle">Spinal cord segment</text>
<text class="vs-s" x="340" y="152" text-anchor="middle">dorsal horn interneurons get</text>
<text class="vs-s" x="340" y="166" text-anchor="middle">visceral AND somatic input</text>
<text class="vs-t" x="340" y="196" text-anchor="middle" fill="var(--c1)">FACILITATED</text>
<text class="vs-s" x="340" y="212" text-anchor="middle">lower firing threshold</text>
<rect x="20" y="40" width="170" height="64" rx="8" fill="var(--fill3)" stroke="var(--c5)" stroke-width="2"/>
<text class="vs-t" x="105" y="66" text-anchor="middle">Diseased organ</text>
<text class="vs-s" x="105" y="84" text-anchor="middle">visceral nociceptors fire</text>
<path d="M190 72 C 230 72, 240 110, 255 130" stroke="var(--c5)" stroke-width="2.5" fill="none" marker-end="url(#vsA)"/>
<text class="vs-s" x="196" y="58">visceral afferents (with sympathetics)</text>
<rect x="490" y="40" width="170" height="64" rx="8" fill="var(--fill4)" stroke="var(--c3)" stroke-width="2"/>
<text class="vs-t" x="575" y="66" text-anchor="middle">Sympathetic efferent</text>
<text class="vs-s" x="575" y="84" text-anchor="middle">↑ outflow to segment</text>
<path d="M430 130 C 450 110, 460 72, 490 72" stroke="var(--c3)" stroke-width="2.5" fill="none" marker-end="url(#vsA)"/>
<rect x="490" y="240" width="170" height="80" rx="8" fill="var(--fill1)" stroke="var(--c6)" stroke-width="2"/>
<text class="vs-t" x="575" y="264" text-anchor="middle">Motor efferent</text>
<text class="vs-s" x="575" y="282" text-anchor="middle">tonic paraspinal</text>
<text class="vs-s" x="575" y="296" text-anchor="middle">hypertonicity = TART</text>
<text class="vs-s" x="575" y="310" text-anchor="middle">(e.g., MI → T1–T4/5)</text>
<path d="M430 210 C 455 240, 465 270, 490 275" stroke="var(--c6)" stroke-width="2.5" fill="none" marker-end="url(#vsA)"/>
<rect x="20" y="240" width="170" height="80" rx="8" fill="var(--fill5)" stroke="var(--c1)" stroke-width="2"/>
<text class="vs-t" x="105" y="264" text-anchor="middle">Somatic afferents</text>
<text class="vs-s" x="105" y="282" text-anchor="middle">spindles + nociceptors</text>
<text class="vs-s" x="105" y="296" text-anchor="middle">from the tight, hypoxic</text>
<text class="vs-s" x="105" y="310" text-anchor="middle">muscle feed back in</text>
<path d="M490 300 C 380 345, 260 345, 190 300" stroke="var(--c6)" stroke-width="2" fill="none" stroke-dasharray="6 5"/>
<path d="M150 240 C 180 225, 220 215, 250 205" stroke="var(--c1)" stroke-width="2.5" fill="none" marker-end="url(#vsA)"/>
<text class="vs-s" x="270" y="352">self-sustaining loop: SD maintains the facilitated segment</text>
<defs><marker id="vsA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
</svg>`

export default {
  summary: [
    '**Nociception ≠ pain.** Nociception is activation of small-caliber afferents (**Aδ**: thinly myelinated, fast, sharp, well-localized; **C-polymodal**: unmyelinated, slow, burning, poorly localized) by mechanical, thermal or chemical stimuli. **Pain** is the brain\'s subjective, network-generated experience. They can be dissociated. **No nociceptive fibers** in articular/hyaline cartilage, nucleus pulposus or CNS parenchyma; the **outer ⅓ of the disc** is innervated.',
    '**Primary hyperalgesia** = peripheral sensitization at the injury site. **Secondary hyperalgesia** and **allodynia** = **central sensitization** (pain outside the injured area; non-noxious stimuli hurt). The **axon reflex** releases **substance P and CGRP** antidromically → vasodilation, permeability → **triple response (redness, swelling, pain)**. **Bradykinin sensitizes** (tenderness); **substance P activates** (pain without tenderness). **Hypoxia/ischemia** sensitizes nociceptors and silences muscle spindles.',
    '**Muscle spindle** (parallel, **Ia + II**, **monosynaptic**) senses **length** → contracts the stretched muscle, reciprocally inhibits the antagonist (patellar reflex). **Golgi tendon organ** (in series, **Ib**, polysynaptic) senses **tension** → **autogenic inhibition** of the same muscle. **Gamma motor neurons** set spindle sensitivity; **alpha** drive contraction. ⚠ The lecture pairs spindle → muscle energy and GTO → counterstrain; most board sources teach the reverse (see the warning).',
    '**ANS:** sympathetic = **thoracolumbar T1–L2** (intermediolateral cell column; chain ganglia lie **anterior to the rib heads, behind the pleura**); parasympathetic = **craniosacral** (CN III, VII, IX, X + **S2–S4**), ganglia near the organ, **no parasympathetic supply to the extremities**. Exception: the **adrenal medulla** gets preganglionics directly.',
    '**Viscerosomatic reflex:** visceral afferents converge on dorsal horn interneurons with somatic input → **sympathetic + motor** efferents fire → paraspinal hypertonicity in the **segmentally related** area (MI → **T1–T4/5**). **Spinal facilitation** = a neuron pool held at **subthreshold excitation**, so less input fires it; it is **self-sustaining** and keeps muscles hypertonic. **TART** diagnoses somatic dysfunction (lecture: at least one finding).',
  ],

  sections: [
    {
      id: 'nociception',
      title: 'Nociception and pain',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why separate nociception from pain',
          items: [
            '**Nociception:** activation of **small-caliber primary afferents** by mechanical, thermal or chemical stimuli. Signals relayed through the cord to the brainstem start the **neurogenic inflammatory cycle** and protective reflexes in the **autonomic, endocrine and immune** systems.',
            '**Pain:** an unpleasant sensation generated by a **network** shaped by past physical and emotional experience. The cortex links autonomic responses with emotion and affect to create the subjective experience.',
            'Because they are separate: people can have **trauma without pain**, and **pain without ongoing peripheral nociception**.',
          ],
        },
        {
          type: 'table',
          title: 'Nociceptor types',
          head: ['', '**Aδ mechanical nociceptors**', '**C-polymodal nociceptors**'],
          rows: [
            ['Stimulus', 'Mechanical injury with tissue damage', '**Mechanical, thermal and chemical**'],
            ['Number / size', 'Small but numerous', 'Larger but fewer'],
            ['Myelin', '**Thinly myelinated**', '**Unmyelinated**'],
            ['Speed / quality', '**Fast**; sharp, well-localized, acute pain', '**Slow**; burning, aching, poorly localized'],
            ['Cutaneous receptive field', '2–30 small sensitive spots, each 50–180 µm', '1–2 spots, each 1–2 mm²'],
          ],
          caption: '**Chemonociceptors** respond to chemicals such as **bradykinin, H⁺ ions** and insect venoms.',
        },
        {
          type: 'table',
          title: 'Where nociceptive fibers are (and are not)',
          head: ['Innervated', 'NOT innervated by small-caliber fibers'],
          rows: [
            ['Epidermis, dermis, fascia, nerves, blood vessels, muscles, tendons, ligaments, joints, **outer ⅓ of intervertebral discs**, around organs', '**Articular cartilage, hyaline cartilage, nucleus pulposus, CNS parenchyma**'],
          ],
          caption: 'So pain in "degenerative" joints or discs comes from the capsule, bone, ligaments or outer annulus, not from the cartilage or nucleus itself.',
        },
        {
          type: 'table',
          title: 'Terms to know',
          head: ['Term', 'Definition', 'Mechanism'],
          rows: [
            ['**Primary hyperalgesia**', 'Nociceptors become more sensitive with repeated stimulation; **only at the site of acute injury**', '**Peripheral** sensitization (protective)'],
            ['**Secondary hyperalgesia**', 'Pain **outside** the area of stimulation', '**Central** sensitization'],
            ['**Allodynia**', '**Non-noxious** stimuli cause pain', '**Central** sensitization'],
            ['Hyperesthesia', 'Increased sensitivity to any sensory stimulus (sound, touch, pain, temperature)', '—'],
            ['Paresthesia', 'Spontaneous abnormal, usually nonpainful sensation (burning, pricking)', 'Central or peripheral lesions'],
            ['Anesthesia', 'Loss of sensation', 'Drug depression of nerve function or neurogenic dysfunction'],
          ],
        },
      ],
    },

    {
      id: 'axon',
      title: 'Axon reflexes, sensitization, hypoxia and joint receptors',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The axon reflex',
          items: [
            'A sensory ending is stimulated; instead of going only to the CNS, the impulse travels **antidromically** along neighboring branches of the **same sensory neuron**.',
            'Those branches release **substance P** and **calcitonin gene-related peptide (CGRP)** → **vasodilation** and **increased capillary permeability** → the **"triple response": redness, swelling, pain**.',
            'It also releases **cytokines**, which stimulate the **hypothalamic-pituitary axis**, increase sensory afferent activation and alter pain thresholds. Systemic proinflammatory cytokines trigger **glial** cytokine release → **hyperalgesia**, arousal-system activation and altered **neuro-endocrine-immune** function.',
            'Nociceptor stimulation also evokes brainstem **arousal** and general adaptation responses that alter endocrine and immune function.',
          ],
        },
        {
          type: 'table',
          title: 'Activation vs sensitization',
          head: ['', 'Example mediator', 'Clinical result'],
          rows: [
            ['**Activated without sensitization**', '**Substance P**: activates muscle nociceptors but does not lower the mechanical threshold', '**Subjective pain without tenderness**'],
            ['**Sensitized without activation**', '**Bradykinin**: lowers the mechanical threshold so touch or moderate pressure hurts', '**Tenderness without prior subjective pain**'],
          ],
          caption: 'This is why a patient may have a tender point on exam that "never hurt" until you pressed it.',
        },
        {
          type: 'list',
          title: 'Hypoxia and ischemia',
          items: [
            'Mechanical deformation can trigger nociception **without** inflammation. Tissue damage involving nociceptors can create **edema** with vasodilation and congestion that **reduces blood flow**.',
            '**Hypoxia** sensitizes nociceptors and **lowers mechanoreceptor thresholds**, turning an innocuous mechanical stimulus into a nociceptive one. Both deformation and hypoxia cause **tenderness**.',
            'Hypoxia **reduces or silences muscle spindle discharge**; prolonged hypoxia can **damage spindle receptors** and alter motor coordination.',
            '**Ischemia** (local anemia/hypoxia from mechanical obstruction of blood supply) releases **H⁺ ions and bradykinin** → pain; it decreases or eliminates spindle activity.',
          ],
        },
        {
          type: 'list',
          title: 'Joint capsule mechanoreceptors',
          items: [
            'Nociceptors should **not** fire with weak local pressure, normal contractions or normal ranges of motion.',
            'Capsular mechanoreceptors become more sensitive at **extremes of joint angle**, with **inflammation**, and with **increased fluid pressure**.',
            'Their stimulation causes **reflex inhibition of muscle contraction** (protection from further joint irritation). **Articular restriction (= somatic dysfunction)** increases mechanoreceptor sensitivity and can inhibit **slow-twitch** fibers (Richardson & Jull) → **muscle imbalance**: some muscles tight, others weak, inefficient movement.',
          ],
        },
        {
          type: 'table',
          title: 'Articular restriction → predictable muscle inhibition',
          head: ['Restricted joint', 'Inhibited muscle'],
          rows: [
            ['**Sacroiliac joint**', '**Ipsilateral gluteus maximus**'],
            ['**Acetabulum (hip)**', '**Gluteus medius**'],
            ['**Zygapophyseal (facet)**', '**Multifidus**'],
            ['**Knee**', '**Rectus femoris**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'End result: how SD sustains itself',
          text:
            'Reflex muscle tightness → **increased intramuscular pressure** → **hypoxia** → nociceptor sensitization and **sustained nociceptive activation** → the **TART** findings you palpate.',
        },
        { type: 'slide', n: 26, caption: 'End result in the body: reflex muscle tightness, hypoxia and sustained nociception produce palpable TART.', identify: ['Increased intramuscular pressure → hypoxia', 'Sustained nociceptive activation'] },
      ],
    },

    {
      id: 'reflexes',
      title: 'Neuromuscular reflexes: muscle spindle and Golgi tendon organ',
      nodes: [
        {
          type: 'list',
          items: [
            '**Alpha motor neurons** innervate **extrafusal** fibers and produce contraction; one alpha neuron + its fibers = a **motor unit**.',
            '**Gamma motor neurons** innervate **intrafusal** fibers of the spindle and **calibrate spindle sensitivity** → muscle tone and proprioception.',
            'Nociceptors do **not** directly activate gamma motor neurons; they send afferents to the CNS, and the resulting efferent output **indirectly** changes gamma activity.',
          ],
        },
        {
          type: 'table',
          head: ['', '**Muscle stretch (spindle) reflex**', '**Golgi tendon reflex**'],
          rows: [
            ['Receptor', 'Muscle spindle', 'Golgi tendon organ (collagen at the musculotendinous junction)'],
            ['Location', '**Parallel** to extrafusal fibers', '**In series** (tendon)'],
            ['Senses', '**Length** and rate of stretch', '**Tension** and rate of change in tension'],
            ['Afferents', '**Ia and II**', '**Ib**'],
            ['Synapses', '**Monosynaptic**', '**Polysynaptic** (Ib → inhibitory interneuron)'],
            ['Effect on same muscle', '**Contraction**; reciprocal inhibition relaxes the antagonist', '**Inhibits contraction (autogenic inhibition)**; facilitates the antagonist'],
            ['Protects against', 'Overstretch', 'Over-tension'],
            ['Example', '**Patellar reflex**', 'Sudden relaxation when lifting a weight that is too heavy'],
            ['Lecture links it to', 'Muscle energy', 'Counterstrain'],
          ],
          caption: 'Both maintain tone and posture and allow smooth, coordinated movement. The GTO acts in the opposite way to the spindle.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs board sources: which reflex underlies which technique',
          items: [
            'The lecture says the spindle reflex is "primarily engaged during **muscle energy**" and the GTO reflex "primarily engaged during **counterstrain**."',
            'Most board sources (Savarese/OMT Review, FOM) teach it the other way: **muscle energy (post-isometric relaxation) relies on the GTO** (autogenic inhibition after an isometric contraction); MET\'s **reciprocal inhibition** variant uses the spindle circuit (Ia inhibitory interneuron to the antagonist).',
            '**Counterstrain** is explained by the **muscle spindle**: holding the muscle passively shortened lets the hyperactive spindle and **gamma gain reset** (Korr\'s inappropriate proprioceptive reflex).',
            'For school exams, answer the lecture\'s way. For COMLEX, use **MET ↔ GTO / reciprocal inhibition** and **counterstrain ↔ spindle/gamma**.',
          ],
        },
        {
          type: 'list',
          title: 'Spindle reflex circuits (lecture: used in muscle energy)',
          items: [
            '**Reciprocal inhibition:** gentle contraction of the agonist reflexly relaxes its antagonist (right biceps contracts → right triceps relaxes).',
            '**Crossed extensor reflex:** stimulating a muscle on one side activates the antagonistic group on the opposite side (right biceps flexes → left triceps extends).',
            'Spindles can contribute to myofascial injury by **over- or under-activation** and can **reset their set point**, changing tone. Injured fibers usually become **inhibited**.',
          ],
        },
        {
          type: 'list',
          title: 'Patellar tendon reflex step by step',
          ordered: true,
          items: [
            'Knee at 90° puts the quadriceps in a relatively stretched position.',
            'The hammer strike suddenly elongates the spindle; stretch of its equatorial region increases **Ia** firing.',
            'Ia fibers synapse directly on **alpha motor neurons** to the quadriceps.',
            'The quadriceps contracts → **knee extension**.',
          ],
        },
      ],
    },

    {
      id: 'ans',
      title: 'Autonomic nervous system',
      nodes: [
        {
          type: 'list',
          items: [
            'Maintains **homeostasis of the internal environment**; rapidly regulates involuntary functions (respiration, heart rate, BP, temperature, glandular secretion, digestion, reproduction).',
            'Controlled by the **spinal cord, brainstem and hypothalamus**. Three divisions: **sympathetic, parasympathetic, enteric**. Most viscera get both sympathetic and parasympathetic fibers for precise control.',
            'Two-neuron pathway: **preganglionic (myelinated)** → **postganglionic (unmyelinated)**. **Exception: the adrenal medulla** receives preganglionic fibers directly, with **no postganglionic neuron**.',
          ],
        },
        {
          type: 'table',
          head: ['', '**Sympathetic (thoracolumbar)**', '**Parasympathetic (craniosacral)**'],
          rows: [
            ['Preganglionic origin', '**Intermediolateral cell column, T1–L2**', '**Brainstem (CN III, VII, IX, X)** and **S2–S4**'],
            ['Preganglionic path', 'Ventral root → **white ramus** → chain ganglion; one fiber diverges to **many** postganglionics', 'Ventral roots → pelvic nerves → terminal ganglia; one fiber reaches only **1–2** postganglionics'],
            ['Ganglia', '**Paravertebral chain** (T1–L2) and **prevertebral** ganglia', '**Near or within the target organ**'],
            ['Postganglionic', 'Long; some go to organs, some rejoin spinal nerves via **gray rami** to vessels, sweat glands, arrector pili', 'Short, near or in the organ'],
            ['Extremities', 'Yes (cervical ganglia → UE/head; lumbar splanchnics → LE)', '**None**'],
            ['Role', '**Fight or flight**; manage external stress', '**Rest and digest**; internal maintenance'],
          ],
        },
        {
          type: 'table',
          title: 'Direct effects',
          head: ['Target', 'Sympathetic', 'Parasympathetic'],
          rows: [
            ['Pupil', 'Dilates', 'Constricts'],
            ['Glands', 'Sweating', 'Copious secretions (nose, etc.)'],
            ['Blood vessels', 'Constricts most', 'Little effect'],
            ['Heart', '↑ rate and contractile force', '↓ rate; ↓ force (especially atria)'],
            ['Bronchi', 'Dilate', '—'],
            ['Gut', '↓ peristalsis', '↑ peristalsis'],
            ['Liver', 'Releases glucose', '—'],
            ['Detrusor', 'Relaxes', 'Contracts'],
            ['Sexual', 'Ejaculation', 'Erection'],
            ['Basal metabolism', 'Increased', 'No effect'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Where the sympathetic chain sits — why rib raising works',
          items: [
            'The chain ganglia lie **anterior to the junction of the rib head and neck, posterior to the pleura**. Fibers exit with somatic motor axons through the intervertebral foramina.',
            { text: '**Rib raising** at the rib angles mobilizes the rib heads and is thought to normalize (initially stimulate, then reduce) sympathetic tone to the segmentally related viscera, e.g., postoperative ileus, pneumonia.', beyondLecture: true },
            { text: '**Parasympathetic** treatment targets the **OA/suboccipital** region (vagus exits the jugular foramen next to it) and the **sacrum** (S2–S4 pelvic splanchnics).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 45, caption: 'Sympathetic (thoracolumbar) pathway.', identify: ['Preganglionics from T1–L2', 'Paravertebral chain and prevertebral ganglia', 'Gray rami to vessels, sweat glands, arrector pili'] },
        { type: 'slide', n: 46, caption: 'Parasympathetic (craniosacral) pathway.', identify: ['Cranial nerves III, VII, IX, X', 'S2–S4 pelvic splanchnics', 'Ganglia near or within the organ'] },
        { type: 'slide', n: 51, caption: 'Sympathetic chain in front of the rib heads.', identify: ['Chain ganglia anterior to the rib head–neck junction', 'Posterior to the pleura'] },
      ],
    },

    {
      id: 'viscerosomatic',
      title: 'Segmentalization, viscerosomatic reflexes and facilitation',
      nodes: [
        {
          type: 'p',
          text:
            'The sympathetic system is **segmental**: visceral afferents travel with the sympathetic fibers back to the **same cord segments** that supply the organ. **Painful stimuli from viscera return to the cord via the sympathetics.** This is a **two-way street**: sympathetics affect organs, and organs affect the sympathetic segments.',
        },
        {
          type: 'table',
          title: 'Autonomic innervation of the viscera (lecture chart)',
          head: ['Viscera', 'Sympathetic (cord levels)', 'Parasympathetic'],
          rows: [
            ['Head and neck', '**T1–4**', 'CN III, VII, IX, X'],
            ['**Heart**', '**T1–5**', 'Vagus'],
            ['**Lung**', '**T2–7**', 'Vagus'],
            ['Esophagus', 'T3–6', 'Vagus'],
            ['**Stomach, liver, gallbladder, spleen, pancreas, duodenum** (before ligament of Treitz)', '**T5–9**', 'Vagus'],
            ['Jejunum, ileum, ascending colon + proximal ⅔ transverse colon, **appendix**', '**T10–11**', 'Vagus'],
            ['Distal ⅓ transverse colon, descending and sigmoid colon, rectum', '**T12–L2**', '**S2–4**'],
            ['**Kidneys**', '**T10–L1**', 'Vagus'],
            ['Adrenal medulla', 'T10–11', 'Vagus'],
            ['Upper ureters', 'T10–11', 'Vagus'],
            ['Lower ureters', 'T12–L1', 'S2–4'],
            ['Bladder', 'T11–L2', 'S2–4'],
            ['Gonads', 'T10–11', 'S2–4'],
            ['Uterus and cervix', 'T10–L2', 'S2–4'],
            ['Erectile tissue (penis, clitoris)', 'T11–L2', 'S2–4'],
            ['Prostate', 'T11–L2', 'S2–4'],
            ['Upper extremities', '**T2–7**', 'None'],
            ['Lower extremities', '**T10–L2**', 'None'],
          ],
          caption: 'The **splenic flexure** is where vagal supply ends and **S2–S4** begins. The same chart is the "where to look for TART" chart.',
        },
        { type: 'slide', n: 53, caption: 'Lecture chart of sympathetic and parasympathetic levels for each organ.', identify: ['T5–9 upper GI', 'T10–11 small bowel and proximal colon', 'T12–L2 distal colon and pelvis'] },
        { type: 'svg', title: 'Viscerosomatic reflex and the facilitated segment', svg: arcSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Viscerosomatic reflex',
          items: [
            'Disease or irritation of an organ causes **reflex dysfunction of a segmentally related musculoskeletal region**.',
            'Visceral nociceptors → dorsal horn → **interneurons** that also receive **somatic** nociceptive input → excite **both motor and sympathetic efferents** → **tonic activation** of paraspinal muscles in that segment.',
            'Example from the lecture: **myocardial infarction → T1–T4 paraspinal hypertonicity** (the chart gives the heart T1–T5; the practice question answer is **T1–T5**).',
          ],
        },
        {
          type: 'table',
          title: 'Reflex arcs',
          head: ['Arc', 'Definition', 'Lecture example'],
          rows: [
            ['**Viscero-somatic**', 'Visceral stimulus → somatic reflex response', '**Ulcerative colitis** → reflex changes in paravertebral muscles at **T10–L2**'],
            ['**Somato-visceral**', 'Somatic stimulus → visceral response', '**T2 somatic dysfunction → tachycardia**'],
            ['**Viscero-visceral**', 'Visceral stimulus → visceral response', '**Oculocardiac reflex**: pressure on the eyeball → reflex **bradycardia**'],
            ['**Somato-somatic**', 'Somatic stimulus → somatic response', '**Sacral dysfunction → gastrocnemius hypertonicity**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Spinal facilitation (AOA Glossary)',
          items: [
            'A pool of neurons (premotor, motor or preganglionic sympathetic) kept in **partial (subthreshold) excitation**, so **less afferent input** is needed to make it fire.',
            'Causes: **sustained increase in afferent input**, **aberrant patterns of input**, or changes **within the neurons or their chemical environment**. Once established, it can be **sustained by normal CNS activity**.',
            'A facilitated area has a **lower threshold for irritation** when other structures are stimulated. Somatosomatic or viscerosomatic reflexes can activate it.',
            'These segments are **chronically hyperirritable and hyper-responsive**; their muscles stay **hypertonic**, which **restricts spinal motion**.',
            'Still: somatic components of disease are not just manifestations of disease; they also **help maintain the disease state**.',
          ],
        },
        { type: 'slide', n: 56, caption: 'Visceral nociceptors converging with somatic input on dorsal horn interneurons.', identify: ['Visceral afferent to the dorsal horn', 'Interneuron to motor and sympathetic efferents'] },
        { type: 'slide', n: 58, caption: 'Spinal facilitation.', identify: ['Neuron pool held at subthreshold excitation'] },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Viscerosomatic findings are usually **acute** (warm, moist, boggy, red skin, tender) when the organ problem is acute. They are typically more **unilateral** for paired or lateral organs (e.g., gallbladder on the **right** T5–9, heart **left** T1–5).',
            '**Chapman reflex points** are anterior and posterior fascial nodules from viscerosomatic reflexes; they are part of the neurological model.',
          ],
        },
      ],
    },

    {
      id: 'omm',
      title: 'OMM, OMT, somatic dysfunction and the five models',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition'],
          rows: [
            ['**OMM**', 'Applying osteopathic philosophy, structural diagnosis and OMT to diagnose and manage the patient'],
            ['**OMT**', 'The therapeutic application of **manually guided forces** by an osteopathic physician to improve physiologic function and/or support homeostasis altered by **somatic dysfunction**'],
            ['**Somatic dysfunction**', '"Impaired or altered function of related components of the somatic (body framework) system: skeletal, arthrodial and myofascial structures, and their related vascular, lymphatic and neural elements." Treatable with OMT. **Not a "bone out of place."**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'TART threshold',
          text:
            'This lecture says **at least ONE** of the four TART criteria (Tenderness, Asymmetry, Restricted motion, Tissue texture change) makes the diagnosis. The Somatic Dysfunction lecture\'s practice material implies **two**, and its vignette rejects tenderness alone. Most texts require **more than one finding, with R or T preferred**. On an exam, choose the answer with the most TART findings.',
        },
        {
          type: 'list',
          title: 'Goals of OMT',
          items: [
            'Restore range of motion',
            'Optimize physiologic function',
            'Normalize biomechanical motion and neuro-lymphatic reflexes',
            'Decrease pain',
            'Increase function',
            'Serve as an **adjunct** to other medical and surgical interventions',
          ],
        },
        {
          type: 'list',
          title: 'Five models of osteopathic care',
          items: [
            'Biomechanical-structural', '**Neurological (autonomic)**', 'Respiratory-circulatory (fluidic)', 'Metabolic-nutritional (metabolic-energy)', 'Behavioral-biopsychosocial',
          ],
        },
        { type: 'slide', n: 68, caption: 'The musculoskeletal system as the core that links the five models.', identify: ['Musculoskeletal system at the center', 'Somatic dysfunction can affect all five models'] },
        {
          type: 'callout',
          variant: 'omm',
          title: 'The neurological model',
          items: [
            'Views the patient through **impairments of neural function** that cause or are caused by changes in the other four models.',
            'Considers **spinal facilitation, proprioception, the ANS and nociceptor activity** and their effect on the **neuroendocrine-immune network**.',
            '**Goals:** autonomic balance, address neural reflex activity, **remove facilitated segments**, decrease afferent signals, relieve pain.',
            '**Techniques:** removing segmental dysfunction, **counterstrain**, **Chapman reflex points**.',
          ],
        },
        {
          type: 'table',
          title: 'Neurologic model treatment goals',
          head: ['Situation', 'Goal'],
          rows: [
            ['Reflex driven by **visceral** disease', '**Treat the underlying visceral pathology**'],
            ['Reflex driven by **somatic dysfunction**', 'Removing the SD **can be curative**'],
            ['SD **plus** other pathology', 'Removing SD **lessens symptoms and assists healing**'],
            ['Facilitated segments', 'Remove/improve SD'],
          ],
          caption: 'Appropriate OMT: **direct or indirect**, whatever fits the patient.',
        },
        {
          type: 'p',
          text:
            '**Types of OMT (lecture list):** articulatory, balanced ligamentous tension (BLT), cranial, facilitated positional release (FPR), fascial distortion model (FDM), HVLA, lymphatic, muscle energy, myofascial release, soft tissue, Still technique, strain-counterstrain, visceral.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nociceptor type is unmyelinated, responds to mechanical, thermal and chemical stimuli, and signals burning, poorly localized pain?',
      choices: [
        { text: 'Aδ mechanical nociceptor', why: 'Thinly myelinated, fast, sharp, well-localized.' },
        { text: 'C-polymodal nociceptor', why: 'Correct.' },
        { text: 'Ia afferent', why: 'Muscle spindle primary.' },
        { text: 'Ib afferent', why: 'Golgi tendon organ.' },
        { text: 'Aβ afferent', why: 'Touch/vibration (beyond lecture).' },
      ],
      answer: 1,
      explanation: '**C-polymodal**: unmyelinated, slow, burning/aching, poorly localized, larger receptive fields.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which tissue does NOT receive small-caliber nociceptive fibers?',
      choices: [
        { text: 'Outer third of the annulus fibrosus', why: 'Innervated.' },
        { text: 'Joint capsule', why: 'Innervated.' },
        { text: 'Nucleus pulposus', why: 'Correct.' },
        { text: 'Fascia', why: 'Innervated.' },
        { text: 'Blood vessels', why: 'Innervated.' },
      ],
      answer: 2,
      explanation: 'No nociceptors: **articular cartilage, hyaline cartilage, nucleus pulposus, CNS parenchyma**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Pain from a light touch that would normally not hurt, caused by central sensitization, is called:',
      choices: [
        { text: 'Primary hyperalgesia', why: 'Peripheral sensitization at the injury site to noxious stimuli.' },
        { text: 'Secondary hyperalgesia', why: 'Pain outside the injured area, but to stimuli that are noxious.' },
        { text: 'Allodynia', why: 'Correct.' },
        { text: 'Paresthesia', why: 'Spontaneous abnormal, usually nonpainful sensation.' },
        { text: 'Anesthesia', why: 'Loss of sensation.' },
      ],
      answer: 2,
      explanation: '**Allodynia**: non-noxious stimulus → pain (central sensitization).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which neuropeptides released by the axon reflex produce the "triple response"?',
      choices: [
        { text: 'Acetylcholine and norepinephrine', why: 'Autonomic transmitters.' },
        { text: 'Substance P and calcitonin gene-related peptide', why: 'Correct.' },
        { text: 'Serotonin and dopamine', why: 'No.' },
        { text: 'Endorphins and enkephalins', why: 'Analgesic.' },
        { text: 'GABA and glycine', why: 'Inhibitory CNS transmitters.' },
      ],
      answer: 1,
      explanation: '**Substance P + CGRP** → vasodilation and permeability → redness, swelling, pain.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which mediator sensitizes muscle nociceptors (lowers their mechanical threshold) without necessarily activating them, producing tenderness without prior pain?',
      choices: [
        { text: 'Substance P', why: 'Activates without sensitizing.' },
        { text: 'Bradykinin', why: 'Correct.' },
        { text: 'Acetylcholine', why: 'No.' },
        { text: 'Glutamate', why: 'Not on the slide.' },
        { text: 'Nitric oxide', why: 'Not on the slide.' },
      ],
      answer: 1,
      explanation: '**Bradykinin sensitizes** → tenderness; **substance P activates** → pain without tenderness.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which feature belongs to the Golgi tendon organ rather than the muscle spindle?',
      choices: [
        { text: 'Lies parallel to extrafusal fibers', why: 'Spindle.' },
        { text: 'Ia afferents', why: 'Spindle.' },
        { text: 'Monosynaptic reflex', why: 'Spindle.' },
        { text: 'Senses tension and inhibits the same muscle (autogenic inhibition)', why: 'Correct.' },
        { text: 'Patellar reflex', why: 'Spindle.' },
      ],
      answer: 3,
      explanation: 'GTO: **in series, Ib, polysynaptic, senses tension, autogenic inhibition**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'What is the function of gamma motor neurons?',
      choices: [
        { text: 'Innervate extrafusal fibers to produce contraction', why: 'Alpha motor neurons.' },
        { text: 'Innervate intrafusal fibers and set spindle sensitivity', why: 'Correct.' },
        { text: 'Carry pain from muscle', why: 'Nociceptive afferents.' },
        { text: 'Inhibit the antagonist', why: 'Inhibitory interneurons.' },
        { text: 'Are directly activated by nociceptors', why: 'Lecture: not directly; only indirectly via CNS output.' },
      ],
      answer: 1,
      explanation: 'Gamma = **calibration** of spindle sensitivity (tone, proprioception). Alpha = contraction.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Sympathetic preganglionic neurons originate in which region?',
      choices: [
        { text: 'Dorsal horn, C1–T1', why: 'Sensory region; wrong levels.' },
        { text: 'Intermediolateral cell column, T1–L2', why: 'Correct.' },
        { text: 'Ventral horn, L3–S1', why: 'Somatic motor.' },
        { text: 'Brainstem and S2–S4', why: 'Parasympathetic.' },
        { text: 'Dorsal root ganglia', why: 'Sensory cell bodies.' },
      ],
      answer: 1,
      explanation: 'Sympathetic = **thoracolumbar**, IML column **T1–L2**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which structure receives sympathetic preganglionic fibers directly with no postganglionic neuron?',
      choices: [
        { text: 'Heart', why: 'Postganglionic from cervical/upper thoracic ganglia.' },
        { text: 'Adrenal medulla', why: 'Correct.' },
        { text: 'Sweat glands', why: 'Postganglionic (cholinergic sympathetic).' },
        { text: 'Pupil', why: 'Postganglionic from the superior cervical ganglion.' },
        { text: 'Kidney', why: 'Postganglionic.' },
      ],
      answer: 1,
      explanation: 'Lecture exception: **adrenal medulla** = modified postganglionic tissue, innervated directly by preganglionics.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'According to the lecture chart, sympathetic innervation of the stomach, liver, gallbladder and pancreas comes from:',
      choices: [
        { text: 'T1–T4', why: 'Head and neck.' },
        { text: 'T5–T9', why: 'Correct.' },
        { text: 'T10–T11', why: 'Small bowel and proximal colon.' },
        { text: 'T12–L2', why: 'Distal colon and pelvis.' },
        { text: 'S2–S4', why: 'Parasympathetic.' },
      ],
      answer: 1,
      explanation: 'Upper GI (foregut organs) = **T5–9**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which statement defines spinal facilitation?',
      choices: [
        { text: 'Complete loss of reflex activity at a segment', why: 'Opposite.' },
        { text: 'A neuron pool held in subthreshold excitation so less input triggers discharge', why: 'Correct.' },
        { text: 'A bone out of place', why: 'Not SD or facilitation.' },
        { text: 'Peripheral sensitization at an injury site', why: 'Primary hyperalgesia.' },
        { text: 'Normal parasympathetic tone', why: 'No.' },
      ],
      answer: 1,
      explanation: 'AOA Glossary: partial/subthreshold excitation → **less afferent stimulation needed**; can be self-sustaining.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Sacroiliac joint restriction is associated with inhibition of which muscle?',
      choices: [
        { text: 'Gluteus medius', why: 'Hip (acetabular) restriction.' },
        { text: 'Ipsilateral gluteus maximus', why: 'Correct.' },
        { text: 'Multifidus', why: 'Facet restriction.' },
        { text: 'Rectus femoris', why: 'Knee restriction.' },
        { text: 'Piriformis', why: 'Not on the list.' },
      ],
      answer: 1,
      explanation: 'SI → **ipsilateral gluteus maximus**; hip → gluteus medius; facet → multifidus; knee → rectus femoris.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 53-year-old man arrives at the ED with crushing chest pain. ECG shows ST elevation in V2–V4 and the cath lab is called. BP 150/92 mm Hg, pulse 108/min. On a brief structural exam, where would you expect acute tissue texture change?',
      choices: [
        { text: 'T1–T5', why: 'Correct.' },
        { text: 'T6–T9', why: 'Upper GI.' },
        { text: 'T10–T11', why: 'Small bowel/kidney.' },
        { text: 'T12–L2', why: 'Distal colon/pelvis.' },
        { text: 'L3–L5', why: 'No visceral sympathetics.' },
      ],
      answer: 0,
      explanation: 'Lecture practice question: heart = **T1–T5** sympathetics → viscerosomatic paraspinal hypertonicity (typically left-sided).',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 34-year-old woman has 2 days of right upper quadrant pain after fatty meals, T 38.1 °C, pulse 98/min. Murphy sign is positive. Structural exam finds warm, boggy, tender paraspinal tissue on the right. At which levels?',
      choices: [
        { text: 'Right T1–T4', why: 'Head/neck/heart.' },
        { text: 'Right T5–T9', why: 'Correct.' },
        { text: 'Left T10–T11', why: 'Wrong side and level.' },
        { text: 'Bilateral T12–L2', why: 'Distal colon/pelvis.' },
        { text: 'S2–S4', why: 'Parasympathetic, distal colon/pelvis.' },
      ],
      answer: 1,
      explanation: 'Gallbladder sympathetics **T5–9**; findings are typically **right-sided** for the gallbladder. Acute = warm, boggy, tender.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 22-year-old man has 18 hours of periumbilical pain migrating to the right lower quadrant, T 38.0 °C, WBC 14,500/µL. Paraspinal tissue texture change would most likely be found at:',
      choices: [
        { text: 'T5–T9', why: 'Upper GI.' },
        { text: 'T10–T11', why: 'Correct. Appendix (midgut).' },
        { text: 'T12–L2', why: 'Distal colon.' },
        { text: 'T1–T4', why: 'Heart/head.' },
        { text: 'L3–L5', why: 'No visceral sympathetic outflow.' },
      ],
      answer: 1,
      explanation: 'Lecture chart: appendix with the ascending/proximal transverse colon = **T10–11**. Early periumbilical pain is also the T10 dermatome (beyond lecture).',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 28-year-old patient with long-standing ulcerative colitis has chronic paraspinal hypertonicity and restricted motion in the thoracolumbar region. Which reflex is described, and at what levels?',
      choices: [
        { text: 'Somato-visceral, T1–T4', why: 'Direction and level are wrong.' },
        { text: 'Viscero-somatic, T10–L2', why: 'Correct. The lecture\'s own example.' },
        { text: 'Viscero-visceral, S2–S4', why: 'No visceral effector described.' },
        { text: 'Somato-somatic, C5–C7', why: 'No.' },
        { text: 'Axon reflex, T5–T9', why: 'Not an axon reflex.' },
      ],
      answer: 1,
      explanation: 'Lecture: **ulcerative colitis → paravertebral muscle changes at T10–L2** = viscero-somatic. The colon\'s distal parts are T12–L2.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 40-year-old woman has episodic palpitations. ECG shows sinus tachycardia at 112/min; thyroid tests and echocardiogram are normal. Structural exam finds marked upper thoracic somatic dysfunction at T2. Treatment of the T2 dysfunction decreases her heart rate. Which reflex best explains the tachycardia?',
      choices: [
        { text: 'Viscero-somatic', why: 'Here the somatic problem drives the visceral one.' },
        { text: 'Somato-visceral', why: 'Correct. The lecture example.' },
        { text: 'Viscero-visceral', why: 'Organ to organ.' },
        { text: 'Somato-somatic', why: 'Effector is visceral.' },
        { text: 'Crossed extensor', why: 'Muscle reflex.' },
      ],
      answer: 1,
      explanation: 'Lecture: **T2 somatic dysfunction → tachycardia** = somato-visceral. When SD drives the reflex, **removing it can be curative**.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'During strabismus surgery on a 6-year-old, the surgeon pulls on an extraocular muscle and the heart rate drops from 110 to 58/min. BP 92/54 mm Hg. Which reflex type is this?',
      choices: [
        { text: 'Viscero-visceral', why: 'Correct. Oculocardiac reflex.' },
        { text: 'Somato-somatic', why: 'Effector is cardiac.' },
        { text: 'Viscero-somatic', why: 'Effector is cardiac, not somatic.' },
        { text: 'Golgi tendon reflex', why: 'Muscle reflex.' },
        { text: 'Axon reflex', why: 'Local flare.' },
      ],
      answer: 0,
      explanation: 'Lecture lists the **oculocardiac reflex** (pressure on the eye → bradycardia) as **viscero-visceral**. Afferent CN V1, efferent vagus (beyond lecture).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old woman has a firm, exquisitely tender nodule in the trapezius on palpation but says it never hurt before the exam. Vitals are normal. Which mechanism best explains tenderness without spontaneous pain?',
      choices: [
        { text: 'Nociceptor activation by substance P', why: 'Causes pain without tenderness.' },
        { text: 'Nociceptor sensitization (e.g., bradykinin lowering the mechanical threshold)', why: 'Correct.' },
        { text: 'Complete nerve transection', why: 'Would cause anesthesia.' },
        { text: 'Central sensitization causing allodynia everywhere', why: 'Would be widespread.' },
        { text: 'Golgi tendon organ firing', why: 'Not a pain mechanism.' },
      ],
      answer: 1,
      explanation: 'Lecture: nociceptors can be **sensitized without being activated** → **tenderness without previously noted subjective pain** (bradykinin; hypoxia also sensitizes).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 31-year-old runner had a lateral ankle sprain 4 months ago. Now her foot feels "fine," but she has diffuse pain extending up the leg, and light brushing of the skin over the lateral ankle is painful. Vitals are normal; there is no swelling or color change. Which process is most likely?',
      choices: [
        { text: 'Primary hyperalgesia from ongoing peripheral injury', why: 'Would be limited to the injury site and tissue would still be inflamed.' },
        { text: 'Central sensitization (secondary hyperalgesia and allodynia)', why: 'Correct.' },
        { text: 'Axon reflex', why: 'Would cause local redness and swelling.' },
        { text: 'Golgi tendon reflex', why: 'Not pain.' },
        { text: 'Anesthesia', why: 'She feels more, not less.' },
      ],
      answer: 1,
      explanation: '**Secondary hyperalgesia** (pain outside the injured area) and **allodynia** (light touch hurts) = **central sensitization**. Pain can persist without peripheral nociception.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 50-year-old man has chronic low back pain. Gait exam shows a Trendelenburg-type dip on the left during stance. The physician suspects an articular restriction is reflexly inhibiting a stabilizing muscle. Which joint is most likely restricted?',
      choices: [
        { text: 'Left knee', why: 'Would inhibit rectus femoris.' },
        { text: 'Left hip (acetabulum)', why: 'Correct. Gluteus medius inhibition.' },
        { text: 'Lumbar facets', why: 'Would inhibit multifidus.' },
        { text: 'Left sacroiliac joint', why: 'Would inhibit gluteus maximus.' },
        { text: 'Left ankle', why: 'Not on the lecture list.' },
      ],
      answer: 1,
      explanation: 'Lecture: **acetabular (hip) restriction → gluteus medius inhibition**. Gluteus medius stabilizes the pelvis in stance; weakness gives a Trendelenburg pattern (beyond lecture).',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'Two days after a colectomy, a 67-year-old woman has postoperative ileus: absent bowel sounds and abdominal distension. Vitals are stable. Her DO wants to address the sympathetic hyperactivity contributing to the ileus. Where are the target ganglia, and which technique fits?',
      choices: [
        { text: 'Anterior to the rib head–neck junctions, posterior to the pleura; rib raising at the lower thoracic levels', why: 'Correct.' },
        { text: 'Within the bowel wall; abdominal HVLA', why: 'Parasympathetic/enteric ganglia; HVLA on the abdomen is not a thing.' },
        { text: 'S2–S4; sacral HVLA', why: 'Parasympathetic, and HVLA is not appropriate here.' },
        { text: 'Cervical ganglia; cervical counterstrain', why: 'Head/UE supply.' },
        { text: 'There are no sympathetic ganglia near the spine', why: 'The paravertebral chain is.' },
      ],
      answer: 0,
      explanation: 'Lecture: the chain ganglia lie **anterior to the rib head–neck junction, posterior to the pleura**. **Rib raising** over the relevant segments (T5–L2 for the gut) is used to normalize sympathetic tone in ileus (beyond lecture).',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c11',
      stem:
        'A 26-year-old has chronic paraspinal hypertonicity at T7 after an old injury. Even unrelated stimuli (stress, cold, a minor strain elsewhere) make that same segment tighten and hurt. BP 118/72 mm Hg. Which concept explains this?',
      choices: [
        { text: 'Spinal facilitation', why: 'Correct.' },
        { text: 'Primary hyperalgesia', why: 'Limited to the injury site and acute.' },
        { text: 'Golgi tendon reflex', why: 'Would relax the muscle.' },
        { text: 'Anesthesia', why: 'No.' },
        { text: 'Normal homeostasis', why: 'This is maladaptive.' },
      ],
      answer: 0,
      explanation: 'A **facilitated segment** has a **lower threshold** and responds to **other** stimuli; it is chronically hyperirritable, keeps muscles hypertonic, and can be **sustained by normal CNS activity**.',
      omm: true,
    },
    {
      id: 'c12',
      stem:
        'During a muscle energy treatment for a hypertonic hamstring, the patient contracts the hamstring isometrically against the physician for 3–5 seconds, relaxes, and the physician takes up the new barrier. A board exam asks which receptor most directly explains the relaxation after the contraction. Which is the best board answer?',
      choices: [
        { text: 'Golgi tendon organ (autogenic inhibition / post-isometric relaxation)', why: 'Correct for boards.' },
        { text: 'Muscle spindle Ia monosynaptic stretch reflex', why: 'Would cause contraction, not relaxation.' },
        { text: 'C-polymodal nociceptor', why: 'Pain fiber.' },
        { text: 'Joint capsule mechanoreceptor', why: 'Reflex inhibition, but not the MET mechanism tested.' },
        { text: 'Pacinian corpuscle', why: 'Vibration/pressure.' },
      ],
      answer: 0,
      explanation:
        'Post-isometric relaxation MET is classically attributed to the **GTO (Ib → autogenic inhibition)**. Note that the lecture links GTO to counterstrain and the spindle to MET; board sources teach MET ↔ GTO and counterstrain ↔ spindle. If the agonist (quadriceps) were contracted to relax the hamstring, that would be **reciprocal inhibition** (spindle circuit).',
      omm: true,
      beyondLecture: true,
    },
  ],
}
