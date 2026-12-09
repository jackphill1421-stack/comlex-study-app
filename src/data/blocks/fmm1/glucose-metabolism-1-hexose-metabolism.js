// Source: FMM1/Biochemistry.zip › Glucose Metabolism 1-Hexose Metabolism DSR (Thursday, 8-6 9AM).pptx — Amanda Parker (23 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const glySvg = `
<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glycolysis from glucose to pyruvate with the three irreversible regulated steps and their activators and inhibitors">
<style>
.gy-t{fill:var(--ink);font-size:13px;font-weight:700}
.gy-s{fill:var(--muted);font-size:11px}
.gy-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.gy-m{fill:var(--ink);font-size:12px}
.gy-up{fill:var(--c4);font-size:11px;font-weight:700}
.gy-dn{fill:var(--c6);font-size:11px;font-weight:700}
</style>
<defs><marker id="gy-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="gy-t" x="340" y="18" text-anchor="middle">Glycolysis (cytosol, every cell): the 3 irreversible steps are the control points</text>
<text class="gy-m" x="150" y="48" text-anchor="middle">Glucose</text>
<line x1="150" y1="54" x2="150" y2="92" stroke="var(--c6)" stroke-width="4" marker-end="url(#gy-a)"/>
<text class="gy-m" x="150" y="108" text-anchor="middle">Glucose-6-P</text>
<line x1="150" y1="114" x2="150" y2="140" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gy-a)"/>
<text class="gy-m" x="150" y="156" text-anchor="middle">Fructose-6-P</text>
<line x1="150" y1="162" x2="150" y2="200" stroke="var(--c6)" stroke-width="4" marker-end="url(#gy-a)"/>
<text class="gy-m" x="150" y="216" text-anchor="middle">Fructose-1,6-BP</text>
<line x1="150" y1="222" x2="150" y2="248" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gy-a)"/>
<text class="gy-m" x="150" y="264" text-anchor="middle">2 × Glyceraldehyde-3-P</text>
<line x1="150" y1="270" x2="150" y2="296" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gy-a)"/>
<text class="gy-s" x="160" y="290">2 NADH; 4 ATP made (substrate level)</text>
<text class="gy-m" x="150" y="312" text-anchor="middle">2 × Phosphoenolpyruvate</text>
<line x1="150" y1="318" x2="150" y2="356" stroke="var(--c6)" stroke-width="4" marker-end="url(#gy-a)"/>
<text class="gy-m" x="150" y="372" text-anchor="middle">2 × Pyruvate</text>
<text class="gy-s" x="150" y="392" text-anchor="middle">→ lactate (anaerobic) or acetyl-CoA (aerobic)</text>
<text class="gy-s" x="150" y="410" text-anchor="middle">Net: 2 ATP + 2 NADH per glucose</text>
<rect x="300" y="40" width="366" height="80" rx="10" fill="var(--fill1)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="gy-b" x="312" y="60">1. Hexokinase / glucokinase (uses ATP)</text>
<text class="gy-dn" x="312" y="78">HK: − glucose-6-P</text>
<text class="gy-up" x="312" y="96">GK (liver, β cell): + insulin (induces), GKRP release</text>
<text class="gy-s" x="312" y="112">traps glucose in the cell (charged phosphate)</text>
<rect x="300" y="132" width="366" height="104" rx="10" fill="var(--fill2)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="gy-b" x="312" y="152">3. PFK-1 (uses ATP): COMMITTED + RATE-LIMITING</text>
<text class="gy-up" x="312" y="172">+ fructose-2,6-BP (most potent), AMP/ADP</text>
<text class="gy-dn" x="312" y="190">− ATP, citrate (lecture also: fatty acids)</text>
<text class="gy-s" x="312" y="208">F2,6BP made by PFK-2: insulin ↑, glucagon ↓</text>
<text class="gy-s" x="312" y="224">ΔG°′ ≈ −14 kJ/mol</text>
<rect x="300" y="300" width="366" height="96" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="gy-b" x="312" y="320">10. Pyruvate kinase (makes ATP)</text>
<text class="gy-up" x="312" y="338">+ fructose-1,6-BP (feed-forward)</text>
<text class="gy-dn" x="312" y="356">− ATP, alanine</text>
<text class="gy-dn" x="312" y="374">− glucagon/epinephrine (PKA phosphorylates liver PK)</text>
<text class="gy-s" x="312" y="390">ΔG°′ ≈ −31 kJ/mol</text>
</svg>`

const sugarSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fructose and galactose entry into glycolysis with the enzymes whose deficiency causes disease">
<style>
.sg-t{fill:var(--ink);font-size:13px;font-weight:700}
.sg-s{fill:var(--muted);font-size:11px}
.sg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.sg-m{fill:var(--ink);font-size:12px}
.sg-e{fill:var(--c6);font-size:11px;font-weight:700}
</style>
<defs><marker id="sg-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="sg-t" x="340" y="18" text-anchor="middle">Fructose (liver) and galactose (Leloir): enzymes whose loss causes disease are in color</text>
<text class="sg-b" x="70" y="46" text-anchor="middle">FRUCTOSE</text>
<text class="sg-s" x="70" y="60" text-anchor="middle">(sucrose, fruit, HFCS)</text>
<line x1="70" y1="66" x2="70" y2="100" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-e" x="78" y="84">fructokinase</text>
<text class="sg-s" x="78" y="96">(essential fructosuria)</text>
<text class="sg-m" x="70" y="116" text-anchor="middle">Fructose-1-P</text>
<line x1="70" y1="122" x2="70" y2="170" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-e" x="78" y="138">aldolase B (rate-limiting)</text>
<text class="sg-s" x="78" y="150">(hereditary fructose</text>
<text class="sg-s" x="78" y="162">intolerance)</text>
<text class="sg-m" x="72" y="186" text-anchor="middle">DHAP + glyceraldehyde</text>
<line x1="120" y1="194" x2="266" y2="234" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-s" x="96" y="226">triose kinase → G3P</text>
<rect x="270" y="74" width="130" height="200" rx="12" fill="var(--fill1)" stroke="var(--line)"/>
<text class="sg-b" x="335" y="96" text-anchor="middle">GLYCOLYSIS</text>
<text class="sg-m" x="335" y="122" text-anchor="middle">Glucose-6-P</text>
<text class="sg-m" x="335" y="150" text-anchor="middle">Fructose-6-P</text>
<text class="sg-b" x="335" y="174" text-anchor="middle" fill="var(--c4)">PFK-1 (control)</text>
<text class="sg-m" x="335" y="198" text-anchor="middle">Fructose-1,6-BP</text>
<text class="sg-m" x="335" y="236" text-anchor="middle">Triose phosphates</text>
<text class="sg-m" x="335" y="262" text-anchor="middle">→ Pyruvate</text>
<text class="sg-b" x="520" y="46" text-anchor="middle">GALACTOSE</text>
<text class="sg-s" x="520" y="60" text-anchor="middle">(lactose in milk)</text>
<line x1="520" y1="66" x2="520" y2="100" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-e" x="528" y="84">galactokinase</text>
<text class="sg-s" x="528" y="96">(type II)</text>
<text class="sg-m" x="520" y="116" text-anchor="middle">Galactose-1-P</text>
<line x1="520" y1="122" x2="520" y2="156" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-e" x="528" y="136">GALT (type I, classic)</text>
<text class="sg-s" x="528" y="150">epimerase: type III</text>
<text class="sg-m" x="520" y="172" text-anchor="middle">Glucose-1-P</text>
<line x1="476" y1="166" x2="404" y2="124" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#sg-a)"/>
<text class="sg-s" x="420" y="112">→ G6P</text>
<rect x="20" y="246" width="230" height="76" rx="10" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="sg-b" x="32" y="266">Why fructose is lipogenic</text>
<text class="sg-s" x="32" y="284">Enters BELOW PFK-1 and glucokinase</text>
<text class="sg-s" x="32" y="300">→ unregulated, fast flux to G3P and</text>
<text class="sg-s" x="32" y="316">acetyl-CoA → triglycerides</text>
<rect x="460" y="200" width="206" height="122" rx="10" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="sg-b" x="472" y="220">Polyol pathway</text>
<text class="sg-s" x="472" y="238">Glucose → sorbitol</text>
<text class="sg-s" x="472" y="252">(aldose reductase, NADPH)</text>
<text class="sg-s" x="472" y="268">Sorbitol → fructose</text>
<text class="sg-s" x="472" y="282">(sorbitol dehydrogenase)</text>
<text class="sg-s" x="472" y="300">Galactose → galactitol (same</text>
<text class="sg-s" x="472" y="314">aldose reductase → cataracts)</text>
</svg>`

export default {
  summary: [
    '**Glycolysis** (cytosol, all tissues) turns 1 glucose into **2 pyruvate**, netting **2 ATP + 2 NADH**. Three steps are irreversible and regulated: **hexokinase/glucokinase**, **PFK-1** (committed and **rate-limiting**) and **pyruvate kinase**.',
    '**Hexokinase** (most tissues): **low Km, low Vmax, inhibited by G6P**, unaffected by insulin. **Glucokinase** (liver, pancreatic β cell): **high Km, high Vmax, not inhibited by G6P, induced by insulin**, held by **GKRP**. That lets the liver take up glucose only when blood glucose is high.',
    '**PFK-1**: activated by **fructose-2,6-bisphosphate** and **AMP**, inhibited by **ATP** and **citrate**. **Insulin raises F2,6BP** (active PFK-2) → glycolysis; **glucagon lowers it** (active FBPase-2) → gluconeogenesis. **Pyruvate kinase**: activated by **F1,6BP** (feed-forward), inhibited by ATP and alanine, and switched off in liver by **glucagon/PKA**.',
    'Cancer cells use **PKM2** (less active), **HK II** and aerobic glycolysis (**Warburg effect**); **FDG-PET** shows them because **¹⁸F-2-deoxyglucose** is phosphorylated and trapped but cannot be isomerized.',
    '**Fructose** (liver): **fructokinase → F1P → aldolase B** (rate-limiting) → trioses that enter **below PFK-1**, so it is fast and lipogenic. **Galactose** (Leloir): **galactokinase (type II), GALT (type I, classic), epimerase (type III)**. The **polyol pathway** (aldose reductase) makes sorbitol/galactitol.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Glycolysis: purpose and overview',
      nodes: [
        {
          type: 'p',
          text: 'Glucose is the hub fuel: it can become **lactate** (anaerobic), **ATP** (via the TCA cycle), **ribose** (via the pentose phosphate pathway), **fatty acids** and **glycogen**. Glycolysis is the shared first stage. It runs in the **cytosol** of **every** cell, needs no oxygen, and is the **only ATP source for red cells** (no mitochondria).',
        },
        {
          type: 'table',
          title: 'Two phases',
          head: ['Phase', 'Steps', 'What happens'],
          rows: [
            ['**Preparatory (6-carbon)**', '1–5', '**Spend 2 ATP**: phosphorylate glucose (traps it) and split fructose-1,6-BP into two 3-carbon triose phosphates'],
            ['**Payoff (3-carbon)**', '6–10', 'Each G3P is oxidized (**NADH**) and gives **2 ATP by substrate-level phosphorylation** → 4 ATP total'],
          ],
          caption: 'Net per glucose: glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 pyruvate + 2 NADH + 2 ATP + 2 H₂O. Steps with equilibrium arrows are reversible and are shared with gluconeogenesis.',
        },
        { type: 'svg', title: 'Glycolysis and its control points', svg: glySvg },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why phosphorylate glucose first: **glucose-6-P is negatively charged** and has no transporter, so it **cannot leave** the cell. This also keeps intracellular free glucose low, so glucose keeps flowing in down its gradient.',
            'Why RBCs need anaerobic glycolysis: with no mitochondria, they regenerate NAD⁺ by reducing **pyruvate → lactate** (lactate dehydrogenase). Without that step, glycolysis would stop at G3P dehydrogenase.',
          ],
        },
      ],
    },
    {
      id: 'hk-gk',
      title: 'Step 1: hexokinase vs glucokinase',
      nodes: [
        {
          type: 'table',
          title: 'Hexokinase vs glucokinase',
          head: ['', 'Hexokinase', 'Glucokinase'],
          rows: [
            ['**Where**', 'Most tissues (e.g., **muscle**, brain, RBC)', '**Liver** and **pancreatic β cells**'],
            ['**Km**', '**Low**: near maximum rate even at low glucose', '**High**: rate rises and falls with blood glucose'],
            ['**Vmax**', 'Low', '**High**'],
            ['**Inhibition**', '**Strongly inhibited by G6P**: stops cells from hoarding glucose', '**Not** inhibited by G6P; inhibited via F6P/**GKRP**, which high glucose overcomes'],
            ['**Insulin**', 'No effect: always on', '**Induced** by insulin'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Hexokinase vs glucokinase kinetics.', identify: ['Hexokinase: low Km, saturated at fasting glucose', 'Glucokinase: high Km, tracks glucose', 'Physiological glucose range'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'The design makes sense once you ask who should get glucose first. In **fasting**, glucose is low: hexokinase (low Km) keeps feeding the **brain and RBCs**, while liver glucokinase (high Km) is nearly idle, so the liver does not compete.',
            'After a **meal**, portal glucose is high: glucokinase runs fast and the liver **stores** the excess.',
            'In the **β cell**, glucokinase is the **glucose sensor** that sets insulin release.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Glucokinase loss-of-function** mutations cause **MODY 2**: mild, stable fasting hyperglycemia because the β cell needs a higher glucose to "see" it.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Hexokinase is **not** the committed step of glycolysis: glucose-6-P also feeds **glycogen** and the **pentose phosphate pathway**. The first step committed only to glycolysis is **PFK-1**.',
          ],
        },
      ],
    },
    {
      id: 'pfk',
      title: 'Step 3: PFK-1 and fructose-2,6-bisphosphate',
      nodes: [
        {
          type: 'table',
          title: 'PFK-1 (phosphofructokinase-1)',
          head: ['Property', 'Details'],
          rows: [
            ['**Status**', 'Irreversible; **committed step**; **rate-limiting step**; key regulatory step'],
            ['**Activators**', '**Fructose-2,6-bisphosphate** (most potent), **AMP/ADP** (low energy)'],
            ['**Inhibitors**', '**ATP** (high energy), **citrate** (TCA cycle full), fatty acids (lecture); H⁺ (beyond)'],
          ],
        },
        {
          type: 'p',
          text: '**Fructose-2,6-bisphosphate** is not a glycolytic intermediate: it is a **signal** made by a separate **bifunctional enzyme** with two activities: **PFK-2** (makes F2,6BP) and **FBPase-2** (breaks it down). Hormones flip which half is active, so F2,6BP reports the hormonal state of the body to PFK-1.',
        },
        { type: 'slide', n: 12, caption: 'Fructose-2,6-bisphosphate: insulin vs glucagon.', identify: ['PFK-2 (kinase activity)', 'FBPase-2 (phosphatase activity)', 'High F2,6BP → glycolysis on', 'Low F2,6BP → gluconeogenesis on'] },
        {
          type: 'table',
          title: 'Hormonal switch in the liver',
          head: ['Hormone', 'Bifunctional enzyme', 'F2,6BP', 'Result'],
          rows: [
            ['**Insulin** (fed)', 'Dephosphorylated → **PFK-2 active**', '**↑**', 'PFK-1 on → **glycolysis**; FBPase-1 off'],
            ['**Glucagon** (fasting)', 'PKA phosphorylates → **FBPase-2 active**', '**↓**', 'PFK-1 off; FBPase-1 on → **gluconeogenesis**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"**F**ed = **F**2,6BP **up**." **F**asting = it **falls**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pk',
      title: 'Step 10: pyruvate kinase',
      nodes: [
        {
          type: 'table',
          title: 'Pyruvate kinase regulation',
          head: ['Effect', 'Regulator', 'Logic'],
          rows: [
            ['**Activation**', '**Fructose-1,6-bisphosphate**', '**Feed-forward**: an earlier intermediate prepares the end of the pathway'],
            ['**Inhibition**', '**ATP**', 'Energy is plentiful'],
            ['**Inhibition**', '**Alanine**', 'Signals plenty of amino acids for gluconeogenesis (fasting)'],
            ['**Inactivation**', '**Glucagon / epinephrine** → PKA phosphorylation (liver isoform)', 'Slows glycolysis, **favors gluconeogenesis** (keeps PEP)'],
          ],
          caption: 'This reaction makes ATP by substrate-level phosphorylation and is irreversible.',
        },
        { type: 'slide', n: 14, caption: 'Regulation of pyruvate kinase: feed-forward, feedback and hormonal.', identify: ['F1,6BP feed-forward activation', 'ATP and alanine inhibition', 'Liver-only PKA phosphorylation'] },
        {
          type: 'table',
          title: 'Pyruvate kinase isozymes',
          head: ['Gene', 'Isoform', 'Where / feature'],
          rows: [
            ['**PKLR**', '**PKR**', '**Erythrocytes** (full-length)'],
            ['**PKLR**', '**PKL**', '**Liver and kidney** (shorter; the hormonally regulated one)'],
            ['**PKM2 gene**', '**PKM1**', 'Highly active: **skeletal muscle, heart, brain** (high catabolic demand)'],
            ['**PKM2 gene**', '**PKM2**', 'Less active, largely **dimeric**: most cells; predominant in **embryonic tissue and cancer**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The isozyme slide says PKM2 has lower "**protein kinase**" activity. It means lower **pyruvate kinase** activity. Slowing the last step backs up glycolytic intermediates for building nucleotides, amino acids and lipids, which is why proliferating cells favor it.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Pyruvate kinase deficiency** (RBC isoform; autosomal recessive) is the **second most common** enzymatic cause of hereditary hemolytic anemia after G6PD. Without PK, RBCs lack ATP, so their pumps fail and they become rigid **echinocytes**. Expect **↑ 2,3-BPG** (right shift), splenomegaly, and **no Heinz bodies**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cancer',
      title: 'Cancer and FDG-PET',
      nodes: [
        { type: 'slide', n: 16, caption: 'Warburg effect: aerobic glycolysis in cancer.', identify: ['HK II highly induced', 'PKM2 slows the last step', 'Intermediates diverted to biosynthesis', 'Lactate produced despite oxygen'] },
        {
          type: 'list',
          title: 'Warburg effect',
          items: [
            'Cancer cells run glycolysis at high rates **even with oxygen present** ("aerobic glycolysis"), making lactate.',
            '**HK II** is highly induced; **PKM2** (low activity) builds up pools of glycolytic intermediates used as **biosynthetic precursors** for rapid growth.',
          ],
        },
        {
          type: 'list',
          title: 'FDG-PET',
          items: [
            '**¹⁸F-2-fluoro-2-deoxyglucose (FDG)** enters cells on glucose transporters and is phosphorylated by hexokinase to **FDG-6-phosphate**.',
            'Lacking the 2-OH, it **cannot be isomerized to fructose-6-P**, so it is **trapped** in proportion to glucose uptake.',
            '¹⁸F is a **positron emitter** (t½ ≈ **110 min**): positrons collide with electrons and the resulting **gamma rays** are detected. Images are overlaid on CT (PET/CT).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Normal high-uptake sites on PET: **brain** (glucose dependent), **heart** (variable), and **kidneys/bladder** (FDG is excreted in urine). Infection and inflammation also light up; "hot" does not always mean cancer.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'fructose-galactose',
      title: 'Fructose, polyol pathway and galactose',
      nodes: [
        { type: 'slide', n: 19, caption: 'How dietary sugars feed into glycolysis (the lecture\'s "very important figure").', identify: ['Sucrose → glucose + fructose (sucrase)', 'Lactose → glucose + galactose (lactase)', 'Fructose → fructose-1-P (fructokinase, liver)', 'Galactose → UDP-galactose → glucose-1-P', 'Glycogen → glucose-1-P (phosphorylase)'] },
        { type: 'svg', title: 'Fructose, galactose and polyol pathways', svg: sugarSvg },
        {
          type: 'list',
          title: 'Fructose metabolism (mainly liver)',
          items: [
            '**Fructokinase** → fructose-1-P; **aldolase B** (the **rate-limiting** step) → **DHAP + glyceraldehyde**; **triose kinase** → G3P.',
            'It enters glycolysis **after PFK-1**, bypassing both **PFK-1** and **glucokinase** control, so it is **metabolized faster** than glucose.',
            'The flood of trioses favors **triglyceride** synthesis (glycerol-3-P backbone + acetyl-CoA → fatty acids): the link between high-fructose diets and fatty liver and hypertriglyceridemia.',
          ],
        },
        { type: 'slide', n: 20, caption: 'Fructose metabolism (Marks fig 29.3).', identify: ['Fructokinase', 'Aldolase B (rate-limiting)', 'Entry below PFK-1', 'Routes to triglycerides'] },
        {
          type: 'table',
          title: 'Disorders of fructose metabolism',
          head: ['Disorder', 'Enzyme', 'Mechanism', 'Presentation'],
          rows: [
            ['**Essential fructosuria**', '**Fructokinase**', 'Fructose is not trapped; spills in urine', '**Benign**; fructose in urine (reducing sugar, glucose-oxidase dipstick negative)'],
            ['**Hereditary fructose intolerance**', '**Aldolase B** (AR)', '**F1P accumulates** and **traps phosphate** → **↓ ATP**; low Pi blocks **glycogen phosphorylase** and gluconeogenesis', 'Symptoms begin when **fruit, juice, honey or sucrose** are introduced (weaning): **hypoglycemia**, vomiting, jaundice, hepatomegaly, liver and kidney failure. Treat by removing fructose, sucrose and sorbitol'],
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Polyol pathway (a minor route)',
          items: [
            '**Aldose reductase** (uses NADPH) reduces **glucose → sorbitol**; **sorbitol dehydrogenase** oxidizes **sorbitol → fructose**.',
            'This is how **seminal vesicles** make fructose for sperm.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Diabetic complications: in **hyperglycemia**, tissues that have aldose reductase but **little sorbitol dehydrogenase** (**lens, retina, Schwann cells, kidney**) trap sorbitol. It is osmotically active, so water follows and cells swell: **cataracts, retinopathy, peripheral neuropathy**. It also uses up NADPH.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 22, caption: 'Galactose catabolism (Leloir pathway).', identify: ['Galactokinase (type II)', 'GALT (type I, classic)', 'Epimerase (type III)', 'Galactose-1-P → glucose-1-P'] },
        {
          type: 'table',
          title: 'Galactosemias',
          head: ['Type', 'Enzyme', 'Features'],
          rows: [
            ['**Type I (classic)**', '**GALT** (galactose-1-P uridylyltransferase)', 'Galactose-1-P accumulates (toxic): after milk feeds, **vomiting, jaundice, hepatomegaly, failure to thrive, cataracts**, ↑ ***E. coli* sepsis**, intellectual disability. Remove **galactose and lactose**'],
            ['**Type II**', '**Galactokinase**', 'Milder: galactose → **galactitol** (aldose reductase) → **infantile cataracts**; otherwise well'],
            ['**Type III**', '**UDP-galactose 4-epimerase**', 'Usually mild (often limited to RBCs)'],
          ],
          caption: 'Type numbering is on the lecture slide; clinical details are board-standard beyond the slides.',
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Classic galactosemia vignette: a newborn starts **breast milk or formula**, then has jaundice, vomiting, hepatomegaly, **cataracts** (oil-drop), and **gram-negative (*E. coli*) sepsis**. **Lactose-free** formula immediately.',
            'Cataracts alone in an otherwise healthy infant → think **galactokinase** deficiency.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What is the net yield of glycolysis from one glucose to two pyruvate?',
      choices: [
        { text: '4 ATP and 2 NADH', why: '4 ATP is the gross yield; 2 ATP are spent at hexokinase and PFK-1, leaving a net of 2.' },
        { text: '2 ATP and 2 NADH', why: 'Correct.' },
        { text: '2 ATP and 2 NADPH', why: 'Glycolysis makes NADH (at GAPDH); NADPH comes from the pentose phosphate pathway.' },
        { text: '36 ATP', why: 'That approximates complete aerobic oxidation (glycolysis + PDH + TCA + ETC), not glycolysis alone.' },
        { text: '2 GTP and 2 FADH₂', why: 'GTP and FADH₂ are TCA cycle products (succinyl-CoA synthetase, succinate DH).' },
      ],
      answer: 1,
      explanation: 'Net **2 ATP + 2 NADH** per glucose.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which enzyme catalyzes the committed and rate-limiting step of glycolysis?',
      choices: [
        { text: 'Hexokinase', why: 'Hexokinase is regulated but not committed: its product G6P can still go to glycogen or the PPP.' },
        { text: 'Phosphofructokinase-1', why: 'Correct.' },
        { text: 'Pyruvate kinase', why: 'Pyruvate kinase is regulated but acts after the pathway is already committed at PFK-1.' },
        { text: 'Aldolase', why: 'Aldolase catalyzes a freely reversible reaction, so it can\'t be the committed step.' },
        { text: 'Glyceraldehyde-3-P dehydrogenase', why: 'GAPDH is reversible (it is shared with gluconeogenesis), so it can\'t commit the pathway.' },
      ],
      answer: 1,
      explanation: '**PFK-1**: irreversible, committed, rate-limiting.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Compared with hexokinase, glucokinase has:',
      choices: [
        { text: 'Lower Km and lower Vmax', why: 'Low Km and low Vmax describe hexokinase, the high-affinity enzyme of most tissues.' },
        { text: 'Higher Km, higher Vmax, no G6P inhibition, insulin induction', why: 'Correct.' },
        { text: 'Lower Km and G6P inhibition', why: 'Low Km with G6P inhibition is hexokinase, not glucokinase.' },
        { text: 'Identical kinetics but different location', why: 'Their kinetics differ sharply; that difference is the whole point of having two isozymes.' },
        { text: 'Higher Km but lower Vmax', why: 'Glucokinase has the higher Vmax, so the liver can trap large glucose loads after a meal.' },
      ],
      answer: 1,
      explanation: '**Glucokinase**: high Km, high Vmax, not inhibited by G6P, insulin-induced; liver and β cells.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The most potent allosteric activator of PFK-1 is:',
      choices: [
        { text: 'ATP', why: 'ATP is an allosteric inhibitor of PFK-1 (a signal that energy is plentiful).' },
        { text: 'Citrate', why: 'Citrate inhibits PFK-1, signaling that the TCA cycle is already well supplied.' },
        { text: 'Fructose-2,6-bisphosphate', why: 'Correct.' },
        { text: 'Glucose-6-phosphate', why: 'G6P inhibits hexokinase; it doesn\'t regulate PFK-1.' },
        { text: 'Alanine', why: 'Alanine inhibits liver pyruvate kinase, not PFK-1.' },
      ],
      answer: 2,
      explanation: '**F2,6BP** (from PFK-2) is the main activator; AMP also activates.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In the liver, glucagon decreases fructose-2,6-bisphosphate by:',
      choices: [
        { text: 'Dephosphorylating the bifunctional enzyme', why: 'Dephosphorylation of the bifunctional enzyme is insulin\'s effect, which raises F2,6BP.' },
        { text: 'PKA phosphorylation that activates FBPase-2', why: 'Correct.' },
        { text: 'Inhibiting glucokinase transcription', why: 'Glucagon does lower glucokinase expression, but that is slow and doesn\'t change F2,6BP.' },
        { text: 'Activating PFK-1 directly', why: 'Activating PFK-1 would increase glycolysis, the opposite of glucagon\'s goal.' },
        { text: 'Increasing citrate', why: 'Citrate inhibits PFK-1 directly; it isn\'t how glucagon lowers F2,6BP.' },
      ],
      answer: 1,
      explanation: 'Glucagon → cAMP → PKA → phosphorylated bifunctional enzyme → **FBPase-2 active** → ↓F2,6BP.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Pyruvate kinase is activated in a feed-forward manner by:',
      choices: [
        { text: 'ATP', why: 'ATP inhibits pyruvate kinase (energy is plentiful).' },
        { text: 'Alanine', why: 'Alanine inhibits liver pyruvate kinase, signaling that gluconeogenic substrate is available.' },
        { text: 'Fructose-1,6-bisphosphate', why: 'Correct.' },
        { text: 'Glucagon', why: 'Glucagon (via PKA phosphorylation) inactivates liver pyruvate kinase.' },
        { text: 'Acetyl-CoA', why: 'Acetyl-CoA activates pyruvate carboxylase (gluconeogenesis), not pyruvate kinase.' },
      ],
      answer: 2,
      explanation: '**F1,6BP** (product of PFK-1) activates PK downstream.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'FDG accumulates in metabolically active tumors because FDG-6-phosphate:',
      choices: [
        { text: 'Is exported by GLUT1', why: 'FDG-6-P is phosphorylated and charged, so GLUT1 can\'t export it; that trapping is why it accumulates.' },
        { text: 'Cannot be isomerized to fructose-6-phosphate and is trapped', why: 'Correct.' },
        { text: 'Is converted to glycogen', why: 'FDG-6-P isn\'t converted to glycogen; it stays as FDG-6-P.' },
        { text: 'Inhibits PFK-1', why: 'FDG-6-P doesn\'t inhibit PFK-1; it never gets that far down the pathway.' },
        { text: 'Is oxidized in the PPP', why: 'FDG-6-P isn\'t oxidized in the PPP to any significant degree; it stays trapped as FDG-6-P.' },
      ],
      answer: 1,
      explanation: 'Phosphorylated by hexokinase, but lacking the 2-OH it **cannot proceed**, so it accumulates.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Fructose is metabolized faster than glucose in liver mainly because it:',
      choices: [
        { text: 'Uses a higher-affinity transporter', why: 'Transport isn\'t the bottleneck; fructose\'s speed comes from skipping the regulated steps.' },
        { text: 'Enters glycolysis below PFK-1, bypassing its control', why: 'Correct.' },
        { text: 'Activates PFK-1', why: 'Fructose doesn\'t activate PFK-1; it bypasses PFK-1 entirely.' },
        { text: 'Is phosphorylated by glucokinase', why: 'Hepatic fructose is phosphorylated by fructokinase to F1P, not by glucokinase.' },
        { text: 'Is oxidized directly in the TCA cycle', why: 'Fructose is split to trioses in glycolysis first; it doesn\'t enter the TCA cycle directly.' },
      ],
      answer: 1,
      explanation: 'Fructose-1-P → trioses enters **after PFK-1** (and glucokinase) → unregulated, fast, lipogenic.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The rate-limiting enzyme of hepatic fructose metabolism is:',
      choices: [
        { text: 'Fructokinase', why: 'Fructokinase is the fast first step; its product F1P accumulates in front of aldolase B.' },
        { text: 'Aldolase B', why: 'Correct (per lecture).' },
        { text: 'Triose kinase', why: 'Triose kinase phosphorylates glyceraldehyde downstream; it isn\'t the slow step.' },
        { text: 'PFK-1', why: 'Fructose metabolism bypasses PFK-1 entirely.' },
        { text: 'Sorbitol dehydrogenase', why: 'Sorbitol dehydrogenase belongs to the polyol pathway (sorbitol → fructose), not hepatic fructose breakdown.' },
      ],
      answer: 1,
      explanation: '**Aldolase B** splits fructose-1-P; its deficiency is hereditary fructose intolerance.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Classic (type I) galactosemia is caused by deficiency of:',
      choices: [
        { text: 'Galactokinase', why: 'Galactokinase deficiency is the milder type II form (cataracts only).' },
        { text: 'Galactose-1-phosphate uridylyltransferase (GALT)', why: 'Correct.' },
        { text: 'UDP-galactose epimerase', why: 'UDP-galactose epimerase deficiency is type III, usually mild.' },
        { text: 'Lactase', why: 'Lactase deficiency causes lactose intolerance (GI symptoms), not galactosemia.' },
        { text: 'Aldolase B', why: 'Aldolase B deficiency is hereditary fructose intolerance.' },
      ],
      answer: 1,
      explanation: '**GALT** deficiency = classic galactosemia.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which enzyme converts glucose to sorbitol in the polyol pathway?',
      choices: [
        { text: 'Sorbitol dehydrogenase', why: 'Sorbitol dehydrogenase works the next step, oxidizing sorbitol to fructose.' },
        { text: 'Aldose reductase', why: 'Correct.' },
        { text: 'Hexokinase', why: 'Hexokinase phosphorylates glucose to G6P; it doesn\'t reduce it.' },
        { text: 'Fructokinase', why: 'Fructokinase phosphorylates fructose in the liver.' },
        { text: 'Glucose oxidase', why: 'Glucose oxidase is a bacterial/lab enzyme used on urine dipsticks, not a human pathway enzyme.' },
      ],
      answer: 1,
      explanation: '**Aldose reductase** (NADPH): glucose → sorbitol (and galactose → galactitol).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Cancer cells favor the PKM2 isoform of pyruvate kinase because it:',
      choices: [
        { text: 'Is more active, raising ATP', why: 'PKM2 is the LESS active form; the benefit to the tumor comes from slowing the last step.' },
        { text: 'Is less active, so glycolytic intermediates build up for biosynthesis', why: 'Correct.' },
        { text: 'Is not regulated by anything', why: 'PKM2 is regulated: F1,6BP activates it and tyrosine phosphorylation inhibits it.' },
        { text: 'Works only in the mitochondria', why: 'Pyruvate kinase, including PKM2, is cytosolic.' },
        { text: 'Makes NADPH', why: 'Pyruvate kinase makes ATP and pyruvate; NADPH comes from the PPP (which the backed-up intermediates feed).' },
      ],
      answer: 1,
      explanation: 'Low-activity, mostly dimeric **PKM2** backs up intermediates for nucleotide, amino acid and lipid synthesis (Warburg effect).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 6-month-old was well on breast milk. Two weeks after starting fruit purées and juice, she has vomiting, lethargy and sweating after meals. Glucose is 38 mg/dL, she is jaundiced with hepatomegaly, and urine reducing substances are positive. Which enzyme is deficient and why is she hypoglycemic?',
      choices: [
        { text: 'Fructokinase; fructose spills into urine', why: 'Fructokinase deficiency (essential fructosuria) is benign: no hypoglycemia, jaundice or hepatomegaly.' },
        { text: 'Aldolase B; fructose-1-P traps phosphate, so glycogenolysis and gluconeogenesis fail', why: 'Correct.' },
        { text: 'GALT; galactose-1-P accumulates', why: 'GALT deficiency would have caused symptoms on breast milk (lactose), before solids were introduced.' },
        { text: 'Glucokinase; liver cannot take up glucose', why: 'Glucokinase loss causes mild fasting hyperglycemia (MODY2), not hypoglycemia after fruit.' },
        { text: 'Glucose-6-phosphatase; cannot release glucose', why: 'Von Gierke would cause fasting hypoglycemia from early infancy regardless of what she ate.' },
      ],
      answer: 1,
      explanation: '**Hereditary fructose intolerance**: F1P accumulates, sequesters **Pi** → ↓ATP; low Pi inhibits **glycogen phosphorylase** → hypoglycemia. Starts with fruit or sucrose.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 5-day-old breastfed boy has poor feeding, vomiting, jaundice and hepatomegaly. Slit-lamp exam shows bilateral oil-drop cataracts, and blood culture grows E. coli. Which management step is most important?',
      choices: [
        { text: 'Switch to a fructose-free diet', why: 'Fructose isn\'t the problem; the trigger is milk (lactose → galactose).' },
        { text: 'Stop breast milk/lactose and switch to a lactose-free (soy-based) formula', why: 'Correct: classic galactosemia.' },
        { text: 'Start phototherapy only', why: 'Phototherapy treats the bilirubin but leaves the galactose source in place; she will keep deteriorating.' },
        { text: 'Give IV insulin', why: 'Insulin would worsen hypoglycemia and does nothing for galactose toxicity.' },
        { text: 'Begin a high-protein diet', why: 'Protein isn\'t the issue; removing galactose and lactose is.' },
      ],
      answer: 1,
      explanation: '**GALT deficiency**: galactose (from lactose) → toxic galactose-1-P; cataracts from galactitol; **E. coli sepsis** classic. Remove galactose/lactose.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 4-month-old is developing normally and feeds well, but has bilateral cataracts. Urine shows galactose and galactitol. Liver tests are normal. Which enzyme is most likely deficient?',
      choices: [
        { text: 'GALT', why: 'GALT deficiency would make the infant systemically ill (liver failure, sepsis), not just cataracts.' },
        { text: 'Galactokinase', why: 'Correct: type II.' },
        { text: 'Aldolase B', why: 'Aldolase B deficiency involves fructose and doesn\'t cause galactitol cataracts.' },
        { text: 'Aldose reductase', why: 'Aldose reductase makes galactitol; if it were missing, there would be no galactitol and no cataracts.' },
        { text: 'Lactase', why: 'Lactase deficiency causes bloating and diarrhea after milk, not cataracts.' },
      ],
      answer: 1,
      explanation: '**Galactokinase deficiency**: galactose → galactitol via aldose reductase → cataracts; otherwise mild.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old has had mild fasting hyperglycemia (fasting glucose 115–125 mg/dL) since adolescence, with normal weight and no ketosis. His father and grandmother have the same finding. A heterozygous mutation lowers the activity of the β-cell glucose sensor. Which enzyme is affected?',
      choices: [
        { text: 'Hexokinase I', why: 'Hexokinase I has a low Km and is saturated at normal glucose, so it can\'t act as a glucose sensor.' },
        { text: 'Glucokinase', why: 'Correct: MODY 2.' },
        { text: 'PFK-1', why: 'PFK-1 defects (Tarui disease) cause exercise intolerance and hemolysis, not mild hyperglycemia.' },
        { text: 'Pyruvate kinase', why: 'Pyruvate kinase deficiency causes hemolytic anemia, not hyperglycemia.' },
        { text: 'Aldolase B', why: 'Aldolase B deficiency causes hypoglycemia after fructose intake.' },
      ],
      answer: 1,
      explanation: 'Glucokinase (high Km) lets β cells sense glucose. Heterozygous loss → threshold set higher → stable mild hyperglycemia (**MODY 2**).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 58-year-old with lung cancer has a PET/CT. Intense uptake is seen in the primary tumor and in mediastinal nodes. Normal intense uptake is also seen in the brain. Why does the brain light up?',
      choices: [
        { text: 'The brain uses fatty acids, which carry FDG', why: 'The brain doesn\'t oxidize fatty acids significantly, and FDG is a glucose analog, not a lipid tracer.' },
        { text: 'The brain relies heavily on glucose, and hexokinase traps FDG-6-P in neurons', why: 'Correct.' },
        { text: 'FDG is excreted through the CSF', why: 'FDG is cleared by the kidneys (the bladder lights up); CSF has nothing to do with brain uptake.' },
        { text: 'Neurons have PKM2', why: 'Neurons express PKM1; PKM2 is the tumor/proliferating-cell isoform.' },
        { text: 'The brain has glucose-6-phosphatase to release FDG', why: 'If the brain had G6Pase it would release FDG and appear dim, not bright.' },
      ],
      answer: 1,
      explanation: 'High glucose use + hexokinase trapping of FDG-6-P = high signal. Tumors light up for the same reason (Warburg effect).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 52-year-old with poorly controlled type 2 diabetes (A1c 11%) has burning feet and blurry vision with early cataracts. Which pathway best explains damage in the lens and Schwann cells?',
      choices: [
        { text: 'Increased glycogen synthesis', why: 'Glycogen synthesis doesn\'t cause osmotic injury in the lens or Schwann cells.' },
        { text: 'Aldose reductase converts excess glucose to sorbitol, which accumulates osmotically in cells lacking sorbitol dehydrogenase', why: 'Correct.' },
        { text: 'Increased fructose-2,6-bisphosphate', why: 'F2,6BP is a liver glycolysis regulator; it doesn\'t damage lens or nerve.' },
        { text: 'PKM2 overexpression', why: 'PKM2 relates to tumor metabolism, not diabetic complications.' },
        { text: 'Galactokinase deficiency', why: 'Galactokinase deficiency is a genetic infantile disorder; this is acquired from hyperglycemia.' },
      ],
      answer: 1,
      explanation: '**Polyol pathway**: sorbitol is trapped in lens, retina, Schwann cells and kidney → osmotic damage.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 3-year-old of Amish descent has chronic hemolytic anemia with splenomegaly. The smear shows echinocytes (burr cells) but no Heinz bodies. RBC 2,3-BPG is elevated. Which enzyme is deficient?',
      choices: [
        { text: 'Glucose-6-phosphate dehydrogenase', why: 'G6PD deficiency gives episodic hemolysis after oxidant stress, with Heinz bodies and bite cells.' },
        { text: 'Pyruvate kinase (R isoform)', why: 'Correct.' },
        { text: 'Hexokinase in liver', why: 'Liver hexokinase has nothing to do with red cell survival; RBCs rely on their own glycolysis.' },
        { text: 'Glucokinase', why: 'Glucokinase is in liver and β cells, not RBCs.' },
        { text: 'Aldolase B', why: 'Aldolase B is the liver fructose enzyme; its loss doesn\'t cause chronic hemolysis.' },
      ],
      answer: 1,
      explanation: '**PK deficiency** (PKLR gene, R isoform): ↓ATP → rigid cells → extravascular hemolysis; upstream 2,3-BPG accumulates.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'An investigator raises fructose-2,6-bisphosphate in cultured hepatocytes. Which change in flux is expected?',
      choices: [
        { text: 'Increased gluconeogenesis and decreased glycolysis', why: 'That is the effect of LOWERING F2,6BP (glucagon state).' },
        { text: 'Increased glycolysis (PFK-1 on) and decreased gluconeogenesis (FBPase-1 off)', why: 'Correct.' },
        { text: 'No effect: F2,6BP is a glycolytic intermediate', why: 'F2,6BP is a regulator made off to the side of glycolysis by PFK-2, not a pathway intermediate.' },
        { text: 'Increased glycogenolysis', why: 'F2,6BP doesn\'t control glycogen phosphorylase; high F2,6BP reflects the fed state, when glycogenolysis is off.' },
        { text: 'Inhibition of hexokinase', why: 'F2,6BP doesn\'t inhibit hexokinase; G6P does.' },
      ],
      answer: 1,
      explanation: '**F2,6BP** activates PFK-1 and inhibits FBPase-1: the fed-state (insulin) signal.',
      omm: false,
    },
  ],
}
