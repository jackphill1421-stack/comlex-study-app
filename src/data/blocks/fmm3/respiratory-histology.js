// Source: FMM3/Histology.zip › Respiratory_Histology_Fall_2026_October_01_8am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (78 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const airwaySvg = `
<svg viewBox="0 0 680 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Airway features from trachea to alveoli. Trachea and bronchi: pseudostratified ciliated columnar epithelium with goblet cells, submucosal seromucous glands, cartilage (C-rings in trachea, plates in bronchi), smooth muscle increasing as cartilage decreases. Bronchioles, about 1 mm: no cartilage, no glands, prominent smooth muscle, ciliated simple columnar to cuboidal epithelium with few goblet cells. Terminal bronchioles, about 0.5 mm: no goblet cells, ciliated cuboidal cells and many club cells. Respiratory bronchioles: cuboidal epithelium and club cells interrupted by alveoli, bits of smooth muscle; first site of gas exchange. Alveolar ducts and alveoli: type I pneumocytes (simple squamous, about 95 percent of surface), type II pneumocytes (cuboidal, surfactant from lamellar bodies), alveolar macrophages; smooth muscle knobs at alveolar openings.">
<style>.aw-t{fill:var(--ink);font-size:13px;font-weight:700}.aw-h{fill:var(--muted);font-size:10.5px;font-weight:700}.aw-n{fill:var(--ink);font-size:11.5px;font-weight:700}.aw-v{fill:var(--ink);font-size:10.5px}</style>
<text class="aw-t" x="340" y="18" text-anchor="middle">Airway ladder: what disappears as you go down</text>
<text class="aw-h" x="20" y="44" text-anchor="start">LEVEL</text>
<text class="aw-h" x="160" y="44" text-anchor="start">EPITHELIUM</text>
<text class="aw-h" x="330" y="44" text-anchor="start">GOBLET</text>
<text class="aw-h" x="388" y="44" text-anchor="start">GLANDS</text>
<text class="aw-h" x="444" y="44" text-anchor="start">CARTILAGE</text>
<text class="aw-h" x="512" y="44" text-anchor="start">MUSCLE</text>
<text class="aw-h" x="566" y="44" text-anchor="start">CLUB</text>
<text class="aw-h" x="612" y="44" text-anchor="start">GAS EXCH.</text>
<rect x="12" y="50" width="656" height="36" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="72" text-anchor="start">Trachea</text>
<text class="aw-v" x="160" y="72" text-anchor="start">pseudostratified ciliated col.</text>
<circle cx="334" cy="68" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="68" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="68" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="68" r="4.5" fill="var(--c4)" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="68" r="4.5" fill="var(--c4)" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="68" r="4.5" fill="var(--c4)" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="72" text-anchor="start">C-rings</text>
<circle cx="516" cy="68" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="68" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="68" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="68" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="68" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="68" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="68" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="68" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="68" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<rect x="12" y="90" width="656" height="36" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="112" text-anchor="start">Bronchi</text>
<text class="aw-v" x="160" y="112" text-anchor="start">pseudostratified ciliated col.</text>
<circle cx="334" cy="108" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="108" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="108" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="108" r="4.5" fill="var(--c4)" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="108" r="4.5" fill="var(--c4)" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="108" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="112" text-anchor="start">plates</text>
<circle cx="516" cy="108" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="108" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="108" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="108" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="108" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="108" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="108" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="108" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="108" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<rect x="12" y="130" width="656" height="36" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="152" text-anchor="start">Bronchioles (~1 mm)</text>
<text class="aw-v" x="160" y="152" text-anchor="start">ciliated simple col. → cuboidal</text>
<circle cx="334" cy="148" r="4.5" fill="var(--c5)" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="148" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="148" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="148" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="148" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="148" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="152" text-anchor="start">—</text>
<circle cx="516" cy="148" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="148" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="148" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="148" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="148" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="148" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="148" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="148" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="148" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<rect x="12" y="170" width="656" height="36" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="192" text-anchor="start">Terminal bronchioles</text>
<text class="aw-v" x="160" y="192" text-anchor="start">ciliated cuboidal</text>
<circle cx="334" cy="188" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="188" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="188" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="188" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="188" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="188" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="192" text-anchor="start">—</text>
<circle cx="516" cy="188" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="188" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="188" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="188" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="188" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="188" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="188" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="188" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="188" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<rect x="12" y="210" width="656" height="36" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="232" text-anchor="start">Respiratory bronchioles</text>
<text class="aw-v" x="160" y="232" text-anchor="start">cuboidal + alveoli</text>
<circle cx="334" cy="228" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="228" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="228" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="228" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="228" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="228" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="232" text-anchor="start">—</text>
<circle cx="516" cy="228" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="228" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="228" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="228" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="228" r="4.5" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="228" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="228" r="4.5" fill="var(--c3)" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="228" r="4.5" fill="var(--c3)" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="228" r="4.5" fill="none" stroke="var(--c3)" stroke-width="1.2"/>
<rect x="12" y="250" width="656" height="36" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="aw-n" x="20" y="272" text-anchor="start">Alveolar ducts / alveoli</text>
<text class="aw-v" x="160" y="272" text-anchor="start">type I + type II pneumocytes</text>
<circle cx="334" cy="268" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="346" cy="268" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="358" cy="268" r="4.5" fill="none" stroke="var(--c5)" stroke-width="1.2"/>
<circle cx="392" cy="268" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="404" cy="268" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<circle cx="416" cy="268" r="4.5" fill="none" stroke="var(--c4)" stroke-width="1.2"/>
<text class="aw-v" x="448" y="272" text-anchor="start">—</text>
<circle cx="516" cy="268" r="4.5" fill="var(--c1)" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="528" cy="268" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="540" cy="268" r="4.5" fill="none" stroke="var(--c1)" stroke-width="1.2"/>
<circle cx="570" cy="268" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="582" cy="268" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="594" cy="268" r="4.5" fill="none" stroke="var(--c2)" stroke-width="1.2"/>
<circle cx="618" cy="268" r="4.5" fill="var(--c3)" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="630" cy="268" r="4.5" fill="var(--c3)" stroke="var(--c3)" stroke-width="1.2"/>
<circle cx="642" cy="268" r="4.5" fill="var(--c3)" stroke="var(--c3)" stroke-width="1.2"/>
<text class="aw-v" x="20" y="310" text-anchor="start">● = relative amount. Cartilage and glands end together at ~1 mm (bronchiole).</text>
<text class="aw-v" x="20" y="326" text-anchor="start">Goblet cells end at the terminal bronchiole, where club cells take over.</text>
<text class="aw-v" x="20" y="342" text-anchor="start">Smooth muscle is most prominent in bronchioles (asthma bronchospasm).</text>
<text class="aw-v" x="20" y="358" text-anchor="start">No muscularis mucosae anywhere: an elastic layer separates lamina propria and submucosa.</text>
</svg>
`

export default {
  summary: [
    '**Respiratory epithelium** is **pseudostratified ciliated columnar with goblet cells**. Every cell touches the basement membrane, even though the nuclei sit at different levels. With the submucosal glands it forms the **mucociliary escalator**. It also contains **basal (stem) cells**, **brush cells** (chemosensory) and **Kulchitsky (neuroendocrine) cells**.',
    'Going down the tree: **cartilage and glands disappear at the bronchiole (~1 mm)**; **goblet cells disappear at the terminal bronchiole**, where **club cells** take over; **alveoli first appear at the respiratory bronchiole** (the first gas exchange). Smooth muscle is **most prominent in bronchioles**.',
    'There is **no muscularis mucosae** anywhere in the respiratory tract. An **elastic layer** separates the lamina propria from the submucosa.',
    'Alveoli: **type I pneumocytes** (simple squamous, most of the surface, gas exchange); **type II pneumocytes** (cuboidal, **lamellar bodies = surfactant**); **alveolar ("dust") macrophages**; **pores of Kohn** for collateral ventilation. The septum has a **thin side** for gas exchange and a **thick side** for support and fluid drainage.',
    '**Pulmonary arteries follow the airways**; **pulmonary veins run in the interlobular septa**. **Olfactory epithelium** contains bipolar receptor neurons, **sustentacular cells** (the COVID-19 target behind anosmia), basal cells and **Bowman glands**.',
  ],
  sections: [
    {
      id: 'epithelium',
      title: 'Respiratory epithelium and the mucociliary escalator',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why this epithelium',
          text: 'Inhaled air carries particles and microbes. The conducting airways trap them in a **mucus blanket**, made by goblet cells and submucosal seromucous glands, floating on a thin watery **periciliary layer**. **Cilia** (9+2 axonemes driven by **dynein**) beat in coordinated waves that push the blanket **up toward the pharynx**, where it is swallowed. This is the **mucociliary escalator**. A tall **pseudostratified** layer packs enough ciliated and goblet cells into one sheet to do this, and **basal stem cells** replace them.',
        },
        { type: 'slide', n: 5, caption: 'Pseudostratified ciliated columnar epithelium: every cell sits on the basement membrane, but the nuclei lie at different levels. (1) ciliated cells, (2) goblet cells, (3) basal cells (stem and neuroendocrine).', identify: ['Ciliated columnar cells', 'Goblet cells', 'Basal cells', 'Basement membrane'] },
        {
          type: 'table',
          title: 'Cells of the respiratory epithelium',
          head: ['Cell', 'Share / look', 'Function'],
          rows: [
            ['**Ciliated columnar**', 'The majority; ~300 cilia per cell (beyond lecture: the figure)', 'Move mucus toward the pharynx'],
            ['**Goblet**', 'Mucin-filled, PAS⁺', 'Mucus; **increase with smoking, asthma and chronic bronchitis**'],
            ['**Basal**', 'Short cells on the basement membrane', '**Stem cells**'],
            ['**Brush**', '**~3%**, microvilli instead of cilia', 'Probably **chemoreceptors**; synapse on sensory nerves'],
            ['**Small granule / Kulchitsky**', 'Neuroendocrine; dense-core neurosecretory granules on EM', 'Paracrine amines and peptides; the cell of origin for **small cell carcinoma and carcinoid** (beyond lecture)'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Brush cells (microvilli, probably chemoreceptors) and small granule (Kulchitsky) neuroendocrine cells within the respiratory epithelium.', identify: ['Brush cell', 'Small granule (Kulchitsky) cell', 'Ciliated cells'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Smoking and the cilia',
          text: 'Slide 7 says the "one pack immobilizes the cilia" claim is false, because almost all older smokers still have ciliated epithelium. That is fair against the exaggeration. But for exams, smoking **does** impair mucociliary clearance: **cilia beat more slowly and are fewer**, **goblet cells and submucosal glands multiply** (the **Reid index** rises in chronic bronchitis), and long exposure causes **squamous metaplasia**. That metaplasia removes cilia from the affected patch and precedes **squamous cell carcinoma**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Primary ciliary dyskinesia (Kartagener)',
          text: 'An autosomal recessive **dynein arm** defect leaves the cilia immotile. The result is **chronic sinusitis, bronchiectasis, situs inversus** (no nodal cilia during embryogenesis) and **infertility** (immotile sperm; impaired fallopian tube transport → ectopic pregnancy risk). Nasal nitric oxide is low.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'olfactory',
      title: 'Olfactory epithelium',
      nodes: [
        {
          type: 'list',
          items: [
            'This tall **pseudostratified columnar** epithelium sits at the **roof of the nasal cavity**, over the **cribriform plate**.',
            '**Olfactory receptor cells** are **bipolar neurons**. The dendrite ends in an **olfactory vesicle (knob)** bearing **non-motile cilia** with odorant receptors (~350 kinds in humans). The axons pass through the cribriform plate as **CN I** to the olfactory bulb.',
            '**Sustentacular (supporting) cells** have microvilli. They express **ACE2 and TMPRSS2**, which made them the **target of SARS-CoV-2**. Their injury explains COVID-19 **anosmia**; the neurons themselves are spared.',
            '**Basal cells** are stem cells. Olfactory neurons are among the few neurons **replaced throughout life** (beyond lecture).',
            '**Bowman glands** in the lamina propria secrete a serous fluid that dissolves odorants and flushes the surface.',
            '**Brush cells** synapse on **trigeminal (CN V)** fibers and are linked to the **sneeze** reflex.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Olfactory epithelium: supporting (sustentacular) cells, basal cells, and receptor neurons with non-motile cilia.', identify: ['Sustentacular cells', 'Olfactory receptor neurons', 'Basal cells', 'Lamina propria'] },
        { type: 'slide', n: 15, caption: 'Labeled olfactory mucosa: nasal aperture (NA), cilia (C), Bowman glands (BG), nerve bundles (N) and the cribriform plate (CP).', identify: ['Cilia', 'Bowman glands', 'Olfactory nerve bundles', 'Cribriform plate'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Anosmia questions',
          text: 'Head trauma with a **cribriform plate fracture** shears the CN I axons, causing anosmia and CSF rhinorrhea. **Kallmann syndrome** combines anosmia with **hypogonadotropic hypogonadism**, because GnRH neurons fail to migrate with the olfactory placode. Early anosmia is also an early sign of **Parkinson** and **Alzheimer** disease.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'upper-airway',
      title: 'Pharynx, epiglottis and larynx',
      nodes: [
        {
          type: 'list',
          items: [
            'The **nasopharynx** and sinuses have respiratory epithelium. The **oropharynx** has **non-keratinized stratified squamous** epithelium, because food abrades it.',
            'The **epiglottis** is a plate of **fenestrated elastic cartilage**, covered on both surfaces by stratified squamous epithelium near the tip. Respiratory epithelium reappears **below the epiglottis** on its laryngeal surface.',
            'The **true vocal cords** have **stratified squamous** epithelium (non-keratinized or lightly keratinized), because they vibrate and collide. The **vocal ligament** beneath is made of **elastic fibers only**.',
            'The **false vocal cords** (vestibular folds) and the rest of the larynx have **respiratory epithelium** with seromucous glands.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Epiglottis: elastic stain shows the fenestrated elastic cartilage core.', identify: ['Elastic cartilage', 'Perichondrium', 'Covering epithelium'] },
        { type: 'slide', n: 20, caption: 'Larynx: true vocal cords covered by stratified squamous epithelium; false vocal cords and the rest of the larynx covered by respiratory-type epithelium. The vocal ligaments are pure elastic fibers.', identify: ['True vocal cord', 'False vocal cord', 'Ventricle', 'Vocal ligament', 'Vocalis muscle'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Vocal cord lesions',
          text: 'Because the true cords are squamous, **laryngeal cancer is squamous cell carcinoma** (smoking, alcohol, HPV), presenting with **hoarseness**. **Singer’s nodules** form on the true cords. **Laryngeal papillomas** (HPV 6/11) occur in children (beyond lecture).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'trachea-bronchi',
      title: 'Trachea and bronchi',
      nodes: [
        {
          type: 'list',
          items: [
            '**Trachea:** respiratory mucosa → elastic layer → **submucosa with seromucous glands** → **C-shaped hyaline cartilage rings**, open **posteriorly** against the esophagus. The ends are bridged by the smooth **trachealis** muscle. The outer layer is **adventitia**.',
            'There is **no muscularis mucosae anywhere** in the respiratory system. A layer of **elastic fibers** separates the lamina propria from the submucosa.',
            '**BALT** (bronchus-associated lymphoid tissue) is analogous to MALT/GALT.',
            '**Bronchi:** **primary (main)** bronchi serve a whole lung; **secondary (lobar)** bronchi serve a lobe; **tertiary (segmental)** bronchi and smaller airways that still have cartilage and glands follow. The rings become **irregular cartilage plates**.',
            'Once bronchi enter the lung, a **spiral layer of smooth muscle** appears between the lamina propria and the submucosa. Muscle becomes **more prominent** and cartilage **less prominent** as the airways narrow.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Trachea: C-shaped cartilage open posteriorly, its ends joined by the trachealis muscle. The back lies against the esophagus.', identify: ['Hyaline cartilage ring', 'Trachealis muscle', 'Submucosal glands', 'Respiratory epithelium', 'Adventitia'] },
        { type: 'slide', n: 24, caption: 'There is no muscularis mucosae; a layer of elastic fibers separates the lamina propria from the submucosa (where glands lie).', identify: ['Lamina propria', 'Elastic fiber layer', 'Submucosa with glands'] },
        { type: 'slide', n: 28, caption: 'Intrapulmonary bronchus: a smooth muscle layer between the mucosa and the glandular submucosa, with cartilage plates.', identify: ['Respiratory epithelium', 'Smooth muscle layer', 'Seromucous glands', 'Cartilage plate'] },
        { type: 'slide', n: 30, caption: 'Smaller bronchus: cartilage and just a few submucosal glands.', identify: ['Cartilage plate', 'Remaining glands', 'Smooth muscle'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Foreign bodies and the right main bronchus',
          text: 'The right main bronchus is **wider, shorter and more vertical**, so aspirated material usually lodges there. Supine aspiration goes to the **superior segment of the right lower lobe** (or posterior segment of the RUL); upright aspiration goes to the **basal segments of the right lower lobe**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'bronchioles',
      title: 'Bronchioles: terminal and respiratory',
      nodes: [
        { type: 'svg', title: 'Airway ladder', svg: airwaySvg },
        {
          type: 'list',
          items: [
            '**Bronchioles (~1 mm):** cartilage and submucosal glands are (mostly) **gone**. There is a **good muscular wall**, and the epithelium becomes simple ciliated columnar to cuboidal with few goblet cells. A bronchiole usually runs alongside a small pulmonary artery. The muscle often **constricts after death or biopsy**, which gives a crumpled look.',
            'A **pulmonary lobule** is the lung supplied by one of the largest (~1 mm) bronchioles, outlined by faint fibrous septa. A **pulmonary acinus** is the unit supplied by **one terminal bronchiole**.',
            '**Terminal bronchioles (~0.5 mm):** the last purely conducting airway. In health, **goblet cells are gone**. The epithelium is **ciliated cuboidal** with numerous **club cells**.',
            '**Club cells** (formerly Clara cells) have a **domed apical surface**, stubby microvilli, **no cilia** and no stainable mucin. They secrete a protective surface coat (**CC16**, surfactant proteins), **detoxify** inhaled toxins with **CYP450**, and act as **progenitor cells** for the bronchiolar epithelium (beyond lecture: the last three).',
            '**Respiratory bronchioles:** the walls are interrupted by **alveoli**, so **gas exchange begins here**. Patches of cuboidal epithelium (club and ciliated cells) and **bits of smooth muscle** remain. Each terminal bronchiole gives rise to several (on average ~19) respiratory bronchioles. Elastic tension from the surrounding lung holds them open, so they can be **as wide as or wider than terminal bronchioles (up to 0.5 mm)**.',
          ],
        },
        { type: 'slide', n: 32, caption: 'A bronchiole (~1 mm): no cartilage or glands, a good muscular wall.', identify: ['Bronchiole lumen', 'Smooth muscle', 'Accompanying pulmonary artery', 'No cartilage'] },
        { type: 'slide', n: 36, caption: 'Terminal bronchiole: goblet cells gone; ciliated epithelium becoming cuboidal.', identify: ['Terminal bronchiole', 'Ciliated cuboidal epithelium', 'Smooth muscle'] },
        { type: 'slide', n: 37, caption: 'Club cells: domed surfaces bulging into the lumen, no cilia, no stainable mucin.', identify: ['Club cells (domed apex)', 'Ciliated cells'] },
        { type: 'slide', n: 38, caption: 'Thin section of club cells showing their secretory product in vacuoles.', identify: ['Club cell secretory granules'] },
        { type: 'slide', n: 45, caption: 'Classic photo showing several levels: terminal bronchiole, respiratory bronchiole (red dashes), alveolar ducts and alveoli.', identify: ['Terminal bronchiole', 'Respiratory bronchiole', 'Alveolar duct', 'Alveoli'] },
        { type: 'slide', n: 46, caption: 'Respiratory bronchiole wall: bits of smooth muscle and cuboidal epithelium between the alveolar openings.', identify: ['Smooth muscle bits', 'Cuboidal epithelium', 'Alveolar outpockets'] },
        { type: 'slide', n: 48, caption: 'Elastic stain: elastic fibers in alveolar septa tether a respiratory bronchiole open. (This patient had early emphysema; healthy lung has more elastic.)', identify: ['Respiratory bronchiole', 'Small artery', 'Elastic fibers in septa'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why bronchioles collapse in emphysema and spasm in asthma',
          text: 'Bronchioles have **no cartilage**. They stay open only because **elastic alveolar walls pull radially** on them. Destroy those walls (emphysema) and the airways **collapse on expiration** (air trapping). Because bronchioles have the **most smooth muscle relative to wall thickness**, they are also where **bronchospasm** narrows the airway in asthma. Airway resistance actually peaks in the **medium-sized bronchi**, because the many small airways lie in parallel (beyond lecture).',
        },
        {
          type: 'table',
          title: 'Emphysema patterns map onto the acinus',
          head: ['Type', 'Part of acinus', 'Lobe', 'Cause'],
          rows: [
            ['**Centriacinar (centrilobular)**', '**Respiratory bronchioles** (central); distal alveoli spared', '**Upper lobes**', '**Smoking**'],
            ['**Panacinar**', 'Whole acinus, from respiratory bronchiole to alveoli', '**Lower lobes**', '**α1-antitrypsin deficiency**'],
            ['Paraseptal', 'Distal acinus near septa and pleura', 'Upper, subpleural', 'Young men; **spontaneous pneumothorax**'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'alveoli',
      title: 'Alveolar ducts, alveoli and the blood–air barrier',
      nodes: [
        {
          type: 'list',
          items: [
            'Respiratory bronchioles lead to **alveolar ducts**, then **atria**, then **alveolar sacs**. The walls of the alveolar ducts are made mostly of alveolar openings, each ringed by a **knob of smooth muscle**. In real sections you cannot always tell these levels apart.',
            '**Type I pneumocytes:** **simple squamous** cells covering **~95% of the surface** (beyond lecture: the figure). They form the gas-exchange side and **cannot divide**.',
            '**Type II pneumocytes ("septal cells"):** **cuboidal**, with stubby microvilli and **lamellar bodies** (stored **surfactant**). They are also the **progenitors of type I cells** after injury (beyond lecture).',
            '**Alveolar macrophages ("dust cells")** come from monocytes. They sit in the septa and air spaces and today usually contain **carbon**.',
            '**Fibroblasts** make the collagen and, especially, the **elastin** that keep the alveoli intact.',
            '**Pores of Kohn** (alveolus to alveolus) and **canals of Lambert** (alveolus to bronchiole) develop in childhood and allow **collateral ventilation** past a plug. The **channels of Martin** (bronchiole to bronchiole) are disputed.',
          ],
        },
        { type: 'slide', n: 51, caption: 'Alveoli arising from a respiratory bronchiole. The alveolar duct walls are mostly alveoli, with a knob of smooth muscle at each opening.', identify: ['Respiratory bronchiole', 'Alveolar duct', 'Alveolar sac', 'Smooth muscle knobs'] },
        { type: 'slide', n: 57, caption: 'Alveolus schematic: type I pneumocytes (simple squamous) cover most of the surface; type II pneumocytes release surfactant from lamellar bodies.', identify: ['Type I pneumocyte', 'Type II pneumocyte', 'Capillary', 'Alveolar macrophage'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The blood–air barrier has two sides',
          text: 'Across the **thin side** of the septum, gas passes through only three layers: the **type I cell cytoplasm**, a **fused basement membrane**, and the **capillary endothelium** (about 0.2–0.5 µm, beyond lecture). That is where diffusion happens. The **thick side** carries interstitium (collagen, elastin, fibroblasts) for **support and fluid drainage** toward the lymphatics. Interstitial edema collects first on the thick side, which protects gas exchange until fluid overwhelms it.',
        },
        { type: 'slide', n: 61, caption: 'EM of an alveolar wall: the thin side (top; gas exchange) and the thick side (bottom; support and fluid drainage).', identify: ['Capillary lumen with RBC', 'Fused basement membrane (thin side)', 'Interstitium (thick side)', 'Type I cell cytoplasm'] },
        { type: 'slide', n: 62, caption: 'Schematic of the "two sides" of an alveolar septum.', identify: ['Thin side', 'Thick side', 'Capillary'] },
        { type: 'slide', n: 64, caption: 'Type II pneumocyte on EM with lamellar bodies (surfactant).', identify: ['Lamellar bodies', 'Microvilli', 'Type II pneumocyte nucleus'] },
        { type: 'slide', n: 65, caption: 'Pulmonary alveoli at light microscopy: thin septa with capillaries.', identify: ['Alveolar space', 'Septal capillaries', 'Type II cell', 'Macrophage'] },
        { type: 'slide', n: 68, caption: 'A smoker who died of left heart failure: septal macrophages hold black carbon, and intra-alveolar macrophages (arrow) hold brown iron pigment ("heart-failure cells").', identify: ['Carbon-laden septal macrophages', 'Hemosiderin-laden alveolar macrophages'] },
        { type: 'slide', n: 69, caption: 'Pores of Kohn between pairs of alveoli allow collateral ventilation.', identify: ['Pore of Kohn', 'Alveolar septum'] },
        { type: 'slide', n: 70, caption: 'Find the pores of Kohn beyond the labeled one.', identify: ['Pores of Kohn'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Surfactant and type II cells',
          items: [
            'Surfactant is mainly **dipalmitoylphosphatidylcholine (lecithin)**. It **lowers surface tension**, most in small alveoli, preventing collapse (Laplace: P = 2T/r).',
            'Production starts around **week 20–24** and is adequate by about **35 weeks**. Fetal lung maturity: **L/S ratio > 2**. **Glucocorticoids** speed it; **maternal diabetes** (fetal insulin) slows it.',
            '**Neonatal RDS:** preterm birth, ground-glass films, **hyaline membranes**. **ARDS** in adults: diffuse alveolar damage with hyaline membranes; type II cells proliferate to repair.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vessels-pleura',
      title: 'Vessels, lymphatics and pleura',
      nodes: [
        {
          type: 'list',
          items: [
            '**Pulmonary arteries follow the bronchi and bronchioles** out to the alveoli, so an artery sits beside each airway.',
            '**Pulmonary veins do not follow the arteries.** They run toward and within the **interlobular septa**. **Do not expect artery–vein pairs** in most of the lung.',
            'The **bronchial arteries** (systemic) supply the airway walls and **anastomose** with the pulmonary system. Bronchial venous blood partly drains into the pulmonary veins, which adds a small **physiologic shunt** (beyond lecture).',
            'There are **two lymphatic systems**: (1) a deep system along the **bronchi and pulmonary arteries** to the hilum; (2) a superficial system along the **interlobular septa** to the **pleura**, then over the surface back to the hilum. Alveolar walls themselves have no lymphatics (beyond lecture).',
            'The **visceral pleura** is thin but tough fibrous tissue covered by a single layer of **mesothelium**.',
          ],
        },
        { type: 'slide', n: 73, caption: 'The pulmonary arterial tree follows the bronchi and bronchioles to the alveoli.', identify: ['Bronchiole', 'Accompanying pulmonary artery'] },
        { type: 'slide', n: 75, caption: 'Pulmonary veins (red) travel to the interlobular septa rather than following the arteries back up the airway tree.', identify: ['Pulmonary vein in septum', 'Pulmonary artery beside airway'] },
        { type: 'slide', n: 76, caption: 'Two lymphatic drainage systems: one along the arteries and bronchi, one along the interlobular septa to the pleura.', identify: ['Bronchovascular lymphatics', 'Septal lymphatics', 'Pleural lymphatics'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Septal lines',
          text: 'In **congestive heart failure** or **lymphangitic carcinomatosis**, the septal lymphatics and veins distend, producing **Kerley B lines**: short horizontal lines at the lung bases that reach the pleura.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'omm',
      title: 'OMM integration',
      nodes: [
        {
          type: 'callout',
          variant: 'omm',
          title: 'Lung viscerosomatics and lymphatics (beyond lecture)',
          items: [
            '**Lungs and bronchi:** sympathetic **T1–T6** (T2–T7 in some texts). Sympathetic tone causes **bronchodilation** and thicker secretions. Parasympathetic tone via the **vagus** (OA/C1–C2) causes **bronchoconstriction** and more glandular secretion.',
            '**Diaphragm:** **phrenic C3–C5**. **Chapman points:** upper lung = 3rd intercostal space near the sternum; lower lung = 4th intercostal space near the sternum.',
            '**Rib raising** normalizes sympathetic tone and improves rib excursion. **Thoracic inlet release**, **diaphragm doming** and the **thoracic (lymphatic) pump** help clear secretions in pneumonia. Use a gentle pump in severe COPD or suspected pulmonary embolism; avoid it with fractured ribs.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The most distal airway level that normally contains goblet cells is the:',
      choices: [
        { text: 'Trachea', why: 'Has goblet cells, but more distal airways do too.' },
        { text: 'Bronchiole (~1 mm)', why: 'Correct. A few remain; they disappear at the terminal bronchiole.' },
        { text: 'Terminal bronchiole', why: 'Goblet cells are absent here in health; club cells take over.' },
        { text: 'Respiratory bronchiole', why: 'No goblet cells.' },
        { text: 'Alveolar duct', why: 'No goblet cells.' },
      ],
      answer: 1,
      explanation: 'Goblet cells end where the terminal bronchiole begins.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Cartilage and submucosal glands disappear from the airway at about what diameter?',
      choices: [
        { text: '1 cm (lobar bronchus)', why: 'Lobar bronchi still have cartilage plates and glands.' },
        { text: '5 mm (segmental bronchus)', why: 'Still cartilaginous.' },
        { text: '1 mm (bronchiole)', why: 'Correct. Bronchioles lack cartilage and glands but have a good muscular wall.' },
        { text: '0.5 mm (terminal bronchiole)', why: 'They are already gone by this level.' },
        { text: '0.2 mm (alveolar duct)', why: 'Far distal.' },
      ],
      answer: 2,
      explanation: 'About 1 mm marks the bronchus → bronchiole transition.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The first airway level at which gas exchange occurs is the:',
      choices: [
        { text: 'Terminal bronchiole', why: 'Purely conducting.' },
        { text: 'Respiratory bronchiole', why: 'Correct. Alveoli bud from its wall.' },
        { text: 'Segmental bronchus', why: 'Conducting.' },
        { text: 'Bronchiole (~1 mm)', why: 'Conducting.' },
        { text: 'Alveolar sac', why: 'Gas exchange occurs there, but it is not the first level.' },
      ],
      answer: 1,
      explanation: 'The respiratory zone begins at the respiratory bronchiole.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Non-ciliated, dome-shaped cells in terminal bronchioles that lack mucin and secrete a protective surface coat are:',
      choices: [
        { text: 'Goblet cells', why: 'Mucin-filled and absent at this level.' },
        { text: 'Club cells', why: 'Correct. Formerly called Clara cells.' },
        { text: 'Type II pneumocytes', why: 'Alveolar, with lamellar bodies.' },
        { text: 'Brush cells', why: 'Microvillous chemoreceptors, about 3% of cells.' },
        { text: 'Kulchitsky cells', why: 'Neuroendocrine basal cells.' },
      ],
      answer: 1,
      explanation: 'Club cells: secretion, CYP450 detoxification and progenitor function.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which layer is absent throughout the respiratory tract?',
      choices: [
        { text: 'Lamina propria', why: 'Present.' },
        { text: 'Basement membrane', why: 'Present.' },
        { text: 'Muscularis mucosae', why: 'Correct. An elastic fiber layer separates the lamina propria from the submucosa instead.' },
        { text: 'Submucosa', why: 'Present in the trachea and bronchi (with glands).' },
        { text: 'Adventitia', why: 'Present around the trachea.' },
      ],
      answer: 2,
      explanation: 'No muscularis mucosae anywhere in the airway. The bronchial smooth muscle is a separate layer.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Lamellar bodies are characteristic of which cell?',
      choices: [
        { text: 'Type I pneumocyte', why: 'Thin squamous cell with no lamellar bodies.' },
        { text: 'Type II pneumocyte', why: 'Correct. Lamellar bodies store surfactant.' },
        { text: 'Alveolar macrophage', why: 'Phagocytic inclusions (carbon, hemosiderin).' },
        { text: 'Club cell', why: 'Secretory granules, not lamellar bodies.' },
        { text: 'Capillary endothelial cell', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Type II cells: surfactant + progenitors of type I.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The true vocal cords are covered by:',
      choices: [
        { text: 'Pseudostratified ciliated columnar epithelium', why: 'That covers the false cords and most of the larynx.' },
        { text: 'Stratified squamous epithelium', why: 'Correct. It resists the friction of vibration.' },
        { text: 'Simple cuboidal epithelium', why: 'No.' },
        { text: 'Transitional epithelium', why: 'Urinary.' },
        { text: 'Simple squamous epithelium', why: 'Too fragile.' },
      ],
      answer: 1,
      explanation: 'True cords = squamous (→ squamous cell carcinoma). False cords = respiratory epithelium.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The epiglottis is supported by:',
      choices: [
        { text: 'Hyaline cartilage', why: 'Trachea, bronchi and most laryngeal cartilages.' },
        { text: 'Elastic cartilage', why: 'Correct. A fenestrated elastic plate.' },
        { text: 'Fibrocartilage', why: 'Intervertebral discs, pubic symphysis.' },
        { text: 'Bone', why: 'No.' },
        { text: 'Skeletal muscle only', why: 'No cartilage-free support.' },
      ],
      answer: 1,
      explanation: 'Elastic cartilage: epiglottis, external ear, auditory tube.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In the olfactory epithelium, the cells that express ACE2 and were the main SARS-CoV-2 target are:',
      choices: [
        { text: 'Olfactory receptor neurons', why: 'They generally lack ACE2; anosmia comes from support-cell damage.' },
        { text: 'Sustentacular (supporting) cells', why: 'Correct.' },
        { text: 'Bowman gland cells', why: 'Secretory; not the main target described.' },
        { text: 'Brush cells', why: 'Trigeminal-linked; not the target.' },
        { text: 'Goblet cells', why: 'Not part of the olfactory epithelium.' },
      ],
      answer: 1,
      explanation: 'Sustentacular cells: microvilli, support, and the COVID-19 target.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Pulmonary veins within the lung are found mainly:',
      choices: [
        { text: 'Beside each bronchiole, paired with the artery', why: 'Arteries follow airways; veins do not.' },
        { text: 'In the interlobular septa', why: 'Correct.' },
        { text: 'In the bronchial submucosa', why: 'Bronchial vessels, not pulmonary veins.' },
        { text: 'Inside the cartilage plates', why: 'No.' },
        { text: 'In the visceral pleura only', why: 'Not only there.' },
      ],
      answer: 1,
      explanation: 'Artery with the airway; vein in the septum.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Pores of Kohn connect:',
      choices: [
        { text: 'Adjacent alveoli', why: 'Correct. They allow collateral ventilation.' },
        { text: 'Alveoli and bronchioles', why: 'Those are the canals of Lambert.' },
        { text: 'Adjacent bronchioles', why: 'Those are the (disputed) channels of Martin.' },
        { text: 'Capillaries and alveoli', why: 'The barrier has no pores.' },
        { text: 'Pleural space and alveoli', why: 'Pathologic (pneumothorax).' },
      ],
      answer: 0,
      explanation: 'Kohn = alveolus–alveolus; Lambert = alveolus–bronchiole.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The tracheal cartilage rings are open on which side, and what fills the gap?',
      choices: [
        { text: 'Anterior; thyroid isthmus', why: 'The rings are open posteriorly.' },
        { text: 'Posterior; trachealis smooth muscle', why: 'Correct. The back lies against the esophagus.' },
        { text: 'Lateral; elastic cartilage', why: 'No.' },
        { text: 'Posterior; skeletal muscle', why: 'The trachealis is smooth muscle.' },
        { text: 'The rings are complete circles', why: 'They are C-shaped.' },
      ],
      answer: 1,
      explanation: 'C-rings open posteriorly; the trachealis lets the esophagus expand with a bolus and narrows the trachea for coughing (beyond lecture).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 64-year-old man with a 60 pack-year history has a central hilar mass, a serum Na⁺ of 121 mEq/L with concentrated urine, and proximal muscle weakness that improves with repeated effort. Biopsy shows small blue cells with scant cytoplasm and neuroendocrine markers. Which normal epithelial cell shares this phenotype?',
      choices: [
        { text: 'Club cell', why: 'A bronchiolar secretory cell; not neuroendocrine.' },
        { text: 'Kulchitsky (small granule) cell', why: 'Correct. A neuroendocrine cell with dense-core granules.' },
        { text: 'Type II pneumocyte', why: 'Linked to adenocarcinoma (in situ) patterns.' },
        { text: 'Goblet cell', why: 'Mucinous; not neuroendocrine.' },
        { text: 'Brush cell', why: 'Chemosensory, not the classic link.' },
      ],
      answer: 1,
      explanation: 'Small cell carcinoma: central, smokers, SIADH, Lambert–Eaton, ACTH. Carcinoid tumors share the neuroendocrine lineage.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 26-year-old man has lifelong sinusitis, bronchiectasis and infertility. His heart sounds are loudest in the right chest. What is defective?',
      choices: [
        { text: 'CFTR chloride channel', why: 'CF causes infertility (absent vas deferens) but not situs inversus.' },
        { text: 'Dynein arms of ciliary axonemes', why: 'Correct. Primary ciliary dyskinesia (Kartagener).' },
        { text: 'Surfactant protein B', why: 'Causes neonatal respiratory failure.' },
        { text: 'α1-antitrypsin', why: 'Panacinar emphysema and liver disease.' },
        { text: 'Type IV collagen in basement membranes', why: 'Alport or Goodpasture disease.' },
      ],
      answer: 1,
      explanation: 'Immotile cilia → failed mucociliary escalator + situs inversus + immotile sperm.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 58-year-old woman who smokes 1 pack/day has upper-lobe-predominant emphysema on CT. Destruction is centered in the proximal part of each acinus, sparing the distal alveoli. Which structure is primarily involved?',
      choices: [
        { text: 'Respiratory bronchioles', why: 'Correct. Centriacinar emphysema.' },
        { text: 'Entire acinus uniformly in the lower lobes', why: 'Panacinar, from α1-antitrypsin deficiency.' },
        { text: 'Subpleural alveoli along septa', why: 'Paraseptal.' },
        { text: 'Segmental bronchi with cartilage', why: 'Emphysema is distal airspace enlargement.' },
        { text: 'Trachea', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Smoking → centriacinar, upper lobes. A1AT deficiency → panacinar, lower lobes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A boy is born at 29 weeks to a mother with poorly controlled gestational diabetes. Within hours he has grunting, retractions and a ground-glass chest film. Deficient product of which cell is responsible?',
      choices: [
        { text: 'Type I pneumocyte', why: 'Gas exchange surface; no surfactant.' },
        { text: 'Type II pneumocyte', why: 'Correct. Surfactant from lamellar bodies; fetal insulin delays its production.' },
        { text: 'Club cell', why: 'Contributes some proteins, but is not the main surfactant source.' },
        { text: 'Alveolar macrophage', why: 'Clears surfactant; does not make it.' },
        { text: 'Goblet cell', why: 'Mucus.' },
      ],
      answer: 1,
      explanation: 'Neonatal RDS: prematurity, maternal diabetes, C-section. Prevent with antenatal steroids; L/S ratio > 2 indicates maturity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 72-year-old woman with ischemic cardiomyopathy (EF 25%) dies of pulmonary edema. Lung sections show intra-alveolar macrophages filled with golden-brown, Prussian-blue-positive pigment. What is the pigment, and why is it there?',
      choices: [
        { text: 'Carbon, from inhaled smoke', why: 'Carbon is black and Prussian-blue-negative.' },
        { text: 'Hemosiderin, from RBCs that leaked into alveoli under high capillary pressure', why: 'Correct. These are "heart-failure cells".' },
        { text: 'Lipofuscin, from cell aging', why: 'Not iron-positive.' },
        { text: 'Melanin', why: 'Not iron-positive.' },
        { text: 'Bilirubin crystals', why: 'Not the finding.' },
      ],
      answer: 1,
      explanation: 'Left heart failure → high pulmonary venous pressure → RBC leakage → hemosiderin-laden macrophages.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 34-year-old nurse has sudden loss of smell and taste 3 days after a febrile illness, with no nasal congestion. Which statement best explains her anosmia?',
      choices: [
        { text: 'Destruction of olfactory receptor neurons, which cannot regenerate', why: 'Mechanism wrong, and olfactory neurons are replaced from basal cells.' },
        { text: 'Infection of ACE2-expressing sustentacular cells, disrupting support of the olfactory neurons', why: 'Correct. The classic SARS-CoV-2 mechanism, usually reversible.' },
        { text: 'Cribriform plate fracture', why: 'No trauma.' },
        { text: 'Failure of GnRH neuron migration', why: 'Kallmann syndrome is congenital.' },
        { text: 'Mucus obstruction from goblet cell hyperplasia', why: 'No congestion; that would be conductive loss.' },
      ],
      answer: 1,
      explanation: 'COVID-19 anosmia: sustentacular cells (ACE2, TMPRSS2); basal cells allow recovery.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 50-year-old man who has smoked for 35 years has a chronic productive cough for at least 3 months in each of the last 2 years. Bronchial biopsy would most likely show:',
      choices: [
        { text: 'Complete absence of cilia throughout the bronchial tree', why: 'The lecturer is right that cilia largely persist; diffuse loss is not expected.' },
        { text: 'Hypertrophy of submucosal glands (increased Reid index) and goblet cell hyperplasia, possibly with squamous metaplasia', why: 'Correct. Chronic bronchitis.' },
        { text: 'Cartilage in the respiratory bronchioles', why: 'Not a finding.' },
        { text: 'Type II pneumocyte loss', why: 'Not the defining lesion.' },
        { text: 'Granulomas with caseation', why: 'Tuberculosis.' },
      ],
      answer: 1,
      explanation: 'Chronic bronchitis: Reid index > 0.4, goblet cell hyperplasia, impaired (not abolished) mucociliary clearance.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 68-year-old man is admitted with right lower lobe pneumonia. On day 2 he has a weak cough and thick secretions. Exam shows restricted rib motion and tissue texture changes at the right upper thoracic paraspinals. Which OMT approach and rationale is most appropriate?',
      choices: [
        { text: 'High-velocity thrust to T6–T8 to stimulate the vagus', why: 'Thoracic HVLA does not act on the vagus; vagal input is addressed at OA/C1–C2.' },
        { text: 'Rib raising at about T1–T6 to normalize sympathetic tone and improve rib excursion, with a thoracic lymphatic pump', why: 'Correct. This supports secretion clearance and ventilation.' },
        { text: 'Sacral rocking to modulate pelvic splanchnics', why: 'Pelvic parasympathetics do not serve the lung.' },
        { text: 'Strong compression of the 3rd intercostal Chapman point until the pain resolves', why: 'Chapman points are diagnostic and treated with gentle rotary pressure, not forceful compression.' },
        { text: 'Avoid all OMT during pneumonia', why: 'OMT is a reasonable adjunct (MOPSE trial: shorter stay in some groups).' },
      ],
      answer: 1,
      explanation: 'Lung sympathetics: T1–T6. Rib raising + lymphatic pump are standard pneumonia adjuncts.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
