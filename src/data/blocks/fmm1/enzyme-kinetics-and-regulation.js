// Source: FMM1/Biochemistry.zip › Enzyme- Kinetics and Regulation (Wednesday, 8-5 10AM).pptx (22 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const lbSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lineweaver-Burk plots comparing no inhibitor with competitive, noncompetitive and uncompetitive inhibition">
<style>
.lb-t{fill:var(--ink);font-size:13px;font-weight:700}
.lb-s{fill:var(--muted);font-size:11px}
.lb-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.lb-ax{stroke:var(--line);stroke-width:1.5}
.lb-n{stroke:var(--ink);stroke-width:2.5}
.lb-i{stroke:var(--c6);stroke-width:2.5}
</style>
<text class="lb-t" x="340" y="18" text-anchor="middle">Lineweaver-Burk (1/v vs 1/[S]): slope = Km/Vmax, y-intercept = 1/Vmax, x-intercept = −1/Km</text>
<g>
<line class="lb-ax" x1="20" y1="200" x2="210" y2="200"/><line class="lb-ax" x1="80" y1="60" x2="80" y2="220"/>
<line class="lb-n" x1="40" y1="200" x2="200" y2="140"/>
<line class="lb-i" x1="60" y1="200" x2="200" y2="80"/>
<circle cx="80" cy="185" r="4" fill="var(--ink)"/>
<text class="lb-b" x="115" y="240" text-anchor="middle">Competitive</text>
<text class="lb-s" x="115" y="256" text-anchor="middle">lines cross on the y-axis</text>
<text class="lb-s" x="115" y="270" text-anchor="middle">Km ↑ · Vmax same</text>
<text class="lb-s" x="115" y="284" text-anchor="middle">overcome by more substrate</text>
</g>
<g>
<line class="lb-ax" x1="240" y1="200" x2="440" y2="200"/><line class="lb-ax" x1="300" y1="60" x2="300" y2="220"/>
<line class="lb-n" x1="270" y1="200" x2="430" y2="146"/>
<line class="lb-i" x1="270" y1="200" x2="430" y2="92"/>
<text class="lb-b" x="340" y="240" text-anchor="middle">Noncompetitive</text>
<text class="lb-s" x="340" y="256" text-anchor="middle">lines cross on the x-axis</text>
<text class="lb-s" x="340" y="270" text-anchor="middle">Vmax ↓ · Km same</text>
<text class="lb-s" x="340" y="284" text-anchor="middle">not overcome by substrate</text>
</g>
<g>
<line class="lb-ax" x1="470" y1="200" x2="670" y2="200"/><line class="lb-ax" x1="530" y1="60" x2="530" y2="220"/>
<line class="lb-n" x1="500" y1="200" x2="660" y2="146"/>
<line class="lb-i" x1="485" y1="174" x2="660" y2="115"/>
<text class="lb-b" x="570" y="240" text-anchor="middle">Uncompetitive</text>
<text class="lb-s" x="570" y="256" text-anchor="middle">parallel lines</text>
<text class="lb-s" x="570" y="270" text-anchor="middle">Km ↓ · Vmax ↓</text>
<text class="lb-s" x="570" y="284" text-anchor="middle">(beyond lecture)</text>
</g>
<line class="lb-n" x1="250" y1="42" x2="280" y2="42"/><text class="lb-s" x="286" y="46">no inhibitor</text>
<line class="lb-i" x1="380" y1="42" x2="410" y2="42"/><text class="lb-s" x="416" y="46">+ inhibitor</text>
</svg>`

const ctrlSvg = `
<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pathway regulation: the rate-limiting committed step, feedback inhibition by the end product and feed-forward activation by substrate">
<style>
.pc-t{fill:var(--ink);font-size:13px;font-weight:700}
.pc-s{fill:var(--muted);font-size:11px}
.pc-b{fill:var(--ink);font-size:12px;font-weight:700}
.pc-node{fill:var(--fill1);stroke:var(--ink);stroke-width:1.5}
</style>
<defs><marker id="pc-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="pc-t" x="340" y="18" text-anchor="middle">Where pathways are controlled</text>
<g>
<circle class="pc-node" cx="60" cy="110" r="20"/><text class="pc-b" x="60" y="114" text-anchor="middle">A</text>
<circle class="pc-node" cx="180" cy="110" r="20"/><text class="pc-b" x="180" y="114" text-anchor="middle">B</text>
<circle class="pc-node" cx="300" cy="110" r="20"/><text class="pc-b" x="300" y="114" text-anchor="middle">C</text>
<circle class="pc-node" cx="420" cy="110" r="20"/><text class="pc-b" x="420" y="114" text-anchor="middle">D</text>
<circle class="pc-node" cx="540" cy="110" r="20" fill="var(--fill2)"/><text class="pc-b" x="540" y="114" text-anchor="middle">P</text>
<line x1="80" y1="110" x2="158" y2="110" stroke="var(--ink)" stroke-width="2" marker-end="url(#pc-a)"/>
<line x1="200" y1="110" x2="278" y2="110" stroke="var(--c6)" stroke-width="5" marker-end="url(#pc-a)"/>
<line x1="320" y1="110" x2="398" y2="110" stroke="var(--ink)" stroke-width="2" marker-end="url(#pc-a)"/>
<line x1="440" y1="110" x2="518" y2="110" stroke="var(--ink)" stroke-width="2" marker-end="url(#pc-a)"/>
<path d="M540,88 Q400,30 244,96" fill="none" stroke="var(--c1)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#pc-a)"/>
<text class="pc-b" x="400" y="46" text-anchor="middle" fill="var(--c1)">feedback inhibition (−)</text>
<path d="M60,132 Q140,190 230,124" fill="none" stroke="var(--c4)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#pc-a)"/>
<text class="pc-b" x="140" y="190" text-anchor="middle" fill="var(--c4)">feed-forward (+)</text>
<text class="pc-s" x="252" y="142">B → C: committed, irreversible,</text>
<text class="pc-s" x="252" y="156">rate-limiting step</text>
<text class="pc-s" x="600" y="104">end product</text>
<text class="pc-s" x="340" y="212" text-anchor="middle">Flux through every step equals the rate of the slowest (rate-limiting) enzyme and the substrate supply</text>
</g>
</svg>`

export default {
  summary: [
    '**Km** ≈ binding affinity (the [S] at ½Vmax; low Km = tight binding). **Vmax** = maximum rate under the conditions used. **kcat = Vmax/[E]** = turnover number. **kcat/Km** = **catalytic efficiency** (specificity constant). Tight binding alone does not make a good enzyme: the enzyme must also **stabilize the transition state**.',
    'Lineweaver-Burk: **slope = Km/Vmax, y-intercept = 1/Vmax, x-intercept = −1/Km**. **Competitive** inhibitors raise Km (Vmax unchanged; overcome by substrate). **Noncompetitive** inhibitors lower Vmax (Km unchanged). **Ki** measures inhibitor affinity; **transition-state analogs** have very low Ki.',
    'Enzyme activity is controlled by **amount** (gene expression, degradation, compartmentation: isozymes, multienzyme complexes, translocation such as **glucokinase–GKRP**) and by **conformation** (allosteric effectors, reversible phosphorylation, irreversible cleavage of zymogens).',
    'Allosteric enzymes give **sigmoidal** kinetics with **S0.5 (K0.5)** in place of Km. **Phosphorylation** adds a cluster of negative charge to **Ser, Thr or Tyr** and changes shape and activity within minutes. Changing enzyme amount takes hours to days.',
    'Pathways are regulated at the **first committed step** and the **rate-limiting step**, which are usually **irreversible** (ΔG very negative, Keq > 1000). **Feedback** = end product inhibits; **feed-forward** = substrate activates (storage and degradation pathways).',
  ],
  sections: [
    {
      id: 'kinetics',
      title: 'Michaelis-Menten kinetics',
      nodes: [
        {
          type: 'p',
          text: 'An enzyme works in two stages: it **binds** substrate (E + S ⇌ ES, described by **Km**) and then **converts** it (ES → E + P, described by **kcat**). It speeds the reaction by binding the **transition state**, the highest-energy form between substrate and product, more tightly than the substrate, which **lowers the activation energy**. It does not change ΔG or the equilibrium.',
        },
        {
          type: 'table',
          title: 'The constants',
          head: ['Constant', 'Meaning', 'Interpretation'],
          rows: [
            ['**Km**', '[S] that gives **½ Vmax**', 'Approximates **binding affinity**: **low Km = high affinity**'],
            ['**Vmax**', 'Maximum velocity when the enzyme is **saturated**', 'Depends on **enzyme amount** and conditions'],
            ['**kcat**', '**Vmax / [E]total**: first-order turnover number', 'Molecules of product per enzyme per second'],
            ['**kcat/Km**', '**Specificity constant**', '**Catalytic efficiency**: combines binding and catalysis'],
            ['**Ki**', 'Dissociation constant of an inhibitor', '**Low Ki = tight-binding inhibitor**'],
          ],
          caption: 'Michaelis-Menten equation: v₀ = Vmax[S] / (Km + [S]); v₀ is the initial velocity at a given [S].',
        },
        { type: 'slide', n: 6, caption: 'Michaelis-Menten curves: Km and Vmax compared for two enzymes.', identify: ['Vmax plateau', '½ Vmax and Km', 'Enzyme with lower Km (higher affinity)'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why "a low Km doesn\'t mean it is a good enzyme": an enzyme that grips its substrate tightly but cannot stabilize the transition state just holds the substrate. **kcat/Km** captures both binding and turnover, which is why it is the measure of efficiency.',
            'Why **transition-state analogs** are potent drugs (very low Ki): the active site is built to bind the transition state best, so a stable mimic of it binds better than the substrate does.',
          ],
        },
        {
          type: 'list',
          title: 'Reading the curves',
          items: [
            'At **low [S]** (≪ Km), velocity rises almost **linearly** with [S] (first order).',
            'At **high [S]** (≫ Km), the enzyme is saturated and v ≈ **Vmax** (zero order: independent of [S]).',
            'The **Lineweaver-Burk (double-reciprocal) plot** straightens the hyperbola: **1/v = (Km/Vmax)(1/[S]) + 1/Vmax**, a y = mx + b line.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Hexokinase (low Km, low Vmax) vs glucokinase (high Km, high Vmax): the classic test of Km/Vmax reasoning. It is covered in the Hexose Metabolism block.',
            'Zero-order elimination drugs (**ethanol, phenytoin, aspirin** at high doses) are saturated enzymes running at Vmax: a constant **amount** is cleared per hour.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Testing what an active-site residue does (lecture objective)',
          items: [
            'Swap the residue for one that cannot do the same chemistry (e.g., **Ser → Ala** removes the –OH nucleophile), then measure the kinetics.',
            'If the residue is **catalytic**, **kcat collapses** while Km changes little (the substrate still binds).',
            'If it is a **binding** residue, **Km rises** (affinity lost) while kcat may be near normal.',
            'Example from the lecture figure: **chymotrypsin**, a serine protease whose catalytic triad (**Ser195, His57, Asp102**) is the textbook case.',
          ],
        },
      ],
    },
    {
      id: 'inhibition',
      title: 'Enzyme inhibition',
      nodes: [
        { type: 'svg', title: 'Inhibition on Lineweaver-Burk plots', svg: lbSvg },
        {
          type: 'table',
          title: 'Types of inhibition',
          head: ['Type', 'Binds', 'Km', 'Vmax', 'Overcome by ↑[S]?'],
          rows: [
            ['**Competitive**', '**Active site** (resembles substrate)', '**↑**', 'Same', '**Yes**'],
            ['**Noncompetitive**', 'A **different site** (E or ES)', 'Same (simple case)', '**↓**', 'No'],
            ['**Uncompetitive**', 'ES complex only', '↓', '↓', 'No'],
            ['**Irreversible**', 'Covalently inactivates', 'Same', '↓ (enzyme removed)', 'No'],
          ],
          caption: 'Uncompetitive and irreversible rows are beyond the lecture. The lecture notes that many noncompetitive, allosteric and drug inhibitors give more complex kinetics.',
        },
        { type: 'slide', n: 9, caption: 'Competitive inhibition: apparent Km increases, Vmax unchanged.', identify: ['No inhibitor curve', 'With competitive inhibitor', 'Same Vmax', 'Higher apparent Km'] },
        { type: 'slide', n: 10, caption: 'Noncompetitive inhibition: Vmax decreases, Km unchanged.', identify: ['No inhibitor', 'With noncompetitive inhibitor', 'Lower Vmax', 'Same Km'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"**Comp**etitive = **C**ross on the **Y**-axis"; "**Non**competitive = **N**ot on Y (crosses the **X**-axis)".',
            'Competitive inhibitors **"compete" and can be outcompeted**, so Vmax is still reachable. Noncompetitive inhibitors **"take enzyme out of play"**, like having less enzyme, so Vmax falls.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Drug examples of **competitive** inhibition: methotrexate (DHFR), statins (HMG-CoA reductase), ethanol vs methanol at alcohol dehydrogenase (fomepizole also). **Irreversible**: aspirin (COX acetylation), organophosphates (acetylcholinesterase), penicillin (transpeptidase).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Regulation by inhibitor proteins: α1-antitrypsin',
          items: [
            'α1-Antitrypsin (**AAT**) belongs to the **SERPINs** (**ser**ine **p**rotease **in**hibitors), abundant in blood and some tissues. It controls proteases such as **neutrophil elastase**.',
            'The lecture files AAT under competitive inhibitors: its reactive loop is a **pseudosubstrate** that enters the protease\'s active site.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'Calling AAT a simple "competitive inhibitor" is incomplete. Serpins are **suicide (mechanism-based) inhibitors**: once the protease cleaves the reactive loop, the serpin snaps shape and **traps the enzyme in a covalent complex**, so the inhibition is effectively **irreversible**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**AAT deficiency** (PiZZ): unopposed elastase → **panacinar emphysema in the lower lobes** at a young age (especially in smokers). Misfolded Z protein **stuck in hepatocyte ER** → **PAS-positive, diastase-resistant globules** and **cirrhosis**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'regulation',
      title: 'How enzyme activity is regulated',
      nodes: [
        { type: 'slide', n: 11, caption: 'General categories of enzyme regulation and how fast each acts.', identify: ['Substrate availability (immediate)', 'Product inhibition', 'Allosteric control', 'Covalent modification (minutes)', 'Synthesis or degradation (hours to days)'] },
        {
          type: 'table',
          title: 'Changing the amount or location of enzyme (slow)',
          head: ['Mechanism', 'Example / notes'],
          rows: [
            ['**Gene expression**', 'Hormones induce or repress enzymes (insulin induces glucokinase)'],
            ['**Protein degradation**', 'Ubiquitin–proteasome; lysosomes'],
            ['**Tissue-specific isozymes**', 'Hexokinase vs glucokinase; liver vs muscle pyruvate kinase'],
            ['**Multienzyme complexes**', 'Pyruvate dehydrogenase complex: substrates are channeled'],
            ['**Movement in response to signals**', '**Glucokinase–GKRP**: glucokinase is held inactive in the **nucleus** by its regulatory protein when glucose is low, and released to the cytosol when glucose rises'],
          ],
        },
        { type: 'slide', n: 14, caption: 'Pathways by subcellular compartment.', identify: ['Cytosol: glycolysis, HMP shunt, fatty acid synthesis', 'Mitochondria: TCA, oxidative phosphorylation, β-oxidation, urea cycle', 'ER: protein and steroid synthesis', 'Peroxisomes: catalase'] },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The compartment table on this slide has two errors:',
            'It lists "glucose-5-phosphatase" in the **Golgi**. The enzyme is **glucose-6-phosphatase**, and it sits in the **ER membrane** (as the Gluconeogenesis lecture states).',
            'It lists **urate oxidase** in peroxisomes. **Humans lack functional urate oxidase (uricase)**, which is why uric acid is our end product and why we can get gout. **Rasburicase** is the recombinant enzyme given to prevent tumor lysis syndrome.',
          ],
        },
        {
          type: 'table',
          title: 'Changing conformation (fast)',
          head: ['Mechanism', 'How', 'Example'],
          rows: [
            ['**Allosteric control**', 'Effector binds a site other than the active site, in a catalytic or regulatory subunit; shifts T (less active) ⇌ R (more active)', 'PFK-1 (ATP, AMP, F2,6BP)'],
            ['**Reversible covalent modification**', '**Phosphorylation** (kinase) and dephosphorylation (phosphatase); also disulfide bonds', 'Glycogen phosphorylase, PFK-2/FBPase-2'],
            ['**Irreversible covalent modification**', '**Peptide bond cleavage** of an inactive precursor', 'Zymogens: trypsinogen → trypsin; clotting factors'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Allosteric enzyme: T and R states and sigmoidal kinetics.', identify: ['T state (less active)', 'R state (more active)', 'Activator shifts curve left', 'Inhibitor shifts curve right', 'S0.5'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why phosphorylation changes activity: a phosphate adds a **cluster of negative charge** to a **Ser, Thr or Tyr** hydroxyl. The new charge makes or breaks salt bridges, so the protein changes shape.',
            'In liver metabolism, **glucagon → cAMP → PKA → phosphorylation** generally switches off fuel storage (glycolysis, glycogen synthesis) and switches on fuel release. **Insulin** activates phosphatases.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Allosteric enzymes are usually multisubunit and show **cooperativity**. A plot of v vs [S] is **sigmoidal**, and the [S] at half-maximal rate is called **S0.5** (or K0.5), roughly the equivalent of Km. **Activators** shift the curve left (lower S0.5); **inhibitors** shift it right.',
          ],
        },
      ],
    },
    {
      id: 'pathways',
      title: 'Regulation of metabolic pathways',
      nodes: [
        { type: 'svg', title: 'Pathway control points', svg: ctrlSvg },
        {
          type: 'list',
          title: 'Principles',
          items: [
            'All enzymes in a pathway run at the **same rate** at steady state: that rate is set by the **slowest enzyme** and the **substrate supply** (the "traffic merging into one lane" picture).',
            'Regulation is usually at the **rate-limiting step** and the **first committed step**: the point after which the carbon is committed to the pathway.',
            'At **branch points**, regulating key enzymes decides which branch is favored.',
            '**Feedback regulation**: the **end product** directly or indirectly controls its own synthesis.',
            '**Feed-forward regulation**: the **substrate** speeds the pathway, often by inducing enzymes; mainly in **storage or degradation** pathways.',
          ],
        },
        {
          type: 'table',
          title: 'Why control points are irreversible steps',
          head: ['Kind', 'Why the reaction goes one way'],
          rows: [
            ['**Energetically irreversible**', 'Highly exergonic (**ΔG very negative**); equilibrium lies almost completely toward product (**Keq > 1000**)'],
            ['**Practically irreversible**', 'Product is removed so it cannot go back: the next reaction pulls it forward, a gas diffuses away, or a hydrolase destroys the product'],
          ],
          caption: 'A reversible step cannot be a valve: the same enzyme would just run backward. The irreversible steps are therefore where opposing pathways (glycolysis vs gluconeogenesis) need separate enzymes and separate controls.',
        },
        {
          type: 'table',
          title: 'Rate-limiting enzymes to know (preview of coming lectures)',
          head: ['Pathway', 'Rate-limiting enzyme'],
          rows: [
            ['Glycolysis', '**PFK-1**'],
            ['Gluconeogenesis', '**Fructose-1,6-bisphosphatase**'],
            ['HMP shunt', '**G6PD**'],
            ['Glycogen synthesis / breakdown', '**Glycogen synthase** / **glycogen phosphorylase**'],
            ['TCA cycle', '**Isocitrate dehydrogenase**'],
            ['Fatty acid synthesis / oxidation', '**Acetyl-CoA carboxylase** / **carnitine acyltransferase I (CPT-1)**'],
            ['Ketogenesis / cholesterol synthesis', '**HMG-CoA synthase** / **HMG-CoA reductase**'],
            ['Urea cycle', '**Carbamoyl phosphate synthetase I**'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Km is best defined as the substrate concentration at which:',
      choices: [
        { text: 'The enzyme is fully saturated', why: 'At saturation the velocity approaches Vmax; Km is where velocity is only half of that.' },
        { text: 'The reaction velocity is half of Vmax', why: 'Correct.' },
        { text: 'The reaction reaches equilibrium', why: 'Enzymes speed the approach to equilibrium but never change where it lies, so equilibrium has nothing to do with Km.' },
        { text: 'kcat equals Vmax', why: 'kcat = Vmax/[E]total, the turnover number. It is a rate constant, not a substrate concentration.' },
        { text: 'The inhibitor binds half the enzyme', why: 'Half-saturation of the enzyme by an inhibitor defines Ki, the inhibitor\'s dissociation constant, not Km.' },
      ],
      answer: 1,
      explanation: '**Km** = [S] at **½Vmax**; it approximates affinity (low Km = high affinity).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which constant best measures an enzyme\'s overall catalytic efficiency?',
      choices: [
        { text: 'Km', why: 'Km reflects substrate binding only; a tight binder can still be a slow catalyst.' },
        { text: 'Vmax', why: 'Vmax rises with the amount of enzyme present, so it can\'t compare one enzyme\'s efficiency with another\'s.' },
        { text: 'kcat', why: 'kcat measures turnover at saturation but ignores how well the enzyme captures substrate at the low concentrations found in cells.' },
        { text: 'kcat/Km', why: 'Correct: the specificity constant.' },
        { text: 'Ki', why: 'Ki describes how tightly an inhibitor binds, not how well the enzyme catalyzes.' },
      ],
      answer: 3,
      explanation: '**kcat/Km** combines binding and catalysis.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'On a Lineweaver-Burk plot, the y-intercept equals:',
      choices: [
        { text: 'Km/Vmax', why: 'Km/Vmax is the slope of the line, not an intercept.' },
        { text: '1/Vmax', why: 'Correct.' },
        { text: '−1/Km', why: '−1/Km is the x-intercept.' },
        { text: 'Vmax/Km', why: 'Vmax/Km is the reciprocal of the slope; it isn\'t read off either axis.' },
        { text: 'kcat', why: 'kcat requires the enzyme concentration (Vmax/[E]); it doesn\'t appear on the plot.' },
      ],
      answer: 1,
      explanation: '1/v = (Km/Vmax)(1/[S]) + **1/Vmax**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A competitive inhibitor changes kinetic constants how?',
      choices: [
        { text: 'Km increases; Vmax unchanged', why: 'Correct.' },
        { text: 'Km unchanged; Vmax decreases', why: 'Vmax falling with Km unchanged is the pattern of pure noncompetitive inhibition.' },
        { text: 'Both decrease', why: 'Km and Vmax both falling is uncompetitive inhibition (the inhibitor binds only the ES complex).' },
        { text: 'Both increase', why: 'No classic reversible inhibitor raises Vmax; a competitive inhibitor only lowers apparent affinity.' },
        { text: 'Neither changes', why: 'If neither constant changed, the compound would not be inhibiting the enzyme.' },
      ],
      answer: 0,
      explanation: 'Competitive inhibitors raise apparent **Km**; enough substrate still reaches **Vmax**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'On a Lineweaver-Burk plot, lines with and without a noncompetitive inhibitor intersect:',
      choices: [
        { text: 'On the y-axis', why: 'Lines meeting on the y-axis (same 1/Vmax) indicate competitive inhibition.' },
        { text: 'On the x-axis', why: 'Correct: same −1/Km.' },
        { text: 'Never (parallel)', why: 'Parallel lines (same slope) indicate uncompetitive inhibition.' },
        { text: 'At the origin', why: 'The lines never pass through the origin; their intercepts are 1/Vmax and −1/Km.' },
        { text: 'Above the x-axis in quadrant II', why: 'Lines meeting off both axes, left of the y-axis, indicate mixed inhibition, where Km and Vmax change unequally.' },
      ],
      answer: 1,
      explanation: 'Noncompetitive: same Km (x-intercept), lower Vmax (higher y-intercept).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Transition-state analog drugs are potent because they have:',
      choices: [
        { text: 'A very high Ki', why: 'Ki is a dissociation constant: a high Ki means weak binding and a poor drug.' },
        { text: 'A very low Ki (high affinity for the enzyme)', why: 'Correct.' },
        { text: 'A very high Km', why: 'Km describes substrate binding; a drug\'s affinity is described by Ki.' },
        { text: 'Covalent reactivity only', why: 'Covalent reactivity defines irreversible inhibitors; transition-state analogs get their potency from very tight non-covalent binding.' },
        { text: 'Allosteric binding sites', why: 'Transition-state analogs mimic the reaction\'s transition state and occupy the active site, not an allosteric site.' },
      ],
      answer: 1,
      explanation: 'Enzymes bind the transition state most tightly, so mimics have **very low Ki**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Replacing an active-site serine with alanine causes kcat to fall 10,000-fold while Km is nearly unchanged. The serine most likely functions in:',
      choices: [
        { text: 'Substrate binding', why: 'If the serine bound substrate, losing it would raise Km (weaker binding); here Km is unchanged.' },
        { text: 'Catalysis', why: 'Correct.' },
        { text: 'Allosteric regulation', why: 'Allosteric residues sit away from the active site and tune regulation; they wouldn\'t collapse kcat while leaving binding intact.' },
        { text: 'Subunit assembly', why: 'An assembly defect would reduce the amount of active enzyme, not selectively destroy kcat with normal substrate binding.' },
        { text: 'Membrane anchoring', why: 'Membrane anchoring uses residues outside the active site and doesn\'t set the catalytic rate constant.' },
      ],
      answer: 1,
      explanation: 'Lost turnover with preserved binding → **catalytic** residue (e.g., Ser of chymotrypsin\'s triad).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which regulatory mechanism takes hours to days to change enzyme activity?',
      choices: [
        { text: 'Substrate availability', why: 'Flux changes instantly as substrate concentration changes.' },
        { text: 'Allosteric control', why: 'Allosteric effectors bind and change activity within milliseconds.' },
        { text: 'Covalent modification', why: 'Kinases and phosphatases change activity within seconds to minutes.' },
        { text: 'Synthesis or degradation of the enzyme', why: 'Correct.' },
        { text: 'Product inhibition', why: 'Product inhibition acts as soon as product accumulates.' },
      ],
      answer: 3,
      explanation: 'Changing **enzyme amount** (induction, degradation) is the slow mechanism.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Phosphorylation alters enzyme activity mainly by:',
      choices: [
        { text: 'Cleaving a peptide bond', why: 'Peptide-bond cleavage is proteolytic (zymogen) activation, which is irreversible.' },
        { text: 'Adding negative charge to Ser, Thr or Tyr, changing conformation', why: 'Correct.' },
        { text: 'Increasing enzyme synthesis', why: 'Changing enzyme synthesis is gene expression, a slow mechanism separate from phosphorylation.' },
        { text: 'Moving the enzyme to the nucleus', why: 'Moving an enzyme between compartments is compartmentation (e.g., glucokinase and GKRP), not the direct effect of a phosphate.' },
        { text: 'Lowering ΔG of the reaction', why: 'No enzyme or modification changes a reaction\'s ΔG; they change only its rate.' },
      ],
      answer: 1,
      explanation: 'A phosphate adds a **cluster of negative charge** → conformational change.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'An allosteric enzyme plotted as velocity vs [S] typically shows:',
      choices: [
        { text: 'A hyperbola with a true Km', why: 'A hyperbola with a true Km belongs to non-cooperative Michaelis-Menten enzymes.' },
        { text: 'A sigmoidal curve described by S0.5 (K0.5)', why: 'Correct.' },
        { text: 'A straight line', why: 'A saturable enzyme never gives a straight line on a velocity vs [S] plot; straight lines appear only on the double-reciprocal plot.' },
        { text: 'No saturation', why: 'Allosteric enzymes still saturate at high [S]; the curve is just S-shaped on the way up.' },
        { text: 'A bell shape', why: 'Bell-shaped curves describe activity vs pH or temperature, not vs substrate concentration.' },
      ],
      answer: 1,
      explanation: 'Cooperativity → **sigmoidal** kinetics; **S0.5** ≈ Km.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Metabolic pathways are most often regulated at which step?',
      choices: [
        { text: 'A freely reversible near-equilibrium step', why: 'A near-equilibrium step runs in either direction depending on concentrations, so it can\'t act as a one-way valve.' },
        { text: 'The irreversible, committed (rate-limiting) step', why: 'Correct.' },
        { text: 'The last step', why: 'The last step lies downstream of the commitment point; controlling it would just let intermediates pile up.' },
        { text: 'Any step equally', why: 'Control is concentrated at a few irreversible steps; most steps aren\'t regulated.' },
        { text: 'Steps catalyzed by isomerases', why: 'Isomerase steps are usually freely reversible, near-equilibrium reactions.' },
      ],
      answer: 1,
      explanation: 'Control points are **irreversible** steps (ΔG ≪ 0, Keq > 1000), usually the **first committed** step.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Substrate activating its own degradation pathway by inducing enzymes is called:',
      choices: [
        { text: 'Feedback inhibition', why: 'Feedback inhibition is an end product inhibiting an earlier step: the opposite direction.' },
        { text: 'Feed-forward regulation', why: 'Correct.' },
        { text: 'Competitive inhibition', why: 'Competitive inhibition is an inhibitor competing for the active site; nothing is induced.' },
        { text: 'Zymogen activation', why: 'Zymogen activation is proteolytic cleavage of an inactive precursor.' },
        { text: 'Product inhibition', why: 'Product inhibition slows the enzyme that made the product; it doesn\'t activate a pathway.' },
      ],
      answer: 1,
      explanation: '**Feed-forward**: substrate drives the pathway; mainly storage and degradation pathways.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 26-year-old drinks windshield washer fluid (methanol) in a suicide attempt. He is given fomepizole, and the team notes that an older treatment used intravenous ethanol. Ethanol works because it:',
      choices: [
        { text: 'Irreversibly inactivates alcohol dehydrogenase', why: 'It is a substrate, not an irreversible inhibitor.' },
        { text: 'Competes with methanol for alcohol dehydrogenase, raising the apparent Km for methanol', why: 'Correct.' },
        { text: 'Lowers Vmax by binding an allosteric site', why: 'Ethanol is an alternative substrate at the active site, not an allosteric inhibitor; enough methanol can outcompete it (Vmax unchanged).' },
        { text: 'Increases excretion of formic acid', why: 'Ethanol doesn\'t speed elimination of formate; it prevents formate from being made.' },
        { text: 'Induces aldehyde dehydrogenase', why: 'Ethanol doesn\'t induce aldehyde dehydrogenase, and speeding that step would only make toxic formic acid faster.' },
      ],
      answer: 1,
      explanation: 'Ethanol is a **competitive substrate**: with more of it, ADH processes less methanol, so less toxic formate forms. Fomepizole is a competitive ADH inhibitor.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 38-year-old nonsmoker has progressive dyspnea. CT shows panacinar emphysema worst in the lower lobes, and liver biopsy shows PAS-positive, diastase-resistant globules in periportal hepatocytes. Loss of which protein\'s function explains the lung disease?',
      choices: [
        { text: 'Neutrophil elastase', why: 'Neutrophil elastase is the destructive enzyme; it is normal here and simply goes unopposed.' },
        { text: 'α1-Antitrypsin, a serpin that inhibits neutrophil elastase', why: 'Correct.' },
        { text: 'CFTR', why: 'CFTR loss causes cystic fibrosis: bronchiectasis with upper-lobe predominance, not panacinar emphysema with liver globules.' },
        { text: 'Surfactant protein B', why: 'Surfactant protein B deficiency causes respiratory distress in newborns, not adult emphysema.' },
        { text: 'Collagen type I', why: 'Type I collagen defects cause osteogenesis imperfecta, not emphysema with liver inclusions.' },
      ],
      answer: 1,
      explanation: '**AAT deficiency (PiZZ)**: unopposed elastase destroys alveolar walls; misfolded AAT accumulates in hepatocyte ER.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A researcher studies a drug on an enzyme. With the drug, Lineweaver-Burk lines intersect on the y-axis, and the slope increases. Adding a 50-fold excess of substrate restores full activity. Which statement is correct?',
      choices: [
        { text: 'The drug is a noncompetitive inhibitor that lowers Vmax', why: 'Vmax unchanged (same y-intercept).' },
        { text: 'The drug is a competitive inhibitor that raises apparent Km', why: 'Correct.' },
        { text: 'The drug irreversibly modifies the enzyme', why: 'Substrate could not reverse it.' },
        { text: 'The drug is an allosteric activator', why: 'The drug reduces activity (the slope rises), so it is an inhibitor, not an activator.' },
        { text: 'The drug is an uncompetitive inhibitor', why: 'Uncompetitive inhibition gives parallel lines, not lines meeting on the y-axis.' },
      ],
      answer: 1,
      explanation: 'Same y-intercept (1/Vmax), steeper slope (Km/Vmax), overcome by substrate = **competitive**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A patient takes low-dose aspirin. Platelet thromboxane synthesis stays suppressed for 7–10 days after the last dose, even though aspirin leaves plasma within hours. Why?',
      choices: [
        { text: 'Aspirin is a competitive inhibitor with a very low Ki', why: 'A reversible competitive inhibitor washes out as plasma levels fall, so its effect would last hours, not days.' },
        { text: 'Aspirin irreversibly acetylates COX, and anucleate platelets cannot make new enzyme', why: 'Correct.' },
        { text: 'Aspirin lowers COX gene transcription for 10 days', why: 'Platelets have no nuclei, so there is no COX gene transcription to suppress.' },
        { text: 'Aspirin is an allosteric activator', why: 'Aspirin inhibits COX; an activator would raise thromboxane.' },
        { text: 'Aspirin raises the Km of COX for arachidonic acid', why: 'Raising Km is reversible competitive inhibition, which would end once aspirin cleared.' },
      ],
      answer: 1,
      explanation: '**Irreversible covalent** inhibition removes enzyme (Vmax ↓); recovery needs new platelets (~7–10 days), since platelets cannot synthesize enzyme.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'An enzyme has two isozymes: isozyme X has Km 0.05 mM for glucose, isozyme Y has Km 8 mM. Blood glucose varies between 4 and 10 mM. Which isozyme\'s activity will change most with blood glucose, and why?',
      choices: [
        { text: 'X, because low Km makes it sensitive to glucose', why: 'X is saturated at these levels.' },
        { text: 'Y, because its Km lies within the physiological range so its velocity tracks [glucose]', why: 'Correct.' },
        { text: 'Both equally', why: 'Their Km values differ 160-fold, so they respond very differently in this range.' },
        { text: 'Neither: velocity depends only on Vmax', why: 'Velocity depends on [S] near Km.' },
        { text: 'X, because it has higher Vmax', why: 'Vmax isn\'t given, and sensitivity to changes in [S] depends on where Km sits relative to [S], not on Vmax.' },
      ],
      answer: 1,
      explanation: 'An enzyme is most responsive when [S] ≈ **Km**. This is why **glucokinase** (Km ~8–10 mM) lets the liver respond to glucose while hexokinase stays saturated.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'In acute pancreatitis, trypsin activated inside the pancreas activates other digestive enzymes and causes autodigestion. Which mode of enzyme regulation is being bypassed?',
      choices: [
        { text: 'Allosteric activation by AMP', why: 'AMP is an allosteric signal for energy-sensing enzymes (PFK-1, glycogen phosphorylase), not for digestive proteases.' },
        { text: 'Irreversible activation by proteolytic cleavage of zymogens, which normally occurs only in the duodenum', why: 'Correct.' },
        { text: 'Reversible phosphorylation', why: 'Pancreatic proteases aren\'t controlled by phosphorylation; they are switched on by cleavage.' },
        { text: 'Feedback inhibition by end products', why: 'End-product feedback controls biosynthetic pathways, not pancreatic zymogens.' },
        { text: 'Gene induction by insulin', why: 'Insulin doesn\'t control trypsinogen; the problem is cleavage happening in the wrong place.' },
      ],
      answer: 1,
      explanation: 'Zymogens (trypsinogen) are activated by **irreversible peptide bond cleavage** (enteropeptidase in the duodenum). Premature activation → autodigestion.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 58-year-old with leukemia is about to start chemotherapy. To prevent tumor lysis syndrome, the oncologist orders rasburicase, a recombinant enzyme that converts uric acid to soluble allantoin. Why do humans need this drug when most mammals do not?',
      choices: [
        { text: 'Human peroxisomes contain active urate oxidase', why: 'Humans lack functional uricase.' },
        { text: 'Humans lack functional urate oxidase (uricase), so uric acid is the end product of purine breakdown', why: 'Correct.' },
        { text: 'Human uric acid is made in the Golgi and cannot reach peroxisomes', why: 'Uric acid is made in the cytosol by xanthine oxidase; the issue is that humans lack the enzyme to degrade it further.' },
        { text: 'Xanthine oxidase is absent in humans', why: 'It is present (allopurinol target).' },
        { text: 'Uricase is mitochondrial in humans', why: 'Humans have no functional uricase in any compartment; the gene is inactivated.' },
      ],
      answer: 1,
      explanation: 'The lecture slide lists urate oxidase in peroxisomes, but in **humans the gene is nonfunctional**; **rasburicase** supplies it in tumor lysis syndrome.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'After a high-carbohydrate meal, hepatic glucose uptake rises sharply although total glucokinase protein has not changed yet. Which mechanism best explains the rapid increase?',
      choices: [
        { text: 'Induction of glucokinase gene expression by insulin', why: 'Insulin does induce glucokinase, but new protein takes hours; the change here is immediate.' },
        { text: 'Release of glucokinase from GKRP in the nucleus to the cytosol as glucose rises', why: 'Correct: compartmentation.' },
        { text: 'Inhibition of glucokinase by G6P', why: 'Glucokinase is not inhibited by G6P.' },
        { text: 'Proteolytic activation of a glucokinase zymogen', why: 'Glucokinase isn\'t made as a zymogen; it is controlled by GKRP binding and by gene expression.' },
        { text: 'Decreased Km of hexokinase', why: 'Hexokinase isn\'t the liver\'s main glucose-phosphorylating enzyme, and its Km doesn\'t change acutely.' },
      ],
      answer: 1,
      explanation: '**Movement in response to signals**: GKRP sequesters glucokinase in the nucleus at low glucose; rising glucose releases it within minutes.',
      omm: false,
    },
  ],
}
