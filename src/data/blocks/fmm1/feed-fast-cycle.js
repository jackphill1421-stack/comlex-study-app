// Source: FMM1/Biochemistry.zip › Regulation of Glucose Metabolism-Introduction to the Feed-Fast Cycle LG (Wednesday, 8-12 10AM).pptx — Amanda Parker (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const f26Svg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The bifunctional PFK-2/FBPase-2 enzyme: insulin dephosphorylates it so the kinase makes fructose-2,6-bisphosphate, activating PFK-1 and inhibiting FBPase-1 (glycolysis); glucagon via PKA phosphorylates it so the phosphatase destroys fructose-2,6-bisphosphate (gluconeogenesis)">
<style>
.fs-t{fill:var(--ink);font-size:13px;font-weight:700}
.fs-s{fill:var(--muted);font-size:11px}
.fs-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.fs-m{fill:var(--ink);font-size:12px}
.fs-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="fs-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="fs-t" x="340" y="18" text-anchor="middle">Liver: one bifunctional enzyme sets the direction (fructose-2,6-BP)</text>
<rect class="fs-box" x="20" y="34" width="300" height="140" rx="10" fill="var(--fill3)"/>
<text class="fs-b" x="170" y="54" text-anchor="middle">FED: insulin → phosphatase (dephospho)</text>
<text class="fs-m" x="170" y="76" text-anchor="middle">PFK-2 kinase domain ACTIVE</text>
<line x1="170" y1="84" x2="170" y2="104" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#fs-a)"/>
<text class="fs-b" x="170" y="120" text-anchor="middle">F2,6BP ↑</text>
<text class="fs-s" x="170" y="140" text-anchor="middle">+ PFK-1 (glycolysis ON)</text>
<text class="fs-s" x="170" y="156" text-anchor="middle">− FBPase-1 (gluconeogenesis OFF)</text>
<rect class="fs-box" x="360" y="34" width="300" height="140" rx="10" fill="var(--fill2)"/>
<text class="fs-b" x="510" y="54" text-anchor="middle">FASTING: glucagon → cAMP → PKA (+P)</text>
<text class="fs-m" x="510" y="76" text-anchor="middle">FBPase-2 domain ACTIVE</text>
<line x1="510" y1="84" x2="510" y2="104" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#fs-a)"/>
<text class="fs-b" x="510" y="120" text-anchor="middle">F2,6BP ↓</text>
<text class="fs-s" x="510" y="140" text-anchor="middle">PFK-1 loses its activator (glycolysis OFF)</text>
<text class="fs-s" x="510" y="156" text-anchor="middle">FBPase-1 released (gluconeogenesis ON)</text>
<text class="fs-b" x="340" y="200" text-anchor="middle">The same PKA signal also flips:</text>
<rect class="fs-box" x="20" y="212" width="640" height="100" rx="10" fill="var(--fill1)"/>
<text class="fs-m" x="36" y="234">Pyruvate kinase (liver L-isoform)</text>
<text class="fs-s" x="300" y="234">fed: dephospho = ACTIVE · fasting: +P = INACTIVE (PEP saved)</text>
<text class="fs-m" x="36" y="256">Glycogen phosphorylase</text>
<text class="fs-s" x="300" y="256">fed: inactive · fasting: +P = ACTIVE</text>
<text class="fs-m" x="36" y="278">Glycogen synthase</text>
<text class="fs-s" x="300" y="278">fed: dephospho = ACTIVE · fasting: +P = INACTIVE</text>
<text class="fs-m" x="36" y="300">Glucokinase</text>
<text class="fs-s" x="300" y="300">insulin ↑ gene expression (slow, hours) · glucagon ↓</text>
</svg>`

export default {
  summary: [
    'The goal is to keep **blood glucose ~70–100 mg/dL (3.9–5.5 mmol/L)**. **Insulin** (fed) means **store**: glycogenesis, glycolysis → fat, protein synthesis. **Glucagon** (fasting) means **spare and supply glucose**: glycogenolysis, gluconeogenesis, lipolysis.',
    'Glucose sources over time: **fed** = diet; **post-absorptive (<24 h)** = **liver glycogen** + some gluconeogenesis; **starvation (>24 h)** = glycogen depleted, **gluconeogenesis** (kidney contributes after weeks). Brain shifts toward **ketone bodies** to spare protein.',
    '**Insulin secretion:** glucose → **GLUT2** → glucokinase → ATP ↑ → **ATP-sensitive K⁺ channel closes** → depolarization → **voltage-gated Ca²⁺ influx** → insulin (+ amylin) exocytosis. Insulin acts through a **tyrosine kinase receptor**; glucagon through **Gs → cAMP → PKA**.',
    'In the **liver**, phosphorylation by **PKA** = fasting: **F2,6BP falls** (PFK-1 off, FBPase-1 on), **pyruvate kinase off**, **phosphorylase on**, **synthase off**. Insulin dephosphorylates and **induces glucokinase**.',
    '**Exercise:** **epinephrine** (β → cAMP; hepatic α1 → IP3/**Ca²⁺**) mobilizes liver glycogen and fat, and shifts insulin/glucagon. In muscle, **Ca²⁺–calmodulin and AMP** override systemic hormones to turn on glycogenolysis and glycolysis.',
  ],
  sections: [
    {
      id: 'states',
      title: 'Metabolic states and the goal',
      nodes: [
        {
          type: 'p',
          text: 'The brain uses ~120 g of glucose a day and RBCs can use nothing else, yet meals are intermittent. The body solves this with two hormones that act as a switch. **Insulin** signals plenty: tissues take up glucose and store it as glycogen, fat and protein (**anabolic**). **Glucagon**, backed by **epinephrine, cortisol and growth hormone**, signals scarcity: the liver releases glucose, and other tissues switch to fat so glucose is saved for the brain and RBCs (**catabolic**).',
        },
        {
          type: 'table',
          title: 'Overview of metabolic states (lecture table)',
          head: ['Pathway', 'Fed (insulin)', 'Fasting (glucagon)'],
          rows: [
            ['Glycolysis – **muscle**', 'Active (ATP)', '**Active** (ATP) – muscle keeps burning glucose it has'],
            ['Glycolysis – **liver**', 'Active (→ glycogen, fatty acids)', '**Inhibited**'],
            ['Gluconeogenesis', 'Inhibited', '**Active** – produce glucose'],
            ['Glycogenolysis', 'Inhibited', '**Active** – release glucose'],
            ['Glycogenesis', '**Active** – store glucose', 'Inhibited'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Target range',
          text: 'Normal fasting glucose **70–100 mg/dL (3.9–5.5 mmol/L)**. Fasting **100–125** = impaired fasting glucose; **≥126** on two occasions = diabetes.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sources',
      title: 'Sources of blood glucose over time',
      nodes: [
        { type: 'slide', n: 5, caption: 'Where blood glucose comes from: fed, fasting, starved.', identify: ['Ingested glucose (fed)', 'Glycogenolysis peaks then falls by ~24 h', 'Gluconeogenesis rises and continues for days', 'Substrates: glycerol, amino acids, lactate', 'Kidney joins in prolonged starvation'] },
        {
          type: 'table',
          title: 'Three phases',
          head: ['Phase', 'Time', 'Main glucose source', 'Key point'],
          rows: [
            ['**Fed (absorptive)**', '0–~4 h after a meal', '**Dietary carbohydrate** from the gut', 'No storage used; insulin high; excess stored.'],
            ['**Post-absorptive / short fast**', '< 24 h', '**Liver glycogen** + a small amount of gluconeogenesis', 'Liver exports glucose for brain, RBC and others.'],
            ['**Starvation**', '> 24 h', '**Gluconeogenesis** (glycogen depleted)', 'Substrates: **glycerol** (adipose), **amino acids** (muscle), **lactate**. After **weeks**, the **kidney** adds substantial gluconeogenesis.'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why liver glycogen runs out in about a day',
          text: 'The liver stores only ~100 g of glycogen, and the brain alone needs ~120 g of glucose/day. So by ~24 hours gluconeogenesis must carry the load. Since **fatty acids cannot become glucose** (acetyl-CoA can\'t make net oxaloacetate), early starvation burns **muscle protein** for amino acids. Ketone bodies later reduce the brain\'s glucose need, sparing that protein.',
        },
      ],
    },
    {
      id: 'fed',
      title: 'The fed state: insulin → storage',
      nodes: [
        {
          type: 'p',
          text: 'The β cell reads blood glucose by **metabolizing** it. It takes up glucose through **GLUT2** (low affinity, so uptake tracks blood levels) and phosphorylates it with **glucokinase** (high Km), the "glucose sensor." More glucose → more glycolysis, TCA and oxidative phosphorylation → **ATP/ADP ratio rises**.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Glucose enters by **GLUT2**.',
            'Glycolysis, TCA and oxidative phosphorylation raise **ATP**.',
            'ATP closes the **ATP-sensitive K⁺ channel (K_ATP)** → K⁺ efflux stops → **membrane depolarizes**.',
            'Depolarization opens **voltage-gated Ca²⁺ channels** → Ca²⁺ influx.',
            'Ca²⁺ triggers **exocytosis of insulin** (and **amylin**) granules.',
            'As glucose falls, ATP falls, K_ATP reopens, Ca²⁺ channels close and secretion stops.',
          ],
        },
        { type: 'slide', n: 7, caption: 'Glucose-stimulated insulin secretion in the β cell.', identify: ['Glucose entry (GLUT2)', 'Glycolysis/TCA/ox phos → ATP ↑', 'ATP-gated K⁺ channel closes', 'Depolarization (Δv)', 'Voltage-gated Ca²⁺ channel → Ca²⁺ ↑', 'Insulin exocytosis'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Drugs and diseases on the β-cell pathway',
          items: [
            '**Sulfonylureas** (glyburide, glipizide) and **meglitinides** close K_ATP → insulin release even without glucose → **hypoglycemia** risk.',
            '**Diazoxide** opens K_ATP → blocks insulin release (used for insulinoma).',
            '**Glucokinase (GCK) loss-of-function** = **MODY2**: the β cell needs more glucose to fire → mild stable fasting hyperglycemia.',
            '**Oral glucose triggers more insulin than IV glucose** because of the **incretins** (GLP-1, GIP).',
          ],
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**Insulin acts through a receptor tyrosine kinase**: binding → **autophosphorylation** → phosphorylation of IRS proteins → **PI3K/Akt** (metabolic effects: GLUT4, glycogen synthase via PP1, lipogenesis) and **Ras/MAPK** (growth, gene expression).',
        },
        {
          type: 'table',
          title: 'What insulin does in each tissue',
          head: ['Tissue', 'Fed-state actions'],
          rows: [
            ['**Liver**', '**Glucokinase induction**; glycogen synthesis; glycolysis → acetyl-CoA → **fatty acid synthesis** → TAG exported as **VLDL**; gluconeogenesis and glycogenolysis off.'],
            ['**Skeletal muscle**', '**GLUT4** translocation → glucose uptake; **glycogen synthesis**; amino acid uptake and **protein synthesis**.'],
            ['**Adipose**', '**GLUT4** uptake (glucose → glycerol-3-P backbone); **lipoprotein lipase ↑** (takes up chylomicron/VLDL fatty acids); **TAG storage**; **hormone-sensitive lipase inhibited**.'],
            ['**Brain, RBC**', 'Glucose uptake is **insulin-independent** (GLUT1/GLUT3).'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Insulin-independent glucose uptake: "BRICK L"',
          text: '**B**rain, **R**BCs, **I**ntestine, **C**ornea, **K**idney, **L**iver. Only **muscle and adipose (GLUT4)** need insulin to take up glucose.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'fasting',
      title: 'The fasting state: glucagon → glucose sparing',
      nodes: [
        {
          type: 'p',
          text: 'When glucose falls, the α cell releases **glucagon**. Glucagon\'s target is the **liver** (muscle has no glucagon receptors). It binds a **GPCR (Gs) → adenylyl cyclase → cAMP → PKA**, and PKA phosphorylates the enzymes that decide the liver\'s direction.',
        },
        {
          type: 'table',
          title: 'Regulators of glucagon release (lecture slide 11)',
          head: ['Stimulate', 'Suppress'],
          rows: [
            ['**Low blood glucose**', '**Glucose**'],
            ['**Amino acids** (a protein meal; prevents hypoglycemia when insulin also rises)', '**Insulin** and **amylin** (from neighboring β cells)'],
            ['**Epinephrine / sympathetic** (stress)', '**Somatostatin**'],
          ],
        },
        {
          type: 'list',
          title: 'Glucagon (PKA) effects on the liver',
          items: [
            '**Glycogenolysis ↑**: phosphorylase kinase → phosphorylase **a**.',
            '**Glycogenesis ↓**: glycogen synthase phosphorylated (inactive).',
            '**Glycolysis ↓**: **F2,6BP falls** (FBPase-2 domain active) and **pyruvate kinase phosphorylated (inactive)**, saving PEP.',
            '**Gluconeogenesis ↑**: FBPase-1 freed from F2,6BP inhibition; PEPCK gene induced.',
            '**Fatty acid synthesis ↓** (acetyl-CoA carboxylase inhibited) and **β-oxidation/ketogenesis ↑**.',
          ],
        },
        { type: 'svg', title: 'The F2,6BP switch and its partners', svg: f26Svg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why use a second messenger like F2,6BP?',
          text: 'Glycolysis and gluconeogenesis share most enzymes and run in opposite directions. If PFK-1 and FBPase-1 were both active, the liver would burn ATP in a **futile cycle**. **F2,6BP** activates one and inhibits the other at the same time, so a single hormonal signal sets the direction. In the liver, glucagon also inactivates **pyruvate kinase**, so the PEP made by gluconeogenesis isn\'t turned straight back into pyruvate.',
        },
        {
          type: 'p',
          text: 'Other tissues help the liver in fasting. **Adipose** releases **fatty acids** (hormone-sensitive lipase on) and **glycerol** (a gluconeogenic substrate). **Muscle** burns fatty acids instead of glucose and releases **alanine and glutamine** from protein breakdown. **Cortisol** (hours) induces gluconeogenic enzymes and proteolysis; **epinephrine** acts fast.',
        },
      ],
    },
    {
      id: 'starvation',
      title: 'Starvation: who burns what',
      nodes: [
        {
          type: 'table',
          title: 'Fuel use by tissue during starvation (lecture slide 14)',
          head: ['Tissue', 'Glucose', 'Fatty acids', 'Ketone bodies', 'Why'],
          rows: [
            ['**Nervous system**', '++', '–', '++ (adapts over days)', 'Fatty acids don\'t cross the blood–brain barrier efficiently; ketones do.'],
            ['**Skeletal muscle**', '–', '++', '++ (early)', 'Saves glucose for others.'],
            ['**Heart muscle**', '–', '++', '++', 'Saves glucose.'],
            ['**Liver**', '**–**', '++', '**–**', 'Exports glucose; makes ketones but **cannot use them** (lacks thiophorase/SCOT; beyond lecture).'],
            ['**Intestinal epithelium**', '–', '–', '++', 'Per lecture; enterocytes also rely heavily on **glutamine** (beyond lecture).'],
            ['**Kidney**', '–', '+', '+', 'Also performs gluconeogenesis in prolonged starvation.'],
            ['**Erythrocytes**', '**++ only**', '–', '–', '**No mitochondria** → glycolysis only.'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Protein sparing',
          text: 'Early in starvation, gluconeogenesis uses **muscle amino acids** (alanine, glutamine; branched-chain amino acids are oxidized in muscle). Once ketone levels rise (several days), the **brain gets up to ~2/3 of its energy from ketones**, gluconeogenesis slows and **muscle protein is spared**. Death in prolonged starvation comes when fat runs out and protein breakdown resumes (heart, diaphragm).',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Liver: makes ketones, doesn\'t eat them',
          text: 'RBCs: glucose only. Brain: glucose, later ketones, never fatty acids. Liver: exports glucose and ketones; uses fatty acids itself.',
        },
      ],
    },
    {
      id: 'liver',
      title: 'Organ-specific regulation: the hepatocyte',
      nodes: [
        {
          type: 'list',
          items: [
            '**GLUT2**: high Kt (low affinity) and bidirectional, so glucose moves **in or out** with its gradient. The liver takes up glucose only when blood glucose is high and releases it when low.',
            '**Glucokinase (hexokinase IV)**: **high Km**, so G6P is made only when glucose is high (other tissues get first claim when it is low). **Not inhibited by G6P**, so the liver can keep trapping glucose after a big meal.',
            'Insulin **induces glucokinase** gene expression; glucose releases it from **GKRP** in the nucleus.',
          ],
        },
        { type: 'slide', n: 18, caption: 'Three ways insulin and glucagon control liver glycolysis.', identify: ['Glucokinase: gene expression', 'PFK-1: allosteric via F2,6BP (PFK-2/FBPase-2)', 'Pyruvate kinase: phosphorylation by PKA', 'cAMP-dependent protein kinase'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture wording: hexokinase vs glucokinase',
          text: 'The speaker notes say insulin "increases gene expression of enzyme hexokinase." The slide itself (correctly) labels this step **glucokinase**. Insulin induces **hepatic glucokinase**; hexokinase I–III are not regulated this way.',
        },
        {
          type: 'table',
          title: 'Liver by state (supplemental slide 27)',
          head: ['State', 'Regulators', 'Glycogen', 'Glycolysis / gluconeogenesis'],
          rows: [
            ['**Fasting**', 'Glucagon ↑, insulin ↓, cAMP ↑', 'Degradation ↑, synthesis ↓', 'Gluconeogenesis ↑, glycolysis ↓ (**low F2,6BP, inactive PK**)'],
            ['**Carbohydrate meal**', 'Glucagon ↓, insulin ↑, glucose ↑, cAMP ↓', 'Degradation ↓, synthesis ↑', 'Glycolysis ↑, gluconeogenesis ↓ (**high F2,6BP**)'],
            ['**Exercise / stress**', 'Epinephrine ↑, cAMP ↑, Ca²⁺–calmodulin ↑', 'Degradation ↑, synthesis ↓', 'Gluconeogenesis ↑, glycolysis ↓'],
          ],
        },
        {
          type: 'table',
          title: 'Muscle by state (supplemental slide 28)',
          head: ['State', 'Regulators', 'Response'],
          rows: [
            ['**Fasting (rest)**', 'Insulin ↓', 'Glycogen synthesis ↓; glucose transport (GLUT4) ↓'],
            ['**Carbohydrate meal (rest)**', 'Insulin ↑', 'Glycogen synthesis ↑; glucose transport ↑'],
            ['**Exercise**', 'Epinephrine ↑, **AMP ↑**, **Ca²⁺–calmodulin ↑**, cAMP ↑', 'Glycogen degradation ↑; **glycolysis ↑**; synthesis ↓'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Same hormone, opposite glycolysis',
          text: 'Epinephrine **lowers glycolysis in the liver** (save glucose to export) but **raises glycolysis in muscle** (make ATP now). The difference is isozymes: muscle **PFK-2** is not inhibited by PKA (the cardiac isoform is even activated), and muscle **pyruvate kinase (M isoform)** is not phosphorylated by PKA.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'exercise',
      title: 'Metabolic demands of exercise',
      nodes: [
        {
          type: 'p',
          text: 'During exercise, the **sympathetic system** and local signals in muscle take over. **Epinephrine** works through several receptors:',
        },
        {
          type: 'table',
          head: ['Target', 'Receptor → messenger', 'Effect'],
          rows: [
            ['**Liver**', '**β2** → Gs → cAMP → PKA; **α1** → Gq → PLC → **IP3 → Ca²⁺**', 'Glycogenolysis → glucose to other tissues; gluconeogenesis ↑'],
            ['**Muscle**', '**β2** → cAMP', 'Glycogenolysis and glycolysis for its own ATP'],
            ['**Adipose**', '**β** (β3/β1) → cAMP → hormone-sensitive lipase', 'TAG breakdown → fatty acids (fuel) + **glycerol** (gluconeogenic substrate)'],
            ['**Pancreas**', '**α2** on β cells (↓ insulin); **β** on α cells (↑ glucagon)', 'Shifts the insulin:glucagon ratio toward fasting'],
          ],
        },
        {
          type: 'p',
          text: 'Epinephrine promotes gluconeogenesis **indirectly**, per the lecture: it supplies **substrates** (glycerol from lipolysis, amino acids from protein breakdown, lactate from muscle) and promotes **glucagon** secretion.',
        },
        { type: 'slide', n: 21, caption: 'Three routes to phosphorylase activation in working muscle.', identify: ['① AMP (from ATP use) activates phosphorylase b', '② Nerve impulse → SR Ca²⁺ → Ca²⁺–calmodulin → phosphorylase kinase', '③ Epinephrine → cAMP → PKA → phosphorylase kinase', 'Phosphorylase b → a'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why local signals override hormones in muscle',
          text: 'A sprinting muscle can\'t wait seconds to minutes for hormones. **Ca²⁺** released for contraction binds the **calmodulin (δ) subunit of phosphorylase kinase**, so the same signal that triggers contraction also releases fuel. **AMP** rises as ATP is used and activates phosphorylase directly. Both are proportional to the work being done. The lecture also notes that in the liver, Ca²⁺ (from α1/IP3) acts the same way: phosphorylase on, synthase off.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Practice question 3 (FBPase-1 deficiency) is ambiguous',
          text: 'The key is E ("increased reliance on muscle lactate, which cannot be converted to glucose"). But **glycerol** enters gluconeogenesis as **DHAP**, which still has to pass **fructose-1,6-bisphosphatase**, so option A (cannot make glucose from glycerol) is also true. What to remember: FBPase-1 deficiency blocks gluconeogenesis from **lactate, alanine and glycerol**, so patients develop **fasting hypoglycemia with lactic acidosis** once glycogen runs out (~12–24 h, sooner in infants). Separately, most OMM references put the **liver viscerosomatic** level at **T6–T9 on the right**, not T5–T9.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In the pancreatic β cell, what is the direct trigger for membrane depolarization after a meal?',
      choices: [
        { text: 'Opening of voltage-gated Ca²⁺ channels', why: 'Ca²⁺ channels open as a result of depolarization, not as its cause.' },
        { text: 'Closure of ATP-sensitive K⁺ channels by a rising ATP/ADP ratio', why: 'Correct. Stopping K⁺ efflux depolarizes the cell.' },
        { text: 'Glucose binding a GPCR on the β cell', why: 'The β cell senses glucose by metabolizing it, not through a receptor.' },
        { text: 'Insulin binding its own receptor', why: 'Insulin is the output, not the trigger.' },
        { text: 'Opening of ATP-sensitive K⁺ channels', why: 'Opening them hyperpolarizes the cell (the diazoxide effect).' },
      ],
      answer: 1,
      explanation: 'Glucose → GLUT2 → glucokinase → metabolism → **ATP ↑** → **K_ATP closes** → depolarization → **voltage-gated Ca²⁺ influx** → insulin exocytosis.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What type of receptor mediates insulin\'s effects?',
      choices: [
        { text: 'Gs-coupled GPCR', why: 'That is glucagon\'s receptor (and β-adrenergic receptors).' },
        { text: 'Gq-coupled GPCR', why: 'That is α1-adrenergic signaling.' },
        { text: 'Receptor tyrosine kinase', why: 'Correct. Autophosphorylation, then IRS → PI3K/Akt and MAPK.' },
        { text: 'Nuclear steroid receptor', why: 'That is cortisol.' },
        { text: 'Ligand-gated ion channel', why: 'Insulin does not open an ion pore directly.' },
      ],
      answer: 2,
      explanation: 'The insulin receptor is a **tyrosine kinase**. Binding causes **autophosphorylation** and phosphorylation of IRS proteins.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'After 36 hours of fasting, which enzyme is primarily responsible for releasing glucose into the circulation?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Correct. Glycogen is depleted, so glucose comes from gluconeogenesis, whose final step in the liver is G6Pase.' },
        { text: 'Glycogen phosphorylase', why: 'Liver glycogen is essentially gone by ~24 h.' },
        { text: 'Pyruvate kinase', why: 'A glycolytic enzyme that is inhibited in the fasting liver.' },
        { text: 'Fructokinase', why: 'Metabolizes dietary fructose; irrelevant in fasting.' },
        { text: 'Glucokinase', why: 'Traps glucose in the liver; it doesn\'t release it.' },
      ],
      answer: 0,
      explanation: 'Both glycogenolysis and gluconeogenesis end at **G6Pase**. At 36 h glycogen is gone, so G6Pase acting on gluconeogenic G6P sustains blood glucose. (Lecture practice question.)',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which tissue can use ONLY glucose for energy in prolonged starvation?',
      choices: [
        { text: 'Brain', why: 'The brain adapts to use ketone bodies.' },
        { text: 'Erythrocytes', why: 'Correct. No mitochondria, so no fatty acid or ketone oxidation.' },
        { text: 'Heart', why: 'Heart prefers fatty acids and also uses ketones.' },
        { text: 'Skeletal muscle', why: 'Uses fatty acids and ketones.' },
        { text: 'Liver', why: 'Burns fatty acids; it exports glucose.' },
      ],
      answer: 1,
      explanation: 'RBCs lack mitochondria and rely entirely on **anaerobic glycolysis**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Why does the liver not use ketone bodies even though it makes them?',
      choices: [
        { text: 'It lacks HMG-CoA synthase', why: 'HMG-CoA synthase is the liver\'s ketogenic enzyme, so it has it.' },
        { text: 'It lacks succinyl-CoA:acetoacetate CoA transferase (thiophorase/SCOT)', why: 'Correct. Without SCOT, acetoacetate can\'t be activated back to acetoacetyl-CoA.' },
        { text: 'Ketones cannot enter hepatocytes', why: 'Ketones diffuse/transport freely; the block is enzymatic.' },
        { text: 'Glucagon inhibits ketone oxidation', why: 'Glucagon stimulates ketogenesis; it does not regulate ketone use this way.' },
        { text: 'The liver lacks mitochondria', why: 'Hepatocytes are rich in mitochondria.' },
      ],
      answer: 1,
      explanation: 'The lecture table shows liver KB "–". The reason: liver lacks **thiophorase (SCOT)**, so ketones are exported for brain, heart and muscle.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'f6',
      stem: 'Which property of hepatic glucokinase ensures the liver does not compete with the brain for glucose during fasting?',
      choices: [
        { text: 'Low Km', why: 'A low Km would make the liver grab glucose even at low concentrations.' },
        { text: 'High Km (low affinity)', why: 'Correct. It phosphorylates glucose substantially only when glucose is high.' },
        { text: 'Inhibition by G6P', why: 'Glucokinase is NOT inhibited by G6P (hexokinase is).' },
        { text: 'Activation by glucagon', why: 'Glucagon reduces glucokinase activity and expression.' },
        { text: 'Location in the mitochondria', why: 'It is cytosolic (held in the nucleus by GKRP when glucose is low).' },
      ],
      answer: 1,
      explanation: '**High Km** → the liver traps glucose only after meals. When blood glucose is low, it passes through for other tissues.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'How does glucagon lower glycolytic flux in hepatocytes at the PFK-1 step?',
      choices: [
        { text: 'PKA phosphorylates PFK-1 directly', why: 'PFK-1 is regulated allosterically, not by PKA phosphorylation.' },
        { text: 'PKA phosphorylates PFK-2/FBPase-2, activating FBPase-2 and lowering fructose-2,6-bisphosphate', why: 'Correct.' },
        { text: 'Glucagon raises citrate, which inhibits PFK-1', why: 'Not glucagon\'s mechanism.' },
        { text: 'Glucagon raises AMP', why: 'AMP would activate PFK-1.' },
        { text: 'Glucagon increases glucokinase expression', why: 'Insulin does that; glucagon decreases it.' },
      ],
      answer: 1,
      explanation: 'Phosphorylated bifunctional enzyme = **FBPase-2 active** → **F2,6BP falls** → PFK-1 loses its strongest activator and FBPase-1 loses its inhibitor.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which tissue lacks glucagon receptors, so its glycogen metabolism is NOT directly controlled by glucagon?',
      choices: [
        { text: 'Liver', why: 'The liver is glucagon\'s main target.' },
        { text: 'Skeletal muscle', why: 'Correct. Muscle responds to epinephrine, Ca²⁺ and AMP instead.' },
        { text: 'Kidney', why: 'Kidney has glucagon receptors (and does gluconeogenesis).' },
        { text: 'Adipose', why: 'Adipose responds to glucagon weakly in humans; the classic answer is muscle.' },
        { text: 'Pancreatic β cell', why: 'β cells have glucagon receptors (glucagon promotes insulin secretion).' },
      ],
      answer: 1,
      explanation: 'Skeletal muscle has **no glucagon receptors**; that is why muscle glycogen is mobilized by **epinephrine** and local signals only.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which stimulates glucagon secretion?',
      choices: [
        { text: 'Hyperglycemia', why: 'Glucose suppresses glucagon.' },
        { text: 'Insulin', why: 'Insulin suppresses glucagon.' },
        { text: 'Amino acids from a protein meal', why: 'Correct. Glucagon prevents hypoglycemia when amino acids also trigger insulin.' },
        { text: 'Amylin', why: 'Amylin suppresses glucagon.' },
        { text: 'Somatostatin', why: 'Somatostatin inhibits both insulin and glucagon.' },
      ],
      answer: 2,
      explanation: 'Glucagon rises with **hypoglycemia, amino acids and epinephrine**; falls with **glucose, insulin, amylin** (and somatostatin).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'What is the main source of blood glucose about 10 hours after a meal?',
      choices: [
        { text: 'Dietary carbohydrate', why: 'Absorption is complete by about 4 hours.' },
        { text: 'Hepatic glycogenolysis (with some gluconeogenesis)', why: 'Correct. The post-absorptive state, under 24 hours.' },
        { text: 'Muscle glycogenolysis', why: 'Muscle can\'t release glucose (no G6Pase).' },
        { text: 'Renal gluconeogenesis alone', why: 'Kidney becomes important after weeks of starvation.' },
        { text: 'Fatty acid conversion to glucose', why: 'Even-chain fatty acids cannot make net glucose.' },
      ],
      answer: 1,
      explanation: 'In the **short fast (<24 h)**, **liver glycogen** supplies most blood glucose; gluconeogenesis rises as glycogen falls.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which effect of epinephrine on gluconeogenesis does the lecture describe as indirect?',
      choices: [
        { text: 'Direct phosphorylation of PEPCK', why: 'PEPCK is regulated by gene expression, not this way.' },
        { text: 'Providing substrates (glycerol, amino acids, lactate) and promoting glucagon secretion', why: 'Correct.' },
        { text: 'Inhibiting glucose-6-phosphatase', why: 'That would block glucose release.' },
        { text: 'Increasing insulin secretion', why: 'Epinephrine (α2) suppresses insulin.' },
        { text: 'Raising fructose-2,6-bisphosphate in the liver', why: 'cAMP lowers liver F2,6BP.' },
      ],
      answer: 1,
      explanation: 'Epinephrine drives **lipolysis (glycerol)**, **proteolysis (amino acids)** and muscle **lactate**, and favors **glucagon** over insulin. Gluconeogenesis follows.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Fatty acids from adipose cannot be used to make net glucose. Why?',
      choices: [
        { text: 'Fatty acids cannot enter the liver', why: 'The liver oxidizes fatty acids extensively.' },
        { text: 'β-oxidation yields acetyl-CoA, and the pyruvate dehydrogenase step is irreversible, so acetyl-CoA can\'t give net oxaloacetate', why: 'Correct. Both acetyl carbons are lost as CO₂ in the TCA cycle.' },
        { text: 'Fatty acids inhibit pyruvate carboxylase', why: 'Acetyl-CoA actually activates pyruvate carboxylase.' },
        { text: 'Glycerol is toxic to hepatocytes', why: 'Glycerol is a gluconeogenic substrate.' },
        { text: 'Insulin blocks β-oxidation in fasting', why: 'Insulin is low in fasting.' },
      ],
      answer: 1,
      explanation: '**Even-chain fatty acids → acetyl-CoA only.** No net carbon for glucose. Only the **glycerol** backbone of TAG (and odd-chain **propionyl-CoA**) is gluconeogenic. Fatty acid oxidation does supply the **ATP** and the acetyl-CoA activator for gluconeogenesis.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 45-year-old man begins a high-intensity exercise stress test. A surge of epinephrine acts on hepatic α1-adrenergic receptors. Which intracellular change mediates the resulting glycogenolysis?',
      choices: [
        { text: 'Activation of protein kinase A', why: 'PKA follows β (Gs/cAMP) signaling, not α1.' },
        { text: 'Decreased intracellular IP3', why: 'α1 raises IP3.' },
        { text: 'Activation of glycogen synthase', why: 'Synthase is inhibited in stress.' },
        { text: 'Increased cytosolic Ca²⁺', why: 'Correct. α1 → Gq → PLC → IP3 → ER Ca²⁺ release → Ca²⁺–calmodulin activates phosphorylase kinase.' },
        { text: 'Inhibition of phospholipase C', why: 'α1 activates PLC.' },
      ],
      answer: 3,
      explanation: 'α1 → **Gq → PLC → IP3 → Ca²⁺**. Ca²⁺–calmodulin turns on **phosphorylase kinase** → glycogenolysis. (Lecture practice question.)',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 52-year-old woman with type 2 diabetes is started on glipizide. Two weeks later she is found sweaty and confused after skipping lunch; glucose is 42 mg/dL. Which β-cell structure does the drug act on?',
      choices: [
        { text: 'GLUT2 transporter, increasing glucose entry', why: 'Sulfonylureas do not act on GLUT2.' },
        { text: 'ATP-sensitive K⁺ channel, closing it', why: 'Correct. Closing K_ATP depolarizes the cell and releases insulin regardless of glucose, so hypoglycemia can occur.' },
        { text: 'Voltage-gated Ca²⁺ channel, blocking it', why: 'Blocking Ca²⁺ entry would reduce insulin release.' },
        { text: 'Glucokinase, activating it', why: 'Glucokinase activators exist experimentally but are not sulfonylureas.' },
        { text: 'GLP-1 receptor, activating it', why: 'GLP-1 agonists are glucose-dependent and rarely cause hypoglycemia alone.' },
      ],
      answer: 1,
      explanation: '**Sulfonylureas close K_ATP** (bind SUR1), bypassing the glucose → ATP step. Insulin release becomes glucose-independent → **hypoglycemia** with missed meals.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'On day 5 of a complete fast, a patient\'s brain is getting a large share of its energy from a fuel it barely used on day 1. Which change most directly allows this, and what is the main benefit?',
      choices: [
        { text: 'The brain begins oxidizing fatty acids, sparing glucose', why: 'Fatty acids are not a significant brain fuel.' },
        { text: 'High ketone body levels let the brain oxidize them, reducing gluconeogenesis from muscle protein', why: 'Correct.' },
        { text: 'The brain starts gluconeogenesis', why: 'The brain does not perform significant gluconeogenesis.' },
        { text: 'Muscle glycogen is exported to the brain', why: 'Muscle has no G6Pase, and glycogen is depleted.' },
        { text: 'Insulin rises, increasing brain glucose uptake', why: 'Insulin is low in fasting, and brain uptake is insulin-independent.' },
      ],
      answer: 1,
      explanation: 'As **ketones** rise, the brain uses them, lowering its glucose requirement and therefore the need for **amino acid-driven gluconeogenesis**. This is **protein sparing**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 4-year-old has an episode of lethargy after an overnight fast during a viral illness. Glucose is 38 mg/dL, lactate is markedly elevated, and ketones are present. Hepatomegaly is mild. A glucagon injection given early after a meal raises glucose, but one given after 16 hours of fasting does not. Which enzyme is most likely deficient?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Von Gierke patients fail to respond to glucagon even right after a meal, because glycogen can\'t be released as glucose.' },
        { text: 'Fructose-1,6-bisphosphatase', why: 'Correct. Glycogenolysis works (glucagon response when fed), but once glycogen is gone, gluconeogenesis from lactate/alanine/glycerol is blocked.' },
        { text: 'Muscle glycogen phosphorylase', why: 'No effect on blood glucose.' },
        { text: 'Glycogen synthase', why: 'GSD 0 has little glycogen, so glucagon would fail even after a meal; lactate is high after meals, not fasting.' },
        { text: 'Medium-chain acyl-CoA dehydrogenase', why: 'MCAD causes hypoketotic hypoglycemia without marked lactic acidosis.' },
      ],
      answer: 1,
      explanation: '**FBPase-1 deficiency:** fasting hypoglycemia **with lactic acidosis** once glycogen is exhausted. Lactate, alanine and glycerol all have to pass FBPase-1, so they pile up. Intact glycogenolysis explains the fed glucagon response.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A hepatocyte culture is switched from high glucose with insulin to low glucose with glucagon. Which set of changes will occur?',
      choices: [
        { text: 'F2,6BP ↑, pyruvate kinase active, glycogen synthase active', why: 'This is the fed state.' },
        { text: 'F2,6BP ↓, pyruvate kinase phosphorylated/inactive, glycogen phosphorylase active', why: 'Correct. All PKA-driven fasting changes.' },
        { text: 'F2,6BP ↓, pyruvate kinase active, glycogen synthase active', why: 'Mixed: PK and synthase would be inactive in fasting.' },
        { text: 'Glucokinase expression ↑, FBPase-1 inhibited', why: 'Both are fed-state changes.' },
        { text: 'No change, because glucagon acts only on muscle', why: 'Glucagon acts on liver, not muscle.' },
      ],
      answer: 1,
      explanation: 'PKA: **FBPase-2 on → F2,6BP ↓**; **PK phosphorylated (off)**; **phosphorylase on**; **synthase off**. The liver becomes a glucose exporter.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 23-year-old runner doing interval sprints has rising glycolytic flux in her quadriceps despite circulating epinephrine that is lowering glycolytic flux in her liver. Which best explains the difference?',
      choices: [
        { text: 'Muscle has glucagon receptors that activate PFK-2', why: 'Muscle lacks glucagon receptors.' },
        { text: 'Muscle isozymes of PFK-2 and pyruvate kinase are not inhibited by PKA, and AMP/Ca²⁺ drive glycogenolysis', why: 'Correct.' },
        { text: 'Epinephrine raises insulin in muscle', why: 'Epinephrine suppresses insulin release.' },
        { text: 'Liver lacks β2 receptors', why: 'Liver has β2 and α1 receptors.' },
        { text: 'Muscle has glucose-6-phosphatase', why: 'It doesn\'t; that is why muscle G6P stays for glycolysis.' },
      ],
      answer: 1,
      explanation: 'Tissue-specific **isozymes** decide the response. Liver PK (L) and PFK-2 are PKA-sensitive (glycolysis ↓); muscle M-type PK and muscle PFK-2 are not, and **AMP and Ca²⁺** push muscle glycogenolysis and glycolysis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 34-year-old woman fasts for 24 hours before a procedure. Structural exam shows right-sided paraspinal tissue texture changes and tenderness at T6–T9. Lab work later reveals hepatic fructose-1,6-bisphosphatase deficiency. Which substrate could still be used for gluconeogenesis in her liver?',
      choices: [
        { text: 'Lactate', why: 'Lactate → pyruvate → OAA → PEP → … must pass FBPase-1.' },
        { text: 'Alanine', why: 'Alanine → pyruvate; same block.' },
        { text: 'Glycerol', why: 'Glycerol enters as DHAP, which aldolase joins into fructose-1,6-BP; that still has to pass FBPase-1.' },
        { text: 'Propionate', why: 'Propionyl-CoA → succinyl-CoA → OAA; still must pass FBPase-1.' },
        { text: 'None of the usual gluconeogenic substrates can bypass the block', why: 'Correct. All of them enter below fructose-1,6-BP.' },
      ],
      answer: 4,
      explanation: 'All gluconeogenic substrates (**lactate, alanine, glycerol, propionate**) enter at or below **fructose-1,6-BP**, so all need **FBPase-1**. Only glycogen (and dietary sugar) can supply glucose. The **right T6–T9** findings match the **liver viscerosomatic** reflex through greater splanchnic sympathetics.',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 14-year-old with type 1 diabetes forgets insulin for 2 days. Which combination best describes her adipose tissue and liver?',
      choices: [
        { text: 'Lipolysis ↓; ketogenesis ↓', why: 'Without insulin, hormone-sensitive lipase is uninhibited.' },
        { text: 'Lipolysis ↑ (fatty acids and glycerol released); hepatic gluconeogenesis and ketogenesis ↑', why: 'Correct. Unopposed glucagon → hyperglycemia and DKA.' },
        { text: 'Lipoprotein lipase ↑; TAG storage ↑', why: 'These are insulin effects.' },
        { text: 'Glucose uptake via GLUT4 ↑', why: 'GLUT4 translocation requires insulin.' },
        { text: 'Hepatic glycogen synthesis ↑', why: 'Insulin absent → synthase inactive.' },
      ],
      answer: 1,
      explanation: 'No insulin = a permanent "fasting" signal despite high glucose: **lipolysis**, **gluconeogenesis**, **glycogenolysis** and **ketogenesis** run unopposed → **DKA**.',
      omm: false,
    },
  ],
}
