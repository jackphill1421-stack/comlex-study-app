// Source: FMM4/Physiology_export (1).zip › PHY#42 - Gastrointestinal secretions - Fall 2026.pptx — Fruzsina K. Johnson, M.D. (46 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const pzSvg = `<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parietal cell regulation and acid secretion with drug targets. On the basolateral (blood) side: the vagus releases acetylcholine onto M3 muscarinic receptors (Gq, raising intracellular calcium; blocked by atropine). Gastrin from antral G cells reaches the cell through the blood and binds CCK-B receptors (Gq, calcium). Histamine from neighboring ECL cells binds H2 receptors (Gs, cAMP and protein kinase A; blocked by famotidine and cimetidine). Somatostatin from D cells and prostaglandin E2 act on Gi-coupled receptors to inhibit adenylyl cyclase; misoprostol is a prostaglandin analog. Calcium and cAMP signals converge and potentiate each other, causing tubulovesicles carrying H+/K+-ATPase to fuse with the apical canalicular membrane. Inside the cell, carbonic anhydrase converts CO2 and water to H+ and bicarbonate. H+ is pumped into the lumen by the H+/K+-ATPase, the final common pathway, which is irreversibly blocked by proton pump inhibitors; K+ recycles through apical K+ channels and Cl− follows through apical Cl− channels, so HCl enters the gastric lumen at pH about 1. Bicarbonate leaves the basolateral side in exchange for chloride, producing the alkaline tide, a rise in blood and urine pH after meals.">
<style>.pz-t{fill:var(--ink);font-size:13px;font-weight:700}.pz-h{fill:var(--ink);font-size:10.5px;font-weight:700}.pz-v{fill:var(--ink);font-size:10px}.pz-s{fill:var(--muted);font-size:9.5px}.pz-d{fill:var(--c1);font-size:9.5px;font-weight:700}</style>
<defs><marker id="pz-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="pz-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="pz-t" x="340" y="18" text-anchor="middle">Parietal cell: three stimulators, one pump, many drug targets</text>
<rect x="230" y="40" width="280" height="340" rx="16" fill="var(--fill5)" stroke="var(--c4)" stroke-width="1.6"/>
<text class="pz-h" x="370" y="58" text-anchor="middle">PARIETAL CELL</text>
<text class="pz-s" x="115" y="36" text-anchor="middle">Blood / basolateral</text>
<text class="pz-s" x="600" y="36" text-anchor="middle">Gastric lumen / apical</text>
<rect x="14" y="64" width="150" height="38" rx="6" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="22" y="79" text-anchor="start">Vagus (ACh)</text>
<text class="pz-s" x="22" y="94" text-anchor="start">direct neural</text>
<rect x="210" y="71" width="44" height="22" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.6"/>
<text class="pz-h" x="232" y="86" text-anchor="middle">M3</text>
<line x1="164" y1="82" x2="207" y2="82" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-v" x="262" y="86" text-anchor="start">Gq → ↑ Ca²⁺</text>
<text class="pz-d" x="186" y="68" text-anchor="middle">atropine</text>
<rect x="14" y="124" width="150" height="38" rx="6" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="22" y="139" text-anchor="start">G cell → gastrin</text>
<text class="pz-s" x="22" y="154" text-anchor="start">endocrine (blood)</text>
<rect x="210" y="131" width="44" height="22" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.6"/>
<text class="pz-h" x="232" y="146" text-anchor="middle">CCK-B</text>
<line x1="164" y1="142" x2="207" y2="142" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-v" x="262" y="146" text-anchor="start">Gq → ↑ Ca²⁺</text>
<rect x="14" y="184" width="150" height="38" rx="6" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="22" y="199" text-anchor="start">ECL cell → histamine</text>
<text class="pz-s" x="22" y="214" text-anchor="start">paracrine</text>
<rect x="210" y="191" width="44" height="22" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.6"/>
<text class="pz-h" x="232" y="206" text-anchor="middle">H2</text>
<line x1="164" y1="202" x2="207" y2="202" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-v" x="262" y="206" text-anchor="start">Gs → ↑ cAMP → PKA</text>
<text class="pz-d" x="186" y="188" text-anchor="middle">H2 blockers</text>
<rect x="14" y="244" width="150" height="38" rx="6" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="22" y="259" text-anchor="start">D cell SST, PGE₂</text>
<text class="pz-s" x="22" y="274" text-anchor="start">paracrine (inhibit)</text>
<rect x="210" y="251" width="44" height="22" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.6"/>
<text class="pz-h" x="232" y="266" text-anchor="middle">Gi</text>
<line x1="164" y1="262" x2="207" y2="262" stroke="var(--c1)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-v" x="262" y="266" text-anchor="start">Gi ⊣ adenylyl cyclase</text>
<text class="pz-d" x="186" y="248" text-anchor="middle">misoprostol (+)</text>
<line x1="360" y1="86" x2="376" y2="150" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#pz-ar)"/>
<line x1="345" y1="146" x2="374" y2="156" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#pz-ar)"/>
<line x1="372" y1="198" x2="382" y2="176" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#pz-ar)"/>
<line x1="380" y1="256" x2="374" y2="180" stroke="var(--c1)" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#pz-bar)"/>
<rect x="372" y="150" width="94" height="24" rx="6" fill="var(--paper)" stroke="var(--c4)" stroke-width="1"/>
<text class="pz-h" x="419" y="166" text-anchor="middle">Ca²⁺ + cAMP</text>
<text class="pz-s" x="419" y="190" text-anchor="middle">synergize →</text>
<text class="pz-s" x="419" y="202" text-anchor="middle">pumps inserted</text>
<rect x="262" y="306" width="200" height="40" rx="6" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="362" y="322" text-anchor="middle">CO₂ + H₂O → H⁺ + HCO₃⁻</text>
<text class="pz-s" x="362" y="337" text-anchor="middle">carbonic anhydrase II</text>
<circle cx="230" cy="326" r="11" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.6"/>
<line x1="262" y1="330" x2="166" y2="344" stroke="var(--c3)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<line x1="150" y1="312" x2="222" y2="316" stroke="var(--c3)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-v" x="112" y="312" text-anchor="middle">Cl⁻ in</text>
<text class="pz-h" x="98" y="356" text-anchor="middle">HCO₃⁻ out →</text>
<text class="pz-s" x="98" y="370" text-anchor="middle">“alkaline tide”</text>
<rect x="488" y="118" width="44" height="24" rx="5" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.8"/>
<text class="pz-h" x="488" y="112" text-anchor="start">H⁺/K⁺-ATPase</text>
<rect x="488" y="228" width="44" height="24" rx="5" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.8"/>
<text class="pz-h" x="488" y="222" text-anchor="start">Cl⁻ channel</text>
<rect x="488" y="278" width="44" height="24" rx="5" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.8"/>
<text class="pz-h" x="488" y="272" text-anchor="start">K⁺ channel</text>
<line x1="450" y1="306" x2="486" y2="140" stroke="var(--c1)" stroke-width="1.5" marker-end="url(#pz-ar)"/>
<text class="pz-h" x="472" y="262" text-anchor="middle">H⁺</text>
<line x1="534" y1="124" x2="596" y2="124" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#pz-ar)"/>
<text class="pz-h" x="612" y="128" text-anchor="middle">H⁺</text>
<line x1="596" y1="138" x2="536" y2="138" stroke="var(--c2)" stroke-width="1.4" marker-end="url(#pz-ar)"/>
<text class="pz-h" x="612" y="142" text-anchor="middle">K⁺</text>
<line x1="534" y1="240" x2="596" y2="240" stroke="var(--c3)" stroke-width="1.6" marker-end="url(#pz-ar)"/>
<text class="pz-h" x="612" y="244" text-anchor="middle">Cl⁻</text>
<line x1="534" y1="290" x2="596" y2="290" stroke="var(--c2)" stroke-width="1.4" marker-end="url(#pz-ar)"/>
<text class="pz-s" x="612" y="294" text-anchor="middle">K⁺</text>
<text class="pz-d" x="540" y="164" text-anchor="start">PPIs (irreversible,</text>
<text class="pz-d" x="540" y="176" text-anchor="start">final common path)</text>
<rect x="540" y="316" width="130" height="44" rx="6" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="pz-h" x="605" y="334" text-anchor="middle">HCl, pH ~1</text>
<text class="pz-s" x="605" y="350" text-anchor="middle">gastric juice pH 2–3</text>
<text class="pz-s" x="370" y="400" text-anchor="middle">Also from parietal cells: intrinsic factor (B₁₂ absorption in ileum) — lost in autoimmune gastritis and gastrectomy.</text>
</svg>`

export default {
  summary: [
    'Saliva (~1.5 L/day) is made in two steps: **acinar cells** secrete an **isotonic**, plasma-like primary fluid (with amylase); **duct cells** reabsorb **Na⁺ and Cl⁻** (and secrete **K⁺ and HCO₃⁻**) but are **water-impermeable**, so final saliva is **always hypotonic**. At **high flow**, there is less time for modification, so saliva gets closer to plasma (↑ Na⁺, Cl⁻, osmolality); HCO₃⁻ stays high.',
    'Salivary glands are unusual: **both parasympathetic and sympathetic stimulate secretion**. Parasympathetic (**M3 → Ca²⁺**, plus VIP) gives large volumes of watery saliva and vasodilation; sympathetic (**β → cAMP**) gives smaller amounts rich in amylase/mucus. Parotid: **CN IX → otic ganglion**; submandibular/sublingual: **CN VII (chorda tympani) → submandibular ganglion**.',
    'Gastric products: **parietal cells** → **HCl** and **intrinsic factor** (required for B₁₂ absorption in the ileum); **chief cells** → **pepsinogen** (activated by acid) and **gastric lipase**; mucous cells → **mucus and HCO₃⁻**; **G cells** (antrum) → gastrin; **D cells** → somatostatin; **ECL cells** → histamine. **Body/fundus secretes acid; antrum secretes gastrin.**',
    'Parietal cell: **carbonic anhydrase** makes H⁺ and HCO₃⁻; **H⁺/K⁺-ATPase** pumps H⁺ out (target of **PPIs**, the final common pathway); Cl⁻ follows; HCO₃⁻ leaves basolaterally in exchange for Cl⁻ → **alkaline tide**. Three stimulators: **ACh (M3, Gq/Ca²⁺)**, **gastrin (CCK-B, Gq/Ca²⁺)**, **histamine (H2, Gs/cAMP)**; they **potentiate** each other. Inhibitors: **somatostatin and PGE₂ (Gi)**.',
    'Phases: **cephalic** (~30%; vagus: ACh on parietal cells, GRP on G cells, histamine), **gastric** (~60%; distension + peptides → gastrin, vagovagal and ENS reflexes) and **intestinal** (~10% stimulation; mostly inhibition via secretin, GIP, somatostatin and enterogastric reflexes). Low antral pH → **somatostatin** → ↓ gastrin (negative feedback).',
  ],
  sections: [
    {
      id: 'saliva',
      title: 'Salivary glands and saliva',
      nodes: [
        {
          type: 'list',
          items: [
            'GI secretions contain **water** (aqueous medium for enzymes), **electrolytes** (osmotic gradients that move water), **digestive enzymes** and other proteins (mucins, IgA, growth factors). Stimuli are called **secretagogues** (neural, endocrine, paracrine).',
            'Three paired major glands make ~90% of saliva: **parotid** (serous, watery, amylase), **submandibular** (mixed; largest share at rest), **sublingual** (mostly mucous). Minor glands in the lips, cheeks and tongue make the rest.',
            'Saliva lubricates, starts starch and fat digestion, buffers acid (HCO₃⁻), protects teeth and mucosa, and has antimicrobial proteins.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Overview of salivary secretion: about 1.5 L/day from relatively small glands; saliva is hypotonic and K⁺-rich compared with plasma, and is regulated mainly by parasympathetic nerves.', identify: ['Parotid', 'Submandibular', 'Sublingual', 'Ducts'] },
        { type: 'slide', n: 7, caption: 'Autonomic innervation of the salivary glands: parasympathetic CN IX → otic ganglion → auriculotemporal nerve (parotid); CN VII → submandibular ganglion → submandibular and sublingual glands (via the lingual nerve); sympathetics from the superior cervical ganglion.', identify: ['CN IX / lesser petrosal', 'Otic ganglion', 'Auriculotemporal nerve', 'Chorda tympani (VII)', 'Submandibular ganglion', 'Superior cervical ganglion'] },
        {
          type: 'table',
          title: 'Parasympathetic pathways to the salivary glands',
          head: ['Gland', 'Nucleus → nerve', 'Ganglion', 'Postganglionic route'],
          rows: [
            ['**Parotid**', 'Inferior salivatory nucleus → **CN IX** → tympanic n. → **lesser petrosal n.**', '**Otic**', 'Hitchhikes on **auriculotemporal n.** (V3)'],
            ['**Submandibular, sublingual**', 'Superior salivatory nucleus → **CN VII** → **chorda tympani** (joins **lingual n.**, V3)', '**Submandibular**', 'Directly to submandibular gland; via lingual n. to sublingual'],
          ],
          caption: 'Sympathetic: T1–T2 → superior cervical ganglion → along external carotid branches.',
          beyondLecture: true,
        },
        { type: 'slide', n: 9, caption: 'Salivary gland structure: acini (secretory end pieces with myoepithelial cells) drain into intercalated ducts → striated ducts → interlobular ducts → main duct; ducts modify the primary secretion.', identify: ['Acinus', 'Myoepithelial cell', 'Intercalated duct', 'Striated duct', 'Excretory duct'] },
        {
          type: 'table',
          title: 'Salivary proteins',
          head: ['Protein', 'Function'],
          rows: [
            ['**α-Amylase (ptyalin)**', 'Starts starch digestion; **inactivated by gastric acid** (pancreatic amylase finishes the job)'],
            ['**Lingual lipase** (von Ebner glands)', 'Starts triglyceride digestion; acid pH optimum, works in the stomach; important in infants'],
            ['**Haptocorrin (R protein, TC-I)**', '**Binds B₁₂ and protects it from stomach acid**; released by pancreatic proteases in the duodenum'],
            ['**Lysozyme**', 'Breaks bacterial cell walls'],
            ['**Lactoferrin**', 'Binds iron → inhibits microbes'],
            ['**IgA** (secretory)', 'Antibacterial and antiviral'],
            ['**Proline-rich proteins**', 'Enamel formation; antimicrobial'],
            ['**Mucins**', 'Lubrication'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Two-stage model of saliva formation: acinar cells secrete an isotonic, amylase-containing primary secretion; duct cells reabsorb Na⁺ and Cl⁻ (and secrete K⁺ and HCO₃⁻), producing hypotonic final saliva.', identify: ['Acinus: isotonic primary secretion', 'Striated duct: modification', 'Na⁺, Cl⁻ reabsorbed', 'K⁺, HCO₃⁻ secreted'] },
        { type: 'slide', n: 14, caption: 'Ion transport in salivary acinar and duct cells: acinar Cl⁻ secretion via the basolateral Na⁺-K⁺-2Cl⁻ cotransporter and apical Cl⁻ channels drives fluid secretion; duct cells reabsorb Na⁺ (ENaC, Na⁺/H⁺ exchange) and Cl⁻ and secrete K⁺ and HCO₃⁻.', identify: ['Acinar cell', 'Duct cell', 'Na⁺ and Cl⁻ reabsorption', 'K⁺ and HCO₃⁻ secretion'] },
        { type: 'slide', n: 15, caption: 'Salivary ion concentrations vs flow rate: at low flow, more time for ductal reabsorption → lower Na⁺/Cl⁻ and more hypotonic; at high flow, Na⁺/Cl⁻ rise but saliva stays hypotonic. K⁺ and HCO₃⁻ stay above plasma.', identify: ['Flow rate', 'Na⁺', 'Cl⁻', 'K⁺', 'HCO₃⁻', 'Plasma values'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why saliva is hypotonic, and why flow rate matters',
          text: 'Duct cells reabsorb NaCl but have **tight junctions that block water**, so solute leaves without water, and the fluid becomes dilute. Ductal transport takes time: at **low flow** the ducts nearly finish the job (very low Na⁺, Cl⁻); at **high flow** fluid rushes past, so Na⁺, Cl⁻ and osmolality rise toward (but never reach) plasma. **HCO₃⁻ rises** with stimulation because secretion of HCO₃⁻ is itself stimulated. **Aldosterone** acts on ducts like on the collecting duct: ↑ Na⁺ reabsorption and K⁺ secretion.',
        },
        { type: 'slide', n: 16, caption: 'Osmolality increases with flow rate but never reaches plasma osmolality.', identify: ['Saliva osmolality', 'Rate of secretion', 'Plasma osmolality'] },
        { type: 'slide', n: 17, caption: 'Both autonomic divisions stimulate salivary secretion: parasympathetic ACh (M3 → IP₃/Ca²⁺) and VIP/substance P produce large amounts of watery saliva; sympathetic NE (β → cAMP) produces amylase-rich saliva.', identify: ['Parasympathetic: ACh, M3', 'Ca²⁺', 'Watery saliva', 'Sympathetic: NE, β receptor', 'cAMP', 'Amylase-rich'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Salivary clinical pearls',
          items: [
            'Stimuli: conditioned reflexes, food, smell, taste, nausea, chewing. Inhibitors: **sleep, fatigue, fear, dehydration** and **anticholinergics** (atropine, TCAs, antihistamines) → **xerostomia**.',
            '**Pilocarpine/cevimeline** (muscarinic agonists) treat dry mouth in **Sjögren syndrome** (anti-Ro/La) and after head and neck radiation.',
            '**Mumps** parotitis, **sialolithiasis** (most often **submandibular** duct: mucous, alkaline, uphill flow) → pain and swelling with meals.',
            'Fluoride secreted in saliva helps prevent caries.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gastric-products',
      title: 'Gastric secretions and gastric glands',
      nodes: [
        {
          type: 'list',
          items: [
            'Stomach functions: **storage**, **acid** to kill microbes and activate pepsinogen, **intrinsic factor** for B₁₂, **mucus and HCO₃⁻** for protection, **digestion** (pepsin, gastric lipase), and controlled **delivery** to the duodenum.',
            'For COMLEX: the **body/fundus (oxyntic glands)** secretes **HCl, IF, pepsinogen and gastric lipase**; the **antrum (pyloric glands)** secretes **gastrin** (G cells) and **somatostatin** (D cells) plus mucus.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Division of gastric secretory functions: oxyntic glands in the fundus/body contain parietal and chief cells; pyloric glands in the antrum contain G cells and D cells.', identify: ['Fundus/body (oxyntic glands)', 'Antrum (pyloric glands)', 'Parietal cell', 'Chief cell', 'G cell'] },
        { type: 'slide', n: 22, caption: 'Important gastric secretory products, their cellular sources and functions (Barrett Table 3-1).', identify: ['HCl (parietal)', 'Intrinsic factor (parietal)', 'Pepsinogen (chief)', 'Mucus, HCO₃⁻ (surface cells)', 'Gastrin (G)', 'Histamine (ECL)', 'Somatostatin (D)'] },
        {
          type: 'table',
          title: 'Cells of the gastric gland',
          head: ['Cell', 'Location', 'Product', 'Role'],
          rows: [
            ['**Surface mucous** and **mucous neck cells**', 'Surface, gland neck (neck has stem cells)', '**Mucus, HCO₃⁻**, trefoil factors', 'Mucus–HCO₃⁻ barrier (pH ~7 at the cell surface)'],
            ['**Parietal (oxyntic)**', 'Body/fundus, upper gland', '**HCl, intrinsic factor**', 'Kill microbes, activate pepsinogen; B₁₂ absorption'],
            ['**Chief (peptic)**', 'Body/fundus, gland base', '**Pepsinogen, gastric lipase**', 'Protein and fat digestion'],
            ['**ECL**', 'Body/fundus glands', '**Histamine**', 'Paracrine stimulus of parietal cells'],
            ['**G**', '**Antrum**', '**Gastrin**', 'Endocrine stimulus of acid'],
            ['**D**', 'Antrum (and body)', '**Somatostatin**', 'Paracrine inhibition'],
          ],
        },
        {
          type: 'list',
          items: [
            '**HCl**: secreted at **pH ~1**; mixed gastric juice pH 2–3. Kills most ingested pathogens, helps break down food and **activates pepsinogen** to pepsin.',
            '**Intrinsic factor**: B₁₂-binding glycoprotein from parietal cells; the **IF–B₁₂ complex resists digestion** and is taken up by receptors (cubilin) in the **terminal ileum**. **Absolutely required** for B₁₂ absorption (except tiny amounts by passive diffusion with megadoses).',
            '**Pepsin**: from **chief cells** as **pepsinogen**; acid cleaves it to pepsin, which then activates more pepsinogen (autocatalysis). An **endopeptidase** with acid pH optimum; **inactivated above pH ~5** in the duodenum. Not essential (pancreatic proteases suffice).',
            '**Gastric lipase**: chief cells; acid pH optimum (3–6); digests triglycerides with **short/medium-chain fatty acids** without bile salts; important for **breast-milk fat in infants** and in pancreatic insufficiency.',
            '**Mucus and HCO₃⁻**: from surface and neck mucous cells; form a gel that keeps the epithelial surface near neutral pH.',
          ],
        },
        { type: 'slide', n: 24, caption: 'Intrinsic factor: a B₁₂-binding protein secreted by parietal cells; protects B₁₂ from digestion and is absolutely required for B₁₂ absorption in the ileum.', identify: ['Vitamin B₁₂ (cobalamin)', 'Intrinsic factor', 'Parietal cell', 'Ileal absorption'] },
        { type: 'slide', n: 25, caption: 'B₁₂ handling: haptocorrin binds B₁₂ in the stomach; pancreatic proteases release it in the duodenum; it binds intrinsic factor and the complex is absorbed in the terminal ileum.', identify: ['Haptocorrin (R protein)', 'Pancreatic proteases', 'IF–B₁₂ complex', 'Terminal ileum'] },
        {
          type: 'callout',
          variant: 'note',
          title: '"Pernicious anemia" is the autoimmune cause',
          text: 'Slide 25 groups gastrectomy and mucosal injury under pernicious anemia "(can be autoimmune)". Strictly, **pernicious anemia** means **autoimmune atrophic gastritis** (anti-parietal cell and **anti-intrinsic factor** antibodies; body/fundus atrophy, antrum spared, achlorhydria with **high gastrin**, ↑ gastric carcinoid and adenocarcinoma risk). Gastrectomy and gastric bypass cause **B₁₂ deficiency** by the same mechanism (no IF) but aren’t called pernicious anemia. Other causes: ileal resection/**Crohn disease**, **SIBO**, **D. latum**, **metformin**, PPIs (↓ release from food), strict vegan diet. B₁₂ deficiency → **megaloblastic anemia + subacute combined degeneration** (dorsal columns, lateral corticospinal tracts) with **↑ methylmalonic acid and homocysteine**.',
          beyondLecture: true,
        },
        { type: 'slide', n: 26, caption: 'Pepsin: chief cells secrete inactive pepsinogen; acid (H⁺) activates it to pepsin, an endopeptidase that breaks proteins into smaller peptides.', identify: ['Chief cell', 'Pepsinogen', 'H⁺', 'Pepsin', 'Endopeptidase'] },
        { type: 'slide', n: 27, caption: 'Gastric (and lingual) lipase: acid pH optimum; hydrolyzes short- and medium-chain triglycerides without bile salts; especially important for breast-milk digestion in infants.', identify: ['Lingual lipase', 'Gastric lipase', 'Short/medium-chain fatty acids'] },
        { type: 'slide', n: 28, caption: 'Mucus–bicarbonate barrier: surface and neck mucous cells secrete mucus and HCO₃⁻; the gel layer keeps the cell surface near pH 7 while the lumen is pH ~2.', identify: ['Mucus layer', 'HCO₃⁻', 'Surface epithelium', 'pH gradient'] },
        { type: 'slide', n: 31, caption: 'Gastric wall in the body: gastric pits lead into oxyntic glands in the mucosa; a histologic section shows pits, glands, lamina propria and muscularis mucosae.', identify: ['Gastric pit', 'Gastric gland', 'Lamina propria', 'Muscularis mucosae'] },
        { type: 'slide', n: 32, caption: 'Oxyntic gland from the fundus/body: surface mucous cells, mucous neck cells, parietal cells (upper gland), ECL cells and chief cells (base).', identify: ['Surface mucous cells', 'Mucous neck cells', 'Parietal cells', 'ECL cell', 'Chief cells'] },
        { type: 'slide', n: 33, caption: 'EC vs ECL cells: enterochromaffin cells in the intestinal mucosa secrete serotonin (ENS sensory function); enterochromaffin-like cells in gastric glands secrete histamine (paracrine stimulus of acid).', identify: ['EC cell → 5-HT', 'ECL cell → histamine', 'Parietal cell'] },
      ],
    },
    {
      id: 'acid',
      title: 'Molecular mechanism of acid secretion',
      nodes: [
        { type: 'svg', title: 'Parietal cell signaling, transport and drug targets', svg: pzSvg },
        {
          type: 'list',
          items: [
            '**Carbonic anhydrase II** makes H⁺ and HCO₃⁻ from CO₂ and water inside the cell.',
            '**H⁺/K⁺-ATPase** (primary active) pumps H⁺ into the lumen in exchange for K⁺; K⁺ recycles out through apical K⁺ channels. This is the **final common pathway** and the target of **PPIs**.',
            '**Cl⁻** exits through apical Cl⁻ channels (the lecture names CFTR), so the net product is HCl.',
            '**HCO₃⁻** leaves across the basolateral membrane via the **Cl⁻/HCO₃⁻ exchanger** (bringing in the Cl⁻ that is secreted). Gastric venous blood becomes alkaline: the **alkaline tide** (post-meal rise in blood and urine pH); some of this HCO₃⁻ reaches the surface epithelium in the mucosal circulation and supports mucosal protection.',
            'Basolateral **Na⁺/K⁺-ATPase** maintains gradients.',
            'At rest, pumps sit in **tubulovesicles**; stimulation makes them **fuse with the canalicular membrane**, hugely expanding the apical surface and pump density.',
          ],
        },
        { type: 'slide', n: 35, caption: 'Parietal cell transport: carbonic anhydrase generates H⁺ and HCO₃⁻; H⁺/K⁺-ATPase pumps H⁺ into the lumen; Cl⁻ exits through apical channels; HCO₃⁻ leaves basolaterally in exchange for Cl⁻ (alkaline tide).', identify: ['Carbonic anhydrase', 'H⁺/K⁺-ATPase', 'Apical Cl⁻ channel', 'Cl⁻/HCO₃⁻ exchanger', 'Na⁺/K⁺-ATPase'] },
        { type: 'slide', n: 36, caption: 'Parietal cell receptors and morphologic change: at rest pumps are in tubulovesicles; stimulation (ACh-M3 and gastrin-CCK-B via Ca²⁺; histamine-H2 via cAMP) inserts them into the expanded canalicular membrane.', identify: ['Resting: tubulovesicles', 'Secreting: canaliculi', 'M3', 'CCK-B', 'H2'] },
        { type: 'slide', n: 38, caption: 'Signal transduction in the parietal cell: M3 and CCK2 receptors raise cytosolic Ca²⁺; H2 receptors raise cAMP; PGE₂ and somatostatin act through Gi to inhibit adenylyl cyclase.', identify: ['ACh (M3)', 'Gastrin (CCK2)', 'Histamine (H2)', 'PGE₂ and somatostatin (Gi)', 'H⁺/K⁺-ATPase'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Potentiation: why H2 blockers reduce acid from every stimulus',
          text: 'The Ca²⁺ pathway (ACh, gastrin) and the cAMP pathway (histamine) **potentiate** each other: together they produce more acid than the sum of each alone. Gastrin acts mostly **through ECL histamine release**, and ACh also releases histamine. So blocking H2 receptors removes the potentiation and lowers acid driven by gastrin and vagal stimulation too. PPIs block the pump itself, so they are the most effective regardless of stimulus.',
        },
        { type: 'slide', n: 37, caption: 'Acid suppression therapy: H2 receptor blockers (cimetidine, famotidine) and proton pump inhibitors (omeprazole, esomeprazole); PPIs block the final common pathway and are most effective.', identify: ['H2 blockers', 'PPIs', 'Muscarinic antagonists', 'Prostaglandin analogs'] },
        {
          type: 'table',
          title: 'Acid-suppressing drugs',
          head: ['Drug', 'Target', 'Notes'],
          rows: [
            ['**PPIs** (omeprazole, pantoprazole, esomeprazole)', '**Irreversibly** inhibit H⁺/K⁺-ATPase', 'Prodrugs activated by acid; take **30–60 min before meals**. Long-term: ↓ **Mg²⁺**, ↓ B₁₂/iron/Ca²⁺ absorption, fractures, **C. difficile**, pneumonia, **↑ gastrin**'],
            ['**H2 blockers** (famotidine, cimetidine)', 'Reversibly block H2 receptors', '**Cimetidine**: CYP450 inhibitor, antiandrogen (gynecomastia), crosses BBB. **Ranitidine** withdrawn (2020, NDMA contamination)'],
            ['**Misoprostol**', 'PGE₁ analog (Gi) → ↓ acid, ↑ mucus/HCO₃⁻', 'Prevents NSAID ulcers; **abortifacient** (contraindicated in pregnancy); diarrhea'],
            ['**Antacids**, sucralfate, bismuth', 'Neutralize / coat ulcer base', 'Sucralfate needs acid to work'],
            ['**Antimuscarinics** (pirenzepine)', 'M receptors', 'Rarely used'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Regulation of gastric acid secretion by phase',
      nodes: [
        {
          type: 'list',
          items: [
            'The **vagus stimulates acid three ways**: (1) **ACh** from enteric neurons directly on parietal cells (M3); (2) ACh releasing **histamine** from ECL cells; (3) **GRP** releasing **gastrin** from antral G cells.',
            '**Negative feedback**: when antral pH falls below ~3, D cells release **somatostatin**, which inhibits G cells (and parietal and ECL cells). The vagus also **inhibits D cells**, which helps acid secretion during the cephalic phase.',
          ],
        },
        { type: 'slide', n: 40, caption: 'Big picture of gastric acid regulation: vagal ACh, gastrin and histamine stimulate the parietal cell; luminal acid inhibits through somatostatin.', identify: ['Parasympathetic (ACh)', 'G cell (gastrin)', 'ECL (histamine)', 'H⁺ feedback'] },
        { type: 'slide', n: 41, caption: 'The vagus stimulates the parietal cell three ways: direct ACh, ECL-cell histamine (paracrine) and GRP-driven gastrin release from antral G cells (endocrine).', identify: ['Vagus/enteric neuron', 'ACh', 'ECL cell → histamine', 'GRP → G cell → gastrin', 'Parietal cell'] },
        { type: 'slide', n: 42, caption: 'Vagal preganglionic fibers synapse on enteric neurons, which release ACh (chief cells, parietal cells, ECL cells) and GRP (G cells).', identify: ['Vagal efferent', 'Enteric neurons', 'ACh', 'GRP', 'Chief, parietal, ECL and G cells'] },
        { type: 'slide', n: 43, caption: 'Negative feedback: acid in the antrum stimulates D cells to release somatostatin, which inhibits gastrin release from G cells and so reduces acid secretion.', identify: ['H⁺ in antral lumen', 'D cell', 'Somatostatin', 'G cell', 'Gastrin'] },
        {
          type: 'table',
          title: 'Phases of gastric acid secretion',
          head: ['Phase (share of acid)', 'Stimuli', 'Mechanisms'],
          rows: [
            ['**Cephalic** (~30%)', 'Sight, smell, taste, thought of food, chewing, swallowing, hypoglycemia', 'All **vagal**: ACh → parietal cells; GRP → gastrin; ACh → histamine; ↓ somatostatin. **Abolished by vagotomy**'],
            ['**Gastric** (~60%)', '**Distension**, **peptides/amino acids** in the stomach', 'Vagovagal and local ENS reflexes (ACh); distension and peptides → **gastrin**; histamine amplifies'],
            ['**Intestinal** (~10% stimulation, mainly inhibition)', 'Protein products in the duodenum (stimulate); **acid, fat, hyperosmolarity** (inhibit)', 'Small stimulation via duodenal gastrin/"entero-oxyntin"; **inhibition** by **secretin, GIP, somatostatin, CCK** and enterogastric reflexes'],
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 44, caption: 'Cephalic phase: conditioned reflexes, smell, taste, chewing and hypoglycemia activate the vagus, which stimulates parietal cells directly (ACh) and via GRP-driven gastrin release.', identify: ['Vagal nucleus', 'Vagus nerve', 'Parietal cell (ACh)', 'G cell (GRP → gastrin)'] },
        { type: 'slide', n: 45, caption: 'Gastric phase: vagal stimulation continues; distension triggers short ENS and long vagovagal reflexes (ACh on parietal cells, gastrin release); peptides and amino acids directly stimulate gastrin release.', identify: ['Distension', 'Vagovagal reflex', 'ENS reflex', 'Peptides/amino acids', 'G cell'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Peptic ulcer disease',
          items: [
            '**H. pylori** (most common cause): urease-positive; **antral** infection → ↓ D cells/somatostatin → ↑ gastrin → ↑ acid → **duodenal ulcers** (pain **improves with meals**); body-predominant infection → atrophy, gastric ulcers, **adenocarcinoma, MALT lymphoma**. Test with urea breath test or stool antigen; treat with **triple/quadruple therapy**.',
            '**NSAIDs**: ↓ PGE₂ → loss of mucus/HCO₃⁻/blood flow → **gastric ulcers** (pain **worse with meals**).',
            '**Gastric ulcer** on the lesser curvature needs **biopsy** to exclude cancer; duodenal ulcers are almost never malignant.',
            'Complications: bleeding (posterior duodenal ulcer → **gastroduodenal artery**), perforation (free air under the diaphragm), obstruction.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Final saliva is always hypotonic to plasma because:',
      choices: [
        { text: 'Duct cells reabsorb NaCl but are relatively impermeable to water', why: 'Correct.' },
        { text: 'Acinar cells secrete hypotonic fluid', why: 'The primary secretion is isotonic.' },
        { text: 'Ducts secrete water', why: 'No.' },
        { text: 'Myoepithelial cells absorb Na⁺', why: 'They contract.' },
        { text: 'Saliva contains no electrolytes', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Solute leaves without water.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'As salivary flow rate increases, saliva:',
      choices: [
        { text: 'Has higher Na⁺ and osmolality but remains hypotonic', why: 'Correct.' },
        { text: 'Becomes hypertonic', why: 'Never.' },
        { text: 'Has lower Na⁺', why: 'Opposite.' },
        { text: 'Loses all HCO₃⁻', why: 'HCO₃⁻ rises.' },
        { text: 'Has higher K⁺ than at rest', why: 'K⁺ falls slightly.' },
      ],
      answer: 0,
      explanation: 'Less time for ductal modification.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Parasympathetic fibers to the parotid gland synapse in the:',
      choices: [
        { text: 'Otic ganglion', why: 'Correct. CN IX via lesser petrosal.' },
        { text: 'Submandibular ganglion', why: 'CN VII.' },
        { text: 'Pterygopalatine ganglion', why: 'Lacrimal, nasal glands.' },
        { text: 'Ciliary ganglion', why: 'Eye.' },
        { text: 'Superior cervical ganglion', why: 'Sympathetic.' },
      ],
      answer: 0,
      explanation: 'Postganglionics run with the auriculotemporal nerve.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which salivary protein protects vitamin B₁₂ from degradation in the stomach?',
      choices: [
        { text: 'Haptocorrin (R protein)', why: 'Correct.' },
        { text: 'Intrinsic factor', why: 'From parietal cells; binds in the duodenum.' },
        { text: 'Lactoferrin', why: 'Iron.' },
        { text: 'Lysozyme', why: 'Bacteria.' },
        { text: 'Amylase', why: 'Starch.' },
      ],
      answer: 0,
      explanation: 'Pancreatic proteases free B₁₂ to bind IF.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'How does autonomic control of the salivary glands differ from most organs?',
      choices: [
        { text: 'Both parasympathetic and sympathetic stimulate secretion', why: 'Correct.' },
        { text: 'Sympathetic inhibits all secretion', why: 'No.' },
        { text: 'Only sympathetic innervation exists', why: 'No.' },
        { text: 'They have no autonomic supply', why: 'No.' },
        { text: 'Parasympathetic inhibits secretion', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Parasympathetic dominates (watery); sympathetic gives amylase/mucus-rich saliva.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Intrinsic factor is secreted by:',
      choices: [
        { text: 'Parietal cells', why: 'Correct.' },
        { text: 'Chief cells', why: 'Pepsinogen.' },
        { text: 'G cells', why: 'Gastrin.' },
        { text: 'Mucous neck cells', why: 'Mucus.' },
        { text: 'Salivary glands', why: 'Haptocorrin.' },
      ],
      answer: 0,
      explanation: 'Same cell as HCl.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Pepsinogen is converted to pepsin by:',
      choices: [
        { text: 'Acid (low pH) and pepsin itself', why: 'Correct.' },
        { text: 'Enterokinase', why: 'Trypsinogen.' },
        { text: 'Trypsin', why: 'Pancreatic zymogens.' },
        { text: 'Bile salts', why: 'No.' },
        { text: 'Gastrin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Autocatalytic once started.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which transporter is the final common pathway of gastric acid secretion?',
      choices: [
        { text: 'H⁺/K⁺-ATPase', why: 'Correct.' },
        { text: 'Na⁺/K⁺-ATPase', why: 'Basolateral gradients.' },
        { text: 'Cl⁻/HCO₃⁻ exchanger', why: 'Basolateral.' },
        { text: 'Carbonic anhydrase', why: 'Enzyme, not transporter.' },
        { text: 'H2 receptor', why: 'One stimulus only.' },
      ],
      answer: 0,
      explanation: 'PPI target.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Histamine stimulates parietal cells through:',
      choices: [
        { text: 'H2 receptors → Gs → cAMP', why: 'Correct.' },
        { text: 'H1 receptors → Gq', why: 'Not parietal cells.' },
        { text: 'M3 → Ca²⁺', why: 'ACh.' },
        { text: 'CCK-B → Ca²⁺', why: 'Gastrin.' },
        { text: 'Gi → ↓ cAMP', why: 'Somatostatin/PGE₂.' },
      ],
      answer: 0,
      explanation: 'Potentiates the Ca²⁺ pathway.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The "alkaline tide" after a meal results from:',
      choices: [
        { text: 'Basolateral HCO₃⁻ export from parietal cells in exchange for Cl⁻', why: 'Correct.' },
        { text: 'Pancreatic HCO₃⁻ secretion into blood', why: 'Pancreatic HCO₃⁻ goes into the duodenum.' },
        { text: 'Loss of HCO₃⁻ in saliva', why: 'No.' },
        { text: 'Hyperventilation', why: 'No.' },
        { text: 'Renal H⁺ retention', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Raises blood and urine pH.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Somatostatin and PGE₂ inhibit acid secretion by:',
      choices: [
        { text: 'Gi-coupled inhibition of adenylyl cyclase', why: 'Correct.' },
        { text: 'Blocking the proton pump directly', why: 'That’s PPIs.' },
        { text: 'Gq activation', why: 'Stimulatory.' },
        { text: 'Increasing histamine', why: 'No.' },
        { text: 'Blocking M3', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Somatostatin also inhibits G and ECL cells.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which phase produces the largest share of gastric acid?',
      choices: [
        { text: 'Gastric phase', why: 'Correct. ~60%.' },
        { text: 'Cephalic phase', why: '~30%.' },
        { text: 'Intestinal phase', why: '~10%, mostly inhibitory.' },
        { text: 'Interdigestive phase', why: 'Basal.' },
        { text: 'Colonic phase', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Distension and peptides → gastrin.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 52-year-old woman has dry mouth, gritty eyes, bilateral parotid swelling and positive anti-Ro/SSA. Which drug best increases her saliva?',
      choices: [
        { text: 'Pilocarpine (muscarinic agonist)', why: 'Correct.' },
        { text: 'Atropine', why: 'Worsens.' },
        { text: 'Propranolol', why: 'No.' },
        { text: 'Scopolamine', why: 'Anticholinergic.' },
        { text: 'Diphenhydramine', why: 'Anticholinergic.' },
      ],
      answer: 0,
      explanation: 'M3 → Ca²⁺ → watery secretion. Cevimeline is an alternative.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 64-year-old woman has fatigue, glossitis, numbness in her feet and decreased vibration sense. MCV 118 fL; anti-intrinsic factor antibodies positive; gastrin elevated. Which cells are destroyed?',
      choices: [
        { text: 'Parietal cells of the gastric body and fundus', why: 'Correct.' },
        { text: 'Antral G cells', why: 'Spared; gastrin is high.' },
        { text: 'Chief cells only', why: 'No IF effect.' },
        { text: 'Ileal enterocytes', why: 'Crohn disease.' },
        { text: 'Pancreatic acinar cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with IM B₁₂ (or high-dose oral).',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'Three years after a Roux-en-Y gastric bypass, a 40-year-old has macrocytic anemia and elevated methylmalonic acid. The main mechanism is loss of:',
      choices: [
        { text: 'Intrinsic factor and acid from the bypassed stomach', why: 'Correct.' },
        { text: 'Ileal absorptive surface', why: 'Ileum is intact.' },
        { text: 'Dietary folate', why: 'MMA would be normal.' },
        { text: 'Pancreatic lipase', why: 'No.' },
        { text: 'Haptocorrin only', why: 'Not the main issue.' },
      ],
      answer: 0,
      explanation: 'Lifelong B₁₂ supplementation after bypass.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 45-year-old has epigastric pain 2–3 hours after meals that improves with eating. Urea breath test is positive. How does antral H. pylori increase acid?',
      choices: [
        { text: 'It destroys D cells → ↓ somatostatin → ↑ gastrin', why: 'Correct.' },
        { text: 'It directly stimulates H2 receptors', why: 'No.' },
        { text: 'It inhibits carbonic anhydrase', why: 'No.' },
        { text: 'It blocks CCK', why: 'No.' },
        { text: 'It increases vagal tone', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Duodenal ulcer; eradicate H. pylori.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 70-year-old on omeprazole for 6 years has muscle cramps and a Mg²⁺ of 1.0 mg/dL. Fasting gastrin is high. Explanation for the gastrin?',
      choices: [
        { text: 'Loss of acid feedback through somatostatin', why: 'Correct.' },
        { text: 'Gastrinoma', why: 'Gastric pH would be low.' },
        { text: 'Omeprazole stimulates G cells directly', why: 'No.' },
        { text: 'Hypomagnesemia raises gastrin', why: 'No.' },
        { text: 'Renal gastrin clearance increases', why: 'Opposite.' },
      ],
      answer: 0,
      explanation: 'PPIs also cause hypomagnesemia (↓ intestinal Mg²⁺ absorption).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A volunteer receives a selective H2 blocker, then sham feeding (chewing and spitting food). Acid output from sham feeding is reduced by about half. Why does an H2 blocker reduce vagally driven acid?',
      choices: [
        { text: 'ACh releases histamine, and histamine potentiates the Ca²⁺ pathway', why: 'Correct.' },
        { text: 'H2 blockers are also antimuscarinic', why: 'No.' },
        { text: 'The vagus releases histamine directly onto parietal cells', why: 'Not directly.' },
        { text: 'H2 blockers inhibit the proton pump', why: 'No.' },
        { text: 'Sham feeding works only through gastrin', why: 'Mostly ACh.' },
      ],
      answer: 0,
      explanation: 'Potentiation between Ca²⁺ and cAMP pathways.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 34-year-old woman with rheumatoid arthritis needs daily NSAIDs and had a prior gastric ulcer. She is planning pregnancy next year. Which ulcer prophylaxis should be avoided?',
      choices: [
        { text: 'Misoprostol', why: 'Correct. Abortifacient.' },
        { text: 'Omeprazole', why: 'Acceptable.' },
        { text: 'Famotidine', why: 'Acceptable (less effective).' },
        { text: 'Switching to a COX-2 selective NSAID', why: 'Option, with CV caveats.' },
        { text: 'Sucralfate', why: 'Safe in pregnancy.' },
      ],
      answer: 0,
      explanation: 'PGE₁ analog causes uterine contractions.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 48-year-old with chronic dyspepsia has tenderness and tissue texture changes at T5–T9 on the left and a tender Chapman point at the left 5th–6th intercostal space near the sternum. Which statement about OMT is most accurate?',
      choices: [
        { text: 'These findings fit a stomach viscerosomatic reflex; OMT can support autonomic balance, but red flags and H. pylori testing are still needed', why: 'Correct.' },
        { text: 'The findings indicate a lumbar problem', why: 'T5–T9 is upper GI.' },
        { text: 'OMT replaces endoscopy in alarm features', why: 'No.' },
        { text: 'Chapman points for the stomach are on the posterior thigh', why: 'No.' },
        { text: 'Increasing sympathetic tone will reduce acid safely', why: 'Not a goal.' },
      ],
      answer: 0,
      explanation: 'Stomach Chapman: left 5th (acid) / 6th (peristalsis) intercostal spaces.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
