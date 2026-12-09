// Source: FMM1/Biochemistry.zip › Glucose Metabolism 2-PPP and Gluconeogenesis DSR (Monday, 8-10 9AM).pptx — Amanda Parker (29 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const pppSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pentose phosphate pathway: oxidative phase with G6PD producing NADPH, and nonoxidative phase with transketolase and transaldolase reconnecting to glycolysis; glutathione defense in red cells">
<style>
.pp-t{fill:var(--ink);font-size:13px;font-weight:700}
.pp-s{fill:var(--muted);font-size:11px}
.pp-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.pp-m{fill:var(--ink);font-size:12px}
</style>
<defs><marker id="pp-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="pp-t" x="340" y="18" text-anchor="middle">Pentose phosphate pathway (cytosol)</text>
<rect x="16" y="34" width="300" height="146" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="pp-b" x="28" y="54" fill="var(--c6)">OXIDATIVE (irreversible, rate-limiting)</text>
<text class="pp-m" x="28" y="80">Glucose-6-P</text>
<line x1="110" y1="76" x2="200" y2="76" stroke="var(--c6)" stroke-width="4" marker-end="url(#pp-a)"/>
<text class="pp-b" x="155" y="66" text-anchor="middle">G6PD</text>
<text class="pp-s" x="155" y="94" text-anchor="middle">NADP⁺ → NADPH</text>
<text class="pp-m" x="208" y="80">6-P-gluconate</text>
<line x1="250" y1="88" x2="250" y2="132" stroke="var(--ink)" stroke-width="2" marker-end="url(#pp-a)"/>
<text class="pp-s" x="258" y="106">NADPH</text>
<text class="pp-s" x="258" y="120">+ CO₂</text>
<text class="pp-m" x="196" y="150">Ribulose-5-P</text>
<text class="pp-s" x="28" y="122">+ by NADP⁺ · − by NADPH</text>
<text class="pp-s" x="28" y="170">2 NADPH + 1 CO₂ per G6P</text>
<rect x="340" y="34" width="326" height="146" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="pp-b" x="352" y="54" fill="var(--c1)">NONOXIDATIVE (reversible)</text>
<text class="pp-m" x="352" y="80">Ribose-5-P → nucleotides</text>
<text class="pp-s" x="352" y="100">Transketolase: moves 2 C (needs TPP = B1)</text>
<text class="pp-s" x="352" y="116">Transaldolase: moves 3 C</text>
<text class="pp-s" x="352" y="136">Interconverts C3–C7 sugars and returns</text>
<text class="pp-s" x="352" y="150">F6P + G3P to glycolysis (or recycles G6P</text>
<text class="pp-s" x="352" y="164">to make more NADPH)</text>
<line x1="290" y1="146" x2="346" y2="146" stroke="var(--ink)" stroke-width="2" marker-end="url(#pp-a)"/>
<rect x="16" y="196" width="650" height="96" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="pp-b" x="28" y="216">Red cell defense: why NADPH matters</text>
<text class="pp-m" x="28" y="242">H₂O₂ + 2 GSH</text>
<line x1="124" y1="238" x2="224" y2="238" stroke="var(--ink)" stroke-width="2" marker-end="url(#pp-a)"/>
<text class="pp-s" x="174" y="230" text-anchor="middle">GSH peroxidase (Se)</text>
<text class="pp-m" x="232" y="242">2 H₂O + GSSG</text>
<line x1="330" y1="238" x2="430" y2="238" stroke="var(--ink)" stroke-width="2" marker-end="url(#pp-a)"/>
<text class="pp-s" x="380" y="230" text-anchor="middle">GSH reductase</text>
<text class="pp-m" x="438" y="242">2 GSH (regenerated)</text>
<text class="pp-s" x="380" y="256" text-anchor="middle">NADPH → NADP⁺</text>
<text class="pp-s" x="28" y="280">No G6PD → no NADPH → no reduced glutathione → oxidant damage → Heinz bodies, bite cells, hemolysis</text>
</svg>`

const gngSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gluconeogenesis bypasses of the three irreversible glycolytic steps: pyruvate carboxylase and PEPCK, fructose-1,6-bisphosphatase, glucose-6-phosphatase, with their regulators">
<style>
.gn-t{fill:var(--ink);font-size:13px;font-weight:700}
.gn-s{fill:var(--muted);font-size:11px}
.gn-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.gn-m{fill:var(--ink);font-size:12px}
</style>
<defs><marker id="gn-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="gn-t" x="340" y="18" text-anchor="middle">Gluconeogenesis: 3 bypasses (liver; also kidney, intestine)</text>
<text class="gn-m" x="160" y="48" text-anchor="middle">Glucose</text>
<line x1="160" y1="120" x2="160" y2="58" stroke="var(--c4)" stroke-width="4" marker-end="url(#gn-a)"/>
<text class="gn-b" x="170" y="84">glucose-6-phosphatase</text>
<text class="gn-s" x="170" y="98">(ER; liver, kidney, gut)</text>
<text class="gn-m" x="160" y="136" text-anchor="middle">Glucose-6-P</text>
<line x1="160" y1="170" x2="160" y2="146" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gn-a)"/>
<text class="gn-m" x="160" y="184" text-anchor="middle">Fructose-6-P</text>
<line x1="160" y1="244" x2="160" y2="194" stroke="var(--c4)" stroke-width="4" marker-end="url(#gn-a)"/>
<text class="gn-b" x="170" y="214">fructose-1,6-bisphosphatase</text>
<text class="gn-s" x="170" y="228">RATE-LIMITING</text>
<text class="gn-m" x="160" y="260" text-anchor="middle">Fructose-1,6-BP</text>
<line x1="160" y1="300" x2="160" y2="270" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gn-a)"/>
<text class="gn-s" x="170" y="290">(reversible steps; 2 NADH used)</text>
<text class="gn-m" x="160" y="316" text-anchor="middle">Phosphoenolpyruvate</text>
<line x1="270" y1="352" x2="214" y2="322" stroke="var(--c4)" stroke-width="4" marker-end="url(#gn-a)"/>
<text class="gn-b" x="236" y="352" text-anchor="end">PEPCK (GTP)</text>
<text class="gn-m" x="296" y="364" text-anchor="middle">Oxaloacetate</text>
<line x1="430" y1="360" x2="352" y2="360" stroke="var(--c4)" stroke-width="4" marker-end="url(#gn-a)"/>
<text class="gn-b" x="392" y="388" text-anchor="middle">pyruvate carboxylase</text>
<text class="gn-s" x="392" y="350" text-anchor="middle">ATP, biotin, mito</text>
<text class="gn-m" x="470" y="364" text-anchor="middle">Pyruvate</text>
<text class="gn-s" x="470" y="330" text-anchor="middle">← lactate (Cori cycle)</text>
<text class="gn-s" x="470" y="316" text-anchor="middle">← alanine</text>
<rect x="400" y="40" width="266" height="250" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gn-b" x="412" y="60">Regulators</text>
<text class="gn-s" x="412" y="80">Pyruvate carboxylase:</text>
<text class="gn-b" x="412" y="96" fill="var(--c4)">+ acetyl-CoA</text>
<text class="gn-s" x="412" y="120">Fructose-1,6-bisphosphatase:</text>
<text class="gn-b" x="412" y="136" fill="var(--c4)">+ ATP</text>
<text class="gn-b" x="412" y="152" fill="var(--c6)">− AMP, − fructose-2,6-BP</text>
<text class="gn-s" x="412" y="176">Hormones:</text>
<text class="gn-s" x="412" y="192">glucagon ↓ F2,6BP → FBPase-1 on</text>
<text class="gn-s" x="412" y="208">glucagon inactivates liver PK → PEP kept</text>
<text class="gn-s" x="412" y="232">Substrates: lactate, glycerol,</text>
<text class="gn-s" x="412" y="248">glucogenic amino acids, propionate</text>
<text class="gn-s" x="412" y="272">NOT even-chain fatty acids</text>
</svg>`

export default {
  summary: [
    'The **pentose phosphate pathway (HMP shunt)** in the cytosol makes **NADPH** (fatty acid and steroid synthesis, **glutathione** antioxidant defense) and **ribose-5-P** (nucleotides). Its **oxidative phase** is irreversible and rate-limited by **G6PD** (activated by **NADP⁺**, inhibited by **NADPH**). The **nonoxidative phase** (transketolase, which needs **TPP/thiamine**, and transaldolase) is reversible and adapts to what the cell needs.',
    '**G6PD deficiency** (X-linked; the most common enzyme disorder) → no NADPH → **no reduced glutathione** in RBCs → oxidant stress from **sulfa drugs, primaquine, nitrofurantoin, infection, fava beans** → episodic **hemolysis** with **Heinz bodies** and **bite cells**.',
    '**Gluconeogenesis** (mainly **liver**; also kidney and intestine) makes glucose from **lactate, glycerol, glucogenic amino acids and propionate** during fasting and exercise. It bypasses glycolysis\'s 3 irreversible steps: **pyruvate carboxylase** (biotin, mitochondria) + **PEPCK**; **fructose-1,6-bisphosphatase** (rate-limiting); **glucose-6-phosphatase** (ER of liver, kidney, gut).',
    'Reciprocal regulation prevents a futile cycle: **acetyl-CoA activates pyruvate carboxylase**; **AMP** turns PFK-1 on and FBPase-1 off; **ATP** does the reverse; **fructose-2,6-BP** activates PFK-1 and **inhibits FBPase-1**. Glucagon lowers F2,6BP → gluconeogenesis.',
    'Cost: glycolysis **yields 2 ATP**; gluconeogenesis **spends 4 ATP + 2 GTP** (6 high-energy bonds) per glucose. The **Cori cycle** recycles muscle lactate into liver glucose.',
  ],
  sections: [
    {
      id: 'ppp',
      title: 'Pentose phosphate pathway',
      nodes: [
        {
          type: 'p',
          text: 'Glycolysis makes ATP; the PPP makes **reducing power (NADPH)** and **sugars**. It produces **no ATP**. Tissues use it in proportion to their NADPH demand: **RBCs** (antioxidant defense), and tissues that make fatty acids and steroids: **liver, adipose, mammary gland, adrenal cortex**. **Skeletal muscle** has almost none.',
        },
        { type: 'svg', title: 'PPP and glutathione defense', svg: pppSvg },
        {
          type: 'table',
          title: 'Two phases',
          head: ['Phase', 'Character', 'Key enzymes', 'Output'],
          rows: [
            ['**Oxidative**', '**Irreversible, rate-limiting**', '**G6PD** (committed, regulated step) → lactone → 6-phosphogluconate → **oxidative decarboxylation**', '**2 NADPH + 1 CO₂** per G6P; ribulose-5-P'],
            ['**Nonoxidative**', '**Reversible** "carbon shuffle"', '**Transketolase** (moves **2 C**; needs **TPP** from **vitamin B1**) and **transaldolase** (moves **3 C**)', '**Ribose-5-P**; C3–C7 sugars; F6P and G3P back to glycolysis'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Oxidative phase: G6PD is the committed step.', identify: ['Glucose-6-P', 'G6PD → NADPH', '6-Phosphogluconate', 'Oxidative decarboxylation → NADPH + CO₂', 'Ribulose-5-P'] },
        {
          type: 'list',
          title: 'Regulation of G6PD',
          items: [
            '**Stimulated by NADP⁺**; **inhibited by NADPH**, a potent **competitive** inhibitor.',
            'Normally the NADPH/NADP⁺ ratio is high enough to hold G6PD mostly off. When NADPH is consumed (oxidant stress, lipid synthesis), the ratio falls and flux rises automatically.',
            'When **PFK-1 is inactive**, G6P is diverted ("shunted") into this pathway.',
          ],
        },
        {
          type: 'table',
          title: 'Cellular need sets the direction (Marks)',
          head: ['Need', 'What the pathway does'],
          rows: [
            ['**NADPH only**', 'Oxidative phase makes NADPH; nonoxidative reactions convert ribulose-5-P back to **G6P** to make more NADPH'],
            ['**NADPH + ribose-5-P**', 'Oxidative phase; isomerase converts ribulose-5-P → **ribose-5-P**'],
            ['**Ribose-5-P only**', '**Only the nonoxidative** reactions (high NADPH inhibits G6PD): transketolase and transaldolase convert **F6P + G3P → ribose-5-P**'],
            ['**NADPH + pyruvate (energy)**', 'Both phases; ribulose-5-P → F6P + G3P → **glycolysis → pyruvate**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Thiamine (B1) deficiency** cuts **transketolase** activity, along with pyruvate dehydrogenase and α-ketoglutarate dehydrogenase (also TPP enzymes). Clinically: **Wernicke encephalopathy** (confusion, ophthalmoplegia, ataxia) and **beriberi**.',
            'Measuring **RBC transketolase activity** (before and after adding TPP) tests for thiamine deficiency.',
            'In alcoholics, give **thiamine before glucose**: glucose loading drives TPP-dependent enzymes and can precipitate Wernicke.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'g6pd',
      title: 'G6PD deficiency',
      nodes: [
        {
          type: 'list',
          title: 'Key facts',
          items: [
            '**X-linked** (affects mainly males); the **most common human enzyme disorder** (>400 million people); severity depends on the mutation.',
            'Without G6PD, RBCs cannot make **NADPH**, so they cannot keep **glutathione reduced** to neutralize oxidants.',
            'Oxidized **hemoglobin** denatures and precipitates on the membrane as **Heinz bodies**; splenic macrophages bite them out, leaving **bite cells**. Oxidized membrane proteins make cells **rigid**, so they are removed (hemolysis).',
            'Symptoms: fatigue, dyspnea, **dark urine**, **jaundice** (including **neonatal jaundice** at 1–4 days).',
            'Triggers: **sulfa drugs** (sulfonamides), **nitrofurantoin**, **antimalarials (primaquine)**, **infections** (macrophages release free radicals), **fava beans**.',
          ],
        },
        { type: 'slide', n: 13, caption: 'G6PD deficiency in the RBC: Heinz bodies and bite cells.', identify: ['Heinz bodies (denatured Hb)', 'Bite cells', 'Oxidized membrane proteins → rigid cell'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why RBCs are hit hardest: they have **no mitochondria** and **no nucleus**, so the **PPP is their only NADPH source** and they cannot make new enzyme. Old RBCs, with the least G6PD left, lyse first.',
            'Many variants (e.g., **G6PD A−**) make an unstable enzyme, so hemolysis is **self-limited**: young, enzyme-rich cells survive.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 15, caption: 'Example vignette: a Mediterranean man with dark urine and hemolysis.', identify: ['Hb 10.2 (low)', 'Reticulocytes 8.5% (high)', 'Indirect bilirubin 2.8 (high)'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'G6PD vignette pattern: a male of **African, Mediterranean or Asian** descent, a **trigger** 1–3 days earlier, **episodic intravascular hemolysis** (↓ haptoglobin, ↑ LDH, hemoglobinuria), **Heinz bodies and bite cells**.',
            '**Don\'t test G6PD activity during an acute episode**: reticulocytes have high enzyme and can give a false normal. Retest ~2–3 months later.',
            'The lecture\'s first vignette uses **aspirin** at fever doses as the trigger plus a febrile illness. **Infection** is the commonest real-world trigger; aspirin is a weak trigger at most.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Why the mutation persists: carrying it offers some **protection against *Plasmodium falciparum* malaria**, the same balancing selection seen with sickle cell trait.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gng',
      title: 'Gluconeogenesis',
      nodes: [
        {
          type: 'p',
          text: 'The brain and RBCs need glucose continuously, but liver glycogen lasts only ~12–24 hours of fasting. **Gluconeogenesis** builds new glucose from **non-carbohydrate carbon**. It shares the reversible steps of glycolysis but must **bypass the three irreversible steps**: running them backward is too unfavorable (glycolysis ΔG ≈ −74 kJ/mol), and separate enzymes allow **reciprocal regulation**.',
        },
        {
          type: 'table',
          title: 'Substrates',
          head: ['Substrate', 'Source', 'Enters as'],
          rows: [
            ['**Lactate**', 'Exercising muscle, RBCs (**Cori cycle**)', 'Pyruvate (lactate dehydrogenase)'],
            ['**Glucogenic amino acids**', 'Muscle protein (alanine) in fasting', 'Pyruvate or TCA intermediates → OAA'],
            ['**Glycerol**', 'Triglyceride breakdown in adipose', 'DHAP (glycerol kinase in liver)'],
            ['**Propionate**', '**Odd-chain** fatty acids', 'Succinyl-CoA → OAA'],
          ],
          caption: 'Needed during strenuous exercise, fasting and carbohydrate starvation. Occurs mainly in the liver, to a lesser extent in kidney and small intestine.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Even-chain fatty acids cannot make net glucose**: their acetyl-CoA enters the TCA cycle and both carbons are lost as CO₂ (pyruvate dehydrogenase is irreversible). Only the **glycerol** backbone and **odd-chain** propionate count.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 20, caption: 'Gluconeogenesis and the Cori cycle.', identify: ['Muscle glycolysis → lactate', 'Lactate → liver', 'Liver gluconeogenesis → glucose back to muscle', 'Net cost to the liver'] },
        { type: 'svg', title: 'Gluconeogenic bypasses and regulators', svg: gngSvg },
        {
          type: 'table',
          title: 'The three bypasses',
          head: ['Glycolytic step bypassed', 'Gluconeogenic enzyme(s)', 'Notes'],
          rows: [
            ['**Pyruvate kinase**', '**Pyruvate carboxylase**: pyruvate + HCO₃⁻ + ATP → **oxaloacetate** (mitochondrial; **biotin**). **PEPCK**: OAA + **GTP** → **PEP** + CO₂', 'Two enzymes; OAA must be shuttled out of the mitochondria (malate/aspartate shuttle)'],
            ['**PFK-1**', '**Fructose-1,6-bisphosphatase**: F1,6BP + H₂O → F6P + Pi', 'Simple hydrolysis; **rate-limiting step of gluconeogenesis**'],
            ['**Hexokinase / glucokinase**', '**Glucose-6-phosphatase**: G6P + H₂O → glucose + Pi', 'Embedded in the **ER membrane**; only in **liver, kidney, intestine**, which is why only they release free glucose'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why muscle cannot raise blood glucose: muscle **lacks glucose-6-phosphatase**. Muscle glycogen becomes G6P that must stay in the muscle and be burned there. Other tissues can run most gluconeogenic steps (they are reversible), but only the **last step** decides who can export glucose.',
          ],
        },
        {
          type: 'table',
          title: 'Energy budget',
          head: ['Pathway', 'High-energy bonds per glucose'],
          rows: [
            ['**Glycolysis**', '**+2 ATP** (net) and +2 NADH'],
            ['**Gluconeogenesis**', '**−4 ATP − 2 GTP** (6 bonds) and −2 NADH'],
            ['**Futile cycle (both at once)**', 'Wastes **4 ATP equivalents** per turn, which is why the two must be regulated **reciprocally**'],
          ],
        },
        {
          type: 'table',
          title: 'Reciprocal regulation',
          head: ['Signal', 'Glycolysis', 'Gluconeogenesis'],
          rows: [
            ['**Acetyl-CoA ↑** (fatty acid oxidation in fasting; ATP slows the TCA cycle)', 'Inhibits PDH (beyond)', '**Activates pyruvate carboxylase**: sends pyruvate toward glucose'],
            ['**AMP ↑** (low energy)', '**Activates PFK-1**', '**Inhibits FBPase-1**'],
            ['**ATP ↑** (high energy)', 'Inhibits PFK-1', '**Activates FBPase-1**'],
            ['**Fructose-2,6-BP ↑** (insulin)', '**Activates PFK-1**', '**Inhibits FBPase-1**'],
            ['**Glucagon**', '↓ F2,6BP; PKA inactivates liver PK', '↑ FBPase-1 activity; PEP is not lost to pyruvate; **induces PEPCK** (beyond)'],
          ],
        },
        { type: 'slide', n: 26, caption: 'Reciprocal regulation and the ATP cost of each pathway.', identify: ['Glycolysis: net 2 ATP', 'Gluconeogenesis: 4 ATP + 2 GTP', 'Futile cycle wastes 4 ATP equivalents'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Gluconeogenic enzyme defects present as **fasting hypoglycemia with lactic acidosis**.',
            '**Glucose-6-phosphatase** deficiency = **von Gierke disease** (GSD I): severe fasting hypoglycemia, lactic acidosis, hyperuricemia, hypertriglyceridemia, big liver and kidneys. It blocks both glycogenolysis and gluconeogenesis.',
            '**Pyruvate carboxylase** deficiency or **biotin** deficiency (raw egg whites, avidin) → lactic acidosis, hypoglycemia.',
            '**Alcohol** inhibits gluconeogenesis (high NADH pushes pyruvate → lactate and OAA → malate) → **fasting hypoglycemia** in binge drinkers.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The main products of the oxidative phase of the pentose phosphate pathway are:',
      choices: [
        { text: 'ATP and NADH', why: 'ATP and NADH come from glycolysis and the TCA cycle; the PPP makes no ATP.' },
        { text: 'NADPH, CO₂ and ribulose-5-phosphate', why: 'Correct.' },
        { text: 'Glycogen and UDP-glucose', why: 'Glycogen and UDP-glucose belong to glycogen synthesis, not the PPP.' },
        { text: 'Pyruvate and lactate', why: 'Pyruvate and lactate are glycolysis end products.' },
        { text: 'FADH₂', why: 'The PPP dehydrogenases use NADP⁺, not FAD.' },
      ],
      answer: 1,
      explanation: 'G6PD and 6-phosphogluconate dehydrogenase: **2 NADPH + CO₂** per G6P → ribulose-5-P.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'G6PD is most strongly inhibited by:',
      choices: [
        { text: 'NADP⁺', why: 'NADP⁺ is G6PD\'s substrate and activator; a high NADP⁺ level speeds the pathway.' },
        { text: 'NADPH', why: 'Correct: competitive inhibitor.' },
        { text: 'ATP', why: 'ATP regulates energy pathways (PFK-1, phosphorylase); G6PD responds to NADP⁺/NADPH.' },
        { text: 'Fructose-2,6-bisphosphate', why: 'F2,6BP regulates PFK-1 and FBPase-1, not G6PD.' },
        { text: 'Acetyl-CoA', why: 'Acetyl-CoA activates pyruvate carboxylase; it doesn\'t control G6PD.' },
      ],
      answer: 1,
      explanation: '**NADPH** inhibits G6PD; a falling NADPH/NADP⁺ ratio speeds the pathway.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which tissue has virtually no pentose phosphate pathway activity?',
      choices: [
        { text: 'Liver', why: 'Liver uses the PPP heavily to supply NADPH for fatty acid and cholesterol synthesis.' },
        { text: 'Adrenal cortex', why: 'Adrenal cortex needs NADPH for steroid hydroxylations (P450 enzymes).' },
        { text: 'Erythrocytes', why: 'RBCs depend on the PPP for NADPH to keep glutathione reduced; that is why G6PD deficiency causes hemolysis.' },
        { text: 'Skeletal muscle', why: 'Correct.' },
        { text: 'Lactating mammary gland', why: 'Lactating mammary gland makes large amounts of milk fat and needs NADPH.' },
      ],
      answer: 3,
      explanation: 'Low fatty acid synthesis → skeletal muscle virtually **lacks** the PPP.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Transketolase requires which cofactor?',
      choices: [
        { text: 'Biotin', why: 'Biotin is the cofactor for carboxylases (pyruvate, acetyl-CoA, propionyl-CoA carboxylase).' },
        { text: 'Thiamine pyrophosphate (vitamin B1)', why: 'Correct.' },
        { text: 'Pyridoxal phosphate', why: 'PLP is for transaminases, glycogen phosphorylase and ALA synthase.' },
        { text: 'Cobalamin', why: 'Cobalamin (B12) is for methylmalonyl-CoA mutase and methionine synthase.' },
        { text: 'Tetrahydrofolate', why: 'THF carries one-carbon units for nucleotide and amino acid synthesis.' },
      ],
      answer: 1,
      explanation: '**TPP** (thiamine): transketolase moves 2-carbon units.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A cell needs ribose-5-phosphate for DNA synthesis but already has plenty of NADPH. How is ribose-5-P made?',
      choices: [
        { text: 'Only by the oxidative phase', why: 'High NADPH inhibits G6PD, so the oxidative phase would be shut down.' },
        { text: 'By the nonoxidative phase, converting F6P and G3P to ribose-5-P', why: 'Correct.' },
        { text: 'From glycogen directly', why: 'Glycogen yields G1P/glucose; it doesn\'t make ribose directly.' },
        { text: 'Through gluconeogenesis', why: 'Gluconeogenesis makes glucose, not ribose-5-P.' },
        { text: 'It cannot be made', why: 'The nonoxidative phase is reversible and can make ribose-5-P from glycolytic intermediates without making NADPH.' },
      ],
      answer: 1,
      explanation: 'High NADPH shuts G6PD, so **transketolase/transaldolase** run in reverse from glycolytic intermediates.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The inheritance pattern of G6PD deficiency is:',
      choices: [
        { text: 'Autosomal dominant', why: 'G6PD deficiency is not autosomal dominant: affected males usually have unaffected fathers and inherit it from carrier mothers.' },
        { text: 'Autosomal recessive', why: 'Autosomal recessive is pyruvate kinase deficiency; G6PD is on the X chromosome.' },
        { text: 'X-linked', why: 'Correct.' },
        { text: 'Mitochondrial', why: 'G6PD is a nuclear gene; mitochondrial disorders pass only from mothers to all children.' },
        { text: 'Y-linked', why: 'No disease enzyme of this kind is Y-linked; the Y chromosome carries very few genes.' },
      ],
      answer: 2,
      explanation: '**X-linked**, so mostly males are affected.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Heinz bodies in G6PD deficiency are:',
      choices: [
        { text: 'Nuclear remnants', why: 'Nuclear remnants in RBCs are Howell-Jolly bodies (asplenia).' },
        { text: 'Precipitated denatured (oxidized) hemoglobin', why: 'Correct.' },
        { text: 'Iron granules', why: 'Iron granules are Pappenheimer bodies (sideroblastic anemia, lead).' },
        { text: 'Ribosomal RNA', why: 'Aggregated ribosomal RNA is basophilic stippling (lead poisoning, thalassemia).' },
        { text: 'Malaria parasites', why: 'Malaria parasites appear as ring forms, not Heinz bodies (though G6PD deficiency offers some malaria protection).' },
      ],
      answer: 1,
      explanation: 'Oxidized Hb denatures and sticks to the membrane; the spleen removes it → **bite cells**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which is NOT a substrate for net glucose synthesis?',
      choices: [
        { text: 'Lactate', why: 'Lactate is converted to pyruvate and then glucose in the liver (Cori cycle).' },
        { text: 'Glycerol', why: 'Glycerol enters as DHAP via glycerol kinase in liver and is gluconeogenic.' },
        { text: 'Alanine', why: 'Alanine is transaminated to pyruvate (glucose-alanine cycle) and is gluconeogenic.' },
        { text: 'Propionate', why: 'Propionate becomes succinyl-CoA (B12) → OAA, so it can make glucose.' },
        { text: 'Palmitate (even-chain fatty acid)', why: 'Correct: acetyl-CoA cannot make net glucose.' },
      ],
      answer: 4,
      explanation: 'Even-chain FAs → acetyl-CoA; PDH is irreversible and TCA loses 2 CO₂.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which enzyme catalyzes the rate-limiting step of gluconeogenesis?',
      choices: [
        { text: 'Pyruvate carboxylase', why: 'Pyruvate carboxylase is the first bypass step, but per the lecture the rate-limiting step is FBPase-1.' },
        { text: 'PEPCK', why: 'PEPCK is mainly controlled by gene expression and isn\'t the rate-limiting step.' },
        { text: 'Fructose-1,6-bisphosphatase', why: 'Correct.' },
        { text: 'Glucose-6-phosphatase', why: 'G6Pase is the last step, shared with glycogenolysis; it isn\'t rate-limiting.' },
        { text: 'PFK-2', why: 'PFK-2/FBPase-2 sets F2,6BP levels; it regulates the pathway but isn\'t a gluconeogenic step.' },
      ],
      answer: 2,
      explanation: '**FBPase-1** is rate-limiting.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Pyruvate carboxylase is allosterically activated by:',
      choices: [
        { text: 'AMP', why: 'AMP activates PFK-1 and inhibits FBPase-1; it doesn\'t activate pyruvate carboxylase.' },
        { text: 'Acetyl-CoA', why: 'Correct.' },
        { text: 'Insulin', why: 'Insulin is a hormone acting through a receptor, and it doesn\'t promote gluconeogenesis.' },
        { text: 'Fructose-2,6-BP', why: 'F2,6BP regulates PFK-1/FBPase-1, not pyruvate carboxylase.' },
        { text: 'NADPH', why: 'NADPH isn\'t a regulator of pyruvate carboxylase.' },
      ],
      answer: 1,
      explanation: 'High **acetyl-CoA** (from fatty acid oxidation) → pyruvate goes to OAA for gluconeogenesis.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Skeletal muscle cannot release free glucose into blood because it lacks:',
      choices: [
        { text: 'Hexokinase', why: 'Muscle has hexokinase; the problem is getting glucose out, not phosphorylating it.' },
        { text: 'Glycogen phosphorylase', why: 'Muscle has its own phosphorylase isozyme; its absence is McArdle disease.' },
        { text: 'Glucose-6-phosphatase', why: 'Correct.' },
        { text: 'GLUT4', why: 'Muscle has GLUT4 for uptake; export is blocked because G6P can\'t be dephosphorylated.' },
        { text: 'Phosphoglucomutase', why: 'Muscle has phosphoglucomutase, converting G1P to G6P for glycolysis.' },
      ],
      answer: 2,
      explanation: '**G6Pase** is only in liver, kidney and intestine (ER).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'How many high-energy phosphate bonds does gluconeogenesis consume per glucose?',
      choices: [
        { text: '2', why: '2 is the net ATP yield of glycolysis, not the cost of gluconeogenesis.' },
        { text: '4', why: '4 is roughly what a futile cycle between the two pathways wastes, not the full gluconeogenic cost.' },
        { text: '6 (4 ATP + 2 GTP)', why: 'Correct.' },
        { text: '8', why: '8 overcounts; the bypasses use 2 ATP (pyruvate carboxylase), 2 GTP (PEPCK) and 2 ATP (phosphoglycerate kinase).' },
        { text: '36', why: '36 approximates the ATP from complete glucose oxidation, not the cost of making glucose.' },
      ],
      answer: 2,
      explanation: '2 ATP (pyruvate carboxylase) + 2 GTP (PEPCK) + 2 ATP (phosphoglycerate kinase) = **6**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 32-year-old African-American man develops fatigue, jaundice and dark urine 2 days after a febrile illness treated with an over-the-counter medication. Hb is 8.2 g/dL with reticulocytosis and elevated indirect bilirubin. The smear shows Heinz bodies and bite cells. His maternal uncle had a "blood disorder." Which enzyme is deficient?',
      choices: [
        { text: 'Pyruvate kinase', why: 'PK deficiency causes chronic hemolysis from birth, with no oxidant trigger and no Heinz bodies; it is autosomal recessive.' },
        { text: 'Glucose-6-phosphate dehydrogenase', why: 'Correct.' },
        { text: 'Spectrin (not an enzyme)', why: 'Hereditary spherocytosis (spectrin) shows spherocytes and is autosomal dominant; it isn\'t triggered by drugs or infection.' },
        { text: 'Transketolase', why: 'Transketolase deficiency/thiamine lack causes Wernicke-Korsakoff, not hemolysis.' },
        { text: 'Glucose-6-phosphatase', why: 'Glucose-6-phosphatase deficiency (von Gierke) causes hypoglycemia and hepatomegaly, not hemolysis.' },
      ],
      answer: 1,
      explanation: 'Oxidant trigger + Heinz bodies + bite cells + maternal-line male relative = **X-linked G6PD deficiency**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 22-year-old soldier of Mediterranean descent starts primaquine for malaria prophylaxis. Three days later he has dark urine and scleral icterus. Why are his red cells unable to handle primaquine?',
      choices: [
        { text: 'They lack mitochondria to make ATP', why: 'True for all RBCs, not specific.' },
        { text: 'Without G6PD they cannot make NADPH to keep glutathione reduced', why: 'Correct.' },
        { text: 'Primaquine inhibits pyruvate kinase', why: 'Primaquine is an oxidant stressor; it doesn\'t inhibit pyruvate kinase.' },
        { text: 'Primaquine blocks spectrin', why: 'Primaquine doesn\'t act on spectrin; the RBC membrane damage is oxidative.' },
        { text: 'He has thiamine deficiency', why: 'Thiamine deficiency doesn\'t cause drug-triggered hemolysis.' },
      ],
      answer: 1,
      explanation: 'NADPH → glutathione reductase → GSH → glutathione peroxidase clears H₂O₂. No G6PD = no defense.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 49-year-old with alcohol use disorder arrives confused with nystagmus and a wide-based gait. Before dextrose is given, the team administers IV thiamine. Which enzyme activity, measured in RBCs, would confirm the deficiency?',
      choices: [
        { text: 'G6PD', why: 'G6PD uses NADP⁺, not thiamine, so its activity doesn\'t reflect thiamine status.' },
        { text: 'Transketolase', why: 'Correct.' },
        { text: 'Transaldolase', why: 'Transaldolase doesn\'t use TPP, so its activity doesn\'t change with thiamine.' },
        { text: 'Pyruvate carboxylase', why: 'Pyruvate carboxylase uses biotin and isn\'t present in RBCs (no mitochondria).' },
        { text: 'Glucose-6-phosphatase', why: 'G6Pase is in liver, kidney and gut, not RBCs, and doesn\'t use thiamine.' },
      ],
      answer: 1,
      explanation: '**Wernicke encephalopathy**: thiamine (TPP) deficiency; RBC **transketolase** activity (with TPP stimulation) confirms it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A marathon runner finishes with blood lactate of 9 mmol/L. Over the next hour lactate normalizes and blood glucose is maintained. Which process accounts for this?',
      choices: [
        { text: 'Muscle converts lactate to glucose and releases it', why: 'Muscle lacks glucose-6-phosphatase and doesn\'t run gluconeogenesis, so it can\'t turn lactate into blood glucose.' },
        { text: 'The Cori cycle: liver converts lactate to glucose by gluconeogenesis', why: 'Correct.' },
        { text: 'Lactate is excreted unchanged in urine', why: 'Only a small fraction of lactate is excreted; most is cleared by the liver and heart.' },
        { text: 'Red cells oxidize lactate', why: 'RBCs have no mitochondria; they produce lactate rather than oxidize it.' },
        { text: 'The PPP converts lactate to ribose', why: 'The PPP starts from G6P; lactate can\'t enter it directly.' },
      ],
      answer: 1,
      explanation: 'Muscle lactate → liver (LDH → pyruvate → gluconeogenesis) → glucose back to muscle = **Cori cycle**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 4-month-old has a doll-like face, a protuberant abdomen with massive hepatomegaly, and seizures after 3–4 hours without feeding. Labs: glucose 30 mg/dL, lactate high, uric acid and triglycerides high. Glucagon does not raise glucose. Which enzyme is deficient?',
      choices: [
        { text: 'Glycogen phosphorylase (muscle)', why: 'McArdle (muscle phosphorylase) causes exercise cramps without hepatomegaly or hypoglycemia.' },
        { text: 'Glucose-6-phosphatase', why: 'Correct: von Gierke.' },
        { text: 'Fructose-1,6-bisphosphatase', why: 'FBPase-1 deficiency causes fasting hypoglycemia but less hepatomegaly, and glucagon works while glycogen lasts.' },
        { text: 'G6PD', why: 'G6PD deficiency causes hemolysis, not hypoglycemia or hepatomegaly.' },
        { text: 'Aldolase B', why: 'Aldolase B deficiency causes symptoms only after fructose exposure.' },
      ],
      answer: 1,
      explanation: '**Von Gierke (GSD I)**: no G6Pase → neither glycogen nor gluconeogenesis can release glucose; G6P backs up → lactate, urate, TG.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 23-year-old binge drinks without eating for 2 days and is found confused with glucose 40 mg/dL. Why does alcohol cause fasting hypoglycemia?',
      choices: [
        { text: 'Ethanol activates glucokinase', why: 'Ethanol doesn\'t activate glucokinase.' },
        { text: 'Ethanol metabolism raises NADH/NAD⁺, diverting pyruvate to lactate and OAA to malate, starving gluconeogenesis', why: 'Correct.' },
        { text: 'Ethanol stimulates insulin release only', why: 'Alcohol doesn\'t primarily cause hypoglycemia through insulin; the block is in hepatic gluconeogenesis.' },
        { text: 'Ethanol inhibits G6PD', why: 'Ethanol doesn\'t inhibit G6PD; that would cause hemolysis, not hypoglycemia.' },
        { text: 'Ethanol activates PFK-1', why: 'Ethanol doesn\'t activate PFK-1.' },
      ],
      answer: 1,
      explanation: 'High **NADH** from ADH/ALDH pulls **pyruvate → lactate** and **OAA → malate**, so gluconeogenic substrates are lost; glycogen is already gone after fasting.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'During an overnight fast, adipose lipolysis releases fatty acids that the liver oxidizes. How does this help the liver make glucose?',
      choices: [
        { text: 'Fatty acids are converted directly into glucose', why: 'Even-chain fatty acids yield only acetyl-CoA, which can\'t give net glucose because PDH is irreversible.' },
        { text: 'β-oxidation supplies acetyl-CoA, which activates pyruvate carboxylase, and ATP/NADH to power gluconeogenesis', why: 'Correct.' },
        { text: 'Fatty acids activate PFK-1', why: 'Fatty acids don\'t activate PFK-1; in fasting, liver glycolysis is turned down.' },
        { text: 'Fatty acids inhibit glucose-6-phosphatase', why: 'Fatty acids don\'t inhibit G6Pase; that would block glucose release.' },
        { text: 'Fatty acids raise fructose-2,6-BP', why: 'In fasting, F2,6BP falls (glucagon), which favors gluconeogenesis; fatty acids don\'t raise it.' },
      ],
      answer: 1,
      explanation: 'Acetyl-CoA **activates pyruvate carboxylase** (and inhibits PDH); FA oxidation also provides the **energy** gluconeogenesis needs. Glycerol is the only glucogenic part of triglyceride.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 2-year-old with fever and poor intake has hypoglycemia, lactic acidosis and ketosis. Glucagon raises glucose only briefly. Enzyme assay finds deficient fructose-1,6-bisphosphatase. Why does fasting expose this defect?',
      choices: [
        { text: 'Glycogen stores are normal and keep him well until they run out; then gluconeogenesis from lactate, alanine and glycerol is blocked at the rate-limiting step', why: 'Correct.' },
        { text: 'He cannot store glycogen at all', why: 'Glycogen storage is normal in FBPase deficiency; that is why he is well until stores run out.' },
        { text: 'His RBCs lyse', why: 'There is no hemolysis; FBPase is a liver/kidney enzyme.' },
        { text: 'His muscle cannot take up glucose', why: 'Muscle glucose uptake isn\'t the problem; hepatic glucose production is.' },
        { text: 'He lacks glucokinase', why: 'Glucokinase loss causes mild hyperglycemia, not fasting hypoglycemia with lactic acidosis.' },
      ],
      answer: 0,
      explanation: 'With **FBPase-1** missing, nothing below fructose-1,6-BP can become glucose. Once glycogen is used up, he becomes hypoglycemic and lactate accumulates.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
