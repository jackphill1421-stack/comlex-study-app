// Source: FMM4/Physiology_export (1).zip › PHY#44 - Digestion and absorption - Fall 2026.pptx — Fruzsina K. Johnson, M.D. (53 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ntSvg = `<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enterocyte nutrient absorption. Apical (brush border) side: SGLT1 cotransports 2 Na+ with glucose or galactose (secondary active); GLUT5 carries fructose by facilitated diffusion; PepT1 cotransports H+ with di- and tripeptides; Na+-coupled carriers take up free amino acids by class; micelles deliver fatty acids, monoglycerides and cholesterol (NPC1L1, blocked by ezetimibe). Inside the cell, cytoplasmic peptidases split di- and tripeptides to amino acids, and fatty acids and monoglycerides are re-esterified into triglycerides and packaged with apoB-48 into chylomicrons. Basolateral side: GLUT2 releases glucose, galactose and fructose; amino acid carriers release amino acids into portal blood; Na+/K+-ATPase keeps intracellular Na+ low and powers SGLT1; chylomicrons are exocytosed into lacteals (lymph). Bottom: sites of absorption. Duodenum: iron (Fe2+ via DMT1 after Dcytb reduction; heme), calcium (vitamin D–dependent). Jejunum: most sugars, amino acids, fats, folate, water-soluble vitamins. Ileum: vitamin B12–intrinsic factor complex and conjugated bile salts (ASBT). Colon: water, Na+ (ENaC, aldosterone), short-chain fatty acids, K+ secretion.">
<style>.nt-t{fill:var(--ink);font-size:13px;font-weight:700}.nt-h{fill:var(--ink);font-size:10.5px;font-weight:700}.nt-v{fill:var(--ink);font-size:10px}.nt-s{fill:var(--muted);font-size:9.5px}</style>
<defs><marker id="nt-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="nt-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="nt-t" x="340" y="18" text-anchor="middle">Enterocyte: one apical door per nutrient, then out to blood or lymph</text>
<text class="nt-s" x="20" y="44" text-anchor="start">LUMEN</text>
<text class="nt-s" x="20" y="302" text-anchor="start">BLOOD / LYMPH</text>
<rect x="90" y="92" width="520" height="170" rx="14" fill="var(--fill2)" stroke="var(--c2)" stroke-width="1.5"/>
<rect x="116" y="82" width="48" height="20" rx="5" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.7"/>
<text class="nt-h" x="140" y="96" text-anchor="middle">SGLT1</text>
<text class="nt-v" x="140" y="50" text-anchor="middle">2Na⁺ + glucose,</text>
<text class="nt-v" x="140" y="63" text-anchor="middle">galactose</text>
<line x1="140" y1="68" x2="140" y2="79" stroke="var(--c3)" stroke-width="1.5" marker-end="url(#nt-ar)"/>
<rect x="216" y="82" width="48" height="20" rx="5" fill="var(--paper)" stroke="var(--c5)" stroke-width="1.7"/>
<text class="nt-h" x="240" y="96" text-anchor="middle">GLUT5</text>
<text class="nt-v" x="240" y="50" text-anchor="middle">fructose</text>
<text class="nt-v" x="240" y="63" text-anchor="middle">(facilitated)</text>
<line x1="240" y1="68" x2="240" y2="79" stroke="var(--c5)" stroke-width="1.5" marker-end="url(#nt-ar)"/>
<rect x="316" y="82" width="48" height="20" rx="5" fill="var(--paper)" stroke="var(--c4)" stroke-width="1.7"/>
<text class="nt-h" x="340" y="96" text-anchor="middle">PepT1</text>
<text class="nt-v" x="340" y="50" text-anchor="middle">H⁺ + di-/tri-</text>
<text class="nt-v" x="340" y="63" text-anchor="middle">peptides</text>
<line x1="340" y1="68" x2="340" y2="79" stroke="var(--c4)" stroke-width="1.5" marker-end="url(#nt-ar)"/>
<rect x="416" y="82" width="48" height="20" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.7"/>
<text class="nt-h" x="440" y="96" text-anchor="middle">Na⁺-AA</text>
<text class="nt-v" x="440" y="50" text-anchor="middle">amino acids</text>
<text class="nt-v" x="440" y="63" text-anchor="middle">(by class)</text>
<line x1="440" y1="68" x2="440" y2="79" stroke="var(--c2)" stroke-width="1.5" marker-end="url(#nt-ar)"/>
<rect x="521" y="82" width="48" height="20" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.7"/>
<text class="nt-h" x="545" y="96" text-anchor="middle">NPC1L1</text>
<text class="nt-v" x="545" y="50" text-anchor="middle">micelle: FA, MG,</text>
<text class="nt-v" x="545" y="63" text-anchor="middle">cholesterol</text>
<line x1="545" y1="68" x2="545" y2="79" stroke="var(--c1)" stroke-width="1.5" marker-end="url(#nt-ar)"/>
<text class="nt-s" x="545" y="120" text-anchor="middle" style="fill:var(--c1)">ezetimibe ⊣</text>
<rect x="105.0" y="252" width="70" height="20" rx="5" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.7"/>
<text class="nt-h" x="140" y="266" text-anchor="middle">GLUT2</text>
<text class="nt-v" x="140" y="292" text-anchor="middle">glucose, galactose,</text>
<text class="nt-s" x="140" y="305" text-anchor="middle">fructose → portal</text>
<rect x="194.0" y="252" width="92" height="20" rx="5" fill="var(--paper)" stroke="var(--c4)" stroke-width="1.7"/>
<text class="nt-h" x="240" y="266" text-anchor="middle">Na⁺/K⁺-ATPase</text>
<text class="nt-v" x="240" y="292" text-anchor="middle">3Na⁺ out, 2K⁺ in</text>
<text class="nt-s" x="240" y="305" text-anchor="middle">powers SGLT1</text>
<rect x="325.0" y="252" width="70" height="20" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.7"/>
<text class="nt-h" x="360" y="266" text-anchor="middle">AA carriers</text>
<text class="nt-v" x="360" y="292" text-anchor="middle">amino acids</text>
<text class="nt-s" x="360" y="305" text-anchor="middle">→ portal blood</text>
<rect x="510.0" y="252" width="70" height="20" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.7"/>
<text class="nt-h" x="545" y="266" text-anchor="middle">exocytosis</text>
<text class="nt-v" x="545" y="292" text-anchor="middle">chylomicrons</text>
<text class="nt-s" x="545" y="305" text-anchor="middle">→ lacteal (lymph)</text>
<text class="nt-v" x="340" y="140" text-anchor="middle">Cytoplasmic peptidases: di-/tripeptides → amino acids</text>
<rect x="470" y="150" width="130" height="70" rx="8" fill="var(--paper)" stroke="var(--c1)" stroke-width="1"/>
<text class="nt-v" x="535" y="168" text-anchor="middle">Re-esterify → TG</text>
<text class="nt-v" x="535" y="183" text-anchor="middle">+ apoB-48 →</text>
<text class="nt-h" x="535" y="198" text-anchor="middle">chylomicron</text>
<text class="nt-s" x="535" y="213" text-anchor="middle">(MCFAs go to portal)</text>
<text class="nt-v" x="110" y="185" text-anchor="start">Low intracellular Na⁺ (from the pump)</text>
<text class="nt-v" x="110" y="200" text-anchor="start">drives every Na⁺-coupled uptake</text>
<text class="nt-s" x="110" y="225" text-anchor="start">Only monosaccharides are absorbed;</text>
<text class="nt-s" x="110" y="238" text-anchor="start">brush-border disaccharidases first</text>
<rect x="20" y="322" width="150" height="88" rx="8" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="nt-h" x="30" y="340" text-anchor="start">Duodenum</text>
<text class="nt-v" x="30" y="357" text-anchor="start">Iron: Fe³⁺→Fe²⁺ (Dcytb),</text>
<text class="nt-v" x="30" y="373" text-anchor="start">DMT1; heme carrier</text>
<text class="nt-v" x="30" y="389" text-anchor="start">Ca²⁺ (vitamin D)</text>
<rect x="185" y="322" width="150" height="88" rx="8" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="nt-h" x="195" y="340" text-anchor="start">Jejunum</text>
<text class="nt-v" x="195" y="357" text-anchor="start">Most sugars, amino</text>
<text class="nt-v" x="195" y="373" text-anchor="start">acids, fats</text>
<text class="nt-v" x="195" y="389" text-anchor="start">Folate, B vitamins</text>
<rect x="350" y="322" width="150" height="88" rx="8" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="nt-h" x="360" y="340" text-anchor="start">Ileum</text>
<text class="nt-v" x="360" y="357" text-anchor="start">B₁₂–IF (cubilin)</text>
<text class="nt-v" x="360" y="373" text-anchor="start">Conjugated bile salts</text>
<text class="nt-v" x="360" y="389" text-anchor="start">(ASBT, Na⁺-coupled)</text>
<rect x="515" y="322" width="150" height="88" rx="8" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="nt-h" x="525" y="340" text-anchor="start">Colon</text>
<text class="nt-v" x="525" y="357" text-anchor="start">Water, Na⁺ (ENaC,</text>
<text class="nt-v" x="525" y="373" text-anchor="start">aldosterone), SCFAs</text>
<text class="nt-v" x="525" y="389" text-anchor="start">K⁺ secretion</text>
</svg>`

export default {
  summary: [
    '**Digestion** breaks food into absorbable units (salivary, gastric, pancreatic and **brush-border** enzymes); **absorption** moves them across the epithelium by the **transcellular** or **paracellular** route. The small intestine (~6 m: duodenum, jejunum, ileum) is the main site; most nutrients go to the **portal vein**, most fat to **lacteals**.',
    '**Carbohydrates**: amylase → oligosaccharides; brush-border **disaccharidases** (lactase, sucrase-isomaltase, maltase) → monosaccharides (only these are absorbed). **SGLT1** (2 Na⁺ + glucose/galactose, secondary active), **GLUT5** (fructose, facilitated), **GLUT2** basolateral. **Lactase deficiency** → osmotic diarrhea.',
    '**Proteins**: pepsin starts; pancreatic **endopeptidases** (trypsin, chymotrypsin, elastase) and **exopeptidases** (carboxypeptidase A, B) plus brush-border peptidases finish. Absorbed as **amino acids** (Na⁺-coupled, by class) or **di/tripeptides** (H⁺-coupled **PepT1**, then split in the cell). **Trypsin**, activated by **enterokinase**, activates everything else.',
    '**Lipids**: lingual/gastric lipase start; **pancreatic lipase + colipase** (anchors lipase to bile-salt–coated droplets), cholesterol esterase and phospholipase A₂ finish. **Micelles** carry FAs, monoglycerides, cholesterol and **A, D, E, K** to the brush border; enterocytes re-esterify and package **chylomicrons (apoB-48)** → lymph. Any broken step → **steatorrhea** and fat-soluble vitamin deficiency. MCTs bypass micelles and chylomicrons.',
    '**B₁₂**: freed by pepsin → **haptocorrin** (stomach) → pancreatic proteases free it → **intrinsic factor** → **terminal ileum** → transcobalamin. **Ca²⁺**: duodenum, **calcitriol**-dependent (calbindin, Ca²⁺-ATPase). **Iron**: duodenum; heme or Fe³⁺ → Fe²⁺ (**Dcytb**) → **DMT1** → **ferroportin** out; **hepcidin** degrades ferroportin to block absorption.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Intestinal structure and sites of absorption',
      nodes: [
        {
          type: 'list',
          items: [
            '**Digestion**: chemical breakdown to absorbable molecules by enzymes in saliva, gastric and pancreatic juice, and on the enterocyte **brush border** (membrane-bound "ectoenzymes").',
            '**Absorption** paths: **transcellular** (apical membrane → cell → basolateral membrane → blood) and **paracellular** (through tight junctions and lateral spaces; water and some ions).',
            'Small intestine ~6 m: **duodenum** (~0.3 m), **jejunum** (~2.3 m), **ileum** (~3.4 m). Folds, villi and microvilli give an enormous surface; enterocytes turn over every 3–5 days.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Summary of digestion and absorption: products of digestion, site of absorption and transport mechanism for carbohydrates, proteins, lipids, vitamins, bile acids, Ca²⁺ and iron (Costanzo Table 8-5).', identify: ['Carbohydrates', 'Proteins', 'Lipids', 'Vitamins', 'Ca²⁺', 'Fe²⁺'] },
        { type: 'slide', n: 10, caption: 'Sites of nutrient absorption: iron and calcium in the duodenum; carbohydrates, proteins and fats mainly in the duodenum and jejunum; bile salts and vitamin B₁₂ in the ileum.', identify: ['Duodenum: iron, Ca²⁺', 'Jejunum: carbohydrate, protein, fat', 'Ileum: bile salts, B₁₂'] },
        { type: 'svg', title: 'Enterocyte transporters and absorption sites', svg: ntSvg },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Where things are absorbed (high yield)',
          items: [
            '**Iron → duodenum. Folate → jejunum. B₁₂ → ileum.** ("Iron Fist, Bro": Iron–Folate–B₁₂ from proximal to distal.)',
            '**Bile salts → terminal ileum** (lost in Crohn disease/ileal resection along with B₁₂).',
            'Duodenal/jejunal disease (**celiac**) → **iron and folate deficiency** first; ileal disease → **B₁₂** and bile-salt problems.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'carbohydrates',
      title: 'Carbohydrates',
      nodes: [
        {
          type: 'list',
          items: [
            'Dietary forms: **starch** (amylose: α-1,4; amylopectin: α-1,4 with α-1,6 branches), **sucrose**, **lactose**, glycogen; **cellulose** (β-1,4) is not digested.',
            '**α-Amylase** (salivary, then mostly **pancreatic**) cleaves internal α-1,4 bonds → **maltose, maltotriose and α-limit dextrins** (it can’t cleave α-1,6 branch points or terminal bonds).',
            '**Brush-border enzymes** finish: **α-dextrinase/isomaltase** (α-1,6), **maltase/glucoamylase**, **sucrase** (→ glucose + fructose), **lactase** (→ glucose + galactose).',
            '**Only monosaccharides are absorbed.**',
            '**Apical**: glucose and galactose by **SGLT1** (2 Na⁺ per sugar; secondary active, powered by basolateral Na⁺/K⁺-ATPase; a major route of Na⁺ absorption). Fructose by **GLUT5** (facilitated diffusion, can’t go against its gradient).',
            '**Basolateral**: all three leave by **GLUT2** (facilitated diffusion) into portal blood.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Amylopectin structure and amylase action: α-amylase cleaves internal α-1,4 bonds, yielding maltose, maltotriose and α-limit dextrins that retain α-1,6 branch points.', identify: ['α-1,4 linkages', 'α-1,6 branch points', 'Maltose', 'Maltotriose', 'α-Limit dextrins'] },
        { type: 'slide', n: 15, caption: 'Dietary carbohydrates and their digestion: amylase in saliva and pancreatic juice, then brush-border ectoenzymes (glucoamylase/isomaltase, lactase, sucrase) produce glucose, galactose and fructose.', identify: ['Starch, glycogen', 'Amylase', 'Isomaltase', 'Lactase', 'Sucrase', 'Monosaccharides'] },
        { type: 'slide', n: 16, caption: 'Disaccharidases are bound to the brush border; their products are taken up by apical transporters (SGLT1 for glucose and galactose).', identify: ['Lactase', 'Sucrase', 'SGLT1', 'Glucose', 'Galactose'] },
        { type: 'slide', n: 17, caption: 'Lactose intolerance: absent brush-border lactase leaves lactose undigested in the lumen, causing osmotic diarrhea, bloating and gas.', identify: ['Lactose', 'Missing lactase', 'SGLT1 (no substrate)', 'Osmotic water retention'] },
        { type: 'slide', n: 18, caption: 'Monosaccharide transport: SGLT1 (Na⁺-coupled glucose and galactose) and GLUT5 (fructose) on the apical membrane; GLUT2 on the basolateral membrane; Na⁺/K⁺-ATPase keeps intracellular Na⁺ low.', identify: ['SGLT1', 'GLUT5', 'GLUT2', 'Na⁺/K⁺-ATPase'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Maltose is not a monosaccharide',
          text: 'Slide 18 lists "glucose, galactose and **maltose**" as the transported monosaccharides. Maltose is a **disaccharide** (glucose–glucose) that must be split by brush-border maltase first. The three absorbed monosaccharides are **glucose, galactose and fructose**.',
        },
        {
          type: 'table',
          title: 'Carbohydrate malabsorption',
          head: ['Condition', 'Mechanism', 'Clues'],
          rows: [
            ['**Lactase deficiency** (primary adult-type, very common; secondary after enteritis/celiac)', 'Undigested lactose → osmotic diarrhea; colonic fermentation → H₂, CO₂, SCFAs', 'Bloating, flatus, diarrhea after dairy; **↑ hydrogen breath test**, stool pH < 6, osmotic gap; normal biopsy'],
            ['**Sucrase-isomaltase deficiency**', 'Can’t split sucrose', 'Diarrhea when fruit/juice introduced'],
            ['**Glucose-galactose malabsorption** (SGLT1 defect)', 'No uptake of glucose/galactose', 'Severe neonatal diarrhea; fructose-based formula works'],
            ['**D-xylose test**', 'Xylose needs no digestion', 'Low urinary xylose = **mucosal** problem (celiac); normal = pancreatic insufficiency'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'proteins',
      title: 'Proteins',
      nodes: [
        {
          type: 'list',
          items: [
            'Protein digestion begins with **pepsin** in the stomach (not essential) and is mostly done by **pancreatic proteases** in the duodenum, then by brush-border and cytoplasmic peptidases.',
            '**Endopeptidases** cut internal bonds: pepsin, **trypsin** (basic residues), **chymotrypsin** (aromatic), **elastase**. **Exopeptidases** remove terminal residues: **carboxypeptidase A** (neutral/aromatic C-terminal) and **B** (basic C-terminal), brush-border aminopeptidases.',
            '**Trypsin** is activated by **enterokinase** and then activates itself and all other proteases (and procolipase, prophospholipase).',
            'Absorbed as **free amino acids (~30%)** and **di- and tripeptides (~70%)**. (The lecture slide states the reverse; see the note below.)',
            '**Amino acids**: Na⁺-coupled secondary active transporters, a separate one for each class (neutral, basic, acidic, imino); exit basolaterally by facilitated carriers.',
            '**Di/tripeptides**: **H⁺-coupled PepT1** (the H⁺ gradient is maintained by apical NHE3), then hydrolyzed by cytoplasmic peptidases; they leave the cell as amino acids.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Hierarchy of proteases and peptidases: pepsin in the stomach; trypsin, chymotrypsin, elastase and carboxypeptidases in the lumen; brush-border and cytoplasmic peptidases complete digestion to amino acids and small peptides.', identify: ['Pepsin', 'Pancreatic proteases', 'Brush-border peptidases', 'Amino acid transporters', 'Peptide transporter'] },
        { type: 'slide', n: 23, caption: 'Activation cascade: enterokinase on the brush border converts trypsinogen to trypsin, which activates chymotrypsinogen, proelastase and the procarboxypeptidases.', identify: ['Enterokinase', 'Trypsinogen → trypsin', 'Chymotrypsin', 'Elastase', 'Carboxypeptidases A and B'] },
        { type: 'slide', n: 24, caption: 'Protein absorption: Na⁺-coupled amino acid transporters (one per class) and H⁺-coupled PepT1 for di- and tripeptides on the apical membrane; cytoplasmic peptidases; basolateral amino acid carriers.', identify: ['Na⁺-amino acid cotransporters', 'PepT1 (H⁺-coupled)', 'NHE3', 'Cytoplasmic peptidases', 'Basolateral AA carriers'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which form dominates: amino acids or peptides?',
          text: 'The Berne & Levy figure caption on slide 21 says proteins are absorbed as single amino acids (70%) or short peptides (30%). Most physiology texts (Costanzo, Barrett) give the opposite proportion: **di/tripeptides via PepT1 are the major route**. That explains **Hartnup disease**: patients lack the neutral amino acid transporter yet don’t become protein-malnourished, because peptides containing those amino acids are still absorbed.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Inherited amino acid transport defects',
          head: ['Disease', 'Defect', 'Findings'],
          rows: [
            ['**Hartnup disease**', 'Neutral amino acid transporter (intestine and kidney)', '**Tryptophan** loss → ↓ niacin → **pellagra-like** dermatitis, ataxia; neutral aminoaciduria. Treat with high-protein diet + niacin'],
            ['**Cystinuria**', 'Basic amino acid transporter (COLA: cystine, ornithine, lysine, arginine)', '**Cystine kidney stones** (hexagonal crystals); cyanide-nitroprusside test'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'lipids',
      title: 'Lipids',
      nodes: [
        {
          type: 'list',
          items: [
            'Dietary lipids: **triglycerides** (most), phospholipids, **cholesterol** (bile supplies more cholesterol than the diet), fat-soluble vitamins.',
            'Stomach: **lingual and gastric lipase** start digestion (~10–30%); churning **emulsifies** fat. Gastric lipase can’t hydrolyze the 2-position, and the acid pH protonates freed fatty acids, so lipolysis there is incomplete. **CCK slows gastric emptying** to give the intestine time.',
            'Small intestine: **bile salts** emulsify; **pancreatic lipase** (TG → 2-monoglyceride + 2 FFAs), **colipase** (bile salts would displace lipase from the droplet; colipase anchors it), **cholesterol esterase** and **phospholipase A₂**.',
            'Products join bile salts in **mixed micelles**, which carry them across the **unstirred water layer** to the brush border; lipids diffuse in or use transporters (**FATP4/CD36** for long-chain FAs; **NPC1L1** for cholesterol, the target of **ezetimibe**).',
            'Inside the enterocyte (smooth ER): re-esterify to TG, cholesterol esters and phospholipids; package with **apoB-48** (needs **MTP**) into **chylomicrons**, which are exocytosed into **lacteals** → thoracic duct.',
            '**Medium-chain FAs** (C6–C12) are water-soluble enough to skip micelles and chylomicrons and go straight to **portal blood**: useful when bile salts or lymphatics fail (MCT oil).',
            'Bile salts stay in the lumen and are reabsorbed in the **terminal ileum**.',
          ],
        },
        { type: 'slide', n: 28, caption: 'Lipid digestion in the small intestine: bile salts emulsify fat; pancreatic lipase with colipase, cholesterol esterase and phospholipase A₂ digest it; products form micelles.', identify: ['Bile salts', 'Emulsion droplet', 'Lipase + colipase', 'Mixed micelle'] },
        { type: 'slide', n: 29, caption: 'Lipid absorption: micelles deliver FAs, monoglycerides and cholesterol to the brush border; enterocytes re-esterify them and package chylomicrons that enter lacteals. Medium-chain FAs enter portal blood directly.', identify: ['Micelle', 'Unstirred layer', 'Re-esterification', 'Chylomicron', 'Lacteal', 'Medium-chain FAs → portal'] },
        {
          type: 'table',
          title: 'Causes of steatorrhea (fat malabsorption)',
          head: ['Step broken', 'Example', 'Mechanism'],
          rows: [
            ['**Lipolysis**', '**Pancreatic insufficiency** (chronic pancreatitis, **cystic fibrosis**)', 'Not enough lipase/colipase'],
            ['**Lipolysis**', '**Zollinger-Ellison** syndrome', 'Acid inactivates pancreatic lipase and precipitates bile salts'],
            ['**Micelle formation**', '**Ileal resection**, cholestasis', 'Bile-salt pool lost'],
            ['**Micelle formation**', '**Bacterial overgrowth**', 'Deconjugated bile salts absorbed early'],
            ['**Mucosal uptake**', '**Celiac disease**, tropical sprue, Whipple disease', 'Lost absorptive surface'],
            ['**Chylomicron assembly**', '**Abetalipoproteinemia** (MTP defect)', 'No apoB-48 packaging; acanthocytes, lipid-laden enterocytes'],
            ['**Lymphatic exit**', 'Intestinal lymphangiectasia', 'Lymph blocked; protein-losing enteropathy'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Celiac disease',
          text: 'Gluten (gliadin) → tissue transglutaminase deamidation → **HLA-DQ2/DQ8** T-cell response → **villous atrophy, crypt hyperplasia, intraepithelial lymphocytes**, worst in the **duodenum/proximal jejunum**. Presents with steatorrhea, **iron-deficiency anemia**, osteoporosis, **dermatitis herpetiformis**. Dx: **IgA anti-tTG** (check total IgA) on a gluten diet → duodenal biopsy. ↑ risk of enteropathy-associated T-cell lymphoma.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vitamins',
      title: 'Vitamins',
      nodes: [
        {
          type: 'list',
          items: [
            'Vitamins are cofactors needed in small amounts that the body can’t make (with a few exceptions: D in skin, K and biotin partly from gut bacteria, niacin from tryptophan).',
            '**Fat-soluble (A, D, E, K)**: absorbed with dietary lipid in micelles and chylomicrons, so **any cause of steatorrhea causes their deficiency**.',
            '**Water-soluble** (B vitamins, C): mostly **Na⁺-dependent** carriers in the small intestine (folate: proton-coupled carrier in the jejunum). **B₁₂ is the exception** that needs a special route.',
          ],
        },
        { type: 'slide', n: 32, caption: 'Vitamins: solubility, function and deficiency (fat-soluble A, D, E, K; water-soluble B complex and C).', identify: ['Fat-soluble vitamins', 'Water-soluble vitamins', 'Deficiency diseases'] },
        { type: 'slide', n: 36, caption: 'Fat-soluble vitamins are processed like dietary lipids: incorporated into micelles, absorbed, packaged into chylomicrons and carried in lymph.', identify: ['Micelle', 'Enterocyte', 'Chylomicron', 'Lacteal'] },
        {
          type: 'table',
          title: 'Fat-soluble vitamin deficiency in malabsorption',
          head: ['Vitamin', 'Deficiency signs'],
          rows: [
            ['**A**', 'Night blindness, xerophthalmia, Bitot spots, dry skin'],
            ['**D**', 'Rickets (children), osteomalacia (adults), hypocalcemia'],
            ['**E**', 'Hemolytic anemia, spinocerebellar degeneration (ataxia, ↓ proprioception), peripheral neuropathy'],
            ['**K**', 'Bleeding; ↑ PT/INR (↓ factors II, VII, IX, X, proteins C and S)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**Vitamin B₁₂** steps: (1) **pepsin and acid** free B₁₂ from food protein; (2) B₁₂ binds **haptocorrin (R protein)** from saliva/stomach; (3) in the duodenum, **pancreatic proteases** digest haptocorrin and B₁₂ binds **intrinsic factor** (from parietal cells); (4) the IF–B₁₂ complex is taken up by **receptor-mediated endocytosis (cubilin)** in the **distal ileum**; (5) in blood, **transcobalamin II** carries it to tissues and the **liver**, which stores years’ worth.',
            'B₁₂ and folate are both needed for **DNA synthesis** (thymidine): deficiency → **megaloblastic anemia** (large cells, hypersegmented neutrophils, often pancytopenia) because rapidly dividing hematopoietic cells can’t replicate DNA properly.',
          ],
        },
        { type: 'slide', n: 42, caption: 'Steps of vitamin B₁₂ absorption: release by pepsin, binding to haptocorrin, release by pancreatic proteases, binding to intrinsic factor, receptor-mediated uptake in the distal ileum, and transport by transcobalamin to the liver.', identify: ['Haptocorrin', 'Pancreatic proteases', 'Intrinsic factor', 'Distal ileum', 'Transcobalamin'] },
        { type: 'slide', n: 43, caption: 'Vitamin B₁₂ absorption pathway from stomach to ileum and blood (Ganong Figure 26-7).', identify: ['Stomach', 'Duodenum', 'Ileum', 'IF–B₁₂ complex', 'Transcobalamin II'] },
        { type: 'slide', n: 45, caption: 'Folate and B₁₂ are essential for DNA synthesis; deficiency impairs division of hematopoietic cells, producing megaloblastic anemia with decreased formed elements.', identify: ['Megaloblastic erythropoiesis', 'Hypersegmented neutrophil', 'Large RBCs'] },
        {
          type: 'table',
          title: 'B₁₂ vs folate deficiency',
          head: ['', 'B₁₂ deficiency', 'Folate deficiency'],
          rows: [
            ['Absorption site', '**Terminal ileum** (IF)', '**Jejunum**'],
            ['Body stores', '**Years** (liver)', '**Weeks–months**'],
            ['Causes', 'Pernicious anemia, gastrectomy/bypass, ileal disease, **D. latum**, metformin, vegan diet, pancreatic insufficiency', 'Poor diet (**alcoholism**), pregnancy, **methotrexate, trimethoprim, phenytoin**, celiac'],
            ['Methylmalonic acid', '**↑**', 'Normal'],
            ['Homocysteine', '↑', '↑'],
            ['Neurologic signs', '**Yes**: subacute combined degeneration', 'No'],
          ],
          caption: 'Giving folate alone to a B₁₂-deficient patient corrects the anemia but not the neurologic damage.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'minerals',
      title: 'Calcium and iron',
      nodes: [
        {
          type: 'list',
          items: [
            '**Calcium** is absorbed actively in the **duodenum** (transcellular, regulated) and passively along the whole intestine (paracellular, with high intake).',
            '**Calcitriol (1,25-(OH)₂D₃)** drives active absorption: ↑ apical Ca²⁺ channel (TRPV6), ↑ **calbindin** (cytoplasmic Ca²⁺ carrier) and ↑ basolateral **Ca²⁺-ATPase** (plus Na⁺/Ca²⁺ exchange).',
            'Activation: skin/diet vitamin D → **25-hydroxylation in liver** → **1α-hydroxylation in kidney**, stimulated by **PTH** (and low phosphate).',
            'Deficiency or ↓ renal activation (**CKD**) → **rickets** in children, **osteomalacia** in adults.',
          ],
        },
        { type: 'slide', n: 47, caption: 'Intestinal Ca²⁺ absorption is regulated by calcitriol, which increases calbindin and basolateral Ca²⁺-ATPase; renal activation of vitamin D is stimulated by PTH.', identify: ['Apical Ca²⁺ entry', 'Calbindin', 'Ca²⁺-ATPase', 'Calcitriol'] },
        { type: 'slide', n: 48, caption: 'Pathway of vitamin D synthesis and activation: 7-dehydrocholesterol in skin (UV light) or dietary vitamin D → 25-OH-D (liver) → 1,25-(OH)₂D (kidney, stimulated by PTH and low phosphate) → actions on intestine, bone and kidney.', identify: ['7-Dehydrocholesterol', 'UV light', '25-OH-D (liver)', '1,25-(OH)₂D (kidney)', 'PTH'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Calbindin-D9k vs D28k',
          text: 'Slide 47 names calbindin-D28K. In the human **intestine** the vitamin D–induced carrier is **calbindin-D9k**; **calbindin-D28k** is the kidney (distal tubule) form. For boards, "calcitriol ↑ calbindin" is what matters.',
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**Iron balance is controlled at absorption**: there is no regulated excretion (losses are only from shed cells and bleeding, ~1–2 mg/day).',
            'Body iron: ~**70% in hemoglobin**, ~3% myoglobin, most of the rest stored as **ferritin** (and hemosiderin); transported in plasma on **transferrin**.',
            '**Heme iron** (meat) is absorbed by a heme carrier and freed by **heme oxygenase** in the enterocyte: the most efficiently absorbed form.',
            '**Non-heme iron** is mostly Fe³⁺; gastric **acid** and **vitamin C** keep it soluble and reduced; brush-border **ferric reductase (Dcytb)** makes Fe²⁺, which enters via **DMT1** (the slide’s "DCT1").',
            'Inside the cell iron is stored as **ferritin** (lost when enterocytes shed) or exported by **ferroportin** (with **hephaestin** oxidizing it back to Fe³⁺) onto **transferrin**.',
            '**Hepcidin** (from the liver when iron stores are full, or with **inflammation/IL-6**) binds **ferroportin** and causes its internalization and degradation, blocking iron export from **enterocytes and macrophages**.',
            '**Gastrectomy** → ↓ acid (and bypass of the duodenum) → **iron deficiency**.',
          ],
        },
        { type: 'slide', n: 50, caption: 'Iron homeostasis: absorption is the controlled step. Iron circulates on transferrin and is stored as ferritin; when stores are full, the liver releases hepcidin, which blocks intestinal iron absorption.', identify: ['Intestinal iron uptake', 'Transferrin', 'Ferritin stores (liver)', 'Hepcidin'] },
        { type: 'slide', n: 51, caption: 'Intestinal iron absorption: heme via a heme carrier and heme oxygenase; Fe³⁺ reduced to Fe²⁺ and taken up by DMT1 (DCT1); export via ferroportin to plasma transferrin.', identify: ['Heme carrier', 'Heme oxygenase', 'Fe³⁺ reductase', 'DMT1', 'Ferroportin', 'Transferrin'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two iron statements to update',
          items: [
            'Slide 51 says Fe²⁺ can also be taken up by "endocytosis of transferrin secreted by enterocytes into the lumen". That older model hasn’t held up; luminal transferrin is not a recognized absorption route. Learn **heme carrier + Dcytb → DMT1 → ferroportin**.',
            'Slide 50 says hepcidin "inhibits Fe²⁺ uptake by the intestinal enterocytes". Hepcidin acts on **export**: it binds **ferroportin** and degrades it, trapping iron inside enterocytes (shed in 3–5 days) and **macrophages**. That trapping is why **anemia of chronic disease** has **↑ ferritin, ↓ serum iron, ↓ TIBC**.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 52, caption: 'Iron is essential for hemoglobin synthesis; iron deficiency causes microcytic, hypochromic anemia. RBC size categories: normocytic, microcytic and macrocytic.', identify: ['Normocytic normochromic', 'Microcytic hypochromic (iron deficiency)', 'Macrocytic (B₁₂/folate)'] },
        {
          type: 'table',
          title: 'Iron studies',
          head: ['Condition', 'Serum iron', 'Ferritin', 'TIBC (transferrin)', '% saturation'],
          rows: [
            ['**Iron deficiency**', '↓', '**↓** (first to fall)', '**↑**', '↓↓'],
            ['**Anemia of chronic disease**', '↓', '**↑** (hepcidin traps iron)', '**↓**', '↓/normal'],
            ['**Hemochromatosis** (HFE; ↓ hepcidin)', '↑', '↑', '↓', '**↑↑** (> 45%)'],
            ['**Pregnancy/OCPs**', 'Normal', 'Normal', '↑ (estrogen ↑ transferrin)', '↓'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Glucose is absorbed across the apical membrane of enterocytes by:',
      choices: [
        { text: 'SGLT1, Na⁺-coupled secondary active transport', why: 'Correct.' },
        { text: 'GLUT5', why: 'Fructose.' },
        { text: 'GLUT2 apically', why: 'Basolateral.' },
        { text: 'Primary active transport', why: 'Secondary.' },
        { text: 'Simple diffusion', why: 'No.' },
      ],
      answer: 0,
      explanation: '2 Na⁺ per glucose; basis of ORS.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Fructose crosses the apical membrane by:',
      choices: [
        { text: 'GLUT5 facilitated diffusion', why: 'Correct.' },
        { text: 'SGLT1', why: 'Glucose, galactose.' },
        { text: 'H⁺ cotransport', why: 'Peptides.' },
        { text: 'Na⁺/K⁺-ATPase', why: 'No.' },
        { text: 'Endocytosis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Can’t move against its gradient.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'α-Amylase cannot cleave:',
      choices: [
        { text: 'α-1,6 branch points', why: 'Correct. α-Dextrinase does.' },
        { text: 'Internal α-1,4 bonds', why: 'Its main target.' },
        { text: 'Amylose', why: 'It can.' },
        { text: 'Glycogen α-1,4 bonds', why: 'It can.' },
        { text: 'Amylopectin interior bonds', why: 'It can.' },
      ],
      answer: 0,
      explanation: 'Products: maltose, maltotriose, α-limit dextrins.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Di- and tripeptides enter enterocytes via:',
      choices: [
        { text: 'H⁺-coupled PepT1', why: 'Correct.' },
        { text: 'Na⁺-coupled SGLT1', why: 'Glucose.' },
        { text: 'GLUT2', why: 'Sugars.' },
        { text: 'Endocytosis', why: 'No.' },
        { text: 'Paracellular route', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Split to amino acids inside the cell.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which is an exopeptidase?',
      choices: [
        { text: 'Carboxypeptidase A', why: 'Correct.' },
        { text: 'Trypsin', why: 'Endopeptidase.' },
        { text: 'Chymotrypsin', why: 'Endopeptidase.' },
        { text: 'Elastase', why: 'Endopeptidase.' },
        { text: 'Pepsin', why: 'Endopeptidase.' },
      ],
      answer: 0,
      explanation: 'Removes C-terminal residues.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The function of colipase is to:',
      choices: [
        { text: 'Anchor lipase to bile-salt–coated lipid droplets', why: 'Correct.' },
        { text: 'Hydrolyze cholesterol esters', why: 'Cholesterol esterase.' },
        { text: 'Form chylomicrons', why: 'Enterocyte.' },
        { text: 'Emulsify fat', why: 'Bile salts.' },
        { text: 'Activate trypsin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Without it bile salts displace lipase.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Medium-chain triglycerides help patients with bile-salt deficiency because medium-chain fatty acids:',
      choices: [
        { text: 'Are absorbed without micelles and enter portal blood directly', why: 'Correct.' },
        { text: 'Form larger chylomicrons', why: 'No.' },
        { text: 'Need more bile', why: 'No.' },
        { text: 'Are absorbed in the colon', why: 'No.' },
        { text: 'Bypass the liver', why: 'They go to the liver.' },
      ],
      answer: 0,
      explanation: 'MCT oil.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Chylomicrons leave the enterocyte into:',
      choices: [
        { text: 'Lacteals (lymphatics)', why: 'Correct.' },
        { text: 'Portal capillaries', why: 'Too large.' },
        { text: 'The bile', why: 'No.' },
        { text: 'The lumen', why: 'No.' },
        { text: 'The hepatic artery', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Via thoracic duct to systemic veins.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Vitamin B₁₂ bound to intrinsic factor is absorbed in the:',
      choices: [
        { text: 'Terminal ileum', why: 'Correct.' },
        { text: 'Duodenum', why: 'Iron.' },
        { text: 'Jejunum', why: 'Folate.' },
        { text: 'Stomach', why: 'IF source.' },
        { text: 'Colon', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Receptor-mediated endocytosis (cubilin).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'What frees B₁₂ from haptocorrin so it can bind intrinsic factor?',
      choices: [
        { text: 'Pancreatic proteases in the duodenum', why: 'Correct.' },
        { text: 'Gastric acid', why: 'Frees it from food protein.' },
        { text: 'Bile salts', why: 'No.' },
        { text: 'Brush-border lactase', why: 'No.' },
        { text: 'Transcobalamin', why: 'Blood carrier.' },
      ],
      answer: 0,
      explanation: 'Pancreatic insufficiency can impair B₁₂ absorption.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Calcitriol increases intestinal Ca²⁺ absorption by inducing:',
      choices: [
        { text: 'Calbindin and basolateral Ca²⁺-ATPase', why: 'Correct.' },
        { text: 'DMT1', why: 'Iron.' },
        { text: 'SGLT1', why: 'Glucose.' },
        { text: 'Intrinsic factor', why: 'B₁₂.' },
        { text: 'Hepcidin', why: 'Iron.' },
      ],
      answer: 0,
      explanation: 'Active absorption in the duodenum.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Hepcidin reduces iron absorption by:',
      choices: [
        { text: 'Degrading ferroportin', why: 'Correct.' },
        { text: 'Blocking Dcytb', why: 'No.' },
        { text: 'Increasing transferrin', why: 'No.' },
        { text: 'Inhibiting heme oxygenase', why: 'No.' },
        { text: 'Increasing renal iron excretion', why: 'No regulated excretion.' },
      ],
      answer: 0,
      explanation: 'Traps iron in enterocytes and macrophages.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 26-year-old woman has bloating, diarrhea, iron-deficiency anemia and an itchy vesicular rash on her elbows. IgA anti-tTG is high. Which part of the gut is most affected, and which nutrients are first to suffer?',
      choices: [
        { text: 'Duodenum/proximal jejunum: iron and folate', why: 'Correct.' },
        { text: 'Terminal ileum: B₁₂ and bile salts', why: 'Distal disease.' },
        { text: 'Colon: water and Na⁺', why: 'No.' },
        { text: 'Stomach: intrinsic factor', why: 'No.' },
        { text: 'Pancreas: lipase', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Celiac disease with dermatitis herpetiformis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 35-year-old with Crohn disease had 120 cm of terminal ileum resected. Two years later she has fatigue, paresthesias, MCV 115 fL and elevated methylmalonic acid. Cause?',
      choices: [
        { text: 'Loss of IF–B₁₂ uptake sites in the ileum', why: 'Correct.' },
        { text: 'Folate deficiency', why: 'MMA would be normal.' },
        { text: 'Intrinsic factor antibodies', why: 'Not the cause here.' },
        { text: 'Iron deficiency', why: 'Microcytic.' },
        { text: 'Pancreatic insufficiency', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Needs parenteral B₁₂.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 5-year-old with an intermittent scaly rash on sun-exposed skin and episodes of ataxia has neutral amino acids in the urine. Normal growth. Which defect?',
      choices: [
        { text: 'Neutral amino acid transporter (Hartnup disease)', why: 'Correct.' },
        { text: 'PepT1 defect', why: 'Would cause malnutrition.' },
        { text: 'Basic amino acid transporter', why: 'Cystinuria.' },
        { text: 'Enterokinase deficiency', why: 'Severe malabsorption.' },
        { text: 'Lactase deficiency', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Tryptophan loss → niacin deficiency; peptides still absorbed.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'An infant has steatorrhea, failure to thrive, very low plasma cholesterol and triglycerides, acanthocytes, and later ataxia. Biopsy shows enterocytes filled with lipid. Defect?',
      choices: [
        { text: 'Microsomal triglyceride transfer protein (abetalipoproteinemia)', why: 'Correct.' },
        { text: 'Pancreatic lipase', why: 'Enterocytes wouldn’t fill with fat.' },
        { text: 'Bile acid synthesis', why: 'No.' },
        { text: 'LDL receptor', why: 'High cholesterol.' },
        { text: 'Lipoprotein lipase', why: 'High TG.' },
      ],
      answer: 0,
      explanation: 'Can’t make apoB-48 chylomicrons; vitamin E deficiency → ataxia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 68-year-old with rheumatoid arthritis has Hb 10.2, MCV 82, low serum iron, low TIBC and high ferritin. Mechanism?',
      choices: [
        { text: 'IL-6 ↑ hepcidin → ferroportin degraded → iron trapped in macrophages/enterocytes', why: 'Correct.' },
        { text: 'Dietary iron deficiency', why: 'Ferritin would be low.' },
        { text: 'Hemochromatosis', why: 'Saturation would be high.' },
        { text: 'B₁₂ deficiency', why: 'Macrocytic.' },
        { text: 'Hemolysis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Anemia of chronic disease.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'Five years after Roux-en-Y gastric bypass, a 42-year-old has microcytic anemia with low ferritin despite eating red meat. Best explanation?',
      choices: [
        { text: 'Less gastric acid and bypass of the duodenum, the main iron absorption site', why: 'Correct.' },
        { text: 'Hepcidin deficiency', why: 'Would increase absorption.' },
        { text: 'Loss of intrinsic factor', why: 'Causes B₁₂ deficiency.' },
        { text: 'Increased iron excretion in urine', why: 'No regulated excretion.' },
        { text: 'Loss of ileal ferroportin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Needs iron (often IV) and B₁₂ supplements.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 45-year-old with chronic pancreatitis on enzyme replacement has easy bruising and INR 2.1, not on anticoagulants. Most likely cause?',
      choices: [
        { text: 'Vitamin K malabsorption from steatorrhea', why: 'Correct.' },
        { text: 'Platelet dysfunction', why: 'INR measures clotting factors.' },
        { text: 'Vitamin C deficiency', why: 'Normal INR.' },
        { text: 'Hemophilia A', why: 'PTT, not INR.' },
        { text: 'Excess vitamin E', why: 'Unlikely.' },
      ],
      answer: 0,
      explanation: 'Factors II, VII, IX, X need vitamin K for γ-carboxylation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 70-year-old recovering from abdominal surgery tolerates only small meals and has slow return of bowel function. Structural exam shows thoracolumbar paraspinal tension (T10–L2) and a flattened lumbar lordosis. Which OMT goal best supports nutrient absorption?',
      choices: [
        { text: 'Reduce sympathetic hypertonicity and support lymphatic flow (rib raising, thoracic inlet release, pedal pump as tolerated)', why: 'Correct.' },
        { text: 'Increase sympathetic outflow to the gut', why: 'Inhibits motility.' },
        { text: 'HVLA directly over the incision', why: 'Contraindicated.' },
        { text: 'Avoid all OMT after surgery', why: 'Gentle OMT is used post-op.' },
        { text: 'Visceral techniques over a fresh anastomosis', why: 'Avoid.' },
      ],
      answer: 0,
      explanation: 'Chylomicron lymph flow also benefits from thoracic inlet release.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
