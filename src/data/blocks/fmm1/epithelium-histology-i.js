// Source: FMM1/Histology.zip › Epithelium_Histology_I_Fall_2026_August_06_11am.pptx — Edward Friedlander (76 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const clsSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Naming epithelium: count the layers (one layer is simple, more than one is stratified, all touching the basement membrane but looking layered is pseudostratified), then name the shape of the top layer (squamous flat, cuboidal as tall as wide, columnar taller than wide); transitional epithelium (urothelium) changes shape with stretch. Schematic of each type on a basement membrane">
<style>
.ep-t{fill:var(--ink);font-size:13px;font-weight:700}
.ep-s{fill:var(--muted);font-size:11px}
.ep-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.ep-c{fill:var(--fill2);stroke:var(--ink);stroke-width:1}
.ep-n{fill:var(--c4)}
.ep-bm{stroke:var(--c6);stroke-width:3}
</style>
<text class="ep-t" x="340" y="18" text-anchor="middle">Rule 1: count layers · Rule 2: name the shape of the TOP layer</text>
<line class="ep-bm" x1="20" y1="110" x2="200" y2="110"/>
<rect class="ep-c" x="20" y="98" width="45" height="12"/><rect class="ep-c" x="65" y="98" width="45" height="12"/><rect class="ep-c" x="110" y="98" width="45" height="12"/><rect class="ep-c" x="155" y="98" width="45" height="12"/>
<ellipse class="ep-n" cx="42" cy="104" rx="12" ry="3"/><ellipse class="ep-n" cx="87" cy="104" rx="12" ry="3"/><ellipse class="ep-n" cx="132" cy="104" rx="12" ry="3"/><ellipse class="ep-n" cx="177" cy="104" rx="12" ry="3"/>
<text class="ep-b" x="110" y="130" text-anchor="middle">Simple squamous</text>
<text class="ep-s" x="110" y="144" text-anchor="middle">alveoli (type I), endothelium,</text>
<text class="ep-s" x="110" y="158" text-anchor="middle">mesothelium, Bowman capsule</text>
<line class="ep-bm" x1="250" y1="110" x2="430" y2="110"/>
<rect class="ep-c" x="250" y="64" width="45" height="46"/><rect class="ep-c" x="295" y="64" width="45" height="46"/><rect class="ep-c" x="340" y="64" width="45" height="46"/><rect class="ep-c" x="385" y="64" width="45" height="46"/>
<circle class="ep-n" cx="272" cy="87" r="8"/><circle class="ep-n" cx="317" cy="87" r="8"/><circle class="ep-n" cx="362" cy="87" r="8"/><circle class="ep-n" cx="407" cy="87" r="8"/>
<text class="ep-b" x="340" y="130" text-anchor="middle">Simple cuboidal</text>
<text class="ep-s" x="340" y="144" text-anchor="middle">gland ducts/acini, kidney tubules,</text>
<text class="ep-s" x="340" y="158" text-anchor="middle">thyroid follicles, endocrine cells</text>
<line class="ep-bm" x1="480" y1="110" x2="660" y2="110"/>
<rect class="ep-c" x="480" y="34" width="36" height="76"/><rect class="ep-c" x="516" y="34" width="36" height="76"/><rect class="ep-c" x="552" y="34" width="36" height="76"/><rect class="ep-c" x="588" y="34" width="36" height="76"/><rect class="ep-c" x="624" y="34" width="36" height="76"/>
<ellipse class="ep-n" cx="498" cy="92" rx="6" ry="10"/><ellipse class="ep-n" cx="534" cy="92" rx="6" ry="10"/><ellipse class="ep-n" cx="570" cy="92" rx="6" ry="10"/><ellipse class="ep-n" cx="606" cy="92" rx="6" ry="10"/><ellipse class="ep-n" cx="642" cy="92" rx="6" ry="10"/>
<text class="ep-b" x="570" y="130" text-anchor="middle">Simple columnar</text>
<text class="ep-s" x="570" y="144" text-anchor="middle">stomach, intestine (absorb, secrete),</text>
<text class="ep-s" x="570" y="158" text-anchor="middle">endocervix, gallbladder</text>
<line class="ep-bm" x1="20" y1="290" x2="200" y2="290"/>
<path d="M20,290 L20,214 L58,214 L58,290 M58,290 L58,234 L96,226 L96,290 M96,290 L96,214 L134,214 L134,290 M134,290 L134,240 L162,234 L162,290 M162,290 L162,214 L200,214 L200,290" fill="var(--fill2)" stroke="var(--ink)" stroke-width="1"/>
<ellipse class="ep-n" cx="39" cy="246" rx="6" ry="9"/><ellipse class="ep-n" cx="77" cy="272" rx="7" ry="7"/><ellipse class="ep-n" cx="115" cy="240" rx="6" ry="9"/><ellipse class="ep-n" cx="148" cy="276" rx="7" ry="7"/><ellipse class="ep-n" cx="181" cy="250" rx="6" ry="9"/>
<path d="M22,214 v-8 M30,214 v-8 M38,214 v-8 M46,214 v-8 M54,214 v-8 M98,214 v-8 M106,214 v-8 M114,214 v-8 M122,214 v-8 M130,214 v-8 M164,214 v-8 M172,214 v-8 M180,214 v-8 M188,214 v-8 M196,214 v-8" stroke="var(--c6)" stroke-width="1.2"/>
<text class="ep-b" x="110" y="310" text-anchor="middle">Pseudostratified columnar</text>
<text class="ep-s" x="110" y="324" text-anchor="middle">every cell touches the BM; ciliated,</text>
<text class="ep-s" x="110" y="338" text-anchor="middle">goblet cells: trachea, bronchi</text>
<line class="ep-bm" x1="250" y1="290" x2="430" y2="290"/>
<rect class="ep-c" x="250" y="270" width="36" height="20"/><rect class="ep-c" x="286" y="270" width="36" height="20"/><rect class="ep-c" x="322" y="270" width="36" height="20"/><rect class="ep-c" x="358" y="270" width="36" height="20"/><rect class="ep-c" x="394" y="270" width="36" height="20"/>
<rect class="ep-c" x="250" y="252" width="45" height="18"/><rect class="ep-c" x="295" y="252" width="45" height="18"/><rect class="ep-c" x="340" y="252" width="45" height="18"/><rect class="ep-c" x="385" y="252" width="45" height="18"/>
<rect class="ep-c" x="250" y="238" width="60" height="14"/><rect class="ep-c" x="310" y="238" width="60" height="14"/><rect class="ep-c" x="370" y="238" width="60" height="14"/>
<rect class="ep-c" x="250" y="228" width="90" height="10"/><rect class="ep-c" x="340" y="228" width="90" height="10"/>
<circle class="ep-n" cx="268" cy="280" r="5"/><circle class="ep-n" cx="304" cy="280" r="5"/><circle class="ep-n" cx="340" cy="280" r="5"/><circle class="ep-n" cx="376" cy="280" r="5"/><circle class="ep-n" cx="412" cy="280" r="5"/>
<ellipse class="ep-n" cx="280" cy="245" rx="8" ry="3"/><ellipse class="ep-n" cx="340" cy="245" rx="8" ry="3"/><ellipse class="ep-n" cx="400" cy="245" rx="8" ry="3"/>
<text class="ep-b" x="340" y="310" text-anchor="middle">Stratified squamous</text>
<text class="ep-s" x="340" y="324" text-anchor="middle">skin (keratinized), mouth, esophagus,</text>
<text class="ep-s" x="340" y="338" text-anchor="middle">vagina, ectocervix, anterior cornea</text>
<line class="ep-bm" x1="480" y1="290" x2="660" y2="290"/>
<rect class="ep-c" x="480" y="270" width="36" height="20"/><rect class="ep-c" x="516" y="270" width="36" height="20"/><rect class="ep-c" x="552" y="270" width="36" height="20"/><rect class="ep-c" x="588" y="270" width="36" height="20"/><rect class="ep-c" x="624" y="270" width="36" height="20"/>
<rect class="ep-c" x="480" y="248" width="45" height="22"/><rect class="ep-c" x="525" y="248" width="45" height="22"/><rect class="ep-c" x="570" y="248" width="45" height="22"/><rect class="ep-c" x="615" y="248" width="45" height="22"/>
<path d="M480,248 q15,-28 45,-24 q30,-6 45,0 q30,-6 45,0 q30,-4 45,24 Z" fill="var(--fill4)" stroke="var(--ink)" stroke-width="1"/>
<circle class="ep-n" cx="498" cy="280" r="5"/><circle class="ep-n" cx="534" cy="280" r="5"/><circle class="ep-n" cx="570" cy="280" r="5"/><circle class="ep-n" cx="606" cy="280" r="5"/><circle class="ep-n" cx="642" cy="280" r="5"/>
<circle class="ep-n" cx="525" cy="236" r="6"/><circle class="ep-n" cx="615" cy="236" r="6"/>
<text class="ep-b" x="570" y="310" text-anchor="middle">Transitional (urothelium)</text>
<text class="ep-s" x="570" y="324" text-anchor="middle">dome-shaped "umbrella cells" on top;</text>
<text class="ep-s" x="570" y="338" text-anchor="middle">flattens when the bladder fills</text>
<text class="ep-s" x="340" y="194" text-anchor="middle">Rarities: stratified cuboidal (sweat gland and breast ducts), stratified columnar (male urethra). Teal line = basement membrane.</text>
</svg>`

export default {
  summary: [
    'Four tissue types: **epithelium** (covers surfaces and forms glands), **connective tissue** (structure, blood, lymph, immunity), **muscle** (force and movement), **nervous tissue** (information processing). An **organ** is tissues working together; a **system** is organs joined for a big job (the **skin** is the only organ that is its own system).',
    '**Epithelium** = close-packed cells joined by junctions, with **little or no extracellular matrix** and **no blood vessels** (it lives by **diffusion** from the underlying connective tissue). Every epithelium sits on a **basement membrane** (basal lamina, **type IV collagen**, made by the epithelium; reticular lamina, **types I/III**, made by fibroblasts) and has a **free surface** on the other side. The connective tissue under it is the **lamina propria**.',
    '**Naming:** one layer = **simple**, more than one = **stratified** (named for its **top** layer); **squamous** (flat), **cuboidal** (as tall as wide), **columnar** (taller than wide). **Pseudostratified** = looks layered but every cell touches the basement membrane. **Transitional (urothelium)** stretches with bladder filling.',
    '**Structure fits function:** simple squamous where exchange matters and protection doesn\'t (alveoli, endothelium, mesothelium); simple cuboidal/columnar for secretion and absorption (kidney, glands, gut); pseudostratified ciliated with goblet cells for the airway mucociliary escalator; stratified squamous wherever there is **shear** (skin, mouth, esophagus, ectocervix, anterior cornea).',
    '**Glands** are epithelium that dips below the surface. **Exocrine** glands keep a **duct** (secretory **acini** + ducts; simple tubular, simple acinar, compound acinar). **Endocrine** glands lose the duct and secrete into **capillaries**; almost all endocrine cells are **cuboidal**.',
  ],
  sections: [
    {
      id: 'tissues',
      title: 'Tissues, organs and the four tissue types',
      nodes: [
        {
          type: 'p',
          text: 'A **tissue** is a group of closely related cells and their intercellular substance (if any); the word means "woven." An **organ** is a group of tissues adapted for a particular job (Greek *organon*, "tool"), and a **system** is one or more organs joined to do the big jobs. The categories are human conventions: a pathologist receiving a lymph node may just say "a piece of tissue."',
        },
        {
          type: 'table',
          title: 'The four basic tissues',
          head: ['Tissue', 'Job', 'Origin (lecture)'],
          rows: [
            ['**Epithelium**', 'Covers surfaces inside and out; folds in to form **glands**', 'Any germ layer (depends on site)'],
            ['**Connective tissue**', 'Structure; also blood, lymph and immunity', 'Mesoderm'],
            ['**Muscle**', 'Generates force and movement', 'Mesoderm'],
            ['**Nervous tissue**', 'Information processing', 'Ectoderm'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Exceptions to the germ-layer rule',
          text: 'Most connective tissue and muscle come from mesoderm, but the **connective tissue and bones of the face and anterior skull** come from **neural crest** (ectoderm-derived "ectomesenchyme"), and the **iris sphincter/dilator** and **myoepithelial** cells are ectodermal. Boards like these exceptions.',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: 'The categories overlap in real organs. In skin, the epidermis (epithelium) sits on the dermis (connective tissue), but vessels (largely smooth muscle) and nerves run through the dermis. **Mesothelium** (lining the pleural, pericardial and peritoneal cavities), **endothelium** (lining the circulatory system) and **synovial lining** are epithelia that **derive from connective tissue** and are considered "both." Peripheral nerves depend on the connective tissue of the **perineurium and endoneurium** for their strength.',
        },
      ],
    },
    {
      id: 'epithelium',
      title: 'What makes epithelium epithelium',
      nodes: [
        {
          type: 'list',
          items: [
            '**Mostly cells**, close-packed and joined by specialized **junctions**; little or no extracellular substance.',
            '**Avascular**: only one obscure inner-ear epithelium (the stria vascularis; beyond) has vessels. O₂, CO₂ and nutrients cross by **diffusion** from capillaries in the nearby connective tissue.',
            'May have a **nerve supply** (especially glands), but large nerve fibers run in the connective tissue.',
            '**Polarized**: always bound to connective tissue on one side (**basal**), with a **free space** (outside, lumen, blood channel) on the other (**apical**).',
            'Some epithelia are **continually replaced** (epidermis, gut lining); others are stable unless injured. An epithelial cell **won\'t tolerate a missing neighbor** and divides to replace it: the "**Law of Epithelium**."',
            'Covers every body surface except the **teeth** and the **gliding surfaces of joints**. Functions: protection, filtration, hormone production, secretion, absorption, sensation.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why avascularity matters clinically',
          text: 'Because epithelium has no vessels, carcinoma that is still **confined above the basement membrane** (**carcinoma in situ**) can\'t reach blood or lymph and **can\'t metastasize**. Once tumor cells breach the basement membrane into the vascular connective tissue, the cancer is **invasive**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'naming',
      title: 'Naming epithelium',
      nodes: [
        { type: 'svg', title: 'Classification at a glance', svg: clsSvg },
        {
          type: 'list',
          ordered: true,
          title: 'The rules',
          items: [
            'One layer of cells = **SIMPLE**; more than one = **STRATIFIED**.',
            'Flat, scale-like cells = **SQUAMOUS**. A stratified epithelium is **named for its top layer** (stratified squamous has cuboidal basal cells).',
            'Top-layer cells about as tall as wide = **CUBOIDAL**.',
            'Obviously taller than wide = **COLUMNAR**.',
            'Every epithelium sits on a **basement membrane**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Simple (top) vs stratified (bottom).', identify: ['One layer of nuclei (simple)', 'Many layers (stratified)'] },
        { type: 'slide', n: 16, caption: 'Simple squamous (pericardial lining) vs stratified squamous (inner cheek).', identify: ['Flat nuclei in a single layer', 'Many layers flattening toward the surface'] },
        { type: 'slide', n: 18, caption: 'Simple cuboidal: joint-lubricating lining and a small pancreatic duct.', identify: ['Round central nuclei', 'Cells as tall as wide', 'Duct lumen'] },
        { type: 'slide', n: 19, caption: 'Stratified cuboidal: nipple/breast ducts with an outer myoepithelial layer.', identify: ['Luminal cell layer', 'Outer (myoepithelial) layer', 'Duct lumen'] },
        { type: 'slide', n: 21, caption: 'Simple columnar (gut) and pseudostratified ciliated columnar (airway).', identify: ['Tall cells with basal nuclei (simple columnar)', 'Nuclei at different levels (pseudostratified)', 'Cilia on the free surface'] },
        {
          type: 'p',
          text: 'The **basement membrane** is a thin sheet that anchors epithelium and separates it from connective tissue. The **basal lamina** (upper part) is made by the **epithelium** (also surrounds smooth muscle and other cells) and is mostly **type IV collagen** plus laminin and other molecules (some anatomists split it into lamina lucida and lamina densa; don\'t worry about it). The **reticular lamina** (lower part) is made by **fibroblasts** of the underlying connective tissue from **collagen types I and III**. You can\'t tell the two parts apart on light microscopy.',
        },
        { type: 'slide', n: 23, caption: 'Spot the basement membranes (arrows).', identify: ['Basement membrane under the epithelium', 'Lamina propria below'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Basement membrane diseases',
          text: '**Type IV collagen** defects → **Alport syndrome** (hematuria, hearing loss, eye problems). **Anti-type IV collagen (α3 chain) antibodies** → **Goodpasture** (lung hemorrhage + glomerulonephritis, linear IF). **Bullous pemphigoid** attacks hemidesmosome proteins at the basement membrane → tense subepidermal blisters. PAS highlights basement membranes.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'types',
      title: 'Where each epithelium is, and why',
      nodes: [
        {
          type: 'table',
          title: 'Structure ↔ function',
          head: ['Type', 'Why this shape', 'Locations (lecture)'],
          rows: [
            ['**Simple squamous**', 'Covers a surface that needs **no physical protection** and makes little product: shortest diffusion distance', '**Type I alveolar cells**; **endothelium** (capillary = simple squamous cells rolled into a tube); **mesothelium**; posterior corneal "endothelium"; parts of kidney tubules (thin limbs)'],
            ['**Simple cuboidal**', 'Room for organelles to **secrete or transport**', '**Gland acini and ducts**; **kidney tubules** (decide what to keep vs excrete); **thyroid follicles**; **islets** (almost all endocrine cells are cuboidal); **type II alveolar cells** (make surfactant)'],
            ['**Simple columnar**', 'Even more cytoplasm for **busy** absorption/secretion', '**Stomach** surface pits (mucus), **small intestine** (absorptive cells with microvilli + goblet cells), **colon** glands, endocervix'],
            ['**Pseudostratified ciliated columnar** (respiratory)', 'Multi-purpose: **goblet cells** make mucus, **cilia** sweep it up', '**Trachea, bronchi, larger bronchioles**; also epididymis (with stereocilia)'],
            ['**Stratified squamous**', 'Withstands **shearing**; layers lost from the top are replaced from below', '**Epidermis** (keratinized), **mouth, esophagus** (nonkeratinized), **vagina, ectocervix**, **anterior cornea**, nasal vestibule'],
            ['**Stratified cuboidal**', 'Two layers: outer contracts (myoepithelium), inner makes or conducts product', '**Sweat gland** and **breast** ducts'],
            ['**Stratified columnar**', 'Rare', '**Male urethra** (also conjunctiva, large gland ducts; beyond)'],
            ['**Transitional (urothelium)**', 'Must cover a surface whose **area changes** rapidly; waterproof', '**Bladder, ureters, renal pelvis**'],
          ],
        },
        { type: 'slide', n: 34, caption: 'Lung: type I cells (simple squamous) line most of the air space; type II cells (cuboidal) make surfactant.', identify: ['Alveolus', 'Capillaries', 'Type I alveolar cell nucleus', 'Type II alveolar cell'] },
        { type: 'slide', n: 36, caption: 'Endothelium-lined small vein (V) and lymphatic (L).', identify: ['Lymphatic lumen (L)', 'Venule with RBCs (V)', 'Flat endothelial nuclei'] },
        { type: 'slide', n: 37, caption: 'Mesothelium lining a body cavity.', identify: ['Flat mesothelial cells on the surface', 'Underlying fat/connective tissue'] },
        { type: 'slide', n: 40, caption: 'Duodenal villus: simple columnar absorptive epithelium.', identify: ['Villus', 'Lacteal', 'Simple columnar epithelium'] },
        { type: 'slide', n: 43, caption: 'Distal small intestine with many goblet cells.', identify: ['Goblet cells (pale mucus)', 'Absorptive enterocytes', 'Lamina propria'] },
        {
          type: 'p',
          text: 'The connective tissue directly beneath an epithelium is called the **lamina propria** ("the layer that belongs to it"). Under gut absorptive cells there is just enough for a few capillaries and lacteals.',
        },
        { type: 'slide', n: 48, caption: 'Kidney tubules: simple cuboidal epithelium.', identify: ['Cuboidal tubular cells', 'Tubular lumen'] },
        { type: 'slide', n: 50, caption: 'Salivary gland: tall cuboidal duct cells; protein-makers purple, mucus-makers pale.', identify: ['Duct with tall cuboidal cells', 'Serous (protein) acini: purple', 'Mucous acini: pale'] },
        { type: 'slide', n: 51, caption: 'Thyroid follicles: cuboidal cells around stored colloid (reserve hormone).', identify: ['Follicular cells (cuboidal)', 'Colloid'] },
        { type: 'slide', n: 54, caption: 'Trachea: pseudostratified ciliated columnar epithelium.', identify: ['Cilia', 'Goblet cell', 'Basal cells', 'Basement membrane', 'Capillary'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The airway neuroendocrine cell and "oat cell" carcinoma',
          text: 'The respiratory epithelium includes a pale **neuroendocrine (Kulchitsky) cell** that connects to nerve twigs. It gives rise to **small cell ("oat cell") carcinoma** of smokers: central, aggressive, neuroendocrine (paraneoplastic **SIADH, ACTH**, Lambert-Eaton; beyond).',
        },
        { type: 'slide', n: 62, caption: 'Skin: keratinized stratified squamous epidermis over dermis.', identify: ['Epidermis', 'Keratin (stratum corneum)', 'Dermis'] },
        { type: 'slide', n: 64, caption: 'Thick, heavily keratinized skin from the palm.', identify: ['Very thick keratin layer', 'Living epidermis below'] },
        { type: 'slide', n: 69, caption: 'Ectocervix: nonkeratinized stratified squamous epithelium.', identify: ['Basal layer', 'Glycogen-rich superficial cells'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Squamocolumnar junctions are where cancer starts',
          text: 'The **ectocervix** is stratified squamous (withstands impact); the **endocervix** is columnar (makes mucus that supports sperm). The meeting point, the **transformation zone**, is where **HPV-driven cervical cancer** arises and what a Pap smear samples. Similar junctions: **Barrett esophagus** (squamous → columnar metaplasia from acid reflux) and the anorectal junction.',
          beyondLecture: true,
        },
        { type: 'slide', n: 71, caption: 'Cornea: stratified squamous epithelium in front, simple squamous "endothelium" behind.', identify: ['Anterior corneal epithelium (stratified squamous)', 'Corneal stroma', 'Posterior endothelium (simple squamous)'] },
        {
          type: 'p',
          text: '**Urothelium (transitional epithelium)** must cover a surface whose area changes quickly. A top layer of large, waterproof **"umbrella cells"** covers it. Usually about **6–8 apparent layers** of nuclei are seen; in a very distended bladder there may be as few as 2 below the umbrella cells. Whether all cells touch the basement membrane is still unsettled.',
        },
        { type: 'slide', n: 75, caption: 'Urothelium: empty (many layers, dome-shaped surface cells) vs full bladder (thinned, flattened).', identify: ['Umbrella cells', 'Empty: thick, rounded surface', 'Full: thin, stretched'] },
      ],
    },
    {
      id: 'surface',
      title: 'Surface specializations seen in this lecture',
      nodes: [
        {
          type: 'table',
          head: ['Structure', 'Core', 'Function', 'Where'],
          rows: [
            ['**Microvilli** ("brush border")', '**Actin** filaments (with villin, fimbrin), anchored to the **terminal web**', '**Increase absorptive area**; glycocalyx protects', 'Small intestine, kidney proximal tubule'],
            ['**Stereocilia**', 'Very long **microvilli** (actin), not true cilia', 'Absorption (epididymis); mechanotransduction (inner ear "hairs")', '**Epididymis, ductus deferens, inner ear hair cells**'],
            ['**Cilia**', '**Microtubules, 9+2** axoneme; basal body; dynein, nexin', '**Move** mucus (upward in the trachea)', 'Airways, fallopian tube'],
            ['**Flagellum**', 'A single long cilium', 'Propels the **sperm**', 'Spermatozoa'],
          ],
        },
        { type: 'slide', n: 44, caption: 'Microvilli (brush border) and glycocalyx.', identify: ['Microvilli with actin cores', 'Terminal web', 'Glycocalyx'] },
        { type: 'slide', n: 45, caption: 'Stereocilia: very long microvilli (epididymis).', identify: ['Long stereocilia', 'Pseudostratified epithelium'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Primary ciliary dyskinesia (Kartagener)',
          text: '**Dynein arm** defects → immotile cilia → **chronic sinusitis, bronchiectasis, recurrent otitis**, **infertility** (immotile sperm; ectopic pregnancy in women) and **situs inversus** in ~half (embryonic nodal cilia set left–right). Low nasal nitric oxide. Contrast **CF**: normal cilia, abnormal mucus.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'glands',
      title: 'Glands',
      nodes: [
        {
          type: 'p',
          text: 'In many places, cuboidal-to-columnar epithelium dips below its surface of origin, usually to make a special product: these are **glands**. If the gland stays connected to the surface, it is **exocrine**; its secretory cell groups are **acini** (singular acinus) and the tube system to the surface is the **duct(s)**. If the gland loses its duct and secretes into **capillaries** instead, it is **endocrine**.',
        },
        { type: 'slide', n: 26, caption: 'Exocrine gland shapes: simple tubular, simple acinar, compound acinar.', identify: ['Simple tubular (colon crypts)', 'Simple acinar', 'Compound acinar: branched ducts ending in acini'] },
        {
          type: 'table',
          title: 'Gland types',
          head: ['Type', 'Description', 'Example'],
          rows: [
            ['**Simple tubular**', 'Straight, unbranched tube opening on the surface', '**Colon** (crypts keep the lumen lubricated)'],
            ['**Simple acinar**', 'Single duct with a rounded secretory end', 'Small glands (e.g., urethral glands; beyond)'],
            ['**Compound acinar**', 'Ducts branch repeatedly, ending in many acinar units', '**Pancreas, salivary glands**'],
            ['**Endocrine**', 'No duct; secretes into capillaries', '**Thyroid, islets of Langerhans**, adrenal'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'How do epithelial cells receive oxygen and nutrients?',
      choices: [
        { text: 'From capillaries running between the epithelial cells', why: 'Epithelium is avascular (except one obscure inner-ear epithelium).' },
        { text: 'By diffusion from capillaries in the underlying connective tissue', why: 'Correct.' },
        { text: 'From the basement membrane, which stores nutrients', why: 'The basement membrane is a barrier/anchor, not a store.' },
        { text: 'Only from the lumen they line', why: 'Most supply comes from the basal side.' },
        { text: 'From lymphatics inside the epithelium', why: 'There are no lymphatics in epithelium.' },
      ],
      answer: 1,
      explanation: 'Epithelium is **avascular**; gases and nutrients **diffuse** across the basement membrane from the lamina propria.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A stratified epithelium is named according to:',
      choices: [
        { text: 'The shape of its basal layer', why: 'Basal cells are usually cuboidal/columnar regardless.' },
        { text: 'The shape of its top (surface) layer', why: 'Correct.' },
        { text: 'The number of layers', why: 'Layers decide simple vs stratified, not the shape name.' },
        { text: 'Whether it has cilia', why: 'Cilia are a modifier, not the main naming rule.' },
        { text: 'The underlying connective tissue', why: 'Not part of the name.' },
      ],
      answer: 1,
      explanation: 'Stratified squamous has cuboidal basal cells but **flat surface cells**, so it is named "squamous."',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which description defines pseudostratified epithelium?',
      choices: [
        { text: 'Multiple layers, only the deepest touching the basement membrane', why: 'That is true stratified epithelium.' },
        { text: 'Nuclei at different levels, but every cell touches the basement membrane', why: 'Correct.' },
        { text: 'A single layer of flat cells', why: 'Simple squamous.' },
        { text: 'Cells that change shape when stretched', why: 'Transitional epithelium.' },
        { text: 'Cells with no basement membrane', why: 'All epithelia sit on a basement membrane.' },
      ],
      answer: 1,
      explanation: '**Pseudostratified**: looks layered because nuclei sit at different heights, but it is one layer.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The basal lamina is made mostly of which collagen, and by which cells?',
      choices: [
        { text: 'Type I, by fibroblasts', why: 'Types I/III form the reticular lamina, made by fibroblasts.' },
        { text: 'Type IV, by the epithelium', why: 'Correct.' },
        { text: 'Type II, by chondrocytes', why: 'Cartilage.' },
        { text: 'Type III, by the epithelium', why: 'Type III is reticulin made by fibroblasts.' },
        { text: 'Type V, by macrophages', why: 'Not the basal lamina.' },
      ],
      answer: 1,
      explanation: '**Basal lamina** = **type IV** collagen (+ laminin) made by **epithelium**; **reticular lamina** = types I/III made by **fibroblasts**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which epithelium lines most of the alveolar surface of the lung?',
      choices: [
        { text: 'Simple squamous (type I cells)', why: 'Correct. Thin for gas exchange.' },
        { text: 'Simple cuboidal (type II cells)', why: 'Type II cells make surfactant but cover a small area.' },
        { text: 'Pseudostratified ciliated columnar', why: 'That lines the larger airways.' },
        { text: 'Stratified squamous', why: 'Too thick for gas exchange.' },
        { text: 'Transitional', why: 'Urinary tract.' },
      ],
      answer: 0,
      explanation: '**Type I** pneumocytes (simple squamous) minimize diffusion distance; **type II** (cuboidal) make surfactant.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Endothelium and mesothelium are both:',
      choices: [
        { text: 'Stratified squamous epithelia', why: 'They are single-layered.' },
        { text: 'Simple squamous epithelia (derived from connective tissue)', why: 'Correct.' },
        { text: 'Simple columnar epithelia', why: 'They are flat.' },
        { text: 'Pseudostratified epithelia', why: 'No.' },
        { text: 'Types of connective tissue with no epithelial features', why: 'They are epithelia of mesenchymal origin ("both").' },
      ],
      answer: 1,
      explanation: '**Endothelium** (vessels) and **mesothelium** (body cavities) are simple squamous; the lecture calls them "both" because they derive from connective tissue.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Why is the oral and esophageal lining stratified squamous rather than simple squamous?',
      choices: [
        { text: 'For absorption of nutrients', why: 'Absorption needs simple columnar epithelium with microvilli.' },
        { text: 'To withstand shear and abrasion; surface cells lost are replaced from below', why: 'Correct.' },
        { text: 'For gas exchange', why: 'Simple squamous handles gas exchange.' },
        { text: 'To secrete mucus', why: 'Columnar cells/goblet cells secrete mucus.' },
        { text: 'To stretch like the bladder', why: 'That is transitional epithelium.' },
      ],
      answer: 1,
      explanation: 'A single flat layer "wouldn\'t survive you eating a potato chip." Stratified squamous protects against **shear**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which epithelium lines the urinary bladder?',
      choices: [
        { text: 'Stratified squamous keratinized', why: 'That is skin.' },
        { text: 'Transitional epithelium (urothelium)', why: 'Correct. Umbrella cells, stretchable, waterproof.' },
        { text: 'Simple cuboidal', why: 'Kidney tubules.' },
        { text: 'Pseudostratified ciliated columnar', why: 'Airways.' },
        { text: 'Simple columnar', why: 'Gut.' },
      ],
      answer: 1,
      explanation: '**Urothelium**: waterproof **umbrella cells**, thins out as the bladder fills.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Stereocilia are best described as:',
      choices: [
        { text: 'Motile cilia with a 9+2 microtubule core', why: 'Stereocilia are not true cilia.' },
        { text: 'Very long microvilli with actin cores', why: 'Correct.' },
        { text: 'A single flagellum', why: 'Sperm tail.' },
        { text: 'Plasma membrane infoldings at the base of the cell', why: 'Those are basal infoldings (kidney, striated ducts).' },
        { text: 'Keratin projections', why: 'Not keratin-based.' },
      ],
      answer: 1,
      explanation: '**Stereocilia** = long **microvilli** (actin); in the **epididymis/ductus deferens** and the **inner ear hair cells**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'What distinguishes an exocrine gland from an endocrine gland?',
      choices: [
        { text: 'Exocrine glands lack epithelium', why: 'Both are epithelial.' },
        { text: 'Exocrine glands keep a duct to the surface; endocrine glands secrete into capillaries', why: 'Correct.' },
        { text: 'Endocrine glands have acini and ducts', why: 'They lose their ducts.' },
        { text: 'Exocrine glands are always single cells', why: 'Most are multicellular (pancreas, salivary).' },
        { text: 'Endocrine cells are always columnar', why: 'Almost all endocrine cells are cuboidal.' },
      ],
      answer: 1,
      explanation: '**Exocrine**: acini + ducts to a surface. **Endocrine**: ductless, into the bloodstream.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The colon\'s mucus-secreting glands are an example of which gland type?',
      choices: [
        { text: 'Compound acinar', why: 'Pancreas, salivary glands.' },
        { text: 'Simple tubular', why: 'Correct. Straight crypts.' },
        { text: 'Endocrine', why: 'They open onto the lumen.' },
        { text: 'Simple acinar', why: 'Not the colon\'s pattern.' },
        { text: 'Stratified cuboidal', why: 'That is an epithelium type (sweat ducts), not a gland shape.' },
      ],
      answer: 1,
      explanation: 'Colonic crypts are **simple tubular glands** full of goblet cells.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What is the lamina propria?',
      choices: [
        { text: 'The top layer of a stratified epithelium', why: 'That is the surface layer.' },
        { text: 'The connective tissue directly underlying an epithelium', why: 'Correct.' },
        { text: 'The basal lamina made by epithelial cells', why: 'That is part of the basement membrane.' },
        { text: 'The smooth muscle layer of the gut', why: 'That is the muscularis.' },
        { text: 'The glycocalyx on microvilli', why: 'Surface carbohydrate coat.' },
      ],
      answer: 1,
      explanation: '**Lamina propria** = "the layer that belongs to" the epithelium: loose connective tissue with capillaries beneath it.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old woman has a Pap smear showing abnormal squamous cells. Colposcopy-directed biopsy shows dysplastic cells involving the full thickness of the epithelium, but the basement membrane is intact. Why can this lesion not have metastasized?',
      choices: [
        { text: 'Squamous cells can\'t divide', why: 'They divide; that\'s how the lesion formed.' },
        { text: 'Epithelium has no blood vessels or lymphatics; tumor cells must cross the basement membrane to reach them', why: 'Correct. Carcinoma in situ.' },
        { text: 'The cervix has no lymphatic drainage', why: 'It does (to pelvic nodes).' },
        { text: 'HPV prevents metastasis', why: 'Not a mechanism.' },
        { text: 'Dysplastic cells are always benign', why: 'Full-thickness dysplasia is carcinoma in situ, a precursor of invasive cancer.' },
      ],
      answer: 1,
      explanation: '**Avascular epithelium**: while the basement membrane is intact (**carcinoma in situ**), there is no route to vessels.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 55-year-old man with long-standing heartburn has an endoscopy. Biopsy of the distal esophagus shows simple columnar epithelium with goblet cells instead of the normal lining. Which normal epithelium has been replaced?',
      choices: [
        { text: 'Keratinized stratified squamous', why: 'The esophagus is nonkeratinized.' },
        { text: 'Nonkeratinized stratified squamous', why: 'Correct. Barrett metaplasia.' },
        { text: 'Pseudostratified ciliated columnar', why: 'Airway epithelium.' },
        { text: 'Simple cuboidal', why: 'Glands and ducts.' },
        { text: 'Transitional', why: 'Urinary tract.' },
      ],
      answer: 1,
      explanation: 'Acid reflux → **metaplasia** of esophageal **nonkeratinized stratified squamous** epithelium to intestinal-type columnar (Barrett) → adenocarcinoma risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 62-year-old heavy smoker has a central lung mass, hyponatremia and a cough. Biopsy shows small, round blue cells with scant cytoplasm that stain for neuroendocrine markers. From which normal cell of the airway epithelium does this tumor arise?',
      choices: [
        { text: 'Goblet cell', why: 'Mucus-producing; not neuroendocrine.' },
        { text: 'Ciliated columnar cell', why: 'Not neuroendocrine.' },
        { text: 'Neuroendocrine (Kulchitsky) cell', why: 'Correct. Small cell ("oat cell") carcinoma.' },
        { text: 'Type I pneumocyte', why: 'Alveolar lining; not the origin.' },
        { text: 'Mesothelial cell', why: 'Gives rise to mesothelioma (pleural, asbestos).' },
      ],
      answer: 2,
      explanation: 'The pale airway cell that connects to nerve twigs gives rise to **small cell carcinoma** (paraneoplastic **SIADH**: hyponatremia).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 6-year-old boy has had chronic sinusitis, recurrent ear infections and a wet cough since infancy. A chest x-ray shows the heart on the right side. Sweat chloride is normal. Which structural defect is most likely?',
      choices: [
        { text: 'Absent microvilli', why: 'Causes malabsorption (microvillus inclusion disease), not airway disease.' },
        { text: 'Defective dynein arms in the 9+2 axoneme of cilia', why: 'Correct. Primary ciliary dyskinesia (Kartagener).' },
        { text: 'Abnormal CFTR chloride channel', why: 'Sweat chloride is normal.' },
        { text: 'Type IV collagen defect', why: 'Alport syndrome.' },
        { text: 'Loss of goblet cells', why: 'Wouldn\'t cause situs inversus.' },
      ],
      answer: 1,
      explanation: '**Immotile cilia** → no mucociliary clearance + **situs inversus** (nodal cilia) = **Kartagener syndrome**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 24-year-old man has hematuria, progressive kidney disease and sensorineural hearing loss. His maternal uncle needed dialysis at 30. Kidney biopsy EM shows splitting and thinning of the glomerular basement membrane. A defect in which molecule is most likely?',
      choices: [
        { text: 'Type I collagen', why: 'Osteogenesis imperfecta.' },
        { text: 'Type IV collagen', why: 'Correct. Alport syndrome (often X-linked).' },
        { text: 'Type III collagen', why: 'Vascular EDS.' },
        { text: 'Keratin 5/14', why: 'Epidermolysis bullosa simplex.' },
        { text: 'Fibrillin-1', why: 'Marfan.' },
      ],
      answer: 1,
      explanation: 'The **basal lamina** is **type IV collagen**; defects → **Alport** (kidney + ear + eye).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'On a slide of an unknown tissue, you see a lining epithelium with 6–8 layers of nuclei and large, dome-shaped surface cells, some binucleate. In another section from the same organ, the lining is only 3 cells thick with flattened surface cells. Which organ is this?',
      choices: [
        { text: 'Esophagus', why: 'Stratified squamous with flat surface cells; doesn\'t change with filling.' },
        { text: 'Urinary bladder', why: 'Correct. Urothelium: umbrella cells; thins when distended.' },
        { text: 'Trachea', why: 'Pseudostratified ciliated.' },
        { text: 'Skin', why: 'Keratinized stratified squamous.' },
        { text: 'Small intestine', why: 'Simple columnar.' },
      ],
      answer: 1,
      explanation: '**Umbrella cells** and a thickness that changes with distension = **transitional epithelium** of the bladder.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A section of a gland shows branching ducts ending in many grape-like clusters of secretory cells with basophilic bases and pink apical granules. Scattered pale clusters of cuboidal cells lie between them with no ducts, surrounded by capillaries. Which organ is this?',
      choices: [
        { text: 'Thyroid', why: 'Follicles with colloid, no acini.' },
        { text: 'Pancreas', why: 'Correct. Compound acinar exocrine gland with endocrine islets.' },
        { text: 'Colon', why: 'Simple tubular crypts.' },
        { text: 'Kidney', why: 'Tubules and glomeruli.' },
        { text: 'Sweat gland', why: 'Coiled tubular gland with stratified cuboidal ducts.' },
      ],
      answer: 1,
      explanation: '**Exocrine pancreas** = compound acinar gland; the ductless pale clusters are **islets of Langerhans** (endocrine, cuboidal).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A pathology resident describes a lining as "single layer, cells taller than wide, nuclei at the base, with a brush border and scattered pale mucus-filled cells." Which location fits best?',
      choices: [
        { text: 'Kidney collecting duct', why: 'Cuboidal/low columnar without goblet cells.' },
        { text: 'Small intestine', why: 'Correct. Simple columnar absorptive cells with microvilli and goblet cells.' },
        { text: 'Trachea', why: 'Pseudostratified with cilia.' },
        { text: 'Esophagus', why: 'Stratified squamous.' },
        { text: 'Alveolus', why: 'Simple squamous.' },
      ],
      answer: 1,
      explanation: '**Simple columnar** + **brush border** (microvilli) + **goblet cells** = small intestine.',
      omm: false,
    },
  ],
}
