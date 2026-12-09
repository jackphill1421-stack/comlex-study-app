// Source: FMM1/Histology.zip › Introduction_to_Histology_Fall_2026_August_06_10am.pptx — Edward Friedlander (77 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Slides of biopsy procedures on patients (13) and course-logistics slides intentionally not reproduced.

const procSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Routine tissue processing for light microscopy: fixation in formalin, dehydration in graded ethanol, clearing in xylene, infiltration and embedding in paraffin, sectioning on a microtome at 4 to 6 microns, floating and mounting on a slide, drying, staining, coverslipping. Side routes: frozen section on a cryostat, epoxy resin and ultramicrotome for electron microscopy, smears placed directly on slides">
<style>
.tp-t{fill:var(--ink);font-size:13px;font-weight:700}
.tp-s{fill:var(--muted);font-size:11px}
.tp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.tp-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="tp-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="tp-t" x="340" y="18" text-anchor="middle">From biopsy to glass slide (routine paraffin H&amp;E)</text>
<rect class="tp-box" x="14" y="32" width="150" height="58" rx="8" fill="var(--fill2)"/>
<text class="tp-b" x="89" y="50" text-anchor="middle">1. FIX</text>
<text class="tp-s" x="89" y="66" text-anchor="middle">formalin cross-links</text>
<text class="tp-s" x="89" y="80" text-anchor="middle">proteins (stops decay)</text>
<line x1="164" y1="61" x2="178" y2="61" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="180" y="32" width="150" height="58" rx="8" fill="var(--fill1)"/>
<text class="tp-b" x="255" y="50" text-anchor="middle">2. DEHYDRATE</text>
<text class="tp-s" x="255" y="66" text-anchor="middle">graded ethanol</text>
<text class="tp-s" x="255" y="80" text-anchor="middle">→ 100% (removes water)</text>
<line x1="330" y1="61" x2="344" y2="61" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="346" y="32" width="150" height="58" rx="8" fill="var(--fill1)"/>
<text class="tp-b" x="421" y="50" text-anchor="middle">3. CLEAR</text>
<text class="tp-s" x="421" y="66" text-anchor="middle">xylene replaces</text>
<text class="tp-s" x="421" y="80" text-anchor="middle">ethanol (mixes with wax)</text>
<line x1="496" y1="61" x2="510" y2="61" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="512" y="32" width="154" height="58" rx="8" fill="var(--fill1)"/>
<text class="tp-b" x="589" y="50" text-anchor="middle">4. INFILTRATE, EMBED</text>
<text class="tp-s" x="589" y="66" text-anchor="middle">hot paraffin fills tissue;</text>
<text class="tp-s" x="589" y="80" text-anchor="middle">set in a wax "block"</text>
<line x1="589" y1="90" x2="589" y2="110" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="512" y="112" width="154" height="58" rx="8" fill="var(--fill3)"/>
<text class="tp-b" x="589" y="130" text-anchor="middle">5. SECTION</text>
<text class="tp-s" x="589" y="146" text-anchor="middle">microtome, 4–6 μm;</text>
<text class="tp-s" x="589" y="160" text-anchor="middle">ribbon of slices</text>
<line x1="512" y1="141" x2="498" y2="141" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="346" y="112" width="150" height="58" rx="8" fill="var(--fill1)"/>
<text class="tp-b" x="421" y="130" text-anchor="middle">6. FLOAT, MOUNT</text>
<text class="tp-s" x="421" y="146" text-anchor="middle">warm water bath flattens;</text>
<text class="tp-s" x="421" y="160" text-anchor="middle">picked up on labeled slide</text>
<line x1="346" y1="141" x2="332" y2="141" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="180" y="112" width="150" height="58" rx="8" fill="var(--fill1)"/>
<text class="tp-b" x="255" y="130" text-anchor="middle">7. DRY, STAIN</text>
<text class="tp-s" x="255" y="146" text-anchor="middle">oven removes wax/water;</text>
<text class="tp-s" x="255" y="160" text-anchor="middle">series of dyes (H&amp;E)</text>
<line x1="180" y1="141" x2="166" y2="141" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tp-a)"/>
<rect class="tp-box" x="14" y="112" width="150" height="58" rx="8" fill="var(--fill5)"/>
<text class="tp-b" x="89" y="130" text-anchor="middle">8. COVERSLIP</text>
<text class="tp-s" x="89" y="146" text-anchor="middle">mounting glue preserves</text>
<text class="tp-s" x="89" y="160" text-anchor="middle">for a century</text>
<text class="tp-b" x="14" y="204">Other routes</text>
<text class="tp-s" x="14" y="224">Frozen section: snap-freeze → cryostat → stain in minutes (diagnosis during surgery; lipid preserved)</text>
<text class="tp-s" x="14" y="242">Electron microscopy: epoxy resin → ultramicrotome (diamond knife) → thinner sections on copper grids; osmium tetroxide</text>
<text class="tp-s" x="14" y="260">Smears (blood, marrow, cervix): cells placed directly on the slide</text>
<text class="tp-s" x="14" y="284">Lipids are dissolved by ethanol and xylene: fat looks empty (clear vacuoles) on routine H&amp;E</text>
</svg>`

const mitSvg = `
<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phases of mitosis schematic: interphase with intact nucleus, prophase with condensed chromosomes, metaphase with chromosomes lined up at the equator, anaphase with sister chromatids pulled apart, telophase with two forming nuclei and cleavage furrow">
<style>
.mi-t{fill:var(--ink);font-size:13px;font-weight:700}
.mi-s{fill:var(--muted);font-size:11px}
.mi-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="mi-t" x="340" y="18" text-anchor="middle">Mitosis: what you see in a section</text>
<circle cx="68" cy="86" r="44" fill="var(--fill1)" stroke="var(--line)"/>
<circle cx="68" cy="86" r="20" fill="var(--fill2)" stroke="var(--c4)"/>
<circle cx="62" cy="82" r="3" fill="var(--c4)"/><circle cx="74" cy="92" r="2" fill="var(--c4)"/>
<text class="mi-b" x="68" y="150" text-anchor="middle">Interphase</text>
<text class="mi-s" x="68" y="166" text-anchor="middle">intact nucleus,</text>
<text class="mi-s" x="68" y="180" text-anchor="middle">nucleolus</text>
<circle cx="204" cy="86" r="44" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M188,72 l8,10 M198,96 l10,-6 M210,70 l-4,12 M186,94 l10,4 M214,92 l6,8" stroke="var(--c4)" stroke-width="4" stroke-linecap="round"/>
<text class="mi-b" x="204" y="150" text-anchor="middle">Prophase</text>
<text class="mi-s" x="204" y="166" text-anchor="middle">chromosomes condense;</text>
<text class="mi-s" x="204" y="180" text-anchor="middle">envelope breaks down</text>
<circle cx="340" cy="86" r="44" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M340,58 v56" stroke="var(--c4)" stroke-width="7" stroke-linecap="round"/>
<path d="M300,86 L338,64 M300,86 L338,86 M300,86 L338,108 M380,86 L342,64 M380,86 L342,86 M380,86 L342,108" stroke="var(--line)" stroke-width="1"/>
<text class="mi-b" x="340" y="150" text-anchor="middle">Metaphase</text>
<text class="mi-s" x="340" y="166" text-anchor="middle">chromosomes line up</text>
<text class="mi-s" x="340" y="180" text-anchor="middle">on the equatorial plate</text>
<ellipse cx="476" cy="86" rx="50" ry="42" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M452,64 q-6,22 0,44 M500,64 q6,22 0,44" stroke="var(--c4)" stroke-width="6" fill="none" stroke-linecap="round"/>
<text class="mi-b" x="476" y="150" text-anchor="middle">Anaphase</text>
<text class="mi-s" x="476" y="166" text-anchor="middle">sister chromatids</text>
<text class="mi-s" x="476" y="180" text-anchor="middle">pulled to opposite poles</text>
<ellipse cx="588" cy="86" rx="30" ry="38" fill="var(--fill1)" stroke="var(--line)"/>
<ellipse cx="636" cy="86" rx="30" ry="38" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M612,60 v52" stroke="var(--line)" stroke-dasharray="3 3"/>
<circle cx="588" cy="86" r="13" fill="var(--fill2)" stroke="var(--c4)"/>
<circle cx="636" cy="86" r="13" fill="var(--fill2)" stroke="var(--c4)"/>
<text class="mi-b" x="612" y="150" text-anchor="middle">Telophase</text>
<text class="mi-s" x="612" y="166" text-anchor="middle">two nuclei re-form;</text>
<text class="mi-s" x="612" y="180" text-anchor="middle">cleavage furrow</text>
<text class="mi-s" x="340" y="204" text-anchor="middle">Most mitoses in sections are caught in metaphase (a straight dark band) or anaphase (two parallel bands).</text>
</svg>`

export default {
  summary: [
    '**Histology** (Greek *histos*, "woven") is microscopic anatomy: **structure tells function, and function tells structure**. Every suspected cancer gets a biopsy and a glass slide, and the attending physician shares responsibility for the diagnosis with the pathologist.',
    '**Routine processing:** **fix** (formalin cross-links proteins) → **dehydrate** (graded ethanol) → **clear** (xylene) → **infiltrate/embed** (paraffin) → **section** (microtome, 4–6 μm) → float, mount, dry → **stain** → coverslip. **Frozen sections** (cryostat) give answers during surgery. **EM** uses epoxy resin, an **ultramicrotome**, copper grids and **osmium tetroxide**.',
    '**H&E:** **hematoxylin** (via an aluminum mordant) stains **nucleic acids** (nuclei; RNA-rich "busy" cytoplasm), calcium and bacteria **purple-blue** ("basophilic"); **eosin** binds **basic (Arg, Lys)** side chains of proteins → cytoplasm, collagen, RBCs **pink**. **Lipid, water, air and carbohydrate don\'t stain.**',
    '**Special stains:** **metachromasia** (toluidine blue: mast cell granules, cartilage); **PAS** (magenta: glycogen, mucin, basement membrane, fungi; **diastase-sensitive = glycogen**); elastic stains (black); **Oil Red O** (fat, frozen sections); **Prussian blue** (iron/hemosiderin); **trichrome** (collagen blue-green); **immunofluorescence**, **immunoperoxidase (IHC)** and **FISH** for specific proteins and genes.',
    '**Microscopy:** total **magnification** = objective × ocular (40×, 100×, 400×; 1000× with **oil immersion**). **Resolution** = telling two close points apart; **contrast** = why we stain. **Darkfield** (syphilis), **TEM** (internal ultrastructure, ~0.2 nm), **SEM** (3-D surfaces, ~2 nm). **Euchromatin** = active, unwound DNA; **heterochromatin** = packed, inactive. Know the **mitotic phases** on sight.',
  ],
  sections: [
    {
      id: 'why',
      title: 'Why histology',
      nodes: [
        {
          type: 'p',
          text: 'Histology links **anatomy** (structure: how it looks) to **physiology** (function: what it does). The same reasoning runs both ways: if you know what a tissue does, you can predict how it looks, and vice versa. Healthy tissue includes **normal variations** and **adaptations**; when the structure is abnormal, you are looking at **pathology**. Every biopsy slide a pathologist reads starts with the normal histology you learn here.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecturer\'s framing',
          text: 'The course is meant as a **tour**, not a grind: physicians need **basic competency**, and the enjoyment should exceed the effort. Practical notes: **color-blindness is not a significant disadvantage** (the blue/pink H&E scheme was partly chosen for that), virtual microscope sessions require a **physical mouse** with a visible pointer, and **group learning is not competitive**.',
        },
      ],
    },
    {
      id: 'processing',
      title: 'Tissue preparation',
      nodes: [
        { type: 'svg', title: 'Processing pipeline', svg: procSvg },
        {
          type: 'table',
          title: 'Each step and why it is needed',
          head: ['Step', 'What happens', 'Why'],
          rows: [
            ['**Fixation**', 'Specimen into **formalin** (formaldehyde in water, in equilibrium with methylene glycol); a few hours', '**Cross-links** molecules (nucleophilic addition) so the tissue stops autolyzing and keeps its shape'],
            ['**Grossing**', 'Pathologist places the whole specimen (small) or trimmed portions (large; there are rules) into labeled plastic **cassettes**', 'Sampling and identification by case number and name'],
            ['**Dehydration**', 'Graded **ethanol** → 100%', 'Paraffin and water don\'t mix'],
            ['**Clearing**', '**Xylene**', 'Mixes with both ethanol and paraffin; tissue becomes translucent'],
            ['**Infiltration / embedding**', 'Hot **paraffin**, then mounted in more paraffin → "**block**"; inks mark orientation', 'Gives the tissue a firm, uniform support for thin cutting'],
            ['**Sectioning**', '**Microtome** advances **4–6 μm** per stroke → paraffin **ribbon**', 'Thin enough for light to pass through one cell layer'],
            ['**Mounting**', 'Ribbon floated on a warm **water bath**, picked up on a labeled glass slide', 'Flattens wrinkles; barcode systems prevent mix-ups'],
            ['**Drying, staining, coverslipping**', 'Oven; dyes; glue + coverslip', 'Glue preserves slides for **over a century**'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Sectioning on a microtome: a ribbon of successive paraffin slices.', identify: ['Paraffin block', 'Microtome blade', 'Ribbon of serial 4–6 μm sections'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Artifacts you will see',
          text: 'Most tissues **wrinkle** some (especially elastic tissue). **Dust** and **squames** from the technician\'s skin are inevitable. The most hated artifact is the "**floater**": a fragment of **another patient\'s tissue** picked up from the water bath. Recognize it as out of place before calling it disease.',
        },
        {
          type: 'list',
          title: 'Other preparations',
          items: [
            '**Smears** (blood, bone marrow, cervical cytology): cells placed **directly on the slide** and stained.',
            '**Frozen section:** tissue **snap-frozen**, cut on a refrigerated microtome (**cryostat**) and stained in **a few minutes**, for **rapid diagnosis during surgery** (e.g., margins, is this cancer?).',
            '**Electron microscopy:** tissue embedded in **epoxy resin** (harder than paraffin), cut much thinner with a **diamond knife** on an **ultramicrotome**, mounted on **copper grids**; **osmium tetroxide** (a deadly poison) is the classic EM stain.',
          ],
        },
        { type: 'slide', n: 32, caption: 'Frozen section: cryostat for rapid intraoperative diagnosis.', identify: ['Cryostat (refrigerated microtome)', 'Results in minutes'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why fat looks empty on H&E',
          text: 'Ethanol and xylene **dissolve lipid** during routine processing, so adipocytes and lipid droplets appear as **clear spaces**. To prove fat is present (fatty liver, fat embolism), use a **frozen section** with **Oil Red O** or Sudan stains, which skips the solvents. Glycogen also washes out partly and looks pale or clear.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'he',
      title: 'H&E: what stains and why',
      nodes: [
        {
          type: 'p',
          text: '**Hematoxylin** comes from the **logwood tree** ("blood from wood") and was the dye of the Baroque era. By itself it barely stains tissue: it works by binding an **aluminum mordant** that the tissue is passed through first. The aluminum–dye complex colors **nucleic acids** (DNA in nuclei; RNA in ribosome-rich cytoplasm), **calcium deposits** and **bacteria** a **purple-blue**. Structures that take up hematoxylin are called "**basophilic**"; the lecturer considers the term an entrenched misnomer, but it is the standard vocabulary on exams.',
        },
        {
          type: 'p',
          text: '**Eosin** binds the **basic (alkaline) side chains of proteins**, notably **arginine and lysine**, staining them **pink-red** ("eosinophilic" or acidophilic). It was included because it stains **red blood cells red**. The pairing with blue hematoxylin also lets **red-green color-blind** pathologists work without disadvantage.',
        },
        { type: 'slide', n: 44, caption: 'H&E: nuclei and RNA-rich cytoplasm purple-blue; quiet cytoplasm and collagen pink; fat and water unstained.', identify: ['Nuclei (hematoxylin)', 'Busy, RNA-rich cytoplasm (purple)', 'Collagen and quiet cytoplasm (eosin pink)', 'Clear spaces: lipid, water, air, carbohydrate'] },
        {
          type: 'table',
          title: 'Reading H&E',
          head: ['Looks…', 'Because it contains…', 'Examples'],
          rows: [
            ['**Purple-blue** (basophilic)', '**Nucleic acids**; calcium; bacteria', 'Nuclei; **plasma cells and other RNA-rich cells** (abundant RER/ribosomes); calcifications'],
            ['**Pink** (eosinophilic)', '**Proteins** with basic side chains', 'Cytoplasm of most cells, **collagen**, muscle, **RBCs**, mitochondria-rich cells'],
            ['**Unstained / clear**', '**Lipid, water, air, carbohydrate**', 'Adipocytes, mucus (pale), glycogen-rich cells, lumens'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Euchromatin vs heterochromatin on H&E',
          text: 'Chromatin ("chromo" = color) was named by how intensely it stains. **Heterochromatin** is tightly packed DNA that is **not being transcribed**: dense, dark clumps. **Euchromatin** is **unwound and active**: pale and finely dispersed. **The busier the cell, the more euchromatin** and the larger the nucleus. **Plasma cells** show both clearly (the classic **"clock-face" or cartwheel** chromatin; beyond), plus a **pale Golgi zone** next to the nucleus, pale because of its carbohydrate.',
        },
        { type: 'slide', n: 72, caption: 'Plasma cells (hematoxylin only): clumped heterochromatin and pale euchromatin; pale perinuclear Golgi.', identify: ['Plasma cell nucleus (arrows)', 'Heterochromatin clumps', 'Pale Golgi zone (hof)'] },
      ],
    },
    {
      id: 'special',
      title: 'Special stains, immunostains and FISH',
      nodes: [
        {
          type: 'p',
          text: '**Metachromasia** means a dye **changes color depending on how its molecules stack** on a surface, not because of pH (unlike litmus). **Methylene blue and toluidine blue** turn from blue to **purple to purply-red** when they stack on dense **polyanions**, such as the sulfated proteoglycans of **cartilage** and the heparin/histamine granules of **mast cells**. The same effect gives the range of purples on Wright/DiffQuik **blood and marrow smears**.',
        },
        { type: 'slide', n: 46, caption: 'Metachromasia: mast cells stained with toluidine blue; granules purple.', identify: ['Mast cell granules (metachromatic purple)', 'Nuclei'] },
        { type: 'slide', n: 47, caption: 'Toluidine blue metachromasia in cartilage.', identify: ['Cartilage matrix (deep blue/scarlet depending on stain)', 'Bone (green-blue)'] },
        {
          type: 'table',
          title: 'Special stains (lecture)',
          head: ['Stain', 'Color', 'Detects', 'Clinical use'],
          rows: [
            ['**PAS (periodic acid–Schiff)**', '**Magenta**', 'Carbohydrates with vicinal (cis-) diols: **glycogen**, **basement membranes**, **fungi**, **epithelial mucin**, glycocalyx, reticulin, glycoproteins', 'With **diastase**: if PAS-positivity **disappears**, the material is **glycogen**'],
            ['**Elastic stains** (e.g., Verhoeff)', '**Black**', 'Elastic fibers', 'Arteries, ear cartilage, skin'],
            ['**Oil Red O**', 'Red', 'Neutral lipid (needs frozen sections)', '**Fat embolism** after fracture; fatty liver'],
            ['**Prussian blue**', 'Blue', '**Ferric iron (hemosiderin)**', 'Iron overload (hemochromatosis → cirrhosis); ringed sideroblasts'],
            ['**Trichrome**', '**Collagen blue/blue-green**', 'Dense collagen', '**Fibrosis** (scarred liver)'],
            ['**Toluidine blue**', 'Metachromatic purple', 'Mast cell granules, cartilage', 'Mast cell lesions'],
          ],
        },
        { type: 'slide', n: 52, caption: 'PAS: jejunal mucin and glycocalyx; kidney basement membranes (magenta).', identify: ['Goblet cell mucin (magenta)', 'Brush border glycocalyx', 'Glomerular and tubular basement membranes'] },
        { type: 'slide', n: 53, caption: 'PAS before (A) and after diastase (B): positivity removed → glycogen.', identify: ['PAS-positive tumor cells (A)', 'Loss of staining after diastase (B)'] },
        { type: 'slide', n: 54, caption: 'Elastic stains show elastic fibers black.', identify: ['Internal elastic lamina (small artery)', 'Elastic lamellae (large artery)', 'Elastic cartilage (ear)', 'Dermal elastic fibers'] },
        { type: 'slide', n: 55, caption: 'Oil Red O: fat emboli in lung and brain after a fracture.', identify: ['Red-orange lipid droplets in vessels'] },
        { type: 'slide', n: 56, caption: 'Prussian blue: hemosiderin in an iron-overloaded, cirrhotic liver.', identify: ['Blue granules (hemosiderin)', 'Fibrous septa (cirrhosis)'] },
        { type: 'slide', n: 57, caption: 'Trichrome: dense collagen blue-green (scarred liver; muscular artery).', identify: ['Blue collagen bands (fibrosis)', 'Red hepatocytes/muscle'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'PAS-positive things to remember',
          text: '**Glycogen** (diastase-sensitive; e.g., glycogen storage diseases), **basement membranes** (glomeruli), **fungi** (Candida, Pneumocystis walls), **mucin** (goblet cells), **Whipple disease** macrophages (Tropheryma whipplei), **α1-antitrypsin globules** in hepatocytes (**PAS-positive, diastase-resistant**), erythroleukemia blasts.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Molecular staining',
          head: ['Technique', 'How', 'Seen with', 'Example'],
          rows: [
            ['**Immunofluorescence**', '**Antibody** linked to a fluorophore (classically green)', 'Fluorescence microscope', '**Granular IgG** at the dermal–epidermal junction confirms **lupus**'],
            ['**Immunoperoxidase (IHC)**', 'Antibody linked to an enzyme that deposits a **brown** pigment', '**Ordinary light microscope**', '**Central to anatomic pathology today** (e.g., insulin in islets; tumor typing)'],
            ['**FISH** (fluorescent in-situ hybridization)', 'Labeled **DNA probe** binds a specific gene', 'Fluorescence', '**HER2 amplification** in breast cancer (too many pink signals vs control)'],
          ],
        },
        { type: 'slide', n: 58, caption: 'Immunofluorescence: granular IgG in the skin, confirming lupus.', identify: ['Granular green IgG band at the dermal–epidermal junction'] },
        { type: 'slide', n: 59, caption: 'FISH: HER2 (pink) amplified relative to a control gene (blue).', identify: ['Many HER2 signals per nucleus', 'Control gene signals'] },
        { type: 'slide', n: 60, caption: 'Insulin in an islet: immunoperoxidase (brown, left) vs immunofluorescence (red, right).', identify: ['Brown DAB reaction product (IHC)', 'Fluorescent signal'] },
      ],
    },
    {
      id: 'microscopy',
      title: 'Microscopy',
      nodes: [
        {
          type: 'p',
          text: 'The **compound brightfield microscope** has three lens systems: the **condenser** (1) focuses and aligns the light on the specimen, the **objective** (2) gives the first magnification, and the **ocular** (3) magnifies that image again.',
        },
        { type: 'slide', n: 61, caption: 'Compound brightfield microscope.', identify: ['Condenser lens (1)', 'Objective lens (2)', 'Ocular lens (3)'] },
        {
          type: 'table',
          title: 'Magnification = objective × ocular',
          head: ['Objective', '× Ocular', '= Total', 'Pathologist\'s term'],
          rows: [
            ['4×', '10×', '**40×**', '**Low power**'],
            ['10×', '10×', '**100×**', '**Medium power**'],
            ['40×', '10×', '**400×**', '**High power**'],
            ['100×', '10×', '**1000×**', '**Oil immersion**: mostly for **bacteria**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why oil immersion at 1000×',
          text: 'Light bends (refracts) when it passes from glass into air. At 1000× that scatter loses too much light and detail. **Immersion oil** has the **same refractive index as glass**, so light travels straight from slide to lens, improving **resolution**.',
        },
        {
          type: 'table',
          title: 'Three properties not to confuse',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Magnification**', 'How much larger the object appears than in real life'],
            ['**Resolution**', '**Clarity**: how well you can tell **one dot from two nearby dots**. (Light microscope limit ~0.2 μm; beyond lecture.) Magnifying beyond the resolution limit only gives a bigger blur'],
            ['**Contrast**', 'How easily you can distinguish the different things you\'re looking at: **why we stain**'],
          ],
        },
        {
          type: 'p',
          text: 'Sometimes stains don\'t show a structure well, and differences in **refractive index** can be used instead: bring light in at different angles ("**rack the condenser down**"). In **darkfield microscopy**, only light **scattered** by the specimen reaches the eye, so thin objects glow on a black background. It is still the classic way to see **Treponema pallidum** (syphilis), which is too thin to see with ordinary stains.',
        },
        { type: 'slide', n: 67, caption: 'Darkfield microscopy: spirochetes glowing on a dark background.', identify: ['Spirochete (Treponema)', 'Dark background (only scattered light)'] },
        {
          type: 'table',
          title: 'Electron microscopy',
          head: ['', 'TEM (transmission)', 'SEM (scanning)'],
          rows: [
            ['Image', '**2-D** view of **internal ultrastructure** (thin section)', '**3-D** view of **surfaces**'],
            ['Resolution', '~**0.2 nm**', '~**2 nm**'],
            ['Example', 'Two **trilaminar** plasma membranes', 'Kidney filter (glomerular podocytes)'],
          ],
        },
        { type: 'slide', n: 68, caption: 'TEM: a pair of trilaminar membranes.', identify: ['Trilaminar (dark–light–dark) membrane'] },
        { type: 'slide', n: 69, caption: 'SEM: 3-D surface of the kidney filter.', identify: ['Podocyte cell bodies and foot processes', 'Glomerular capillary surface'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'EM in practice',
          text: 'EM is of tremendous importance in **research**, less so in everyday clinical pathology, where it is reserved for specific questions (e.g., **kidney biopsies**, some tumors, cilia).',
        },
      ],
    },
    {
      id: 'mitosis',
      title: 'Nuclei, the cell cycle and mitosis',
      nodes: [
        {
          type: 'p',
          text: 'Cells in **G1** have two copies of the haploid genome (2n). After **S phase**, cells in **G2** have **four copies** (4n) until they divide. That is why **heart muscle nuclei** look much **bigger** than the nuclei of their capillaries: many cardiomyocyte nuclei have replicated their DNA without dividing (polyploid).',
        },
        { type: 'slide', n: 74, caption: 'Cardiac muscle: large cardiomyocyte nuclei (extra DNA) vs small capillary endothelial nuclei.', identify: ['Large central cardiomyocyte nucleus', 'Small elongated capillary endothelial nucleus'] },
        { type: 'svg', title: 'Mitotic phases', svg: mitSvg },
        {
          type: 'table',
          title: 'Mitotic phases',
          head: ['Phase', 'What you see'],
          rows: [
            ['**Interphase** (G1, S, G2)', 'Intact nucleus with nuclear membrane and nucleolus; chromatin dispersed'],
            ['**Prophase**', 'Chromatin **condenses into visible chromosomes**; nucleolus and nuclear envelope break down (prometaphase); spindle forms'],
            ['**Metaphase**', 'Chromosomes aligned at the **equatorial (metaphase) plate**: a straight dark band (side view) or a ring/rosette (end-on)'],
            ['**Anaphase**', '**Sister chromatids separate** and move to **opposite poles**: two parallel bands'],
            ['**Telophase**', 'Chromosomes decondense, **nuclear envelopes re-form**; **cleavage furrow** (cytokinesis) divides the cytoplasm'],
          ],
        },
        { type: 'slide', n: 76, caption: 'Practice: interphase, prophase, anaphase and a mixed field.', identify: ['Interphase nucleus', 'Prophase (condensed chromosomes)', 'Anaphase (separating chromatids)', 'Mixed phases (onion root tip)'] },
        { type: 'slide', n: 77, caption: 'Practice: metaphase (several views) and telophase.', identify: ['Metaphase plate (side view)', 'Metaphase spindle (fluorescence)', 'Telophase (two daughter nuclei)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Mitoses in pathology',
          text: 'A high **mitotic count**, and especially **atypical mitoses** (tripolar, asymmetric), suggest a **malignant** tumor. Normal tissues with frequent mitoses (gut crypts, basal epidermis, marrow) are also the tissues hit hardest by **chemotherapy and radiation** (GI upset, hair loss, cytopenias).',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'How does formalin fix tissue?',
      choices: [
        { text: 'It dehydrates the tissue by replacing water with alcohol', why: 'That is the dehydration step (ethanol), which comes after fixation.' },
        { text: 'It cross-links molecules, mainly proteins, by nucleophilic addition', why: 'Correct. This halts autolysis and preserves structure.' },
        { text: 'It freezes the tissue', why: 'Freezing is used for frozen sections, not formalin fixation.' },
        { text: 'It dissolves lipids so stains can enter', why: 'Lipid is removed later by alcohol and xylene; formalin doesn\'t do this.' },
        { text: 'It stains nuclei', why: 'Formalin is a fixative, not a dye.' },
      ],
      answer: 1,
      explanation: 'Formaldehyde **cross-links** proteins (and other molecules), stopping decay and stabilizing tissue structure.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'After dehydration in graded ethanol, why is tissue passed through xylene before paraffin?',
      choices: [
        { text: 'Xylene fixes the tissue', why: 'Fixation is done with formalin.' },
        { text: 'Xylene is miscible with both ethanol and paraffin, so it "clears" the tissue for wax infiltration', why: 'Correct.' },
        { text: 'Xylene stains collagen blue', why: 'Trichrome stains collagen blue.' },
        { text: 'Xylene rehydrates the tissue', why: 'Xylene removes ethanol; it doesn\'t add water.' },
        { text: 'Xylene hardens the tissue for EM', why: 'EM uses epoxy resin.' },
      ],
      answer: 1,
      explanation: 'Sequence: **fix → dehydrate (ethanol) → clear (xylene) → infiltrate (paraffin)**. Xylene bridges alcohol and wax.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Routine paraffin sections for light microscopy are typically cut at about:',
      choices: [
        { text: '0.05 μm', why: 'Ultrathin EM sections are in this range.' },
        { text: '4–6 μm', why: 'Correct.' },
        { text: '50 μm', why: 'Far too thick; cells would overlap.' },
        { text: '1 mm', why: 'That is gross tissue thickness.' },
        { text: '500 μm', why: 'Too thick to transmit light through one cell layer.' },
      ],
      answer: 1,
      explanation: 'The **microtome** advances the block **4–6 μm** per pass, producing a paraffin ribbon.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A surgeon needs to know whether a resection margin contains tumor before closing. Which preparation is used?',
      choices: [
        { text: 'Routine paraffin processing', why: 'Takes overnight.' },
        { text: 'Frozen section on a cryostat', why: 'Correct. Results in minutes.' },
        { text: 'Transmission electron microscopy', why: 'Days of processing; not for intraoperative decisions.' },
        { text: 'Smear on a glass slide', why: 'Used for blood, marrow, cytology.' },
        { text: 'Epoxy resin embedding', why: 'Used for EM and semithin sections.' },
      ],
      answer: 1,
      explanation: '**Frozen section**: snap-freeze → **cryostat** → rapid stain → diagnosis during surgery.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'On H&E, which structure stains purple-blue with hematoxylin?',
      choices: [
        { text: 'Collagen fibers', why: 'Collagen is eosinophilic (pink).' },
        { text: 'Red blood cells', why: 'RBCs stain red with eosin.' },
        { text: 'Nuclei and RNA-rich cytoplasm', why: 'Correct. Nucleic acids bind the hematoxylin–aluminum complex.' },
        { text: 'Adipocyte lipid', why: 'Lipid is dissolved in processing and appears clear.' },
        { text: 'Glycogen', why: 'Carbohydrate is unstained on H&E (PAS shows it).' },
      ],
      answer: 2,
      explanation: '**Hematoxylin** (via an aluminum mordant) → **nucleic acids** (nuclei, ribosome-rich cytoplasm), calcium, bacteria.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Eosin stains proteins pink because it binds:',
      choices: [
        { text: 'Phosphate groups of DNA', why: 'That is the hematoxylin–mordant complex.' },
        { text: 'Basic side chains such as arginine and lysine', why: 'Correct.' },
        { text: 'cis-Diols of carbohydrates', why: 'That is PAS.' },
        { text: 'Ferric iron', why: 'That is Prussian blue.' },
        { text: 'Neutral lipids', why: 'That is Oil Red O.' },
      ],
      answer: 1,
      explanation: '**Eosin** (anionic dye) binds the **alkaline (basic) side chains** of proteins: cytoplasm, collagen, RBCs.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A liver tumor is strongly PAS-positive, but the staining disappears after treatment with diastase. What does this prove the material is?',
      choices: [
        { text: 'Mucin', why: 'Mucin stays PAS-positive after diastase.' },
        { text: 'Glycogen', why: 'Correct. Diastase digests glycogen.' },
        { text: 'Basement membrane', why: 'Diastase-resistant.' },
        { text: 'Fungal cell wall', why: 'Diastase-resistant.' },
        { text: 'Hemosiderin', why: 'Iron; Prussian blue, not PAS.' },
      ],
      answer: 1,
      explanation: 'PAS stains many carbohydrates; **diastase-sensitive** PAS positivity = **glycogen**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which stain is used to demonstrate hemosiderin in a liver with iron overload?',
      choices: [
        { text: 'Trichrome', why: 'Shows collagen (fibrosis), not iron.' },
        { text: 'Prussian blue', why: 'Correct. Ferricyanide reacts with ferric iron.' },
        { text: 'Oil Red O', why: 'Shows lipid.' },
        { text: 'Toluidine blue', why: 'Metachromatic stain for mast cells and cartilage.' },
        { text: 'PAS', why: 'Carbohydrates.' },
      ],
      answer: 1,
      explanation: '**Prussian blue** (the same ferricyanide chemistry as blueprints) shows **stainable iron**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Metachromasia refers to:',
      choices: [
        { text: 'A dye changing color with pH, like litmus', why: 'The lecture contrasts metachromasia with pH indicators.' },
        { text: 'A dye changing color because its molecules stack on dense polyanions', why: 'Correct. E.g., toluidine blue turning purple on mast cell granules.' },
        { text: 'Fluorescence under UV light', why: 'That is immunofluorescence/fluorochromes.' },
        { text: 'Antibody binding to an antigen', why: 'That is immunostaining.' },
        { text: 'Iron turning blue with ferricyanide', why: 'That is Prussian blue chemistry.' },
      ],
      answer: 1,
      explanation: '**Metachromasia**: methylene blue/toluidine blue shift **blue → purple → red** when stacked on polyanions (mast cell granules, cartilage).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A 40× objective used with a 10× ocular gives what total magnification, and what is it called?',
      choices: [
        { text: '50×, low power', why: 'Magnifications multiply, not add.' },
        { text: '400×, high power', why: 'Correct.' },
        { text: '100×, medium power', why: 'That is a 10× objective with a 10× ocular.' },
        { text: '1000×, oil immersion', why: 'That needs the 100× objective.' },
        { text: '40×, low power', why: 'That is a 4× objective with a 10× ocular.' },
      ],
      answer: 1,
      explanation: 'Total = **objective × ocular**: 40 × 10 = **400× (high power)**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Why is immersion oil used with the 100× objective?',
      choices: [
        { text: 'It stains bacteria', why: 'Oil isn\'t a stain.' },
        { text: 'It matches the refractive index of glass, so less light is bent away and resolution improves', why: 'Correct.' },
        { text: 'It prevents the slide from drying', why: 'Coverslip glue does that.' },
        { text: 'It increases magnification to 10,000×', why: 'Magnification is set by the lenses.' },
        { text: 'It removes paraffin', why: 'Xylene/oven remove paraffin.' },
      ],
      answer: 1,
      explanation: 'At 1000×, refraction at the glass–air interface degrades the image. **Oil** with glass\'s refractive index keeps the light path straight.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about euchromatin is correct?',
      choices: [
        { text: 'It is tightly packed and transcriptionally inactive', why: 'That describes heterochromatin.' },
        { text: 'It is unwound, transcriptionally active and stains pale', why: 'Correct.' },
        { text: 'It is found only in dividing cells', why: 'Non-dividing active cells have abundant euchromatin.' },
        { text: 'It is the same as the nucleolus', why: 'The nucleolus is the rRNA-synthesis region.' },
        { text: 'It increases as cells become less active', why: 'The busier the cell, the more euchromatin.' },
      ],
      answer: 1,
      explanation: '**Euchromatin** = active, unwound DNA (pale). **Heterochromatin** = packaged, inactive (dark clumps).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old man has a femur fracture repaired; 36 hours later he becomes confused and hypoxic with a petechial rash over his chest. He dies, and the pathologist wants to prove fat emboli in the lung and brain. Which approach is needed?',
      choices: [
        { text: 'Routine paraffin H&E', why: 'Ethanol and xylene dissolve the lipid, leaving empty spaces.' },
        { text: 'Frozen sections stained with Oil Red O', why: 'Correct. Frozen sections avoid lipid solvents.' },
        { text: 'PAS with diastase', why: 'For glycogen.' },
        { text: 'Prussian blue', why: 'For iron.' },
        { text: 'Trichrome', why: 'For collagen.' },
      ],
      answer: 1,
      explanation: '**Fat embolism**: lipid must be preserved, so use **frozen sections** and a lipid stain (**Oil Red O**).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A liver biopsy from a 52-year-old man with diabetes, bronze skin and elevated ferritin shows golden-brown granular pigment in hepatocytes and dense fibrous septa. Which pair of stains best documents both the pigment and the scarring?',
      choices: [
        { text: 'PAS and Oil Red O', why: 'Wrong targets (carbohydrate, lipid).' },
        { text: 'Prussian blue and trichrome', why: 'Correct. Iron (blue) and collagen (blue-green).' },
        { text: 'Toluidine blue and elastic stain', why: 'Mast cells/cartilage and elastic fibers.' },
        { text: 'Immunofluorescence for IgG and FISH for HER2', why: 'For lupus and breast cancer.' },
        { text: 'Darkfield and Gram stain', why: 'For bacteria.' },
      ],
      answer: 1,
      explanation: '**Hemochromatosis**: **Prussian blue** for hemosiderin; **trichrome** for cirrhotic fibrosis.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 23-year-old man has a painless, clean-based genital ulcer with firm borders. A swab of the ulcer is examined immediately in the clinic without staining. Which technique allows the organism to be seen?',
      choices: [
        { text: 'Brightfield microscopy at 400× after H&E', why: 'Treponemes are too thin to see with routine stains.' },
        { text: 'Darkfield microscopy', why: 'Correct. Only scattered light reaches the eye; spirochetes glow.' },
        { text: 'Scanning electron microscopy', why: 'Not a clinic test.' },
        { text: 'Oil Red O', why: 'For lipid.' },
        { text: 'Prussian blue', why: 'For iron.' },
      ],
      answer: 1,
      explanation: '**Darkfield** remains the classic bedside method for **Treponema pallidum** in a chancre.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 48-year-old woman\'s breast carcinoma needs testing to decide whether she will benefit from trastuzumab. The pathologist orders a test using a fluorescent DNA probe that shows many pink signals per nucleus compared with a blue control probe. What does this show?',
      choices: [
        { text: 'Loss of the HER2 gene', why: 'Fewer signals would indicate loss.' },
        { text: 'HER2 gene amplification', why: 'Correct. FISH shows extra copies, predicting response to HER2-targeted therapy.' },
        { text: 'Overexpression of insulin', why: 'Unrelated.' },
        { text: 'Granular IgG deposits', why: 'That is immunofluorescence in lupus.' },
        { text: 'Glycogen accumulation', why: 'That is PAS.' },
      ],
      answer: 1,
      explanation: '**FISH** labels a specific **gene**; many HER2 signals relative to control = **amplification**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 30-year-old woman has a malar rash and photosensitivity. A skin biopsy is treated with a fluorescently labeled anti-human IgG antibody and shows a granular band of fluorescence at the dermal–epidermal junction. What is this technique?',
      choices: [
        { text: 'Immunoperoxidase (IHC)', why: 'IHC uses an enzyme producing a brown pigment seen with a light microscope.' },
        { text: 'Direct immunofluorescence', why: 'Correct. Granular IgG supports lupus.' },
        { text: 'FISH', why: 'FISH detects DNA sequences, not proteins.' },
        { text: 'PAS', why: 'Carbohydrate stain.' },
        { text: 'Metachromatic toluidine blue', why: 'Mast cells/cartilage.' },
      ],
      answer: 1,
      explanation: '**Immunofluorescence**: fluorophore-labeled antibody → granular IgG (the "lupus band").',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A pathologist reviewing a biopsy notices a tiny fragment of tissue completely unlike the rest of the specimen, lying on the slide surface in a different plane. The patient\'s clinical history doesn\'t fit it. What is the most likely explanation?',
      choices: [
        { text: 'Metastatic tumor', why: 'Possible in principle, but a different-plane fragment unlike the rest of the tissue suggests contamination.' },
        { text: 'A "floater": another patient\'s tissue picked up from the water bath', why: 'Correct. A recognized processing artifact.' },
        { text: 'Formalin pigment', why: 'Formalin pigment is a brown-black granular deposit, not a tissue fragment.' },
        { text: 'Squames from the technician\'s skin', why: 'Squames are keratin flakes, not organized tissue.' },
        { text: 'Normal variation', why: 'It doesn\'t belong to the specimen.' },
      ],
      answer: 1,
      explanation: 'A **floater** is out-of-place tissue from another case carried over in the water bath. Recognize it before calling it disease; recuts and identity testing can confirm.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'Which cells would show the largest nuclei on an H&E section of the myocardium, and why?',
      choices: [
        { text: 'Capillary endothelial cells, because they divide most', why: 'Endothelial nuclei are small and elongated.' },
        { text: 'Cardiomyocytes, because many have replicated their DNA (G2/polyploid)', why: 'Correct.' },
        { text: 'Fibroblasts, because they make collagen', why: 'Fibroblast nuclei are small and spindled.' },
        { text: 'RBCs in capillaries', why: 'Mature RBCs have no nucleus.' },
        { text: 'Mast cells, because of their granules', why: 'Granules are cytoplasmic, not nuclear.' },
      ],
      answer: 1,
      explanation: 'Per the lecture, cells in **G2 have four haploid genome copies**; cardiomyocytes are often polyploid, so their nuclei are much larger than capillary nuclei.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'In a section of a rapidly growing tumor, you see a cell with chromosomes arranged in a single straight dark band across its middle, with spindle fibers extending to both poles. Which phase is this?',
      choices: [
        { text: 'Prophase', why: 'Chromosomes are condensing but not yet aligned.' },
        { text: 'Metaphase', why: 'Correct. Alignment at the equatorial plate.' },
        { text: 'Anaphase', why: 'Two separating bands moving to the poles.' },
        { text: 'Telophase', why: 'Two re-forming nuclei with a cleavage furrow.' },
        { text: 'Interphase', why: 'An intact nucleus without visible chromosomes.' },
      ],
      answer: 1,
      explanation: '**Metaphase**: chromosomes on the **equatorial plate**. Many mitoses (and atypical ones) favor a malignant tumor.',
      omm: false,
    },
  ],
}
