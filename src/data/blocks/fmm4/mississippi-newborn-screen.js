// Source: FMM4/Biochemistry_export (1).zip › DSR-Mississippi newborn screen (Wednesday 11-11 8am).pptx — Robert Bateman (26 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const mmSvg = `<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The propionate pathway and the organic acidemias found on the newborn screen. Isoleucine, valine, methionine, threonine, odd-chain fatty acids and the cholesterol side chain (mnemonic VOMIT) feed propionyl-CoA. Propionyl-CoA carboxylase, which needs biotin, converts it to D-methylmalonyl-CoA; a racemase makes L-methylmalonyl-CoA; methylmalonyl-CoA mutase, which needs adenosylcobalamin (B12), converts that to succinyl-CoA, which enters the TCA cycle. A block at propionyl-CoA carboxylase causes propionic acidemia with high propionylcarnitine (C3), 3-hydroxypropionate and methylcitrate. A block at the mutase (MUT deficiency, cobalamin synthesis defects or B12 deficiency) causes methylmalonic acidemia with high C3 and high methylmalonic acid, and methylmalonylcarnitine. Both cause ketoacidosis, high anion gap, hyperammonemia (propionyl-CoA inhibits N-acetylglutamate synthase), hyperglycinemia and neutropenia. Treatment: restrict the precursor amino acids, give carnitine, give biotin or hydroxocobalamin for responsive forms, avoid fasting, and treat crises with glucose.">
<style>.mm-t{fill:var(--ink);font-size:13px;font-weight:700}.mm-h{fill:var(--ink);font-size:11px;font-weight:700}.mm-v{fill:var(--ink);font-size:10.5px}.mm-s{fill:var(--muted);font-size:10px}.mm-x{fill:var(--c1);font-size:10.5px;font-weight:700}</style>
<defs><marker id="mm-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="mm-t" x="340" y="18" text-anchor="middle">Propionate pathway: propionic and methylmalonic acidemia</text>
<rect x="16" y="40" width="140" height="82" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="mm-h" x="26" y="58" text-anchor="start">Sources (“VOMIT”)</text>
<text class="mm-v" x="26" y="74" text-anchor="start">Val, Odd-chain FA,</text>
<text class="mm-v" x="26" y="89" text-anchor="start">Met, Ile, Thr</text>
<text class="mm-s" x="26" y="104" text-anchor="start">(+ cholesterol side chain)</text>
<line x1="156" y1="81" x2="186" y2="81" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mm-ar)"/>
<rect x="188" y="68" width="120" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mm-h" x="248.0" y="85.0" text-anchor="middle">Propionyl-CoA</text>
<line x1="308" y1="81" x2="350" y2="81" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mm-ar)"/>
<text class="mm-v" x="329" y="62" text-anchor="middle">PCC</text>
<text class="mm-s" x="329" y="104" text-anchor="middle">biotin</text>
<rect x="352" y="68" width="150" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mm-h" x="427.0" y="85.0" text-anchor="middle">Methylmalonyl-CoA</text>
<line x1="502" y1="81" x2="544" y2="81" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mm-ar)"/>
<text class="mm-v" x="523" y="62" text-anchor="middle">MUT</text>
<text class="mm-s" x="523" y="104" text-anchor="middle">adenosyl-B12</text>
<rect x="546" y="68" width="118" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="mm-h" x="605.0" y="85.0" text-anchor="middle">Succinyl-CoA → TCA</text>
<text class="mm-x" x="329" y="128" text-anchor="middle">✕ Propionic acidemia</text>
<text class="mm-x" x="523" y="128" text-anchor="middle">✕ Methylmalonic acidemia</text>
<rect x="188" y="144" width="230" height="66" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mm-h" x="198" y="161" text-anchor="start">Propionic acidemia markers</text>
<text class="mm-v" x="198" y="177" text-anchor="start">↑ C3 propionylcarnitine</text>
<text class="mm-v" x="198" y="192" text-anchor="start">↑ 3-OH-propionate, methylcitrate</text>
<rect x="430" y="144" width="234" height="66" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mm-h" x="440" y="161" text-anchor="start">MMA markers</text>
<text class="mm-v" x="440" y="177" text-anchor="start">↑ C3 + ↑ methylmalonic acid</text>
<text class="mm-v" x="440" y="192" text-anchor="start">(MUT, cbl defects, B12 def)</text>
<rect x="16" y="224" width="648" height="66" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="mm-v" x="28" y="242" text-anchor="start">Both: neonatal vomiting, lethargy, AG ketoacidosis, ↑ NH₃ (propionyl-CoA inhibits NAGS), ↑ glycine, neutropenia.</text>
<text class="mm-v" x="28" y="259" text-anchor="start">Treat: restrict V, O, M, I, T (special formula) · L-carnitine · biotin (PA) or hydroxocobalamin (B12-responsive MMA)</text>
<text class="mm-s" x="28" y="276" text-anchor="start">Crisis: stop protein briefly, IV glucose ± insulin to halt catabolism, ammonia scavengers/dialysis. Avoid fasting.</text>
</svg>`

export default {
  summary: [
    'Newborn screening = **heel-stick dried blood spot** (ideally **24–48 h** of age) + **hearing screen** + **pulse oximetry for critical congenital heart disease**. Screening looks for treatable disorders that cause **irreversible harm before symptoms**. A positive screen is **not a diagnosis**: it triggers **confirmatory testing**. Mississippi screens **36 core + 26 secondary** conditions (HRSA RUSP).',
    'Methods: **tandem mass spectrometry (MS/MS)** on one spot (amino acids and **acylcarnitines**: organic acidemias, FAO and amino acid disorders, X-ALD, GAMT); **immunoassays** (**TSH**: hypothyroidism; **17-OHP**: CAH; **IRT**: CF); **Hb separation** (sickle disease); **enzyme assays** (biotinidase, **GALT**, lysosomal: Pompe, MPS I/II, Krabbe); **PCR** (**SMA**: SMN1 exon 7 deletion; **SCID**: low **TRECs**).',
    'Most common Mississippi findings 2016–2020: **hemoglobinopathies** (by far), **congenital hypothyroidism**, **CF**, galactosemia, biotinidase deficiency, Pompe, CAH.',
    '**Organic acidemias** (propionic, methylmalonic, isovaleric, MSUD, glutaric I, β-ketothiolase, HMG-CoA lyase, 3-MCC) present with **vomiting, lethargy, anion-gap ketoacidosis, hyperammonemia**. Treatment: **restrict the precursor amino acids**, **carnitine** (and glycine in isovaleric acidemia), the right **cofactor** (biotin, B12, thiamine), and **never fast**.',
    '**CF**: **↑ IRT** → second tier (CFTR mutation panel) → **sweat chloride ≥ 60 mmol/L** confirms. A negative screen doesn’t rule out CF (meconium ileus still needs workup). **SCID**: **low TRECs** → CBC and **flow cytometry** → **hematopoietic stem cell transplant**; avoid live vaccines.',
  ],
  sections: [
    {
      id: 'principles',
      title: 'What newborn screening is and how it works',
      nodes: [
        {
          type: 'list',
          items: [
            '**Goal**: find infants at increased risk of selected metabolic/genetic diseases early enough to **prevent metabolic crises and irreversible neurologic/developmental damage**. Modern screening extends beyond metabolism (SCID, SMA, CCHD, hearing).',
            '**Three parts**: (1) **blood spot** by heel stick at **24–48 h**, dried on a filter-paper (**Guthrie**) card and mailed to the state lab; sometimes repeated at ~2 weeks; (2) **hearing**; (3) **CCHD pulse oximetry** (cyanosis, tachypnea, feeding fatigue or sleepiness warrant evaluation even with normal pulse ox).',
            'Timing: too early (< 24 h) risks **false negatives** for disorders that need protein feeding to show (e.g., **PKU**) and **false positives** for others (physiologic TSH surge, high 17-OHP in the first day, prematurity). Transfusion before the sample invalidates **Hb and GALT** results.',
            'Who gets missed: **home or emergency births**, **international adoptees**, infants transferred out of state, early deaths, religious exemption. Ask for screening results in every newborn history.',
          ],
        },
        {
          type: 'table',
          title: 'Criteria for screening (Wilson–Jungner principles)',
          head: ['Screening criteria', 'Disease criteria'],
          rows: [
            ['Early detection gives meaningful benefit', 'Can cause serious or irreversible damage **before symptoms**'],
            ['Effective treatment is available', 'Treatment works **if started early**'],
            ['Test is sensitive and specific enough', 'Natural history is known'],
            ['Reliable and efficient on a population scale', ''],
            ['Confirmatory testing and follow-up exist', ''],
            ['Benefits justify costs and harms', ''],
          ],
        },
        { type: 'slide', n: 9, caption: 'Mississippi newborn screening process: blood spot collected at 24–48 h, sent to the state lab, results reported electronically; outcomes are normal, repeat for unsatisfactory specimen, or inconclusive/presumptive positive with physician notification and referral for confirmatory testing (sometimes an automatic second-tier test).', identify: ['Specimen collection', 'State laboratory', 'Normal result', 'Repeat specimen', 'Presumptive positive → follow-up'] },
        {
          type: 'list',
          title: 'Core vs secondary conditions',
          items: [
            '**Core (36)**: specific, sensitive test; outcomes understood; effective treatment; findings may inform family reproductive decisions.',
            '**Secondary (26)**: conditions picked up incidentally while testing for core targets (same analytes).',
          ],
        },
      ],
    },
    {
      id: 'panel',
      title: 'The Mississippi panel and methods',
      nodes: [
        {
          type: 'table',
          title: 'Primary screening methods',
          head: ['Method', 'What it measures', 'Conditions'],
          rows: [
            ['**Tandem mass spectrometry (MS/MS)** (22)', '**Amino acids** and **acylcarnitines** (~60 metabolites from one spot; ratios improve specificity)', '9 organic acidemias, 5 FAO disorders, 6 amino acid disorders (incl. **PKU, MSUD, homocystinuria, tyrosinemia I, citrullinemia I, ASA**), **X-ALD** (C26:0-lysophosphatidylcholine), **GAMT** (creatine synthesis)'],
            ['**Immunoassay** (3)', 'Hormones/proteins', '**TSH** (congenital hypothyroidism), **17-hydroxyprogesterone** (CAH, 21-hydroxylase), **immunoreactive trypsinogen** (CF)'],
            ['**Hemoglobin separation** (IEF/HPLC) (3)', 'Hb variants', '**Hb SS**, **Hb SC**, **S/β-thalassemia** (also identifies trait carriers)'],
            ['**Enzyme activity** (4 lysosomal + 2 other)', 'Enzyme function in the spot', '**Pompe** (acid α-glucosidase), **MPS I** (α-L-iduronidase), **MPS II** (iduronate sulfatase), **Krabbe** (galactocerebrosidase); **biotinidase**, **GALT** (classic galactosemia)'],
            ['**PCR** (2)', 'DNA', '**SMA** (homozygous **SMN1 exon 7** deletion), **SCID** (**TREC** copy number)'],
          ],
        },
        {
          type: 'table',
          title: 'Most common conditions found in Mississippi, 2016–2020',
          head: ['Condition', 'Cases'],
          rows: [
            ['**Hemoglobinopathies**', '**248**'],
            ['**Primary congenital hypothyroidism** (mostly thyroid dysgenesis)', '**64**'],
            ['**Cystic fibrosis**', '32'],
            ['Classic galactosemia', '18'],
            ['Biotinidase deficiency', '10'],
            ['Pompe disease (GSD II)', '8'],
            ['Congenital adrenal hyperplasia', '6'],
          ],
        },
        {
          type: 'table',
          title: 'Key non-MS/MS conditions (beyond lecture)',
          head: ['Condition', 'Screen', 'Why early treatment matters'],
          rows: [
            ['**Congenital hypothyroidism**', '↑ TSH (± ↓ T4)', 'Levothyroxine within 2 weeks prevents intellectual disability; most babies look normal at birth'],
            ['**CAH** (21-hydroxylase)', '↑ 17-OHP', '**Salt-wasting crisis** at 1–2 weeks (↓ Na⁺, ↑ K⁺, shock); ambiguous genitalia in 46,XX; males may look normal'],
            ['**Classic galactosemia** (GALT)', '↓ GALT activity', 'Jaundice, vomiting, hepatomegaly, **E. coli sepsis**, cataracts once milk feeds start → **stop lactose/galactose**'],
            ['**Sickle cell disease**', 'Hb FS pattern', '**Penicillin prophylaxis** from 2 months, vaccines, TCD screening'],
            ['**Pompe**', '↓ GAA', 'Infantile cardiomyopathy and hypotonia; **enzyme replacement** early'],
            ['**SMA**', 'SMN1 deletion', '**Nusinersen, onasemnogene (gene therapy), risdiplam**: best before symptoms'],
            ['**X-ALD**', '↑ C26:0-LPC', 'Monitor boys for cerebral disease and adrenal insufficiency → HSCT, steroids'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'organic-acids',
      title: 'Organic acidemias',
      nodes: [
        { type: 'svg', title: 'Propionate pathway', svg: mmSvg },
        { type: 'slide', n: 16, caption: 'Propionic acidemia (propionyl-CoA carboxylase, biotin) and methylmalonic acidemia (methylmalonyl-CoA mutase, B12; or cobalamin defects). Methylmalonyl-CoA buildup is hydrolyzed to methylmalonic acid or conjugated to carnitine; both appear.', identify: ['Ile, Met, Thr, Val, odd-chain FA → propionyl-CoA', 'PCC (biotin)', 'Methylmalonyl-CoA mutase (B12)', 'Methylmalonylcarnitine'] },
        { type: 'slide', n: 17, caption: 'Disorders of leucine catabolism: (1) MSUD (branched-chain α-keto acid dehydrogenase, thiamine), (2) isovaleric acidemia (isovaleryl-CoA dehydrogenase), (3) 3-methylcrotonyl-CoA carboxylase deficiency (biotin), (4) HMG-CoA lyase deficiency.', identify: ['Leucine → α-ketoisocaproate', '1: BCKDH (thiamine)', '2: Isovaleryl-CoA DH', '3: 3-MCC (biotin)', '4: HMG-CoA lyase'] },
        { type: 'slide', n: 18, caption: 'β-Ketothiolase (mitochondrial acetoacetyl-CoA thiolase) deficiency: the same enzyme handles isoleucine catabolism and ketone body use, so fasting and protein loads both trigger ketoacidosis with 2-methyl-3-hydroxybutyrate and 2-methylacetoacetate.', identify: ['Isoleucine pathway', 'Thiolase step', 'Ketone body catabolism'] },
        { type: 'slide', n: 19, caption: 'Glutaric acidemia type I: glutaryl-CoA dehydrogenase deficiency in lysine/hydroxylysine/tryptophan catabolism → glutaric acid buildup; treat with lysine/tryptophan restriction and carnitine.', identify: ['Lysine and tryptophan', 'Glutaryl-CoA', 'Glutaryl-CoA dehydrogenase (blocked)'] },
        {
          type: 'table',
          title: 'Organic acidemias on the screen',
          head: ['Disorder', 'Enzyme (cofactor)', 'Clues', 'Specific treatment'],
          rows: [
            ['**Propionic acidemia**', 'Propionyl-CoA carboxylase (**biotin**)', '↑ C3; ketoacidosis, **hyperammonemia**, ↑ glycine, neutropenia', 'Restrict V/O/M/I/T, **carnitine**, biotin trial'],
            ['**Methylmalonic acidemia**', 'Methylmalonyl-CoA mutase (**adenosyl-B12**) or cobalamin processing', '↑ C3 + **↑ methylmalonic acid**; later **renal failure**, basal ganglia stroke', 'Protein restriction, **carnitine**, **hydroxocobalamin** for responsive forms'],
            ['**MSUD**', 'Branched-chain α-keto acid DH (**thiamine**)', '**Maple-syrup odor**, poor feeding, **cerebral edema**, ↑ Leu/Ile/Val, **alloisoleucine**', 'Restrict **Leu**, Ile, Val; thiamine trial; dialysis in crisis'],
            ['**Isovaleric acidemia**', 'Isovaleryl-CoA DH', '**"Sweaty feet" odor**, ↑ C5', 'Restrict leucine, **glycine** (forms isovalerylglycine) + carnitine'],
            ['**3-MCC deficiency**', '3-Methylcrotonyl-CoA carboxylase (**biotin**)', '↑ C5-OH; often benign; may be **maternal** 3-MCC deficiency', 'Leucine restriction if symptomatic'],
            ['**HMG-CoA lyase deficiency**', 'HMG-CoA lyase', '**Hypoketotic hypoglycemia** (can’t make ketones)', 'Avoid fasting, restrict leucine'],
            ['**β-Ketothiolase deficiency**', 'Mitochondrial acetoacetyl-CoA thiolase', 'Intermittent **ketoacidosis** with illness/fasting', 'Avoid fasting and high protein'],
            ['**Glutaric acidemia I**', 'Glutaryl-CoA DH', '**Macrocephaly**, acute **striatal injury** with illness, subdural hematomas (mimic abuse)', 'Lysine/tryptophan restriction, carnitine, emergency protocol'],
            ['**Biotinidase / holocarboxylase synthetase deficiency**', 'Biotin recycling / attachment', 'Multiple carboxylase deficiency: rash, alopecia, seizures, organic aciduria', '**Biotin** (lifelong)'],
          ],
        },
        {
          type: 'list',
          title: 'General dietary treatment (lecture)',
          items: [
            'Restrict the **specific precursors** that form the toxic metabolites.',
            'Provide adequate essential amino acids, energy, vitamins and minerals for growth; use **specialized amino acid formulas**.',
            'Supplement **carnitine** (detoxifies acyl-CoAs as acylcarnitines and frees CoA) or **cofactors** when appropriate.',
            '**Prevent fasting and catabolism**, especially during illness: give high-glucose fluids early ("sick-day plan").',
          ],
        },
        { type: 'slide', n: 22, caption: 'Biotinidase deficiency (impaired cleavage/recycling of biotin from degraded carboxylases) and holocarboxylase synthetase deficiency (impaired attachment of biotin to the lysine at the carboxylase active site) both cause multiple carboxylase deficiency; both are treated with biotin.', identify: ['Biotin', 'Lysyl residue (attachment site)', 'Four carboxylases'] },
      ],
    },
    {
      id: 'fao',
      title: 'Fatty acid oxidation disorders',
      nodes: [
        { type: 'slide', n: 21, caption: 'Fatty acid oxidation disorders at the steps of β-oxidation: MCAD and VLCAD (step 1, acyl-CoA dehydrogenation), LCHAD (step 3), trifunctional protein (steps 2–4), and the carnitine uptake/transport defect.', identify: ['Acyl-CoA dehydrogenase (step 1)', 'Enoyl-CoA hydratase (2)', '3-Hydroxyacyl-CoA DH (3)', 'Thiolase (4)', 'Trifunctional protein'] },
        {
          type: 'table',
          head: ['Disorder', 'MS/MS marker', 'Presentation', 'Management'],
          rows: [
            ['**MCAD deficiency** (most common FAO defect; *ACADM* K304E)', '↑ **C8** (octanoylcarnitine), C6, C10:1', '**Hypoketotic hypoglycemia** with fasting or illness, lethargy, vomiting, **sudden death**; normal between episodes', '**Avoid fasting**, frequent feeds, IV glucose when sick'],
            ['**VLCAD deficiency**', '↑ **C14:1**', 'Hypoglycemia, **cardiomyopathy**, arrhythmia, **rhabdomyolysis** with exercise', 'Low long-chain fat, **MCT oil**, avoid fasting'],
            ['**LCHAD / trifunctional protein deficiency**', '↑ C16-OH, C18:1-OH', 'Hypoglycemia, cardiomyopathy, liver disease, rhabdo, **pigmentary retinopathy**, neuropathy; mother may have **AFLP/HELLP** in pregnancy', 'Low long-chain fat, MCT oil, DHA'],
            ['**Primary carnitine deficiency** (OCTN2)', '↓ free carnitine (C0)', 'Hypoketotic hypoglycemia, **cardiomyopathy**, myopathy', '**Oral carnitine**; may detect **maternal** deficiency'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cf-scid',
      title: 'Cystic fibrosis and SCID screening',
      nodes: [
        {
          type: 'list',
          title: 'Cystic fibrosis',
          items: [
            '**First tier: immunoreactive trypsinogen (IRT)**. In CF, thick secretions **obstruct pancreatic ducts**, so trypsinogen leaks into the blood (IRT high in the first weeks even before symptoms).',
            '**Second tier**: **CFTR mutation panel** (array or sequencing) on the same spot, or a repeat IRT.',
            '**Confirm** with **sweat chloride**: **≥ 60 mmol/L** diagnostic (30–59 intermediate) or two disease-causing CFTR variants.',
            '**False negatives** occur (rare variants, borderline sweat tests, meconium ileus can lower IRT). **Meconium ileus** or failure to thrive with steatorrhea needs CF testing **even with a negative screen**.',
          ],
        },
        {
          type: 'list',
          title: 'Severe combined immunodeficiency',
          items: [
            '> 20 genes cause SCID (**X-linked IL2RG** most common; **ADA**, RAG1/2, JAK3, IL7R…).',
            'Analyte: **T-cell receptor excision circles (TRECs)**, circular DNA by-products of TCR gene rearrangement in the **thymus**. They don’t replicate, so they mark **recent thymic output**. **Low TRECs = few new T cells** (SCID, DiGeorge, prematurity, T-cell lymphopenia).',
            'Confirm with **CBC (lymphopenia)** and **flow cytometry** (CD3, CD4, CD8, CD19, CD56; naive CD45RA).',
            'Treatment: **hematopoietic stem cell transplant** (ideally before infection, < 3.5 months); gene therapy or PEG-ADA for ADA-SCID. Until then: **no live vaccines (rotavirus, BCG)**, **CMV-negative irradiated** blood, avoid breastfeeding if mother is CMV+, Pneumocystis prophylaxis, IVIG.',
          ],
        },
      ],
    },
    {
      id: 'future',
      title: 'The future and ethics',
      nodes: [
        {
          type: 'list',
          items: [
            'New tools: digital microfluidic multiplex enzyme assays for lysosomal diseases; **DNA second-tier** gene panels/exome slices; machine learning to reduce false positives; **genomic newborn screening** pilots (more treatable conditions).',
            'Ethical questions: when public-health screening needs **parental consent**; how consent should differ for **genome sequencing**; whether to report **incidental/adult-onset** findings; who controls **storage and reanalysis** of genomic data and residual blood spots; and keeping **equitable access** to follow-up and treatment.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The newborn heel-stick screen is ideally collected at:',
      choices: [
        { text: '24–48 hours of age', why: 'Correct.' },
        { text: 'Within the first hour', why: 'Too early: false results.' },
        { text: 'At 2 months', why: 'Too late for many disorders.' },
        { text: 'Only if symptoms appear', why: 'Defeats screening.' },
        { text: 'At the first well-child visit at 1 year', why: 'Too late.' },
      ],
      answer: 0,
      explanation: 'After protein feeding has started.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which method screens for organic acidemias and fatty acid oxidation disorders?',
      choices: [
        { text: 'Tandem mass spectrometry of acylcarnitines', why: 'Correct.' },
        { text: 'Immunoassay of TSH', why: 'Hypothyroidism.' },
        { text: 'Hb electrophoresis', why: 'Hemoglobinopathies.' },
        { text: 'PCR for TRECs', why: 'SCID.' },
        { text: 'Sweat chloride', why: 'CF confirmation.' },
      ],
      answer: 0,
      explanation: 'One spot, ~60 metabolites.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The first-tier newborn screen for cystic fibrosis measures:',
      choices: [
        { text: 'Immunoreactive trypsinogen', why: 'Correct.' },
        { text: 'Sweat chloride', why: 'Confirmatory.' },
        { text: 'Fecal elastase', why: 'Not the screen.' },
        { text: '17-OHP', why: 'CAH.' },
        { text: 'Acylcarnitines', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Second tier: CFTR mutation panel.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'SCID is screened by measuring:',
      choices: [
        { text: 'T-cell receptor excision circles (TRECs)', why: 'Correct.' },
        { text: 'IgG levels', why: 'Maternal IgG masks deficiency.' },
        { text: 'CD4 count', why: 'Confirmatory.' },
        { text: 'Adenosine deaminase only', why: 'One subtype.' },
        { text: 'Neutrophil count', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Low TRECs → low thymic output.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Propionic acidemia is caused by deficiency of an enzyme requiring:',
      choices: [
        { text: 'Biotin', why: 'Correct. Propionyl-CoA carboxylase.' },
        { text: 'B12', why: 'Methylmalonyl-CoA mutase.' },
        { text: 'Thiamine', why: 'BCKDH.' },
        { text: 'B6', why: 'No.' },
        { text: 'Folate', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Propionyl-CoA → methylmalonyl-CoA.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which finding distinguishes methylmalonic acidemia from propionic acidemia on testing?',
      choices: [
        { text: 'Elevated methylmalonic acid', why: 'Correct.' },
        { text: 'Elevated C3 propionylcarnitine', why: 'Both.' },
        { text: 'Hyperammonemia', why: 'Both.' },
        { text: 'Ketoacidosis', why: 'Both.' },
        { text: 'Hyperglycinemia', why: 'Both.' },
      ],
      answer: 0,
      explanation: 'Propionic acidemia shows 3-OH-propionate and methylcitrate instead.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Isovaleric acidemia is treated with leucine restriction plus:',
      choices: [
        { text: 'Glycine and carnitine', why: 'Correct.' },
        { text: 'Thiamine', why: 'MSUD.' },
        { text: 'Biotin', why: '3-MCC/PCC.' },
        { text: 'B12', why: 'MMA.' },
        { text: 'Phenylalanine', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Glycine conjugates isovaleryl-CoA into nontoxic isovalerylglycine.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'β-Ketothiolase deficiency affects both:',
      choices: [
        { text: 'Isoleucine catabolism and ketone body utilization', why: 'Correct.' },
        { text: 'Leucine and lysine catabolism', why: 'No.' },
        { text: 'Urea cycle and gluconeogenesis', why: 'No.' },
        { text: 'Odd-chain FA oxidation and heme synthesis', why: 'No.' },
        { text: 'Glycogen breakdown and glycolysis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Avoid fasting and high protein.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Glutaric acidemia type I requires restriction of:',
      choices: [
        { text: 'Lysine and tryptophan', why: 'Correct.' },
        { text: 'Leucine', why: 'Leucine disorders.' },
        { text: 'Phenylalanine', why: 'PKU.' },
        { text: 'Galactose', why: 'Galactosemia.' },
        { text: 'Long-chain fats', why: 'VLCAD.' },
      ],
      answer: 0,
      explanation: 'Plus carnitine and an emergency illness plan.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Trifunctional protein deficiency affects which β-oxidation steps?',
      choices: [
        { text: 'Steps 2, 3 and 4 of long-chain β-oxidation', why: 'Correct.' },
        { text: 'Step 1 only', why: 'Acyl-CoA DHs.' },
        { text: 'Carnitine uptake', why: 'OCTN2.' },
        { text: 'CPT-1 only', why: 'No.' },
        { text: 'Medium-chain dehydrogenation', why: 'MCAD.' },
      ],
      answer: 0,
      explanation: 'Hydratase, LCHAD and thiolase activities on one protein.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which newborn screen category was most common in Mississippi 2016–2020?',
      choices: [
        { text: 'Hemoglobinopathies', why: 'Correct.' },
        { text: 'Cystic fibrosis', why: 'Third.' },
        { text: 'Galactosemia', why: 'Fewer.' },
        { text: 'Congenital adrenal hyperplasia', why: 'Fewest listed.' },
        { text: 'PKU', why: 'Not in the top list.' },
      ],
      answer: 0,
      explanation: '248 cases; congenital hypothyroidism second (64).',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Both biotinidase deficiency and holocarboxylase synthetase deficiency cause:',
      choices: [
        { text: 'Multiple carboxylase deficiency treated with biotin', why: 'Correct.' },
        { text: 'Megaloblastic anemia treated with B12', why: 'No.' },
        { text: 'Hypoketotic hypoglycemia treated with carnitine', why: 'FAO.' },
        { text: 'Hyperphenylalaninemia', why: 'No.' },
        { text: 'Cataracts from galactitol', why: 'Galactosemia.' },
      ],
      answer: 0,
      explanation: 'Attachment vs recycling of biotin.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 4-day-old boy becomes lethargic and vomits after starting feeds. Labs: pH 7.15, anion gap 26, ammonia 410 µmol/L, ketones positive, neutropenia. Newborn screen shows ↑ C3 with ↑ methylcitrate; methylmalonic acid normal. Diagnosis?',
      choices: [
        { text: 'Propionic acidemia', why: 'Correct.' },
        { text: 'Methylmalonic acidemia', why: 'MMA would be high.' },
        { text: 'OTC deficiency', why: 'No acidosis or ketosis typically.' },
        { text: 'MCAD deficiency', why: 'Hypoketotic.' },
        { text: 'Galactosemia', why: 'No hyperammonemia/ketoacidosis pattern.' },
      ],
      answer: 0,
      explanation: 'Stop protein briefly, IV glucose, carnitine, ammonia scavengers/dialysis.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 5-day-old girl has poor feeding, a high-pitched cry, opisthotonos and a sweet, burnt-sugar odor to her urine. Plasma shows ↑ leucine and alloisoleucine. Which cofactor might help some patients?',
      choices: [
        { text: 'Thiamine', why: 'Correct. MSUD.' },
        { text: 'Biotin', why: 'No.' },
        { text: 'B12', why: 'No.' },
        { text: 'B6', why: 'Homocystinuria.' },
        { text: 'Tetrahydrobiopterin', why: 'PKU variants.' },
      ],
      answer: 0,
      explanation: 'BCKDH requires TPP; leucine drives cerebral edema.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A previously healthy 14-month-old has a viral illness, misses meals overnight and is found unresponsive with glucose 28 mg/dL; urine ketones negative. Which screen marker was likely elevated at birth?',
      choices: [
        { text: 'Octanoylcarnitine (C8)', why: 'Correct. MCAD deficiency.' },
        { text: 'Methylmalonic acid', why: 'Ketotic.' },
        { text: 'Phenylalanine', why: 'No.' },
        { text: 'TSH', why: 'No.' },
        { text: 'IRT', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hypoketotic hypoglycemia with fasting; avoid fasting.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 3-week-old with a positive IRT screen and two CFTR variants on second-tier testing returns for confirmation. Which test and threshold confirm CF?',
      choices: [
        { text: 'Sweat chloride ≥ 60 mmol/L', why: 'Correct.' },
        { text: 'Repeat IRT > 30', why: 'Screening only.' },
        { text: 'Fecal fat > 7 g/day', why: 'Not diagnostic.' },
        { text: 'Sweat sodium < 40', why: 'Wrong analyte.' },
        { text: 'Chest X-ray', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Two pathogenic variants + elevated sweat chloride.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A newborn screen reports very low TRECs. The infant is well. What should be avoided until evaluation is complete?',
      choices: [
        { text: 'Live vaccines such as rotavirus', why: 'Correct.' },
        { text: 'Hepatitis B vaccine', why: 'Inactivated; not the concern.' },
        { text: 'Breast milk from a CMV-negative mother', why: 'Fine.' },
        { text: 'Vitamin K', why: 'Fine.' },
        { text: 'Pulse oximetry', why: 'Fine.' },
      ],
      answer: 0,
      explanation: 'Confirm with CBC and flow cytometry; plan HSCT if SCID.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 10-day-old boy with a pending newborn screen presents with vomiting, dehydration and shock. Na⁺ 124, K⁺ 7.1, glucose 50. Genitalia appear normal. Which screen analyte will be high?',
      choices: [
        { text: '17-hydroxyprogesterone', why: 'Correct. Salt-wasting 21-hydroxylase CAH.' },
        { text: 'TSH', why: 'No.' },
        { text: 'IRT', why: 'No.' },
        { text: 'C8 acylcarnitine', why: 'No.' },
        { text: 'Galactose', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with IV fluids, hydrocortisone, then fludrocortisone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'An 8-month-old with macrocephaly develops acute dystonia after a febrile illness. MRI shows striatal injury and subdural hygromas. Which disorder should be considered before alleging abuse?',
      choices: [
        { text: 'Glutaric acidemia type I', why: 'Correct.' },
        { text: 'MCAD deficiency', why: 'No.' },
        { text: 'Isovaleric acidemia', why: 'No.' },
        { text: 'Galactosemia', why: 'No.' },
        { text: 'PKU', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Frontotemporal atrophy stretches bridging veins.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 6-week-old with confirmed methylmalonic acidemia on a protein-restricted diet has torticollis and plagiocephaly. Parents ask about OMT. Most appropriate?',
      choices: [
        { text: 'Gentle indirect OMT (e.g., myofascial release, balanced ligamentous tension) for the cervical findings, coordinated with the metabolic team; avoid prolonged fasting before visits', why: 'Correct.' },
        { text: 'HVLA to the cervical spine', why: 'Not appropriate in infants.' },
        { text: 'OMT is contraindicated in metabolic disease', why: 'No.' },
        { text: 'Stop the special formula to allow OMT to work', why: 'Dangerous.' },
        { text: 'OMT can replace carnitine supplementation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Fasting triggers catabolic crises in organic acidemias.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
