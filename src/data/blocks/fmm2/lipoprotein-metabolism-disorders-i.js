// Source: FMM2/Biochemistry.zip › Lipoprotein Metabolism Disorders I (Monday, 8-31 8AM).pptx — Amanda Parker (27 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const lpSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three lipoprotein pathways. Exogenous: the intestine packages dietary fat with apoB-48 into nascent chylomicrons, which pick up apoC-II and apoE from HDL; lipoprotein lipase in muscle and adipose capillaries, activated by apoC-II, removes triglyceride; the remnant returns apoC-II and is taken up by the liver via apoE. Endogenous: the liver secretes VLDL with apoB-100, which gains apoC-II and apoE from HDL; LPL converts it to IDL; some IDL is taken up by the liver via apoE, the rest becomes LDL (hepatic lipase), which delivers cholesterol to liver and tissues by apoB-100 binding the LDL receptor; PCSK9 degrades LDL receptors. Reverse cholesterol transport: nascent HDL with apoA-I picks up cholesterol from peripheral cells; apoA-I activates LCAT to esterify it; CETP swaps HDL cholesteryl ester for VLDL triglyceride; HDL delivers cholesteryl ester to the liver through SR-B1">
<style>
.lp-t{fill:var(--ink);font-size:13px;font-weight:700}
.lp-n{fill:var(--ink);font-size:12px;font-weight:700}
.lp-s{fill:var(--muted);font-size:11px}
.lp-g{fill:var(--c3);font-size:11px;font-weight:700}
.lp-r{fill:var(--c1);font-size:11px;font-weight:700}
</style>
<defs><marker id="lp-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="lp-t" x="20" y="22">1. Exogenous (dietary fat)</text>
<rect x="20" y="34" width="96" height="40" rx="6" fill="var(--fill4)" stroke="var(--line)"/><text class="lp-n" x="68" y="52" text-anchor="middle">Intestine</text><text class="lp-s" x="68" y="66" text-anchor="middle">→ lymph</text>
<rect x="150" y="34" width="120" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="210" y="52" text-anchor="middle">Chylomicron</text><text class="lp-s" x="210" y="66" text-anchor="middle">B-48 (+ C-II, E)</text>
<rect x="320" y="34" width="120" height="40" rx="6" fill="var(--fill3)" stroke="var(--line)"/><text class="lp-n" x="380" y="52" text-anchor="middle">LPL (muscle,</text><text class="lp-s" x="380" y="66" text-anchor="middle">adipose capillaries)</text>
<rect x="490" y="34" width="120" height="40" rx="20" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="550" y="52" text-anchor="middle">CM remnant</text><text class="lp-s" x="550" y="66" text-anchor="middle">B-48, E</text>
<line x1="116" y1="54" x2="148" y2="54" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<line x1="270" y1="54" x2="318" y2="54" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<line x1="440" y1="54" x2="488" y2="54" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<text class="lp-g" x="380" y="90" text-anchor="middle">apoC-II activates LPL</text>
<text class="lp-s" x="380" y="104" text-anchor="middle">TG → FFA + glycerol</text>
<line x1="610" y1="54" x2="650" y2="54" stroke="var(--muted)" stroke-width="1.5"/><line x1="650" y1="54" x2="650" y2="150" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<text class="lp-g" x="620" y="96">apoE →</text><text class="lp-g" x="620" y="110">liver</text>
<text class="lp-t" x="20" y="132">2. Endogenous (liver-made fat and cholesterol)</text>
<rect x="560" y="152" width="100" height="44" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="lp-n" x="610" y="172" text-anchor="middle">LIVER</text><text class="lp-s" x="610" y="188" text-anchor="middle">LDL-R, SR-B1</text>
<rect x="420" y="152" width="110" height="44" rx="22" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="475" y="172" text-anchor="middle">VLDL</text><text class="lp-s" x="475" y="188" text-anchor="middle">B-100 (+ C-II, E)</text>
<rect x="270" y="152" width="110" height="44" rx="22" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="325" y="172" text-anchor="middle">IDL</text><text class="lp-s" x="325" y="188" text-anchor="middle">B-100, E</text>
<rect x="120" y="152" width="110" height="44" rx="22" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="175" y="172" text-anchor="middle">LDL</text><text class="lp-s" x="175" y="188" text-anchor="middle">B-100 only</text>
<line x1="560" y1="174" x2="532" y2="174" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<line x1="420" y1="174" x2="382" y2="174" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/><text class="lp-g" x="401" y="214" text-anchor="middle">LPL</text>
<line x1="270" y1="174" x2="232" y2="174" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/><text class="lp-s" x="251" y="214" text-anchor="middle">hepatic lipase</text>
<path d="M325,152 Q450,120 600,150" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#lp-ar)"/><text class="lp-g" x="470" y="138" text-anchor="middle">some IDL → liver (apoE)</text>
<line x1="120" y1="174" x2="40" y2="174" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<text class="lp-n" x="40" y="160" text-anchor="middle">Tissues</text>
<text class="lp-g" x="80" y="214" text-anchor="middle">B-100 → LDL-R</text>
<path d="M175,196 Q380,250 600,198" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#lp-ar)"/><text class="lp-s" x="420" y="240" text-anchor="middle">LDL → liver LDL-R (most LDL clearance)</text>
<text class="lp-r" x="600" y="222" text-anchor="middle">PCSK9 degrades LDL-R</text>
<text class="lp-t" x="20" y="276">3. Reverse cholesterol transport (HDL)</text>
<rect x="20" y="290" width="110" height="44" rx="6" fill="var(--fill4)" stroke="var(--line)"/><text class="lp-n" x="75" y="310" text-anchor="middle">Peripheral cells</text><text class="lp-s" x="75" y="326" text-anchor="middle">free cholesterol</text>
<rect x="160" y="290" width="190" height="44" rx="22" fill="var(--fill5)" stroke="var(--line)"/><text class="lp-n" x="255" y="310" text-anchor="middle">HDL (apoA-I)</text><text class="lp-s" x="255" y="326" text-anchor="middle">LCAT → cholesteryl ester core</text>
<rect x="560" y="290" width="100" height="44" rx="6" fill="var(--fill2)" stroke="var(--line)"/><text class="lp-n" x="610" y="310" text-anchor="middle">LIVER</text><text class="lp-s" x="610" y="326" text-anchor="middle">bile, bile acids</text>
<line x1="130" y1="312" x2="158" y2="312" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<line x1="350" y1="312" x2="558" y2="312" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#lp-ar)"/>
<text class="lp-g" x="445" y="304" text-anchor="middle">SR-B1 (CE only, not the particle)</text>
<path d="M300,334 Q380,376 490,352" stroke="var(--muted)" stroke-width="1.5" fill="none" marker-end="url(#lp-ar)"/>
<text class="lp-g" x="380" y="392" text-anchor="middle">CETP: CE → VLDL/LDL, TG → HDL</text>
<text class="lp-s" x="500" y="358">(indirect route back to liver)</text>
<text class="lp-s" x="20" y="360">HDL also donates apoC-II</text>
<text class="lp-s" x="20" y="374">and apoE to CMs and VLDL</text>
</svg>`

export default {
  summary: [
    '**Structure:** lipoproteins have a **monolayer** of phospholipid + **free cholesterol** + **apoproteins** on the surface and a hydrophobic core of **triacylglycerol (TAG) + cholesteryl esters**. Density increases as TAG is removed: **chylomicron < VLDL < IDL < LDL < HDL**; **LDL** has the highest % cholesterol, **HDL** the highest % protein.',
    '**Key apoproteins:** **B-48** (chylomicron assembly/secretion from the gut), **B-100** (VLDL/IDL/LDL; **LDL-receptor ligand**), **C-II** (**activates LPL**), **E** (remnant and IDL uptake by the liver), **A-I** (HDL structure, **activates LCAT**).',
    '**Lipoprotein lipase** lines capillaries of **adipose, muscle and heart** (not liver), is **induced by insulin** and **activated by apoC-II**; it strips TAG from chylomicrons and VLDL. Chylomicron: gut (B-48) → gains C-II/E from HDL → LPL → remnant → liver via **apoE**. VLDL: liver (B-100) → LPL → **IDL** → (liver via apoE, or) **LDL** → LDL receptor on liver and tissues.',
    '**Regulation:** high hepatic cholesterol **↓ LDL receptors** and **↓ HMG-CoA reductase** (board pearl; via SREBP); **insulin ↑ HMG-CoA reductase**. **PCSK9** sends LDL receptors to lysosomes → fewer receptors → ↑ plasma LDL.',
    '**HDL\'s 4 roles:** (1) donates **apoC-II and apoE**; (2) **apoA-I activates LCAT** (esterifies cholesterol from tissues, trapping it in the core); (3) **CETP** swaps HDL cholesteryl ester for VLDL/LDL TAG; (4) delivers cholesteryl ester to the liver via **SR-B1** (selective uptake, particle not internalized) = **reverse cholesterol transport**.',
  ],
  sections: [
    {
      id: 'basics',
      title: 'Cholesterol, TAG and lipoprotein structure',
      nodes: [
        {
          type: 'table',
          title: 'Key players (big picture slide)',
          head: ['Enzymes', 'Lipoproteins', 'Apoproteins', 'Receptors'],
          rows: [
            ['Hormone-sensitive lipase, **lipoprotein lipase**, **ACAT**, **LCAT**, **CETP**, hepatic lipase, pancreatic lipase, **PCSK9**', 'Chylomicrons, VLDL, IDL, LDL, HDL', '**B-48, B-100, C-II, E, A-I**', '**LDL receptor**, **SR-B1**'],
          ],
        },
        {
          type: 'list',
          title: 'Cholesterol review',
          items: [
            'Made mainly in the **liver** (cytosol/ER) by a multi-step pathway; the regulated, rate-limiting step is **HMG-CoA reductase** (statin target).',
            'The **C-3 hydroxyl** is the site of **esterification** with a fatty acid → **cholesteryl ester**, which is **more hydrophobic** (goes into the lipoprotein core or cytoplasmic droplets).',
            '**Sources** of cholesterol: **diet** (chylomicrons → liver), **extrahepatic tissues** (HDL → liver), **de novo** hepatic synthesis.',
            '**Liver disposal**: secrete in **VLDL**, excrete **free cholesterol in bile**, or convert to **bile acids/salts** (the only real exit from the body).',
            '**TAG sources**: diet (chylomicrons; essential fatty acids must be eaten) and hepatic de novo synthesis (exported in VLDL).',
          ],
        },
        {
          type: 'table',
          title: 'Two esterifying enzymes (beyond detail)',
          head: ['', '**ACAT**', '**LCAT**'],
          rows: [
            ['Location', '**Inside cells** (ER): enterocytes, liver, macrophages (foam cells)', '**Plasma**, on HDL'],
            ['Acyl donor', 'Fatty acyl-CoA', '**Lecithin** (phosphatidylcholine) **position 2** fatty acid'],
            ['Activator', '—', '**ApoA-I**'],
            ['Purpose', 'Store cholesterol as CE droplets; package CE into chylomicrons/VLDL', '**Trap** cholesterol in the HDL core (reverse cholesterol transport)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'p',
          text: 'A lipoprotein is built like a soap bubble turned inside out: the **surface** is a single layer of **phospholipids** with polar heads facing the plasma, **unesterified cholesterol** tucked between them, and **apoproteins** for structure and signaling; the **core** holds the cargo that cannot touch water: **TAG and cholesteryl esters**.',
        },
        { type: 'slide', n: 8, caption: 'Lipoprotein composition and density: chylomicrons are ~90% TAG; LDL is ~50% cholesterol/cholesteryl ester; HDL is ~40% protein.', identify: ['Density increases chylomicron → VLDL → LDL → HDL', 'Size decreases in the same order', '% TAG falls, % protein and cholesterol rise'] },
        {
          type: 'table',
          head: ['Particle', 'Made in', 'Main cargo', 'Main apos', 'Fate'],
          rows: [
            ['**Chylomicron**', 'Intestine (enterocytes)', 'Dietary TAG (~90%)', 'B-48, C-II, E (from HDL)', 'LPL → remnant → liver (apoE)'],
            ['**VLDL**', 'Liver', 'Endogenous TAG', 'B-100, C-II, E', 'LPL → IDL'],
            ['**IDL**', 'From VLDL', 'TAG + CE', 'B-100, E', 'Liver (apoE) or → LDL (hepatic lipase)'],
            ['**LDL**', 'From IDL', '**Cholesterol** (~50%)', '**B-100 only**', 'LDL receptor (liver ~70%, tissues)'],
            ['**HDL**', 'Liver (and intestine)', 'Protein (~40%), CE', '**A-I**, C-II, E', 'Reverse cholesterol transport; SR-B1'],
          ],
        },
      ],
    },
    {
      id: 'apos',
      title: 'Apoproteins and lipoprotein lipase',
      nodes: [
        { type: 'slide', n: 9, caption: 'Apolipoproteins: source, size, distribution and function. The circled ones (A-I, B-48, B-100, C-II, E) are the ones to know.', identify: ['ApoA-I: activates LCAT', 'ApoB-48: chylomicron assembly and secretion', 'ApoB-100: VLDL/IDL/LDL structure; LDL-receptor ligand', 'ApoC-II: LPL cofactor', 'ApoE: remnant uptake'] },
        {
          type: 'table',
          title: 'The five apoproteins to know',
          head: ['Apo', 'Found on', 'Job', 'If defective'],
          rows: [
            ['**A-I**', 'HDL', 'HDL structure; **activates LCAT**', 'Tangier disease (ABCA1) and A-I deficiency → very low HDL (beyond)'],
            ['**B-48**', 'Chylomicrons', '**Assembly and secretion** of chylomicrons from enterocytes', '**Abetalipoproteinemia** (MTP defect; no B-48 or B-100 particles) → fat malabsorption, acanthocytes, vitamin E deficiency (beyond)'],
            ['**B-100**', 'VLDL, IDL, **LDL**', 'Structure; **ligand for the LDL receptor**', '**Familial defective apoB-100** → ↑ LDL'],
            ['**C-II**', 'Chylomicrons, VLDL (borrowed from HDL)', '**Activates lipoprotein lipase**', '**Type I** hyperchylomicronemia'],
            ['**E**', 'Remnants, IDL, VLDL, HDL', '**Ligand for hepatic uptake** of remnants and IDL (LDL-R, LRP)', '**ApoE2/E2** → type III dysbetalipoproteinemia'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'B-48 vs B-100',
          text: 'Same gene; **intestinal mRNA editing** (C→U, apoBEC) creates a stop codon so the gut makes only the first **48%** of the protein, which lacks the LDL-receptor-binding region (beyond). That is why chylomicron remnants need **apoE** to get into the liver, while LDL uses **B-100**.',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Lipoprotein lipase (LPL)',
          items: [
            '**Extracellular** enzyme anchored to **capillary walls** of **adipose tissue, muscle and heart**; **not found in liver** (the liver has hepatic lipase).',
            'Required to metabolize **chylomicrons and VLDL**: hydrolyzes TAG → **free fatty acids** (taken up for storage or fuel) + **glycerol** (returns to the liver).',
            '**Induced by insulin** (fed state: adipose LPL ↑ → fat storage) and **activated by apoC-II**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why insulin turns on LPL but turns off hormone-sensitive lipase',
          text: 'After a meal, insulin wants fat **stored**: it raises **adipose LPL** (pull fatty acids out of chylomicrons into fat cells) and **inhibits hormone-sensitive lipase** (stop releasing stored fat). In fasting, glucagon/epinephrine activate **HSL** to mobilize adipose TAG. Uncontrolled diabetes therefore raises plasma TAG twice: low LPL (poor clearance) and high HSL (more FFA to the liver → more VLDL).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pathways',
      title: 'Chylomicron and VLDL → LDL pathways',
      nodes: [
        { type: 'svg', title: 'The three lipoprotein pathways', svg: lpSvg },
        { type: 'slide', n: 12, caption: 'Chylomicron production: dietary TAG, cholesterol and fat-soluble vitamins are packaged with apoB-48 in enterocytes (fatty acyl-CoA synthetase, ACAT) and secreted into lymph.', identify: ['Micelle uptake', 'Re-esterification to TAG and CE', 'ApoB-48', 'Lymph → thoracic duct → blood'] },
        { type: 'slide', n: 13, caption: 'Fate of chylomicrons: HDL donates apoC-II and apoE; LPL releases FFA and glycerol; apoE mediates remnant uptake by the liver.', identify: ['Nascent chylomicron', 'HDL donating C-II, E', 'LPL in capillaries', 'Chylomicron remnant → liver'] },
        {
          type: 'list',
          title: 'Chylomicron summary',
          ordered: true,
          items: [
            '**Enterocytes** package dietary TAG, cholesterol and fat-soluble vitamins with **apoB-48** → **lymph** (lacteals; bypasses the portal vein) → blood.',
            '**Maturation:** acquire **apoC-II and apoE** from HDL.',
            '**TAG delivery:** apoC-II activates **LPL** → FFAs to muscle and adipose.',
            '**Remnant:** apoC-II returns to HDL, leaving a cholesterol-rich **chylomicron remnant**.',
            '**Hepatic uptake:** **apoE** binds liver receptors → endocytosis; cholesterol, fatty acids and apoproteins are recycled.',
          ],
        },
        { type: 'slide', n: 16, caption: 'VLDL → LDL: (1) liver makes TAG from glucose → VLDL; (2) VLDL in blood; (3) LPL with C-II; (4) IDL to liver or to LDL (hepatic lipase); (5) LDL to peripheral cells via LDL receptor; excess LDL is oxidized → foam cells.', identify: ['1 hepatic TAG → VLDL', '3 LPL + apoC-II', '4 IDL (HTGL = hepatic lipase)', '5 LDL receptor on peripheral cells', 'Excess → oxidized LDL → foam cell'] },
        { type: 'slide', n: 17, caption: 'LDL receptor-mediated endocytosis: apoB-100 binds the receptor, LDL is internalized and degraded in lysosomes, and the receptor recycles unless PCSK9 has tagged it for destruction.', identify: ['Clathrin-coated pit', 'Endosome (receptor separates)', 'Receptor recycling', 'Lysosome → free cholesterol'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'What PCSK9 does and why blocking it lowers LDL',
          text: 'Normally the LDL receptor lets go of LDL in the acidic endosome and **recycles** to the surface ~100 times. **PCSK9** (secreted by the liver) binds the receptor at the surface and **prevents that release**, so the receptor is dragged into the **lysosome** with its LDL and destroyed. Fewer receptors → slower LDL clearance → **↑ plasma LDL**. **PCSK9 gain-of-function** causes familial hypercholesterolemia; **loss-of-function** variants give lifelong low LDL; **PCSK9 inhibitor** antibodies (evolocumab, alirocumab) and siRNA (inclisiran) lower LDL ~50–60% (beyond).',
        },
        {
          type: 'list',
          title: 'Why tissues take up LDL',
          items: [
            '**Cell division and membrane repair** (membranes need cholesterol).',
            '**Steroid hormone** synthesis (adrenal cortex, gonads).',
            '**Bile acid** synthesis (**liver only**).',
          ],
        },
        { type: 'slide', n: 19, caption: 'Regulation: high hepatic cholesterol lowers LDL-receptor expression and HMG-CoA reductase activity; insulin stimulates HMG-CoA reductase.', identify: ['↑ intracellular cholesterol → ↓ LDL-R, ↓ HMG-CoA reductase', 'LDL-R ↓ → ↑ circulating LDL', 'Insulin → ↑ HMG-CoA reductase'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Board pearl: one sensor, two outputs',
          text: 'High **intracellular cholesterol** decreases **both LDL receptors and HMG-CoA reductase**. The sensor is **SREBP-2** in the ER (via SCAP; beyond): when cholesterol is low, SREBP travels to the Golgi, is cleaved, and its fragment turns on the **LDL-R** and **HMG-CoA reductase** genes. This is exactly how **statins** work: blocking synthesis lowers hepatocyte cholesterol → SREBP ↑ → **more LDL receptors** → plasma LDL falls. (Statins also ↑ PCSK9, which blunts the effect; beyond.)',
        },
      ],
    },
    {
      id: 'hdl',
      title: 'HDL and reverse cholesterol transport',
      nodes: [
        { type: 'slide', n: 21, caption: 'HDL\'s four roles. Role 1: HDL (made in liver with apoA) donates apoC-II to activate LPL and apoE for liver reuptake of chylomicrons and VLDL.', identify: ['Role 1: apo donor', 'Role 2: LCAT', 'Role 3: CETP', 'Role 4: SR-B1'] },
        { type: 'slide', n: 23, caption: 'Role 2: cholesterol from peripheral cells is esterified by LCAT (activated by apoA-I) and stored in the HDL core.', identify: ['Free cholesterol efflux from cells', 'LCAT on HDL', 'Cholesteryl ester core'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why LCAT makes HDL a one-way sponge',
          text: 'Free cholesterol is amphipathic and moves easily between membranes and the HDL surface, so it could slide right back into cells. **LCAT** (activated by **apoA-I**) moves the **fatty acid from position 2 of lecithin** onto the **3-OH of cholesterol**, forming a **cholesteryl ester**. The ester is fully hydrophobic, sinks into the **core**, and can no longer leave by diffusion. This keeps the surface free-cholesterol low, so more cholesterol keeps flowing **out of peripheral cells** (via ABCA1/ABCG1; beyond) into HDL.',
        },
        {
          type: 'list',
          title: 'Role 3: CETP and Role 4: SR-B1',
          items: [
            '**CETP** (cholesteryl ester transfer protein) moves **CE from HDL to VLDL/LDL** and **TAG from VLDL to HDL**: an indirect route for HDL cholesterol to reach the liver (via LDL receptors).',
            '**SR-B1** on hepatocytes lets HDL **unload its cholesteryl esters** (selective uptake): **only CE enters the liver, not the HDL particle**, which is released to collect more.',
            'Liver uses the cholesterol for **bile acids, biliary secretion or recycling**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'HDL2 vs HDL3',
          text: 'Slide 24 describes **HDL3** as the TAG-rich form and **HDL2** as the CE-rich form after reverse transport. The standard picture: **HDL3** is the **smaller, denser, lipid-poor** subclass; as it collects and esterifies cholesterol it grows into **larger, CE-rich HDL2** (considered more cardioprotective). CETP then loads HDL2 with **TAG**, and **hepatic lipase** hydrolyzes that TAG, shrinking HDL2 back to HDL3. So TAG enrichment is a step on the way back to HDL3 rather than the defining feature of HDL3.',
          beyondLecture: true,
        },
        { type: 'slide', n: 25, caption: 'Role 4: HDL2 delivers cholesteryl ester to the liver through the SR-B1 receptor; the particle itself is not taken in.', identify: ['SR-B1', 'Selective CE uptake', 'Lipid-depleted HDL returns to plasma'] },
        { type: 'slide', n: 27, caption: 'A useful summary of dietary fat, chylomicrons, VLDL, IDL, LDL and HDL with their apoproteins and enzymes.', identify: ['Chylomicron → remnant (apoE)', 'VLDL → IDL → LDL (B-100)', 'HDL apo exchange', 'LPL with apoC-II'] },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which lipoprotein has the highest percentage of protein?',
      choices: [
        { text: 'Chylomicron', why: '~2%.' },
        { text: 'VLDL', why: 'Low.' },
        { text: 'IDL', why: 'Low.' },
        { text: 'LDL', why: 'Highest % cholesterol.' },
        { text: 'HDL', why: 'Correct.' },
      ],
      answer: 4,
      explanation: 'Protein is denser than lipid → HDL densest.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which apoprotein activates lipoprotein lipase?',
      choices: [
        { text: 'ApoA-I', why: 'LCAT.' },
        { text: 'ApoB-48', why: 'Chylomicron secretion.' },
        { text: 'ApoB-100', why: 'LDL-R ligand.' },
        { text: 'ApoC-II', why: 'Correct.' },
        { text: 'ApoE', why: 'Remnant uptake.' },
      ],
      answer: 3,
      explanation: 'Borrowed from HDL.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Lipoprotein lipase is found on the capillary endothelium of all of the following EXCEPT:',
      choices: [
        { text: 'Adipose tissue', why: 'Has LPL.' },
        { text: 'Skeletal muscle', why: 'Has LPL.' },
        { text: 'Heart', why: 'Has LPL.' },
        { text: 'Liver', why: 'Correct. Hepatic lipase instead.' },
        { text: 'Lactating mammary gland', why: 'Has LPL (beyond).' },
      ],
      answer: 3,
      explanation: 'The liver takes up remnants rather than hydrolyzing chylomicron TAG.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Chylomicron remnants are taken up by the liver through which apoprotein?',
      choices: [
        { text: 'ApoB-48', why: 'Lacks the receptor-binding domain.' },
        { text: 'ApoE', why: 'Correct.' },
        { text: 'ApoC-II', why: 'Returned to HDL.' },
        { text: 'ApoA-I', why: 'HDL.' },
        { text: 'ApoB-100', why: 'Not on chylomicrons.' },
      ],
      answer: 1,
      explanation: 'ApoE binds LDL-R and LRP.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which apoprotein is the sole apoprotein of LDL and its ligand for the LDL receptor?',
      choices: [
        { text: 'ApoA-I', why: 'HDL.' },
        { text: 'ApoB-48', why: 'Chylomicrons.' },
        { text: 'ApoB-100', why: 'Correct.' },
        { text: 'ApoC-II', why: 'No.' },
        { text: 'ApoE', why: 'Lost in LDL formation.' },
      ],
      answer: 2,
      explanation: 'LDL keeps only B-100.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'ApoB-48 is required for:',
      choices: [
        { text: 'Activation of LCAT', why: 'ApoA-I.' },
        { text: 'Assembly and secretion of chylomicrons from enterocytes', why: 'Correct.' },
        { text: 'Hepatic uptake of LDL', why: 'B-100.' },
        { text: 'Activation of LPL', why: 'C-II.' },
        { text: 'HDL formation', why: 'A-I.' },
      ],
      answer: 1,
      explanation: 'No B-48 → fat stuck in enterocytes.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'LCAT transfers a fatty acid from:',
      choices: [
        { text: 'Acyl-CoA to cholesterol inside cells', why: 'ACAT.' },
        { text: 'Position 2 of lecithin to the 3-OH of cholesterol on HDL', why: 'Correct.' },
        { text: 'TAG to HDL', why: 'CETP moves TAG.' },
        { text: 'Cholesteryl ester to VLDL', why: 'CETP.' },
        { text: 'Glycerol to fatty acids', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Activated by apoA-I.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'CETP exchanges:',
      choices: [
        { text: 'HDL cholesteryl esters for VLDL/LDL triacylglycerols', why: 'Correct.' },
        { text: 'HDL TAG for VLDL apoE', why: 'No.' },
        { text: 'Free cholesterol for phospholipid', why: 'No.' },
        { text: 'ApoC-II for apoE', why: 'No.' },
        { text: 'LDL for HDL particles', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Indirect route of HDL cholesterol to liver.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'HDL delivers cholesteryl ester to hepatocytes through which receptor?',
      choices: [
        { text: 'LDL receptor', why: 'B-100/E ligand.' },
        { text: 'SR-B1', why: 'Correct. Selective uptake.' },
        { text: 'CD36', why: 'Macrophage scavenger.' },
        { text: 'LRP', why: 'Remnants.' },
        { text: 'Transferrin receptor', why: 'No.' },
      ],
      answer: 1,
      explanation: 'CE enters; particle does not.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'High intracellular cholesterol in a hepatocyte causes:',
      choices: [
        { text: '↑ LDL receptors and ↑ HMG-CoA reductase', why: 'Opposite.' },
        { text: '↓ LDL receptors and ↓ HMG-CoA reductase', why: 'Correct.' },
        { text: '↑ LDL receptors and ↓ HMG-CoA reductase', why: 'No.' },
        { text: '↓ PCSK9 only', why: 'No.' },
        { text: 'No change', why: 'No.' },
      ],
      answer: 1,
      explanation: 'SREBP-2 controls both.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'PCSK9 raises plasma LDL by:',
      choices: [
        { text: 'Inhibiting LPL', why: 'No.' },
        { text: 'Targeting LDL receptors for lysosomal degradation', why: 'Correct.' },
        { text: 'Activating HMG-CoA reductase', why: 'No.' },
        { text: 'Blocking CETP', why: 'No.' },
        { text: 'Increasing VLDL secretion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Fewer recycled receptors.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Lipoprotein lipase is induced by:',
      choices: [
        { text: 'Glucagon', why: 'Fasting hormone.' },
        { text: 'Epinephrine', why: 'Activates HSL.' },
        { text: 'Insulin', why: 'Correct.' },
        { text: 'Cortisol', why: 'No.' },
        { text: 'PCSK9', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Fed state: store fat.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-month-old has steatorrhea, failure to thrive and, later, ataxia. Smear shows acanthocytes; plasma cholesterol and TAG are extremely low with no chylomicrons, VLDL or LDL. Which protein is defective?',
      choices: [
        { text: 'Lipoprotein lipase', why: 'Would raise chylomicrons.' },
        { text: 'Microsomal triglyceride transfer protein (needed to load apoB)', why: 'Correct. Abetalipoproteinemia.' },
        { text: 'LDL receptor', why: 'High LDL.' },
        { text: 'ApoE', why: 'Remnant accumulation.' },
        { text: 'LCAT', why: 'Low HDL, corneal opacity.' },
      ],
      answer: 1,
      explanation: 'No apoB-containing particles; vitamin E deficiency → ataxia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A child has a fasting plasma sample that forms a creamy top layer after refrigeration. TAG is 2,400 mg/dL. Post-heparin plasma shows no lipase activity until normal plasma is added, after which activity is normal. Which protein is missing?',
      choices: [
        { text: 'LPL', why: 'Adding normal plasma would not restore it (LPL is endothelial).' },
        { text: 'ApoC-II', why: 'Correct. Normal plasma supplies the activator.' },
        { text: 'ApoE', why: 'Remnant disease.' },
        { text: 'ApoB-100', why: 'LDL disease.' },
        { text: 'Hepatic lipase', why: 'IDL/HDL changes.' },
      ],
      answer: 1,
      explanation: 'Type I via apoC-II deficiency.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old starts atorvastatin; 6 weeks later his LDL is 40% lower. What happened in his hepatocytes?',
      choices: [
        { text: 'Lower intracellular cholesterol activated SREBP, increasing LDL-receptor expression and LDL uptake', why: 'Correct.' },
        { text: 'More cholesterol was excreted as bile acids by sequestration', why: 'Bile acid sequestrant.' },
        { text: 'PCSK9 was inhibited', why: 'Statins increase PCSK9.' },
        { text: 'LPL activity rose 10-fold', why: 'Fibrates raise LPL.' },
        { text: 'CETP was blocked', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The main LDL-lowering effect is receptor up-regulation.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 35-year-old has LDL 55 mg/dL without treatment. Genetic testing shows a heterozygous loss-of-function PCSK9 variant. Why is his LDL low?',
      choices: [
        { text: 'More LDL receptors recycle to the hepatocyte surface', why: 'Correct.' },
        { text: 'He cannot make apoB-100', why: 'Hypobetalipoproteinemia; different.' },
        { text: 'His LPL is overactive', why: 'Affects TAG.' },
        { text: 'He has no HMG-CoA reductase', why: 'Lethal.' },
        { text: 'His HDL is very high', why: 'Not the mechanism.' },
      ],
      answer: 0,
      explanation: 'Also lower lifetime CAD risk; basis for PCSK9 inhibitors.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 30-year-old has HDL 8 mg/dL, large orange tonsils, hepatosplenomegaly and peripheral neuropathy. Cholesterol cannot leave his macrophages to join nascent HDL. Which transporter is defective?',
      choices: [
        { text: 'ABCA1', why: 'Correct. Tangier disease.' },
        { text: 'CFTR', why: 'Cystic fibrosis.' },
        { text: 'SR-B1', why: 'Hepatic CE uptake.' },
        { text: 'LDL receptor', why: 'FH.' },
        { text: 'NPC1L1', why: 'Intestinal cholesterol uptake (ezetimibe target).' },
      ],
      answer: 0,
      explanation: 'Cholesteryl esters accumulate in reticuloendothelial cells.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A person with uncontrolled type 1 diabetes has TAG 900 mg/dL. Which pair of insulin effects, now missing, best explains the high TAG?',
      choices: [
        { text: 'Insulin normally induces adipose LPL and inhibits hormone-sensitive lipase', why: 'Correct.' },
        { text: 'Insulin normally inhibits LCAT and CETP', why: 'No.' },
        { text: 'Insulin normally blocks apoB-48 synthesis', why: 'No.' },
        { text: 'Insulin normally activates PCSK9', why: 'No.' },
        { text: 'Insulin normally inhibits HMG-CoA reductase', why: 'It stimulates it.' },
      ],
      answer: 0,
      explanation: 'Poor clearance plus more FFA flux to liver → more VLDL.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newly developed drug inhibits CETP and raises HDL cholesterol by 70%, but trials show little or no reduction in heart attacks. Which statement best explains why raising HDL-C by this route may not help?',
      choices: [
        { text: 'Blocking CETP traps CE in HDL instead of returning it to the liver, so HDL-C rises without more reverse transport', why: 'Correct. HDL function matters more than HDL-C.' },
        { text: 'CETP inhibitors lower LDL receptors', why: 'No.' },
        { text: 'CETP inhibitors activate LPL', why: 'No.' },
        { text: 'HDL has no role in cholesterol transport', why: 'It does.' },
        { text: 'CETP inhibitors block SR-B1', why: 'No.' },
      ],
      answer: 0,
      explanation: 'HDL-C level is a marker; flux to the liver is what protects.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'Why must chylomicron remnants rely on apoE, rather than apoB-48, for uptake by the liver?',
      choices: [
        { text: 'ApoB-48 lacks the C-terminal LDL-receptor-binding region of apoB-100', why: 'Correct.' },
        { text: 'ApoB-48 is removed by LPL', why: 'It stays on the remnant.' },
        { text: 'Liver has no LDL receptors', why: 'It has most of them.' },
        { text: 'ApoE activates LPL', why: 'ApoC-II.' },
        { text: 'ApoB-48 binds only SR-B1', why: 'No.' },
      ],
      answer: 0,
      explanation: 'mRNA editing truncates apoB in the gut.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
