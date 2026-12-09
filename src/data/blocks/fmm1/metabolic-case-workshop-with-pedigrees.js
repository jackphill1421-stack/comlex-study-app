// Source: FMM1/Biochemistry.zip › Metabolic Case Workshop with pedigrees.pptx — Amanda Parker (19 slides; cases with blank pedigree slides)
// Pedigrees are drawn here from the case text. Content marked beyondLecture is board-standard material not on the slides.

// ---- pedigree drawing helpers (standard symbols) ----
function sym(id, kind, x, y, o = {}) {
  const fill = o.aff ? 'var(--ink)' : 'var(--paper)'
  let s = kind === 'm'
    ? `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
    : `<circle cx="${x}" cy="${y}" r="14" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
  if (o.car) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ink)"/>`
  if (o.q) s += `<text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:var(--muted);font-size:12px;font-weight:700">?</text>`
  if (o.dec) s += `<line x1="${x - 20}" y1="${y + 20}" x2="${x + 20}" y2="${y - 20}" stroke="var(--ink)" stroke-width="1.5"/>`
  if (o.pro) s += `<line x1="${x - 38}" y1="${y + 30}" x2="${x - 19}" y2="${y + 13}" stroke="var(--c1)" stroke-width="2" marker-end="url(#${id}-a)"/>`
  if (o.label) s += `<text x="${x}" y="${y + 30}" text-anchor="middle" style="fill:var(--muted);font-size:10.5px">${o.label}</text>`
  return s
}
const mate = (x1, x2, y, dbl) =>
  dbl
    ? `<line x1="${x1 + 14}" y1="${y - 2.5}" x2="${x2 - 14}" y2="${y - 2.5}" stroke="var(--ink)" stroke-width="1.3"/><line x1="${x1 + 14}" y1="${y + 2.5}" x2="${x2 - 14}" y2="${y + 2.5}" stroke="var(--ink)" stroke-width="1.3"/>`
    : `<line x1="${x1 + 14}" y1="${y}" x2="${x2 - 14}" y2="${y}" stroke="var(--ink)" stroke-width="1.3"/>`
function kids(px, py, sy, xs, cy) {
  let s = `<line x1="${px}" y1="${py}" x2="${px}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  s += `<line x1="${Math.min(px, ...xs)}" y1="${sy}" x2="${Math.max(px, ...xs)}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  for (const x of xs) s += `<line x1="${x}" y1="${sy}" x2="${x}" y2="${cy - 14}" stroke="var(--ink)" stroke-width="1.3"/>`
  return s
}
const gen = (y, n) => `<text x="22" y="${y + 4}" style="fill:var(--muted);font-size:12px;font-weight:700">${n}</text>`
const legend = (x) => `
<text x="${x}" y="40" style="fill:var(--ink);font-size:11.5px;font-weight:700">Key</text>
<rect x="${x}" y="50" width="14" height="14" fill="var(--ink)"/><text x="${x + 22}" y="61" style="fill:var(--muted);font-size:11px">affected</text>
<circle cx="${x + 7}" cy="80" r="7" fill="var(--paper)" stroke="var(--ink)"/><circle cx="${x + 7}" cy="80" r="2.5" fill="var(--ink)"/><text x="${x + 22}" y="84" style="fill:var(--muted);font-size:11px">carrier (inferred)</text>
<line x1="${x}" y1="108" x2="${x + 14}" y2="94" stroke="var(--ink)"/><text x="${x + 22}" y="106" style="fill:var(--muted);font-size:11px">deceased</text>
<line x1="${x}" y1="126" x2="${x + 14}" y2="116" stroke="var(--c1)" stroke-width="2"/><text x="${x + 22}" y="126" style="fill:var(--muted);font-size:11px">proband</text>
<line x1="${x}" y1="141" x2="${x + 14}" y2="141" stroke="var(--ink)"/><line x1="${x}" y1="146" x2="${x + 14}" y2="146" stroke="var(--ink)"/><text x="${x + 22}" y="147" style="fill:var(--muted);font-size:11px">consanguinity</text>`
const head = (id, title, aria) => `
<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">
<defs><marker id="${id}-a" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--c1)"/></marker></defs>
<text x="300" y="18" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">${title}</text>`

const ped1 = head('p1', 'Case 1: essential fructosuria (as described)', 'Pedigree: paternal grandparents unaffected; father and paternal aunt affected; mother unaffected but must be a carrier; proband daughter affected; two siblings unaffected') +
  gen(60, 'I') + gen(140, 'II') + gen(220, 'III') +
  sym('p1', 'm', 230, 60, { car: true }) + sym('p1', 'f', 310, 60, { car: true }) + mate(230, 310, 60) +
  kids(270, 60, 100, [190, 300], 140) +
  sym('p1', 'f', 190, 140, { aff: true, label: 'aunt' }) + sym('p1', 'm', 300, 140, { aff: true, label: 'father' }) + sym('p1', 'f', 400, 140, { car: true, label: 'mother' }) + mate(300, 400, 140) +
  kids(350, 140, 182, [280, 350, 420], 220) +
  sym('p1', 'm', 280, 220) + sym('p1', 'f', 350, 220, { aff: true, pro: true }) + sym('p1', 'f', 420, 220) +
  legend(540) +
  `<text x="540" y="182" style="fill:var(--muted);font-size:10.5px">AR + vertical pattern →</text><text x="540" y="196" style="fill:var(--muted);font-size:10.5px">mother must be a carrier</text><text x="540" y="210" style="fill:var(--muted);font-size:10.5px">(pseudodominance)</text></svg>`

const ped2 = head('p2', 'Case 2: von Gierke disease (autosomal recessive)', 'Pedigree: maternal grandparents; mother and her sibling are carriers; the sibling\'s child died in infancy, affected; mother and father are second cousins (double line), both carriers; proband daughter affected; younger sibling healthy') +
  gen(50, 'I') + gen(130, 'II') + gen(215, 'III') +
  sym('p2', 'm', 200, 50) + sym('p2', 'f', 280, 50) + mate(200, 280, 50) +
  kids(240, 50, 92, [160, 330], 130) +
  sym('p2', 'm', 80, 130, { car: true }) + sym('p2', 'f', 160, 130, { car: true }) + mate(80, 160, 130) +
  sym('p2', 'f', 330, 130, { car: true, label: 'mother' }) + sym('p2', 'm', 430, 130, { car: true, label: 'father' }) + mate(330, 430, 130, true) +
  `<text x="380" y="118" text-anchor="middle" style="fill:var(--muted);font-size:10px">2nd cousins</text>` +
  kids(120, 130, 175, [120], 215) +
  sym('p2', 'm', 120, 215, { aff: true, dec: true, label: 'cousin' }) +
  kids(380, 130, 175, [350, 420], 215) +
  sym('p2', 'f', 350, 215, { aff: true, pro: true }) + sym('p2', 'm', 420, 215, { label: 'healthy' }) +
  legend(540) + `</svg>`

const ped3 = head('p3', 'Case 3: G6PD deficiency (X-linked recessive)', 'Pedigree: maternal grandmother carrier; maternal uncle affected; mother carrier; father unaffected; proband man affected; younger brother affected') +
  gen(50, 'I') + gen(130, 'II') + gen(215, 'III') +
  sym('p3', 'm', 200, 50) + sym('p3', 'f', 280, 50, { car: true }) + mate(200, 280, 50) +
  kids(240, 50, 92, [160, 330], 130) +
  sym('p3', 'm', 160, 130, { aff: true, label: 'uncle' }) +
  sym('p3', 'f', 330, 130, { car: true, label: 'mother' }) + sym('p3', 'm', 430, 130, { label: 'father' }) + mate(330, 430, 130) +
  kids(380, 130, 175, [350, 420], 215) +
  sym('p3', 'm', 350, 215, { aff: true, pro: true, label: '48 y' }) + sym('p3', 'm', 420, 215, { aff: true, label: 'brother' }) +
  legend(540) +
  `<text x="540" y="182" style="fill:var(--muted);font-size:10.5px">Affected males linked</text><text x="540" y="196" style="fill:var(--muted);font-size:10.5px">through carrier females;</text><text x="540" y="210" style="fill:var(--muted);font-size:10.5px">no male-to-male passing</text></svg>`

const ped4 = head('p4', 'Case 4: MCAD deficiency (autosomal recessive)', 'Pedigree: paternal grandparents carriers; father carrier; father\'s younger brother died in infancy, affected; mother carrier; two older siblings healthy; proband daughter affected') +
  gen(50, 'I') + gen(130, 'II') + gen(215, 'III') +
  sym('p4', 'm', 200, 50, { car: true }) + sym('p4', 'f', 280, 50, { car: true }) + mate(200, 280, 50) +
  kids(240, 50, 92, [160, 330], 130) +
  sym('p4', 'm', 160, 130, { aff: true, dec: true, label: 'uncle' }) +
  sym('p4', 'm', 330, 130, { car: true, label: 'father' }) + sym('p4', 'f', 430, 130, { car: true, label: 'mother' }) + mate(330, 430, 130) +
  kids(380, 130, 175, [300, 360, 430], 215) +
  sym('p4', 'm', 300, 215) + sym('p4', 'f', 360, 215) + sym('p4', 'f', 430, 215, { aff: true, pro: true }) +
  legend(540) +
  `<text x="540" y="182" style="fill:var(--muted);font-size:10.5px">Each child of two</text><text x="540" y="196" style="fill:var(--muted);font-size:10.5px">carriers: ¼ affected,</text><text x="540" y="210" style="fill:var(--muted);font-size:10.5px">½ carriers, ¼ unaffected</text></svg>`

export default {
  summary: [
    '**Case 1 — essential fructosuria:** healthy woman with **fructose in urine (+3)** and slightly high blood fructose, **normal glucose/A1c**; father had "sugar in his urine" with normal blood glucose. **Fructokinase** deficiency, **autosomal recessive**, **benign**: no treatment needed.',
    '**Case 2 — von Gierke disease (GSD Ia):** 2-year-old with **fasting hypoglycemia seizures, hepatomegaly, lactic acidosis (high anion gap), hypertriglyceridemia, hyperuricemia, low ketones**; consanguineous parents; affected cousin. **Glucose-6-phosphatase**, **AR**. Frequent feeds, **uncooked cornstarch**, **avoid fructose, sucrose, galactose/lactose**.',
    '**Case 3 — G6PD deficiency:** 48-year-old man with acute **Coombs-negative hemolysis** (↓Hb, ↑retics, ↑indirect bilirubin, ↑LDH, ↓haptoglobin) days after **TMP-SMX**; prior episode; affected **maternal uncle** and brother. **X-linked recessive**. Triggers: sulfa drugs, infection, possibly **fava beans**.',
    '**Case 4 — MCAD deficiency:** 6-month-old with symptoms when feeds are delayed: **hypoglycemia, metabolic acidosis, negative urine ketones, dicarboxylic aciduria, high free fatty acids**, mildly ↑ AST/ALT and ammonia. **AR**; precipitated by **fasting**. Avoid fasting and **medium-chain fats** (coconut, palm kernel oil).',
    '**Rapid-fire:** brain fuel 1 h after a mixed meal = **glucose**; floppy infant + cardiomegaly = **Pompe → lysosome**; insulin raises PFK-1 activity by **activating PFK-2 (dephosphorylation) → ↑ fructose-2,6-bisphosphate**.',
  ],
  sections: [
    {
      id: 'pedigree-basics',
      title: 'Reading and drawing pedigrees',
      nodes: [
        {
          type: 'p',
          text: 'Each workshop case asks for the inheritance pattern and a pedigree. Draw the **proband** (arrow), then parents, siblings and the relatives mentioned in the history, using standard symbols: **squares** = males, **circles** = females, **filled** = affected, a **dot** = carrier (inferred), a **slash** = deceased, a **double line** between partners = **consanguinity**. Then decide the pattern from who is affected and how they are connected.',
        },
        {
          type: 'table',
          title: 'Pattern clues',
          head: ['Pattern', 'Clues in the history', 'Examples from this course'],
          rows: [
            ['**Autosomal recessive**', 'Affected child of **unaffected parents**; **consanguinity**; affected **siblings or cousins** rather than parents; both sexes', 'Von Gierke, MCAD, galactosemia, HFI, essential fructosuria, most LSDs, CF'],
            ['**X-linked recessive**', '**Mostly males**; affected males connected **through unaffected (carrier) females** (maternal uncle, maternal grandfather); **no male-to-male transmission**', 'G6PD deficiency, Fabry, Hunter, X-ALD, PDH E1α'],
            ['**Autosomal dominant**', '**Every generation**; both sexes; **male-to-male** transmission; ~50% of offspring', 'MODY2 (GCK), GLUT1 deficiency (often de novo), OI, Marfan'],
            ['**Mitochondrial**', 'Passed from **mothers to all children**, never from fathers; variable severity (heteroplasmy)', 'MELAS, MERRF, some Leigh syndrome'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Recurrence risks to know',
          items: [
            '**AR**, two carrier parents: each child **¼ affected, ½ carrier, ¼ unaffected**. An **unaffected** sibling of an affected child has a **⅔** chance of being a carrier.',
            '**XLR**, carrier mother × unaffected father: **½ of sons affected**, **½ of daughters carriers**. An affected father passes the allele to **all daughters** (carriers) and **no sons**.',
            '**AD**: each child of an affected parent has a **½** risk.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'case1',
      title: 'Case 1: fructose in the urine',
      nodes: [
        {
          type: 'p',
          text: 'A **28-year-old woman** at a routine physical feels well. For 6 months she has eaten **4–5 servings of fresh fruit daily** (workplace wellness program). No polyuria, polydipsia, weight loss, abdominal pain, nausea or hypoglycemia. Her **father** was told at a military physical that he had "**sugar in his urine**" with **normal blood glucose** and never needed treatment; a **paternal aunt** had an abnormal urine test in pregnancy and stayed healthy. No family history of diabetes, liver disease, cataracts or infant deaths. Exam normal.',
        },
        {
          type: 'table',
          head: ['Test', 'Value', 'Reference'],
          rows: [
            ['Blood glucose', '88 mg/dL', '74–106'],
            ['HbA1c', '5.2%', '4.0–5.6%'],
            ['Blood fructose', '**8.3 μmol/L**', '7.7–8.1'],
            ['Urine fructose', '**+3**', 'negative'],
          ],
        },
        {
          type: 'table',
          title: 'Answers',
          head: ['Question', 'Answer and reasoning'],
          rows: [
            ['Diagnosis', '**Essential fructosuria**: fructose spills into urine because the liver can\'t trap it; glucose metabolism is normal (glucose, A1c), and she is asymptomatic. More fruit made it detectable.'],
            ['Enzyme', '**Fructokinase** (ketohexokinase, KHK). Unphosphorylated fructose isn\'t retained by the liver; some is slowly phosphorylated by **hexokinase** elsewhere, the rest is excreted.'],
            ['Inheritance', '**Autosomal recessive**.'],
            ['Nutrition', '**No restriction is required**: the condition is benign. (Contrast with **HFI/aldolase B**, where fructose, sucrose and sorbitol must be avoided.)'],
          ],
        },
        { type: 'svg', title: 'Pedigree', svg: ped1 },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two problems with the answer key',
          items: [
            '**"Avoid sucrose"** (speaker notes) isn\'t necessary for essential fructosuria: it is **benign** and needs no dietary treatment. Sucrose avoidance is the advice for **hereditary fructose intolerance**.',
            '**The family history looks dominant.** Father, paternal aunt and the patient are all affected across two generations. For an **AR** disorder, this requires the **mother to be a carrier** as well (pseudodominance), which is uncommon for a rare disease. On an exam, if asked to draw it, draw what the history says and mark the mother as an obligate carrier; know that vertical transmission like this normally points to AD.',
          ],
        },
      ],
    },
    {
      id: 'case2',
      title: 'Case 2: fasting seizures and a big liver',
      nodes: [
        {
          type: 'p',
          text: 'A **2-year-old girl of Ashkenazi Jewish ancestry** has **recurrent early-morning seizures before breakfast** (glucose **31 mg/dL** in the ED; improved with IV dextrose), **failure to thrive**, and irritability, lethargy and sweating when meals are delayed. Mild gross-motor delay; abdomen **progressively enlarged** despite poor growth. A **maternal cousin died in infancy** of an undiagnosed metabolic disorder with severe hypoglycemia and an enlarged liver. Parents are healthy **second cousins**; a younger sibling is healthy. Diet: **milk, cereals, fruit purees** and frequent snacks. Thin (<5th percentile), protuberant abdomen, **liver 8 cm below the costal margin**, no splenomegaly; neuro exam normal between episodes.',
        },
        {
          type: 'table',
          head: ['Test', 'Value', 'Reference'],
          rows: [
            ['Glucose', '**28 mg/dL**', '70–100'],
            ['Bicarbonate', '**14 mEq/L**', '22–28'],
            ['Anion gap', '**22 mEq/L**', '8–12'],
            ['Lactate', '**8.0 mmol/L**', '0.5–2.2'],
            ['Triglycerides', '**620 mg/dL**', '<150'],
            ['Uric acid', '**11.2 mg/dL**', '2.5–6.0'],
            ['AST / ALT', '145 / 132 U/L', '10–40 / 7–56'],
            ['Creatinine', '1.0 mg/dL', '0.2–0.8'],
            ['Ketones', '**Low**', '—'],
          ],
        },
        {
          type: 'table',
          title: 'Answers',
          head: ['Question', 'Answer and reasoning'],
          rows: [
            ['Diagnosis', '**Von Gierke disease (GSD Ia)**: glucose-6-phosphatase deficiency. The tetrad **hypoglycemia + lactic acidosis + hypertriglyceridemia + hyperuricemia** with **hepatomegaly**. Lactate is the anion-gap acid. Creatinine is up (renal glycogen, urate).'],
            ['Inheritance', '**Autosomal recessive**: unaffected **consanguineous** parents, affected **cousin**. (GSD Ia is more common in Ashkenazi Jews; beyond.)'],
            ['Nutrition', '**Frequent daytime feeds**, **uncooked cornstarch** (slow glucose release) including overnight, **avoid fructose, sucrose and galactose/lactose** (they become G6P that can\'t leave as glucose → more lactate, lipid, urate, glycogen). Her current diet of **milk and fruit purees is exactly the wrong one**.'],
          ],
        },
        { type: 'svg', title: 'Pedigree', svg: ped2 },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why ketones are low despite hypoglycemia',
          text: 'In von Gierke, the trapped G6P feeds glycolysis → abundant **acetyl-CoA → malonyl-CoA**, which **inhibits CPT I**. Fatty acids can\'t enter mitochondria well, so ketogenesis stays relatively low. (Contrast with ketotic hypoglycemia in GSD 0 and normal fasting.)',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'case3',
      title: 'Case 3: dark urine after an antibiotic',
      nodes: [
        {
          type: 'p',
          text: 'A **48-year-old African American man** has acute fatigue, dyspnea on one flight of stairs and **dark urine**, with 48 h of progressive weakness. **Five days ago** he started **trimethoprim-sulfamethoxazole** for cellulitis, which is improving. In basic training he had jaundice after treatment for an infection ("a reaction to a medication"). A **maternal uncle** had recurrent jaundice and hospitalization after an **antimalarial**; a **younger brother** has an RBC "enzyme deficiency." No sickle cell, thalassemia or autoimmune disease in the family. He recently ate lots of **meats and beans** at a cookout. **Scleral icterus, pallor, mild jaundice; spleen not enlarged.** T 38.6 °C, BP 146/92, HR 118, RR 24, SpO₂ 97%.',
        },
        {
          type: 'table',
          head: ['Test', 'Value', 'Reference'],
          rows: [
            ['Hemoglobin', '**8.4 g/dL**', '14–18'],
            ['Reticulocytes', '**8.5%**', '0.5–2.5'],
            ['Total / indirect bilirubin', '**4.5 / 3.9 mg/dL**', '0.2–1.2 / <1.0'],
            ['LDH', '**602 U/L**', '100–190'],
            ['Haptoglobin', '**<10 mg/dL**', '30–200'],
            ['Creatinine', '1.4 mg/dL', '0.6–1.3'],
            ['Direct Coombs', '**Negative**', 'Negative'],
          ],
        },
        {
          type: 'table',
          title: 'Answers',
          head: ['Question', 'Answer and reasoning'],
          rows: [
            ['Diagnosis', '**G6PD deficiency** with acute **oxidant-induced hemolysis**: anemia, reticulocytosis, **indirect hyperbilirubinemia, high LDH, absent haptoglobin** (intravascular component, dark urine from hemoglobinuria), **Coombs-negative** (not immune).'],
            ['Inheritance', '**X-linked recessive**: affected males (him, brother, **maternal uncle**) linked through his **carrier mother**.'],
            ['Trigger', '**Sulfa drug (TMP-SMX)** for the infection (the **infection itself** is also an oxidant stress), and possibly **fava beans** at the cookout.'],
          ],
        },
        { type: 'svg', title: 'Pedigree', svg: ped3 },
        {
          type: 'callout',
          variant: 'boards',
          title: 'G6PD in one breath',
          text: 'No G6PD → no **NADPH** → **glutathione** can\'t be kept reduced → H₂O₂ oxidizes hemoglobin → **Heinz bodies** (precipitated Hb) → splenic macrophages bite them out (**bite cells**) and fragile cells lyse in vessels. Triggers: **sulfonamides, primaquine/dapsone, nitrofurantoin, rasburicase, fava beans, infection**. The **A⁻ variant** (common in people of African ancestry, ~10% of men) causes self-limited episodes because young RBCs have more enzyme. **Enzyme levels can be falsely normal during an acute episode** (old cells already lysed); retest in ~3 months.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'case4',
      title: 'Case 4: a fussy baby when feeds are late',
      nodes: [
        {
          type: 'p',
          text: 'A **6-month-old girl**, exclusively formula-fed, has 2 months of **irritability, tremulousness and sweating when a feeding is delayed**, improving quickly after a bottle; frequent vomiting and spit-up; slowed growth. Term birth; newborn screen reportedly normal; development appropriate. Her **father\'s younger brother died in infancy** with recurrent hospitalizations for low blood sugar. A maternal cousin has cystic fibrosis. Weight and length at the 10th percentile; **no hepatosplenomegaly**, no dysmorphic features.',
        },
        {
          type: 'table',
          head: ['Test', 'Value', 'Reference'],
          rows: [
            ['Na / Cl', '140 / 103 mEq/L', 'normal'],
            ['Bicarbonate', '**15 mEq/L**', '22–29 (anion gap ~22)'],
            ['Glucose', '**45 mg/dL**', '74–106'],
            ['Urine glucose / ketones', 'Negative / **Negative**', 'Negative'],
            ['Urine dicarboxylic acids', '**Positive**', 'Negative'],
            ['Free fatty acids', '**Elevated**', 'Normal'],
            ['AST / ALT', '72 / 68 U/L', '10–40 / 7–56'],
            ['Ammonia', 'Mildly elevated', 'Normal'],
          ],
        },
        {
          type: 'table',
          title: 'Answers',
          head: ['Question', 'Answer and reasoning'],
          rows: [
            ['Diagnosis', '**MCAD deficiency**: **hypoketotic hypoglycemia** with **high free fatty acids** (lipolysis is working; oxidation isn\'t), **dicarboxylic aciduria** (ω-oxidation of backed-up medium chains), mild transaminase and ammonia elevation.'],
            ['Inheritance', '**Autosomal recessive**: unaffected parents; affected **paternal uncle** (so the paternal grandparents are carriers). The CF cousin is a separate AR disease and a distractor.'],
            ['Precipitant', '**Fasting** (delayed feeds), once glycogen runs low. Illness with vomiting is the classic trigger.'],
            ['Nutrition', '**Avoid fasting** (frequent feeds; overnight limits by age), **prompt glucose** when ill, a lower-fat, higher-carbohydrate diet; **avoid medium-chain fats** like **coconut and palm kernel oil** (and MCT oil); the key also says **limit dairy** (milk fat contains some medium-chain FAs).'],
          ],
        },
        { type: 'svg', title: 'Pedigree', svg: ped4 },
        {
          type: 'callout',
          variant: 'note',
          title: '"Newborn screening reportedly normal"',
          text: 'MCAD deficiency **is** on the US newborn screen (elevated **C8 octanoylcarnitine**). A normal screen makes it less likely but doesn\'t exclude it (mild variants, timing, a screen that was never actually completed). When the clinical picture fits, send a **plasma acylcarnitine profile** and **urine organic acids/acylglycines** anyway.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'rapid',
      title: 'Rapid-fire questions from the workshop',
      nodes: [
        {
          type: 'table',
          head: ['Question', 'Answer', 'Why'],
          rows: [
            ['A healthy 24-year-old, **1 hour after** pancakes with syrup, eggs and orange juice: what is the **brain\'s primary metabolite**?', '**Glucose**', 'Fed state: blood glucose is high; the brain takes it up via GLUT1/GLUT3 (insulin-independent). Ketones matter only after days of fasting.'],
            ['A **4-month-old**: lethargy, poor feeding, progressive weakness, can\'t lift his head; **profound hypotonia, absent reflexes, macroglossia, hepatomegaly**; crackles, **apical holosystolic murmur, S3**; glucose, lactate and triglycerides normal. **Where does the abnormal metabolite accumulate?**', '**Lysosomes**', '**Pompe disease** (acid α-glucosidase): glycogen in muscle and heart lysosomes → cardiomyopathy with heart failure (S3, crackles; mitral regurgitation murmur). Normal glucose separates it from cytosolic GSDs.'],
            ['A 52-year-old with T2DM starts **insulin**; hepatic glycolysis rises via PFK-1. **Mechanism?**', '**Activation of PFK-2 → ↑ fructose-2,6-bisphosphate**', 'Insulin activates **protein phosphatase 1** → dephosphorylates the bifunctional enzyme → **kinase (PFK-2) domain on** → F2,6BP ↑ → strongest allosteric activator of PFK-1. Not direct phosphorylation by the insulin receptor, not AMP, and the opposite of FBPase-2 activation or PP1 inhibition.'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which pedigree feature most strongly suggests X-linked recessive inheritance?',
      choices: [
        { text: 'An affected father with an affected son', why: 'Male-to-male transmission rules out X-linkage.' },
        { text: 'Affected males connected through unaffected females, such as a maternal uncle', why: 'Correct.' },
        { text: 'Affected children of consanguineous unaffected parents', why: 'Classic for autosomal recessive.' },
        { text: 'An affected individual in every generation, both sexes', why: 'Suggests autosomal dominant.' },
        { text: 'An affected mother whose children are all affected', why: 'Suggests mitochondrial inheritance.' },
      ],
      answer: 1,
      explanation: 'XLR: mostly males, linked through **carrier females**, **no male-to-male** transmission.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Two unaffected parents have a child with von Gierke disease. What is the chance their next child will be affected?',
      choices: [
        { text: '0%', why: 'Both parents are obligate carriers.' },
        { text: '25%', why: 'Correct. AR with two carriers.' },
        { text: '50%', why: 'That is the risk for AD or a carrier sibling.' },
        { text: '67%', why: 'That is the carrier probability for an unaffected sibling.' },
        { text: '100%', why: 'Only if both parents were affected.' },
      ],
      answer: 1,
      explanation: 'Carrier × carrier: **¼ affected**, ½ carriers, ¼ unaffected.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'What is the recommended dietary management of essential fructosuria?',
      choices: [
        { text: 'Strict avoidance of fructose, sucrose and sorbitol', why: 'That is for hereditary fructose intolerance.' },
        { text: 'No restriction; the condition is benign', why: 'Correct.' },
        { text: 'Uncooked cornstarch overnight', why: 'For von Gierke.' },
        { text: 'Galactose-free formula', why: 'For galactosemia.' },
        { text: 'Medium-chain triglyceride supplements', why: 'For long-chain FAODs.' },
      ],
      answer: 1,
      explanation: '**Fructokinase** deficiency is harmless: fructose is excreted or slowly handled by hexokinase. (The workshop key\'s "avoid sucrose" isn\'t needed.)',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why is urine glucose by dipstick negative in essential fructosuria while urine fructose is positive?',
      choices: [
        { text: 'The dipstick uses glucose oxidase, which is specific for glucose', why: 'Correct.' },
        { text: 'Fructose converts to glucose in the bladder', why: 'It doesn\'t.' },
        { text: 'The kidney reabsorbs all fructose', why: 'Fructose is spilling into urine.' },
        { text: 'Fructose inhibits the dipstick', why: 'Not the reason.' },
        { text: 'Blood glucose is low', why: 'Her blood glucose is normal.' },
      ],
      answer: 0,
      explanation: '**Glucose oxidase** strips detect only glucose; a **reducing-substance test** (or specific fructose test) detects fructose.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'In von Gierke disease, why should fructose and galactose be avoided?',
      choices: [
        { text: 'They are directly toxic to the liver in everyone', why: 'They are harmful here because of the block.' },
        { text: 'They are converted to G6P, which can\'t become free glucose, so they add to glycogen, lactate, lipids and urate', why: 'Correct.' },
        { text: 'They cause cataracts', why: 'That is galactokinase deficiency/galactosemia.' },
        { text: 'They raise insulin excessively', why: 'Not the main reason.' },
        { text: 'They are not absorbed', why: 'They are absorbed normally.' },
      ],
      answer: 1,
      explanation: 'All sugars must exit the liver through **G6Pase**. Without it, they only feed the abnormal pathways.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which lab pattern indicates hemolysis that is not antibody-mediated?',
      choices: [
        { text: 'Low reticulocytes, low LDH, positive Coombs', why: 'Low retics and LDH argue against hemolysis; positive Coombs = immune.' },
        { text: 'High reticulocytes, high indirect bilirubin, high LDH, low haptoglobin, negative Coombs', why: 'Correct.' },
        { text: 'High direct bilirubin and high alkaline phosphatase', why: 'Cholestasis.' },
        { text: 'Low MCV with low ferritin', why: 'Iron deficiency.' },
        { text: 'High MCV with hypersegmented neutrophils', why: 'Megaloblastic anemia.' },
      ],
      answer: 1,
      explanation: 'Hemolysis markers + **negative direct Coombs** = non-immune (e.g., G6PD deficiency).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which molecule is depleted in red cells of a G6PD-deficient patient, leaving them vulnerable to oxidants?',
      choices: [
        { text: 'ATP', why: 'ATP loss is pyruvate kinase deficiency.' },
        { text: 'NADPH (and therefore reduced glutathione)', why: 'Correct.' },
        { text: 'NADH', why: 'Made by glycolysis; not the problem.' },
        { text: '2,3-BPG', why: 'Not the issue in G6PD deficiency.' },
        { text: 'Spectrin', why: 'Hereditary spherocytosis.' },
      ],
      answer: 1,
      explanation: 'G6PD → **NADPH** → glutathione reductase keeps **GSH** reduced to neutralize H₂O₂.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In MCAD deficiency, why are free fatty acids high while ketones are low?',
      choices: [
        { text: 'Lipolysis is blocked', why: 'Lipolysis works; that is why free FAs are high.' },
        { text: 'Lipolysis releases fatty acids, but β-oxidation stalls at medium chain length, so little acetyl-CoA is made for ketones', why: 'Correct.' },
        { text: 'Ketones are excreted too fast', why: 'They aren\'t made.' },
        { text: 'Insulin is high', why: 'Insulin is appropriately low in fasting.' },
        { text: 'Carnitine is absent', why: 'That is primary carnitine deficiency.' },
      ],
      answer: 1,
      explanation: '**Supply is normal, oxidation is blocked** → high FFA, **low ketones**, dicarboxylic acids from ω-oxidation.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which dietary item should be avoided in MCAD deficiency?',
      choices: [
        { text: 'Complex carbohydrates', why: 'Carbohydrate is encouraged.' },
        { text: 'Coconut and palm kernel oil (medium-chain fats)', why: 'Correct.' },
        { text: 'Lean protein', why: 'Fine to eat.' },
        { text: 'Fruit', why: 'Fine; fructose restriction is for HFI.' },
        { text: 'Rice cereal', why: 'Carbohydrate, encouraged.' },
      ],
      answer: 1,
      explanation: 'Medium-chain fats can\'t be oxidized in MCAD deficiency; avoid them (and MCT oil) and **avoid fasting**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'What is the brain\'s primary fuel one hour after a carbohydrate-rich meal?',
      choices: [
        { text: 'Ketone bodies', why: 'Used after days of fasting.' },
        { text: 'Glucose', why: 'Correct.' },
        { text: 'Free fatty acids', why: 'Not a significant brain fuel.' },
        { text: 'Amino acids', why: 'Not a main fuel.' },
        { text: 'Lactate', why: 'Used to some degree, but glucose dominates.' },
      ],
      answer: 1,
      explanation: 'In the fed state the brain uses **glucose** (GLUT1 at the BBB, GLUT3 on neurons).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Insulin increases hepatic PFK-1 activity primarily by:',
      choices: [
        { text: 'Activating FBPase-2 to lower fructose-2,6-bisphosphate', why: 'That would lower PFK-1 activity (glucagon\'s effect).' },
        { text: 'Activating PFK-2 to raise fructose-2,6-bisphosphate', why: 'Correct.' },
        { text: 'Direct phosphorylation of PFK-1 by the insulin receptor', why: 'PFK-1 isn\'t a substrate of the receptor kinase.' },
        { text: 'Raising intracellular AMP', why: 'AMP activates PFK-1, but insulin doesn\'t act this way.' },
        { text: 'Inhibiting protein phosphatase 1', why: 'Insulin activates PP1.' },
      ],
      answer: 1,
      explanation: 'Insulin → **PP1** → dephosphorylated bifunctional enzyme → **PFK-2 active** → **F2,6BP ↑** → PFK-1 ↑.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'An unaffected sibling of a child with an autosomal recessive disease (both parents carriers) has what probability of being a carrier?',
      choices: [
        { text: '1/4', why: 'That is the probability of being affected.' },
        { text: '1/2', why: 'That is for any child before knowing status.' },
        { text: '2/3', why: 'Correct. Among unaffected children: 2 carriers : 1 non-carrier.' },
        { text: '3/4', why: 'Includes affected children.' },
        { text: '1', why: 'Only obligate carriers (parents) are certain.' },
      ],
      answer: 2,
      explanation: 'Given **unaffected**, the possibilities are AA, Aa, aA → **2/3** carriers.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 31-year-old man is found to have a positive urine reducing-substance test during an insurance exam. Urine dipstick glucose is negative; blood glucose and HbA1c are normal. He is asymptomatic, and a specific test identifies fructose. Which enzyme is most likely deficient?',
      choices: [
        { text: 'Aldolase B', why: 'HFI causes hypoglycemia, vomiting and liver disease after fructose; he is well.' },
        { text: 'Fructokinase', why: 'Correct. Essential fructosuria.' },
        { text: 'Galactokinase', why: 'Would show galactose, not fructose.' },
        { text: 'Glucose-6-phosphatase', why: 'Hypoglycemia, hepatomegaly.' },
        { text: 'Aldose reductase', why: 'Not a cause of fructosuria.' },
      ],
      answer: 1,
      explanation: 'Asymptomatic **fructosuria** with normal glucose = **fructokinase** deficiency; reassure.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 22-month-old has an early-morning seizure; glucose is 26 mg/dL. She has a protuberant abdomen with a liver edge 7 cm below the costal margin, doll-like facies and thin limbs. Lactate 7.5 mmol/L, triglycerides 700 mg/dL, uric acid 10 mg/dL, low ketones. Her parents are first cousins. Glucagon at the time of hypoglycemia produces no rise in glucose. Which enzyme is deficient?',
      choices: [
        { text: 'Glucose-6-phosphatase', why: 'Correct. Von Gierke (GSD Ia).' },
        { text: 'Debranching enzyme', why: 'Cori: milder, normal lactate and urate.' },
        { text: 'MCAD', why: 'No hepatomegaly of this size, no hyperuricemia/hyperlipidemia; glucagon would work.' },
        { text: 'Muscle phosphorylase', why: 'No liver involvement.' },
        { text: 'Fructokinase', why: 'Benign.' },
      ],
      answer: 0,
      explanation: 'Hypoglycemia + hepatomegaly + **lactate, TG, urate ↑** + no glucagon response = **von Gierke**; AR (consanguinity).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'The mother of the child in the previous question asks what to feed her. Which plan is best?',
      choices: [
        { text: 'Whole milk and fruit purees every 4 hours', why: 'Lactose and fructose worsen the metabolic problems.' },
        { text: 'Frequent feeds with uncooked cornstarch, avoiding sucrose, fructose and lactose/galactose', why: 'Correct.' },
        { text: 'High-fat ketogenic diet', why: 'Worsens hyperlipidemia and doesn\'t prevent hypoglycemia.' },
        { text: 'Normal diet with glucagon injections as needed', why: 'Glucagon doesn\'t raise glucose in von Gierke.' },
        { text: 'Restrict protein', why: 'Not the key intervention.' },
      ],
      answer: 1,
      explanation: '**Cornstarch** releases glucose slowly; other sugars must pass G6Pase and can\'t.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 30-year-old man develops jaundice and dark urine 3 days after starting nitrofurantoin. Hb is 9.0 g/dL, retics 7%, LDH high, haptoglobin low, Coombs negative. The smear shows bite cells. His maternal grandfather had "anemia from mothballs." Which statement about his condition is correct?',
      choices: [
        { text: 'His father is the likely source of the allele', why: 'X-linked: sons get their X from their mother.' },
        { text: 'His mother is most likely a carrier', why: 'Correct. X-linked recessive (G6PD deficiency).' },
        { text: 'His daughters will all be affected', why: 'They will be carriers (affected father passes X to all daughters).' },
        { text: 'His sons have a 50% risk', why: 'He passes his Y, not his X, to sons.' },
        { text: 'It is autosomal dominant', why: 'Pattern and disease are X-linked.' },
      ],
      answer: 1,
      explanation: 'Affected maternal grandfather → **carrier mother** → affected son. **Naphthalene (mothballs)** and nitrofurantoin are oxidant triggers.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 48-year-old man with known G6PD deficiency has an acute hemolytic episode after a sulfa drug. His G6PD activity measured on day 2 is normal. What explains this?',
      choices: [
        { text: 'He doesn\'t have G6PD deficiency', why: 'Testing during an episode is misleading.' },
        { text: 'Older, enzyme-poor cells have lysed; the remaining young cells and reticulocytes have higher G6PD activity', why: 'Correct. Retest in about 3 months.' },
        { text: 'Sulfa drugs increase G6PD synthesis', why: 'They don\'t.' },
        { text: 'The test detects NADH rather than NADPH', why: 'Not the issue.' },
        { text: 'Hemolysis releases G6PD from the liver', why: 'Not relevant to RBC assays.' },
      ],
      answer: 1,
      explanation: 'After hemolysis the surviving RBCs are young, with more enzyme → **falsely normal** result. Retest after recovery.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 7-month-old girl becomes lethargic after 14 hours of poor feeding with a cold. Glucose is 38 mg/dL, bicarbonate 14 mEq/L, urine ketones negative, urine dicarboxylic acids positive, free fatty acids elevated, ammonia mildly elevated. Her paternal uncle died in infancy of "low sugar." What best describes the inheritance and her parents\' status?',
      choices: [
        { text: 'X-linked; mother is a carrier', why: 'She is a girl with an affected paternal uncle; MCAD is AR.' },
        { text: 'Autosomal recessive; both parents are carriers', why: 'Correct. MCAD deficiency.' },
        { text: 'Autosomal dominant; father is affected', why: 'Father is unaffected.' },
        { text: 'Mitochondrial; mother passes it to all children', why: 'MCAD is a nuclear gene.' },
        { text: 'De novo; recurrence risk is negligible', why: 'An affected uncle indicates inheritance.' },
      ],
      answer: 1,
      explanation: '**MCAD**: AR; affected child ⇒ **both parents carriers**; paternal uncle ⇒ paternal grandparents carriers.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 4-month-old boy can no longer lift his head and has profound hypotonia, absent reflexes, macroglossia and hepatomegaly. He has bilateral crackles, an apical holosystolic murmur and an S3. Glucose, lactate and triglycerides are normal. In which organelle does the abnormal metabolite accumulate?',
      choices: [
        { text: 'Cytosol', why: 'Cytosolic GSDs cause hypoglycemia or lactic acidosis.' },
        { text: 'Lysosome', why: 'Correct. Pompe disease.' },
        { text: 'Mitochondrion', why: 'Mitochondrial disorders typically raise lactate.' },
        { text: 'Peroxisome', why: 'Peroxisomal disorders accumulate VLCFA or phytanic acid.' },
        { text: 'Nucleus', why: 'Not a storage site.' },
      ],
      answer: 1,
      explanation: '**Pompe**: lysosomal glycogen in heart and muscle → **cardiomyopathy with heart failure** (S3, crackles, congestive hepatomegaly) and hypotonia, with **normal glucose**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old man with type 2 diabetes starts insulin. In his hepatocytes, which change explains the increase in conversion of fructose 6-phosphate to fructose 1,6-bisphosphate?',
      choices: [
        { text: 'PKA phosphorylates the bifunctional enzyme, activating FBPase-2', why: 'That is glucagon\'s action and lowers F2,6BP.' },
        { text: 'Protein phosphatase 1 dephosphorylates the bifunctional enzyme, activating PFK-2 and raising F2,6BP', why: 'Correct.' },
        { text: 'Insulin receptor tyrosine kinase directly phosphorylates PFK-1', why: 'Not a mechanism.' },
        { text: 'Citrate rises and activates PFK-1', why: 'Citrate inhibits PFK-1.' },
        { text: 'ATP rises and activates PFK-1', why: 'ATP inhibits PFK-1.' },
      ],
      answer: 1,
      explanation: '**Insulin → PP1 → PFK-2 active → F2,6BP ↑ → PFK-1 activated** (and FBPase-1 inhibited).',
      omm: false,
    },
  ],
}
