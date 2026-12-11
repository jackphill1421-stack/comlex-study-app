// Source: FMM3/Histology.zip › Oral_GI_Histology_Fall_2026_October_01_9am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (81 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const wallSvg = `
<svg viewBox="0 0 680 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of a hollow GI organ from lumen outward. Mucosa: epithelium, lamina propria (loose connective tissue) and muscularis mucosae (thin smooth muscle). Submucosa: loose connective tissue with vessels, glands in esophagus and duodenum, and the submucosal (Meissner) plexus. Muscularis externa: inner circular and outer longitudinal smooth muscle with the myenteric (Auerbach) plexus between them; the stomach adds an inner oblique layer; the colon gathers its outer longitudinal layer into taeniae coli. Serosa (connective tissue covered by mesothelium) where the organ faces the peritoneal cavity, or adventitia (connective tissue only), as in the thoracic esophagus and retroperitoneal parts. Villi are folds of mucosa only; plicae circulares are folds of mucosa plus submucosa; rugae are the gastric folds.">
<style>.gw-t{fill:var(--ink);font-size:13px;font-weight:700}.gw-h{fill:var(--ink);font-size:12px;font-weight:700}.gw-v{fill:var(--ink);font-size:11px}.gw-s{fill:var(--muted);font-size:10.5px}</style>
<text class="gw-t" x="340" y="18" text-anchor="middle">The hollow-organ blueprint (lumen at top)</text>
<rect x="120" y="34" width="200" height="30" rx="2" fill="var(--fill2)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="53.0" text-anchor="middle">Epithelium</text>
<text class="gw-s" x="332" y="53.0" text-anchor="start">varies by region</text>
<rect x="120" y="66" width="200" height="28" rx="2" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="84.0" text-anchor="middle">Lamina propria</text>
<text class="gw-s" x="332" y="84.0" text-anchor="start">loose CT, immune cells, lacteals</text>
<rect x="120" y="96" width="200" height="14" rx="2" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="107.0" text-anchor="middle">Muscularis mucosae</text>
<text class="gw-s" x="332" y="107.0" text-anchor="start">thin smooth muscle; moves the mucosa</text>
<rect x="120" y="112" width="200" height="40" rx="2" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="136.0" text-anchor="middle">Submucosa</text>
<text class="gw-s" x="332" y="130.0" text-anchor="start">CT, vessels, Meissner plexus; glands only in</text>
<text class="gw-s" x="332" y="150.0" text-anchor="start">esophagus and duodenum (Brunner)</text>
<rect x="120" y="154" width="200" height="34" rx="2" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="175.0" text-anchor="middle">Inner circular muscle</text>
<text class="gw-s" x="332" y="175.0" text-anchor="start">narrows the lumen; thickened at sphincters</text>
<rect x="120" y="190" width="200" height="12" rx="2" fill="var(--fill4)" stroke="var(--line)"/>
<text class="gw-s" x="220.0" y="200.0" text-anchor="middle">Myenteric (Auerbach) plexus</text>
<text class="gw-s" x="332" y="200.0" text-anchor="start">motility; parasympathetic ganglia</text>
<rect x="120" y="204" width="200" height="30" rx="2" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="223.0" text-anchor="middle">Outer longitudinal muscle</text>
<text class="gw-s" x="332" y="223.0" text-anchor="start">shortens; taeniae coli in colon</text>
<rect x="120" y="236" width="200" height="26" rx="2" fill="var(--fill3)" stroke="var(--line)"/>
<text class="gw-h" x="220.0" y="253.0" text-anchor="middle">Serosa / adventitia</text>
<text class="gw-s" x="332" y="253.0" text-anchor="start">serosa = CT + mesothelium; adventitia = CT only</text>
<text class="gw-s" x="108" y="48" text-anchor="end">MUCOSA</text>
<text class="gw-s" x="108" y="126" text-anchor="end">SUBMUCOSA</text>
<text class="gw-s" x="108" y="168" text-anchor="end">MUSCULARIS</text>
<text class="gw-s" x="108" y="218" text-anchor="end">EXTERNA</text>
<text class="gw-s" x="108" y="250" text-anchor="end">OUTSIDE</text>
<rect x="20" y="278" width="640" height="80" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gw-v" x="32" y="296" text-anchor="start">Villi = mucosa only. Plicae circulares = mucosa + submucosa (permanent).</text>
<text class="gw-v" x="32" y="312" text-anchor="start">Gastric rugae = mucosa + submucosa (flatten when the stomach fills).</text>
<text class="gw-v" x="32" y="328" text-anchor="start">No serosa: thoracic esophagus, retroperitoneal duodenum/colon, lower rectum (adventitia).</text>
<text class="gw-s" x="32" y="344" text-anchor="start">Gallbladder: no muscularis mucosae and no submucosa. Airways: no muscularis mucosae.</text>
</svg>
`

export default {
  summary: [
    'Every hollow GI organ has the same plan: **mucosa** (epithelium + lamina propria + **muscularis mucosae**), **submucosa** (Meissner plexus), **muscularis externa** (inner circular, outer longitudinal, with the **Auerbach plexus** between them), and **serosa** (mesothelium-covered) or **adventitia** (connective tissue only; e.g., the **esophagus**).',
    '**Salivary glands:** the **parotid** is all serous (amylase); the **submandibular** is mixed, mostly serous; the **sublingual** is mostly mucous. **Striated ducts** reabsorb Na⁺ and secrete K⁺. **Myoepithelial cells** squeeze the acini.',
    '**Stomach:** **surface mucous (foveolar) cells** line every region. **Fundus/body** glands hold **parietal cells** (HCl, **intrinsic factor**) and **chief cells** (**pepsinogen**). The **cardia** and **antrum** glands are mainly mucous. **G cells (gastrin)** are in the **antrum**.',
    '**Small intestine:** **plicae** (mucosa + submucosa), **villi** (mucosa only) and **microvilli** amplify surface area. **Crypts** hold stem cells, **Paneth cells** (lysozyme, defensins) and enteroendocrine cells (I: CCK; S: secretin; K: GIP; M: motilin). **Brunner glands** (alkaline mucus, in the submucosa) mark the **duodenum**. **Peyer patches** with overlying **M cells** mark the **ileum**.',
    '**Colon:** crypts without villi, full of **goblet cells**. The outer longitudinal muscle gathers into **taeniae coli**, then becomes a complete layer again in the **rectum**. The **appendix** is a mini-colon with heavy lymphoid tissue. At the **anal canal**, columnar epithelium changes to **stratified squamous**.',
  ],
  sections: [
    {
      id: 'blueprint',
      title: 'The hollow-organ blueprint',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why two muscle layers at right angles',
          text: 'Peristalsis needs the tube to **narrow** behind a bolus and **shorten** in front of it. **Circular** muscle narrows the lumen (and thickens into **sphincters**); **longitudinal** muscle shortens the segment. The **myenteric plexus** sits between them so it can coordinate both. The **muscularis mucosae** is a separate thin muscle that **moves the mucosa itself**, so the surface can fold and empty its glands without the whole wall contracting.',
        },
        { type: 'svg', title: 'Layers of a hollow GI organ', svg: wallSvg },
        { type: 'slide', n: 6, caption: 'Classic sketch of a hollow organ: mucosa, submucosa, muscularis externa and serosa/mesentery, with the plexuses.', identify: ['Mucosa (epithelium, lamina propria, muscularis mucosae)', 'Submucosa', 'Inner circular muscle', 'Outer longitudinal muscle', 'Serosa / mesentery'] },
        {
          type: 'list',
          items: [
            '**Serosa vs adventitia:** both are the outer connective tissue. A **serosa** has a **mesothelial** (peritoneal) surface and may continue into a **mesentery**. An **adventitia** has no mesothelium; it blends with surrounding connective tissue (**thoracic esophagus**, retroperitoneal parts of the duodenum and colon, and the lower rectum).',
            '**Enteric nervous system:** the **myenteric (Auerbach) plexus** lies between the circular and longitudinal layers and controls **motility**. The **submucosal (Meissner) plexus** lies beneath the muscularis mucosae and controls **secretion and blood flow**. Both contain **parasympathetic ganglion cells**.',
            '**Interstitial cells of Cajal** in the plexuses are the **pacemakers** of the slow waves. You will not see them without special stains (**c-KIT/CD117**). They are the cell of origin of **GIST** (beyond lecture).',
          ],
        },
        { type: 'slide', n: 32, caption: 'Myenteric (Auerbach) plexus between the muscle layers: nerve fibers with parasympathetic ganglion cells.', identify: ['Ganglion cells', 'Nerve fibers', 'Inner circular muscle', 'Outer longitudinal muscle'] },
        {
          type: 'table',
          title: 'Mucosal folds: what each one contains',
          head: ['Fold', 'Layers', 'Where', 'Permanent?'],
          rows: [
            ['**Plicae circulares** (valves of Kerckring)', '**Mucosa + submucosa**', 'Duodenum (distal), jejunum (most), ileum (fewer). The lecturer also includes the colon', 'Yes'],
            ['**Rugae**', 'Mucosa + submucosa', 'Stomach (less prominent in the pylorus)', 'No: they flatten when distended'],
            ['**Villi**', '**Mucosa only** (epithelium + lamina propria core with a lacteal)', '**Small intestine only**', 'Yes'],
            ['**Microvilli**', 'Apical membrane of the enterocyte (brush border + glycocalyx)', 'Small intestine (and colon, shorter)', 'Yes'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Trichrome of small bowel: each plica (mucosa plus a submucosal core) bears a few dozen villi.', identify: ['Plica circularis', 'Submucosal core of the plica', 'Villi'] },
        {
          type: 'list',
          title: 'Sphincters of the GI tract (lecture list)',
          items: [
            '**Cricopharyngeus** (upper esophageal sphincter): **skeletal** muscle.',
            '**Gastroesophageal junction** (lower esophageal sphincter): a **functional** sphincter, not an anatomic thickening.',
            '**Pyloric sphincter**: a real **anatomic** thickening of the circular layer.',
            '**Ileocecal valve**: keeps colonic bacteria out of the small bowel.',
            '**Internal anal sphincter**: a "seriously real" thickening of the circular **smooth** muscle. The external anal sphincter is skeletal muscle (beyond lecture).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Plexus pathology',
          items: [
            '**Hirschsprung disease:** neural crest cells fail to migrate, so **both plexuses are absent** in the distal colon, which stays contracted. Diagnose by **rectal suction biopsy** (no ganglion cells in the submucosa).',
            '**Achalasia:** loss of **inhibitory (NO/VIP) myenteric neurons** in the distal esophagus, so the LES **fails to relax** ("bird’s beak"). Chagas disease (*T. cruzi*) causes a secondary form.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'oral',
      title: 'Oral mucosa, tongue and taste buds',
      nodes: [
        {
          type: 'list',
          items: [
            'The oral mucosa is **stratified squamous, mostly non-keratinizing**. The connective tissue beneath is **lamina propria**, not dermis.',
            'The **gingiva** and **hard palate** (masticatory mucosa) are **keratinized** to resist friction.',
            'The **vermilion border** of the lip differs from ordinary skin: nuclei are retained in the keratin (parakeratosis); there may be **sebaceous glands without hairs**; it is **richly vascular** (hence the red color); and **orbicularis oris** lies close beneath.',
            'The **tongue** is skeletal muscle running in **three planes**, with both **serous** (purple) and **mucous** (pale) glands embedded in it.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Location of the tongue papillae: filiform across the dorsum, fungiform scattered (more at the tip), foliate on the lateral sides, circumvallate in a V in front of the sulcus terminalis.', identify: ['Filiform', 'Fungiform', 'Foliate', 'Circumvallate', 'Sulcus terminalis'] },
        {
          type: 'table',
          title: 'Lingual papillae',
          head: ['Papilla', 'Shape / location', 'Taste buds', 'Note'],
          rows: [
            ['**Filiform**', 'Backward-pointing keratinized cones; the most numerous', '**None**', '**Mechanical** (grip and abrade food)'],
            ['**Fungiform**', 'Mushroom-shaped red dots, scattered, more at the tip', 'A few, on the top surface', 'Anterior 2/3: taste via **CN VII** (chorda tympani) (beyond lecture)'],
            ['**Foliate**', 'Leaf-like ridges on the **lateral** posterior tongue', 'Many', '**Regress with age**'],
            ['**Circumvallate**', '8–12 large papillae in a **V** in front of the sulcus terminalis, each surrounded by a moat', '**Many**, on the side walls', '**Von Ebner glands** (serous; lingual lipase) flush the moat. Taste via **CN IX** (beyond lecture)'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Filiform papillae: backward-pointing keratinized cones with no taste buds.', identify: ['Filiform papillae', 'Keratinized tips'] },
        { type: 'slide', n: 13, caption: 'Fungiform papilla: mushroom-shaped, may carry a few taste buds.', identify: ['Fungiform papilla', 'Connective tissue core'] },
        { type: 'slide', n: 15, caption: 'Circumvallate papilla with the surrounding moat. Taste buds line its walls; von Ebner serous glands empty into the moat.', identify: ['Circumvallate papilla', 'Moat (trench)', 'Taste buds on the walls', 'Von Ebner glands'] },
        { type: 'slide', n: 17, caption: 'A taste bud: gustatory cells present microvilli at the taste pore and synapse with nerve fibers. Supporting cells hold them, and basal cells replace both about every 10 days.', identify: ['Taste pore', 'Gustatory (receptor) cells', 'Supporting cells', 'Basal cells'] },
        {
          type: 'p',
          text: '**Teeth (highlights only):** **enamel** is made by **ameloblasts**; it is insensitive and built from **criss-crossing rods** that resist cracking. **Dentin** is made by **odontoblasts**; it is sensitive and built from **tubules/prisms**, each from one odontoblast. Ameloblasts derive from **ectoderm**; odontoblasts derive from **neural crest** mesenchyme (beyond lecture).',
        },
      ],
    },
    {
      id: 'salivary',
      title: 'Salivary glands',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Primary saliva is isotonic; the striated duct makes it hypotonic',
          text: 'Acini secrete an **isotonic, plasma-like** fluid. As it passes the **striated ducts**, they **reabsorb Na⁺ and Cl⁻ and secrete K⁺ and HCO₃⁻**, but water stays behind because the duct is water-tight. The "striations" are **basal membrane infoldings packed with mitochondria**, the same design as the kidney’s distal tubule. Ion pumping needs ATP. Faster flow leaves less time to reabsorb, so saliva becomes **less hypotonic at high flow** (beyond lecture).',
        },
        {
          type: 'table',
          title: 'Major salivary glands',
          head: ['Gland', 'Acini', 'Duct', 'Notes'],
          rows: [
            ['**Parotid**', '**Purely serous**', '**Stensen’s** duct (opposite the upper 2nd molar)', '**Salivary amylase**. Long intercalated and striated ducts. Fat increases with age. CN IX (via otic ganglion) parasympathetics (beyond lecture)'],
            ['**Submandibular**', '**Mixed, mostly serous**', '**Wharton’s** duct (sublingual ducts join it)', '**Serous demilunes**. Most of the resting saliva (beyond lecture). Most common site of **sialolithiasis** (beyond lecture)'],
            ['**Sublingual**', '**Mostly mucous**', 'Several small ducts / joins Wharton’s', '**Few or no intercalated or striated ducts**'],
            ['**Minor** salivary glands', 'Mostly mucous', 'Short ducts', 'Throughout the oral cavity and throat'],
          ],
        },
        { type: 'slide', n: 22, caption: 'Parotid gland: entirely serous acini (purple, granular). The ducts join to form Stensen’s duct.', identify: ['Serous acini', 'Intralobular duct', 'Adipocytes'] },
        { type: 'slide', n: 23, caption: 'Submandibular gland: mostly serous with some mucous acini, often mixed together.', identify: ['Serous acini (dark)', 'Mucous acini (pale)', 'Striated duct'] },
        { type: 'slide', n: 24, caption: 'Mixed acinus with a serous demilune: serous cells pushed to the outside of a mucous acinus. This is a formalin fixation artifact.', identify: ['Mucous cells', 'Serous demilune'] },
        { type: 'slide', n: 26, caption: 'Striated duct: eosinophilic columnar cells with basal striations (infoldings with many mitochondria). This is the site of Na⁺ reabsorption and K⁺ secretion.', identify: ['Striated duct', 'Basal striations', 'Central round nuclei'] },
        { type: 'slide', n: 27, caption: 'Sublingual gland: mostly pale mucous acini with few serous units and few intercalated or striated ducts.', identify: ['Mucous acini', 'Flattened basal nuclei'] },
        {
          type: 'list',
          items: [
            '**Serous cells:** pyramidal, **basophilic** base (RER), round nuclei, apical zymogen granules → protein (amylase, and **haptocorrin** for B12).',
            '**Mucous cells:** pale, foamy cytoplasm, **flattened nuclei pushed to the base** → mucin.',
            '**Intercalated ducts** begin inside serous acini (low cuboidal).',
            '**Myoepithelial cells** (contractile epithelial cells between the acinar cells and the basement membrane) squeeze the product out. This pattern recurs in sweat, mammary and lacrimal glands.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Serous demilunes are an artifact',
          text: 'The lecturer is right that serous demilunes are a **fixation artifact**. With rapid freezing, the serous cells sit in line with the mucous cells. Boards and lab practicals still use the term, so recognize it.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Salivary gland clinical links',
          items: [
            '**Pleomorphic adenoma**: the most common salivary tumor, usually in the **parotid**. It is a mix of epithelium, myoepithelial cells and chondromyxoid stroma, and it recurs if enucleated.',
            '**Warthin tumor**: parotid, smokers, cystic with lymphoid stroma.',
            '**Mumps** parotitis; **Sjögren syndrome** (lymphocytic destruction, dry mouth).',
            'The smaller the gland, the more likely a tumor is malignant (parotid least, minor glands most).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'esophagus',
      title: 'Esophagus',
      nodes: [
        {
          type: 'list',
          items: [
            'Epithelium: **non-keratinized stratified squamous**, which resists abrasion.',
            'All the usual layers are present **except the serosa**. The esophagus is held by **adventitia** that blends with the mediastinal connective tissue. Only the short intra-abdominal segment has a serosa (beyond lecture).',
            '**Esophageal glands proper** sit in the **submucosa**. A few **mucous glands** near the GE junction protect against acid. (Cardiac-type glands in the lamina propria are beyond lecture.)',
          ],
        },
        { type: 'slide', n: 42, caption: 'Esophagus: non-keratinized stratified squamous epithelium, lamina propria, muscularis mucosae, submucosa, muscularis externa and adventitia (no serosa).', identify: ['Stratified squamous epithelium', 'Muscularis mucosae', 'Submucosa', 'Muscularis externa', 'Adventitia'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'The "thirds" rule vs the lecturer',
          text: 'Slide 43 argues the skeletal muscle is really just the **cricopharyngeus and its extensions**, roughly an inch each for the "upper" and "middle" parts, with the rest smooth muscle. Anatomic studies do show the transition zone sits in the upper part of the esophagus. For **COMLEX/USMLE**, though, answer with the textbook rule: **upper third skeletal, middle third mixed, lower third smooth**. That is why **dermatomyositis/polymyositis** cause **upper** dysphagia, and **scleroderma** affects the **lower** (smooth muscle) esophagus.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Barrett esophagus',
          text: 'Chronic acid reflux replaces the squamous epithelium of the distal esophagus with **intestinal-type columnar epithelium with goblet cells** (metaplasia). This raises the risk of **adenocarcinoma**. Squamous cell carcinoma, by contrast, favors the upper/middle esophagus (alcohol, tobacco).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'stomach',
      title: 'Stomach',
      nodes: [
        {
          type: 'list',
          items: [
            'Regions: **cardia** (around the entry), **fundus** (above and lateral to it), **body** (the rest; same histology as the fundus and also called "fundic"), and **pylorus** (antrum + canal).',
            'The muscularis externa adds an **inner oblique** layer for churning (inner oblique, middle circular, outer longitudinal).',
            'The mucosa is dotted with **gastric pits** (foveolae), the entryways to the glands. **Rugae** flatten when the stomach is full.',
            '**Surface mucous (foveolar) cells** line the surface and pits in **every region**. They secrete a thick, **alkaline**, bicarbonate-rich mucus gel.',
          ],
        },
        {
          type: 'table',
          title: 'Cells of the fundic (oxyntic) gland',
          head: ['Cell', 'Position', 'Look', 'Product'],
          rows: [
            ['**Surface mucous (foveolar)**', 'Surface and pits', 'Tall columnar, apical mucin cup', 'Insoluble **alkaline mucus**'],
            ['**Mucous neck cell**', 'Gland neck', 'Slender, shorter, among parietal cells', '**More soluble, less alkaline** mucus. Also **stem cells** in the isthmus/neck (beyond lecture: the location)'],
            ['**Parietal (oxyntic) cell**', 'Upper half of the gland', 'Large, round, **eosinophilic** ("fried egg"), many mitochondria, **intracellular canaliculi**', '**HCl** (H⁺/K⁺-ATPase) and **intrinsic factor**'],
            ['**Chief (zymogenic) cell**', '**Base** of the gland', '**Basophilic** (RER), apical granules', '**Pepsinogen** (→ pepsin in acid) and gastric lipase (beyond lecture)'],
            ['**Enteroendocrine**', 'Deep in the gland', 'Pale, basal granules; needs special stains', 'In fundic glands mainly **ECL cells (histamine)** and **D cells (somatostatin)** (beyond lecture)'],
          ],
        },
        { type: 'slide', n: 49, caption: 'Fundic mucosa: surface mucous cells line the pits; below the neck, the fundic glands contain mucous neck, parietal and chief cells.', identify: ['Gastric pit', 'Surface mucous cells', 'Mucous neck cells', 'Parietal cells', 'Chief cells'] },
        { type: 'slide', n: 52, caption: 'Base of fundic glands: purple-staining chief cells secrete pepsinogen, which becomes pepsin in acid.', identify: ['Chief cells (basophilic)', 'Parietal cells (eosinophilic)'] },
        { type: 'slide', n: 54, caption: 'Parietal cells (pink, round, central nucleus) and chief cells (purple, basal) side by side.', identify: ['Parietal cells', 'Chief cells'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Where the G cells really are',
          text: 'Slide 55 places gastrin-producing **G cells** "deep in the gastric glands" in a section that otherwise discusses fundic glands. For the boards, **G cells are in the antrum (pyloric glands)** and the duodenum. The enteroendocrine cells of the **fundus/body** are mainly **ECL cells (histamine)** and **D cells (somatostatin)**. This matters clinically: **antrectomy** removes the gastrin source, and **atrophic (autoimmune) gastritis** of the body destroys parietal cells while sparing antral G cells, so **gastrin rises**.',
        },
        {
          type: 'table',
          title: 'Gastric regions compared',
          head: ['Region', 'Pits', 'Glands', 'Parietal / chief'],
          rows: [
            ['**Cardia**', 'Shallow', 'Branched, **mucous** glands distinct from surface cells', '**None** (protects the esophagus)'],
            ['**Fundus / body**', 'Short (about ¼ of mucosa)', 'Long straight **fundic** glands', '**Abundant**'],
            ['**Antrum (pylorus)**', '**Deep** (about ½ of mucosa)', 'Coiled, branched **mucous** glands; **G cells**', '**Few** parietal, usually **no chief** cells'],
          ],
        },
        { type: 'slide', n: 56, caption: 'Gastric cardia: shallow pits over branched mucous glands with no chief or parietal cells.', identify: ['Shallow pits', 'Cardiac mucous glands'] },
        { type: 'slide', n: 57, caption: 'Gastric antrum: deep pits branching into long, tortuous mucous glands, with few parietal cells and usually no chief cells.', identify: ['Deep gastric pits', 'Coiled pyloric glands'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Gastric cells in disease',
          items: [
            '**Autoimmune gastritis (body/fundus):** antibodies to **parietal cells / H⁺-K⁺-ATPase** and **intrinsic factor** → achlorhydria, **pernicious anemia** (B12), **high gastrin**, ECL hyperplasia (carcinoid risk).',
            '***H. pylori*** gastritis starts in the **antrum** → peptic ulcer disease, MALT lymphoma, adenocarcinoma.',
            '**Zollinger–Ellison:** a **gastrinoma** (pancreas/duodenum) → parietal cell hyperplasia, thick rugae, multiple and jejunal ulcers.',
            '**PPIs** block the H⁺/K⁺-ATPase in the parietal cell canaliculi.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'small-intestine',
      title: 'Small intestine',
      nodes: [
        {
          type: 'list',
          items: [
            '**Villi** are finger-like projections of mucosa only, lined by **enterocytes** (simple columnar, with a **brush border** of microvilli and **glycocalyx**) and **goblet cells**. They give the mucosa its velvety look.',
            'Each villus has a central lymphatic capillary, the **lacteal**, which carries absorbed fat (chylomicrons).',
            'Surface area is amplified three times: **plicae × villi × microvilli**.',
            'Between the villi are the tubular glands, the **crypts of Lieberkühn**, which contain **stem cells**, **Paneth cells** and enteroendocrine cells.',
            'The **lamina propria** is packed with immune cells (lymphocytes, plasma cells making **IgA**, eosinophils, macrophages).',
          ],
        },
        { type: 'slide', n: 58, caption: 'Duodenum: villi on the surface, crypts between their bases, and Brunner glands in the submucosa.', identify: ['Villi', 'Crypts of Lieberkühn', 'Muscularis mucosae', 'Brunner glands (submucosa)'] },
        { type: 'slide', n: 60, caption: 'Brunner glands: pale mucous glands in the duodenal submucosa that secrete alkaline mucus to neutralize gastric acid.', identify: ['Brunner glands', 'Submucosa', 'Muscularis mucosae'] },
        { type: 'slide', n: 62, caption: 'Goblet cells distended with mucin among the absorptive enterocytes.', identify: ['Goblet cells', 'Enterocytes', 'Brush border'] },
        { type: 'slide', n: 66, caption: 'The central lacteal running down a villus core.', identify: ['Lacteal', 'Villus core (lamina propria)', 'Enterocytes'] },
        { type: 'slide', n: 68, caption: 'Crypt base: Paneth cells with bright eosinophilic apical granules (lysozyme). Enteroendocrine cells produce gut hormones.', identify: ['Paneth cells', 'APUD (enteroendocrine) cell', 'Mitotic figures (stem/transit cells)', 'Muscularis mucosae'] },
        {
          type: 'table',
          title: 'Crypt and villus cells',
          head: ['Cell', 'Where', 'Function'],
          rows: [
            ['**Enterocyte**', 'Villus surface', 'Absorption; brush-border enzymes (disaccharidases, **enterokinase** in the duodenum)'],
            ['**Goblet cell**', 'Throughout; **increases distally**', 'Mucin'],
            ['**Paneth cell**', '**Crypt base** (small intestine; appendix)', '**Lysozyme, α-defensins**: antimicrobial; supports the stem cell niche'],
            ['**Stem cell** (LGR5⁺, beyond lecture)', 'Crypt base', 'Replaces the epithelium every **3–5 days** (beyond lecture)'],
            ['**Enteroendocrine (APUD / enterochromaffin family)**', 'Crypts', 'Duodenum and jejunum: **CCK** (I cells), **secretin** (S), **GIP** (K), **motilin** (M); serotonin (**EC** cells, throughout)'],
            ['**M (microfold) cell**', 'Over Peyer patches (dome epithelium)', 'Transcytoses luminal **antigens** to underlying lymphocytes and dendritic cells'],
          ],
        },
        {
          type: 'table',
          title: 'Telling the segments apart',
          head: ['Segment', 'Villi', 'Distinguishing feature'],
          rows: [
            ['**Duodenum**', 'Broad, leaf-like', '**Brunner glands** in the submucosa'],
            ['**Jejunum**', 'Tall, finger-like', 'Tallest plicae, no Brunner glands, few Peyer patches'],
            ['**Ileum**', 'Shorter', '**Peyer patches**, more **goblet cells**'],
          ],
          caption: 'From proximal to distal: villi get shorter, goblet cells more numerous, and lymphoid tissue more abundant.',
        },
        { type: 'slide', n: 71, caption: 'Peyer patches: lymphoid nodules (with germinal centers) in the mucosa and submucosa of the ileum.', identify: ['Lymphoid follicles', 'Germinal center', 'Dome epithelium'] },
        { type: 'slide', n: 72, caption: 'M (microfold) cells in the epithelium over gut-associated lymphoid tissue wrap around immune cells and sample antigens.', identify: ['M cell', 'Intraepithelial lymphocytes', 'Dome epithelium'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'GALT does not make human B cells',
          text: 'Slide 71 says gut lymphoid tissue may have "a special role in the development of B cells before birth". That idea comes from the bird **bursa of Fabricius**, and from **sheep and rabbits**, which do use ileal Peyer patches or the appendix to diversify B cells. **In humans, B cells develop in the bone marrow.** Peyer patches are **secondary** lymphoid organs where mature B cells are activated and switch to **IgA**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Small-bowel histology on exams',
          items: [
            '**Celiac disease:** **villous atrophy, crypt hyperplasia, intraepithelial lymphocytes**; worst in the **distal duodenum/proximal jejunum** (biopsy site). Anti-tTG IgA.',
            '**Whipple disease:** foamy **PAS⁺ macrophages** in the lamina propria.',
            '**Abetalipoproteinemia:** enterocytes stuffed with lipid (no apoB-48 to make chylomicrons).',
            '**Peyer patch hyperplasia** is a lead point for **intussusception**; *Salmonella typhi* invades via M cells.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'colon',
      title: 'Colon, appendix and anal canal',
      nodes: [
        {
          type: 'list',
          items: [
            'The colon has **no villi**. Straight tubular **crypts** are lined mostly by **goblet cells**, whose mucus keeps the stool moving. Absorptive cells (colonocytes) reclaim water and Na⁺.',
            'Most of the colon has a **serosa** (the ascending/descending colon is retroperitoneal posteriorly).',
            'The outer longitudinal muscle is gathered into **three taeniae coli**. These ribbons pucker the wall into **haustra**. At the **rectum** the longitudinal layer becomes complete again.',
            'The **appendix** is a **miniature colon** with abundant **lymphoid tissue** in the mucosa and submucosa.',
            'At the **anal canal** the columnar colonic mucosa gives way to **stratified squamous** epithelium. There may be a short **stratified cuboidal transitional zone** between them.',
          ],
        },
        { type: 'slide', n: 73, caption: 'Colonic mucosa: straight tubular crypts lined mostly by goblet cells, with no villi.', identify: ['Crypts of Lieberkühn', 'Goblet cells', 'Lamina propria', 'Muscularis mucosae'] },
        { type: 'slide', n: 75, caption: 'Taenia coli: the outer longitudinal muscle gathered into ribbons rather than a complete layer.', identify: ['Taenia coli', 'Inner circular muscle', 'Serosa'] },
        { type: 'slide', n: 76, caption: 'Appendix: a miniature colon with a ring of lymphoid follicles in the mucosa and submucosa.', identify: ['Lymphoid follicles', 'Crypts', 'Lumen', 'Muscularis externa'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Anorectal clinical links',
          items: [
            'The **pectinate (dentate) line** divides **endoderm** (above: columnar, visceral pain-insensitive, portal venous drainage, **internal hemorrhoids are painless**, adenocarcinoma) from **ectoderm** (below: squamous, somatic pain from the inferior rectal nerve, systemic drainage, **external hemorrhoids are painful**, squamous cell carcinoma).',
            '**Diverticula** form where vasa recta pierce the circular muscle **between the taeniae**. True diverticula include all layers; colonic ones are false (mucosa + submucosa).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'b12',
      title: 'Vitamin B12 absorption: three binding proteins',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Haptocorrin** (transcobalamin I, R-binder; the slide also calls it "cobalophilin") is made by **salivary serous cells**. It protects B12 from acid as it passes through the stomach.',
            '**Pancreatic proteases** in the duodenum digest haptocorrin and free the B12 (beyond lecture).',
            '**Intrinsic factor** from **gastric parietal cells** binds the freed B12 in the duodenum.',
            '**Cubilin** (the slide spells it "cubulin") is a receptor on **terminal ileum** enterocytes. It takes up the B12–IF complex.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Each step is a B12 deficiency question',
          text: '**Pernicious anemia** (no IF), **gastrectomy/gastric bypass** (no parietal cells), **chronic pancreatitis** (B12 not freed from haptocorrin), **ileal resection or Crohn disease** (no cubilin), ***Diphyllobothrium latum*** or bacterial overgrowth (competition), and **metformin/PPIs**. All cause **megaloblastic anemia** with **high methylmalonic acid and homocysteine** and can cause **subacute combined degeneration**.',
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
          title: 'GI viscerosomatic levels (beyond lecture)',
          items: [
            '**Esophagus:** T2–T8 (your OPP lecture chart: T3–T6). **Upper GI — stomach, duodenum, liver, gallbladder, pancreas, spleen:** T5–T9 (celiac ganglion; stomach often **left**, liver/gallbladder **right**). **Middle GI — small intestine, appendix, cecum, ascending and proximal transverse colon:** T10–T11 (superior mesenteric ganglion; appendix/cecum **right**). **Lower GI — distal transverse, descending and sigmoid colon, rectum:** T12–L2 (inferior mesenteric ganglion; **left**).',
            'Parasympathetics: **vagus** to the transverse colon (address OA/C1–C2); **pelvic splanchnics S2–S4** from the splenic flexure down (sacral techniques).',
            'Collateral ganglion inhibition (celiac, superior and inferior mesenteric), rib raising, and **mesenteric lifts** support motility, e.g., postoperative ileus. Avoid them in suspected acute abdomen.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Villi differ from plicae circulares in that villi contain:',
      choices: [
        { text: 'Mucosa and submucosa', why: 'That describes plicae (and rugae).' },
        { text: 'Mucosa only', why: 'Correct. A villus is epithelium over a lamina propria core with a lacteal.' },
        { text: 'All layers of the wall', why: 'That would be a true diverticulum.' },
        { text: 'Submucosa only', why: 'Not possible; the epithelium covers every fold.' },
        { text: 'Mucosa, submucosa and muscularis externa', why: 'No physiologic fold involves the muscularis externa.' },
      ],
      answer: 1,
      explanation: 'Villi = mucosa only. Plicae and rugae = mucosa + submucosa.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The submucosal glands that secrete alkaline mucus and identify the duodenum are:',
      choices: [
        { text: 'Crypts of Lieberkühn', why: 'These are mucosal glands throughout the intestine.' },
        { text: 'Brunner glands', why: 'Correct. They neutralize acid entering from the stomach.' },
        { text: 'Von Ebner glands', why: 'Serous glands of the circumvallate papillae.' },
        { text: 'Esophageal glands proper', why: 'Submucosal, but in the esophagus.' },
        { text: 'Paneth cells', why: 'Cells at the crypt base, not submucosal glands.' },
      ],
      answer: 1,
      explanation: 'Brunner glands in the submucosa = duodenum.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which lingual papillae lack taste buds?',
      choices: [
        { text: 'Filiform', why: 'Correct. They are mechanical cones only.' },
        { text: 'Fungiform', why: 'May have a few.' },
        { text: 'Foliate', why: 'Many, on the lateral tongue.' },
        { text: 'Circumvallate', why: 'Many, on the side walls of the moat.' },
        { text: 'None; all papillae carry taste buds', why: 'Filiform papillae have none.' },
      ],
      answer: 0,
      explanation: 'Filiform = most numerous and taste-free.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A salivary gland section shows only serous acini, long striated ducts and scattered adipocytes, with no islets. The gland is the:',
      choices: [
        { text: 'Sublingual gland', why: 'Mostly mucous with few striated ducts.' },
        { text: 'Submandibular gland', why: 'Mixed, with mucous acini and demilunes.' },
        { text: 'Parotid gland', why: 'Correct. Purely serous, with prominent ducts and fat.' },
        { text: 'Exocrine pancreas', why: 'Has centroacinar cells and islets, and lacks striated ducts.' },
        { text: 'Von Ebner gland', why: 'Small serous glands inside the tongue muscle.' },
      ],
      answer: 2,
      explanation: 'All serous + striated ducts + no islets = parotid.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The striated appearance of striated duct cells is produced by:',
      choices: [
        { text: 'Basal plasma membrane infoldings packed with mitochondria', why: 'Correct. The energy supports Na⁺ reabsorption and K⁺ secretion.' },
        { text: 'Apical microvilli', why: 'Those give a brush border, not basal striations.' },
        { text: 'Myofilaments', why: 'Those are in myoepithelial cells.' },
        { text: 'Keratin filaments', why: 'Not the source.' },
        { text: 'Zymogen granules', why: 'Those are apical secretory granules in acinar cells.' },
      ],
      answer: 0,
      explanation: 'Basal infoldings + mitochondria = active ion transport (same as the kidney’s DCT).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The esophagus differs from most of the abdominal GI tract because its outer layer is:',
      choices: [
        { text: 'A serosa with mesothelium', why: 'The thoracic esophagus lacks mesothelium.' },
        { text: 'An adventitia blending with mediastinal connective tissue', why: 'Correct.' },
        { text: 'Absent', why: 'There is always connective tissue outside the muscle.' },
        { text: 'A mesentery', why: 'The esophagus has no mesentery.' },
        { text: 'A layer of taeniae', why: 'Taeniae are colonic longitudinal muscle bands.' },
      ],
      answer: 1,
      explanation: 'No serosa in the esophagus. This is one reason esophageal cancer spreads readily (beyond lecture).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Large, round, eosinophilic cells in the upper half of fundic glands, with intracellular canaliculi, secrete:',
      choices: [
        { text: 'Pepsinogen', why: 'Chief cells (basophilic, at the base).' },
        { text: 'HCl and intrinsic factor', why: 'Correct. These are parietal (oxyntic) cells.' },
        { text: 'Gastrin', why: 'G cells (antrum).' },
        { text: 'Alkaline insoluble mucus', why: 'Surface mucous cells.' },
        { text: 'Histamine', why: 'ECL cells.' },
      ],
      answer: 1,
      explanation: 'Parietal cell = acid + IF; the canaliculi carry the H⁺/K⁺-ATPase.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which gastric region lacks both parietal and chief cells?',
      choices: [
        { text: 'Fundus', why: 'Abundant both.' },
        { text: 'Body', why: 'Same histology as the fundus.' },
        { text: 'Cardia', why: 'Correct. Mucous glands only, which protects the esophagus.' },
        { text: 'Antrum', why: 'Has a few parietal cells (usually no chief cells).' },
        { text: 'All regions contain both', why: 'False.' },
      ],
      answer: 2,
      explanation: 'Cardia: no parietal or chief cells. Antrum: a few parietal cells and G cells.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Cells at the base of small-intestinal crypts with large eosinophilic apical granules secrete:',
      choices: [
        { text: 'Lysozyme and defensins', why: 'Correct. These are Paneth cells.' },
        { text: 'Secretin', why: 'S cells (enteroendocrine), which lack bright apical granules.' },
        { text: 'Mucin', why: 'Goblet cells are pale.' },
        { text: 'Pepsinogen', why: 'Gastric chief cells.' },
        { text: 'IgA', why: 'Made by plasma cells in the lamina propria.' },
      ],
      answer: 0,
      explanation: 'Paneth cells = antimicrobial; they also support the stem cell niche.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The myenteric (Auerbach) plexus lies:',
      choices: [
        { text: 'In the lamina propria', why: 'No; it sits deeper.' },
        { text: 'Beneath the muscularis mucosae in the submucosa', why: 'That is the Meissner plexus.' },
        { text: 'Between the inner circular and outer longitudinal muscle layers', why: 'Correct. It controls motility.' },
        { text: 'In the serosa', why: 'No.' },
        { text: 'Within the epithelium', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Myenteric = motility, between the muscle layers. Meissner = secretion, in the submucosa.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The gross feature that distinguishes the colon’s muscularis externa is:',
      choices: [
        { text: 'An inner oblique layer', why: 'That is the stomach.' },
        { text: 'Skeletal muscle in the outer layer', why: 'The upper esophagus and external anal sphincter.' },
        { text: 'Outer longitudinal muscle gathered into three taeniae coli', why: 'Correct.' },
        { text: 'Absence of the inner circular layer', why: 'The circular layer is complete.' },
        { text: 'Crisscrossing bundles without layers', why: 'That is the gallbladder.' },
      ],
      answer: 2,
      explanation: 'Taeniae coli create the haustra; the longitudinal layer is complete again in the rectum.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which protein that protects vitamin B12 from gastric acid is made by salivary serous cells?',
      choices: [
        { text: 'Intrinsic factor', why: 'Made by parietal cells; it binds B12 in the duodenum.' },
        { text: 'Haptocorrin (R-binder)', why: 'Correct.' },
        { text: 'Cubilin', why: 'The ileal receptor for the B12–IF complex.' },
        { text: 'Transcobalamin II', why: 'Carries B12 in plasma after absorption.' },
        { text: 'Lactoferrin', why: 'An iron-binding antimicrobial protein.' },
      ],
      answer: 1,
      explanation: 'Haptocorrin (saliva) → freed by pancreatic proteases → IF (parietal) → cubilin (terminal ileum).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 62-year-old woman has fatigue, glossitis and paresthesias of the feet. Hb is 8.9 g/dL, MCV 118 fL. She has anti-intrinsic-factor antibodies. Gastric biopsy of the body would show loss of which cells, and what happens to serum gastrin?',
      choices: [
        { text: 'Chief cells; gastrin falls', why: 'Chief cells are lost too, but the key target is the parietal cell. Gastrin rises.' },
        { text: 'Parietal cells; gastrin rises', why: 'Correct. Achlorhydria removes the acid brake on the spared antral G cells.' },
        { text: 'G cells; gastrin falls', why: 'The antrum is spared in autoimmune gastritis.' },
        { text: 'Surface mucous cells; gastrin is unchanged', why: 'Not the target.' },
        { text: 'Paneth cells; gastrin rises', why: 'Paneth cells are intestinal.' },
      ],
      answer: 1,
      explanation: 'Autoimmune metaplastic atrophic gastritis: body/fundus parietal cell loss, high gastrin, ECL hyperplasia and pernicious anemia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 3-day-old boy has not passed meconium and has a distended abdomen. Rectal suction biopsy shows no ganglion cells in the submucosa. What is the underlying defect?',
      choices: [
        { text: 'Failure of neural crest cells to migrate to the distal colon', why: 'Correct. Hirschsprung disease: an aganglionic segment that cannot relax.' },
        { text: 'Absence of interstitial cells of Cajal', why: 'Cajal cells pace slow waves, but the defining finding here is absent ganglion cells.' },
        { text: 'Loss of inhibitory myenteric neurons in the esophagus', why: 'That is achalasia.' },
        { text: 'CFTR mutation causing inspissated meconium', why: 'Meconium ileus (CF) has normal ganglion cells.' },
        { text: 'Hypertrophy of the pyloric sphincter', why: 'Pyloric stenosis presents at 2–6 weeks with nonbilious vomiting.' },
      ],
      answer: 0,
      explanation: 'Hirschsprung disease: both plexuses absent in the distal segment; associated with RET mutations and Down syndrome.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 28-year-old woman has bloating, iron-deficiency anemia and an itchy vesicular rash on her elbows. A distal duodenal biopsy shows flattened villi, elongated crypts and increased intraepithelial lymphocytes. Which part of the normal mucosal architecture has been lost?',
      choices: [
        { text: 'The submucosal Brunner glands', why: 'Brunner glands are not the target.' },
        { text: 'Mucosal-only projections that greatly increase absorptive surface', why: 'Correct. Villous atrophy in celiac disease cuts the surface area.' },
        { text: 'Permanent folds of mucosa and submucosa', why: 'Plicae are largely preserved.' },
        { text: 'The taeniae coli', why: 'Colonic.' },
        { text: 'The muscularis mucosae', why: 'Not the primary change.' },
      ],
      answer: 1,
      explanation: 'Celiac disease: villous atrophy + crypt hyperplasia + IELs; dermatitis herpetiformis on extensor surfaces.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 55-year-old man has had heartburn for 15 years. Endoscopy shows salmon-colored mucosa extending 4 cm above the GE junction. Biopsy most likely shows:',
      choices: [
        { text: 'Keratinized stratified squamous epithelium', why: 'Hyperkeratosis is not the response to acid.' },
        { text: 'Columnar epithelium with goblet cells replacing squamous epithelium', why: 'Correct. Barrett (intestinal) metaplasia.' },
        { text: 'Gastric fundic glands with parietal cells', why: 'Gastric-type metaplasia alone does not define Barrett in US criteria.' },
        { text: 'Loss of the myenteric plexus', why: 'That is achalasia.' },
        { text: 'Brunner gland hyperplasia', why: 'Duodenal.' },
      ],
      answer: 1,
      explanation: 'Barrett = intestinal metaplasia (goblet cells) → adenocarcinoma risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 48-year-old woman has a painless, slowly enlarging mass at the angle of the jaw for 3 years. Excision shows epithelial and myoepithelial cells within chondromyxoid stroma. The gland involved normally has which structure?',
      choices: [
        { text: 'Purely serous acini secreting amylase', why: 'Correct. Pleomorphic adenoma most often arises in the parotid.' },
        { text: 'Predominantly mucous acini', why: 'That is the sublingual gland.' },
        { text: 'Centroacinar cells and islets', why: 'That is the pancreas.' },
        { text: 'Crypts with Paneth cells', why: 'That is the small intestine.' },
        { text: 'Seromucous glands under respiratory epithelium', why: 'That is the trachea.' },
      ],
      answer: 0,
      explanation: 'Parotid = serous. Pleomorphic adenoma: the most common salivary tumor; it recurs if enucleated; facial nerve at risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 40-year-old man had 100 cm of terminal ileum resected for Crohn disease. Two years later he has a macrocytic anemia. Loss of which structure best explains this?',
      choices: [
        { text: 'Parietal cells', why: 'The stomach is intact.' },
        { text: 'Cubilin receptors on ileal enterocytes', why: 'Correct. The B12–IF complex is absorbed only in the terminal ileum.' },
        { text: 'Salivary haptocorrin', why: 'The salivary glands are intact.' },
        { text: 'Brunner glands', why: 'Duodenal; not involved in B12 absorption.' },
        { text: 'Duodenal iron transporters (DMT1)', why: 'Iron deficiency causes microcytosis.' },
      ],
      answer: 1,
      explanation: 'Terminal ileum loss → B12 deficiency (and bile salt malabsorption → fat malabsorption, gallstones, oxalate stones).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 62-year-old woman with systemic sclerosis has dysphagia to both solids and liquids and severe reflux. Manometry shows absent peristalsis in the distal esophagus with a weak LES. Why is the distal esophagus affected?',
      choices: [
        { text: 'It is lined by keratinized epithelium', why: 'The esophagus is non-keratinized.' },
        { text: 'Its muscularis externa is smooth muscle, which is replaced by fibrosis', why: 'Correct. Scleroderma targets smooth muscle; myositis targets the skeletal upper third.' },
        { text: 'It lacks a submucosa', why: 'The esophagus has a submucosa with glands.' },
        { text: 'It contains Brunner glands', why: 'Duodenal.' },
        { text: 'Its myenteric neurons are absent from birth', why: 'That describes Hirschsprung disease in the colon.' },
      ],
      answer: 1,
      explanation: 'Use the textbook thirds rule on exams: upper skeletal, middle mixed, lower smooth.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 70-year-old man is 3 days post-hemicolectomy with distension and absent bowel sounds; obstruction is excluded. The team requests OMT. Which approach targets the sympathetic outflow inhibiting the small intestine and right colon?',
      choices: [
        { text: 'Rib raising at T10–L2 on the left only', why: 'Left T12–L2 covers the left colon. The small bowel and right colon are higher (T8–T11).' },
        { text: 'Rib raising/paraspinal inhibition at about T8–T11 with superior mesenteric ganglion release', why: 'Correct. This normalizes sympathetic tone to the midgut.' },
        { text: 'Suboccipital release only', why: 'Addresses vagal (parasympathetic) tone, not the sympathetic target asked.' },
        { text: 'Sacral rocking only', why: 'Pelvic splanchnics serve the distal colon.' },
        { text: 'High-velocity thrust to C3–C5', why: 'Phrenic levels; not indicated for ileus.' },
      ],
      answer: 1,
      explanation: 'Postop ileus is driven by sympathetic hyperactivity. Midgut: T8–T11, superior mesenteric ganglion. Rib raising has evidence for shortening postoperative ileus.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
