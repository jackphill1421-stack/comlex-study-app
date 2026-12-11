// Source: FMM1/Histology.zip › Epithelium_Histology_II_Fall_2026_August_13_10am.pptx — Edward Friedlander (73 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Photos of patients (slides 34–35) and the autopsy series (slides 60–73) intentionally not reproduced.

const jxSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Epithelial cell junctions from apical to basal: tight junction (zonula occludens, claudins and occludin, seals the paracellular space), adherens junction (zonula adherens, E-cadherin linked to actin), desmosome (macula adherens, desmogleins linked to keratin intermediate filaments), gap junction (connexons), and hemidesmosome (integrin anchoring keratin to the basement membrane). Diseases listed for each">
<style>
.jx-t{fill:var(--ink);font-size:13px;font-weight:700}
.jx-s{fill:var(--muted);font-size:11px}
.jx-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.jx-d{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<text class="jx-t" x="340" y="18" text-anchor="middle">Junctions, top to bottom (and what attacks them)</text>
<rect x="40" y="40" width="110" height="300" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<rect x="154" y="40" width="110" height="300" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<path d="M44,40 v-10 M54,40 v-10 M64,40 v-10 M74,40 v-10 M84,40 v-10 M94,40 v-10 M104,40 v-10 M114,40 v-10 M124,40 v-10 M134,40 v-10 M144,40 v-10 M160,40 v-10 M170,40 v-10 M180,40 v-10 M190,40 v-10 M200,40 v-10 M210,40 v-10 M220,40 v-10 M230,40 v-10 M240,40 v-10 M250,40 v-10 M260,40 v-10" stroke="var(--c6)" stroke-width="1.5"/>
<text class="jx-s" x="272" y="36" text-anchor="start">← apical surface (microvilli)</text>
<rect x="144" y="52" width="16" height="16" fill="var(--c1)"/>
<rect x="144" y="84" width="16" height="16" fill="var(--c4)"/>
<path d="M144,100 h-30 M160,100 h30" stroke="var(--c4)" stroke-width="2"/>
<rect x="146" y="148" width="12" height="22" fill="var(--c6)"/>
<path d="M146,152 q-30,10 -40,30 M146,166 q-30,0 -46,-10 M158,152 q30,10 40,30 M158,166 q30,0 46,-10" stroke="var(--c6)" stroke-width="1.5" fill="none"/>
<rect x="148" y="220" width="8" height="26" fill="var(--c3)"/>
<rect x="60" y="336" width="24" height="8" fill="var(--c6)"/><rect x="200" y="336" width="24" height="8" fill="var(--c6)"/>
<path d="M72,336 q-6,-30 10,-50 M212,336 q6,-30 -10,-50" stroke="var(--c6)" stroke-width="1.5" fill="none"/>
<line x1="20" y1="348" x2="290" y2="348" stroke="var(--c5)" stroke-width="4"/>
<text class="jx-s" x="152" y="368" text-anchor="middle">basement membrane</text>
<line x1="164" y1="60" x2="300" y2="60" stroke="var(--line)"/>
<text class="jx-b" x="306" y="56">1. Tight junction (zonula occludens)</text>
<text class="jx-s" x="306" y="70">belt; claudins + occludin; SEALS the paracellular path; polarity</text>
<text class="jx-d" x="306" y="84">C. perfringens toxin targets claudins (beyond)</text>
<line x1="190" y1="100" x2="300" y2="116" stroke="var(--line)"/>
<text class="jx-b" x="306" y="112">2. Adherens junction (zonula adherens)</text>
<text class="jx-s" x="306" y="126">belt; E-cadherin (Ca²⁺) linked to ACTIN</text>
<text class="jx-d" x="306" y="140">E-cadherin loss: diffuse gastric, lobular breast (beyond)</text>
<line x1="204" y1="160" x2="300" y2="176" stroke="var(--line)"/>
<text class="jx-b" x="306" y="172">3. Desmosome (macula adherens)</text>
<text class="jx-s" x="306" y="186">spot weld; desmoglein/desmocollin linked to KERATIN</text>
<text class="jx-s" x="306" y="200">(intermediate filaments): resists SHEAR</text>
<text class="jx-d" x="306" y="214">Pemphigus vulgaris: anti-desmoglein (beyond)</text>
<line x1="160" y1="234" x2="300" y2="240" stroke="var(--line)"/>
<text class="jx-b" x="306" y="244">4. Gap junction (beyond lecture)</text>
<text class="jx-s" x="306" y="258">connexons; small molecules and ions pass cell to cell</text>
<line x1="224" y1="336" x2="300" y2="300" stroke="var(--line)"/>
<text class="jx-b" x="306" y="294">5. Hemidesmosome</text>
<text class="jx-s" x="306" y="308">half-desmosome: integrin (α6β4) anchors KERATIN</text>
<text class="jx-s" x="306" y="322">to the basement membrane</text>
<text class="jx-d" x="306" y="336">Bullous pemphigoid: anti-BP180/BP230 (beyond)</text>
<text class="jx-s" x="340" y="392" text-anchor="middle">Tight + adherens + desmosome together = the junctional complex (terminal bar on light microscopy)</text>
</svg>`

const ihcSvg = `
<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Immunostaining patterns: nuclear (brown nucleus), cytoplasmic (brown cytoplasm, blue nucleus), membranous (brown outline of each cell), luminal surface (brown line along the lumen), Golgi (brown dot next to the nucleus)">
<style>
.ih-t{fill:var(--ink);font-size:13px;font-weight:700}
.ih-s{fill:var(--muted);font-size:11px}
.ih-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ih-t" x="340" y="18" text-anchor="middle">Reading an immunostain: brown = antigen, blue = hematoxylin nuclei</text>
<g>
<rect x="30" y="40" width="90" height="70" rx="14" fill="var(--fill5)" stroke="var(--line)"/>
<circle cx="75" cy="75" r="18" fill="#b0602a"/>
<text class="ih-b" x="75" y="132" text-anchor="middle">Nuclear</text>
<text class="ih-s" x="75" y="148" text-anchor="middle">TFE3, ERG,</text>
<text class="ih-s" x="75" y="162" text-anchor="middle">ER/PR, Ki-67, p53</text>
</g>
<g>
<rect x="160" y="40" width="90" height="70" rx="14" fill="#c08a5a" stroke="var(--line)"/>
<circle cx="205" cy="75" r="18" fill="#4a5fa8"/>
<text class="ih-b" x="205" y="132" text-anchor="middle">Cytoplasmic</text>
<text class="ih-s" x="205" y="148" text-anchor="middle">e.g., cytokeratins,</text>
<text class="ih-s" x="205" y="162" text-anchor="middle">many markers</text>
</g>
<g>
<rect x="290" y="40" width="90" height="70" rx="14" fill="var(--fill5)" stroke="#b0602a" stroke-width="5"/>
<circle cx="335" cy="75" r="18" fill="#4a5fa8"/>
<text class="ih-b" x="335" y="132" text-anchor="middle">Membranous</text>
<text class="ih-s" x="335" y="148" text-anchor="middle">HER2, E-cadherin,</text>
<text class="ih-s" x="335" y="162" text-anchor="middle">CD markers</text>
</g>
<g>
<rect x="420" y="40" width="90" height="70" rx="14" fill="var(--fill5)" stroke="var(--line)"/>
<line x1="424" y1="44" x2="506" y2="44" stroke="#b0602a" stroke-width="6"/>
<circle cx="465" cy="82" r="16" fill="#4a5fa8"/>
<text class="ih-b" x="465" y="132" text-anchor="middle">Luminal surface</text>
<text class="ih-s" x="465" y="148" text-anchor="middle">EMA in sweat</text>
<text class="ih-s" x="465" y="162" text-anchor="middle">gland lumens</text>
</g>
<g>
<rect x="550" y="40" width="90" height="70" rx="14" fill="var(--fill5)" stroke="var(--line)"/>
<circle cx="585" cy="75" r="18" fill="#4a5fa8"/>
<circle cx="615" cy="68" r="7" fill="#b0602a"/>
<text class="ih-b" x="595" y="132" text-anchor="middle">Golgi / organelle</text>
<text class="ih-s" x="595" y="148" text-anchor="middle">GLG1 (dot by nucleus);</text>
<text class="ih-s" x="595" y="162" text-anchor="middle">HepPar/HSA (mitochondria)</text>
</g>
<text class="ih-s" x="340" y="190" text-anchor="middle">Location of the brown signal tells you where the protein lives; it often helps classify a tumor or pick a drug (HER2).</text>
</svg>`

export default {
  summary: [
    '**Cell junctions** hold epithelium together. **Tight junctions (zonula occludens)**: apical belts that **seal** the paracellular space (best in stomach, gut, bladder). **Adherens junctions (zonula adherens)**: belts linking the membrane to **actin**. **Desmosomes (macula adherens)**: "spot welds" anchoring **keratin intermediate filaments** (tonofilaments) that resist **shear**. **Hemidesmosomes** anchor the cell to the **basement membrane**.',
    '**Surface specializations:** **microvilli** (actin; absorptive **brush border**: small intestine, proximal tubule), **stereocilia** (very long microvilli: epididymis, inner ear), **cilia** (**9+2** microtubules; movement), **basal plasma-membrane infoldings** packed with **mitochondria** (ion transport: kidney tubules, striated ducts).',
    '**Organelles in epithelium:** **RER + ribosomes** make proteins for export and stain **basophilic** (base of pancreatic acinar cells), secretory (zymogen) granules are **eosinophilic** (apex); **SER** is abundant in **steroid-making cells** (adrenal cortex) and **induced in hepatocytes by drugs** (drug interactions); **mitochondria** (brown fat uncouples them for heat); **Golgi** modifies proteins; **lysosomes**; **peroxisomes** break down **VLCFA** and make odd lipids. A misfolded secretory protein distends the RER (**α1-antitrypsin** deficiency).',
    '**Clinical vocabulary:** **erosion** = epithelium lost, lamina propria spared; **ulcer** = epithelium and some underlying tissue lost. **Most cancers arise from epithelium** ("histology gone bad"), often still trying to make glands or keratin.',
    '**Immunostain patterns** on pathology reports: **nuclear** (TFE3, ERG), **cytoplasmic**, **membranous** (HER2), **luminal** (EMA), organelle-specific (HSA/HepPar → mitochondria, GLG1 → Golgi). And the lecture\'s cautionary case: **methotrexate without leucovorin rescue** destroys every rapidly renewing epithelium plus the marrow.',
  ],
  sections: [
    {
      id: 'junctions',
      title: 'Cell junctions',
      nodes: [
        {
          type: 'p',
          text: 'Epithelial cells hold tight to each other and to the basement membrane. Each junction type solves a different mechanical problem: **seal** the space between cells (tight junction), **tie the actin cytoskeleton** of neighbors together into a belt (adherens junction), **spot-weld** keratin networks to resist shearing (desmosome), and **anchor** the cell to the basement membrane (hemidesmosome).',
        },
        { type: 'svg', title: 'Junctional map', svg: jxSvg },
        {
          type: 'table',
          title: 'Junctions compared',
          head: ['Junction', 'Shape', 'Linked to', 'Job'],
          rows: [
            ['**Tight junction** (zonula occludens)', '**Belt** around the apex', 'Actin (via ZO proteins)', '**Waterproof seal**: blocks passage between cells; keeps apical and basolateral membranes separate. Best in **stomach, gut, urinary bladder**; "quilted" 5-layer appearance on EM'],
            ['**Adherens junction** (zonula adherens, adhesion belt)', '**Belt**, just below the tight junction', '**Actin**', 'Keeps cells from separating under stress or friction (E-cadherin; beyond)'],
            ['**Desmosome** (macula adherens)', '**Spot**', '**Keratin intermediate filaments** (tonofilaments)', '**Strongest: resists shearing**; two parallel dense plaques visible on EM with tonofilaments extending from them'],
            ['**Hemidesmosome**', 'Half-desmosome on the basal surface', 'Keratin → basement membrane', 'Anchors epithelium to the basement membrane'],
          ],
        },
        { type: 'slide', n: 4, caption: 'Desmosome on EM: two parallel dense plaques with tonofilaments.', identify: ['Dense plaques', 'Intercellular line (cadherins)', 'Tonofilaments (keratin)'] },
        { type: 'slide', n: 5, caption: 'Hemidesmosomes anchor the epithelium to the basement membrane.', identify: ['Hemidesmosomes (arrows)', 'Basal lamina'] },
        { type: 'slide', n: 6, caption: 'Adherens junction (zonula adherens): belt linked to actin.', identify: ['Adhesion belt', 'Actin filaments'] },
        { type: 'slide', n: 7, caption: 'Tight junctions (zonula occludens) seal the apical intercellular space.', identify: ['Points of membrane fusion', 'Apical lumen'] },
        { type: 'slide', n: 9, caption: 'Find all three: zonula occludens (ZO), zonula adherens (ZA), macula adherens (MA) below the microvilli (MV).', identify: ['Microvilli (MV)', 'Zonula occludens (ZO)', 'Zonula adherens (ZA)', 'Macula adherens/desmosome (MA)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The lecture\'s question: damage desmosomes vs hemidesmosomes',
          text: 'Desmosomes hold **keratinocytes to each other**. If they fail, cells separate **within the epidermis** (acantholysis) → **flaccid, fragile intraepidermal blisters** that rupture easily (**pemphigus vulgaris**: anti-desmoglein; **Nikolsky sign** positive). Hemidesmosomes hold the **epidermis to the basement membrane**. If they fail, the **whole epidermis lifts off** → **tense subepidermal blisters** (**bullous pemphigoid**: anti-BP180/BP230; Nikolsky negative).',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Wording: desmosomes aren\'t "made of" intermediate filaments',
          text: 'The slide calls desmosomes "made of intermediate filaments." A desmosome is a membrane junction built from **cadherins (desmoglein, desmocollin)** and **plaque proteins (desmoplakin, plakoglobin)**; the **keratin intermediate filaments anchor into it**. That anchoring is what makes it the strongest junction. **Gap junctions** (connexons for cell-to-cell communication) are the fifth type, not covered in this lecture.',
        },
      ],
    },
    {
      id: 'surface',
      title: 'Surface specializations',
      nodes: [
        {
          type: 'table',
          head: ['Structure', 'Built from', 'Function', 'Where'],
          rows: [
            ['**Microvilli**', '**Actin** cores', '**Increase absorptive surface**; on light microscopy = **brush border**. Being born without them causes **catastrophic malabsorption**', '**Small intestine**, **kidney proximal tubule**'],
            ['**Stereocilia**', 'Very long microvilli (**actin**)', 'Absorption; sensory transduction', '**Organ of Corti** (inner ear), epididymis'],
            ['**Cilia**', '**9+2 microtubules**, dynein, nexin, basal body', 'Movement of fluid/mucus', 'Airways, fallopian tube; ciliopathies are common serious diseases'],
            ['**Basal plasma membrane infoldings**', 'Folded basolateral membrane with **mitochondria** between the folds', '**More surface area** so mitochondria can power **ion transport** from filtrate back to interstitium', '**Kidney tubules**, **striated ducts** of salivary glands'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Microvilli: actin core, terminal web and glycocalyx.', identify: ['Actin filament core with villin/fimbrin', 'Terminal web', 'Surface glycocalyx'] },
        { type: 'slide', n: 12, caption: 'Brush border in the small intestine and kidney tubules (PAS).', identify: ['Brush border (magenta line)', 'Proximal tubule'] },
        { type: 'slide', n: 15, caption: 'Cilium ultrastructure: the 9+2 axoneme.', identify: ['Nine outer doublets', 'Central pair', 'Dynein arms', 'Radial spokes'] },
        { type: 'slide', n: 16, caption: 'Basal plasma membrane infoldings with mitochondria (kidney).', identify: ['Basolateral infoldings', 'Mitochondria aligned between folds'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Where mitochondria-packed infoldings tell you the job',
          text: 'Cells that pump ions against gradients show **basolateral infoldings with mitochondria** (the "striated" look on light microscopy): **proximal tubule** (Na⁺/K⁺-ATPase reabsorption), **striated ducts** of salivary glands (modify saliva), choroid plexus (beyond). Pale, foamy cytoplasm instead suggests **lipid/SER** (steroid cells).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'organelles',
      title: 'Organelles as they appear in epithelium',
      nodes: [
        {
          type: 'table',
          title: 'Organelles (review; disease links shown for interest)',
          head: ['Organelle', 'Job', 'Histologic clue'],
          rows: [
            ['**Nucleus**', 'DNA stored and transcribed. **Euchromatin** = unwrapped, in use; **heterochromatin** = storage', 'Nucleolus stains a bit redder than heterochromatin'],
            ['**Nucleolus**', 'Makes **ribosomes**', 'Prominent in active (and malignant) cells'],
            ['**Mitochondria**', 'Burn fuel efficiently for chemical and mechanical work', 'Placed by need: scattered, **among myofilaments** in muscle, **wrapped around** the sperm midpiece. Rich cells are pink (eosinophilic)'],
            ['**Ribosomes / RER**', 'Translate mRNA; RER makes proteins for **export or membranes**', '**Basophilic** (RNA). Free ribosomes make proteins that stay in the cytosol (e.g., **hemoglobin**)'],
            ['**SER**', '**Steroid** synthesis; drug metabolism; detox', 'Abundant in **adrenal cortex**; **induced in hepatocytes** by certain drugs → drug interactions'],
            ['**Golgi**', 'Modifies proteins after synthesis (glycosylation, sorting)', 'Pale perinuclear zone (plasma cells); fragmentation is studied in Alzheimer disease'],
            ['**Lysosomes**', 'Acid canisters of enzymes that break down large molecules', 'LSDs generally **spare epithelial cells** (see below)'],
            ['**Peroxisomes** ("microbodies")', 'Break down **very-long-chain fatty acids**; make some unusual lipids', 'Hard to see; catalase-positive (beyond)'],
          ],
        },
        { type: 'slide', n: 28, caption: 'Exocrine pancreas: blue (basophilic) bases, pink granule-filled apices.', identify: ['Basal RER (basophilic)', 'Apical zymogen granules (eosinophilic)', 'Acinar lumen'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why pancreatic acinar cells are blue at the base, pink at the top',
          text: 'Protein-exporting cells pack their **basal** cytoplasm with **RER**, and the ribosomal **RNA binds hematoxylin** → **blue**. The finished digestive enzymes are stored as **zymogen granules** at the **apex**, near the lumen they will be released into; concentrated protein binds **eosin** → **pink**. The polarity follows the direction of secretion.',
        },
        { type: 'slide', n: 30, caption: 'α1-Antitrypsin deficiency: retained protein distends the hepatocyte RER (PAS-positive globules; EM).', identify: ['PAS-positive globules (arrow)', 'Distended ER cisterns (EM)'] },
        {
          type: 'p',
          text: 'What can go wrong in the RER? If a **mutated protein can\'t be released**, it distends the cisternae and isn\'t delivered. In **α1-antitrypsin deficiency**, the hepatocyte ER fills with misfolded AAT that never reaches the bloodstream → serum deficiency (emphysema) plus liver injury.',
        },
        { type: 'slide', n: 32, caption: 'Adrenal cortex (SER-rich, left) vs exocrine pancreas (RER-rich, right) on EM.', identify: ['Tubular/vesicular SER (adrenal)', 'Lipid droplets', 'Stacked RER cisternae (pancreas)'] },
        { type: 'slide', n: 24, caption: 'Brown fat: many mitochondria that uncouple to make heat.', identify: ['Multilocular lipid droplets', 'Abundant mitochondria'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Death-cap mushrooms block transcription, not ribosomes',
          text: 'Slide 33 says the death cap (*Amanita phalloides*) toxin "blocks protein synthesis at the ribosomes." Its main toxin, **α-amanitin**, inhibits **RNA polymerase II**, so **mRNA isn\'t made**; protein synthesis then falls indirectly. Hepatocytes (which take up the toxin) die → **fulminant liver failure** 1–3 days after a GI phase. Ribosome-level inhibitors include **ricin**, **diphtheria toxin** (EF-2) and **Shiga toxin** (60S).',
        },
        {
          type: 'table',
          title: 'Ribosomopathies mentioned in the lecture',
          head: ['Disorder', 'Lecture statement', 'Board-standard picture'],
          rows: [
            ['**Diamond-Blackfan anemia**', 'Ribosomal protein mutation, "little or no more than a mild anemia"', '**Congenital pure red cell aplasia**: **macrocytic anemia** in infancy, often transfusion-dependent; **craniofacial and thumb** anomalies (triphalangeal thumbs); ↑ HbF and eADA; usually AD (RPS19)'],
            ['**Shwachman-Diamond syndrome**', '"Anemia and pancreatic insufficiency"', '**Exocrine pancreatic insufficiency + bone marrow failure, especially neutropenia** (recurrent infections), skeletal (metaphyseal) dysplasia; SBDS gene; AR'],
            ['**Cartilage-hair hypoplasia**', 'Ribosomopathy', 'Short-limbed dwarfism, fine sparse hair, immunodeficiency (RMRP; AR)'],
            ['**Treacher Collins syndrome**', 'Allele doesn\'t predict severity', '**Mandibulofacial dysostosis** (1st/2nd arch: malar and mandibular hypoplasia, ear anomalies, conductive hearing loss); TCOF1; AD with **variable expressivity**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Diamond-Blackfan and Shwachman-Diamond are understated',
          text: 'The slide calls Diamond-Blackfan anemia "little or no more than a mild anemia." It typically causes a **significant macrocytic anemia in infancy**, often needing transfusions or steroids. The slide describes Shwachman-Diamond as "anemia and pancreatic insufficiency." Its hallmark cytopenia is **neutropenia**. Use the board-standard column above.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The lecture\'s question: why do LSDs generally spare epithelium?',
          text: 'Two reasons. Many surface epithelia are **constantly renewed**: old cells are shed before storage material builds up, and new cells start empty. And storage accumulates where the **substrate is made or delivered**: gangliosides in **long-lived neurons**, glucocerebroside and sphingomyelin in **macrophages** that eat old cell membranes. Long-lived, non-dividing cells that process a lot of substrate fill up first.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'clinical',
      title: 'Clinical correlations: erosions, ulcers, cancer and immunostains',
      nodes: [
        {
          type: 'table',
          head: ['Term', 'Definition'],
          rows: [
            ['**Erosion**', 'Epithelial cells lost; **lamina propria spared** (heals without scarring)'],
            ['**Ulcer**', 'Epithelium **and at least some underlying lamina propria** lost'],
            ['**Friction blister**', 'Per the lecture, the epidermis is avulsed from the basement membrane (see note)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Where friction blisters actually split',
          text: 'Ordinary friction blisters split **within the epidermis**, in the upper **spinous layer** just below the granular layer, not at the basement membrane. That is why they heal quickly without scarring. Splits at the basement membrane (subepidermal) are seen in bullous pemphigoid and some epidermolysis bullosa types.',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**A large majority of cancers arise from epithelium** and look like "histology gone bad": they still try to make **glands** (adenocarcinoma) or **keratin/hair** (squamous and adnexal tumors). Why epithelium? It covers the surfaces exposed to carcinogens (sun, smoke, food, toxins), and it **divides constantly** to replace losses (the "Law of Epithelium"), so it accumulates more replication errors.',
        },
        { type: 'svg', title: 'Immunostain patterns', svg: ihcSvg },
        {
          type: 'table',
          title: 'Patterns from the lecture',
          head: ['Pattern', 'Example', 'Meaning'],
          rows: [
            ['**Nuclear**', '**TFE3** in TFE3-rearranged renal cell carcinoma; **ERG** in prostate cancer acini', 'Transcription factors live in the nucleus; normal cells show only blue hematoxylin nuclei'],
            ['**Cytoplasmic**', 'A diagnostic antigen filling tumor cell cytoplasm', 'Cytoplasmic protein'],
            ['**Membranous**', '**HER2** in stomach (and breast) cancer', 'Membrane receptor; **predicts response to anti-HER2 therapy** (trastuzumab)'],
            ['**Luminal surface**', '**EMA** in sweat glands', 'Apical membrane protein'],
            ['**Organelle**', '**HSA** (hepatocyte antigen) → **mitochondria**; **GLG1** → **Golgi** (dot next to the nucleus) in an astrocytoma', 'Antigen localized to an organelle'],
            ['**Mixed**', 'Nuclear + cytoplasmic', 'Protein that shuttles between compartments'],
          ],
        },
        { type: 'slide', n: 43, caption: 'TFE3 immunostain: brown nuclear staining in tumor cells; non-tumor nuclei blue.', identify: ['Brown positive nuclei', 'Blue negative nuclei'] },
        { type: 'slide', n: 44, caption: 'ERG: nuclear positivity in prostate cancer acini.', identify: ['ERG-positive tumor nuclei', 'Negative benign glands'] },
        { type: 'slide', n: 45, caption: 'Cytoplasmic immunostaining.', identify: ['Brown cytoplasm', 'Blue nuclei'] },
        { type: 'slide', n: 46, caption: 'HER2 in gastric cancer: membranous staining.', identify: ['Brown cell-membrane outlines'] },
        { type: 'slide', n: 47, caption: 'EMA highlights the luminal surfaces of sweat glands.', identify: ['Brown luminal border', 'Sweat gland lumens'] },
        { type: 'slide', n: 49, caption: 'GLG1 lights up the Golgi: a dot next to each nucleus.', identify: ['Paranuclear brown dot (Golgi)'] },
      ],
    },
    {
      id: 'mtx',
      title: 'A cautionary case: methotrexate without leucovorin',
      nodes: [
        {
          type: 'p',
          text: 'The lecture closes with a true case. A 16-year-old girl with a **low-grade bone cancer** that would have been best treated by radiation alone instead had an amputation and **high-dose methotrexate**, with **leucovorin rescue** to be given at home. When she felt nauseated at the scheduled time, the rescue dose was not given. She died with **full-thickness necrosis of every rapidly renewing epithelium**, plus failure of the marrow and immune system: hemorrhage, a fungal pneumonia, **disseminated intravascular coagulation** (fibrin in glomeruli), **acute tubular necrosis** and an almost empty marrow. The oncologist\'s colleagues ran him out of Chicago. The lecturer\'s point: we teach the knowledge; **the wisdom to use it must come from within you**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why epithelium and marrow die first',
          text: '**Methotrexate** inhibits **dihydrofolate reductase** → no tetrahydrofolate → no **thymidylate** or **purines** → cells that are **making DNA** die. Those are the **constantly renewing** tissues: **GI lining** (mucositis, bloody diarrhea), **skin and mucosa**, and **bone marrow** (pancytopenia → infection, bleeding). **Leucovorin (folinic acid)** is already reduced, so it **bypasses DHFR** and rescues normal cells; it must be given on schedule. For toxic levels with kidney failure, **glucarpidase** cleaves methotrexate.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Practical lessons',
          items: [
            'Match treatment intensity to the tumor and the evidence.',
            'A rescue drug is part of the regimen, not optional: give it **IV or supervised** if the patient can\'t reliably take or keep down oral doses.',
            'Confirm the patient and family understand the instructions and can follow them; that is part of safe prescribing.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which junction forms a waterproof seal that blocks passage of substances between adjacent epithelial cells?',
      choices: [
        { text: 'Desmosome', why: 'Spot weld for shear resistance; doesn\'t seal.' },
        { text: 'Tight junction (zonula occludens)', why: 'Correct.' },
        { text: 'Hemidesmosome', why: 'Anchors to the basement membrane.' },
        { text: 'Adherens junction', why: 'Mechanical belt linked to actin; not a seal.' },
        { text: 'Gap junction', why: 'Lets small molecules pass between cells.' },
      ],
      answer: 1,
      explanation: '**Zonula occludens**: apical belt that seals the paracellular space (best in stomach, gut, bladder).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Desmosomes are anchored to which cytoskeletal element?',
      choices: [
        { text: 'Actin microfilaments', why: 'Adherens junctions link to actin.' },
        { text: 'Keratin intermediate filaments (tonofilaments)', why: 'Correct.' },
        { text: 'Microtubules', why: 'Not junctional anchors.' },
        { text: 'Spectrin', why: 'RBC membrane skeleton.' },
        { text: 'Collagen type IV', why: 'Extracellular basement membrane.' },
      ],
      answer: 1,
      explanation: 'Desmosomes (macula adherens) tie **keratin IFs** of neighboring cells together, resisting shear.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structure attaches basal epithelial cells to the basement membrane?',
      choices: [
        { text: 'Hemidesmosome', why: 'Correct.' },
        { text: 'Zonula occludens', why: 'Apical seal.' },
        { text: 'Zonula adherens', why: 'Cell-to-cell belt.' },
        { text: 'Microvillus', why: 'Apical absorptive projection.' },
        { text: 'Basal infolding', why: 'Increases membrane area for transport.' },
      ],
      answer: 0,
      explanation: '**Hemidesmosomes** anchor keratin to the basement membrane (integrin α6β4).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The brush border of the small intestine is formed by:',
      choices: [
        { text: 'Cilia with a 9+2 microtubule core', why: 'Cilia are motile; the brush border is microvilli.' },
        { text: 'Microvilli with actin cores', why: 'Correct.' },
        { text: 'Stereocilia', why: 'Inner ear and epididymis.' },
        { text: 'Basal infoldings', why: 'Located basally.' },
        { text: 'Goblet cell mucus', why: 'Goblet cells secrete mucus; they don\'t form the brush border.' },
      ],
      answer: 1,
      explanation: '**Microvilli** (actin, villin, fimbrin) increase absorptive area; seen as the brush border.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Basal plasma-membrane infoldings packed with mitochondria indicate that a cell:',
      choices: [
        { text: 'Secretes mucus', why: 'Mucus cells have apical mucin granules.' },
        { text: 'Performs active ion transport', why: 'Correct. Kidney tubules, striated ducts.' },
        { text: 'Makes steroids', why: 'Steroid cells are SER- and lipid-rich.' },
        { text: 'Moves mucus with cilia', why: 'Cilia are apical.' },
        { text: 'Stores glycogen', why: 'Not the significance of infoldings.' },
      ],
      answer: 1,
      explanation: 'More basolateral membrane + mitochondria = **ATP-driven ion pumping** (e.g., proximal tubule).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Why does the basal cytoplasm of pancreatic acinar cells stain blue on H&E?',
      choices: [
        { text: 'It contains zymogen granules', why: 'Granules are apical and pink.' },
        { text: 'It is packed with RER whose ribosomal RNA binds hematoxylin', why: 'Correct.' },
        { text: 'It contains glycogen', why: 'Glycogen is unstained on H&E.' },
        { text: 'It is full of mitochondria', why: 'Mitochondria are eosinophilic.' },
        { text: 'It contains lipid', why: 'Lipid is dissolved and appears clear.' },
      ],
      answer: 1,
      explanation: '**RER (RNA) → basophilic** base; **zymogen granules (protein) → eosinophilic** apex.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which cells have abundant smooth endoplasmic reticulum?',
      choices: [
        { text: 'Plasma cells', why: 'RER-rich (antibody secretion).' },
        { text: 'Adrenal cortical cells', why: 'Correct. Steroid synthesis.' },
        { text: 'Pancreatic acinar cells', why: 'RER-rich.' },
        { text: 'Red blood cells', why: 'No organelles.' },
        { text: 'Goblet cells', why: 'RER and Golgi for mucin.' },
      ],
      answer: 1,
      explanation: '**SER** = steroid hormone synthesis (adrenal cortex, gonads) and drug metabolism (inducible in hepatocytes).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'α-Amanitin from the death-cap mushroom inhibits which enzyme?',
      choices: [
        { text: 'The 60S ribosomal subunit', why: 'That is Shiga toxin/ricin territory; the slide\'s "ribosomes" wording is inaccurate.' },
        { text: 'RNA polymerase II', why: 'Correct. Blocks mRNA synthesis.' },
        { text: 'Elongation factor 2', why: 'Diphtheria and Pseudomonas exotoxin A.' },
        { text: 'DNA polymerase', why: 'Not its target.' },
        { text: 'Dihydrofolate reductase', why: 'Methotrexate.' },
      ],
      answer: 1,
      explanation: '**α-Amanitin → RNA pol II** → no mRNA → hepatocyte death (fulminant liver failure).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A lesion with loss of epithelium but an intact lamina propria is called:',
      choices: [
        { text: 'An ulcer', why: 'An ulcer extends into the lamina propria or deeper.' },
        { text: 'An erosion', why: 'Correct.' },
        { text: 'A fissure', why: 'A linear crack.' },
        { text: 'A fistula', why: 'An abnormal connection between surfaces.' },
        { text: 'A blister', why: 'Fluid-filled separation of layers.' },
      ],
      answer: 1,
      explanation: '**Erosion** = epithelium only; **ulcer** = epithelium + underlying tissue.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A HER2 immunostain on gastric cancer shows brown outlines around each tumor cell. What is this pattern?',
      choices: [
        { text: 'Nuclear', why: 'Nuclei would be brown.' },
        { text: 'Cytoplasmic', why: 'The whole cytoplasm would be brown.' },
        { text: 'Membranous', why: 'Correct. HER2 is a membrane receptor.' },
        { text: 'Golgi', why: 'A paranuclear dot.' },
        { text: 'Luminal', why: 'Only the apical border along a lumen.' },
      ],
      answer: 2,
      explanation: '**Membranous** HER2 staining identifies candidates for anti-HER2 therapy.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which organelle breaks down very-long-chain fatty acids?',
      choices: [
        { text: 'Lysosome', why: 'Degrades complex macromolecules, not VLCFA β-oxidation.' },
        { text: 'Peroxisome', why: 'Correct.' },
        { text: 'Golgi apparatus', why: 'Protein modification and sorting.' },
        { text: 'Rough ER', why: 'Protein synthesis.' },
        { text: 'Nucleolus', why: 'Ribosome assembly.' },
      ],
      answer: 1,
      explanation: '**Peroxisomes** shorten VLCFA and make some unusual lipids (plasmalogens).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Stereocilia of the inner ear are structurally most similar to:',
      choices: [
        { text: 'Motile cilia', why: 'They lack the 9+2 axoneme.' },
        { text: 'Microvilli', why: 'Correct. Very long actin-based microvilli.' },
        { text: 'Flagella', why: 'Flagella are long cilia.' },
        { text: 'Desmosomes', why: 'Junctions.' },
        { text: 'Basal infoldings', why: 'Basal membrane specializations.' },
      ],
      answer: 1,
      explanation: '"Stereocilia" is a misnomer: they are long **microvilli** (organ of Corti, epididymis).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old woman has painful oral erosions for 2 months, then flaccid blisters on her trunk that rupture easily, leaving raw areas. Gentle pressure on normal-looking skin shears off the epidermis. Biopsy shows separation of keratinocytes from each other just above the basal layer. Which structure is targeted?',
      choices: [
        { text: 'Hemidesmosomes', why: 'Bullous pemphigoid: tense subepidermal blisters, rare mouth involvement.' },
        { text: 'Desmosomes (desmoglein)', why: 'Correct. Pemphigus vulgaris.' },
        { text: 'Tight junctions', why: 'Not targeted in blistering disease.' },
        { text: 'Type VII collagen anchoring fibrils', why: 'Dystrophic EB / EB acquisita: deeper, scarring.' },
        { text: 'Keratin 5/14', why: 'EBS: inherited, friction-induced, intrabasal.' },
      ],
      answer: 1,
      explanation: 'Anti-**desmoglein** antibodies break **desmosomes** → acantholysis → flaccid intraepidermal blisters, **Nikolsky positive**, oral involvement = **pemphigus vulgaris**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'An 80-year-old man has intensely itchy, tense blisters on his thighs and abdomen; the blisters don\'t rupture easily and his mouth is spared. Biopsy shows a subepidermal split with eosinophils. Antibodies against which structure are responsible?',
      choices: [
        { text: 'Desmosomes', why: 'Pemphigus: flaccid intraepidermal blisters.' },
        { text: 'Hemidesmosomes', why: 'Correct. Bullous pemphigoid (BP180/BP230).' },
        { text: 'Adherens junctions', why: 'Not the target.' },
        { text: 'Gap junctions', why: 'Not the target.' },
        { text: 'Microvilli', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: 'Losing **hemidesmosome** anchorage lifts the whole epidermis → **tense subepidermal** blisters.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 4-week-old has had intractable watery diarrhea since birth despite bowel rest, requiring IV nutrition. Small-bowel biopsy EM shows absent apical microvilli with microvillus-lined inclusions inside enterocytes. What best explains the malabsorption?',
      choices: [
        { text: 'Loss of the absorptive surface area provided by microvilli', why: 'Correct. Microvillus inclusion disease.' },
        { text: 'Immotile cilia', why: 'The gut absorptive surface isn\'t ciliated.' },
        { text: 'Defective tight junctions alone', why: 'Not the finding here.' },
        { text: 'Pancreatic insufficiency', why: 'Enterocyte structure is the problem.' },
        { text: 'Lactase deficiency', why: 'Diarrhea would stop with bowel rest/lactose removal.' },
      ],
      answer: 0,
      explanation: 'The lecture: being born without microvilli causes **catastrophic malabsorption** (microvillus inclusion disease).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 44-year-old man on long-term phenobarbital for seizures has a subtherapeutic warfarin level despite a dose increase. Liver biopsy (not indicated, but done for another reason) would show proliferation of which organelle in his hepatocytes?',
      choices: [
        { text: 'Rough endoplasmic reticulum', why: 'Not the drug-metabolizing compartment.' },
        { text: 'Smooth endoplasmic reticulum', why: 'Correct. Cytochrome P450 induction.' },
        { text: 'Lysosomes', why: 'Not induced by phenobarbital.' },
        { text: 'Peroxisomes', why: 'Induced by fibrates in rodents; not the mechanism here.' },
        { text: 'Golgi apparatus', why: 'Not involved in drug oxidation.' },
      ],
      answer: 1,
      explanation: 'Inducers (phenobarbital, rifampin, carbamazepine) **expand hepatocyte SER/P450** → faster warfarin metabolism. The lecture\'s "trickiest drug interactions."',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 34-year-old woman eats wild mushrooms she foraged. Twelve hours later she has severe vomiting and watery diarrhea that improve the next day. On day 3 she becomes jaundiced and confused with an INR of 5. What is the mechanism of the toxin?',
      choices: [
        { text: 'Inhibition of RNA polymerase II', why: 'Correct. α-Amanitin.' },
        { text: 'Inactivation of the 60S ribosome', why: 'Ricin/Shiga toxin mechanism.' },
        { text: 'ADP-ribosylation of EF-2', why: 'Diphtheria toxin.' },
        { text: 'Inhibition of complex IV', why: 'Cyanide.' },
        { text: 'Inhibition of DHFR', why: 'Methotrexate.' },
      ],
      answer: 0,
      explanation: 'Delayed fulminant liver failure after a GI phase = **Amanita** poisoning; **α-amanitin** blocks **RNA pol II**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 9-month-old has pallor since early infancy. Hb is 6.1 g/dL with a high MCV and very low reticulocyte count; WBC and platelets are normal. Bone marrow shows almost no erythroid precursors. She has a triphalangeal thumb. A mutation in which type of gene is most likely?',
      choices: [
        { text: 'Ribosomal protein gene', why: 'Correct. Diamond-Blackfan anemia.' },
        { text: 'β-globin gene', why: 'β-thalassemia is microcytic with hemolysis.' },
        { text: 'G6PD', why: 'Hemolytic, reticulocytosis.' },
        { text: 'SBDS', why: 'Shwachman-Diamond: neutropenia + pancreatic insufficiency.' },
        { text: 'Spectrin', why: 'Spherocytosis: hemolysis, high retics.' },
      ],
      answer: 0,
      explanation: '**Diamond-Blackfan**: ribosomopathy → **pure red cell aplasia** (macrocytic, low retics) + thumb/craniofacial anomalies. Not a "mild" anemia.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 16-year-old receiving high-dose methotrexate misses her leucovorin doses. Over the following week she develops oral ulcers, bloody diarrhea, skin sloughing and pancytopenia. Why are these tissues affected first?',
      choices: [
        { text: 'They have the most mitochondria', why: 'Methotrexate isn\'t a mitochondrial toxin.' },
        { text: 'They are constantly renewing and depend on DNA synthesis, which needs tetrahydrofolate', why: 'Correct.' },
        { text: 'Methotrexate concentrates in keratin', why: 'Not the mechanism.' },
        { text: 'Leucovorin normally protects only the brain', why: 'Leucovorin rescues all normal cells.' },
        { text: 'These tissues lack DHFR', why: 'They have DHFR; MTX inhibits it.' },
      ],
      answer: 1,
      explanation: '**DHFR inhibition** → no thymidylate/purines → **rapidly dividing epithelium and marrow** die. **Leucovorin** bypasses DHFR.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A kidney tumor is stained for TFE3. The tumor cells show brown staining confined to their nuclei, while nearby benign cells have only blue nuclei. How should this result be described?',
      choices: [
        { text: 'Membranous positivity in all cells', why: 'The staining is nuclear and limited to tumor cells.' },
        { text: 'Nuclear positivity in tumor cells, supporting a TFE3-rearranged carcinoma', why: 'Correct.' },
        { text: 'Negative stain, since benign cells are blue', why: 'Blue is just the hematoxylin counterstain on negative cells.' },
        { text: 'Cytoplasmic positivity', why: 'Cytoplasm isn\'t staining.' },
        { text: 'Golgi pattern', why: 'Would be a paranuclear dot.' },
      ],
      answer: 1,
      explanation: '**Nuclear** TFE3 expression in tumor cells (transcription factor) supports the diagnosis; benign cells serve as an internal negative control.',
      omm: false,
    },
  ],
}
