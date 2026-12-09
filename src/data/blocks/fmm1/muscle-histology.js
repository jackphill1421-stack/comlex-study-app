// Source: FMM1/Histology.zip › Muscle_Histology_Fall_2026_August_19_3pm.pdf — Edward Friedlander (78 slides, PDF)
// Content marked beyondLecture is board-standard material not on the slides.
// Decorative photos (athletes, boxers, cartoons) intentionally not reproduced.

const sarcSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sarcomere relaxed and contracted. Z-disc to Z-disc is one sarcomere. Thin actin filaments attach to Z-discs; thick myosin filaments are centered on the M-line. I-band contains only actin, A-band is the length of myosin, H-zone contains only myosin. On contraction the I-band and H-zone shorten and the A-band stays the same length">
<style>
.sa-t{fill:var(--ink);font-size:13px;font-weight:700}
.sa-s{fill:var(--muted);font-size:11px}
.sa-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="sa-t" x="340" y="18" text-anchor="middle">The sarcomere: what shortens and what doesn't</text>
<text class="sa-b" x="20" y="54">Relaxed</text>
<g>
<line x1="80" y1="40" x2="80" y2="120" stroke="var(--c1)" stroke-width="4"/>
<line x1="620" y1="40" x2="620" y2="120" stroke="var(--c1)" stroke-width="4"/>
<line x1="350" y1="40" x2="350" y2="120" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4 3"/>
<g stroke="var(--c3)" stroke-width="2.5">
<line x1="80" y1="56" x2="290" y2="56"/><line x1="80" y1="80" x2="290" y2="80"/><line x1="80" y1="104" x2="290" y2="104"/>
<line x1="410" y1="56" x2="620" y2="56"/><line x1="410" y1="80" x2="620" y2="80"/><line x1="410" y1="104" x2="620" y2="104"/>
</g>
<g stroke="var(--c4)" stroke-width="7">
<line x1="200" y1="68" x2="500" y2="68"/><line x1="200" y1="92" x2="500" y2="92"/>
</g>
</g>
<text class="sa-s" x="80" y="36" text-anchor="middle">Z</text><text class="sa-s" x="620" y="36" text-anchor="middle">Z</text><text class="sa-s" x="350" y="36" text-anchor="middle">M</text>
<path d="M80,132 h120 M500,132 h120" stroke="var(--c3)" stroke-width="2"/>
<text class="sa-s" x="140" y="146" text-anchor="middle">½ I-band</text><text class="sa-s" x="560" y="146" text-anchor="middle">½ I-band</text>
<path d="M200,132 h300" stroke="var(--c4)" stroke-width="2"/>
<text class="sa-s" x="350" y="146" text-anchor="middle">A-band (length of myosin)</text>
<path d="M290,158 h120" stroke="var(--c6)" stroke-width="2"/>
<text class="sa-s" x="350" y="172" text-anchor="middle">H-zone (myosin only)</text>
<text class="sa-b" x="20" y="214">Contracted</text>
<g>
<line x1="150" y1="200" x2="150" y2="280" stroke="var(--c1)" stroke-width="4"/>
<line x1="550" y1="200" x2="550" y2="280" stroke="var(--c1)" stroke-width="4"/>
<line x1="350" y1="200" x2="350" y2="280" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4 3"/>
<g stroke="var(--c3)" stroke-width="2.5">
<line x1="150" y1="216" x2="335" y2="216"/><line x1="150" y1="240" x2="335" y2="240"/><line x1="150" y1="264" x2="335" y2="264"/>
<line x1="365" y1="216" x2="550" y2="216"/><line x1="365" y1="240" x2="550" y2="240"/><line x1="365" y1="264" x2="550" y2="264"/>
</g>
<g stroke="var(--c4)" stroke-width="7">
<line x1="200" y1="228" x2="500" y2="228"/><line x1="200" y1="252" x2="500" y2="252"/>
</g>
</g>
<path d="M150,292 h50 M500,292 h50" stroke="var(--c3)" stroke-width="2"/>
<path d="M200,300 h300" stroke="var(--c4)" stroke-width="2"/>
<path d="M335,292 h30" stroke="var(--c6)" stroke-width="2"/>
<text class="sa-s" x="350" y="316" text-anchor="middle">A-band unchanged · I-band and H-zone shrink · Z-discs move closer</text>
<text class="sa-s" x="350" y="192" text-anchor="middle">green = actin (thin) · purple = myosin (thick) · red = Z-disc · dashed = M-line</text>
</svg>`

const wrapSvg = `
<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Connective tissue wrappings of skeletal muscle: epimysium around the whole muscle, perimysium around fascicles, endomysium around each muscle fiber with capillaries. Each muscle fiber contains myofibrils made of sarcomeres, with peripheral nuclei and satellite cells under the basal lamina">
<style>
.wr-t{fill:var(--ink);font-size:13px;font-weight:700}
.wr-s{fill:var(--muted);font-size:11px}
.wr-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="wr-t" x="340" y="18" text-anchor="middle">Muscle → fascicle → fiber → myofibril → sarcomere</text>
<circle cx="110" cy="120" r="80" fill="var(--fill1)" stroke="var(--c5)" stroke-width="5"/>
<g fill="var(--fill3)" stroke="var(--c5)" stroke-width="2">
<circle cx="80" cy="95" r="28"/><circle cx="140" cy="95" r="28"/><circle cx="80" cy="152" r="28"/><circle cx="140" cy="152" r="28"/>
</g>
<text class="wr-b" x="110" y="214" text-anchor="middle">Whole muscle</text>
<path d="M168,95 L270,82 M168,152 L270,178" stroke="var(--line)"/>
<circle cx="330" cy="130" r="66" fill="var(--fill3)" stroke="var(--c5)" stroke-width="3"/>
<g fill="var(--fill2)" stroke="var(--c6)" stroke-width="1.5">
<circle cx="300" cy="100" r="22"/><circle cx="350" cy="96" r="22"/><circle cx="295" cy="150" r="22"/><circle cx="345" cy="148" r="22"/><circle cx="380" cy="122" r="16"/>
</g>
<g fill="var(--c4)"><circle cx="318" cy="88" r="3"/><circle cx="368" cy="86" r="3"/><circle cx="278" cy="162" r="3"/><circle cx="362" cy="164" r="3"/></g>
<g fill="var(--c1)"><circle cx="324" cy="124" r="3"/><circle cx="372" cy="104" r="3"/><circle cx="320" cy="164" r="3"/></g>
<text class="wr-b" x="330" y="214" text-anchor="middle">One fascicle</text>
<text class="wr-b" x="440" y="58">Epimysium</text>
<text class="wr-s" x="440" y="72">fascia around the whole muscle</text>
<text class="wr-b" x="440" y="98">Perimysium</text>
<text class="wr-s" x="440" y="112">around each fascicle; vessels, nerves</text>
<text class="wr-b" x="440" y="138">Endomysium</text>
<text class="wr-s" x="440" y="152">around each fiber; capillaries (red)</text>
<text class="wr-b" x="440" y="178">Fiber (myocyte)</text>
<text class="wr-s" x="440" y="192">peripheral nuclei (purple dots);</text>
<text class="wr-s" x="440" y="206">satellite cells under the basal lamina</text>
</svg>`

export default {
  summary: [
    '**Three muscle types:** **skeletal** (striated, voluntary, strong and quick, can fatigue), **cardiac** (striated, involuntary, must never fatigue), **smooth** (non-striated, involuntary, slow but powerful; walls of hollow organs and vessels).',
    '**Sarcomere** = **Z-disc to Z-disc** (Z-discs mostly **α-actinin**). **Thin = actin** (anchored at Z), **thick = myosin** (anchored at M-line). **A-band** = length of myosin (**never changes**), **I-band** = actin only, **H-zone** = myosin only; **I and H shrink** with contraction. **Sarcoplasmic reticulum** (modified SER) stores Ca²⁺; **titin** and **desmin** are structural.',
    '**Skeletal muscle fibers** are **multinucleated** cells (fused myoblasts) with **peripheral nuclei**; **satellite cells** are the stem cells for repair and hypertrophy. Wrappings: **endomysium** (each fiber, with capillaries) → **perimysium** (fascicles) → **epimysium** (whole muscle). **Muscle spindles** sense stretch; **Golgi tendon organs** sense tension.',
    '**Fiber types:** **type I** = slow, oxidative, mitochondria-rich, **red** ("one slow red ox"; postural/endurance); **type II** = fast, glycolytic, glycogen-rich, **white** (bursts). The **motor neuron determines fiber type** (NADH stain darkens type I).',
    '**Cardiac muscle:** branching, usually **one central nucleus** (often polyploid), **lipofuscin** at the nuclear poles, **intercalated discs** (fascia adherens + desmosomes + **gap junctions** for electrical coupling). **Smooth muscle:** spindle cells with a central **cigar-shaped nucleus**, **dense bodies** (α-actinin), **caveolae**, **calmodulin/MLCK** (no troponin), gap junctions, basal lamina around each cell.',
  ],
  sections: [
    {
      id: 'types',
      title: 'Three types of muscle',
      nodes: [
        {
          type: 'table',
          head: ['Feature', 'Skeletal', 'Cardiac', 'Smooth'],
          rows: [
            ['Lecture tagline', '"Strong, quick, **voluntary**"; can push to fatigue', '"Strong, quick, **involuntary**"; must **never fatigue**', '"Weak, slow, **involuntary**" (but powerful over time)'],
            ['Striations', '**Yes**', '**Yes**', '**No**'],
            ['Cell shape', 'Long cylinder, often tendon to tendon', '**Branching** individual cells', 'Short **spindle** (~15:1)'],
            ['Nuclei', '**Many, peripheral**', '**1 (–2), central**, often 4n+', '**1, central, cigar-shaped**'],
            ['Cell junctions', 'None between fibers', '**Intercalated discs** (gap junctions)', '**Gap junctions**'],
            ['Ca²⁺ sensor (beyond)', 'Troponin C', 'Troponin C', '**Calmodulin** → MLCK'],
            ['Regeneration (beyond)', 'Yes: **satellite cells**', 'Essentially none → **scar** after MI', 'Yes: divides (hyperplasia; leiomyoma)'],
            ['Response to training', 'Bigger (resistance), more efficient (aerobic)', 'Bigger and more efficient (aerobic)', 'Not trained voluntarily'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Involuntary" doesn\'t mean unresponsive to the mind',
          text: 'You can\'t contract smooth or cardiac muscle at will, but thoughts and sensations change autonomic output to them (fear → tachycardia, pallor, goosebumps; relaxation → slower heart rate). Biofeedback and breathing techniques work through this autonomic route, not through voluntary control of the muscle itself.',
        },
      ],
    },
    {
      id: 'sarcomere',
      title: 'The sarcomere and striations',
      nodes: [
        { type: 'svg', title: 'Sarcomere bands, relaxed vs contracted', svg: sarcSvg },
        {
          type: 'table',
          head: ['Structure', 'Definition'],
          rows: [
            ['**Sarcomere**', 'Z-disc to Z-disc: the basic structural and functional unit of striated muscle'],
            ['**Z-disc** ("zwischen" = between)', 'Anchors **actin**; mostly **α-actinin**; three-dimensional, despite "Z-line"'],
            ['**M-line**', 'Center of the sarcomere; anchors **myosin** (myosin halves join); not visible on routine light microscopy'],
            ['**A-band**', 'Wherever there is **myosin** (dark, birefringent); **length constant** during contraction'],
            ['**I-band**', '**Actin only** (light); bisected by the Z-disc; **shortens** with contraction'],
            ['**H-zone**', '**Myosin only** (where actin doesn\'t reach); wide relaxed, **narrow when contracted**'],
            ['**Myofibril**', 'A row of sarcomeres end to end; muscle bulks up by enlarging myofibrils'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'HIZ shrinkage',
          text: '**H**, **I** and the distance between **Z**-discs shrink; the **A**-band stays the same ("**A** is **A**lways the same"). Also: d**A**rk = **A**-band, l**I**ght = **I**-band.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where "A" and "I" come from',
          text: 'The slides say "A" and "I" are German for "bends light" and "doesn\'t bend light." The letters stand for **anisotropic** (A-band: birefringent in polarized light, because of the ordered myosin) and **isotropic** (I-band: not birefringent). The underlying point (the myosin region is the one that rotates polarized light and looks dark) is right.',
        },
        { type: 'slide', n: 9, caption: 'Z line, M line, H zone; lighter I bands and the darker A band.', identify: ['Z line', 'M line', 'H zone', 'A band', 'I band'] },
        { type: 'slide', n: 14, caption: 'EM of a vertical stack of five myofibrils.', identify: ['Z-discs', 'A-bands', 'I-bands', 'H-zones', 'Mitochondria between myofibrils'] },
        { type: 'slide', n: 20, caption: 'Skeletal muscle cross-striations on light microscopy.', identify: ['Dark A-bands', 'Light I-bands', 'Peripheral nuclei'] },
        { type: 'slide', n: 27, caption: 'Sarcoplasmic reticulum and T-tubules around a myofibril.', identify: ['T-tubule (from the surface)', 'Terminal cisternae of SR', 'Longitudinal SR', 'Sarcomere'] },
        { type: 'slide', n: 28, caption: 'EM: T-tubules and SR (triads) at the A–I junction.', identify: ['T-tubules', 'Terminal cisternae', 'Triad'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How the signal gets inside the fiber',
          text: 'A skeletal muscle fiber is too thick for surface depolarization to reach its core. **T-tubules** are invaginations of the sarcolemma that carry the action potential inward. In skeletal muscle each T-tubule is flanked by two **terminal cisternae** of the **sarcoplasmic reticulum** (a **triad**, at the **A–I junction**). The voltage sensor in the T-tubule (**DHP receptor**) is mechanically linked to the **ryanodine receptor (RyR1)** on the SR, which releases Ca²⁺ onto troponin. Cardiac muscle has **dyads** at the Z-line and relies on Ca²⁺-induced Ca²⁺ release.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Titin anchors myosin, not actin',
          text: 'Slide 30 says "titin anchors the actin to the Z-disks." **Titin** is a giant elastic protein that runs from the **Z-disc to the M-line** and anchors the **thick (myosin) filaments**, centering them and giving muscle passive elasticity. Actin is anchored at the Z-disc by **α-actinin**, and **nebulin** runs along the thin filament as a length ruler. **Desmin** (an intermediate filament) links neighboring Z-discs to each other and to the sarcolemma; desmin mutations cause myofibrillar myopathy and cardiomyopathy, and desmin immunostaining identifies muscle tumors (beyond).',
        },
        {
          type: 'p',
          text: 'Skeletal fibers are packed with **mitochondria** between myofibrils and store **glycogen** for when they really need it. On cross-section at the A-band, each thick (myosin) filament is surrounded by a hexagon of thin (actin) filaments.',
        },
      ],
    },
    {
      id: 'skeletal',
      title: 'Skeletal muscle organization',
      nodes: [
        { type: 'svg', title: 'Connective tissue wrappings', svg: wrapSvg },
        {
          type: 'table',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Muscle fiber / myocyte**', 'One skeletal muscle **cell**: many sarcomeres, often running from tendon to tendon'],
            ['**Sarcolemma**', 'The muscle cell\'s plasma membrane'],
            ['**Nuclei**', '**Many, at the periphery** (out of the way of the contractile machinery)'],
            ['**Satellite cells**', 'Reserve stem cells between the sarcolemma and basal lamina; CD56-positive, while differentiated myocytes are negative'],
            ['**Endomysium**', 'Thin collagen (with reticulin) around **each fiber**; carries **capillaries** (one between every pair of adjacent fibers) and tiny nerves. Rule: blood vessels run only through connective tissue'],
            ['**Perimysium**', 'Looser CT around **groups of fibers (fascicles)**; small arteries, veins and nerves'],
            ['**Epimysium**', 'Fascia surrounding the **entire muscle**; entry point for big vessels and nerves (the thin white coat seen in lab)'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Cross-section: muscle fibers (M) with peripheral nuclei.', identify: ['Muscle fibers (M)', 'Peripheral nuclei', 'Endomysium'] },
        { type: 'slide', n: 34, caption: 'Satellite cells: CD56 immunostain marks satellite cells (arrowhead), not myocyte nuclei (arrows).', identify: ['Satellite cell (arrowhead)', 'Myocyte nuclei (arrows)'] },
        { type: 'slide', n: 37, caption: 'Capillary with red cells between adjacent muscle fibers (longitudinal section).', identify: ['Capillary', 'Erythrocytes', 'Muscle cell nucleus', 'WBC'] },
        { type: 'slide', n: 39, caption: 'Transverse section: endomysium with capillaries between fibers.', identify: ['Endomysium', 'Capillaries', 'Peripheral nuclei'] },
        { type: 'slide', n: 41, caption: 'Perimysium separates groups of fibers (fascicles).', identify: ['Perimysium', 'Fascicles'] },
        { type: 'slide', n: 42, caption: 'Epimysium wraps the whole muscle.', identify: ['Epimysium', 'Perimysium', 'Endomysium', 'Muscle fibers'] },
        { type: 'slide', n: 43, caption: 'Trichrome: name the numbered structures.', identify: ['1 Myocyte nucleus', '2 Collagen of endomysium', '3 Capillary in endomysium', '4 Perimysium'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why skeletal fibers are multinucleated, and how they grow',
          items: [
            'The lecture links many nuclei to fiber length. The developmental reason is **fusion of many myoblasts** into one syncytial cell; each nucleus then supplies its own region (the myonuclear domain).',
            'Slide 35 says fibers thicken "without increasing the numbers of nuclei." During substantial hypertrophy, **satellite cells divide and fuse with the fiber, donating new nuclei**. The extra nuclei persist after detraining, the best current explanation for the lecture\'s "**muscles have a memory**."',
            '**Central nuclei** in skeletal muscle are abnormal: regenerating fibers, **myopathies** (e.g., centronuclear myopathy, muscular dystrophies).',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 44, caption: 'Muscle spindle: small intrafusal fibers in a capsule among regular fibers.', identify: ['Capsule', 'Intrafusal fibers', 'Extrafusal fibers'] },
        {
          type: 'table',
          title: 'Proprioceptors',
          head: ['Receptor', 'Location', 'Senses', 'Reflex'],
          rows: [
            ['**Muscle spindle**', 'Within the muscle, parallel to fibers; miniature (intrafusal) fibers; **group Ia/II** afferents, **γ motor neurons** set sensitivity (beyond)', '**Stretch** (length, rate)', '**Deep tendon (myotatic) reflex**: contraction of the stretched muscle'],
            ['**Golgi tendon organ**', '**Muscle–tendon junction**; **group Ib** afferents (beyond)', '**Tension**', 'Inhibits the muscle under high tension (**autogenic inhibition**) to protect it'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Spindles, tendon organs and OMT',
          items: [
            '**Counterstrain:** placing the patient in the position of ease shortens the dysfunctional muscle and is theorized to quiet inappropriate **muscle spindle** (γ-loop) firing; hold ~90 s, return slowly.',
            '**Muscle energy:** the patient contracts against isometric resistance, then the operator takes up slack to a new barrier. The post-contraction relaxation was historically attributed to **Golgi tendon organ** (Ib) autogenic inhibition; current thinking emphasizes increased stretch tolerance and viscoelastic change.',
            'Reciprocal inhibition (contracting the antagonist relaxes the agonist, via spindle Ia interneurons) is used when the agonist is too painful to contract.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Fiber types',
          head: ['Feature', 'Type I ("slow twitch")', 'Type II ("fast twitch")'],
          rows: [
            ['Job', 'Stability and **endurance** (posture)', '**Bursts** of speed and power'],
            ['Energy', '**Oxidative phosphorylation**: many **mitochondria**, myoglobin', '**Glycolysis**: much **glycogen**, fewer mitochondria'],
            ['Color', '**Red** (cytochromes, myoglobin): chicken "dark meat"', '**White**: chicken breast'],
            ['NADH stain', '**Darker**', 'Lighter'],
            ['Mnemonic', '"**One slow red ox**"', ''],
          ],
        },
        { type: 'slide', n: 47, caption: 'NADH stain: type I fibers dark, type II light, in a checkerboard.', identify: ['Dark type I fibers', 'Light type II fibers', 'Checkerboard (mixed) pattern'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Fiber type grouping = denervation and reinnervation',
          text: 'Every human muscle is **mixed**, and normal muscle shows a random **checkerboard** of types. The **motor neuron determines the fiber type**, so after a neuron dies, surviving neurons sprout to re-innervate orphaned fibers and convert them to their own type. Biopsy then shows **fiber type grouping**: a hallmark of **neurogenic** disease (ALS, peripheral neuropathy), while ongoing denervation gives **grouped atrophy** of small angular fibers. Myopathies instead show variable fiber size, central nuclei, necrosis and regeneration.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cardiac',
      title: 'Cardiac muscle',
      nodes: [
        {
          type: 'p',
          text: 'Heart muscle must contract and relax fast and strongly, so it is **striated**. But ventricular muscle runs in many directions, and cells can\'t run "the full length of the muscle," so cardiac myocytes are **individual, branching cells** joined end to end by **intercalated discs** that couple them mechanically and electrically.',
        },
        { type: 'slide', n: 53, caption: 'Cardiac muscle: branching fibers with intercalated discs and central nuclei.', identify: ['Intercalated disks', 'Central nucleus', 'Branching fibers'] },
        { type: 'slide', n: 55, caption: 'Myocardial nuclei are large, central and often polyploid.', identify: ['Central nuclei', 'Intercalated discs', 'Interstitial capillaries'] },
        { type: 'slide', n: 57, caption: 'Cardiac vs smooth muscle in cross-section: both have central nuclei; cardiac fibers are much bigger.', identify: ['Cardiac fibers (large, capillaries between)', 'Smooth muscle cells (small)'] },
        { type: 'slide', n: 58, caption: 'Lipofuscin granules at the poles of cardiac nuclei.', identify: ['Golden-brown lipofuscin at the nuclear poles'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lipofuscin is a wear-and-tear pigment, not nuclear armor',
          text: 'The instructor\'s view (slide 58) is that perinuclear lipofuscin granules protect the nuclei from the force of contraction. The accepted explanation: **lipofuscin** is an indigestible residue of **lipid peroxidation** (oxidized membranes) that accumulates inside **lysosomes** of long-lived, non-dividing cells (cardiac myocytes, neurons, hepatocytes). It builds up with **age** and atrophy ("**brown atrophy**" of the heart), and sits at the nuclear poles because that is where the Golgi–lysosome zone lies. It is a marker of **free-radical injury over time**, high-yield in cell injury.',
        },
        { type: 'slide', n: 60, caption: 'Intercalated disc on light microscopy and EM (arrows): a step-like junction in place of a Z line.', identify: ['Intercalated disc', 'Transverse and longitudinal portions'] },
        { type: 'slide', n: 61, caption: 'Intercalated disc schematic: fascia adherens, macula adherens (desmosome) and gap junction.', identify: ['Zonula/fascia adherens', 'Macula adherens (desmosome)', 'Gap junction'] },
        {
          type: 'table',
          title: 'Intercalated disc components',
          head: ['Junction', 'Function'],
          rows: [
            ['**Fascia adherens**', 'Anchors **actin** of the terminal sarcomere (replaces the Z-disc at the cell end); transmits force cell to cell'],
            ['**Desmosomes** (macula adherens)', 'Anchor **desmin** intermediate filaments; keep cells from pulling apart'],
            ['**Gap junctions** (connexin 43, beyond)', '**Electrical coupling** so the myocardium contracts as a functional syncytium. "Your life depends on them"'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'When intercalated disc proteins fail',
          text: '**Arrhythmogenic right ventricular cardiomyopathy** is mostly caused by mutations in **desmosomal** proteins (plakophilin-2, desmoplakin): myocytes detach and are replaced by **fat and fibrous tissue**, mainly in the RV → ventricular arrhythmias and sudden death in young athletes. **Naxos** and **Carvajal** syndromes add woolly hair and palmoplantar keratoderma, the skin-heart link that desmosomes explain.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'smooth',
      title: 'Smooth muscle',
      nodes: [
        {
          type: 'p',
          text: 'Smooth muscle lines the walls of hollow organs and vessels and sets the width of their lumens. Its cells are short, **spindle-shaped** (average **15:1** length to width), each with one central **"cigar-shaped" nucleus**. There are no visible striations because the contractile units aren\'t lined up in register.',
        },
        { type: 'slide', n: 63, caption: 'Smooth muscle: longitudinal (top) and transverse (bottom) cuts.', identify: ['Cigar-shaped central nuclei', 'Spindle cells', 'Transversely cut cells'] },
        { type: 'slide', n: 64, caption: 'Edema between cells shows their spindle shape.', identify: ['Spindle-shaped smooth muscle cells'] },
        { type: 'slide', n: 66, caption: 'Contraction model: actin–myosin units anchored to dense bodies pull the cell into a shortened, puckered shape.', identify: ['Dense bodies', 'Actin–myosin bundles', 'Intermediate filaments', 'Contracted cell'] },
        {
          type: 'table',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Dense bodies** (and membrane dense plaques)', 'Anchor actin, like Z-discs; mostly **α-actinin**'],
            ['Contractile apparatus', 'Actin–myosin bundles crisscross the cell (a lattice), so contraction shortens and twists the cell; intermediate filaments (**desmin**; **vimentin** in vascular smooth muscle, beyond) link dense bodies'],
            ['Ca²⁺ control', '**Calmodulin** → **myosin light-chain kinase**, not troponin/tropomyosin'],
            ['**Caveolae**', 'Flask-shaped membrane pits under the sarcolemma; concentrate Ca²⁺ channels and signaling proteins'],
            ['Basement membrane', 'Each cell has its own **basal lamina** (thickened in long-standing **diabetes**: microvascular disease)'],
            ['Coupling', '**Gap junctions** let many cells contract together (single-unit smooth muscle)'],
            ['Endomysium', 'Very scanty: a few capillaries with a light weave of **reticulin**'],
          ],
        },
        { type: 'slide', n: 65, caption: 'Smooth muscle on EM: longitudinal and transverse cuts.', identify: ['Central nucleus', 'Dense bodies', 'Myofilaments', 'Basal lamina'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Caveolae aren\'t the smooth muscle SR',
          text: 'Slide 67 says caveolae "act as the sarcoplasmic reticulum." Smooth muscle has its own (modest) **sarcoplasmic reticulum** that stores and releases Ca²⁺ via **IP₃ receptors** and ryanodine receptors. **Caveolae** sit next to peripheral SR and act more like **primitive T-tubules**: they cluster L-type Ca²⁺ channels and receptors where Ca²⁺ enters from outside. Contraction draws on both extracellular Ca²⁺ and SR stores.',
          beyondLecture: true,
        },
        { type: 'slide', n: 69, caption: 'Reticulin (black) weaving around smooth muscle cells.', identify: ['Reticulin fibers', 'Smooth muscle cells'] },
        { type: 'slide', n: 70, caption: 'Trichrome: smooth muscle of the arterial media and gut wall; collagen blue.', identify: ['Arterial media (smooth muscle)', 'Adventitial collagen (blue)', 'Gut muscularis'] },
        {
          type: 'table',
          title: 'What smooth muscle does (lecture examples)',
          head: ['Site', 'Role'],
          rows: [
            ['**Arteries/arterioles**', 'Constrict and dilate to send blood where it is needed, even at rest; athletes shunt blood to working muscle and away from gut, liver and kidneys'],
            ['**Great veins**', '**Venous tone** sets venous return and therefore cardiac output'],
            ['Hollow organs', 'Gut, bladder, uterus contract and relax as appropriate'],
            ['**Arrector pili**', 'Each hair\'s own smooth muscle: "goose flesh"'],
          ],
        },
        { type: 'slide', n: 74, caption: 'Arrector pili: a strip of smooth muscle attached to a hair follicle.', identify: ['Arrector pili muscle', 'Hair follicle'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Venous tone matters, but "instant death" overstates it',
          text: 'Slide 71 says that if venous smooth muscle fails (nerve gas, a gunshot to the hindbrain), you die instantly. Loss of sympathetic venous and arterial tone causes **distributive (neurogenic) shock**: venous pooling, falling preload and hypotension. That is serious and treatable with fluids and vasopressors. Nerve agents kill mainly by **respiratory failure** (bronchorrhea, bronchospasm, paralysis of respiratory muscles and central apnea), and brainstem injury kills through loss of respiratory and vasomotor drive.',
          beyondLecture: true,
        },
        { type: 'slide', n: 76, caption: 'The only organ with skeletal muscle running in all directions: the tongue.', identify: ['Interlacing skeletal muscle bundles in multiple planes'] },
        {
          type: 'p',
          text: 'The lecture\'s closing trivia: the **tongue** is the organ with **skeletal** muscle running in all different directions; the **uterus** (myometrium) is the one with **smooth** muscle running in all directions, ideal for expelling a fetus and for clamping down on bleeding vessels after delivery.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why the myometrium\'s weave matters',
          text: 'After delivery, the crisscrossing myometrial fibers contract around the spiral arteries like "**living ligatures**." **Uterine atony** (failure of that contraction) is the **most common cause of postpartum hemorrhage**; first-line treatment is fundal massage and **oxytocin**.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which band of the sarcomere keeps the same length during contraction?',
      choices: [
        { text: 'I-band', why: 'Shortens.' },
        { text: 'H-zone', why: 'Shortens.' },
        { text: 'A-band', why: 'Correct. Equals the length of the myosin filaments.' },
        { text: 'Z-to-Z distance', why: 'Shortens: that is the sarcomere.' },
        { text: 'None of them', why: 'The A-band stays constant.' },
      ],
      answer: 2,
      explanation: 'Filaments slide; they don\'t shorten. A-band = myosin length → constant.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The H-zone contains:',
      choices: [
        { text: 'Actin only', why: 'That\'s the I-band.' },
        { text: 'Myosin only', why: 'Correct.' },
        { text: 'Both actin and myosin', why: 'The overlap is the rest of the A-band.' },
        { text: 'α-Actinin', why: 'Z-disc.' },
        { text: 'Desmin', why: 'Links Z-discs.' },
      ],
      answer: 1,
      explanation: 'H-zone = where actin doesn\'t reach; narrows on contraction.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Z-discs are composed mainly of:',
      choices: [
        { text: 'Titin', why: 'Spans Z to M; anchors myosin.' },
        { text: 'α-Actinin', why: 'Correct.' },
        { text: 'Troponin', why: 'On the thin filament.' },
        { text: 'Dystrophin', why: 'Links cytoskeleton to the sarcolemma.' },
        { text: 'Myosin', why: 'Thick filament.' },
      ],
      answer: 1,
      explanation: '**α-Actinin** anchors actin at the Z-disc (and at dense bodies in smooth muscle).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which protein runs from the Z-disc to the M-line and anchors the thick filaments?',
      choices: [
        { text: 'Nebulin', why: 'Runs along actin.' },
        { text: 'Titin', why: 'Correct. Slide 30 misattributes it to actin.' },
        { text: 'Desmin', why: 'Intermediate filament linking Z-discs.' },
        { text: 'Tropomyosin', why: 'Covers myosin-binding sites on actin.' },
        { text: 'Calmodulin', why: 'Smooth muscle Ca²⁺ sensor.' },
      ],
      answer: 1,
      explanation: '**Titin** centers myosin and provides passive elasticity.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The connective tissue surrounding each individual skeletal muscle fiber is the:',
      choices: [
        { text: 'Epimysium', why: 'Whole muscle.' },
        { text: 'Perimysium', why: 'Fascicles.' },
        { text: 'Endomysium', why: 'Correct.' },
        { text: 'Sarcolemma', why: 'The cell membrane.' },
        { text: 'Periosteum', why: 'Bone.' },
      ],
      answer: 2,
      explanation: 'Endo- (fiber) → peri- (fascicle) → epi- (muscle).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Where are the nuclei of normal adult skeletal muscle fibers located?',
      choices: [
        { text: 'One central nucleus', why: 'Cardiac and smooth muscle.' },
        { text: 'Many, at the periphery under the sarcolemma', why: 'Correct.' },
        { text: 'Many, central', why: 'Abnormal: regeneration or myopathy.' },
        { text: 'No nuclei', why: 'Muscle fibers are nucleated.' },
        { text: 'In the endomysium only', why: 'Those are fibroblast/capillary nuclei.' },
      ],
      answer: 1,
      explanation: 'Multinucleated syncytium with **peripheral** nuclei.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which cells regenerate injured skeletal muscle?',
      choices: [
        { text: 'Fibroblasts', why: 'Make scar.' },
        { text: 'Satellite cells', why: 'Correct.' },
        { text: 'Pericytes', why: 'Vessel support.' },
        { text: 'Macrophages', why: 'Clear debris.' },
        { text: 'Mature myonuclei dividing', why: 'Myonuclei are post-mitotic.' },
      ],
      answer: 1,
      explanation: '**Satellite cells** (under the basal lamina) proliferate and fuse.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Type I skeletal muscle fibers are characterized by:',
      choices: [
        { text: 'Fast twitch, glycolytic, white', why: 'Type II.' },
        { text: 'Slow twitch, oxidative, rich in mitochondria and myoglobin, red', why: 'Correct.' },
        { text: 'No mitochondria', why: 'They are mitochondria-rich.' },
        { text: 'Light staining with NADH', why: 'They stain dark.' },
        { text: 'Used mainly for sprinting', why: 'Type II.' },
      ],
      answer: 1,
      explanation: '"**One slow red ox**": type I = slow, red, oxidative.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which junction in the intercalated disc allows electrical coupling of cardiac myocytes?',
      choices: [
        { text: 'Fascia adherens', why: 'Mechanical; anchors actin.' },
        { text: 'Desmosome', why: 'Mechanical; anchors desmin.' },
        { text: 'Gap junction', why: 'Correct.' },
        { text: 'Tight junction', why: 'Not in intercalated discs.' },
        { text: 'Hemidesmosome', why: 'Epithelium to basement membrane.' },
      ],
      answer: 2,
      explanation: '**Gap junctions** (connexin 43) make the myocardium a functional syncytium.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Golden-brown granules at the poles of cardiac myocyte nuclei in an 85-year-old are:',
      choices: [
        { text: 'Hemosiderin from hemorrhage', why: 'Iron; Prussian blue-positive, in macrophages.' },
        { text: 'Lipofuscin, a wear-and-tear residue of lipid peroxidation', why: 'Correct.' },
        { text: 'Melanin', why: 'Melanocytes.' },
        { text: 'Glycogen', why: 'Unstained/PAS-positive.' },
        { text: 'Protective armor for the nucleus', why: 'The lecturer\'s idea, not the accepted function.' },
      ],
      answer: 1,
      explanation: '**Lipofuscin** accumulates in lysosomes of long-lived cells with age.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In smooth muscle, actin filaments are anchored to:',
      choices: [
        { text: 'Z-discs', why: 'Smooth muscle has no Z-discs.' },
        { text: 'Dense bodies', why: 'Correct.' },
        { text: 'M-lines', why: 'Striated muscle.' },
        { text: 'Intercalated discs', why: 'Cardiac.' },
        { text: 'T-tubules', why: 'Not anchors.' },
      ],
      answer: 1,
      explanation: '**Dense bodies** (α-actinin) are the smooth muscle equivalent of Z-discs.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which stretch receptor initiates the deep tendon reflex?',
      choices: [
        { text: 'Golgi tendon organ', why: 'Senses tension; inhibits.' },
        { text: 'Muscle spindle', why: 'Correct.' },
        { text: 'Pacinian corpuscle', why: 'Vibration.' },
        { text: 'Meissner corpuscle', why: 'Light touch.' },
        { text: 'Free nerve ending', why: 'Pain/temperature.' },
      ],
      answer: 1,
      explanation: 'Tap → tendon stretch → **spindle** Ia afferents → α motor neuron → contraction.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-year-old boy has difficulty climbing stairs and rises from the floor by "walking" his hands up his legs. His calves are enlarged and firm. CK is 18,000 U/L. A muscle biopsy is most likely to show which pattern?',
      choices: [
        { text: 'Fiber type grouping', why: 'Neurogenic (reinnervation).' },
        { text: 'Variation in fiber size, necrosis, regenerating fibers with central nuclei, and fibrofatty replacement; absent dystrophin', why: 'Correct. Duchenne.' },
        { text: 'Normal fibers with perivascular inflammation only', why: 'Not dystrophy.' },
        { text: 'Ragged red fibers', why: 'Mitochondrial myopathy.' },
        { text: 'Grouped atrophy of angular fibers', why: 'Denervation (e.g., SMA).' },
      ],
      answer: 1,
      explanation: '**Duchenne** (X-linked, dystrophin frameshift): myopathic pattern; pseudohypertrophy = fat/fibrosis; Gowers sign.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 61-year-old man with progressive asymmetric hand weakness, fasciculations and brisk reflexes has a deltoid biopsy. NADH staining shows large clusters of uniformly dark fibers next to clusters of uniformly light fibers instead of a checkerboard. What explains the pattern?',
      choices: [
        { text: 'Primary myopathy with fiber necrosis', why: 'Doesn\'t produce type grouping.' },
        { text: 'Denervation followed by reinnervation by surviving motor neurons, which impose their own fiber type', why: 'Correct.' },
        { text: 'Disuse atrophy', why: 'Preferential type II atrophy, no grouping.' },
        { text: 'Steroid myopathy', why: 'Type II atrophy.' },
        { text: 'Mitochondrial DNA mutation', why: 'Ragged red fibers.' },
      ],
      answer: 1,
      explanation: 'The lecture: **the motor neuron determines fiber type**. Reinnervation → **fiber type grouping** (neurogenic: ALS).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 35-year-old woman has had low back and groin pain for 6 weeks after a weekend of gardening. She has a tender point about 7 cm medial to the ASIS in the iliac fossa. She is treated by flexing her hips and externally rotating her thighs until the tenderness drops by 70%, holding 90 seconds, then slowly returning her to neutral. Which receptor\'s activity is this technique primarily thought to reset?',
      choices: [
        { text: 'Golgi tendon organ (Ib)', why: 'Associated with muscle energy post-isometric relaxation, not counterstrain.' },
        { text: 'Muscle spindle (γ-loop, Ia)', why: 'Correct.' },
        { text: 'Pacinian corpuscle', why: 'Vibration.' },
        { text: 'Nociceptive free nerve endings alone', why: 'Pain reduction follows the spindle reset.' },
        { text: 'Baroreceptors', why: 'Blood pressure.' },
      ],
      answer: 1,
      explanation: '**Counterstrain**: passive shortening into the position of ease quiets inappropriate **spindle** firing; slow return avoids re-triggering it. (Iliacus tender point.)',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 22-year-old soccer player collapses on the field and cannot be resuscitated. Autopsy shows the right ventricular wall largely replaced by fat and fibrous tissue. Genetic testing shows a plakophilin-2 mutation. Which structure is defective?',
      choices: [
        { text: 'Desmosomes of the intercalated disc', why: 'Correct. ARVC.' },
        { text: 'Gap junctions', why: 'Not the primary defect in most ARVC.' },
        { text: 'Sarcomeric myosin', why: 'Hypertrophic cardiomyopathy.' },
        { text: 'Dystrophin', why: 'Duchenne/Becker cardiomyopathy (dilated).' },
        { text: 'Titin truncation', why: 'Common in dilated cardiomyopathy.' },
      ],
      answer: 0,
      explanation: 'Desmosomal failure → myocytes detach → fibrofatty replacement → ventricular arrhythmias (**ARVC**).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 63-year-old man dies 3 months after a large anterior MI. The infarcted region shows a dense collagen scar with no new cardiac myocytes, while a nearby skeletal muscle injury from a fall at the same time healed with new fibers. Which explains the difference?',
      choices: [
        { text: 'Cardiac muscle lacks an effective satellite-cell population; skeletal muscle has satellite cells', why: 'Correct.' },
        { text: 'Skeletal muscle is avascular', why: 'It\'s highly vascular.' },
        { text: 'Cardiac myocytes are multinucleated syncytia', why: 'They are individual cells.' },
        { text: 'The MI was too small to regenerate', why: 'Size isn\'t the issue.' },
        { text: 'Cardiac myocytes lack mitochondria', why: 'They are mitochondria-rich.' },
      ],
      answer: 0,
      explanation: 'Skeletal muscle regenerates from **satellite cells**; myocardium heals by **scar**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 39-year-old woman has heavy menstrual bleeding and an enlarged, irregular uterus. Hysterectomy shows well-circumscribed whorled masses made of intersecting fascicles of spindle cells with blunt-ended, cigar-shaped central nuclei and no atypia or necrosis. These tumors arise from:',
      choices: [
        { text: 'Skeletal muscle', why: 'Multinucleated, peripheral nuclei, striations.' },
        { text: 'Smooth muscle of the myometrium', why: 'Correct. Leiomyoma.' },
        { text: 'Endometrial glands', why: 'Adenomyosis/carcinoma.' },
        { text: 'Fibroblasts of the cervix', why: 'Not the cell type.' },
        { text: 'Cardiac muscle', why: 'Not present.' },
      ],
      answer: 1,
      explanation: 'Cigar-shaped nuclei in spindle cells = **smooth muscle** → **leiomyoma** (fibroid), the most common uterine tumor.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 31-year-old woman delivers vaginally after a prolonged oxytocin-augmented labor. Minutes later she has heavy bleeding; the uterus feels soft and boggy above the umbilicus. What is the basic mechanism of her hemorrhage?',
      choices: [
        { text: 'Failure of crisscrossing myometrial smooth muscle to contract around the spiral arteries', why: 'Correct. Uterine atony.' },
        { text: 'Cervical laceration', why: 'Uterus would be firm.' },
        { text: 'Retained skeletal muscle tone', why: 'Myometrium is smooth muscle.' },
        { text: 'Coagulation factor deficiency', why: 'Possible but not suggested by a boggy uterus.' },
        { text: 'Uterine inversion', why: 'No fundus would be palpable above the umbilicus.' },
      ],
      answer: 0,
      explanation: 'The lecture\'s trivia: the **uterus** has smooth muscle in **all directions**; that weave acts as living ligatures. **Atony** = #1 cause of postpartum hemorrhage.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A section of muscle shows branching fibers with central nuclei, cross-striations, and dark step-like lines crossing the fibers at irregular intervals. Which tissue is this?',
      choices: [
        { text: 'Skeletal muscle', why: 'Peripheral nuclei, no intercalated discs.' },
        { text: 'Cardiac muscle', why: 'Correct.' },
        { text: 'Smooth muscle', why: 'No striations.' },
        { text: 'Muscle spindle', why: 'Intrafusal skeletal fibers in a capsule.' },
        { text: 'Myofibroblasts in a scar', why: 'No striations or discs.' },
      ],
      answer: 1,
      explanation: 'Branching + central nucleus + striations + **intercalated discs** = **cardiac**.',
      omm: false,
    },
  ],
}
