// Source: FMM1/Histology.zip › Connective_Tissue_Histology_Fall_2026_August_13_11am.pptx — Edward Friedlander (77 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ctSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Connective tissue proper arranged by fiber density. Loose side: mucous (Wharton jelly), loose irregular or areolar, reticular, adipose. Dense side: dense irregular (dermis, stress in all directions), dense regular (tendon and ligament one direction, fascia and capsules two directions), elastic (aorta, ligamentum flavum). Ground substance decreases and collagen increases from left to right">
<style>
.ct-t{fill:var(--ink);font-size:13px;font-weight:700}
.ct-s{fill:var(--muted);font-size:11px}
.ct-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="ct-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ct-t" x="340" y="18" text-anchor="middle">Connective tissue proper: from mostly goo to mostly fiber</text>
<line x1="40" y1="40" x2="640" y2="40" stroke="var(--muted)" stroke-width="2" marker-end="url(#ct-ar)"/>
<text class="ct-s" x="40" y="56">more ground substance, more cells</text>
<text class="ct-s" x="640" y="56" text-anchor="end">more collagen (or elastin), fewer cells</text>
<rect x="20" y="72" width="150" height="112" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ct-b" x="95" y="92" text-anchor="middle">Mucous (myxoid)</text>
<text class="ct-s" x="95" y="110" text-anchor="middle">Wharton's jelly:</text>
<text class="ct-s" x="95" y="124" text-anchor="middle">cushions cord vessels</text>
<path d="M40,150 q15,-12 30,0 t30,0 t30,0 t30,0" fill="none" stroke="var(--c5)" stroke-width="1"/>
<circle cx="60" cy="166" r="3" fill="var(--c1)"/><circle cx="120" cy="160" r="3" fill="var(--c1)"/>
<rect x="185" y="72" width="150" height="112" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="ct-b" x="260" y="92" text-anchor="middle">Loose irregular</text>
<text class="ct-s" x="260" y="110" text-anchor="middle">"areolar": criss-cross</text>
<text class="ct-s" x="260" y="124" text-anchor="middle">fibers; adventitia, villi</text>
<path d="M200,140 l60,30 M220,175 l70,-35 M250,135 l40,45 M300,140 l-80,20" stroke="var(--c5)" stroke-width="1.4"/>
<rect x="350" y="72" width="150" height="112" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ct-b" x="425" y="92" text-anchor="middle">Dense irregular</text>
<text class="ct-s" x="425" y="110" text-anchor="middle">thick collagen bundles</text>
<text class="ct-s" x="425" y="124" text-anchor="middle">every direction: dermis</text>
<path d="M365,140 l50,35 M375,178 l70,-40 M420,136 l50,40 M480,140 l-90,30 M440,180 l40,-42" stroke="var(--c5)" stroke-width="3.5"/>
<rect x="515" y="72" width="150" height="112" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ct-b" x="590" y="92" text-anchor="middle">Dense regular</text>
<text class="ct-s" x="590" y="110" text-anchor="middle">parallel bundles; tendon,</text>
<text class="ct-s" x="590" y="124" text-anchor="middle">ligament, fascia, capsule</text>
<path d="M530,142 h120 M530,152 h120 M530,162 h120 M530,172 h120" stroke="var(--c5)" stroke-width="3.5"/>
<path d="M560,147 h14 M600,157 h14 M570,167 h14" stroke="var(--c1)" stroke-width="2.5"/>
<rect x="20" y="200" width="200" height="104" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ct-b" x="120" y="220" text-anchor="middle">Adipose</text>
<text class="ct-s" x="120" y="238" text-anchor="middle">white = unilocular (storage)</text>
<text class="ct-s" x="120" y="252" text-anchor="middle">brown = multilocular,</text>
<text class="ct-s" x="120" y="266" text-anchor="middle">mitochondria-rich (heat)</text>
<circle cx="70" cy="286" r="12" fill="none" stroke="var(--ink)"/><circle cx="96" cy="286" r="12" fill="none" stroke="var(--ink)"/>
<circle cx="140" cy="284" r="4" fill="none" stroke="var(--ink)"/><circle cx="150" cy="292" r="4" fill="none" stroke="var(--ink)"/><circle cx="158" cy="282" r="4" fill="none" stroke="var(--ink)"/>
<rect x="240" y="200" width="200" height="104" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ct-b" x="340" y="220" text-anchor="middle">Reticular</text>
<text class="ct-s" x="340" y="238" text-anchor="middle">type III collagen (reticulin):</text>
<text class="ct-s" x="340" y="252" text-anchor="middle">silver-/PAS-positive net for</text>
<text class="ct-s" x="340" y="266" text-anchor="middle">lymph node, spleen, liver, marrow</text>
<path d="M290,276 l20,20 l20,-20 l20,20 l20,-20 l20,20 M290,296 l20,-20 l20,20 l20,-20 l20,20 l20,-20" stroke="var(--c4)" stroke-width="1" fill="none"/>
<rect x="460" y="200" width="200" height="104" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ct-b" x="560" y="220" text-anchor="middle">Elastic</text>
<text class="ct-s" x="560" y="238" text-anchor="middle">elastic fibers/sheets dominate:</text>
<text class="ct-s" x="560" y="252" text-anchor="middle">aorta, ligamentum flavum,</text>
<text class="ct-s" x="560" y="266" text-anchor="middle">suspensory lig. of penis</text>
<path d="M490,280 q20,-10 40,0 t40,0 t40,0 M490,292 q20,-10 40,0 t40,0 t40,0" stroke="var(--c6)" stroke-width="2.5" fill="none"/>
<text class="ct-s" x="340" y="322" text-anchor="middle">Loose → dense is a continuum ("regular" = organized; "dense" = many collagen fibers, not many nuclei)</text>
</svg>`

export default {
  summary: [
    'Connective tissue = **cells + extracellular matrix** (ECM: **fibers + ground substance**). All CT cells descend from **mesenchyme** (embryonic mesoderm). Unlike epithelium, CT cells are **not attached to each other**; the matrix does the mechanical work.',
    '**Fibers have three jobs:** **collagen** = **tough** (triple helix, needs **vitamin C** for hydroxyproline); **elastic fibers** (elastin + **fibrillin**) = **stretch and recoil**; **reticulin** (type III) = a fine net for soft organs. **Ground substance** (GAGs and proteoglycan "bottle brushes") holds water so cells and molecules can move through; bacteria that spread use **hyaluronidase**.',
    '**Cells:** resident **fibroblasts** (build/maintain the matrix) and **adipocytes** (white = unilocular storage; **brown = multilocular, mitochondria-rich, heat**; tumor = **hibernoma**); wandering **mast cells** (histamine), neutrophils, **eosinophils** (worms), lymphocytes, **plasma cells** (clock-face chromatin, basophilic cytoplasm, pale Golgi), **macrophages/histiocytes** (fixed ones hold tattoo pigment).',
    '**Types:** **loose irregular (areolar)**, **adipose**, **reticular**, **dense irregular** (dermis; stress in all directions), **dense regular** (tendon/ligament in one direction, fascia/capsules in two), **elastic** (aorta, **ligamentum flavum**). **Collagen types: I** bone/tendon/skin (tough), **II** cartilage, **III** reticulin, **IV** basement membrane.',
    '**Stroma** = the CT framework; **parenchyma** = the functional cells. **OMM link:** fascia and dense regular CT are what you stretch and treat; **strain** = muscle-tendon micro-tear, **sprain** = ligament tear.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'What connective tissue is',
      nodes: [
        {
          type: 'p',
          text: 'Connective tissue is a community of **cells**, **extracellular fibers**, and a hydrated gel called **ground substance**. The fibers + ground substance = the **extracellular matrix**. Even **blood** counts (it forms fibers when it clots), and **bone and cartilage** are specialized CT. The key structural difference from epithelium: CT cells **aren\'t stuck to each other**. The matrix between them carries the load.',
        },
        {
          type: 'p',
          text: 'The mix of ingredients is tuned to the job. CT has to be **tough** (collagen), **stretchable yet able to return to shape** (elastic fibers), and **flexible and semi-liquid** so cells and molecules can move through it (ground substance). A builder-maintenance crew (**fibroblasts**) and a clean-up crew (**macrophages**) keep it running.',
        },
        { type: 'slide', n: 4, caption: 'Connective tissue: cells, fibers and ground substance.', identify: ['Fibroblast nuclei', 'Collagen fibers', 'Ground substance (clear spaces)'] },
        {
          type: 'table',
          title: 'Resident vs wandering cells',
          head: ['Group', 'Cells', 'Behavior'],
          rows: [
            ['**Fixed / resident**', '**Fibroblasts**, **adipocytes**', 'Stay put; move only to grow or heal an injury'],
            ['**Wandering / transient / "immigrant"** (blood-derived)', 'Neutrophils, eosinophils, lymphocytes, plasma cells, macrophages, mast cells', 'Some move fast and die quickly (**neutrophils** chasing bacteria); some barely move and live months (**tattoo macrophages**)'],
          ],
        },
      ],
    },
    {
      id: 'cells',
      title: 'The cells',
      nodes: [
        {
          type: 'table',
          head: ['Cell', 'Recognize it by', 'Job'],
          rows: [
            ['**Fibroblast**', 'Elongated, **spindle-shaped**; usually just a slim resting nucleus with barely visible cytoplasm', 'Lays down **collagen**, **elastic fibers**, **ground substance**; the principal CT cell'],
            ['**Adipocyte**', 'Modified fibroblast; one big lipid vacuole with a **sharp border** (oil meets water), nucleus squashed to the edge', 'Stores energy. **Number is about the same** in lean and obese adults; size of the stored droplet differs'],
            ['**Brown adipocyte**', '**Multilocular** (many small vacuoles), **mitochondria-rich**, often mixed with white fat', '**Heat** (non-shivering thermogenesis); tumor = **hibernoma**'],
            ['**Mast cell**', 'Needs special stains (toluidine blue, beyond); EM shows dense granules', 'Granules of **histamine** etc.; help direct blood flow; **IgE-mediated allergy** (beyond)'],
            ['**Neutrophil**', '**Segmented** nucleus so it can squeeze through narrow spaces', 'Aggressive bacteria-killer'],
            ['**Eosinophil**', '**Bilobed** nucleus, **red granules**', '**Worms**: kills them with highly basic (alkaline) granule proteins (major basic protein, beyond)'],
            ['**Lymphocyte**', 'Small round dark nucleus, scant cytoplasm', 'Mostly resting; meets antigen → coordinated response'],
            ['**Plasma cell**', 'Eccentric nucleus with crisp eu-/heterochromatin ("**clock face**"), **basophilic** RNA-rich cytoplasm, **pale Golgi** next to the nucleus', 'Mature B cell that **makes antibody**'],
            ['**Macrophage (histiocyte)**', 'Blood **monocyte** that entered tissue; often full of eaten material (carbon from smoke, pigment)', 'Phagocytosis; **fixed macrophages hold tattoo ink in place**'],
          ],
        },
        { type: 'slide', n: 6, caption: 'Fibroblasts: elongated, spindle-shaped nuclei.', identify: ['Spindle-shaped fibroblast nuclei', 'Collagen around them'] },
        { type: 'slide', n: 7, caption: 'EM: a fibroblast laying down collagen fibers.', identify: ['Fibroblast (RER-rich cytoplasm)', 'Collagen fibrils (cross and long section)'] },
        { type: 'slide', n: 9, caption: 'A true knot in the umbilical cord: Wharton\'s jelly keeps the vessels from kinking shut.', identify: ['True knot', 'Wharton\'s jelly cushioning the 2 arteries + 1 vein'] },
        {
          type: 'p',
          text: 'The most primitive CT after embryonic life is **Wharton\'s jelly** (mucous/myxoid CT) of the umbilical cord: a loose, flexible layer that keeps the **two arteries and one vein** from kinking. Without it, a fetus would have no chance of surviving a twist or knot in the cord.',
        },
        { type: 'slide', n: 11, caption: 'Same magnification (compare the nuclei): small vs large adipocytes. Same cell number, different stored volume.', identify: ['Small adipocytes (lean)', 'Large adipocytes (obese)', 'Nuclei for scale'] },
        { type: 'slide', n: 13, caption: 'Brown fat: many mitochondria, multiple small vacuoles.', identify: ['Multilocular cells', 'Eosinophilic mitochondria-rich cytoplasm'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How brown fat makes heat',
          text: 'Brown adipocytes express **thermogenin (UCP1)**, a proton channel in the inner mitochondrial membrane. Protons leak back into the matrix without passing through ATP synthase, so the proton gradient\'s energy is **released as heat** instead of making ATP. That is why brown fat needs so many mitochondria (and their iron-containing cytochromes give it the brown color). Sympathetic **β3** stimulation turns it on.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Fat cell number: mostly fixed, not perfectly',
          text: 'The slide\'s point (lean and obese people have about the same number of adipocytes) is a good rule for adult weight change: fat cells mostly **grow and shrink** (hypertrophy). Adipocyte number is set largely in childhood and adolescence, and **severe or early-onset obesity** adds cells (hyperplasia) too.',
          beyondLecture: true,
        },
        { type: 'slide', n: 14, caption: 'Mast cells need special stains to stand out.', identify: ['Granule-filled mast cells'] },
        { type: 'slide', n: 17, caption: 'Eosinophils: red granules, two-lobed nuclei.', identify: ['Bilobed nucleus', 'Eosinophilic granules'] },
        { type: 'slide', n: 19, caption: 'Plasma cells: clock-face chromatin, RNA-rich cytoplasm, pale Golgi.', identify: ['Eccentric nucleus', 'Clock-face chromatin', 'Perinuclear hof (Golgi)'] },
        { type: 'slide', n: 20, caption: 'Macrophages that ate carbon from tobacco smoke.', identify: ['Pigment-laden macrophages'] },
      ],
    },
    {
      id: 'fibers',
      title: 'Fibers and ground substance',
      nodes: [
        {
          type: 'table',
          head: ['Component', 'Built from', 'Property', 'Where it dominates'],
          rows: [
            ['**Collagen**', '**Triple helix** (Gly-X-Y; proline/hydroxyproline), like braided rope', '**Tough**: resists pulling', 'Skin, fascia, tendons, organ capsules'],
            ['**Elastic fibers**', '**Elastin** core (heavily **cross-linked**) + **fibrillin** microfibrils', '**Stretch and recoil**', 'Ligaments (with collagen), outer ear, eustachian tube, epiglottis, larynx, lung, large arteries, **ligamentum flavum**'],
            ['**Reticulin**', 'Thin **type III** collagen with added carbohydrate', 'Fine supporting **net**; **silver- and PAS-positive**', 'Lymph nodes, spleen, liver, marrow, tonsil'],
            ['**Ground substance**', '**GAGs** (hyaluronic acid, chondroitin, keratan, dermatan, heparan sulfate) on proteoglycan cores', '**Holds water**: a stable, always-wet gel that cells push through', 'Loose CT; packing tissue between organs'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Collagen: triple helices woven like braided rope.', identify: ['Triple helix', 'Fibril banding'] },
        { type: 'slide', n: 28, caption: 'Elastic stain: black elastic fibers in a large muscular artery and nearby CT.', identify: ['Internal elastic lamina', 'Black elastic fibers'] },
        { type: 'slide', n: 31, caption: 'On EM the distinction is easy: fibroblasts, collagen and elastic fibers.', identify: ['Fibroblast', 'Banded collagen fibrils', 'Amorphous elastin with fibrillin microfibrils'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Desmosine doesn\'t make elastin stretchy',
          text: 'Slide 25 says elastic fibers stretch because they contain **desmosine**, and that desmosine is yellow and makes elastic fibers yellow. **Desmosine** (and isodesmosine) are **cross-links** formed by **lysyl oxidase** from four lysine side chains. They tie elastin molecules into a network so the fiber **recoils** instead of flowing apart. The **stretch** itself comes from the **hydrophobic, randomly coiled** segments between cross-links: pulling them straight lowers entropy, and they spring back. Know desmosine as "the **cross-link unique to elastin**."',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Collagen synthesis: the high-yield steps',
          items: [
            '**Hydroxylation** of proline and lysine (RER) needs **vitamin C** → **scurvy**: bleeding gums, perifollicular hemorrhage, corkscrew hairs, poor wound healing. The lecture: collagen is **constantly turning over**, so deficiency shows up quickly.',
            '**Glycosylation** → **procollagen triple helix** forms (Gly-X-Y; **osteogenesis imperfecta** = type I defect, often a glycine substitution).',
            'Exocytosis; **N- and C-propeptides cleaved** → tropocollagen (Ehlers-Danlos dermatosparaxis type).',
            '**Lysyl oxidase** (**copper**) cross-links → fibrils (**Menkes**: copper transport; lathyrism).',
            '**Marfan** = **fibrillin-1** (elastic fiber scaffolding; also ↑TGF-β signaling): tall, lens up and out, aortic root dilation.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 33, caption: 'Proteoglycan aggregates: the "bottle brush" (test-tube brush) structure of ground substance.', identify: ['Hyaluronic acid backbone', 'Core proteins', 'GAG side chains'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why ground substance is a "forest of ferns"',
          text: 'GAGs are long, **negatively charged** sugar chains. The charges repel each other (so the brushes spread out) and attract **cations and water**, making a hydrated gel that resists compression. A wandering cell moves through it like a person walking through ferns: it is **stable and always wet, but easily pushed aside**. Bacteria that like to spread (e.g., *Streptococcus pyogenes*, beyond) secrete **hyaluronidase** ("spreading factor"), and the white cells chasing them use it too.',
        },
      ],
    },
    {
      id: 'types',
      title: 'Types of connective tissue proper',
      nodes: [
        { type: 'svg', title: 'CT types on a spectrum', svg: ctSvg },
        {
          type: 'table',
          head: ['Type', 'Structure', 'Examples'],
          rows: [
            ['**Mucous (myxoid)**', 'Few stellate cells in abundant gel', '**Wharton\'s jelly** of the umbilical cord'],
            ['**Loose irregular ("areolar")**', 'Criss-crossing fibers, **lots of ground substance**, many cell types', '**Tunica adventitia** of arteries (absorbs pulsation), lamina propria of **intestinal villi**, around the nipple, packing between organs'],
            ['**Adipose**', 'Mostly adipocytes. **White/yellow = unilocular**; **brown = multilocular**', 'Subcutaneous fat; adipocytes also appear in **marrow** and **pancreas**'],
            ['**Reticular**', 'Few fibroblasts (reticular cells) + **reticulin (type III)** net around individual soft cells', '**Lymph nodes, spleen, liver**, marrow, tonsil'],
            ['**Dense irregular**', '**Thick collagen bundles in all directions**, little ground substance', '**Dermis** (denser deep, looser near the top for "give"), breast stroma (firm, loosens in pregnancy/lactation), esophageal submucosa (looser: you have to swallow)'],
            ['**Dense regular**', '**Parallel collagen bundles**, rows of flattened fibroblasts, very little ground substance', '**One direction:** tendons, articular ligaments (a bit more elastic). **Two directions:** **fascia**, aponeuroses, pericardium, some **organ capsules** (testis)'],
            ['**Elastic**', 'Elastic fibers and **sheets** predominate, parallel', '**Aorta** and large arteries, **ligamentum flavum**, **suspensory ligament of the penis**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Words that trip people up',
          items: [
            '**"Regular"** = organized (fibers line up); **"irregular"** = fibers and fibroblasts every which way.',
            '**"Dense"** = lots of **collagen fibers**, not lots of nuclei.',
            '**Uni**locular (white) vs **multi**locular (brown) fat.',
            'Loose → dense irregular is a **continuum**; there\'s no true dividing line.',
          ],
        },
        { type: 'slide', n: 46, caption: 'Areolar (loose irregular) CT: criss-cross fibers and lots of ground substance.', identify: ['Collagen fibers (pink)', 'Elastic fibers (thin, dark)', 'Fibroblast and wandering cell nuclei', 'Ground substance'] },
        { type: 'slide', n: 53, caption: 'Brown fat (multilocular) mixed with white fat (unilocular).', identify: ['Multilocular brown adipocytes', 'Unilocular white adipocytes'] },
        { type: 'slide', n: 55, caption: 'Reticular CT: silver-stained reticulin net in a soft organ.', identify: ['Black reticulin fibers', 'Cells held in the net'] },
        { type: 'slide', n: 60, caption: 'Tendon: dense regular CT built to be pulled in one direction.', identify: ['Parallel collagen bundles', 'Rows of flattened fibroblast nuclei'] },
        { type: 'slide', n: 62, caption: 'Articular ligament in longitudinal and cross section.', identify: ['Parallel collagen', 'Fibroblast nuclei between bundles'] },
        { type: 'slide', n: 65, caption: 'Fascia: dense regular CT designed to be pulled two different ways.', identify: ['Layers of collagen in different orientations'] },
        { type: 'slide', n: 68, caption: 'Dermis: dense irregular CT takes stress equally in all directions.', identify: ['Thick interwoven collagen bundles', 'Denser weave deep'] },
        { type: 'slide', n: 71, caption: 'Esophageal submucosa: looser than skin (you need to swallow) but sturdy.', identify: ['Loose-to-dense irregular CT'] },
        { type: 'slide', n: 74, caption: 'Elastic tissue: aorta, almost all elastic sheets.', identify: ['Concentric fenestrated elastic lamellae'] },
      ],
    },
    {
      id: 'collagen',
      title: 'Collagen types to know now',
      nodes: [
        { type: 'slide', n: 73, caption: '"Gotta learn it now": types I, II, III, IV.', identify: ['Type I: tough fibers', 'Type II: cartilage', 'Type III: reticulin', 'Type IV: basement membrane'] },
        {
          type: 'table',
          head: ['Type', 'Where', 'Disease link (beyond lecture)'],
          rows: [
            ['**I** (the tough fibers; ~90% of body collagen)', '**Bone**, skin, **tendon**, ligament, dentin, cornea, late scar', '**Osteogenesis imperfecta**; ↓ in scurvy'],
            ['**II**', '**Cartilage** (hyaline), vitreous body, nucleus pulposus', 'Some skeletal dysplasias (Stickler, achondrogenesis type II)'],
            ['**III** (reticulin)', 'Skin, **blood vessels**, uterus, **granulation tissue**, fetal tissue, lymphoid organs', '**Vascular Ehlers-Danlos** (arterial/bowel/uterine rupture)'],
            ['**IV**', '**Basement membrane** (lamina densa), lens capsule', '**Alport syndrome**; **Goodpasture** (anti-α3 chain)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"Be (So Totally) Cool, Read Books"',
          text: 'Type **I** = **B**one, **S**kin, **T**endon. Type **II** = **C**artilage (car-TWO-lage). Type **III** = **R**eticulin (vessels, granulation tissue). Type **IV** = **B**asement membrane (under the floor). Healing wounds lay down **type III first**, then remodel to **type I**.',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**Stroma** is the connective tissue framework that supports an organ\'s functional cells (literally "mattress"); **parenchyma** is the functional "business" cells themselves. When a tumor induces new connective tissue and vessels to grow with it, that is also called its **stroma** (a dense, scar-like response = **desmoplasia**, beyond).',
        },
      ],
    },
    {
      id: 'omm',
      title: 'OPP link: fascia, strains and sprains',
      nodes: [
        {
          type: 'p',
          text: 'Dense regular CT is what you stretch, palpate and treat. **Tendons** connect muscle to bone and are pulled in **one direction**; **articular ligaments** connect bone to bone and carry a bit more elastic tissue (they must allow joint motion and return to position). **Fascia** is built to be pulled in **two directions**. The rectus abdominis **tendinous intersections** are an unusual two-dimensional tendon: they add strength, limit damage if the muscle is pierced in one place, and give finer control of spinal flexion.',
        },
        {
          type: 'table',
          head: ['Injury', 'What tears', 'Structure type'],
          rows: [
            ['**Strain**', 'Muscle or **muscle-tendon** junction (micro-tears)', 'Muscle + dense regular CT (tendon)'],
            ['**Sprain**', '**Ligament** (from bone or within the ligament)', 'Dense regular CT (ligament)'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Why fascia matters for osteopathic treatment',
          items: [
            'Fascia is **continuous** dense CT wrapping muscles, vessels and organs, so restriction in one region can change tension and motion elsewhere; this is the anatomic basis for **myofascial release** and the "body is a unit" tenet.',
            'Collagen in fascia, tendon and ligament **remodels under sustained load**: slow, sustained stretch (as in myofascial release or muscle energy) changes tissue length over time more than quick bouncing.',
            'The lecture notes collagen\'s ability to change its properties during **childbirth** (pubic symphysis and cervical softening, hormonally driven by relaxin/estrogen; beyond).',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Stretching before exercise: what the evidence shows',
          text: 'The lecture says we stretch before exercise to lengthen and loosen collagen so tendons and ligaments micro-tear less. The physiology (collagen is viscoelastic and changes with load) is sound. Clinical trials, though, have **not shown that static stretching right before exercise reliably prevents** strains or sprains, and long static holds can briefly reduce power. A **dynamic warm-up** plus regular flexibility and strength training is the evidence-supported approach.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The extracellular matrix of connective tissue consists of:',
      choices: [
        { text: 'Cells and fibers', why: 'Cells are not part of the ECM.' },
        { text: 'Fibers and ground substance', why: 'Correct.' },
        { text: 'Basement membrane and epithelium', why: 'Those are epithelial structures.' },
        { text: 'Ground substance and plasma only', why: 'Fibers are missing; plasma belongs to blood.' },
        { text: 'Fibroblasts and macrophages', why: 'These are cells, not matrix.' },
      ],
      answer: 1,
      explanation: 'CT = cells + ECM; **ECM = fibers + ground substance**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which cell is the principal resident cell of connective tissue and makes collagen, elastic fibers and ground substance?',
      choices: [
        { text: 'Macrophage', why: 'Clean-up crew (phagocytosis).' },
        { text: 'Mast cell', why: 'Releases histamine.' },
        { text: 'Fibroblast', why: 'Correct.' },
        { text: 'Plasma cell', why: 'Makes antibody.' },
        { text: 'Adipocyte', why: 'Stores lipid.' },
      ],
      answer: 2,
      explanation: '**Fibroblasts**: spindle-shaped builders and maintainers of the matrix.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A connective tissue cell has an eccentric nucleus with coarse "clock-face" chromatin, deeply basophilic cytoplasm and a pale area beside the nucleus. What does it make?',
      choices: [
        { text: 'Histamine', why: 'Mast cell.' },
        { text: 'Antibody', why: 'Correct. Plasma cell.' },
        { text: 'Collagen', why: 'Fibroblast: spindle-shaped.' },
        { text: 'Steroid hormone', why: 'SER-rich, pale, foamy cells.' },
        { text: 'Major basic protein', why: 'Eosinophil: bilobed nucleus, red granules.' },
      ],
      answer: 1,
      explanation: '**Plasma cell**: RER (basophilic) for immunoglobulin export; the pale spot is the **Golgi** (hof).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Brown fat differs from white fat in having:',
      choices: [
        { text: 'One large lipid droplet and few mitochondria', why: 'That describes white fat.' },
        { text: 'Many small lipid droplets and abundant mitochondria for heat production', why: 'Correct.' },
        { text: 'No lipid', why: 'It stores lipid in many small droplets.' },
        { text: 'Type II collagen', why: 'Cartilage collagen.' },
        { text: 'Cilia', why: 'Not a feature of adipocytes.' },
      ],
      answer: 1,
      explanation: '**Multilocular**, mitochondria-rich; **UCP1** uncouples oxidative phosphorylation → heat. Tumor = **hibernoma**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which collagen type forms reticular fibers?',
      choices: [
        { text: 'Type I', why: 'Tough fibers (bone, tendon, skin).' },
        { text: 'Type II', why: 'Cartilage.' },
        { text: 'Type III', why: 'Correct.' },
        { text: 'Type IV', why: 'Basement membrane.' },
        { text: 'Type VII', why: 'Anchoring fibrils.' },
      ],
      answer: 2,
      explanation: '**Reticulin = type III**: silver- and PAS-positive net (lymph node, spleen, liver).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which collagen type is the main component of the basement membrane?',
      choices: [
        { text: 'Type I', why: 'Fibrillar; bone and tendon.' },
        { text: 'Type II', why: 'Cartilage.' },
        { text: 'Type III', why: 'Reticulin.' },
        { text: 'Type IV', why: 'Correct. Forms a mesh, not fibrils.' },
        { text: 'Elastin', why: 'Not a collagen.' },
      ],
      answer: 3,
      explanation: '**Type IV** = basement membrane (Alport, Goodpasture).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Hyaline cartilage is rich in which collagen type?',
      choices: [
        { text: 'Type I', why: 'Fibrocartilage has type I, hyaline cartilage doesn\'t.' },
        { text: 'Type II', why: 'Correct.' },
        { text: 'Type III', why: 'Reticulin.' },
        { text: 'Type IV', why: 'Basement membrane.' },
        { text: 'Type V', why: 'Minor fibrillar collagen.' },
      ],
      answer: 1,
      explanation: '**Type II = cartilage** (car-TWO-lage).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Dermis is an example of:',
      choices: [
        { text: 'Dense regular connective tissue', why: 'Parallel bundles (tendon, ligament).' },
        { text: 'Dense irregular connective tissue', why: 'Correct.' },
        { text: 'Reticular connective tissue', why: 'Soft organs.' },
        { text: 'Elastic tissue', why: 'Aorta, ligamentum flavum.' },
        { text: 'Mucous connective tissue', why: 'Wharton\'s jelly.' },
      ],
      answer: 1,
      explanation: 'Thick collagen in all directions resists stress from **any direction**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which structure is elastic connective tissue?',
      choices: [
        { text: 'Achilles tendon', why: 'Dense regular (collagen).' },
        { text: 'Ligamentum flavum', why: 'Correct. "Yellow ligament."' },
        { text: 'Dermis', why: 'Dense irregular.' },
        { text: 'Lymph node stroma', why: 'Reticular.' },
        { text: 'Thoracolumbar fascia', why: 'Dense regular.' },
      ],
      answer: 1,
      explanation: 'Elastic tissue: **aorta**, **ligamentum flavum**, suspensory ligament of the penis.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Vitamin C is required for which step in collagen synthesis?',
      choices: [
        { text: 'Glycine incorporation', why: 'Every third residue is glycine; no vitamin C needed.' },
        { text: 'Hydroxylation of proline and lysine', why: 'Correct.' },
        { text: 'Cleavage of propeptides', why: 'Procollagen peptidases.' },
        { text: 'Cross-linking by lysyl oxidase', why: 'Requires copper.' },
        { text: 'Exocytosis', why: 'Not vitamin C-dependent.' },
      ],
      answer: 1,
      explanation: 'Prolyl and lysyl hydroxylases need **ascorbate**; deficiency = **scurvy**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Desmosine is best described as:',
      choices: [
        { text: 'The yellow pigment in fat', why: 'Fat color is carotenoids.' },
        { text: 'A cross-link unique to elastin, formed from four lysines', why: 'Correct.' },
        { text: 'The main GAG of cartilage', why: 'Chondroitin sulfate.' },
        { text: 'A desmosome protein', why: 'Name similarity only (desmoglein).' },
        { text: 'The microfibril protein mutated in Marfan syndrome', why: 'Fibrillin-1.' },
      ],
      answer: 1,
      explanation: '**Desmosine** cross-links elastin (lysyl oxidase). Recoil depends on the cross-linked network; stretch comes from hydrophobic coiled segments.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The term "stroma" refers to:',
      choices: [
        { text: 'The functional cells of an organ', why: 'That is parenchyma.' },
        { text: 'The connective tissue framework supporting the functional cells', why: 'Correct.' },
        { text: 'The epithelial lining of a duct', why: 'Not stroma.' },
        { text: 'The capsule only', why: 'The capsule is part of the framework, not all of it.' },
        { text: 'Fat around an organ', why: 'Not the definition.' },
      ],
      answer: 1,
      explanation: '**Stroma** = CT framework ("mattress"); **parenchyma** = the business cells.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 58-year-old man living alone eats mostly canned meat and white bread. He has bleeding gums, bruising, poorly healing leg wounds and perifollicular hemorrhages with corkscrew hairs. Which step in matrix production is defective?',
      choices: [
        { text: 'Lysyl oxidase cross-linking', why: 'Copper-dependent (Menkes).' },
        { text: 'Hydroxylation of proline and lysine residues', why: 'Correct. Scurvy.' },
        { text: 'Procollagen peptidase cleavage', why: 'EDS dermatosparaxis.' },
        { text: 'Fibrillin assembly', why: 'Marfan.' },
        { text: 'Glycine substitution in type I collagen', why: 'Osteogenesis imperfecta.' },
      ],
      answer: 1,
      explanation: '**Vitamin C** deficiency → unstable triple helix. Because collagen **turns over constantly** (lecture), vessels and wounds fail within months.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 19-year-old, 6\'5" basketball player with long fingers and a high-arched palate has upward lens dislocation and aortic root dilation on echocardiography. Which component of connective tissue is abnormal?',
      choices: [
        { text: 'Type I collagen', why: 'OI: fractures, blue sclerae.' },
        { text: 'Fibrillin-1 microfibrils of elastic fibers', why: 'Correct. Marfan.' },
        { text: 'Type III collagen', why: 'Vascular EDS: thin skin, arterial rupture.' },
        { text: 'Type IV collagen', why: 'Alport.' },
        { text: 'Hyaluronic acid', why: 'Not the defect.' },
      ],
      answer: 1,
      explanation: '**Fibrillin-1** (FBN1) scaffolds elastic fibers (lecture: the second component of elastic fibers). Aortic media weakens → root dilation/dissection.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 6-year-old has a red, hot, rapidly spreading area of cellulitis on his leg 24 hours after a scrape. The organism spreads through the dermis faster than expected. Which bacterial enzyme most helps it move through connective tissue?',
      choices: [
        { text: 'Hyaluronidase', why: 'Correct. "Spreading factor."' },
        { text: 'Coagulase', why: 'Staph aureus: clots fibrin, localizes infection.' },
        { text: 'Catalase', why: 'Breaks down H₂O₂.' },
        { text: 'Urease', why: 'Splits urea.' },
        { text: 'IgA protease', why: 'Mucosal immunity evasion.' },
      ],
      answer: 0,
      explanation: 'Hyaluronidase dissolves the **ground substance** gel. The lecture: bacteria that like to spread (and the white cells chasing them) dissolve hyaluronic acid.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old woman has a slowly growing, soft, painless mass in her interscapular region. Excision shows cells with many small lipid vacuoles and granular, eosinophilic, mitochondria-rich cytoplasm. What is the diagnosis?',
      choices: [
        { text: 'Lipoma', why: 'Mature white (unilocular) fat.' },
        { text: 'Hibernoma', why: 'Correct. Brown fat tumor.' },
        { text: 'Liposarcoma', why: 'Lipoblasts, atypia.' },
        { text: 'Dermatofibroma', why: 'Fibroblastic dermal lesion.' },
        { text: 'Myxoma', why: 'Myxoid stroma, few cells.' },
      ],
      answer: 1,
      explanation: 'Multilocular, mitochondria-rich = **brown fat** → **hibernoma** (lecture). Classic sites: interscapular, neck, axilla.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 25-year-old woman develops sudden severe abdominal pain from spontaneous rupture of the sigmoid colon. She has thin, translucent skin with visible veins and her brother died of an arterial dissection at 32. Which collagen is defective?',
      choices: [
        { text: 'Type I', why: 'OI / classic EDS (type V mostly).' },
        { text: 'Type II', why: 'Cartilage.' },
        { text: 'Type III', why: 'Correct. Vascular EDS.' },
        { text: 'Type IV', why: 'Alport.' },
        { text: 'Fibrillin-1', why: 'Marfan; not a collagen.' },
      ],
      answer: 2,
      explanation: '**Type III (COL3A1)** gives distensible hollow organs and vessels their strength → arterial, bowel and uterine rupture.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 21-year-old soccer player rolls his foot inward and hears a pop. He has lateral ankle swelling and tenderness over the anterior talofibular ligament, with a positive anterior drawer test. Which tissue is injured, and how is it classified?',
      choices: [
        { text: 'Dense regular CT of a ligament: a sprain', why: 'Correct.' },
        { text: 'Dense regular CT of a tendon: a sprain', why: 'Tendon injury = strain.' },
        { text: 'Dense irregular CT: a strain', why: 'Ligaments are dense regular.' },
        { text: 'Elastic tissue: a strain', why: 'ATFL isn\'t elastic tissue; strain is a muscle/tendon injury.' },
        { text: 'Hyaline cartilage: a sprain', why: 'Cartilage isn\'t ligament.' },
      ],
      answer: 0,
      explanation: '**Sprain** = ligament (bone to bone); **strain** = muscle/tendon. Both are **dense regular CT** with parallel type I collagen. In OMM, inversion sprains commonly leave a **posterior fibular head** dysfunction (beyond).',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A biopsy of an enlarged lymph node is stained with silver. A delicate black meshwork surrounds individual lymphocytes. Which fiber is being stained, and what makes it argyrophilic?',
      choices: [
        { text: 'Elastic fibers; desmosine cross-links', why: 'Elastic fibers use elastic stains (Verhoeff), not silver.' },
        { text: 'Type III collagen (reticulin); thin fibers with extra carbohydrate', why: 'Correct.' },
        { text: 'Type I collagen; thick bundles', why: 'Thick type I bundles are not silver-dark nets.' },
        { text: 'Type IV collagen; basement membrane sheets', why: 'Not a meshwork around lymphocytes.' },
        { text: 'Fibrin; clotting', why: 'Not a stromal net.' },
      ],
      answer: 1,
      explanation: '**Reticulin** = type III collagen with added carbohydrate → **silver- and PAS-positive** (lecture). Forms reticular CT of lymph node, spleen, liver.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 72-year-old man has a pulsatile abdominal mass. Imaging shows a 6-cm infrarenal aortic aneurysm. Histology of the wall would most likely show loss of which component of normal aortic connective tissue?',
      choices: [
        { text: 'Elastic lamellae of the media', why: 'Correct.' },
        { text: 'Type II collagen', why: 'Not in the aorta.' },
        { text: 'Reticulin', why: 'Not the main aortic component.' },
        { text: 'Brown fat', why: 'Not part of the wall.' },
        { text: 'Basement membrane type IV collagen', why: 'Present under endothelium but not the key loss.' },
      ],
      answer: 0,
      explanation: 'The aorta is **elastic tissue** (lecture). AAA = inflammatory/protease (MMP) **destruction of elastic lamellae** in the media (atherosclerosis-associated; beyond).',
      omm: false,
      beyondLecture: true,
    },
  ],
}
