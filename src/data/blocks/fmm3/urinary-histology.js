// Source: FMM3/Histology.zip › Urinary_Histology_Fall_2026_October_15_11am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (68 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const barrierSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The glomerular filtration barrier in cross-section, from capillary lumen to Bowman space. Layer 1, fenestrated endothelium with 70 to 100 nanometer pores: holds back blood cells. Layer 2, glomerular basement membrane, a fused basement membrane made by endothelium and podocytes, rich in type IV collagen and negatively charged heparan sulfate: a size and charge barrier. Layer 3, podocyte foot processes from the visceral epithelium of Bowman capsule, interdigitating, with filtration slits of 25 to 60 nanometers bridged by slit diaphragms: the finest size barrier. Mesangial cells and matrix lie between capillary loops, continuous with the basement membrane, and support the loops. Clinical links: minimal change disease effaces foot processes; Alport syndrome affects type IV collagen; Goodpasture antibodies target the alpha-3 chain of type IV collagen in the basement membrane.">
<style>.rn-t{fill:var(--ink);font-size:13px;font-weight:700}.rn-h{fill:var(--ink);font-size:12px;font-weight:700}.rn-v{fill:var(--ink);font-size:11px}.rn-s{fill:var(--muted);font-size:10.5px}</style>
<defs><marker id="rn-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<text class="rn-t" x="340" y="18" text-anchor="middle">Glomerular filtration barrier: blood → Bowman space</text>
<rect x="20" y="40" width="110" height="170" rx="0" fill="var(--fill1)" stroke="var(--line)"/>
<rect x="130" y="40" width="60" height="170" rx="0" fill="var(--fill2)" stroke="var(--line)"/>
<rect x="190" y="40" width="46" height="170" rx="0" fill="var(--fill4)" stroke="var(--line)"/>
<rect x="236" y="40" width="84" height="170" rx="0" fill="var(--fill3)" stroke="var(--line)"/>
<rect x="320" y="40" width="80" height="170" rx="0" fill="var(--fill5)" stroke="var(--line)"/>
<rect x="168" y="48" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="168" y="78" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="168" y="108" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="168" y="138" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="168" y="168" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="168" y="198" width="14" height="20" rx="3" fill="var(--c2)"/>
<rect x="200" y="40" width="26" height="170" fill="var(--c4)" opacity="0.55"/>
<text class="rn-h" x="213" y="56" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="74" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="92" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="110" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="128" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="146" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="164" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="182" text-anchor="middle" style="fill:var(--paper)">−</text>
<text class="rn-h" x="213" y="200" text-anchor="middle" style="fill:var(--paper)">−</text>
<rect x="228" y="44" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="63" x2="246" y2="63" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="66" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="85" x2="246" y2="85" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="88" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="107" x2="246" y2="107" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="110" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="129" x2="246" y2="129" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="132" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="151" x2="246" y2="151" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="154" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="173" x2="246" y2="173" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="176" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="195" x2="246" y2="195" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="228" y="198" width="22" height="16" rx="7" fill="var(--c3)"/>
<line x1="228" y1="217" x2="246" y2="217" stroke="var(--c5)" stroke-width="1.5"/>
<rect x="250" y="60" width="44" height="130" rx="18" fill="var(--c3)" opacity="0.6"/>
<text class="rn-s" x="272" y="128" text-anchor="middle" style="fill:var(--paper)">cell</text>
<text class="rn-s" x="272" y="140" text-anchor="middle" style="fill:var(--paper)">body</text>
<ellipse cx="70" cy="90" rx="22" ry="12" fill="var(--c1)"/>
<line x1="96" y1="90" x2="160" y2="90" stroke="var(--c1)" stroke-width="2" marker-end="url(#rn-ar)"/>
<text class="rn-s" x="70" y="116" text-anchor="middle">RBC: blocked</text>
<circle cx="70" cy="158" r="9" fill="var(--c4)"/>
<text class="rn-h" x="70" y="162" text-anchor="middle" style="fill:var(--paper)">−</text>
<line x1="82" y1="158" x2="194" y2="158" stroke="var(--c4)" stroke-width="2" marker-end="url(#rn-ar)"/>
<text class="rn-s" x="70" y="184" text-anchor="middle">albumin (−): repelled</text>
<line x1="128" y1="200" x2="390" y2="200" stroke="var(--c3)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#rn-ar)"/>
<text class="rn-s" x="26" y="204" text-anchor="start">water, ions, glucose</text>
<text class="rn-h" x="75.0" y="226" text-anchor="middle">Capillary lumen</text>
<text class="rn-h" x="160.0" y="226" text-anchor="middle">1</text>
<text class="rn-h" x="213.0" y="226" text-anchor="middle">2</text>
<text class="rn-h" x="278.0" y="226" text-anchor="middle">3</text>
<text class="rn-h" x="360.0" y="226" text-anchor="middle">Bowman space</text>
<rect x="420" y="39" width="10" height="10" rx="2" fill="var(--fill2)" stroke="var(--line)"/>
<text class="rn-h" x="436" y="48" text-anchor="start">1 · Fenestrated endothelium</text>
<text class="rn-s" x="436" y="62" text-anchor="start">pores 70–100 nm; keeps cells out</text>
<rect x="420" y="75" width="10" height="10" rx="2" fill="var(--fill4)" stroke="var(--line)"/>
<text class="rn-h" x="436" y="84" text-anchor="start">2 · Glomerular basement membrane</text>
<text class="rn-s" x="436" y="98" text-anchor="start">fused BM; type IV collagen, laminin;</text>
<text class="rn-s" x="436" y="114" text-anchor="start">heparan sulfate = fixed − charge</text>
<rect x="420" y="127" width="10" height="10" rx="2" fill="var(--fill3)" stroke="var(--line)"/>
<text class="rn-h" x="436" y="136" text-anchor="start">3 · Podocyte foot processes</text>
<text class="rn-s" x="436" y="150" text-anchor="start">slits 25–60 nm + slit diaphragm</text>
<text class="rn-s" x="436" y="166" text-anchor="start">(nephrin, beyond lecture); finest sieve</text>
<rect x="420" y="179" width="10" height="10" rx="2" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rn-h" x="436" y="188" text-anchor="start">Mesangium (between loops)</text>
<text class="rn-s" x="436" y="202" text-anchor="start">support, contractile, phagocytic;</text>
<text class="rn-s" x="436" y="218" text-anchor="start">matrix continuous with the GBM</text>
<rect x="20" y="244" width="640" height="76" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="rn-v" x="32" y="262" text-anchor="start">Size: freely filtered below ~7 kDa; progressively restricted up to ~70 kDa (beyond lecture: the gradient).</text>
<text class="rn-v" x="32" y="278" text-anchor="start">Charge: at the same size, cations pass more easily than anions (albumin is anionic and ~66.5 kDa).</text>
<text class="rn-v" x="32" y="294" text-anchor="start">Podocyte injury (minimal change, FSGS) → nephrotic proteinuria. GBM type IV collagen: Alport (genetic),</text>
<text class="rn-v" x="32" y="310" text-anchor="start">Goodpasture (anti-α3 chain antibodies). Free hemoglobin and myoglobin are small enough to filter.</text>
</svg>
`

export default {
  summary: [
    'The **renal corpuscle** is a capillary tuft (**glomerulus**) pushed into **Bowman capsule**. The **parietal layer** is simple squamous; the **visceral layer** is the **podocytes**. Afferent and efferent arterioles sit at the **vascular pole**; the proximal tubule leaves at the **urinary pole**.',
    'The **filtration barrier** has three parts: **fenestrated endothelium**, a fused **glomerular basement membrane** (type IV collagen, fixed **negative charge**), and **podocyte foot processes** with **slit diaphragms**. **Mesangial cells** sit between capillary loops in a matrix continuous with the GBM.',
    'The **juxtaglomerular apparatus** has three parts: the **macula densa** (end of the thick ascending limb; senses NaCl), **granular (JG) cells** (modified smooth muscle of the **afferent arteriole**; store **renin**), and **extraglomerular mesangial cells**.',
    'Telling tubules apart: **PCT** has large eosinophilic cells, a **brush border**, and **basal infoldings with mitochondria**. **DCT** cells are smaller, with no real brush border and a cleaner lumen. **Collecting ducts** have pale cuboidal cells with **crisp cell borders**. **Thin limbs** are simple squamous, only slightly taller than endothelium.',
    '**Urothelium** (calyces → proximal urethra) has **umbrella cells** with tight junctions and **uroplakin plaques**, and stores spare membrane in **fusiform vesicles** so it can stretch. The **ureter** muscle is **inner longitudinal / outer circular** (an extra outer longitudinal layer distally). The **detrusor** is interlaced smooth muscle.',
  ],
  sections: [
    {
      id: 'gross',
      title: 'Gross organization: cortex, medulla, lobes and rays',
      nodes: [
        {
          type: 'list',
          items: [
            'The kidney keeps the **pH, ionic composition and volume** of the ECF, excretes **wastes and drugs**, and also regulates **blood pressure** (renin, Na⁺), **hematocrit** (erythropoietin) and **vitamin D** activation.',
            'The **capsule** is dense irregular connective tissue. Its inner part contains **myofibroblasts**, probably to keep the kidney from overswelling.',
            '**Cortex** (filtration; glomeruli and convoluted tubules) is **darker** than the **medulla** (urine concentration) because it has **more mitochondria and less collagen**.',
            '**Renal columns of Bertin** are cortex dipping between the **pyramids**. The **renal sinus** is the fat-filled space around the pelvis.',
            'A **renal lobe** is one pyramid plus its cap of cortex (about a dozen per kidney). A **renal lobule** is the nephrons draining into one **medullary ray**; it is not visibly demarcated.',
            '**Medullary rays** are striations of straight tubules (proximal straight tubules, thick ascending limbs, collecting ducts) projecting up into the cortex. A ray contains **many** collecting ducts; the internet claim of "one per ray" is wrong.',
            'There are about **one million nephrons per kidney** (about two million in total).',
          ],
        },
        { type: 'slide', n: 7, caption: 'Major kidney structures: cortex (filtration), medulla with pyramids (concentration), calyces and pelvis (drainage).', identify: ['Cortex', 'Medullary pyramid', 'Renal papilla', 'Minor and major calyces', 'Renal pelvis', 'Renal sinus fat'] },
        { type: 'slide', n: 8, caption: 'Bisected kidney: cortex dipping between the pyramids forms the renal columns of Bertin.', identify: ['Cortex', 'Renal columns of Bertin', 'Pyramids', 'Renal sinus'] },
        { type: 'slide', n: 10, caption: 'The basic ("lumper") map of which tubule segments lie in the cortex and which in the medulla.', identify: ['Glomerulus', 'Proximal convoluted tubule', 'Distal convoluted tubule', 'Loop of Henle', 'Collecting duct'] },
        { type: 'slide', n: 12, caption: 'A medullary ray: straight tubules (the same segments as in the outer stripe) projecting into the cortex.', identify: ['Medullary ray', 'Cortical labyrinth'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Outer and inner stripe',
          text: 'Slide 11 subdivides the medulla: thin ascending limbs mean **inner medulla**; thick ascending limbs mean **outer medulla**; add proximal straight tubules for the **outer stripe**. The lecturer says this is **not testable** in this course. It does matter clinically, because the **S3 proximal straight tubule and the TAL in the outer medulla** are the segments most vulnerable to **ischemic acute tubular necrosis** (beyond lecture).',
        },
      ],
    },
    {
      id: 'corpuscle',
      title: 'Renal corpuscle and the filtration barrier',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why three layers',
          text: 'The glomerulus must filter **about 180 L/day** of plasma yet hold back nearly all protein. Each layer does a separate job. The **fenestrated endothelium** lets plasma through but holds back cells. The **GBM** is the coarse sieve plus a **negative-charge screen**. The **podocyte slit diaphragm** is the finest sieve. Damage any layer and protein (or blood) leaks into the urine.',
        },
        { type: 'svg', title: 'The filtration barrier', svg: barrierSvg },
        {
          type: 'list',
          items: [
            '**Bowman capsule:** the **parietal epithelium** (simple squamous) lines the outer wall; **Bowman space** collects the filtrate.',
            '**Podocytes = visceral epithelium.** They are the inner (visceral) layer of Bowman capsule, wrapped onto the capillaries in the way visceral pleura wraps the lung. Their **foot processes interdigitate** with those of neighboring podocytes.',
            '**Vascular pole:** afferent and efferent arterioles and the JGA. **Urinary pole:** opposite, where Bowman space opens into the PCT. ("Renal corpuscle" is the correct term; "glomerulus" for the whole structure is archaic.)',
            '**Glomerular capillaries** are unusual because they **drain into another arteriole** (the efferent) rather than a venule. Afferent and efferent arterioles **cannot be told apart** by light microscopy.',
            '**GBM:** a **fused basement membrane** shared by endothelium and podocytes. The lecturer regards its "three layers" (lamina rara interna, densa, rara externa) as a **fixation artifact**.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Schematic of the renal corpuscle: afferent and efferent arterioles at the vascular pole, podocytes on the capillaries, and the proximal tubule leaving at the urinary pole.', identify: ['Afferent arteriole', 'Efferent arteriole', 'Podocyte', 'Bowman capsule and space', 'Vascular pole', 'Urinary pole'] },
        { type: 'slide', n: 19, caption: 'Barrier in section: capillary endothelium with fenestrae, GBM, and podocyte foot processes with filtration slits and slit diaphragms.', identify: ['Endothelial fenestrae', 'Glomerular basement membrane', 'Foot processes', 'Filtration slits'] },
        { type: 'slide', n: 20, caption: 'Scanning EM: podocyte cell bodies (P) and their interdigitating foot processes (FP) wrapped around a capillary.', identify: ['Podocyte cell body', 'Primary processes', 'Foot processes'] },
        { type: 'slide', n: 23, caption: 'Transmission EM of the barrier. Point out the endothelium, the GBM and the foot processes.', identify: ['Capillary lumen', 'Fenestrated endothelium', 'GBM', 'Foot processes', 'Bowman (urinary) space'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'GBM "three layers"',
          text: 'The lecturer’s view that the lamina rara interna, densa and externa are fixation artifacts is defensible. Pathology and board questions still **use these names**, for example to place **immune-complex deposits** as subendothelial, intramembranous or subepithelial. Learn the vocabulary even if you accept the artifact argument.',
        },
        {
          type: 'table',
          title: 'Barrier damage and the pattern it causes',
          head: ['Target', 'Disease', 'Result'],
          rows: [
            ['**Podocyte foot processes** (effacement)', '**Minimal change disease**, FSGS', '**Nephrotic**: heavy proteinuria (albumin), edema, hyperlipidemia'],
            ['**GBM type IV collagen** (α3–α5)', '**Alport syndrome** (genetic): split, "basket-weave" GBM; hearing loss, eye findings', 'Hematuria → CKD'],
            ['**GBM α3 chain** (NC1 domain)', '**Goodpasture (anti-GBM)**: linear IgG on immunofluorescence', 'Nephritic + pulmonary hemorrhage'],
            ['**Subepithelial deposits**', '**Membranous nephropathy** (anti-PLA2R), post-strep GN ("humps")', 'Nephrotic or nephritic'],
            ['**Mesangium**', '**IgA nephropathy** (mesangial IgA)', 'Hematuria after URI'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mesangium',
      title: 'Mesangium',
      nodes: [
        {
          type: 'list',
          items: [
            '**Mesangial cells** lie **between the capillary loops** in a **mesangial matrix** that is continuous with, and chemically the same as, the GBM.',
            'They branch "**like a tree**" from the vascular pole and support the loops.',
            'Functions: structural support, **modulating glomerular distension** (they are contractile), making **interleukins**, and probably phagocytosis/clearance of trapped macromolecules (beyond lecture: the last one).',
            'On a **silver (methenamine) stain**, the GBM and mesangial matrix are black. You can then sort nuclei into **endothelial** (inside the loops), **podocyte** (outside the loops), **mesangial** (in the stalks), and **parietal/Bowman** (on the capsule).',
          ],
        },
        { type: 'slide', n: 28, caption: 'Mesangial cells extend like a tree from the vascular pole and support the capillary loops.', identify: ['Mesangial cells', 'Capillary loops', 'Podocytes', 'Bowman capsule'] },
        { type: 'slide', n: 30, caption: 'Silver stain: GBM and mesangial matrix stain black. Sort the nuclei by location.', identify: ['GBM (black)', 'Mesangial matrix', 'Endothelial nuclei', 'Podocyte nuclei', 'Bowman capsule'] },
        { type: 'slide', n: 31, caption: 'Renal corpuscle on H&E: simple squamous parietal epithelium lines Bowman capsule around the urinary space.', identify: ['Parietal epithelium', 'Bowman (urinary) space', 'Glomerular tuft'] },
      ],
    },
    {
      id: 'jga',
      title: 'Juxtaglomerular apparatus',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'A tubule that returns to its own glomerulus',
          text: 'After its loop, each nephron’s thick ascending limb **doubles back to touch its own vascular pole**. That contact lets the kidney compare what came out (**NaCl reaching the macula densa**) with what went in (afferent arteriole pressure), and correct it. Low NaCl delivery or low afferent pressure → **renin**. High NaCl delivery → **afferent constriction** (tubuloglomerular feedback).',
        },
        {
          type: 'table',
          title: 'Components of the JGA',
          head: ['Component', 'Location / look', 'Function'],
          rows: [
            ['**Macula densa**', 'Crowded, tall cells with tightly packed nuclei in the wall of the **straight end of the thick ascending limb**', '**Senses NaCl** in the tubular fluid and signals the other cells'],
            ['**Granular (juxtaglomerular) cells**', '**Modified smooth muscle** in the media of the **afferent arteriole**; EM shows **renin granules**', '**Make, store and secrete renin** ("REE-nin"); act as **baroreceptors**'],
            ['**Extraglomerular mesangial cells**', 'Between the macula densa and the arterioles', 'Unknown; the lecturer says nobody knows (also called **lacis/polkissen/Goormaghtigh cells**; do not learn those names)'],
          ],
        },
        { type: 'slide', n: 32, caption: 'Review diagram of the renal corpuscle and the JGA near the vascular pole.', identify: ['Macula densa', 'Granular (JG) cells', 'Extraglomerular mesangial cells', 'Afferent and efferent arterioles'] },
        { type: 'slide', n: 35, caption: 'A macula densa: crowded tubular cells pressed against the vascular pole.', identify: ['Macula densa (MD)', 'Bowman capsule', 'Podocytes'] },
        { type: 'slide', n: 37, caption: 'EM close-up of renin granules in the modified smooth muscle of the afferent arteriole.', identify: ['Renin granules', 'Afferent arteriole wall'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'JGA on exams',
          items: [
            '**Renal artery stenosis** (atherosclerosis in older men, fibromuscular dysplasia in young women) → low afferent pressure → **JG cell hyperplasia and high renin** → hypertension with hypokalemia.',
            '**Juxtaglomerular cell tumor (reninoma):** a rare cause of high-renin hypertension in young people.',
            '**Bartter syndrome** (TAL NKCC2) and **Gitelman syndrome** (DCT NCC): salt wasting → **JG hyperplasia**, high renin and aldosterone, hypokalemic alkalosis.',
            '**ACE inhibitors/ARBs and NSAIDs**: the afferent and efferent arterioles keep GFR up; blocking angiotensin II (efferent tone) or prostaglandins (afferent dilation) can drop GFR.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'tubules',
      title: 'Tubule identification',
      nodes: [
        {
          type: 'table',
          title: 'Spotting each segment on H&E',
          head: ['Segment', 'Where', 'Epithelium', 'Clues'],
          rows: [
            ['**PCT**', 'Cortex (most of it)', 'Simple cuboidal-columnar, **large, very eosinophilic**', '**Brush border** (fuzzy, often collapsed lumen), **basal infoldings + mitochondria**, euchromatic nuclei, indistinct borders'],
            ['**Thin limbs**', 'Medulla', '**Simple squamous**, a bit taller than endothelium', 'Looks like a capillary with no blood'],
            ['**Thick ascending limb**', 'Outer medulla, rays', 'Cuboidal, smaller than CD cells', 'No brush border; NKCC2'],
            ['**DCT**', 'Cortex, just after the macula densa', 'Cuboidal, **smaller, paler** than PCT', '**No real brush border**, wide **clear lumen**, more nuclei per cross-section; basal infoldings + mitochondria'],
            ['**Collecting duct**', 'Cortex rays → medulla → papilla', 'Cuboidal → columnar, **pale**', '**Crisp lateral cell borders** (only tubule with them); cells grow taller toward the papilla'],
            ['**Papillary ducts** (of Bellini)', 'Papilla tip', 'Tall columnar', 'Open into a **minor calyx**'],
          ],
        },
        { type: 'slide', n: 41, caption: 'Cortex: proximal tubules (p; large eosinophilic cells, fuzzy lumen) vs distal tubules (d; smaller cells, clear lumen), with peritubular capillaries.', identify: ['Proximal tubule (p)', 'Distal tubule (d)', 'Peritubular capillaries'] },
        { type: 'slide', n: 43, caption: 'EM of a proximal tubule cell: tall brush border on the luminal side and an elaborately infolded basal membrane packed with mitochondria.', identify: ['Brush border (microvilli)', 'Basal infoldings', 'Mitochondria'] },
        { type: 'slide', n: 45, caption: 'Basal infoldings increase the transporting surface; the mitochondria inside them supply ATP for the basolateral Na⁺/K⁺-ATPase.', identify: ['Basal infoldings', 'Mitochondria', 'Basement membrane'] },
        { type: 'slide', n: 46, caption: 'Medulla: collecting duct (big cells, defined borders) beside a thin limb (simple squamous). Compare the thin limb with a capillary’s endothelium.', identify: ['Collecting duct', 'Thin limb of Henle', 'Capillary endothelium'] },
        { type: 'slide', n: 47, caption: 'Medulla: collecting ducts, thick limbs (cells smaller than collecting duct cells; the ones labeled "thick descend limb" are proximal straight tubules), thin limbs, and vasa recta running alongside.', identify: ['Collecting duct', 'Thick limb', 'Thin limb', 'Vasa recta'] },
        { type: 'slide', n: 49, caption: 'Collecting ducts (and tubules) can be identified by their large cells with well-defined borders.', identify: ['Collecting duct', 'Distinct cell borders', 'Distal tubule'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the PCT looks the way it does',
          text: 'The PCT reabsorbs about **two-thirds of the filtered water and Na⁺** and essentially **all filtered glucose and amino acids**. A **brush border** expands the luminal surface for the cotransporters (SGLT2, Na⁺–amino acid). **Basal infoldings full of mitochondria** power the **Na⁺/K⁺-ATPase** that drives everything secondarily. That large metabolic demand is why the PCT is so vulnerable to **ischemia and toxins**: **acute tubular necrosis** gives **muddy brown granular casts**.',
        },
        {
          type: 'list',
          title: 'Other things the slides place in the tubules',
          items: [
            '**Vitamin D** activation (**1α-hydroxylase**, stimulated by PTH) happens in **proximal tubule cells**.',
            '**Erythropoietin** is made by **peritubular interstitial fibroblasts** near the proximal tubules, which respond to hypoxia via **HIF**.',
            'Slide 39 gives a segment-by-segment physiology summary (PCT reabsorbs and is where PTH causes phosphate loss; TAL builds the gradient; DCT handles Ca²⁺ under PTH; principal and intercalated cells; ADH). That material is covered in the physiology blocks.',
          ],
        },
        {
          type: 'list',
          title: 'Nephron populations',
          items: [
            'The **deeper** the glomerulus, the **longer** its loop.',
            '**Juxtamedullary nephrons** (the lecturer estimates about 1 in 4) have long loops reaching the **inner medulla**.',
            '**Cortical/subcapsular nephrons** have loops that reach only the outer medulla. Ignore "intermediate nephrons".',
          ],
        },
      ],
    },
    {
      id: 'vessels',
      title: 'Renal vasculature',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Renal artery** → segmental arteries → **interlobar arteries** (between the pyramids, in the columns of Bertin)',
            '→ **arcuate arteries** (arching along the **corticomedullary junction**)',
            '→ **interlobular (cortical radial) arteries**, each supplying a few dozen glomeruli',
            '→ **afferent arteriole** → **glomerular capillaries** → **efferent arteriole**',
            '→ **peritubular capillaries** (cortex) or **vasa recta** (from juxtamedullary efferents, hairpin capillaries in the medulla)',
            '→ interlobular → arcuate → interlobar veins → **renal vein**',
          ],
        },
        { type: 'slide', n: 51, caption: 'Renal arterial tree: interlobar, arcuate (at the corticomedullary junction), and interlobular/cortical radial arteries with the matching veins.', identify: ['Interlobar artery', 'Arcuate artery', 'Interlobular (cortical radial) artery', 'Segmental artery'] },
        { type: 'slide', n: 53, caption: 'Glomerular capillaries rejoin as an arteriole (efferent), not a venule. Afferent and efferent arterioles cannot be told apart on light microscopy.', identify: ['Afferent arteriole', 'Glomerular capillaries', 'Efferent arteriole'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Two capillary beds in series',
          text: 'Because the glomerular bed is sandwiched between two arterioles, its pressure stays **high and nearly constant** along its length, which favors filtration. After the efferent arteriole, pressure is **low** and the blood is **protein-concentrated** (high oncotic pressure), which favors **reabsorption into the peritubular capillaries**. The **vasa recta** run in hairpins beside the loops, so they exchange countercurrently and **do not wash out** the medullary gradient.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'End arteries',
          text: 'Interlobular arteries are **end arteries**, so emboli cause **wedge-shaped cortical infarcts** (pale, coagulative necrosis). Hypotension with very low medullary flow can cause **renal papillary necrosis**, especially with analgesics, diabetes, sickle cell disease or pyelonephritis.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'collecting-system',
      title: 'Collecting system, ureter and bladder',
      nodes: [
        {
          type: 'list',
          items: [
            'Collecting ducts merge into **papillary ducts** (formerly ducts of Bellini) that open on the **papilla**. Each papilla drains into a **minor calyx** → **major calyces** (boundaries are subjective) → **renal pelvis** → ureter.',
            'The calyces, pelvis, ureter and bladder are lined by **urothelium** (formerly transitional epithelium), over a **lamina propria** and a muscular wall.',
            'Whether the wisps of smooth muscle beneath the lamina propria form a true **muscularis mucosae** (and therefore whether there is a separate submucosa) is **still debated**.',
          ],
        },
        {
          type: 'table',
          title: 'Urothelium cell layers',
          head: ['Layer', 'Look', 'Function'],
          rows: [
            ['**Umbrella (dome/surface) cells**', 'Large, dome-shaped, often binucleate; flatten when the bladder is distended', '**Tight junctions** + **uroplakin plaques** (beyond lecture) keep water and salts from crossing; **fusiform vesicles** store spare membrane'],
            ['**Intermediate cells**', 'Pear-shaped, tightly adherent; most probably touch the basement membrane', 'Rearrange as the organ stretches'],
            ['**Basal cells**', 'Small, on the basement membrane', '**Stem / reserve** cells'],
          ],
        },
        { type: 'slide', n: 58, caption: 'Urothelium: dome-shaped umbrella cells on the surface, tightly joined to block passage of water and salts.', identify: ['Umbrella cells', 'Intermediate cells', 'Basal cells', 'Lamina propria'] },
        { type: 'slide', n: 61, caption: 'Empty vs full bladder: apparent intermediate layers drop from about 8 to about 2 as the urothelium stretches.', identify: ['Empty: thick, many layers', 'Full: thin, flattened umbrella cells'] },
        { type: 'slide', n: 62, caption: 'EM of an umbrella cell: fusiform vesicles hold spare surface membrane, inserted when the bladder becomes very full.', identify: ['Fusiform vesicles', 'Apical plaque membrane'] },
        { type: 'slide', n: 63, caption: 'A papilla draining into a calyx: urothelium, lamina propria, and a slim muscle layer mostly for strength.', identify: ['Renal papilla', 'Calyx lumen', 'Urothelium', 'Renal sinus fat'] },
        { type: 'slide', n: 65, caption: 'Ureter: star-shaped lumen, urothelium, inner longitudinal and outer circular smooth muscle (an extra outer longitudinal coat distally).', identify: ['Stellate lumen', 'Urothelium', 'Inner longitudinal muscle', 'Outer circular muscle', 'Adventitia'] },
        { type: 'slide', n: 66, caption: 'Bladder: detrusor smooth muscle with interlaced fibers rather than distinct layers; a true serosa only where peritoneum covers the dome. The trigone is shown.', identify: ['Detrusor muscle', 'Trigone', 'Ureteric orifices', 'Peritoneum over the dome'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the ureter’s muscle is "upside down"',
          text: 'Most GI tubes are **inner circular / outer longitudinal**. The ureter reverses this to **inner longitudinal / outer circular**. One proposed reason: the inner longitudinal fibers **shorten and open the lumen** ahead of the peristaltic wave. Distally, the **extra outer longitudinal coat** and the **oblique path through the bladder wall** make a flap valve that prevents **vesicoureteral reflux** when the bladder contracts (beyond lecture).',
        },
        {
          type: 'list',
          items: [
            'The **detrusor** is interlaced smooth muscle (parasympathetic **S2–S4**, M3 receptors). **Voluntary** control of the outlet is by the **skeletal external sphincter** (pudendal nerve).',
            '**Male urethra:** urothelium in the prostatic part → intermediate (pseudostratified/stratified columnar) forms → **stratified squamous** at the meatus. **Female urethra:** urothelium becoming **stratified squamous** near the orifice.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Urothelial pathology',
          items: [
            '**Urothelial (transitional cell) carcinoma**: the most common bladder cancer; **smoking** is the major risk factor, plus aromatic amines (aniline dyes), **cyclophosphamide** and phenacetin. Presents with **painless hematuria**.',
            '**Squamous cell carcinoma** of the bladder: chronic irritation (***Schistosoma haematobium***, long-term catheters) causes squamous metaplasia.',
            '**Adenocarcinoma** at the bladder dome: **urachal** remnant.',
          ],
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
          title: 'Kidney, ureter and bladder (beyond lecture)',
          items: [
            '**Kidneys:** sympathetic **T10–L1** (T10–T11 most often cited); **ureters** T10–L2; **bladder** T11–L2 (sympathetic, storage) and **S2–S4** (parasympathetic, voiding).',
            '**Chapman reflex for the kidney:** anterior point **1 inch superior and 1 inch lateral to the umbilicus**; posterior point between the **T12 and L1** spinous and transverse processes.',
            'Ureteral (renal) colic refers **from the flank to the groin** (T11–L2 dermatomes). A **psoas** spasm may accompany pyelonephritis or a stone because the kidney sits on the psoas.',
            'Techniques: rib raising (T10–T12), collateral ganglion release (superior mesenteric/aorticorenal), and **sacral techniques** for bladder parasympathetics. Avoid direct pressure over an acutely infected kidney.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Podocytes are described as "visceral epithelium" because they:',
      choices: [
        { text: 'Line the outer wall of Bowman capsule', why: 'That is the parietal epithelium (simple squamous).' },
        { text: 'Form the inner layer of Bowman capsule, wrapped directly onto the glomerular capillaries', why: 'Correct. As visceral pleura covers the lung, podocytes cover the "organ" (the capillary tuft).' },
        { text: 'Derive from endoderm of the gut', why: 'Podocytes are metanephric mesenchyme-derived.' },
        { text: 'Secrete renin', why: 'Granular (JG) cells of the afferent arteriole do.' },
        { text: 'Line the renal pelvis', why: 'That is urothelium.' },
      ],
      answer: 1,
      explanation: 'Bowman capsule has a parietal (outer, squamous) layer and a visceral (podocyte) layer.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which layer of the glomerular filtration barrier has the smallest openings?',
      choices: [
        { text: 'Endothelial fenestrae', why: '70–100 nm; they hold back cells, not proteins.' },
        { text: 'Podocyte filtration slits with slit diaphragms', why: 'Correct. 25–60 nm openings bridged by diaphragms; the finest sieve.' },
        { text: 'Parietal epithelium', why: 'Not part of the filtration barrier.' },
        { text: 'Mesangial matrix', why: 'Between loops; not in the filtration path.' },
        { text: 'Peritubular capillary endothelium', why: 'Downstream of the efferent arteriole.' },
      ],
      answer: 1,
      explanation: 'Endothelium (cells out) → GBM (size + charge) → slit diaphragm (finest size barrier).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Renin is stored in granules of:',
      choices: [
        { text: 'Macula densa cells', why: 'They sense NaCl; they do not store renin.' },
        { text: 'Modified smooth muscle cells of the afferent arteriole', why: 'Correct. Granular (juxtaglomerular) cells.' },
        { text: 'Podocytes', why: 'No.' },
        { text: 'Extraglomerular mesangial cells', why: 'Function unknown; not the renin store.' },
        { text: 'Peritubular fibroblasts', why: 'They make erythropoietin.' },
      ],
      answer: 1,
      explanation: 'JG cells = afferent arteriole media; EM shows renin granules.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The macula densa is located in the wall of the:',
      choices: [
        { text: 'Proximal convoluted tubule at the urinary pole', why: 'The PCT starts at the urinary pole, opposite the vascular pole.' },
        { text: 'Straight end of the thick ascending limb where it touches its own glomerulus', why: 'Correct.' },
        { text: 'Cortical collecting duct', why: 'No.' },
        { text: 'Efferent arteriole', why: 'A vessel, not a tubule.' },
        { text: 'Thin descending limb', why: 'Medullary.' },
      ],
      answer: 1,
      explanation: 'The TAL returns to its vascular pole; the DCT starts shortly after the macula densa.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A cortical tubule has large, intensely eosinophilic cells with a fuzzy luminal border and indistinct lateral cell borders. It is the:',
      choices: [
        { text: 'Proximal convoluted tubule', why: 'Correct. Brush border, large busy cells, many mitochondria.' },
        { text: 'Distal convoluted tubule', why: 'Smaller, paler cells with a clean lumen and no real brush border.' },
        { text: 'Collecting duct', why: 'Pale cells with crisp borders.' },
        { text: 'Thin limb of Henle', why: 'Simple squamous, in the medulla.' },
        { text: 'Papillary duct', why: 'Tall columnar at the papilla.' },
      ],
      answer: 0,
      explanation: 'PCT = brush border + eosinophilia (mitochondria). DCT = clean lumen.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The basal infoldings of proximal tubule cells are packed with mitochondria to:',
      choices: [
        { text: 'Synthesize renin', why: 'Not a tubular function.' },
        { text: 'Supply ATP for the basolateral Na⁺/K⁺-ATPase that drives reabsorption', why: 'Correct. Infoldings add membrane area; mitochondria add energy.' },
        { text: 'Store glycogen', why: 'No.' },
        { text: 'Produce surfactant', why: 'Pulmonary type II cells.' },
        { text: 'Anchor the brush border', why: 'The brush border is apical.' },
      ],
      answer: 1,
      explanation: 'The same design appears in the DCT and salivary striated ducts.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which tubule is recognized by large, pale cells with distinct lateral cell borders?',
      choices: [
        { text: 'PCT', why: 'Borders are indistinct (interdigitating cells).' },
        { text: 'DCT', why: 'Borders are indistinct.' },
        { text: 'Collecting duct', why: 'Correct.' },
        { text: 'Thick ascending limb', why: 'Smaller cells; borders not crisp.' },
        { text: 'Thin limb', why: 'Squamous.' },
      ],
      answer: 2,
      explanation: 'Crisp borders = collecting duct (and collecting tubule).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The arcuate arteries run:',
      choices: [
        { text: 'Between the pyramids in the columns of Bertin', why: 'That is the interlobar arteries.' },
        { text: 'Along the corticomedullary junction', why: 'Correct.' },
        { text: 'Radially toward the capsule', why: 'That is the interlobular (cortical radial) arteries.' },
        { text: 'In the papilla beside the collecting ducts', why: 'That is the vasa recta.' },
        { text: 'Inside the medullary rays', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Interlobar → arcuate (junction) → interlobular → afferent arteriole.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Erythropoietin is produced by:',
      choices: [
        { text: 'Proximal tubule epithelial cells', why: 'They activate vitamin D, but EPO comes from neighboring fibroblasts.' },
        { text: 'Peritubular interstitial fibroblasts near the proximal tubule', why: 'Correct.' },
        { text: 'Granular JG cells', why: 'Renin.' },
        { text: 'Mesangial cells', why: 'Not EPO.' },
        { text: 'Podocytes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'EPO from peritubular fibroblasts (HIF-driven); 1α-hydroxylase in PCT cells.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Umbrella cells of the urothelium accommodate bladder filling mainly by:',
      choices: [
        { text: 'Mitotic division', why: 'Too slow for minute-to-minute filling.' },
        { text: 'Inserting membrane stored in fusiform vesicles and flattening', why: 'Correct.' },
        { text: 'Loosening their tight junctions', why: 'That would make the barrier leak.' },
        { text: 'Converting to squamous cells', why: 'That is metaplasia, a pathologic change.' },
        { text: 'Secreting mucus', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'Fusiform vesicles supply spare membrane; apparent layers fall from about 8 to 2.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The muscle layers of the upper ureter are arranged as:',
      choices: [
        { text: 'Inner circular, outer longitudinal', why: 'That is the GI tract pattern.' },
        { text: 'Inner longitudinal, outer circular', why: 'Correct. A third outer longitudinal layer is added distally.' },
        { text: 'Interlaced without layers', why: 'That is the detrusor.' },
        { text: 'Skeletal muscle only', why: 'Ureteral muscle is smooth.' },
        { text: 'Inner oblique, middle circular, outer longitudinal', why: 'That is the stomach.' },
      ],
      answer: 1,
      explanation: 'Ureter: inner longitudinal / outer circular (+ outer longitudinal distally).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Mesangial matrix is most similar in composition to:',
      choices: [
        { text: 'The glomerular basement membrane', why: 'Correct. It is continuous with and chemically the same as the GBM.' },
        { text: 'Hyaline cartilage', why: 'No.' },
        { text: 'Bowman space filtrate', why: 'Fluid, not matrix.' },
        { text: 'Renal capsule collagen', why: 'Type I collagen; dense irregular CT.' },
        { text: 'Elastic lamina of the arcuate artery', why: 'No.' },
      ],
      answer: 0,
      explanation: 'That is why a silver stain blackens both the GBM and the mesangial matrix.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 5-year-old boy has periorbital edema and frothy urine 2 weeks after a viral illness. Urine protein is 4+ with no blood; albumin is 1.9 g/dL. Light microscopy of a biopsy would be normal. Electron microscopy would most likely show:',
      choices: [
        { text: 'Subepithelial immune-complex humps', why: 'Post-streptococcal GN is nephritic, with hematuria.' },
        { text: 'Diffuse effacement of podocyte foot processes', why: 'Correct. Minimal change disease.' },
        { text: 'Split, laminated GBM', why: 'Alport syndrome: hematuria, hearing loss.' },
        { text: 'Mesangial IgA deposits', why: 'IgA nephropathy: hematuria.' },
        { text: 'Linear IgG along the GBM', why: 'Goodpasture disease: immunofluorescence, nephritic.' },
      ],
      answer: 1,
      explanation: 'Minimal change: normal LM, foot-process effacement on EM; steroid-responsive. Selective albuminuria.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 21-year-old man has hemoptysis and rapidly rising creatinine. Immunofluorescence shows smooth linear IgG along the glomerular capillary walls. The antibodies target:',
      choices: [
        { text: 'Phospholipase A2 receptor on podocytes', why: 'Membranous nephropathy.' },
        { text: 'The α3 chain of type IV collagen in the GBM', why: 'Correct. Anti-GBM (Goodpasture) disease; the lung alveolar BM shares the antigen.' },
        { text: 'Nephrin in the slit diaphragm', why: 'Congenital nephrotic syndrome (Finnish type) is a genetic defect, not antibody-mediated.' },
        { text: 'Renin granules', why: 'No.' },
        { text: 'Mesangial IgA', why: 'Granular mesangial pattern.' },
      ],
      answer: 1,
      explanation: 'Linear IF = anti-GBM. Treat with plasmapheresis + immunosuppression.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 67-year-old man has resistant hypertension, K⁺ 3.2 mEq/L and an abdominal bruit. Creatinine rises from 1.1 to 2.0 mg/dL after starting lisinopril. Biopsy of the affected kidney would show hyperplasia of which cells?',
      choices: [
        { text: 'Macula densa cells', why: 'They signal but are not the cells that multiply and store renin.' },
        { text: 'Granular cells in the afferent arteriole wall', why: 'Correct. Low perfusion pressure → JG cell hyperplasia and high renin.' },
        { text: 'Podocytes', why: 'No.' },
        { text: 'Collecting duct principal cells', why: 'Aldosterone targets; not hyperplastic here.' },
        { text: 'Urothelial umbrella cells', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Renal artery stenosis: the stenotic kidney depends on angiotensin II efferent tone, so ACE inhibition drops GFR.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 58-year-old man is hypotensive for several hours during cardiac surgery. Two days later creatinine has tripled and the urine sediment shows muddy brown granular casts. Which tubule segment is most vulnerable to this injury?',
      choices: [
        { text: 'Collecting duct, because of its distinct borders', why: 'Less metabolically active.' },
        { text: 'Proximal tubule (especially the straight S3 part) and the medullary TAL, because of high ATP demand and low medullary O₂', why: 'Correct. Ischemic acute tubular necrosis.' },
        { text: 'Thin limbs, because they are squamous', why: 'Low transport work; relatively resistant.' },
        { text: 'Bowman parietal epithelium', why: 'Not the main target.' },
        { text: 'Urothelium of the pelvis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'ATN: necrosis of the PCT/TAL, with cells sloughing into casts.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 68-year-old man who smoked for 40 years has painless gross hematuria. Cystoscopy shows a papillary bladder tumor. From which normal epithelium does it most likely arise?',
      choices: [
        { text: 'Simple columnar epithelium', why: 'Not the normal bladder lining.' },
        { text: 'Urothelium with umbrella, intermediate and basal cells', why: 'Correct. Urothelial carcinoma.' },
        { text: 'Keratinized stratified squamous epithelium', why: 'Squamous cell carcinoma needs metaplasia first (e.g., schistosomiasis).' },
        { text: 'Pseudostratified ciliated epithelium', why: 'Respiratory.' },
        { text: 'Urachal columnar remnant', why: 'Dome adenocarcinoma; less common.' },
      ],
      answer: 1,
      explanation: 'Urothelial carcinoma: smoking, aromatic amines, cyclophosphamide.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 4-year-old girl has recurrent febrile UTIs. A voiding cystourethrogram shows contrast refluxing into dilated ureters. Which normal anatomic feature usually prevents this?',
      choices: [
        { text: 'The detrusor’s interlaced muscle', why: 'It contracts to void; this alone does not prevent reflux.' },
        { text: 'The oblique, intramural course of the distal ureter through the bladder wall, acting as a flap valve', why: 'Correct. A short intramural tunnel → primary vesicoureteral reflux.' },
        { text: 'Umbrella cell tight junctions', why: 'These block water and solute movement, not reflux.' },
        { text: 'The external urethral sphincter', why: 'Outlet control, not ureteric.' },
        { text: 'Renal columns of Bertin', why: 'Renal parenchyma.' },
      ],
      answer: 1,
      explanation: 'Primary VUR: short intravesical ureter; risk of pyelonephritis and renal scarring.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 71-year-old woman with atrial fibrillation not on anticoagulation has sudden flank pain, hematuria and a high LDH. CT shows a wedge-shaped, non-enhancing cortical area. Why does the infarct take this shape?',
      choices: [
        { text: 'The interlobular (cortical radial) arteries are end arteries, each supplying a fan of cortex', why: 'Correct.' },
        { text: 'The renal vein drains in a wedge', why: 'Venous thrombosis causes swelling and hemorrhage, not a wedge.' },
        { text: 'The vasa recta are absent in the cortex', why: 'Irrelevant to the shape.' },
        { text: 'Bowman capsule restricts the spread of necrosis', why: 'No.' },
        { text: 'Urothelium lines the infarcted area', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Embolic renal infarcts: wedge-shaped, pale (coagulative) necrosis because of end-arterial supply.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 33-year-old woman has a 12-hour history of left flank pain radiating to the groin, with hematuria. Exam shows tenderness and tissue texture change near the T12–L1 junction and a positive left psoas test. Which finding best fits a renal viscerosomatic reflex?',
      choices: [
        { text: 'Tenderness at the anterior Chapman point 1 inch superior and 1 inch lateral to the umbilicus, with T10–L1 paraspinal changes', why: 'Correct. Kidney sympathetics T10–L1; classic Chapman location.' },
        { text: 'Tenderness at the right 6th intercostal space', why: 'That is the gallbladder.' },
        { text: 'T1–T4 paraspinal changes', why: 'Head, neck and heart levels.' },
        { text: 'OA restriction only', why: 'Vagal; does not serve the kidney’s pain afferents.' },
        { text: 'S2–S4 sacral restriction only', why: 'Bladder parasympathetic; not the renal sympathetic level.' },
      ],
      answer: 0,
      explanation: 'Kidney: T10–L1 viscerosomatic, Chapman 1 inch superior + 1 inch lateral to the umbilicus. The psoas sits under the kidney.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
