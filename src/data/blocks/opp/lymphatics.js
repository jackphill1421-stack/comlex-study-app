// Source: OPP/KMP - Lymphatics (1).pptx — Kristie Petree, DO (62 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const drainageSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lymphatic drainage territories: right lymphatic duct vs thoracic duct">
<style>
.ly-t{fill:var(--ink);font-size:14px;font-weight:700}
.ly-s{fill:var(--muted);font-size:11px}
.ly-b{fill:var(--ink);font-size:12px;font-weight:700}
.ly-r{fill:var(--fill3);stroke:var(--c3);stroke-width:2}
.ly-l{fill:var(--fill2);stroke:var(--c1);stroke-width:2}
</style>
<text class="ly-s" x="150" y="18" text-anchor="middle">anterior view (patient's right on the viewer's left)</text>
<circle class="ly-r" cx="130" cy="52" r="26"/>
<path class="ly-l" d="M130,26 A26,26 0 0 1 130,78 Z"/>
<rect class="ly-r" x="96" y="84" width="34" height="96" rx="6"/>
<rect class="ly-l" x="130" y="84" width="34" height="96" rx="6"/>
<rect class="ly-l" x="96" y="140" width="68" height="40" rx="0"/>
<rect class="ly-r" x="60" y="88" width="30" height="110" rx="10"/>
<rect class="ly-l" x="170" y="88" width="30" height="110" rx="10"/>
<rect class="ly-l" x="96" y="180" width="68" height="40" rx="6"/>
<rect class="ly-l" x="98" y="222" width="28" height="98" rx="10"/>
<rect class="ly-l" x="134" y="222" width="28" height="98" rx="10"/>
<circle cx="146" cy="200" r="7" fill="var(--c5)"/>
<text class="ly-s" x="90" y="236" text-anchor="end">cisterna</text>
<text class="ly-s" x="90" y="250" text-anchor="end">chyli (L1–2)</text>
<line x1="140" y1="204" x2="92" y2="232" stroke="var(--c5)" stroke-width="1.5"/>

<g>
<rect x="250" y="30" width="420" height="120" rx="12" fill="var(--paper)" stroke="var(--c3)" stroke-width="2"/>
<text class="ly-t" x="266" y="54" fill="var(--c3)">RIGHT LYMPHATIC DUCT</text>
<text class="ly-s" x="266" y="76">• Right head and neck · right arm</text>
<text class="ly-s" x="266" y="94">• Right side of the thorax</text>
<text class="ly-s" x="266" y="112">• Myocardium and pericardium</text>
<text class="ly-s" x="266" y="130">• Lower lobe of the LEFT lung (per lecture)</text>
<text class="ly-b" x="654" y="54" text-anchor="end">→ right venous angle</text>
</g>
<g>
<rect x="250" y="164" width="420" height="156" rx="12" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<text class="ly-t" x="266" y="188" fill="var(--c1)">THORACIC DUCT (largest)</text>
<text class="ly-s" x="266" y="210">• Left head and neck · left arm</text>
<text class="ly-s" x="266" y="228">• Upper lobe of the left lung</text>
<text class="ly-s" x="266" y="246">• Cisterna chyli: abdomen, pelvis, lower extremities</text>
<text class="ly-s" x="266" y="270">Right of the spine to T4 → crosses left → through</text>
<text class="ly-s" x="266" y="286">Sibson's fascia → 3–4 cm above the clavicle → U-turn</text>
<text class="ly-s" x="266" y="302">anterior to the anterior scalene → jugular–subclavian junction</text>
<text class="ly-b" x="654" y="188" text-anchor="end">→ left venous angle</text>
</g>
</svg>`

const sequenceSvg = `
<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Order of lymphatic treatment: central to peripheral">
<style>
.sq-n{fill:var(--paper);font-size:14px;font-weight:700}
.sq-t{fill:var(--ink);font-size:12px;font-weight:700}
.sq-s{fill:var(--muted);font-size:10.5px}
</style>
<defs>
<marker id="sq-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker>
</defs>
<g>
<rect x="6" y="20" width="122" height="150" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2.5"/>
<circle cx="67" cy="44" r="14" fill="var(--c1)"/><text class="sq-n" x="67" y="49" text-anchor="middle">1</text>
<text class="sq-t" x="67" y="80" text-anchor="middle">Open the</text>
<text class="sq-t" x="67" y="96" text-anchor="middle">THORACIC INLET</text>
<text class="sq-s" x="67" y="120" text-anchor="middle">ALWAYS first</text>
<text class="sq-s" x="67" y="136" text-anchor="middle">"unclog the big</text>
<text class="sq-s" x="67" y="150" text-anchor="middle">drain"</text>
</g>
<line x1="130" y1="95" x2="140" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#sq-ar)"/>
<g>
<rect x="142" y="20" width="122" height="150" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<circle cx="203" cy="44" r="14" fill="var(--c3)"/><text class="sq-n" x="203" y="49" text-anchor="middle">2</text>
<text class="sq-t" x="203" y="80" text-anchor="middle">Free the</text>
<text class="sq-t" x="203" y="96" text-anchor="middle">DIAPHRAGMS</text>
<text class="sq-s" x="203" y="120" text-anchor="middle">respiratory = the</text>
<text class="sq-s" x="203" y="134" text-anchor="middle">"lymphatic heart";</text>
<text class="sq-s" x="203" y="148" text-anchor="middle">pelvic, popliteal…</text>
</g>
<line x1="266" y1="95" x2="276" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#sq-ar)"/>
<g>
<rect x="278" y="20" width="122" height="150" rx="12" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<circle cx="339" cy="44" r="14" fill="var(--c3)"/><text class="sq-n" x="339" y="49" text-anchor="middle">3</text>
<text class="sq-t" x="339" y="80" text-anchor="middle">Open the</text>
<text class="sq-t" x="339" y="96" text-anchor="middle">"LITTLE DRAINS"</text>
<text class="sq-s" x="339" y="120" text-anchor="middle">axillary folds,</text>
<text class="sq-s" x="339" y="134" text-anchor="middle">inguinal, popliteal,</text>
<text class="sq-s" x="339" y="148" text-anchor="middle">submandibular…</text>
</g>
<line x1="402" y1="95" x2="412" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#sq-ar)"/>
<g>
<rect x="414" y="20" width="122" height="150" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="2"/>
<circle cx="475" cy="44" r="14" fill="var(--c6)"/><text class="sq-n" x="475" y="49" text-anchor="middle">4</text>
<text class="sq-t" x="475" y="80" text-anchor="middle">Balance</text>
<text class="sq-t" x="475" y="96" text-anchor="middle">AUTONOMIC tone</text>
<text class="sq-s" x="475" y="120" text-anchor="middle">rib raising, cranial,</text>
<text class="sq-s" x="475" y="134" text-anchor="middle">suboccipital release,</text>
<text class="sq-s" x="475" y="148" text-anchor="middle">sacral rock</text>
</g>
<line x1="538" y1="95" x2="548" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#sq-ar)"/>
<g>
<rect x="550" y="20" width="124" height="150" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<circle cx="612" cy="44" r="14" fill="var(--c1)"/><text class="sq-n" x="612" y="49" text-anchor="middle">5</text>
<text class="sq-t" x="612" y="80" text-anchor="middle">PUMP</text>
<text class="sq-t" x="612" y="96" text-anchor="middle">("make it go")</text>
<text class="sq-s" x="612" y="120" text-anchor="middle">thoracic, pedal,</text>
<text class="sq-s" x="612" y="134" text-anchor="middle">splenic, liver,</text>
<text class="sq-s" x="612" y="148" text-anchor="middle">abdominal</text>
</g>
<text class="sq-s" x="340" y="198" text-anchor="middle">Then RETAIN THE GAIN: compression garments, wraps, sequential compression devices; elevate above the heart.</text>
<text class="sq-s" x="340" y="216" text-anchor="middle">Rule: start CENTRAL, then work PERIPHERAL.</text>
</svg>`

export default {
  summary: [
    '**Why lymph matters:** ~**30 L/day** of fluid leaks from capillaries; **90%** returns to blood, **10% (~3 L/day)** returns as lymph, along with **~50% of the plasma proteins** that leak out. Capillaries can\'t reabsorb protein, so without lymph we would die in about **24 hours** (Guyton). Functions: **fluid balance, cleansing of tissues, immune defense, nutrition** (lacteals carry chylomicrons/long-chain fatty acids).',
    '**Anatomy:** vessels → trunks (jugular, subclavian, bronchomediastinal, intestinal, lumbar) → ducts → **venous angle** (jugular–subclavian junction). **Thoracic duct**: left head/neck, left arm, left upper lobe, and the **cisterna chyli** (L1–2: abdomen, pelvis, legs); right of the spine up to **T4**, then crosses left, exits through **Sibson\'s fascia**, rises **3–4 cm above the clavicle**. **Right lymphatic duct**: right head/neck, right arm, right thorax, heart/pericardium (lecture adds the **left lower lobe**). Duct smooth muscle is **sympathetically innervated**, so **autonomic tone directly affects drainage**.',
    '**Flow drivers:** interstitial pressure (helps up to a point, then collapses vessels), **intrinsic peristalsis** (~**6–8 s/cycle**, altered by sympathetic tone), **arterial pulsation**, **rhythmic** muscle contraction (sustained hypertonicity **stops** flow), and the **respiratory diaphragm = "lymphatic heart"** (squeezes viscera, crura pump the cisterna chyli, pressure gradient pulls lymph into the thorax).',
    '**Treatment order:** **1) open the thoracic inlet, ALWAYS first**; 2) free the **diaphragms** (tentorium, Sibson\'s fascia, respiratory, pelvic, popliteal, foot); 3) open peripheral "little drains"; 4) balance **autonomic tone** (rib raising, suboccipital, cranial, sacral rock); 5) **pumps**; then retain the gain (compression, elevation). **Central → peripheral.**',
    '**Contraindications.** *Absolute:* no consent/cooperation, can\'t position, **unstable vitals**, too fragile; for **pumps**: **anuria/renal failure not on dialysis** and **decompensated CHF** (pulmonary edema). *Relative:* **acute fracture** (fat embolism), bacterial infection with **fever >102 °F** (sepsis risk before antibiotics), **early cancer** (theoretical spread), **severe asthma** (thoracic pump bronchospasm), friable skin, clotting/anticoagulation issues (be gentler).',
  ],

  sections: [
    {
      id: 'physiology',
      title: 'Lymphatic physiology',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why we can\'t live without lymph',
          items: [
            'Starling forces push about **30 L/day** of fluid out of capillaries; about **90%** is reabsorbed, and the remaining **~10% (~3 L/day)** must return via lymph.',
            'Plasma **proteins** that leak out can\'t re-enter blood capillaries. Lymphatics, with their **large pores**, return about **50%** of them. If protein stayed in the interstitium, oncotic pressure there would rise and edema would be fatal in about **24 hours** (Guyton).',
            'A.T. Still: "We strike at the source of life and death when we go to the lymphatics."',
          ],
        },
        {
          type: 'table',
          title: 'Functions of lymph',
          head: ['Function', 'How'],
          rows: [
            ['**Fluid balance**', 'Returns ~3 L/day of fluid and ~half the leaked plasma proteins'],
            ['**Purification**', 'Clears particulate matter, exudates, bacteria and viruses to the **nodes** (filters)'],
            ['**Immune defense**', 'First line inside the skin; **cellular** (T cells) and **humoral** (B cells, immunoglobulins) defense'],
            ['**Nutrition**', '**Lacteals** in intestinal villi absorb **long-chain fatty acids, chylomicrons, cholesterol**; lymph after a fatty meal may be ~2% fat (**chyle**)'],
          ],
        },
        {
          type: 'list',
          title: 'Structures',
          items: [
            '**Lymphatic vessels:** blind endothelial tubes with **large pores** (let proteins in) and **anchoring connective tissue fibers** that stop the thin walls from collapsing.',
            '**Trunks:** **jugular** (head and neck), **subclavian** (arms), **bronchomediastinal** (thoracic viscera), **intestinal** (liver, spleen, stomach, pancreas), **lumbar** (legs and pelvis).',
            '**Ducts** (thoracic and right lymphatic): **valves** prevent backflow; a layer of **smooth muscle innervated by the sympathetic nervous system** regulates peristalsis.',
          ],
        },
        { type: 'svg', title: 'Drainage territories', svg: drainageSvg },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Thoracic duct course',
          items: [
            'Begins at the **cisterna chyli** (anterior dilated sac at **L1–2**).',
            'Lies against the spine **to the right** up to **T4**, then **angles left** to ascend near the aortic arch; passes **in front of the phrenic nerve** and **behind the vagus**.',
            'Exits through the **superior thoracic aperture** across **Sibson\'s fascia**, rises **3–4 cm above the clavicle**, makes a **U-turn** anteriorly, passes **anterior to the anterior scalene**, and enters the **left jugular–subclavian junction**.',
            'It is **sandwiched between the aorta and the spine**, so aortic pulsation helps propel lymph.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs common textbook',
          text: 'The lecture lists the **lower lobe of the left lung** under the right lymphatic duct and the **upper lobe** under the thoracic duct. Many anatomy texts simply assign the whole left lung to the thoracic duct. Use the lecture\'s version for this course\'s exams.',
        },
        { type: 'slide', n: 7, caption: 'Functional anatomy: vessels drain to trunks, trunks to ducts, ducts to the venous system.', identify: ['Lymphatic vessels', 'Lymphatic trunks', 'Lymphatic ducts', 'Venous system'] },
        { type: 'slide', n: 11, caption: 'The thoracic duct and its territory.', identify: ['Cisterna chyli near L1–2', 'Left head, neck and arm', 'Upper lobe of the left lung'] },
      ],
    },

    {
      id: 'flow',
      title: 'Mechanisms of lymphatic flow',
      nodes: [
        {
          type: 'table',
          head: ['Mechanism', 'How it moves lymph', 'Clinical pearl'],
          rows: [
            ['**Interstitial pressure**', 'Overlapping endothelial cells open as tissue pressure rises', 'More pressure = more flow **to a point**; very high pressure **collapses** the vessels'],
            ['**Peristalsis**', 'Each segment between valves contracts when distended', 'Intrinsic rate **~6–8 s per cycle**; changes with **sympathetic tone**'],
            ['**Arterial pulsation**', 'Arteries crossing or sharing fascial sheaths squeeze lymphatics', 'Thoracic duct lies against the **aorta**'],
            ['**Muscle contraction**', '**Rhythmic** contraction increases local flow', '**Sustained** hypertonic contraction **collapses** lymphatics and veins (where OMT comes in)'],
            ['**Respiratory diaphragm**', '"**Lymphatic heart**"', 'See below'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the diaphragm is the "lymphatic heart"',
          items: [
            'Each contraction **compresses the abdominal viscera** ("squeezing the sponge"), pushing lymph and venous blood out.',
            'The **crura** pump the **cisterna chyli** directly, driving lymph upward.',
            'Specialized lymphatics on its **inferior surface** absorb peritoneal fluid.',
            'Descent creates **negative intrathoracic** and **positive intra-abdominal** pressure: lymph flows from abdomen to thorax down that gradient.',
          ],
        },
        {
          type: 'list',
          title: 'Respiratory diaphragm',
          items: [
            'Innervation: **phrenic nerve (C3, 4, 5)**.',
            'Attachments: **xiphoid**, cartilages of **ribs 7–10**, **ribs 10–12**, **L1 TPs**, vertebral bodies **L2–3(4)**: **right crus L3(4)**, **left crus L2(3)**.',
            'Its motion indirectly moves the sternum, ribs 1–6 anteriorly, **T1–6** (via sternal ribs) and **T7–12** (via ribs 7–12).',
          ],
        },
      ],
    },

    {
      id: 'principles',
      title: 'Principles of lymphatic treatment',
      nodes: [
        { type: 'svg', title: 'Treatment sequence', svg: sequenceSvg },
        {
          type: 'list',
          title: 'Goals',
          items: ['Promote and augment lymphatic flow', 'Facilitate toxin and waste removal', 'Support tissue regeneration', 'Stimulate immune function', '**Normalize sympathetic tone**', 'Support healthy metabolism'],
        },
        {
          type: 'list',
          title: 'Thoracic inlet ("always step one")',
          items: [
            'Boundaries: **T1**, **first rib**, **costal cartilage of rib 1**, **manubrium**.',
            '**Sibson\'s fascia** (suprapleural membrane) runs from the **TP of C7** to the inner border of the first rib and its cartilage; it acts like a **diaphragm** across the inlet.',
            'Why first: both ducts empty here. "You have to **unclog the big drain** before you pump lymph through the little drains."',
          ],
        },
        {
          type: 'table',
          title: 'Diaphragms and drains',
          head: ['The six "diaphragms"', 'Peripheral areas to release'],
          rows: [
            ['Tentorium cerebelli', 'Supraclavicular space (thoracic inlet/outlet)'],
            ['Sibson\'s fascia (thoracic inlet)', 'Submandibular space; suboccipital region'],
            ['Respiratory/abdominal diaphragm', 'Anterior/posterior axillary folds; antecubital fossa'],
            ['Pelvic floor', 'Respiratory diaphragm/epigastric region; inguinal region; pelvic diaphragm'],
            ['Popliteal fossa', 'Popliteal fossa'],
            ['Ankle mortise / arches of the feet', 'Achilles, ankle, plantar fascia'],
          ],
        },
        {
          type: 'table',
          title: 'Indications and contraindications',
          head: ['Indications', 'Absolute contraindications', 'Relative contraindications'],
          rows: [
            ['Somatic dysfunction', 'Lack of consent and/or cooperation', '**Acute fracture**: fat embolism risk'],
            ['Infection/inflammation almost anywhere', 'Can\'t position the patient', 'Bacterial infection with **fever >102 °F** or risk of spread: start antibiotics first (sepsis risk)'],
            ['Edema/congestion: **sprains/strains, pregnancy, compensated CHF**, limited mobility, **postoperative**', '**Unstable vital signs**', '**Early-stage cancer**: theoretical metastatic spread'],
            ['', 'Too weak or fragile to tolerate', '**Severe asthma**: thoracic pump may trigger bronchospasm'],
            ['', '**Pumps:** anuria/renal failure **not on dialysis**; **decompensated CHF** (pulmonary edema)', 'Friable skin; venous obstruction, embolism, hemorrhage, untreated coagulopathy or anticoagulation (be less vigorous)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lecture practice question',
          items: [
            'A 61-year-old in the ICU with a CHF exacerbation is treated with gentle rib raising. A week later her edema has resolved, lungs are clear and she is on room air. She has suboccipital restrictions, a posterior left 4th rib, left thoracic inlet restriction and a restricted abdominal diaphragm. **Most appropriate initial treatment to improve lymphatic flow?**',
            'Answer: **indirect myofascial release to the thoracic inlet**. The inlet is always first. CHF is only a contraindication to **pumps** when it is **decompensated**; she is now compensated.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Unclog the big drain before pumping lymph through the little drains.', identify: ['Thoracic inlet as the main drain', 'Peripheral drains'] },
        { type: 'slide', n: 30, caption: 'Opening the thoracic inlet is always step one.', identify: ['T1, first rib, manubrium', 'Sibson\'s fascia'] },
        { type: 'slide', n: 35, caption: 'Important peripheral areas to release.', identify: ['Supraclavicular and submandibular spaces', 'Axillary folds and antecubital fossa', 'Inguinal region and popliteal fossa'] },
      ],
    },

    {
      id: 'techniques',
      title: 'Release techniques',
      nodes: [
        {
          type: 'table',
          head: ['Technique', 'Setup', 'Key details'],
          rows: [
            ['**Thoracic inlet MFR** (supine)', 'Seated at the head; palms on the shoulders at the neck–shoulder angle; **thumbs over the posterior first rib**, fingers forward on the clavicle toward the SC joint', 'Test inferior/superior, rotation and torsion for ease/bind; hold **direct or indirect** for **20–60 s** or until release; breathing can enhance'],
            ['**Diaphragm doming** (supine)', 'Stand at the pelvis facing the head; hips/knees flexed; thumbs/thenars **below the costal margin** (not on the xiphoid)', 'Follow the diaphragm **posterior and superior** on exhalation; **resist** on inhalation; repeat'],
            ['**Pelvic diaphragm Dx** (prone)', 'Thumbs along the **medial ischial tuberosities**', 'Inhale: floor **descends**; exhale: **ascends**. Inhalation SD = stays down on exhalation'],
            ['**Ischiorectal fossa release** (prone)', 'Thumb pads **medial to the ischial tuberosities**', 'Cephalad pressure to the barrier; take up more on each **exhalation**, hold on inhalation; **3–5 breaths**'],
            ['**Popliteal release** (direct MFR, supine)', 'Hands wrap the medial and lateral popliteal fossa', 'Anterior force through the fingertips into fascial barriers until creep/softening'],
            ['**Posterior axillary fold**', 'Supine; thumb on the fold, fingers beneath (near the **subscapularis** counterstrain point)', 'Squeeze tender/edematous tissue **30–60 s**; reposition along the fold. The fold is the **terminal lymphatic drainage site of the upper extremity** (Zink); trigger points of subscapularis, teres major, latissimus'],
            ['**Anterior axillary fold**', 'Thumb under the fold, fingers on top', 'Same squeeze, 30–60 s'],
            ['**Pectoral traction**', 'At the head; patient supine, knees bent, arms slightly abducted; finger pads grasp **pec major and minor tendons**', 'Lean back: **superior-lateral** traction; increase with inhalation, resist on exhalation; **5–7 breaths**'],
            ['**Petrissage** (UE/LE)', 'Limb **above the heart**', 'Twist superficial tissue proximal → distal, then milk fluid **distal → proximal**. **Written exam only**, not CSA'],
          ],
        },
        { type: 'slide', n: 43, caption: 'Supine thoracic inlet myofascial release.', identify: ['Thumbs over the posterior first rib', 'Fingers on the clavicles toward the SC joints'] },
        { type: 'slide', n: 44, caption: 'Respiratory diaphragm release (supine doming).', identify: ['Thumbs below the costal margin', 'Hips and knees flexed'] },
        { type: 'slide', n: 46, caption: 'Ischiorectal fossa release, prone.', identify: ['Thumbs medial to the ischial tuberosities', 'Cephalad pressure into the fossa'] },
        { type: 'slide', n: 47, caption: 'Popliteal release (direct MFR).', identify: ['Medial and lateral hand placement in the popliteal fossa'] },
        { type: 'slide', n: 49, caption: 'Posterior axillary fold release.', identify: ['Thumb on the posterior axillary fold', 'Fingers beneath the fold'] },
        { type: 'slide', n: 51, caption: 'Pectoral traction.', identify: ['Finger pads on the pectoral tendons', 'Superior-lateral traction'] },
      ],
    },

    {
      id: 'pumps',
      title: 'Lymphatic pumps',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How pumps work',
          text: 'The lymphatic system is a **negative-to-low-pressure** system with **one-way valves**. Pumps create **alternating pressure differentials and partial vacuum**, pushing interstitial fluid into collecting vessels and onward; the valves stop backflow.',
        },
        {
          type: 'table',
          head: ['Pump', 'Setup', 'Rate / duration'],
          rows: [
            ['**Miller thoracic pump (classic)**', 'At the head; patient supine, head turned, knees bent; **thenars below the clavicles**, hands in a "**V**" over the ribs (**not on the sternum**)', 'Exaggerate exhalation, then pump at **2 compressions/s** for **2–5 min**; ease off if breathing is hard'],
            ['**Thoracic pump (atelectasis version)**', 'Same', 'Hold the chest down through exhalation **and inhalation** for **3–5 cycles**, then **suddenly release** on inhalation → rapid deep breath re-expands atelectatic segments'],
            ['**Splenic pump**', 'Physician at the patient\'s **left**; left arm abducted ~90° with traction; other hand on the lower left costal cartilages (or right lateral recumbent)', 'Spring ribs inward on exhalation, rhythmically, **30 s to several min**'],
            ['**Liver pump**', 'Right side; hands front and back on the lower right ribs, thumbs meeting at the midaxillary line', 'Pump on exhalation, 30 s to several min. **Written exam only**'],
            ['**Abdominal pump**', 'At the side; palms on the abdomen, fingers toward the head, **elbows locked**', '**20–30/min**. **Written exam only**'],
            ['**Pedal (Dalrymple) pump**', 'At the foot of the table; hands on the **dorsum** of the feet', 'Plantarflex to the limit, then rhythmic pressure at **2/s for 1–2 min**; repeat from the plantar surface into **dorsiflexion**, 2/s for 1–2 min'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Before you pump',
          items: [
            'Don\'t pump a patient with **decompensated CHF** or **anuric renal failure not on dialysis**: mobilized fluid can cause **pulmonary edema**.',
            'Thoracic pump can trigger **bronchospasm** in severe asthma.',
            'Pumps come **after** the inlet and diaphragms are open.',
          ],
        },
        { type: 'slide', n: 55, caption: 'Miller thoracic (lymphatic) pump, classic version.', identify: ['Thenar eminences below the clavicles', 'Hands in a V, avoiding the sternum'] },
        { type: 'slide', n: 57, caption: 'Splenic pump, supine.', identify: ['Left arm abducted with traction', 'Hand over the lower left ribs'] },
        { type: 'slide', n: 61, caption: 'Pedal (Dalrymple) pump.', identify: ['Hands on the dorsum of the feet', 'Rhythmic pressure into plantarflexion'] },
      ],
    },

    {
      id: 'clinical',
      title: 'How COMLEX tests this',
      nodes: [
        {
          type: 'list',
          items: [
            '"Which should be treated **first**?" → **thoracic inlet**.',
            'Edema/pneumonia/postop vignette with **decompensated CHF** or **anuria** → **no pumps**.',
            'Bacterial pneumonia with high fever → start **antibiotics** before lymphatic treatment.',
            'Atelectasis after surgery → thoracic pump **with sudden release**.',
            'Upper-extremity lymphedema → **posterior axillary fold** (terminal drainage site) after the inlet.',
            { text: 'Lymphatic treatment in infection is meant to improve antibody response; studies of thoracic and splenic pumps showed **higher antibody titers after hepatitis B and pneumococcal vaccination**.', beyondLecture: true },
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'About how much fluid returns to the circulation through the lymphatics each day?',
      choices: [
        { text: '300 mL', why: 'Too low.' },
        { text: '~3 L', why: 'Correct: ~10% of the ~30 L that leaks from capillaries.' },
        { text: '~15 L', why: 'Too high.' },
        { text: '~27 L', why: 'That is roughly the 90% reabsorbed by capillaries.' },
        { text: '~30 L', why: 'Total leak, not lymph.' },
      ],
      answer: 1,
      explanation: '~30 L/day leaks out; **90% back into blood**, **10% (~3 L)** via lymph, plus ~50% of leaked plasma proteins.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The cisterna chyli lies at about which vertebral level?',
      choices: [
        { text: 'T4', why: 'Where the thoracic duct crosses left.' },
        { text: 'T10', why: 'No.' },
        { text: 'L1–L2', why: 'Correct.' },
        { text: 'L4–L5', why: 'No.' },
        { text: 'C7', why: 'Where Sibson\'s fascia originates.' },
      ],
      answer: 2,
      explanation: 'Cisterna chyli: anterior dilated sac at **L1–2**, receiving lymph from the abdomen, pelvis and lower extremities.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which region drains into the right lymphatic duct?',
      choices: [
        { text: 'Left arm', why: 'Thoracic duct.' },
        { text: 'Right leg', why: 'Via the cisterna chyli → thoracic duct.' },
        { text: 'Right head, neck and arm', why: 'Correct.' },
        { text: 'Small intestine', why: 'Thoracic duct.' },
        { text: 'Left head and neck', why: 'Thoracic duct.' },
      ],
      answer: 2,
      explanation: 'Right lymphatic duct: **right head/neck, right arm, right thorax, myocardium/pericardium** (lecture adds the left lower lobe). Everything else → thoracic duct.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which structure is called the "lymphatic heart"?',
      choices: [
        { text: 'The thoracic duct', why: 'A conduit.' },
        { text: 'The cisterna chyli', why: 'A reservoir.' },
        { text: 'The respiratory diaphragm', why: 'Correct.' },
        { text: 'The spleen', why: 'No.' },
        { text: 'The popliteal fossa', why: 'A "diaphragm" in the lecture\'s list, but not the heart.' },
      ],
      answer: 2,
      explanation: 'The **respiratory diaphragm** compresses viscera, pumps the cisterna chyli via the crura, and creates the thoracoabdominal pressure gradient.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'What is the first step in any osteopathic lymphatic treatment?',
      choices: [
        { text: 'Pedal pump', why: 'Pumps come last.' },
        { text: 'Open the thoracic inlet', why: 'Correct.' },
        { text: 'Popliteal release', why: 'Peripheral.' },
        { text: 'Splenic pump', why: 'A pump.' },
        { text: 'Petrissage of the legs', why: 'Peripheral.' },
      ],
      answer: 1,
      explanation: '"**Open the thoracic inlet: this is always step one.**" Then diaphragms, peripheral drains, autonomic balance, pumps.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Why does autonomic tone affect lymphatic drainage?',
      choices: [
        { text: 'Lymph nodes contain sympathetic ganglia', why: 'No.' },
        { text: 'Lymphatic ducts have smooth muscle innervated by the sympathetic nervous system that regulates peristalsis', why: 'Correct.' },
        { text: 'The vagus nerve directly pumps the thoracic duct', why: 'No.' },
        { text: 'Sympathetic tone has no effect', why: 'It does.' },
        { text: 'Lymph flows only with parasympathetic tone', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Duct **smooth muscle is sympathetically innervated**; the intrinsic ~6–8 s cycle changes with sympathetic tone. Hence rib raising, suboccipital release, cranial, sacral rock.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'Which is an ABSOLUTE contraindication to lymphatic pump techniques?',
      choices: [
        { text: 'Compensated CHF', why: 'An indication.' },
        { text: 'Pregnancy', why: 'An indication.' },
        { text: 'Anuric renal failure not on dialysis', why: 'Correct: pulmonary edema risk.' },
        { text: 'Ankle sprain', why: 'An indication.' },
        { text: 'Postoperative state', why: 'An indication.' },
      ],
      answer: 2,
      explanation: 'For pumps: **anuria/renal failure not on dialysis** and **decompensated CHF** are absolute (fluid overload → pulmonary edema).',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'Why is an acute long-bone fracture a relative contraindication to lymphatic techniques?',
      choices: [
        { text: 'Risk of osteomyelitis', why: 'Not the stated reason.' },
        { text: 'Risk of fat embolism', why: 'Correct.' },
        { text: 'Risk of bronchospasm', why: 'Asthma.' },
        { text: 'Risk of metastasis', why: 'Cancer.' },
        { text: 'Risk of pulmonary edema', why: 'Renal failure/CHF with pumps.' },
      ],
      answer: 1,
      explanation: 'Acute osseous fracture → increased **fat embolism** risk.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'At what rate is the classic Miller thoracic pump applied?',
      choices: [
        { text: '2 compressions per second', why: 'Correct.' },
        { text: '20–30 per minute', why: 'Abdominal pump.' },
        { text: '1 per 6–8 seconds', why: 'Intrinsic lymphatic rhythm.' },
        { text: '1 per breath only', why: 'Not the classic version.' },
        { text: '5 per second', why: 'Too fast.' },
      ],
      answer: 0,
      explanation: 'Classic thoracic pump: **2/s for 2–5 minutes** after exaggerating exhalation. Pedal pump is also 2/s.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'The posterior axillary fold is described as:',
      choices: [
        { text: 'The origin of the thoracic duct', why: 'No.' },
        { text: 'The terminal lymphatic drainage site of the upper extremity', why: 'Correct (Zink).' },
        { text: 'Part of Sibson\'s fascia', why: 'No.' },
        { text: 'A Chapman reflex for the lung', why: 'No.' },
        { text: 'Innervated by the phrenic nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Posterior axillary fold = **terminal UE lymphatic drainage site** and site of subscapularis, teres major and latissimus trigger points.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'Sibson\'s fascia originates from:',
      choices: [
        { text: 'The manubrium', why: 'Boundary of the inlet, not origin.' },
        { text: 'The transverse process of C7', why: 'Correct.' },
        { text: 'The first thoracic spinous process', why: 'No.' },
        { text: 'The clavicle', why: 'No.' },
        { text: 'The occiput', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sibson\'s fascia: **C7 TP → inner border of rib 1** and its cartilage; a diaphragm across the thoracic inlet.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What does sustained, forceful muscle contraction (hypertonicity) do to local lymph flow?',
      choices: [
        { text: 'Increases it', why: 'Rhythmic contraction increases it.' },
        { text: 'Collapses lymphatics and veins so flow stops', why: 'Correct.' },
        { text: 'No effect', why: 'It does have an effect.' },
        { text: 'Reverses valve direction', why: 'No.' },
        { text: 'Increases protein filtration only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Rhythmic contraction helps; **sustained** contraction **collapses** vessels. Relieving hypertonicity with OMT restores flow.',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 61-year-old woman recovered from a CHF exacerbation: edema resolved, lungs clear, room air, stable vitals. Exam: bilateral suboccipital restrictions, posterior left 4th rib, left thoracic inlet restriction, restricted abdominal diaphragm. What is the most appropriate initial treatment to improve lymphatic flow?',
      choices: [
        { text: 'Abdominal diaphragm release', why: 'Second, after the inlet.' },
        { text: 'Balanced ligamentous tension to the left 4th rib', why: 'Not the first lymphatic step.' },
        { text: 'Indirect myofascial release to the thoracic inlet', why: 'Correct.' },
        { text: 'Lymphatic treatment is contraindicated because of CHF', why: 'Only decompensated CHF contraindicates pumps.' },
        { text: 'Suboccipital release', why: 'Autonomic balance comes after opening the drains.' },
      ],
      answer: 2,
      explanation: 'Lecture practice question: the **thoracic inlet is always first**.',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'A 70-year-old man has worsening dyspnea, orthopnea, bibasilar crackles, JVD and 3+ leg edema. BP 150/92, HR 110, RR 28, SpO2 88%. A student proposes pedal and thoracic pumps to "move the fluid." Best response?',
      choices: [
        { text: 'Proceed: edema is an indication', why: 'Not when decompensated.' },
        { text: 'Pumps are contraindicated in decompensated CHF because of pulmonary edema risk', why: 'Correct.' },
        { text: 'Do only the splenic pump', why: 'Still a pump.' },
        { text: 'Do the atelectasis version of the thoracic pump', why: 'Still a pump.' },
        { text: 'Pump only the legs', why: 'Same fluid load.' },
      ],
      answer: 1,
      explanation: '**Decompensated CHF** (and anuric renal failure off dialysis) is an absolute contraindication to **pump** techniques.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 55-year-old is 1 day after abdominal surgery with low-grade fever, decreased breath sounds at the left base and plate-like atelectasis on CXR. BP and HR are stable. Which lymphatic technique specifically addresses atelectasis?',
      choices: [
        { text: 'Pedal pump at 2/s', why: 'Not targeted.' },
        { text: 'Thoracic pump held through exhalation and inhalation for 3–5 cycles, then suddenly released on inhalation', why: 'Correct.' },
        { text: 'Abdominal pump at 20–30/min', why: 'Recent abdominal surgery; not targeted.' },
        { text: 'Petrissage of the arms', why: 'No.' },
        { text: 'Popliteal release', why: 'Peripheral.' },
      ],
      answer: 1,
      explanation: 'Atelectasis version: hold the chest down, then **sudden release** → rapid deep inhalation inflates atelectatic segments.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old has community-acquired pneumonia with T 103.4 °F, HR 112, BP 118/74. Antibiotics have not been started. What is most appropriate regarding lymphatic OMT?',
      choices: [
        { text: 'Start vigorous thoracic pumping immediately', why: 'Relative contraindication before antibiotics.' },
        { text: 'Start antibiotics first; fever >102 °F with bacterial infection is a relative contraindication (risk of dissemination/sepsis)', why: 'Correct.' },
        { text: 'Lymphatic OMT is never used in infection', why: 'Infection is an indication.' },
        { text: 'Splenic pump only', why: 'Still lymphatic.' },
        { text: 'Pedal pump only', why: 'Still lymphatic.' },
      ],
      answer: 1,
      explanation: 'Bacterial infection with **fever >102 °F** or risk of spread → increased sepsis risk if antibiotics haven\'t started.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 26-year-old at 32 weeks\' gestation has bilateral ankle edema without hypertension or proteinuria. After opening the thoracic inlet and releasing the respiratory diaphragm, which next area best opens drainage from the legs?',
      choices: [
        { text: 'Posterior axillary fold', why: 'Upper extremity.' },
        { text: 'Popliteal fossa (and pelvic diaphragm)', why: 'Correct: lower-extremity "diaphragms."' },
        { text: 'Submandibular space', why: 'Head.' },
        { text: 'Splenic pump', why: 'Pumps come after drains are open.' },
        { text: 'Pectoral traction', why: 'Upper body.' },
      ],
      answer: 1,
      explanation: 'Central → peripheral: inlet, respiratory diaphragm, then **pelvic diaphragm and popliteal fossa** for the legs. Pregnancy edema is an indication.',
      omm: true,
    },
    {
      id: 'c6',
      stem:
        'A 48-year-old woman with right arm lymphedema after a completed course of breast cancer treatment (no active disease) asks about OMT. After the thoracic inlet, which area is the key terminal drainage site for the arm?',
      choices: [
        { text: 'Popliteal fossa', why: 'Lower extremity.' },
        { text: 'Posterior axillary fold', why: 'Correct.' },
        { text: 'Ischiorectal fossa', why: 'Pelvis.' },
        { text: 'Cisterna chyli', why: 'Not accessible as a release site; drains the lower body.' },
        { text: 'Tentorium cerebelli', why: 'Head.' },
      ],
      answer: 1,
      explanation: 'Posterior axillary fold = **terminal lymphatic drainage of the UE** (Zink). Note: **early-stage cancer** is a relative contraindication (theoretical spread).',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 22-year-old with severe persistent asthma (recent ED visit) has a viral URI and chest congestion. Which technique carries a specific risk?',
      choices: [
        { text: 'Thoracic inlet MFR', why: 'Generally gentle.' },
        { text: 'Thoracic pump, which may trigger reflex bronchospasm', why: 'Correct.' },
        { text: 'Suboccipital release', why: 'Gentle.' },
        { text: 'Rib raising', why: 'Gentle; often helpful.' },
        { text: 'Pedal pump', why: 'Not the specific risk named.' },
      ],
      answer: 1,
      explanation: 'Relative contraindication: **severe asthma** → **thoracic pump** may cause reflex bronchospasm.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 65-year-old with ESRD on scheduled hemodialysis (last session yesterday), euvolemic, has leg edema from immobility after a stroke. Which statement is best?',
      choices: [
        { text: 'Any renal failure absolutely contraindicates all lymphatic OMT', why: 'Only anuria/renal failure NOT on dialysis for pumps.' },
        { text: 'Pumps are not absolutely contraindicated because he is on dialysis; start with the inlet and diaphragms and monitor', why: 'Correct.' },
        { text: 'Only petrissage is allowed', why: 'No.' },
        { text: 'Do pumps first, then open the inlet', why: 'Wrong order.' },
        { text: 'Lymphatic OMT worsens immobility edema', why: 'Limited mobility is an indication.' },
      ],
      answer: 1,
      explanation: 'The pump contraindication is **renal failure not on dialysis**. Immobility edema is an indication; sequence central → peripheral.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 40-year-old with chronic low back pain has persistent bilateral paraspinal hypertonicity and mild abdominal bloating. Why might relieving the hypertonic muscles improve lymph flow?',
      choices: [
        { text: 'Hypertonic muscles pump lymph faster', why: 'Sustained contraction collapses vessels.' },
        { text: 'Sustained contraction collapses lymphatics and veins; relaxing them restores rhythmic flow', why: 'Correct.' },
        { text: 'Muscles have no effect on lymph', why: 'They do.' },
        { text: 'It only affects arterial flow', why: 'No.' },
        { text: 'It lowers interstitial pressure to zero', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: forceful sustained contraction **collapses lymphatics and veins**, and flow ceases. "This is where OMT comes in."',
      omm: true,
    },
    {
      id: 'c10',
      stem:
        'A patient\'s respiratory diaphragm is flattened and restricted from COPD. Which mechanism of lymph return is most impaired?',
      choices: [
        { text: 'Lacteal absorption', why: 'Not the main issue.' },
        { text: 'The thoracoabdominal pressure gradient and crural pumping of the cisterna chyli', why: 'Correct.' },
        { text: 'Arterial pulsation of the carotids', why: 'Minor.' },
        { text: 'Valve formation in lymph vessels', why: 'Structural, not affected.' },
        { text: 'Peripheral interstitial pressure in the hand', why: 'Not primary.' },
      ],
      answer: 1,
      explanation: 'The diaphragm ("lymphatic heart") creates **negative thoracic/positive abdominal** pressure and its **crura pump the cisterna chyli**; a flat, restricted diaphragm loses that pump. Doming helps.',
      omm: true,
    },
  ],
}
