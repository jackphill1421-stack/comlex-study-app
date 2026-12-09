// Source: FMM1/Biochemistry.zip › Clinical Correlations Glucose Metabolism Disorders & Glycogen Storage Diseases (Wednesday, 8-12 11AM).pptx — Amanda Parker (28 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 10, 16) intentionally not reproduced.

const gsdSvg = `
<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of glycogen metabolism showing where each glycogen storage disease blocks the pathway: type 0 glycogen synthase, I glucose-6-phosphatase, II lysosomal acid maltase, III debranching enzyme, IV branching enzyme, V muscle phosphorylase, VI liver phosphorylase, VII muscle PFK-1">
<style>
.gd-t{fill:var(--ink);font-size:13px;font-weight:700}
.gd-s{fill:var(--muted);font-size:11px}
.gd-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.gd-m{fill:var(--ink);font-size:12px}
.gd-k{fill:var(--paper);font-size:11px;font-weight:700}
</style>
<defs><marker id="gd-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="gd-t" x="340" y="18" text-anchor="middle">Where each glycogen storage disease blocks the pathway</text>
<rect x="250" y="34" width="180" height="34" rx="10" fill="var(--fill1)" stroke="var(--line)"/>
<text class="gd-b" x="340" y="56" text-anchor="middle">GLYCOGEN</text>
<text class="gd-m" x="490" y="196" text-anchor="middle">UDP-glucose</text>
<path d="M490,182 C490,130 470,90 434,58" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<circle cx="500" cy="118" r="11" fill="var(--c4)"/><text class="gd-k" x="500" y="122" text-anchor="middle">0</text>
<text class="gd-s" x="516" y="114">glycogen synthase</text>
<circle cx="500" cy="148" r="11" fill="var(--c4)"/><text class="gd-k" x="500" y="152" text-anchor="middle">IV</text>
<text class="gd-s" x="516" y="144">branching enzyme (Andersen)</text>
<text class="gd-s" x="516" y="158">long chains → cirrhosis</text>
<path d="M248,56 C200,80 190,150 290,250" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<circle cx="200" cy="100" r="11" fill="var(--c1)"/><text class="gd-k" x="200" y="104" text-anchor="middle">V</text>
<text class="gd-s" x="186" y="104" text-anchor="end">muscle phosphorylase (McArdle)</text>
<circle cx="200" cy="128" r="11" fill="var(--c1)"/><text class="gd-k" x="200" y="132" text-anchor="middle">VI</text>
<text class="gd-s" x="186" y="132" text-anchor="end">liver phosphorylase (Hers)</text>
<circle cx="204" cy="164" r="11" fill="var(--c1)"/><text class="gd-k" x="204" y="168" text-anchor="middle">III</text>
<text class="gd-s" x="188" y="162" text-anchor="end">debranching enzyme (Cori)</text>
<text class="gd-s" x="188" y="176" text-anchor="end">short outer branches</text>
<text class="gd-m" x="340" y="262" text-anchor="middle">Glucose-1-P</text>
<line x1="380" y1="256" x2="476" y2="204" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<line x1="340" y1="270" x2="340" y2="296" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<text class="gd-m" x="340" y="312" text-anchor="middle">Glucose-6-P</text>
<line x1="290" y1="310" x2="186" y2="324" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<circle cx="238" cy="332" r="11" fill="var(--c2)"/><text class="gd-k" x="238" y="336" text-anchor="middle">I</text>
<text class="gd-m" x="130" y="330" text-anchor="middle">Free glucose</text>
<text class="gd-s" x="130" y="346" text-anchor="middle">→ blood (liver, kidney, gut)</text>
<text class="gd-s" x="20" y="368">Ia: G6Pase · Ib: G6P transporter into ER (von Gierke)</text>
<line x1="390" y1="310" x2="490" y2="324" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#gd-a)"/>
<circle cx="440" cy="332" r="11" fill="var(--c1)"/><text class="gd-k" x="440" y="336" text-anchor="middle">VII</text>
<text class="gd-m" x="560" y="330" text-anchor="middle">Muscle glycolysis</text>
<text class="gd-s" x="560" y="346" text-anchor="middle">PFK-1 (Tarui) → ATP, lactate</text>
<rect x="520" y="226" width="146" height="66" rx="10" fill="var(--fill4)" stroke="var(--c6)"/>
<circle cx="540" cy="246" r="11" fill="var(--c6)"/><text class="gd-k" x="540" y="250" text-anchor="middle">II</text>
<text class="gd-b" x="556" y="250">LYSOSOME</text>
<text class="gd-s" x="532" y="268">acid maltase (Pompe)</text>
<text class="gd-s" x="532" y="282">no hypoglycemia</text>
</svg>`

const vgSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Von Gierke disease: glucose-6-phosphate cannot become glucose and is diverted into glycogen, glycolysis to lactate and acetyl-CoA, and the pentose phosphate pathway to uric acid">
<style>
.vg-t{fill:var(--ink);font-size:13px;font-weight:700}
.vg-s{fill:var(--muted);font-size:11px}
.vg-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.vg-m{fill:var(--ink);font-size:12px}
.vg-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="vg-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="vg-t" x="340" y="18" text-anchor="middle">Von Gierke (Ia): G6P has nowhere to go but "everywhere else"</text>
<rect class="vg-box" x="270" y="40" width="140" height="36" rx="10" fill="var(--fill2)"/>
<text class="vg-b" x="340" y="63" text-anchor="middle">Glucose-6-P ↑↑</text>
<line x1="410" y1="58" x2="520" y2="58" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 4"/>
<text class="vg-b" x="530" y="54">✕ G6Pase</text>
<text class="vg-s" x="530" y="70">fasting HYPOGLYCEMIA</text>
<line x1="300" y1="76" x2="120" y2="120" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<rect class="vg-box" x="20" y="124" width="190" height="46" rx="8" fill="var(--fill1)"/>
<text class="vg-b" x="115" y="143" text-anchor="middle">Glycogen ↑</text>
<text class="vg-s" x="115" y="160" text-anchor="middle">hepatomegaly + renomegaly</text>
<line x1="340" y1="76" x2="340" y2="120" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<rect class="vg-box" x="245" y="124" width="190" height="46" rx="8" fill="var(--fill1)"/>
<text class="vg-b" x="340" y="143" text-anchor="middle">Glycolysis → pyruvate ↑</text>
<text class="vg-s" x="340" y="160" text-anchor="middle">(also: alanine ↑)</text>
<line x1="380" y1="76" x2="560" y2="120" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<rect class="vg-box" x="470" y="124" width="190" height="46" rx="8" fill="var(--fill1)"/>
<text class="vg-b" x="565" y="143" text-anchor="middle">PPP → ribose-5-P ↑</text>
<text class="vg-s" x="565" y="160" text-anchor="middle">→ purines → uric acid</text>
<line x1="300" y1="170" x2="200" y2="210" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<rect class="vg-box" x="80" y="214" width="190" height="46" rx="8" fill="var(--fill3)"/>
<text class="vg-b" x="175" y="233" text-anchor="middle">Lactate ↑</text>
<text class="vg-s" x="175" y="250" text-anchor="middle">lactic acidosis</text>
<line x1="380" y1="170" x2="480" y2="210" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<rect class="vg-box" x="410" y="214" width="190" height="46" rx="8" fill="var(--fill3)"/>
<text class="vg-b" x="505" y="233" text-anchor="middle">Acetyl-CoA → TAG, cholesterol</text>
<text class="vg-s" x="505" y="250" text-anchor="middle">hyperlipidemia (lipemia)</text>
<line x1="600" y1="170" x2="640" y2="270" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#vg-a)"/>
<text class="vg-b" x="660" y="290" text-anchor="end">Hyperuricemia (gout)</text>
<text class="vg-s" x="340" y="290" text-anchor="middle">Lactate also competes with urate for renal excretion</text>
</svg>`

export default {
  summary: [
    '**Glucokinase deficiency (GCK, MODY2, autosomal dominant):** the liver and β cell need more glucose to respond → **mild, stable fasting hyperglycemia (~100–145 mg/dL)**, mildly high HbA1c, usually found on screening or mistaken for gestational diabetes.',
    '**Pyruvate kinase deficiency (AR):** RBCs can\'t make enough ATP → rigid cells → **chronic extravascular hemolysis**, **splenomegaly**, **Coombs-negative**. The most common glycolytic cause of hereditary hemolytic anemia.',
    '**Fructose:** **fructokinase** loss = benign **essential fructosuria**. **Aldolase B** loss = **hereditary fructose intolerance**: F1P traps phosphate → ↓ ATP and Pi → **hypoglycemia, vomiting, liver failure** after weaning onto fruit/sucrose. **Galactose:** **galactokinase** loss → **cataracts** (galactitol); **GALT** loss (classic galactosemia) → **liver failure, jaundice, cataracts, E. coli sepsis** after milk.',
    '**Liver GSDs** cause **fasting hypoglycemia + hepatomegaly**; **muscle GSDs** cause **exercise intolerance**. **Von Gierke (I, G6Pase):** severe hypoglycemia + **lactic acidosis, hyperuricemia, hyperlipidemia**. **Pompe (II, acid maltase):** lysosomal glycogen, **cardiomegaly**, hypotonia, **normal glucose**. **Cori (III, debrancher):** milder hypoglycemia, **normal lactate**, short branches. **Andersen (IV, brancher):** **cirrhosis**. **McArdle (V, muscle phosphorylase):** cramps, **myoglobinuria**, **no lactate rise**, second wind.',
  ],
  sections: [
    {
      id: 'map',
      title: 'Glucose metabolism map',
      nodes: [
        {
          type: 'p',
          text: 'Every disorder in this lecture is predicted by asking two questions. **What substrate piles up** before the block (and is it toxic, osmotically active or a phosphate trap)? And **what product is missing** after it (glucose for the blood, ATP for the cell)? Then ask **which tissues** express the defective isozyme.',
        },
        { type: 'slide', n: 3, caption: 'Entry points of dietary sugars into glycolysis.', identify: ['Fructokinase → F1P (liver)', 'Aldolase B (fructose-1-phosphate aldolase)', 'Galactokinase → Gal-1-P', 'GALT: Gal-1-P + UDP-glucose → UDP-galactose + G1P', 'Phosphorylase → G1P from glycogen'] },
      ],
    },
    {
      id: 'glycolytic',
      title: 'Glucokinase and pyruvate kinase deficiencies',
      nodes: [
        {
          type: 'p',
          text: '**Glucokinase** is the glucose sensor of the **liver** and the **β cell**. With one defective **GCK** allele, half the enzyme is missing, so the β cell needs a higher glucose concentration to reach its ATP threshold. The "set point" shifts up: fasting glucose is held steady at a slightly higher level (~100–145 mg/dL). The liver also takes up less glucose after meals.',
        },
        {
          type: 'table',
          title: 'Glucokinase deficiency (MODY2)',
          head: ['Feature', 'Detail'],
          rows: [
            ['Inheritance', '**Autosomal dominant** (heterozygous GCK loss of function). The lecturer\'s note: mention AD inheritance.'],
            ['Glucose', '**Mild, stable fasting hyperglycemia (100–145 mg/dL)**; **mildly ↑ HbA1c**'],
            ['Mechanism', 'Less hepatic glucose uptake; **higher β-cell threshold** for insulin release'],
            ['Presentation', 'Often **asymptomatic**, found on routine screening; may be **mistaken for gestational diabetes** in pregnancy'],
            ['Labs', 'Normal insulin and C-peptide; no DKA; no autoantibodies'],
            ['Management', 'Monitoring, lifestyle; usually **no drug therapy** needed (complications are rare)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Spot MODY2 in a vignette',
          text: 'A **child or young adult** with **mildly high, stable fasting glucose**, **no symptoms**, normal C-peptide, **no autoantibodies**, and **diabetes in a parent and grandparent** (several generations = **autosomal dominant**). Homozygous GCK loss causes **permanent neonatal diabetes**.',
          beyondLecture: true,
        },
        {
          type: 'p',
          text: '**Pyruvate kinase deficiency:** RBCs have **no mitochondria**, so glycolysis is their only ATP source. Without PK, ATP falls. The **Na⁺/K⁺-ATPase** and membrane maintenance fail, so the cell loses K⁺ and water, becomes **rigid** (echinocytes/"burr cells"), and is removed by **splenic macrophages**: **extravascular hemolysis** with **splenomegaly**.',
        },
        {
          type: 'list',
          items: [
            '**Autosomal recessive**; the **most common glycolytic enzyme defect** causing hereditary hemolytic anemia.',
            'Labs: ↓ Hb, **↑ reticulocytes**, **↑ indirect bilirubin**, **Coombs-negative**.',
            'Severe cases need **regular transfusions** from infancy; splenectomy helps some patients.',
            { text: 'Intermediates above the block, including **2,3-BPG**, accumulate → **right-shifted O₂ curve** → better O₂ delivery, so patients tolerate their anemia better than the Hb suggests.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Vignette inconsistency: the maternal uncle',
          text: 'The lecture\'s PK-deficiency vignette mentions an affected **maternal uncle**. That clue classically points to an **X-linked** disorder (**G6PD deficiency**). PK deficiency is **autosomal recessive**. On boards, separate them by pattern: **G6PD** = episodic hemolysis after an **oxidant trigger**, **Heinz bodies/bite cells**; **PK** = **chronic** hemolysis from birth, splenomegaly, no oxidant trigger.',
        },
      ],
    },
    {
      id: 'fructose',
      title: 'Fructose disorders',
      nodes: [
        {
          type: 'table',
          title: 'Fructose disorders compared',
          head: ['', 'Essential fructosuria', 'Hereditary fructose intolerance (HFI)'],
          rows: [
            ['Enzyme', '**Fructokinase** (KHK gene)', '**Aldolase B** (fructose-1-P aldolase)'],
            ['Inheritance', 'AR', 'AR'],
            ['What accumulates', '**Fructose** (blood, urine)', '**Fructose-1-phosphate** in liver, kidney, gut'],
            ['Why', 'No phosphorylation; **hexokinase** in other tissues slowly makes F6P', 'F1P **traps phosphate** → ↓ Pi and ↓ ATP'],
            ['Symptoms', '**None (benign)**', 'After **weaning onto fruit, juice, honey, sucrose**: **hypoglycemia**, vomiting, lethargy, failure to thrive; **hepatomegaly, jaundice**, cirrhosis, liver failure'],
            ['Labs', '**Urine reducing substance +**', '**Urine fructose +**, ↑ transaminases, metabolic acidosis; normal glucose tolerance test'],
            ['Treatment', 'None', 'Avoid **fructose, sucrose and sorbitol**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why HFI causes hypoglycemia',
          items: [
            'Fructokinase is fast and unregulated, so a fructose load converts the liver\'s **Pi into F1P** within minutes.',
            '**↓ Pi:** glycogen **phosphorylase needs Pi** for phosphorolysis → glycogenolysis stalls.',
            '**↓ ATP:** gluconeogenesis needs ATP → stalls. (F1P also inhibits phosphorylase and aldolase A directly; beyond lecture.)',
            'Both glucose sources fail together → hypoglycemia right after the fructose meal.',
            { text: 'Low Pi also releases the brake on **AMP deaminase** → AMP is degraded to **uric acid** (hyperuricemia).', beyondLecture: true },
          ],
        },
        { type: 'callout', variant: 'mnemonic', title: 'Kinase vs aldolase', text: '**Fructo-KINASE = KIND** (benign). **ALDOLASE B = BAD**. The same pattern holds for galactose: galactokinase (milder) vs GALT (severe). The disease is severe when a **phosphorylated** sugar gets stuck.' },
        {
          type: 'callout',
          variant: 'warn',
          title: 'HFI is not on the newborn screen',
          text: 'Slide 8 says HFI is "tested in newborn screen." HFI is **not** part of routine newborn screening: newborns haven\'t been exposed to fructose, and there is no standard screening assay. It is diagnosed clinically (symptoms after fructose exposure, improvement on withdrawal) and confirmed by **ALDOB genetic testing**. **Classic galactosemia** is the one that **is** screened at birth.',
        },
      ],
    },
    {
      id: 'galactose',
      title: 'Galactose disorders',
      nodes: [
        {
          type: 'table',
          title: 'Galactose disorders compared',
          head: ['', 'Galactokinase deficiency', 'Classic galactosemia'],
          rows: [
            ['Enzyme', '**Galactokinase**', '**GALT** (galactose-1-phosphate uridyltransferase)'],
            ['Inheritance', 'AR', 'AR'],
            ['Accumulates', '**Galactose** → **galactitol** (aldose reductase)', '**Galactose-1-P** (phosphate trap) + galactitol + galactonate'],
            ['Presentation', '**Infantile cataracts**; may present as poor tracking/vision problems; otherwise well', 'Days after starting **breast milk or formula**: vomiting, poor feeding, **jaundice, hepatomegaly, liver failure**, failure to thrive; **cataracts** if untreated; **E. coli sepsis**'],
            ['Labs', '**Urine reducing substances +, glucose −**', 'Hypoglycemia, ↑ liver enzymes, hyperbilirubinemia, **urine reducing substances +**'],
            ['Treatment', 'Remove galactose', '**Remove galactose and lactose** (soy formula); **newborn screening** catches it'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why cataracts',
          text: 'When galactose can\'t be phosphorylated (or Gal-1-P backs up), **aldose reductase** in the lens reduces it to **galactitol** using NADPH. Galactitol is trapped in the lens and **osmotically draws in water** → fibers swell and the lens clouds. Sorbitol from glucose does the same in diabetes.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Reducing substance vs dipstick',
          text: 'The urine **dipstick glucose pad uses glucose oxidase**, so it detects **only glucose**. A **positive reducing-substance test (Clinitest) with a negative dipstick** means a non-glucose sugar: **galactose** or **fructose**. Classic galactosemia also leaves lasting problems even when treated: **intellectual disability**, speech problems and **ovarian failure**.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Typo: "aldolase reductase"',
          text: 'Slide 9 says galactose is converted to galactitol by "aldolase reductase." The enzyme is **aldose reductase** (it reduces aldose sugars). **Aldolase** is a different enzyme that splits fructose bisphosphates.',
        },
      ],
    },
    {
      id: 'gsd-overview',
      title: 'Glycogen storage diseases: overview',
      nodes: [
        {
          type: 'p',
          text: 'GSDs are **monogenic** (single-gene, mostly autosomal recessive) defects in glycogen synthesis or breakdown. Predict each from tissue and step:',
        },
        {
          type: 'list',
          items: [
            '**Liver unable to release glucose** → **fasting hypoglycemia**; excess glycogen → **hepatomegaly**.',
            '**Muscle unable to use glycogen** → **weakness, cramps**, exercise intolerance.',
            '**Excess glycogen** stored → **hepatosplenomegaly**, cardiomegaly.',
            'Some types → **lactic acidosis** and **hyperuricemia** (von Gierke).',
          ],
        },
        { type: 'svg', title: 'GSD map', svg: gsdSvg },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"Very Poor Carbohydrate Metabolism" (types I, II, III, V)',
          text: '**V**on Gierke (I) · **P**ompe (II) · **C**ori (III) · **M**cArdle (V). For Andersen (IV), remember **"Andersen = branching = cirrhosis."** McArdle = **M**uscle. **Pompe trashes the pump** (heart).',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'GSD summary (lecture supplemental table plus slides)',
          head: ['Type', 'Enzyme', 'Tissue', 'Key findings'],
          rows: [
            ['**0**', '**Glycogen synthase**', 'Liver (or muscle)', 'Fasting **ketotic hypoglycemia**, failure to thrive; low glycogen, so no hepatomegaly'],
            ['**I – von Gierke**', '**Glucose-6-phosphatase** (Ia) or **G6P transporter** (Ib)', 'Liver, kidney, intestine', '**Severe fasting hypoglycemia**, **lactic acidosis**, **hyperuricemia**, **hyperlipidemia**, hepatomegaly + renomegaly, doll-like face, thin limbs, platelet dysfunction'],
            ['**II – Pompe**', '**Lysosomal α-1,4-glucosidase (acid maltase)**', 'All lysosome-containing cells; heart and muscle dominate', '**Cardiomegaly**, **hypotonia**, **macroglossia**; **no hypoglycemia**. Also a **lysosomal storage disease**'],
            ['**III – Cori**', '**Debranching enzyme** (α(1→6) glucosidase + transferase)', 'IIIa liver + muscle (85%); IIIb liver only', '**Milder** fasting hypoglycemia, hepatomegaly, **normal lactate**, **short outer branches (limit dextrin)**, hypertrophic cardiomyopathy and myopathy in IIIa'],
            ['**IV – Andersen**', '**Branching enzyme**', 'Liver, muscle', 'Long, **unbranched**, poorly soluble chains → **foreign-body reaction → cirrhosis**, hepatomegaly, hypotonia; liver transplant'],
            ['**V – McArdle**', '**Muscle glycogen phosphorylase (myophosphorylase)**', 'Skeletal muscle', 'Exercise cramps, **myoglobinuria**, **no rise in lactate**, **second wind**; **no hypoglycemia**'],
            ['**VI – Hers**', '**Liver glycogen phosphorylase**', 'Liver', 'Mild hypoglycemia, hepatomegaly, generally benign'],
            ['**VII – Tarui**', '**Muscle PFK-1**', 'Muscle, RBC', 'Like McArdle (exercise intolerance) **plus hemolytic anemia**'],
          ],
        },
      ],
    },
    {
      id: 'von-gierke',
      title: 'Type I: von Gierke',
      nodes: [
        {
          type: 'p',
          text: 'Glucose-6-phosphatase sits in the **ER lumen** of **liver, kidney and intestinal mucosa**. **Ia** is the phosphatase itself; **Ib** is the **transporter** that carries G6P into the ER (rarer). Both block the **final common step** of glycogenolysis **and** gluconeogenesis, so **neither** route can deliver glucose to the blood. That is why it is the most severe hepatic GSD.',
        },
        { type: 'svg', title: 'Metabolic consequences', svg: vgSvg },
        { type: 'slide', n: 14, caption: 'Von Gierke: where trapped G6P goes, and the broken Cori cycle.', identify: ['Glucose-6-phosphatase blocked (T1 transporter = Ib)', 'Glycogen ↑ → hepatomegaly, renomegaly', 'Pyruvate → lactate (lactic acidosis)', 'Acetyl-CoA → TAG, cholesterol', 'Uric acid ↑ (hyperuricemia)', 'Cori cycle: liver cannot return lactate as glucose'] },
        {
          type: 'list',
          items: [
            '**Presents at 2–6 months** (when feeds space out overnight); **common**: ~¼ of all GSDs (~1 in 20,000 births overall).',
            '**Severe fasting hypoglycemia with seizures**, lethargy; **enlarged liver and kidneys** (3–4 months); **lactic acidemia**; **hyperuricemia** (gout); **hyperlipidemia**; **doll-like facies**, protuberant abdomen, thin extremities; **platelet dysfunction** (bleeding).',
            '**Cori cycle broken:** muscle lactate reaches the liver but can\'t become blood glucose → lactate accumulates further.',
            '**Diagnosis:** **DNA testing** preferred (non-invasive); liver biopsy historically.',
            '**Treatment:** frequent feeds, **uncooked cornstarch** (slow-release glucose), overnight tube feeds. **Avoid sucrose, lactose, fructose and galactose**: they enter glycolysis as G6P/F6P, can\'t exit as glucose and just make more glycogen and lactate. **Gene therapy** trials are promising.',
            { text: '**Ib** adds **neutropenia** and neutrophil dysfunction → recurrent infections, inflammatory bowel disease.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The glucagon test',
          text: 'Give glucagon or epinephrine to a von Gierke patient: **glucose doesn\'t rise** (glycogen breaks down to G6P, which can\'t become glucose), but **lactate rises** (the G6P goes down glycolysis). Fasting **ketones are relatively low**, because high malonyl-CoA from all the acetyl-CoA inhibits fatty acid oxidation.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pompe-cori',
      title: 'Type II (Pompe) and Type III (Cori)',
      nodes: [
        {
          type: 'p',
          text: '**Pompe (II)** is a **lysosomal** disease. Lysosomes normally take up and digest a small amount of glycogen with **acid maltase**. That route doesn\'t supply blood glucose, so its loss causes **no hypoglycemia**. Instead, glycogen gradually fills the lysosomes, and in cells packed with glycogen (heart, skeletal muscle) the swollen lysosomes destroy the cell. The lecture calls it "the worst" GSD.',
        },
        {
          type: 'table',
          title: 'Pompe forms depend on residual enzyme activity',
          head: ['Form', 'Features', 'Outcome'],
          rows: [
            ['**Infantile (classic)**', 'Normal at birth → **hypotonia ("floppy baby")**, feeding difficulty, **massive cardiomegaly**, **macroglossia**, hepatomegaly', 'Death from **heart failure** before 1–2 years without treatment'],
            ['**Juvenile**', 'Skeletal muscle predominant: **delayed motor milestones**, swallowing difficulty, weakness, **respiratory muscle** failure', 'Death before ~30'],
            ['**Adult**', 'Slowly progressive **limb-girdle myopathy**, respiratory involvement, GI/GU issues (incontinence)', 'May need ventilation and a walking aid'],
          ],
        },
        {
          type: 'list',
          items: [
            'Incidence ~1 in 40,000 (US).',
            '**Enzyme replacement therapy** (recombinant acid α-glucosidase) works **well on the heart**, less well on skeletal muscle.',
            { text: 'ECG in infantile Pompe: **short PR** and **very large QRS** voltages.', beyondLecture: true },
          ],
        },
        {
          type: 'p',
          text: '**Cori (III)** lacks **debranching enzyme**. Phosphorylase can still remove glucose from the outer chains, and **gluconeogenesis is intact**, so hypoglycemia is **milder** than von Gierke and **lactate is normal**. Glycogen accumulates with **short outer branches** (limit dextrin-like, "dextrinosis").',
        },
        {
          type: 'list',
          items: [
            '**Four subtypes**; **IIIa** (liver + muscle) is ~**85%**; IIIb is liver only.',
            '**Fasting hypoglycemia (mild)**, **hepatomegaly**, hypotonic/weak muscles; **hypertrophic cardiomyopathy** develops in most IIIa patients during childhood.',
            '**No lactic acidosis.** Treatment: no specific therapy; **cornstarch at night** (and a high-protein diet to supply gluconeogenesis; beyond lecture).',
          ],
        },
        { type: 'callout', variant: 'note', title: '"Majority asymptomatic"?', text: 'The slide says most Cori patients are asymptomatic. Most actually come to attention in **infancy or childhood** with hepatomegaly, hypoglycemia and growth delay. What is true is that the liver findings are **milder than von Gierke** and often **improve after puberty**, while muscle and heart disease can progress in adulthood.', beyondLecture: true },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Von Gierke vs Cori: the lactate tells you',
          text: 'Both: fasting hypoglycemia + hepatomegaly in an infant. **Von Gierke:** severe, **↑ lactate, ↑ uric acid, ↑ TG**, normal glycogen structure, kidneys enlarged. **Cori:** milder, **normal lactate**, ↑ transaminases and **↑ CK** (IIIa muscle), **abnormal short-branched glycogen**. The difference is gluconeogenesis: **intact in Cori, blocked in von Gierke**.',
        },
      ],
    },
    {
      id: 'andersen-mcardle',
      title: 'Type IV (Andersen) and Type V (McArdle)',
      nodes: [
        {
          type: 'p',
          text: '**Andersen (IV)** lacks **branching enzyme**, so glycogen synthase builds **long, nearly unbranched chains** that resemble plant amylopectin. These are **poorly soluble** and precipitate, and the body mounts a **foreign-body (immune) response** → progressive **fibrosis/cirrhosis** of the liver (and muscle damage).',
        },
        {
          type: 'list',
          items: [
            'Rare: ~1 in 700,000 (~3% of GSDs); 5 forms of varying severity.',
            '**Hepatomegaly → progressive cirrhosis**, hypotonia, muscle atrophy.',
            'Treatment: **liver transplant**.',
          ],
        },
        {
          type: 'p',
          text: '**McArdle (V)** lacks **muscle glycogen phosphorylase**. At the start of intense exercise, muscle depends on its own glycogen (blood glucose and fatty acid delivery take minutes to rise). Without it, ATP falls → **cramps, pain, weakness**, and muscle breakdown (**rhabdomyolysis**).',
        },
        {
          type: 'list',
          items: [
            '**Myoglobinuria** → **burgundy/dark urine** after exercise; can cause **acute kidney injury**.',
            '**"Second wind":** after ~10 minutes, increased blood flow brings **liver-derived glucose and fatty acids**, and symptoms ease.',
            '**Diagnostic hallmark:** **no rise in blood lactate** after exercise (no glycogen → no glycolytic flux).',
            '**No liver issues or hypoglycemia** (liver isozyme intact).',
            'Treatment: monitor and moderate exercise.',
            { text: 'Forearm ischemic exercise test: **flat lactate** with a **normal or exaggerated ammonia** rise (rules out effort problems). Serum **CK is elevated** even at rest.', beyondLecture: true },
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'CK is a serum finding, not a urine one',
          text: 'Slide 24 says muscle damage "results in spilled myoglobin and creatine kinase in urine." **Myoglobin** is the pigment that reaches the urine (dark urine, heme-positive dipstick with **no RBCs**). **Creatine kinase** is measured in **serum**, where it rises markedly; it isn\'t a urine test.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Glucokinase deficiency (MODY2) produces mild fasting hyperglycemia mainly because:',
      choices: [
        { text: 'β cells are destroyed by autoantibodies', why: 'That is type 1 diabetes; MODY2 has no autoimmunity.' },
        { text: 'The β-cell glucose threshold for insulin release is raised and hepatic glucose uptake falls', why: 'Correct. The glucose sensor is less sensitive, so the set point rises.' },
        { text: 'Peripheral insulin resistance from obesity', why: 'That describes type 2 diabetes.' },
        { text: 'Glucose-6-phosphatase is overactive', why: 'Not the defect in MODY2.' },
        { text: 'Insulin cannot bind its receptor', why: 'Receptor defects cause severe insulin resistance syndromes.' },
      ],
      answer: 1,
      explanation: 'Less glucokinase → the β cell needs more glucose to make enough ATP to close K_ATP; the liver also traps less glucose. Fasting glucose settles at ~100–145 mg/dL.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why does pyruvate kinase deficiency cause hemolysis?',
      choices: [
        { text: 'RBCs can\'t make NADPH to protect against oxidants', why: 'That is G6PD deficiency.' },
        { text: 'RBCs depend on glycolysis for ATP; low ATP makes them rigid and they are removed in the spleen', why: 'Correct. Extravascular hemolysis with splenomegaly.' },
        { text: 'Complement lyses RBCs in the vessels', why: 'That is PNH (intravascular); PK deficiency is Coombs-negative extravascular.' },
        { text: 'Antibodies coat the RBCs', why: 'Coombs test is negative.' },
        { text: 'Spectrin is defective', why: 'That is hereditary spherocytosis.' },
      ],
      answer: 1,
      explanation: 'No mitochondria → glycolysis only → **↓ ATP** → ion pumps fail → **rigid RBCs** → **splenic destruction**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which enzyme is deficient in essential fructosuria?',
      choices: [
        { text: 'Aldolase B', why: 'That is hereditary fructose intolerance (severe).' },
        { text: 'Fructokinase', why: 'Correct. Benign; fructose spills into urine.' },
        { text: 'Galactokinase', why: 'Causes galactosemia/cataracts.' },
        { text: 'Aldose reductase', why: 'Converts glucose → sorbitol and galactose → galactitol.' },
        { text: 'Triose kinase', why: 'Phosphorylates glyceraldehyde downstream; not a classic disease.' },
      ],
      answer: 1,
      explanation: '**Fructokinase (KHK)** deficiency: fructose isn\'t trapped in the liver; extrahepatic **hexokinase** handles some. **Benign**, urine reducing substances positive.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In hereditary fructose intolerance, hypoglycemia after a fructose meal results mainly from:',
      choices: [
        { text: 'Excess insulin secretion', why: 'Insulin isn\'t the cause; hepatic glucose output fails.' },
        { text: 'Phosphate trapping as fructose-1-P, depleting Pi and ATP and stalling glycogenolysis and gluconeogenesis', why: 'Correct.' },
        { text: 'Fructose competing with glucose for GLUT2', why: 'Not the mechanism.' },
        { text: 'Loss of fructokinase', why: 'Fructokinase is intact; that is why F1P forms so fast.' },
        { text: 'Galactitol accumulation', why: 'Galactitol relates to galactose metabolism.' },
      ],
      answer: 1,
      explanation: '**Aldolase B** loss → **F1P** builds up and **traps phosphate**. Phosphorylase needs **Pi**; gluconeogenesis needs **ATP**. Both glucose sources fail.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which dietary substances must a patient with hereditary fructose intolerance avoid?',
      choices: [
        { text: 'Lactose and galactose', why: 'Those are restricted in galactosemia.' },
        { text: 'Fructose, sucrose and sorbitol', why: 'Correct. Sucrose = glucose + fructose; sorbitol → fructose via sorbitol dehydrogenase.' },
        { text: 'Starch only', why: 'Starch is glucose polymers and is safe.' },
        { text: 'Branched-chain amino acids', why: 'Restricted in maple syrup urine disease.' },
        { text: 'Phenylalanine', why: 'Restricted in PKU.' },
      ],
      answer: 1,
      explanation: 'Every source of fructose: **fruit, honey, sucrose (table sugar), sorbitol** (also in some medications).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'An infant with galactokinase deficiency is most likely to present with:',
      choices: [
        { text: 'Liver failure and E. coli sepsis', why: 'That is classic galactosemia (GALT).' },
        { text: 'Infantile cataracts with an otherwise mild course', why: 'Correct. Galactitol accumulates in the lens.' },
        { text: 'Hemolytic anemia', why: 'Not a feature.' },
        { text: 'Massive hepatomegaly with lactic acidosis', why: 'Suggests von Gierke.' },
        { text: 'Exercise intolerance', why: 'A muscle GSD feature.' },
      ],
      answer: 1,
      explanation: 'No phosphate trap (galactose is never phosphorylated), so the main problem is **galactitol → osmotic cataracts**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which enzyme converts galactose to galactitol in the lens?',
      choices: [
        { text: 'Aldolase B', why: 'Aldolase splits fructose phosphates; the slide\'s "aldolase reductase" is a typo.' },
        { text: 'Aldose reductase', why: 'Correct. NADPH-dependent reduction of aldose sugars to polyols.' },
        { text: 'Sorbitol dehydrogenase', why: 'Oxidizes sorbitol to fructose; the lens has little of it.' },
        { text: 'Galactokinase', why: 'Phosphorylates galactose.' },
        { text: 'GALT', why: 'Converts Gal-1-P + UDP-glucose.' },
      ],
      answer: 1,
      explanation: '**Aldose reductase** (polyol pathway) makes **galactitol** (from galactose) and **sorbitol** (from glucose), both osmotically active in the lens.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Von Gierke disease causes hyperuricemia mainly because excess glucose-6-phosphate:',
      choices: [
        { text: 'Inhibits xanthine oxidase', why: 'That would lower uric acid.' },
        { text: 'Is diverted into the pentose phosphate pathway, raising ribose-5-P and purine turnover', why: 'Correct (per lecture). Lactate also competes with urate for renal excretion.' },
        { text: 'Is converted directly to uric acid', why: 'G6P is not a purine.' },
        { text: 'Damages the kidney glomerulus', why: 'Not the primary mechanism.' },
        { text: 'Raises insulin', why: 'Insulin isn\'t the link.' },
      ],
      answer: 1,
      explanation: 'Trapped G6P → **PPP → R5P → purines → uric acid**. Lactic acidemia also **reduces renal urate excretion**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Why does Pompe disease NOT cause hypoglycemia?',
      choices: [
        { text: 'The defect is in muscle phosphorylase', why: 'That is McArdle.' },
        { text: 'The missing enzyme is lysosomal; cytosolic glycogen metabolism and G6Pase are intact', why: 'Correct.' },
        { text: 'Pompe patients have hyperinsulinism', why: 'No.' },
        { text: 'The liver is not affected at all', why: 'All lysosome-containing cells are affected, but the cytosolic pathway still works.' },
        { text: 'Gluconeogenesis is overactive', why: 'Not the reason.' },
      ],
      answer: 1,
      explanation: '**Acid maltase** works in **lysosomes**, a minor route that does not supply blood glucose. Normal cytosolic glycogenolysis and G6Pase keep glucose normal.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Glycogen with abnormally SHORT outer branches is characteristic of a deficiency of:',
      choices: [
        { text: 'Branching enzyme', why: 'Branching deficiency gives LONG unbranched chains (Andersen).' },
        { text: 'Debranching enzyme', why: 'Correct. Cori: phosphorylase trims to stubs that can\'t be removed.' },
        { text: 'Glycogen synthase', why: 'Little glycogen is made.' },
        { text: 'Glucose-6-phosphatase', why: 'Glycogen structure is normal in von Gierke.' },
        { text: 'Acid maltase', why: 'Normal-structure glycogen accumulates in lysosomes.' },
      ],
      answer: 1,
      explanation: '**Cori (III)**: limit dextrin-like glycogen with **short outer branches**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Why does Andersen disease (branching enzyme deficiency) lead to cirrhosis?',
      choices: [
        { text: 'Hypoglycemic injury to hepatocytes', why: 'Hypoglycemia is not the driver.' },
        { text: 'Poorly soluble long unbranched glycogen provokes a foreign-body/immune reaction and fibrosis', why: 'Correct.' },
        { text: 'Uric acid deposits in the liver', why: 'Not a feature.' },
        { text: 'Iron overload', why: 'That is hemochromatosis.' },
        { text: 'Lysosomal rupture', why: 'That is Pompe\'s mechanism in muscle.' },
      ],
      answer: 1,
      explanation: 'Unbranched chains are **insoluble**; the abnormal polysaccharide is treated as foreign → **progressive fibrosis/cirrhosis**. Treatment: **liver transplant**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which finding is the diagnostic characteristic of McArdle disease?',
      choices: [
        { text: 'Fasting hypoglycemia', why: 'The liver isozyme is normal.' },
        { text: 'Failure of blood lactate to rise after exercise', why: 'Correct. No glycogen breakdown → no glycolytic lactate.' },
        { text: 'Positive Coombs test', why: 'Unrelated.' },
        { text: 'Hyperuricemia with hepatomegaly', why: 'Von Gierke.' },
        { text: 'Cardiomegaly in infancy', why: 'Pompe.' },
      ],
      answer: 1,
      explanation: '**Myophosphorylase** deficiency → **flat lactate** curve with exercise, plus cramps, myoglobinuria and second wind.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-month-old girl is brought in for lethargy and a seizure 5 hours after her last feed. She has a doll-like face, a protuberant abdomen, thin extremities and a liver edge 6 cm below the costal margin; both kidneys are palpable. Glucose is 28 mg/dL; lactate, uric acid and triglycerides are elevated. Glucagon given at the time of hypoglycemia does not raise her glucose. Which enzyme is deficient?',
      choices: [
        { text: 'Debranching enzyme', why: 'Cori: milder hypoglycemia, normal lactate, no renomegaly.' },
        { text: 'Glucose-6-phosphatase', why: 'Correct. Von Gierke (Ia).' },
        { text: 'Lysosomal acid maltase', why: 'Pompe: no hypoglycemia; cardiomegaly and hypotonia.' },
        { text: 'Muscle glycogen phosphorylase', why: 'McArdle: adolescent with exercise cramps.' },
        { text: 'Aldolase B', why: 'HFI: symptoms after fruit or sucrose; no renomegaly or hyperlipidemia.' },
      ],
      answer: 1,
      explanation: 'Severe fasting hypoglycemia + **lactic acidosis, hyperuricemia, hyperlipidemia** + **hepatomegaly and renomegaly**, with **no glucagon response** = **von Gierke**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'The infant in the previous case is started on frequent feedings. Which additional dietary instruction is most appropriate?',
      choices: [
        { text: 'Increase fruit juice to supply quick glucose', why: 'Fructose enters glycolysis and can\'t exit as glucose; it worsens lactate and glycogen storage.' },
        { text: 'Give uncooked cornstarch and avoid sucrose, lactose, fructose and galactose', why: 'Correct.' },
        { text: 'High-fat ketogenic diet', why: 'Does not prevent hypoglycemia and worsens hyperlipidemia.' },
        { text: 'Restrict all carbohydrates', why: 'She needs a steady glucose supply.' },
        { text: 'Enzyme replacement therapy', why: 'ERT is used for Pompe, not von Gierke.' },
      ],
      answer: 1,
      explanation: '**Cornstarch** releases glucose slowly. Other sugars feed into G6P, which can\'t become glucose, so they only add **glycogen, lactate, lipids and urate**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 5-month-old boy has progressive weakness, poor feeding and difficulty breathing. He is hypotonic with a large tongue. Chest x-ray shows massive cardiomegaly. Blood glucose is normal. Which enzyme is deficient?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Would cause hypoglycemia and hepatomegaly, not cardiomegaly.' },
        { text: 'Lysosomal α-1,4-glucosidase (acid maltase)', why: 'Correct. Infantile Pompe.' },
        { text: 'Branching enzyme', why: 'Andersen: cirrhosis.' },
        { text: 'Muscle phosphorylase', why: 'McArdle presents later with exercise cramps.' },
        { text: 'Pyruvate kinase', why: 'Hemolytic anemia.' },
      ],
      answer: 1,
      explanation: '**Pompe (infantile):** hypotonia, **cardiomegaly**, **macroglossia**, **normal glucose**. Treat with **enzyme replacement**; without it, death from heart failure in the first year or two.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 2-week-old girl has vomited after every feed since birth and is now jaundiced and lethargic, with hepatomegaly. Labs show hypoglycemia, elevated transaminases and hyperbilirubinemia. Urine is positive for reducing substances but negative on the glucose dipstick. Blood culture grows Escherichia coli. Which enzyme is deficient?',
      choices: [
        { text: 'Galactokinase', why: 'Causes cataracts only; no liver failure or sepsis.' },
        { text: 'Galactose-1-phosphate uridyltransferase', why: 'Correct. Classic galactosemia.' },
        { text: 'Aldolase B', why: 'HFI appears when fructose is introduced (weaning), not at 2 weeks on milk.' },
        { text: 'Fructokinase', why: 'Benign fructosuria.' },
        { text: 'Glucose-6-phosphatase', why: 'No reducing substance in urine; E. coli sepsis is not typical.' },
      ],
      answer: 1,
      explanation: 'Symptoms after **milk** + liver failure + **non-glucose reducing substance** + **E. coli sepsis** = **classic galactosemia (GALT)**. Stop all **galactose and lactose** immediately.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'An 8-month-old boy has vomiting, irritability and poor weight gain that began when his parents introduced fruit juice and pureed fruit. He has hepatomegaly; labs show hypoglycemia, elevated liver enzymes and metabolic acidosis. Which accumulating metabolite best explains his hypoglycemia?',
      choices: [
        { text: 'Galactose-1-phosphate', why: 'Galactosemia presents with milk, in the first weeks.' },
        { text: 'Fructose-1-phosphate', why: 'Correct. HFI: F1P traps phosphate, depleting Pi and ATP.' },
        { text: 'Glucose-6-phosphate', why: 'Von Gierke presents earlier with fasting (not meal-triggered) hypoglycemia.' },
        { text: 'Sorbitol', why: 'Sorbitol causes osmotic damage in lens and nerves, not hypoglycemia.' },
        { text: 'Free fructose', why: 'Free fructose (fructosuria) is benign.' },
      ],
      answer: 1,
      explanation: '**Aldolase B** deficiency → **F1P** → Pi and ATP trapped → **glycogenolysis and gluconeogenesis fail** right after a fructose meal.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 3-year-old boy has fatigue, pallor and jaundice. Exam: pallor, scleral icterus, mild splenomegaly. Hb 8.2 g/dL, reticulocytes 15%, indirect bilirubin 4.5 mg/dL, Coombs negative. The smear shows echinocytes but no Heinz bodies or bite cells. His parents are unaffected first cousins. Which enzyme is most likely deficient?',
      choices: [
        { text: 'G6PD', why: 'Episodic, oxidant-triggered, X-linked, with Heinz bodies and bite cells.' },
        { text: 'Pyruvate kinase', why: 'Correct. Chronic Coombs-negative extravascular hemolysis; AR (consanguinity fits).' },
        { text: 'Spectrin', why: 'Spherocytosis: spherocytes, AD, not an enzyme.' },
        { text: 'Hexokinase', why: 'Rare; PK deficiency is the most common glycolytic hemolytic anemia.' },
        { text: 'Glucose-6-phosphatase', why: 'Liver enzyme; von Gierke doesn\'t cause hemolysis.' },
      ],
      answer: 1,
      explanation: '**PK deficiency**: chronic hemolysis, **splenomegaly**, Coombs-negative, **burr cells/echinocytes**, **autosomal recessive** (consanguinity is the inheritance clue).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'An 18-year-old wrestler has cramping and pain within minutes of drills, easing if he keeps going at a lower intensity. After a hard practice his urine is dark brown; dipstick is heme-positive with no RBCs on microscopy. Serum CK is 9,000 U/L. Blood glucose is normal. Which test result would best support the diagnosis?',
      choices: [
        { text: 'Hypoglycemia after a 12-hour fast', why: 'The liver is unaffected in McArdle; fasting glucose is normal.' },
        { text: 'No rise in venous lactate after forearm exercise, with a normal ammonia rise', why: 'Correct. Classic for McArdle (muscle phosphorylase deficiency).' },
        { text: 'Elevated urine galactitol', why: 'Galactosemia.' },
        { text: 'Positive direct Coombs test', why: 'Autoimmune hemolysis; the heme-positive urine here is myoglobin.' },
        { text: 'Short outer branches on liver biopsy', why: 'Cori disease.' },
      ],
      answer: 1,
      explanation: '**McArdle:** muscle can\'t break down glycogen → **no lactate** from glycolysis; ammonia still rises (effort was adequate). Heme-positive urine without RBCs = **myoglobinuria**; risk of **AKI**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 2-year-old has hepatomegaly and fasting glucose of 55 mg/dL after 8 hours, with normal lactate and uric acid. Transaminases and serum CK are elevated, and he has mild hypotonia. An echocardiogram shows ventricular hypertrophy. Which enzyme is deficient?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Would cause lactic acidosis and hyperuricemia.' },
        { text: 'Glycogen debranching enzyme', why: 'Correct. Cori IIIa: liver + muscle + heart, normal lactate.' },
        { text: 'Liver glycogen phosphorylase', why: 'Hers disease: liver only; no myopathy or cardiomyopathy.' },
        { text: 'Lysosomal acid maltase', why: 'Pompe: no hypoglycemia.' },
        { text: 'Branching enzyme', why: 'Andersen: cirrhosis; hypoglycemia is late.' },
      ],
      answer: 1,
      explanation: 'Milder hypoglycemia with **normal lactate** (gluconeogenesis intact) + **muscle (↑CK, hypotonia)** + **hypertrophic cardiomyopathy** = **Cori IIIa**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 26-year-old woman at 24 weeks\' gestation has a fasting glucose of 118 mg/dL and an HbA1c of 6.1%. She is asymptomatic. Her mother and maternal grandfather have had "mild diabetes" since their twenties that never needed insulin. Autoantibodies are negative and C-peptide is normal. Which is the most likely underlying defect?',
      choices: [
        { text: 'Autoimmune destruction of β cells', why: 'Antibodies are negative, and the family pattern is dominant.' },
        { text: 'Heterozygous loss-of-function mutation in glucokinase', why: 'Correct. MODY2: mild stable hyperglycemia, AD, often mistaken for gestational diabetes.' },
        { text: 'Mitochondrial DNA mutation', why: 'Maternal-only inheritance with deafness; here a male (grandfather) passed it on.' },
        { text: 'Glucose-6-phosphatase deficiency', why: 'Causes hypoglycemia, not hyperglycemia.' },
        { text: 'Insulin receptor mutation', why: 'Causes severe insulin resistance with very high insulin and acanthosis.' },
      ],
      answer: 1,
      explanation: 'Mild, stable fasting hyperglycemia with **AD inheritance** across three generations = **MODY2 (GCK)**. The lecture notes it is often mistaken for **gestational diabetes**.',
      omm: false,
    },
  ],
}
