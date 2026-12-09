// Source: FMM1/Physiology.zip › PHY#2 - Transmembrane signaling, cell membrane transport Fall 2026.pptx — Robert A. Johnson, PhD & Fruzsina K. Johnson, MD (64 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const gpcrSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three G protein pathways. Gs activates adenylyl cyclase, ATP to cAMP, activates protein kinase A; phosphodiesterase degrades cAMP. Gi inhibits adenylyl cyclase, lowering cAMP. Gq activates phospholipase C, which cleaves PIP2 into IP3 and DAG; IP3 releases calcium from the endoplasmic reticulum, calcium binds calmodulin; DAG plus calcium activate protein kinase C">
<style>
.gp-t{fill:var(--ink);font-size:13px;font-weight:700}
.gp-s{fill:var(--muted);font-size:11px}
.gp-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="gp-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="gp-t" x="340" y="18" text-anchor="middle">G-protein-coupled receptors: three main pathways</text>
<rect x="20" y="36" width="640" height="22" fill="var(--fill5)" stroke="var(--line)"/>
<text class="gp-s" x="30" y="51">plasma membrane</text>
<g>
<rect x="50" y="70" width="160" height="34" rx="6" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<text class="gp-b" x="130" y="92" text-anchor="middle">Gs → adenylyl cyclase ⊕</text>
<line x1="130" y1="104" x2="130" y2="126" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="130" y="142" text-anchor="middle">ATP → ↑ cAMP</text>
<line x1="130" y1="148" x2="130" y2="170" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="130" y="186" text-anchor="middle">Protein kinase A</text>
<text class="gp-s" x="130" y="204" text-anchor="middle">phosphorylates targets</text>
<text class="gp-s" x="130" y="226" text-anchor="middle">cAMP degraded by</text>
<text class="gp-s" x="130" y="240" text-anchor="middle">phosphodiesterase (PDE)</text>
</g>
<g>
<rect x="250" y="70" width="160" height="34" rx="6" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<text class="gp-b" x="330" y="92" text-anchor="middle">Gi → adenylyl cyclase ⊖</text>
<line x1="330" y1="104" x2="330" y2="126" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="330" y="142" text-anchor="middle">↓ cAMP</text>
<line x1="330" y1="148" x2="330" y2="170" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="330" y="186" text-anchor="middle">↓ PKA activity</text>
<text class="gp-s" x="330" y="204" text-anchor="middle">(βγ subunits can also open</text>
<text class="gp-s" x="330" y="218" text-anchor="middle">K⁺ channels: M2 in the heart)</text>
</g>
<g>
<rect x="450" y="70" width="190" height="34" rx="6" fill="var(--fill4)" stroke="var(--c4)" stroke-width="2"/>
<text class="gp-b" x="545" y="92" text-anchor="middle">Gq → phospholipase C ⊕</text>
<line x1="545" y1="104" x2="545" y2="126" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="545" y="142" text-anchor="middle">PIP₂ → IP₃ + DAG</text>
<line x1="510" y1="148" x2="490" y2="172" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<line x1="580" y1="148" x2="600" y2="172" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#gp-ar)"/>
<text class="gp-b" x="485" y="188" text-anchor="middle">IP₃ → ER</text>
<text class="gp-s" x="485" y="204" text-anchor="middle">↑ Ca²⁺ → calmodulin</text>
<text class="gp-s" x="485" y="218" text-anchor="middle">→ CaMKII</text>
<text class="gp-b" x="605" y="188" text-anchor="middle">DAG (membrane)</text>
<text class="gp-s" x="605" y="204" text-anchor="middle">docks PKC</text>
<path d="M500,226 Q545,256 590,226" stroke="var(--c4)" stroke-width="1.5" fill="none" marker-end="url(#gp-ar)"/>
<text class="gp-s" x="545" y="270" text-anchor="middle">Ca²⁺ + DAG → protein kinase C</text>
</g>
<text class="gp-s" x="340" y="292" text-anchor="middle">Mnemonic for which receptor uses which pathway: see the "Qiss and Qiq" table below</text>
</svg>`

const trSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modes of membrane transport. Passive, downhill: simple diffusion through the lipid bilayer (O2, CO2, steroids), passive diffusion through pores and channels (water through aquaporins, ions through channels), facilitated diffusion by carriers (GLUT). Active, uphill: primary active transport by ATPases (Na/K ATPase, 3 Na out, 2 K in), secondary active transport by carriers using the Na gradient, either symport (SGLT, Na and glucose in) or antiport (Na/Ca exchanger, Na in, Ca out)">
<style>
.tr-t{fill:var(--ink);font-size:13px;font-weight:700}
.tr-s{fill:var(--muted);font-size:11px}
.tr-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<defs><marker id="tr-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink)"/></marker></defs>
<text class="tr-t" x="340" y="18" text-anchor="middle">Passive (downhill) vs active (uphill) transport</text>
<text class="tr-s" x="14" y="72">ECF</text><text class="tr-s" x="14" y="200">ICF</text>
<rect x="40" y="110" width="620" height="40" fill="var(--fill5)" stroke="var(--line)"/>
<g>
<line x1="80" y1="70" x2="80" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="80" y="214" text-anchor="middle">Simple</text>
<text class="tr-s" x="80" y="230" text-anchor="middle">through lipid:</text>
<text class="tr-s" x="80" y="244" text-anchor="middle">O₂, CO₂, steroids</text>
</g>
<g>
<rect x="182" y="106" width="12" height="48" fill="var(--c3)"/><rect x="206" y="106" width="12" height="48" fill="var(--c3)"/>
<line x1="200" y1="70" x2="200" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="200" y="214" text-anchor="middle">Pore / channel</text>
<text class="tr-s" x="200" y="230" text-anchor="middle">"passive diffusion":</text>
<text class="tr-s" x="200" y="244" text-anchor="middle">AQP, ion channels</text>
</g>
<g>
<rect x="291" y="104" width="38" height="52" rx="10" fill="var(--c6)" opacity="0.8"/>
<line x1="310" y1="70" x2="310" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-b" x="310" y="214" text-anchor="middle">Facilitated</text>
<text class="tr-s" x="310" y="230" text-anchor="middle">carrier: GLUT</text>
<text class="tr-s" x="310" y="244" text-anchor="middle">saturable (Tm)</text>
</g>
<line x1="358" y1="44" x2="358" y2="270" stroke="var(--line)" stroke-dasharray="4 4"/>
<text class="tr-b" x="195" y="44" text-anchor="middle">PASSIVE: no ATP, down the gradient</text>
<text class="tr-b" x="510" y="44" text-anchor="middle">ACTIVE: against the gradient</text>
<g>
<rect x="388" y="102" width="50" height="56" rx="10" fill="var(--c1)" opacity="0.75"/>
<text class="tr-s" x="413" y="134" text-anchor="middle" style="fill:var(--paper)">ATP</text>
<line x1="403" y1="186" x2="403" y2="70" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<line x1="424" y1="70" x2="424" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-s" x="400" y="64" text-anchor="end">3 Na⁺</text><text class="tr-s" x="428" y="200" text-anchor="start">2 K⁺</text>
<text class="tr-b" x="413" y="226" text-anchor="middle">Primary active</text>
<text class="tr-s" x="413" y="242" text-anchor="middle">Na⁺/K⁺-ATPase</text>
<text class="tr-s" x="413" y="256" text-anchor="middle">(digoxin blocks)</text>
</g>
<g>
<rect x="490" y="102" width="44" height="56" rx="10" fill="var(--c4)" opacity="0.7"/>
<line x1="503" y1="70" x2="503" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<line x1="522" y1="70" x2="522" y2="186" stroke="var(--c6)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-s" x="512" y="64" text-anchor="middle">Na⁺ + glucose</text>
<text class="tr-b" x="512" y="226" text-anchor="middle">Symport</text>
<text class="tr-s" x="512" y="242" text-anchor="middle">SGLT1/2, NKCC</text>
</g>
<g>
<rect x="594" y="102" width="44" height="56" rx="10" fill="var(--c4)" opacity="0.7"/>
<line x1="607" y1="70" x2="607" y2="186" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<line x1="626" y1="186" x2="626" y2="70" stroke="var(--c6)" stroke-width="1.8" marker-end="url(#tr-ar)"/>
<text class="tr-s" x="604" y="64" text-anchor="end">3 Na⁺</text><text class="tr-s" x="630" y="200" text-anchor="start">Ca²⁺</text>
<text class="tr-b" x="616" y="226" text-anchor="middle">Antiport</text>
<text class="tr-s" x="616" y="242" text-anchor="middle">Na⁺/Ca²⁺ exch.</text>
</g>
<text class="tr-s" x="515" y="276" text-anchor="middle">secondary: Na⁺ downhill drives partner uphill</text>
</svg>`

export default {
  summary: [
    '**Four cell-surface receptor families:** **ion-channel-coupled** (fastest, milliseconds; e.g., **nicotinic ACh receptor**), **G-protein-coupled** (seconds; **Gs/Gi/Gq**), **enzyme-coupled** (mostly **receptor tyrosine kinases**: insulin, growth factors; one transmembrane domain), **cytokine receptors** (no intrinsic kinase; **JAK-STAT**). Lipophilic hormones (steroids, thyroid) use **intracellular/nuclear receptors** that act on DNA.',
    '**G-protein pathways:** **Gs → adenylyl cyclase → ↑cAMP → PKA** (cAMP broken down by **phosphodiesterase**); **Gi → ↓cAMP**; **Gq → phospholipase C → PIP₂ → IP₃ (Ca²⁺ release from ER) + DAG**, which together activate **PKC**; Ca²⁺ also acts via **calmodulin → CaMKII**. **Insulin** receptor: autophosphorylation → **IRS → PI3K → PIP₃ → PDK1 → Akt (PKB)** → GLUT4 insertion and glycogen synthesis.',
    '**Membrane permeability** depends on **lipid solubility** (partition coefficient): O₂, CO₂, steroids cross freely; ions, glucose, amino acids need **transport proteins**. Four classes: **pores** (aquaporins: always open, regulated by insertion, fastest), **channels** (gated), **solute carriers** (bind and change shape: **saturation (Tm), stereospecificity, competition**), **ATP-dependent transporters** (P-type, V-type, ABC).',
    '**Fick\'s law: J = P·A·(C_A − C_B)**; permeability rises with lipid solubility and temperature and falls with molecular size, viscosity and membrane thickness. Diffusion types: **simple** (lipid), **passive** (through pores/channels), **facilitated** (carrier, saturable).',
    '**Active transport:** **primary** = ATPase (**Na⁺/K⁺-ATPase**: **3 Na⁺ out, 2 K⁺ in**, electrogenic, blocked by **digoxin**); **secondary** = uses the Na⁺ gradient: **symport** (SGLT1 gut, **SGLT2** kidney, NKCC) or **antiport** (**Na⁺/Ca²⁺ exchanger**). Renal glucose: carriers saturate → **glucosuria** above threshold.',
  ],
  sections: [
    {
      id: 'signaling',
      title: 'Extracellular signals and receptors',
      nodes: [
        {
          type: 'table',
          title: 'Types of extracellular signaling',
          head: ['Type', 'How it works'],
          rows: [
            ['**Direct contact**', 'Signaling cell must physically touch the target (e.g., antigen presentation, Notch; beyond)'],
            ['**Endocrine**', 'Hormones released into blood act on **distant** targets'],
            ['**Paracrine**', 'Signal acts on **nearby** cells'],
            ['**Autocrine**', 'Signaling cell is **also the target**'],
          ],
        },
        {
          type: 'p',
          text: 'A **receptor** receives a signal; a **ligand** binds selectively to a receptor. **Hydrophilic** ligands can\'t cross the membrane, so they bind **cell-surface receptors**, and **signal transduction** converts the outside signal into an inside response while **amplifying** and integrating it. **Hydrophobic** ligands (steroids, thyroid hormone) cross the membrane and bind **intracellular receptors**.',
        },
        { type: 'slide', n: 8, caption: 'Four families of cell-surface receptors.', identify: ['Ion-channel-coupled', 'G-protein-coupled', 'Enzyme-coupled', 'Cytokine receptors'] },
        {
          type: 'table',
          title: 'Receptor families compared',
          head: ['Family', 'Mechanism', 'Speed', 'Examples'],
          rows: [
            ['**Ion-channel-coupled** (ionotropic)', 'Ligand opens a pore → ions flow down electrochemical gradients → **chemical → electrical** signal', '**Milliseconds**', '**Nicotinic ACh receptor** (NMJ, autonomic ganglia), GABA-A, NMDA (beyond)'],
            ['**G-protein-coupled** (7-transmembrane)', 'Receptor activates a heterotrimeric G protein → enzyme → **second messenger**', 'Seconds', 'Adrenergic, muscarinic, dopamine, histamine, serotonin, prostaglandin, somatostatin, olfactory, **taste (bitter, sweet, umami)**'],
            ['**Enzyme-coupled** (mostly receptor tyrosine kinases)', '**One** transmembrane domain, no G protein; ligand → dimerization → **autophosphorylation** → kinase cascade', 'Minutes to hours', '**Insulin**, IGF-1, EGF, PDGF, VEGF, FGF; growth, survival, proliferation'],
            ['**Cytokine receptors**', '**No intrinsic kinase**; associated **JAK** kinase phosphorylates the receptor → **STAT** docks, is phosphorylated, dimerizes, enters the nucleus → transcription', 'Minutes to hours', 'Interleukins, interferons, **EPO**, GH, prolactin, G-CSF, TPO (beyond)'],
            ['**Intracellular (nuclear)**', 'Lipophilic hormone crosses the membrane, binds a cytoplasmic receptor, which moves to the nucleus and binds DNA', 'Hours', '**Cortisol, aldosterone, estrogen, testosterone**; **thyroid hormone** (receptor already in the nucleus on DNA), vitamin D, retinoids'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Cytokine receptor signaling: JAK-STAT.', identify: ['Cytokine-induced dimerization', 'JAK phosphorylates the receptor tail', 'STAT docks via SH2, is phosphorylated, dimerizes', 'STAT dimer enters nucleus'] },
        { type: 'slide', n: 34, caption: 'Steroid hormone receptors: cytoplasmic receptor → nucleus → DNA.', identify: ['Steroid crossing membrane', 'Cytoplasmic receptor', 'Complex binding DNA'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'JAK and RTK drugs worth knowing now',
          items: [
            '**JAK2 V617F** (activating) drives **polycythemia vera**, essential thrombocythemia and myelofibrosis; **ruxolitinib** inhibits JAK1/2.',
            '**Tofacitinib** (JAK inhibitor) treats rheumatoid arthritis and ulcerative colitis.',
            'RTK inhibitors: **imatinib** (BCR-ABL), **trastuzumab** (anti-HER2 antibody), **erlotinib** (EGFR), **bevacizumab** (anti-VEGF antibody).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gpcr',
      title: 'G-protein-coupled receptors and second messengers',
      nodes: [
        {
          type: 'p',
          text: 'GPCRs are the largest receptor family and a huge drug target. Ligand binding lets the receptor act as a **GDP→GTP exchange factor** for the Gα subunit (beyond). GTP-bound Gα (and Gβγ) leave the receptor and act on an **effector enzyme**, which makes a **second messenger** that relays the signal into the cell. Gα\'s own GTPase activity ends the signal.',
        },
        {
          type: 'table',
          title: 'Second messengers',
          head: ['Class', 'Examples', 'Where they act'],
          rows: [
            ['**Hydrophobic** (membrane-associated)', '**DAG**', 'In the plasma membrane: docks PKC'],
            ['**Hydrophilic** (cytoplasmic)', '**cAMP**, **IP₃**, **Ca²⁺**', 'Diffuse through the cytosol'],
          ],
        },
        { type: 'svg', title: 'Gs, Gi and Gq', svg: gpcrSvg },
        { type: 'slide', n: 17, caption: 'Gs: adrenaline → adenylyl cyclase → cAMP → PKA; PDE degrades cAMP.', identify: ['β-adrenergic receptor', 'Gs', 'Adenylyl cyclase', 'cAMP', 'PKA', 'Phosphodiesterase'] },
        { type: 'slide', n: 18, caption: 'Gi slows cAMP formation; stimulatory and inhibitory receptors converge on adenylyl cyclase.', identify: ['Stimulatory receptor + Gs', 'Inhibitory receptor + Gi', 'Adenylyl cyclase'] },
        { type: 'slide', n: 21, caption: 'Gq: PLC cleaves PIP₂ into IP₃ (Ca²⁺ release from ER) and DAG (PKC docking).', identify: ['Gq', 'Phospholipase C', 'PIP₂', 'IP₃ receptor on ER', 'DAG', 'PKC'] },
        {
          type: 'p',
          text: '**Ca²⁺** acts through calcium-binding proteins. **Calmodulin (CaM)** changes shape when it binds Ca²⁺ and then activates partners such as **Ca²⁺/calmodulin-dependent kinase II (CaMKII)** (and myosin light-chain kinase in smooth muscle). **Kinases** add phosphates, **phosphatases** remove them, and the phosphorylation state switches proteins on or off.',
        },
        {
          type: 'table',
          title: 'Which receptor uses which G protein ("Qiss and Qiq till you\'re Siq of Sqs": α1 q, α2 i, β1 s, β2 s, M1 q, M2 i, M3 q, D1 s, D2 i, H1 q, H2 s, V1 q, V2 s)',
          head: ['Gq', 'Gi', 'Gs'],
          rows: [
            ['**α1** (vascular smooth muscle contraction)', '**α2** (↓ sympathetic outflow, ↓ insulin)', '**β1** (↑ HR, contractility, renin)'],
            ['**H1** (bronchoconstriction, itch)', '**M2** (↓ HR)', '**β2** (bronchodilation, vasodilation)'],
            ['**M1, M3** (M3: smooth muscle contraction, glands)', '**D2** (↓ prolactin, motor)', '**D1** (renal vasodilation)'],
            ['**V1** (vasoconstriction)', '**GABA-B**', '**H2** (gastric acid)'],
            ['**AT1** (angiotensin II), oxytocin, GnRH, TRH', 'Opioid (μ), somatostatin', '**V2** (kidney aquaporin); most peptide hormones: **TSH, LH, FSH, ACTH, glucagon, PTH, CRH, GHRH**'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Toxins and drugs that hijack G proteins',
          items: [
            '**Cholera toxin** ADP-ribosylates **Gαs** → locks it ON → ↑cAMP in enterocytes → CFTR opens → massive watery diarrhea.',
            '**Pertussis toxin** ADP-ribosylates **Gαi** → can\'t inhibit adenylyl cyclase → ↑cAMP (lymphocytosis, insulin release).',
            '**PDE inhibitors** keep messengers high: theophylline (cAMP, bronchodilation), milrinone (cAMP, inotropy), sildenafil (PDE5 → cGMP).',
            '**McCune-Albright**: mosaic activating **GNAS** (Gαs) mutation → café-au-lait spots, fibrous dysplasia, precocious puberty.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Half of all known drugs" act on GPCRs',
          text: 'Slide 15 says half of all drugs work through GPCRs. Current estimates are about **one-third** of FDA-approved drugs. Either way, the point stands: GPCRs are the single largest drug-target family.',
        },
      ],
    },
    {
      id: 'rtk',
      title: 'Enzyme-coupled receptors: the insulin receptor',
      nodes: [
        { type: 'slide', n: 29, caption: 'The insulin receptor tyrosine kinase: IRS → PI3K → PIP₃ → PDK1 → PKB (Akt).', identify: ['Insulin receptor (autophosphorylated)', 'IRS', 'PI 3-kinase', 'PIP₂ → PIP₃', 'PDK1', 'PKB/Akt', 'GLUT4 insertion'] },
        {
          type: 'list',
          title: 'Insulin signaling, step by step',
          ordered: true,
          items: [
            'Insulin binds; the receptor **phosphorylates itself** on tyrosines, creating a docking site for **IRS** (insulin receptor substrate).',
            'IRS activates **PI 3-kinase**, which phosphorylates **PIP₂ → PIP₃**.',
            'PIP₃ docks **PDK1** and **PKB (Akt)** together; PDK1 phosphorylates and activates PKB.',
            'Active PKB **increases glucose uptake** (GLUT4 insertion in muscle and fat) and **glycogen synthesis**; the pathway also stimulates protein synthesis.',
            { text: 'A parallel branch (**Grb2 → Ras → MAPK**) drives growth and gene expression.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Insulin resistance in one line',
          text: 'In type 2 diabetes and obesity, signaling **downstream of the receptor** (IRS phosphorylation on serines, reduced PI3K/Akt) is blunted, so GLUT4 stays in vesicles and muscle and fat take up less glucose, while the **MAPK** (growth) branch stays responsive. This helps explain why hyperinsulinemia is linked to **acanthosis nigricans** and other growth effects.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'membrane',
      title: 'The membrane and its transport proteins',
      nodes: [
        {
          type: 'p',
          text: 'The plasma membrane separates ICF from ECF, and transporters keep their compositions very different. Its core is a **phospholipid bilayer**: **hydrophilic heads** face water on both sides; **hydrophobic tails** face each other in the middle. That oily core is the barrier.',
        },
        { type: 'slide', n: 36, caption: 'ECF and ICF compositions differ because of membrane transport.', identify: ['High Na⁺, Cl⁻, Ca²⁺ outside', 'High K⁺, phosphate, protein inside'] },
        {
          type: 'table',
          title: 'Basic permeability: lipid solubility (partition coefficient)',
          head: ['Substance type', 'Examples', 'Crosses the bilayer?'],
          rows: [
            ['**Lipid-soluble** (hydrophobic, small)', 'O₂, CO₂, fatty acids, **steroid hormones**', 'Yes: **simple diffusion**, no transporter'],
            ['**Water-soluble** (hydrophilic, charged)', 'Ions, glucose, amino acids, peptides', 'Very poorly: need **transport proteins**, or endo/exocytosis'],
          ],
        },
        {
          type: 'table',
          title: 'Membrane proteins',
          head: ['Type', 'Attachment', 'Example'],
          rows: [
            ['**Integral**', 'Hydrophobic interactions; partial or **transmembrane** (access to both sides)', 'Most transporters'],
            ['**Peripheral**', 'Not embedded; loosely attached by electrostatic interactions', '**Ankyrin** (anchors RBC cytoskeleton to a transmembrane protein; defect → hereditary spherocytosis)'],
          ],
        },
        {
          type: 'table',
          title: 'Four classes of transport proteins',
          head: ['Class', 'How it works', 'Regulation', 'Speed', 'Example'],
          rows: [
            ['**Pores**', 'Always-open passage for one substance', '**No gate**; inserted or removed from the membrane', '**Fastest** (very high permeability)', '**Aquaporins**: AQP-2 inserted in collecting duct by **ADH (vasopressin)**'],
            ['**Channels**', 'Hydrophilic passage for specific ions', '**Gated**: voltage, ligand, stretch; always present in the membrane', 'Fast', 'Voltage-gated Na⁺ channel'],
            ['**Solute carriers**', 'Bind the substance, change shape, release it on the other side', 'Ligands, phosphorylation, or insertion (**GLUT4** by insulin)', '**Slow** (low permeability)', 'GLUTs (facilitated diffusion), SGLTs (secondary active)'],
            ['**ATP-dependent**', 'Use ATP directly', 'Various', 'Slow', 'P-type (**Na⁺/K⁺-ATPase**), V-type (acid secretion), ABC transporters'],
          ],
        },
        {
          type: 'table',
          title: 'Carrier-mediated transport: three signatures',
          head: ['Property', 'Meaning'],
          rows: [
            ['**Saturation**', 'Limited binding sites → rate plateaus at the **transport maximum (Tm)**, like Vmax'],
            ['**Stereospecificity**', 'Binds **D-glucose** but not L-glucose; L-amino acids'],
            ['**Competition**', 'Similar molecules compete (D-galactose inhibits D-glucose transport)'],
          ],
        },
        { type: 'slide', n: 46, caption: 'Carrier saturation: transport rate levels off at Tm; simple diffusion keeps rising.', identify: ['Simple diffusion (linear)', 'Carrier-mediated (saturates)', 'Transport maximum (Tm)'] },
        { type: 'slide', n: 47, caption: 'Renal glucose titration: filtered, reabsorbed and excreted glucose vs plasma glucose.', identify: ['Filtered load', 'Reabsorption plateaus at Tm', 'Threshold', 'Excretion begins'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Renal glucose: threshold and Tm',
          items: [
            'Glucose is reabsorbed in the **proximal tubule** by **SGLT2** (~90%) and **SGLT1** (~10%).',
            'At normal plasma glucose, **100%** of filtered glucose is reabsorbed.',
            'Lecture: glucosuria starts at a **threshold ~250 mg/dL**; all carriers saturated (**Tm**) at ~350. Board sources usually quote a threshold of **~180–200 mg/dL** and full saturation around **~375 mg/dL**; the gap between them is **splay** (nephrons saturate at different loads).',
            '**SGLT2 inhibitors** (-gliflozins) deliberately cause glucosuria: lower glucose, weight and BP, protect heart and kidneys; risks are **UTIs/genital mycotic infections** and **euglycemic DKA** (beyond).',
            '**Pregnancy** lowers the threshold (↑ GFR) → glucosuria without hyperglycemia (beyond).',
          ],
        },
        {
          type: 'table',
          title: 'ATP-dependent transporters',
          head: ['Group', 'Feature', 'Examples'],
          rows: [
            ['**P-type ATPases**', 'Phosphorylated during each cycle', '**Na⁺/K⁺-ATPase**, H⁺/K⁺-ATPase (gastric parietal cell; omeprazole target), Ca²⁺-ATPases (SERCA, PMCA; beyond)'],
            ['**V-type ATPases**', 'Proton pumps', 'Kidney **acid secretion** (α-intercalated cells); lysosome and osteoclast acidification (beyond)'],
            ['**ABC transporters**', 'ATP-binding cassette domains; 7 subgroups, 40+ transporters', 'Move Cl⁻, cholesterol, bile acids, **drugs**, iron, organic anions. **CFTR** (a Cl⁻ channel; cystic fibrosis), **MDR1/P-glycoprotein** (chemotherapy resistance), ABCA1 (Tangier) (beyond)'],
          ],
        },
      ],
    },
    {
      id: 'modes',
      title: 'Passive and active transport',
      nodes: [
        { type: 'svg', title: 'Modes of transport', svg: trSvg },
        {
          type: 'p',
          text: '**Passive** transport (diffusion) goes **down** the electrochemical gradient and needs no energy beyond the gradient itself. **Active** transport goes **up** the gradient and needs metabolic energy (ATP). Diffusion results from random thermal motion; net movement stops when the gradient is gone (equilibrium).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Fick\'s law for membranes: J = P · A · (C_A − C_B)',
          items: [
            '**J** = net diffusion rate; **C_A − C_B** = concentration gradient (the driving force).',
            '**A** = surface area: often limiting (alveoli, microvilli; **emphysema** destroys area).',
            '**P** = permeability, which **increases** with lipid solubility (partition coefficient K) and absolute temperature, and **decreases** with molecular radius, viscosity and **membrane thickness** (diffusion distance Δx; **pulmonary fibrosis** thickens it).',
          ],
        },
        {
          type: 'table',
          title: 'Three kinds of diffusion (lecture terminology)',
          head: ['Type', 'Route', 'Protein?', 'Saturable?'],
          rows: [
            ['**Simple diffusion**', 'Through the lipid bilayer (lipid-soluble substances)', 'No', 'No'],
            ['**Passive diffusion**', 'Water-soluble substances through a **pore or channel**', 'Pore/channel', 'Essentially no'],
            ['**Facilitated diffusion**', 'Carrier binds, changes conformation, releases on the other side', 'Carrier', '**Yes** (binding kinetics)'],
          ],
        },
        {
          type: 'table',
          title: 'Active transport',
          head: ['Type', 'Energy source', 'Examples'],
          rows: [
            ['**Primary active**', 'Transporter **hydrolyzes ATP itself** (ATPase, "pump")', '**Na⁺/K⁺-ATPase**: present in almost all cells; **3 Na⁺ out, 2 K⁺ in** (electrogenic); keeps ICF Na⁺ low and K⁺ high; cycles E1↔E2; **inhibited by cardiac glycosides (digoxin)**'],
            ['**Secondary active: symport (cotransport)**', 'Na⁺ moving **downhill** into the cell drags the partner uphill in the **same** direction', '**SGLT1** (intestine), **SGLT2** (kidney), Na⁺-amino acid, **Na⁺-K⁺-2Cl⁻ (NKCC)** in the kidney'],
            ['**Secondary active: antiport (exchange)**', 'Na⁺ moving in drives the partner **out**', '**Na⁺/Ca²⁺ exchanger** (keeps cytosolic Ca²⁺ low with Ca²⁺-ATPases), Na⁺/H⁺ exchanger (beyond)'],
          ],
        },
        { type: 'slide', n: 59, caption: 'Na⁺/K⁺-ATPase: 3 Na⁺ out, 2 K⁺ in per ATP.', identify: ['3 Na⁺ out', '2 K⁺ in', 'ATP hydrolysis', 'Ouabain/digitalis binding site'] },
        { type: 'slide', n: 61, caption: 'Secondary active transport: symport vs antiport.', identify: ['Symport (same direction)', 'Antiport (opposite direction)', 'Na⁺ gradient as energy'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How digoxin strengthens the heart (and why it is toxic)',
          text: 'Digoxin blocks the **Na⁺/K⁺-ATPase** → intracellular Na⁺ rises → the Na⁺ gradient driving the **Na⁺/Ca²⁺ exchanger** shrinks → **less Ca²⁺ leaves** the myocyte → more Ca²⁺ is stored in the SR → **stronger contraction** (positive inotropy). It also increases vagal tone (slows AV conduction). Toxicity: arrhythmias, nausea, **yellow-green vision**, and **hyperkalemia** (K⁺ can\'t re-enter cells); **hypokalemia worsens** toxicity because K⁺ competes with digoxin at the pump.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why oral rehydration solution works',
          text: 'Cholera opens CFTR and floods the gut with Cl⁻ and water, but **SGLT1** still works. Giving **glucose with Na⁺** (ORS) lets SGLT1 pull Na⁺ and glucose into enterocytes; water follows osmotically. This simple secondary active transport mechanism has saved millions of lives.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which receptor family produces the fastest response?',
      choices: [
        { text: 'G-protein-coupled receptors', why: 'Seconds (enzyme cascade).' },
        { text: 'Ion-channel-coupled receptors', why: 'Correct. Milliseconds.' },
        { text: 'Receptor tyrosine kinases', why: 'Minutes to hours.' },
        { text: 'Cytokine receptors', why: 'Transcriptional (slow).' },
        { text: 'Nuclear receptors', why: 'Hours (gene expression).' },
      ],
      answer: 1,
      explanation: 'Ligand-gated channels convert chemical to electrical signals in **milliseconds** (nicotinic AChR).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Activation of a Gq-coupled receptor directly activates which enzyme?',
      choices: [
        { text: 'Adenylyl cyclase', why: 'Gs.' },
        { text: 'Phospholipase C', why: 'Correct.' },
        { text: 'Guanylyl cyclase', why: 'NO or natriuretic peptides.' },
        { text: 'Phosphodiesterase', why: 'Breaks down cAMP.' },
        { text: 'JAK kinase', why: 'Cytokine receptors.' },
      ],
      answer: 1,
      explanation: '**Gq → PLC → PIP₂ → IP₃ + DAG**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'IP₃ raises cytosolic calcium by:',
      choices: [
        { text: 'Opening voltage-gated Ca²⁺ channels in the plasma membrane', why: 'Not IP₃\'s target.' },
        { text: 'Binding a ligand-gated Ca²⁺ channel on the endoplasmic reticulum', why: 'Correct.' },
        { text: 'Inhibiting SERCA', why: 'Not the mechanism.' },
        { text: 'Activating PKC', why: 'DAG + Ca²⁺ do that.' },
        { text: 'Reversing the Na⁺/Ca²⁺ exchanger', why: 'Not the mechanism.' },
      ],
      answer: 1,
      explanation: 'The **IP₃ receptor** is a Ca²⁺ channel on the ER.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which enzyme ends cAMP signaling?',
      choices: [
        { text: 'Adenylyl cyclase', why: 'Makes cAMP.' },
        { text: 'Protein kinase A', why: 'cAMP target.' },
        { text: 'Phosphodiesterase', why: 'Correct.' },
        { text: 'Phospholipase C', why: 'Gq pathway.' },
        { text: 'Protein phosphatase', why: 'Removes phosphates from proteins, not cAMP.' },
      ],
      answer: 2,
      explanation: '**PDE** hydrolyzes cAMP to AMP; PDE inhibitors (theophylline, milrinone) prolong the signal.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Cytokine receptors such as the EPO receptor signal through:',
      choices: [
        { text: 'Intrinsic tyrosine kinase activity', why: 'They have none.' },
        { text: 'JAK-STAT', why: 'Correct.' },
        { text: 'Gs-cAMP', why: 'GPCR pathway.' },
        { text: 'Ligand-gated ion flux', why: 'Ionotropic receptors.' },
        { text: 'Direct DNA binding of the receptor', why: 'Nuclear receptors.' },
      ],
      answer: 1,
      explanation: 'Associated **JAK** phosphorylates the receptor; **STATs** dock, dimerize and act as transcription factors.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which hormone acts through a receptor found in the nucleus bound to DNA even before ligand binding?',
      choices: [
        { text: 'Insulin', why: 'RTK.' },
        { text: 'Epinephrine', why: 'GPCR.' },
        { text: 'Thyroid hormone (T3)', why: 'Correct.' },
        { text: 'Glucagon', why: 'GPCR (Gs).' },
        { text: 'Growth hormone', why: 'Cytokine receptor (JAK-STAT).' },
      ],
      answer: 2,
      explanation: 'Steroid receptors move from cytoplasm to nucleus; **thyroid hormone receptors** sit on DNA already.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which transport protein has no gate and is regulated mainly by insertion into or removal from the membrane?',
      choices: [
        { text: 'Voltage-gated Na⁺ channel', why: 'Gated.' },
        { text: 'Aquaporin-2', why: 'Correct. A pore.' },
        { text: 'GLUT1', why: 'Carrier.' },
        { text: 'Na⁺/K⁺-ATPase', why: 'Pump.' },
        { text: 'SGLT2', why: 'Secondary active carrier.' },
      ],
      answer: 1,
      explanation: '**Pores** are always open; ADH inserts AQP-2 into collecting duct membranes.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which property is characteristic of carrier-mediated transport but not of simple diffusion?',
      choices: [
        { text: 'Movement down a concentration gradient', why: 'Both can.' },
        { text: 'Saturation at a transport maximum', why: 'Correct.' },
        { text: 'Dependence on surface area', why: 'Both.' },
        { text: 'Driven by random thermal motion', why: 'Diffusion.' },
        { text: 'Use of the lipid bilayer itself', why: 'Simple diffusion.' },
      ],
      answer: 1,
      explanation: 'Carriers show **saturation (Tm), stereospecificity and competition**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'According to Fick\'s law, which change would DECREASE the diffusion rate of a gas across a membrane?',
      choices: [
        { text: 'Increased surface area', why: 'Increases J.' },
        { text: 'Increased lipid solubility', why: 'Increases P.' },
        { text: 'Increased membrane thickness', why: 'Correct.' },
        { text: 'Larger concentration gradient', why: 'Increases J.' },
        { text: 'Higher temperature', why: 'Increases P.' },
      ],
      answer: 2,
      explanation: 'P ∝ 1/thickness: e.g., pulmonary fibrosis slows O₂ diffusion.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The Na⁺/K⁺-ATPase moves:',
      choices: [
        { text: '3 Na⁺ in, 2 K⁺ out', why: 'Reversed.' },
        { text: '3 Na⁺ out, 2 K⁺ in', why: 'Correct.' },
        { text: '2 Na⁺ out, 3 K⁺ in', why: 'Stoichiometry reversed.' },
        { text: '1 Na⁺ out, 1 K⁺ in', why: 'Would not be electrogenic.' },
        { text: 'Na⁺ and K⁺ both into the cell', why: 'That is NKCC.' },
      ],
      answer: 1,
      explanation: 'Net one positive charge out per cycle → **electrogenic**, contributes to negative Vm.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'SGLT2 in the proximal tubule is an example of:',
      choices: [
        { text: 'Primary active transport', why: 'Doesn\'t hydrolyze ATP.' },
        { text: 'Secondary active symport', why: 'Correct.' },
        { text: 'Secondary active antiport', why: 'Na⁺ and glucose move the same direction.' },
        { text: 'Facilitated diffusion', why: 'Glucose moves uphill.' },
        { text: 'Simple diffusion', why: 'Needs a carrier.' },
      ],
      answer: 1,
      explanation: 'Na⁺ moves downhill and carries glucose uphill **in the same direction**; the Na⁺ gradient comes from the Na⁺/K⁺-ATPase.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which molecule crosses the lipid bilayer by simple diffusion without a transporter?',
      choices: [
        { text: 'Glucose', why: 'Needs GLUT/SGLT.' },
        { text: 'Na⁺', why: 'Charged; needs channels.' },
        { text: 'Cortisol', why: 'Correct. Lipid-soluble steroid.' },
        { text: 'Insulin', why: 'Large peptide; binds a surface receptor.' },
        { text: 'Amino acids', why: 'Need carriers.' },
      ],
      answer: 2,
      explanation: 'Lipid-soluble molecules (O₂, CO₂, steroids) diffuse straight through.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 24-year-old man returning from a disaster-relief deployment has profuse "rice-water" diarrhea (~15 L/day) with no fever or blood. Stool culture grows comma-shaped organisms. The toxin\'s mechanism in enterocytes is:',
      choices: [
        { text: 'ADP-ribosylation of Gαs, locking adenylyl cyclase on → ↑cAMP → CFTR opens', why: 'Correct. Cholera toxin.' },
        { text: 'ADP-ribosylation of Gαi, removing inhibition of adenylyl cyclase', why: 'Pertussis toxin.' },
        { text: 'Activation of guanylyl cyclase → ↑cGMP', why: 'ETEC heat-stable toxin.' },
        { text: 'Inactivation of the 60S ribosome', why: 'Shiga toxin: bloody diarrhea.' },
        { text: 'Inhibition of the Na⁺/K⁺-ATPase', why: 'Not cholera\'s mechanism.' },
      ],
      answer: 0,
      explanation: 'Gαs stuck ON → **cAMP/PKA** → Cl⁻ and water secretion. Treat with **oral rehydration**: SGLT1 still works.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old man with type 2 diabetes is started on a new drug. His glucose and weight fall, but he develops a genital yeast infection; urine dipstick shows 4+ glucose with a plasma glucose of 140 mg/dL. Which transporter is the drug target?',
      choices: [
        { text: 'GLUT4 in muscle', why: 'Insulin-regulated facilitated diffusion.' },
        { text: 'SGLT2 in the proximal tubule', why: 'Correct.' },
        { text: 'SGLT1 in the intestine', why: 'Mainly intestinal glucose uptake.' },
        { text: 'GLUT2 in the β-cell', why: 'Glucose sensing.' },
        { text: 'Na⁺/K⁺-ATPase', why: 'Not the target.' },
      ],
      answer: 1,
      explanation: '**SGLT2 inhibitors** block ~90% of proximal glucose reabsorption → glucosuria at normal plasma glucose → UTI/yeast risk.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'An 80-year-old woman on digoxin for atrial fibrillation and heart failure starts a thiazide diuretic. A week later she has nausea, sees yellow halos around lights and has frequent PVCs. Serum K⁺ is 2.9 mEq/L. Why did toxicity appear?',
      choices: [
        { text: 'Hypokalemia increases digoxin binding to the Na⁺/K⁺-ATPase', why: 'Correct.' },
        { text: 'Thiazides block P-glycoprotein', why: 'Not the main interaction.' },
        { text: 'Hypokalemia activates the Na⁺/Ca²⁺ exchanger to remove Ca²⁺', why: 'Opposite of the toxic mechanism.' },
        { text: 'Digoxin is a Gq agonist', why: 'It inhibits a pump.' },
        { text: 'Thiazides increase digoxin metabolism', why: 'Digoxin is renally cleared.' },
      ],
      answer: 0,
      explanation: 'K⁺ and digoxin compete at the pump\'s extracellular site; **low K⁺ → more pump inhibition** → Ca²⁺ overload → arrhythmias.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 26-year-old woman at 24 weeks\' gestation has 2+ glucosuria on a routine dipstick. Fasting glucose is 78 mg/dL and a glucose tolerance test is normal. What best explains the glucosuria?',
      choices: [
        { text: 'Gestational diabetes', why: 'Glucose tests are normal.' },
        { text: 'Increased GFR raises filtered glucose load beyond reabsorptive capacity in some nephrons', why: 'Correct.' },
        { text: 'SGLT2 gain-of-function mutation', why: 'Would reduce glucosuria.' },
        { text: 'Insulin resistance in muscle', why: 'Plasma glucose would rise.' },
        { text: 'Laboratory error', why: 'A common, real phenomenon.' },
      ],
      answer: 1,
      explanation: 'Carriers **saturate** (Tm): GFR rises ~50% in pregnancy, so filtered load exceeds Tm in some nephrons even at normal glucose.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 55-year-old man has a hemoglobin of 19.5 g/dL, itching after hot showers, splenomegaly and low serum EPO. A mutation in which signaling molecule is most likely?',
      choices: [
        { text: 'JAK2', why: 'Correct. V617F, polycythemia vera.' },
        { text: 'Gαs', why: 'McCune-Albright.' },
        { text: 'IRS-1', why: 'Insulin signaling.' },
        { text: 'BCR-ABL', why: 'CML (high WBC).' },
        { text: 'EPO receptor loss of function', why: 'Would cause anemia.' },
      ],
      answer: 0,
      explanation: 'Constitutive **JAK2** activity drives red cell production without EPO (so EPO is low). Ruxolitinib is a JAK inhibitor.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 48-year-old man with a BMI of 38 has dark, velvety skin in his axillae and neck. Fasting insulin is very high, with glucose 118 mg/dL. Which step is primarily impaired in his skeletal muscle?',
      choices: [
        { text: 'Insulin binding to its receptor', why: 'Receptor binding is usually normal.' },
        { text: 'Post-receptor IRS → PI3K → Akt signaling, reducing GLUT4 insertion', why: 'Correct.' },
        { text: 'Gq signaling', why: 'Insulin uses an RTK.' },
        { text: 'GLUT2 expression', why: 'Liver/β-cell transporter.' },
        { text: 'Na⁺/K⁺-ATPase activity', why: 'Not the defect.' },
      ],
      answer: 1,
      explanation: 'Insulin resistance = blunted **PI3K/Akt**; the MAPK (growth) branch still responds, contributing to **acanthosis nigricans**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 6-week-old infant has paroxysmal coughing spells followed by an inspiratory whoop and post-tussive vomiting. CBC shows a marked lymphocytosis. The toxin responsible acts on:',
      choices: [
        { text: 'Gαs, keeping it on', why: 'Cholera toxin.' },
        { text: 'Gαi, preventing it from inhibiting adenylyl cyclase', why: 'Correct. Pertussis toxin.' },
        { text: 'EF-2', why: 'Diphtheria toxin.' },
        { text: 'SNARE proteins', why: 'Botulinum/tetanus.' },
        { text: 'Gαq', why: 'Not pertussis.' },
      ],
      answer: 1,
      explanation: 'Pertussis toxin ADP-ribosylates **Gαi** → disinhibits adenylyl cyclase → ↑cAMP (lymphocytosis from impaired chemokine signaling).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 4-year-old boy with fatigue, jaundice and splenomegaly has spherocytes on smear and increased RBC osmotic fragility. Sequencing shows a mutation in ankyrin. Ankyrin is best classified as a:',
      choices: [
        { text: 'Transmembrane carrier', why: 'It doesn\'t cross the membrane.' },
        { text: 'Peripheral membrane protein anchoring the cytoskeleton to an integral protein', why: 'Correct.' },
        { text: 'Pore', why: 'Not a transport protein.' },
        { text: 'P-type ATPase', why: 'Not a pump.' },
        { text: 'Nuclear receptor', why: 'Not a receptor.' },
      ],
      answer: 1,
      explanation: 'The lecture\'s example of a **peripheral protein**: ankyrin links spectrin to band 3. Defects → membrane loss → spherocytes (**hereditary spherocytosis**).',
      omm: false,
    },
  ],
}
