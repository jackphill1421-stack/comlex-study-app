// Source: FMM1/Biochemistry.zip › LSD typical clinical presentations (supplemental).pptx — Robert Bateman (14 slides, text only)
// Companion to the Lysosomal Storage Diseases block. Content marked beyondLecture is board-standard material not on the slides.

const algoSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Approach to a suspected lysosomal storage disease: first name the dominant pattern (neurodegeneration, visceral and bone, demyelination, painful neuropathy with vascular disease, mucopolysaccharidosis phenotype, or floppy infant with cardiomegaly), then use a discriminator to pick the disease, then confirm with enzyme assay, biomarker or genetic testing">
<style>
.al-t{fill:var(--ink);font-size:13px;font-weight:700}
.al-s{fill:var(--muted);font-size:11px}
.al-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.al-d{fill:var(--c1);font-size:11px;font-weight:700}
.al-box{stroke:var(--line);stroke-width:1.2}
</style>
<defs><marker id="al-a" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="var(--ink)"/></marker></defs>
<text class="al-t" x="340" y="18" text-anchor="middle">Step 1: name the pattern · Step 2: find the discriminator · Step 3: confirm</text>
<rect class="al-box" x="14" y="34" width="210" height="104" rx="10" fill="var(--fill2)"/>
<text class="al-b" x="119" y="52" text-anchor="middle">INFANT NEURO-REGRESSION</text>
<text class="al-s" x="119" y="68" text-anchor="middle">startle, cherry-red macula</text>
<text class="al-s" x="24" y="88">no organomegaly →</text><text class="al-d" x="132" y="88">Tay-Sachs</text>
<text class="al-s" x="24" y="104">+ organ/bone storage →</text><text class="al-d" x="158" y="104">Sandhoff</text>
<text class="al-s" x="24" y="120">+ massive HSM, foam →</text><text class="al-d" x="158" y="120">NP-A</text>
<rect class="al-box" x="234" y="34" width="210" height="104" rx="10" fill="var(--fill3)"/>
<text class="al-b" x="339" y="52" text-anchor="middle">VISCERAL ± BONE, NO CNS</text>
<text class="al-s" x="339" y="68" text-anchor="middle">hepatosplenomegaly, cytopenias</text>
<text class="al-s" x="244" y="88">bone crises, flask femur →</text><text class="al-d" x="244" y="102">Gaucher type 1</text>
<text class="al-s" x="244" y="118">lung disease, lipids →</text><text class="al-d" x="376" y="118">NP-B</text>
<rect class="al-box" x="454" y="34" width="212" height="104" rx="10" fill="var(--fill4)"/>
<text class="al-b" x="560" y="52" text-anchor="middle">PAIN + VASCULAR (boy)</text>
<text class="al-s" x="560" y="68" text-anchor="middle">burning hands/feet, no sweat,</text>
<text class="al-s" x="560" y="82" text-anchor="middle">angiokeratomas, corneal whorls</text>
<text class="al-d" x="560" y="104" text-anchor="middle">Fabry (X-linked)</text>
<text class="al-s" x="560" y="124" text-anchor="middle">later: kidney, LVH, stroke</text>
<rect class="al-box" x="14" y="150" width="210" height="104" rx="10" fill="var(--fill1)"/>
<text class="al-b" x="119" y="168" text-anchor="middle">TODDLER LOSES WALKING</text>
<text class="al-s" x="119" y="184" text-anchor="middle">central + peripheral nerve;</text>
<text class="al-s" x="119" y="198" text-anchor="middle">symmetric white-matter MRI</text>
<text class="al-d" x="119" y="220" text-anchor="middle">Metachromatic leukodystrophy</text>
<text class="al-s" x="119" y="240" text-anchor="middle">(demyelination, not GM2 storage)</text>
<rect class="al-box" x="234" y="150" width="210" height="104" rx="10" fill="var(--fill1)"/>
<text class="al-b" x="339" y="168" text-anchor="middle">SCHOOL-AGE CLUMSINESS</text>
<text class="al-s" x="339" y="184" text-anchor="middle">ataxia, dystonia, dysarthria,</text>
<text class="al-s" x="339" y="198" text-anchor="middle">dysphagia</text>
<text class="al-d" x="339" y="220" text-anchor="middle">Niemann-Pick C</text>
<text class="al-s" x="339" y="240" text-anchor="middle">vertical supranuclear gaze palsy</text>
<rect class="al-box" x="454" y="150" width="212" height="104" rx="10" fill="var(--fill5)"/>
<text class="al-b" x="560" y="168" text-anchor="middle">COARSE FACIES + DYSOSTOSIS</text>
<text class="al-s" x="464" y="188">corneal clouding, AR →</text><text class="al-d" x="600" y="188">Hurler</text>
<text class="al-s" x="464" y="204">clear corneas, boy →</text><text class="al-d" x="590" y="204">Hunter</text>
<text class="al-s" x="464" y="220">skeletal at birth, gums →</text><text class="al-d" x="610" y="220">I-cell</text>
<text class="al-s" x="560" y="242" text-anchor="middle">(I-cell: plasma enzymes HIGH)</text>
<rect class="al-box" x="14" y="266" width="320" height="70" rx="10" fill="var(--fill2)"/>
<text class="al-b" x="174" y="284" text-anchor="middle">FLOPPY INFANT + BIG HEART</text>
<text class="al-s" x="174" y="302" text-anchor="middle">hypotonia, macroglossia, hypertrophic</text>
<text class="al-s" x="174" y="316" text-anchor="middle">cardiomyopathy, normal glucose →</text>
<text class="al-d" x="174" y="330" text-anchor="middle">Pompe (GSD II)</text>
<rect class="al-box" x="346" y="266" width="320" height="70" rx="10" fill="var(--fill3)"/>
<text class="al-b" x="506" y="284" text-anchor="middle">CONFIRM</text>
<text class="al-s" x="506" y="302" text-anchor="middle">enzyme assay (leukocytes, dried blood spot)</text>
<text class="al-s" x="506" y="316" text-anchor="middle">biomarker (lyso-Gb1, lyso-Gb3, urine GAGs, sulfatides)</text>
<text class="al-s" x="506" y="330" text-anchor="middle">molecular genetic testing</text>
<text class="al-s" x="340" y="364" text-anchor="middle">Where the substrate is made decides where disease shows: neurons (gangliosides), macrophages (glucocerebroside,</text>
<text class="al-s" x="340" y="380" text-anchor="middle">sphingomyelin), myelin (sulfatide), connective tissue (GAGs), vessels and nerves (Gb3), muscle and heart (glycogen)</text>
</svg>`

export default {
  summary: [
    'LSDs look different from one another because each stored substance builds up where it is **made or turned over fastest**. Approach an unfamiliar case in three steps: **(1) name the dominant pattern** (neurodegeneration, hepatosplenomegaly ± bone disease, demyelination, painful neuropathy with vascular disease, mucopolysaccharidosis phenotype, floppy infant with a big heart), **(2) use a distinctive finding to narrow it**, **(3) confirm** by **enzyme assay, biomarker and/or molecular genetic testing**.',
    '**Infant who was normal, then regresses, with exaggerated startle and a cherry-red macula:** **Tay-Sachs** if liver and spleen are **normal**; **Sandhoff** if there is visceral or skeletal involvement; **Niemann-Pick A** if **marked hepatosplenomegaly** (and lung involvement).',
    '**No primary CNS disease:** **Gaucher type 1** (massive spleen, anemia, thrombocytopenia, **bone crises, Erlenmeyer flask**) and **Niemann-Pick B** (hepatosplenomegaly, thrombocytopenia, abnormal lipids, **progressive lung disease**, survival into adulthood). **Fabry**: boy with **heat-triggered burning hand/foot pain**, **hypohidrosis**, GI cramps, **angiokeratomas**, **corneal verticillata**, later renal failure, LVH, arrhythmia, stroke.',
    '**Toddler losing the ability to walk** with central and peripheral nerve signs and symmetric white-matter MRI changes = **MLD** (demyelination). **School-age child with clumsiness, ataxia, dystonia and vertical supranuclear gaze palsy** = **Niemann-Pick C**.',
    '**Coarse facies + organomegaly + dysostosis multiplex + airway/hearing/valve disease** = MPS: **Hurler** (corneal clouding) vs **Hunter** (clear corneas, X-linked boy). **I-cell**: Hurler-like but **skeletal disease at birth**, gingival thickening. **Pompe**: **floppy infant + hypertrophic cardiomyopathy**, normal glucose.',
  ],
  sections: [
    {
      id: 'approach',
      title: 'How to recognize an LSD',
      nodes: [
        {
          type: 'p',
          text: 'Memorizing enzyme–disease pairs isn\'t enough to solve a case. The lecture\'s method is to **identify the dominant clinical pattern first**, because the stored material accumulates preferentially in different tissues, and **then** use distinctive findings to narrow the diagnosis. The final step is always laboratory confirmation.',
        },
        { type: 'svg', title: 'Pattern → discriminator → confirmation', svg: algoSvg },
      ],
    },
    {
      id: 'neuro',
      title: 'Neurodegenerative infant: Tay-Sachs, Sandhoff, Niemann-Pick A',
      nodes: [
        {
          type: 'table',
          title: 'Three infants who look alike at first',
          head: ['', 'Tay-Sachs', 'Sandhoff', 'Niemann-Pick A'],
          rows: [
            ['Typical onset', 'Normal early infancy; apparent at **~3–6 months**', 'Severe infantile form: first year', 'Hepatosplenomegaly in the **first several months**'],
            ['Neurologic course', 'Less active, stops progressing; difficulty sitting, weakness, **exaggerated startle**; later spasticity, seizures, visual loss, unresponsiveness', 'Almost identical to Tay-Sachs: loses motor skills, hypotonia, exaggerated startle, seizures, visual loss', 'Initially acquires some milestones, then **progressive hypotonia** and **profound neurologic deterioration**'],
            ['Cherry-red macula', 'Yes', 'May be present', 'May be present'],
            ['**Liver/spleen**', '**Not enlarged**', '**May be enlarged**; some have **skeletal abnormalities**', '**Marked, increasing hepatosplenomegaly**'],
            ['Other', '—', 'Systemic storage disease', 'Poor growth, feeding difficulty, **recurrent respiratory problems**'],
            ['Outcome', 'Death in early childhood', 'Death in early childhood', '**Rapidly progressive; early death**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The organ exam is the discriminator',
          text: 'In an infant with neurodegeneration and a cherry-red macula, **palpate the abdomen**. A normal liver and spleen = **Tay-Sachs**. Organomegaly or bone changes = **Sandhoff** (Hex A **and** B missing, so globoside also stores in viscera). **Massive** hepatosplenomegaly with foam cells and lung involvement = **Niemann-Pick A** (acid sphingomyelinase).',
        },
      ],
    },
    {
      id: 'visceral',
      title: 'Visceral and bone disease: Gaucher and Niemann-Pick B',
      nodes: [
        {
          type: 'p',
          text: '**Gaucher type 1** (the most common form): a 10-year-old with **increasing abdominal enlargement**, **easy bruising**, **fatigue** and **intermittent leg pain**. **Massive splenomegaly**, moderate hepatomegaly, **thrombocytopenia and anemia**. Episodes of **severe deep bone pain**; x-rays show an **Erlenmeyer-flask deformity** of the distal femur. The pattern points to storage in **macrophages of spleen, liver and marrow**, not a primarily neurologic disease. Bone findings include **osteopenia, bone infarction, osteonecrosis, painful bone crises and fractures**.',
        },
        {
          type: 'p',
          text: '**Niemann-Pick B** (chronic visceral form): a child, adolescent or adult with **persistent hepatosplenomegaly**, often **thrombocytopenia**, **abnormal lipid levels** and **progressive pulmonary disease**. Neurologic function is **relatively preserved**, and patients may **survive well into adulthood**. Types A and B share the defect (**acid sphingomyelinase**) and the **lipid-laden foam cells**; they differ in residual activity and therefore CNS involvement.',
        },
        {
          type: 'table',
          title: 'Gaucher 1 vs Niemann-Pick B',
          head: ['', 'Gaucher type 1', 'Niemann-Pick B'],
          rows: [
            ['Enzyme', 'Glucocerebrosidase', 'Acid sphingomyelinase'],
            ['Storage cell', '"**Crumpled tissue paper**" Gaucher cells', '**Foamy** lipid-laden macrophages'],
            ['Distinctive', '**Bone crises, Erlenmeyer flask, osteonecrosis**', '**Interstitial lung disease**, **abnormal lipids**'],
            ['Shared', 'Hepatosplenomegaly, thrombocytopenia, no primary CNS disease', 'Same'],
            ['Biomarker (beyond)', '**Lyso-Gb1** (glucosylsphingosine)', 'Lyso-sphingomyelin'],
          ],
        },
      ],
    },
    {
      id: 'fabry',
      title: 'Fabry disease: pain first, organs later',
      nodes: [
        {
          type: 'p',
          text: 'A **10-year-old boy** has recurrent episodes of **severe burning pain in his hands and feet**, worst with **exercise, fever, hot weather** or anything that raises body temperature. He **doesn\'t sweat normally** and has frequent **abdominal cramping or diarrhea**. Exam: clusters of small **dark red-purple papules** around the **lower abdomen, groin or upper thighs** (**angiokeratomas**). Slit lamp: **cornea verticillata**, a whorl-like pattern of corneal deposits that barely affects vision.',
        },
        {
          type: 'list',
          items: [
            'These early findings can precede the serious complications by **many years**.',
            'Later: **proteinuria → progressive renal failure**, **left ventricular hypertrophy and cardiomyopathy**, **arrhythmias**, **premature stroke**.',
            'The classic phenotype begins in **childhood or adolescence in males** (X-linked).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why heat triggers the pain',
          text: 'Gb3 accumulates in small nerve fibers, dorsal root ganglia and the vessels that supply them, and damages **sweat glands** and autonomic fibers. Patients can\'t sweat to dump heat, so temperature rises, and the damaged small fibers fire painfully (**acroparesthesia crises**). A young man with **unexplained proteinuria, LVH or stroke** should prompt the question about childhood pain.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'demyelin',
      title: 'Demyelination and movement disorder: MLD and Niemann-Pick C',
      nodes: [
        {
          type: 'p',
          text: '**Metachromatic leukodystrophy:** a previously healthy **2-year-old** begins walking less steadily and falls often. Over months, the parents notice the child is **losing** motor skills rather than just developing slowly; walking becomes impossible. Weakness, abnormal tone and incoordination progress; speech and cognition deteriorate. Both **central and peripheral** nervous systems are involved: **peripheral neuropathy**, spasticity, paralysis, seizures, swallowing difficulty, visual impairment. **MRI: progressive, usually symmetric cerebral white-matter abnormalities.**',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'MLD vs Tay-Sachs',
          text: 'Both cause regression, but the pathology differs. Tay-Sachs is **neuronal GM2 storage** (gray matter, cherry-red spot, startle in infancy). MLD is **progressive demyelination** from sulfatide toxicity to oligodendrocytes and Schwann cells (white matter plus **peripheral neuropathy**, usually starting after walking is achieved).',
        },
        {
          type: 'p',
          text: '**Niemann-Pick type C:** an **8-year-old** who developed normally begins having **trouble at school** and becomes **increasingly clumsy**: difficulty running, unsteady gait, then **ataxia and dystonia**. Speech slows and **swallowing becomes progressively difficult**. On exam the child has particular difficulty **voluntarily moving the eyes up and down**: a **vertical supranuclear gaze palsy**, one of the most characteristic findings in NPC.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Supranuclear"',
          text: 'Voluntary vertical saccades fail, but the eyes still move vertically with the **doll\'s-head (oculocephalic) maneuver**, so the cranial nerve nuclei and muscles work: the lesion is **above** the nuclei (midbrain gaze centers). Other causes of vertical supranuclear gaze palsy: **progressive supranuclear palsy** (adults) and Parinaud syndrome (pineal tumors).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'mps',
      title: 'Coarse facies: Hurler, Hunter, I-cell',
      nodes: [
        {
          type: 'table',
          title: 'Three Hurler-like presentations',
          head: ['', 'Hurler (MPS I, severe)', 'Hunter (MPS II)', 'I-cell disease'],
          rows: [
            ['Onset', 'Normal-appearing newborn; problems through the **first year**', 'Gradual coarsening; e.g., **4-year-old boy**', '**Very early**; skeletal disease **obvious at birth** or early infancy'],
            ['Face', 'Coarse: frontal bossing, broad depressed nasal bridge, thick lips, **large tongue**', 'Coarse: **macrocephaly**, broad nose, thick lips, **macroglossia**', 'Coarse; **gingival thickening**'],
            ['Body', 'Hepatosplenomegaly, umbilical/inguinal **hernias**, short trunk, **thoracolumbar kyphosis/gibbus**, abnormal vertebrae, joint stiffness, poor growth', 'Hepatosplenomegaly, joint stiffness, short stature, **deep hoarse voice**', 'Severe skeletal abnormalities: thoracic deformity, kyphosis, **hip dislocation, clubfeet**, abnormal long bones; hernias; **restricted joint mobility**'],
            ['Airway, ears, heart', 'Recurrent respiratory/ear infections, **chronic upper-airway obstruction**, **hearing loss**, **valvular disease**', 'Recurrent ear and respiratory infections, hearing loss, valvular disease', 'Recurrent respiratory infections, hearing loss, **cardiopulmonary complications**'],
            ['Eyes', '**Corneal clouding**', '**No corneal clouding**', '(Clouding may occur; beyond)'],
            ['Development', 'Initially near normal, then slows → progressive intellectual disability', 'Variable: some develop delay and behavioral problems; **others keep normal intelligence**', 'Marked motor delay, profound growth failure, developmental disability'],
            ['Inheritance', 'AR', '**X-linked** (classic patient is **male**)', 'AR (beyond)'],
            ['Key lab', 'Low α-L-iduronidase; urine GAGs', 'Low IDS; urine GAGs', '**Lysosomal enzymes HIGH in plasma** (mis-targeted)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Name the category first',
          text: 'Coarse facies, organomegaly, **dysostosis multiplex**, joint abnormalities, airway disease, hearing loss and cardiac disease together = **a mucopolysaccharidosis**. Then: **corneas** (Hurler cloudy, Hunter clear), **sex/inheritance** (Hunter = boy), **age at skeletal onset** (I-cell = at birth) and **plasma enzyme levels** (I-cell = high).',
        },
      ],
    },
    {
      id: 'pompe',
      title: 'Floppy infant with a big heart: Pompe disease',
      nodes: [
        {
          type: 'p',
          text: 'A **3-month-old** has **poor feeding, a weak cry**, difficulty gaining weight and decreased spontaneous movement; the parents say the baby feels "**floppy**." Exam: **marked generalized hypotonia** and weakness with poor head control; the **tongue may be enlarged**, and feeding is hard because facial and swallowing muscles are weak. Chest imaging shows **marked cardiomegaly**; echo shows **hypertrophic cardiomyopathy**. **Tachypnea** and progressive respiratory difficulty come from **respiratory muscle weakness**. The **liver may be enlarged**, but that is **largely from cardiac failure**, not primary glycogen storage in hepatocytes.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The combination to remember',
          text: '**Severe infantile hypotonia + hypertrophic cardiomyopathy** = classic infantile-onset **Pompe** (acid α-glucosidase; **lysosomal glycogen**). **Glucose, lactate and lipids are normal** because cytosolic glycogen metabolism is intact. Other floppy-infant causes (spinal muscular atrophy, congenital myopathies, hypothyroidism) don\'t give a huge heart. ECG: **short PR, very large QRS** (beyond). Treat early with **enzyme replacement**.',
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'According to the lecture, what is the first step when approaching an unfamiliar case of possible lysosomal storage disease?',
      choices: [
        { text: 'Order an enzyme panel for every LSD', why: 'Testing comes last, guided by the clinical pattern.' },
        { text: 'Identify the dominant clinical pattern (neurodegeneration, organomegaly, bone, demyelination, vascular, MPS)', why: 'Correct.' },
        { text: 'Start enzyme replacement empirically', why: 'Treatment depends on the specific diagnosis.' },
        { text: 'Obtain a brain MRI in every case', why: 'Useful for some patterns (MLD) but not the first step for all.' },
        { text: 'Check the newborn screen only', why: 'Many LSDs aren\'t on newborn screens, and the screen doesn\'t replace clinical recognition.' },
      ],
      answer: 1,
      explanation: '**Pattern → discriminator → confirmation** (enzyme assay, biomarker, genetics).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'An infant has neurodegeneration, exaggerated startle and a cherry-red macula. Which exam finding best distinguishes Tay-Sachs from Sandhoff disease?',
      choices: [
        { text: 'Presence of seizures', why: 'Both have seizures.' },
        { text: 'Hepatosplenomegaly or skeletal abnormalities', why: 'Correct. Present in some Sandhoff patients, absent in Tay-Sachs.' },
        { text: 'Hypotonia', why: 'Both have hypotonia.' },
        { text: 'Cherry-red macula', why: 'Both can have it.' },
        { text: 'Age at onset', why: 'Both are infantile.' },
      ],
      answer: 1,
      explanation: 'Sandhoff = Tay-Sachs-like syndrome **plus systemic storage** (organomegaly, bone); Tay-Sachs has no organomegaly.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which combination distinguishes Niemann-Pick type A from Tay-Sachs disease?',
      choices: [
        { text: 'Neurodegeneration plus cherry-red macula', why: 'Shared by both.' },
        { text: 'Neurodegeneration, cherry-red macula and marked hepatosplenomegaly', why: 'Correct.' },
        { text: 'Exaggerated startle alone', why: 'Classic for Tay-Sachs; doesn\'t separate them reliably.' },
        { text: 'Corneal clouding', why: 'A Hurler feature.' },
        { text: 'Vertical gaze palsy', why: 'Niemann-Pick C.' },
      ],
      answer: 1,
      explanation: 'NP-A: **neurodegeneration + cherry-red macula + marked HSM**; Tay-Sachs has **no** HSM.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which finding is most characteristic of Niemann-Pick type C?',
      choices: [
        { text: 'Cherry-red macula in early infancy', why: 'Tay-Sachs/NP-A.' },
        { text: 'Vertical supranuclear gaze palsy', why: 'Correct.' },
        { text: 'Erlenmeyer flask deformity', why: 'Gaucher.' },
        { text: 'Angiokeratomas', why: 'Fabry.' },
        { text: 'Corneal clouding', why: 'Hurler.' },
      ],
      answer: 1,
      explanation: '**Vertical supranuclear gaze palsy** in a school-age child with ataxia/dystonia = **NPC**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which situation most typically triggers the extremity pain of Fabry disease?',
      choices: [
        { text: 'Cold exposure', why: 'Heat, not cold, is the classic trigger.' },
        { text: 'Exercise, fever or hot weather that raises body temperature', why: 'Correct.' },
        { text: 'Fasting', why: 'A trigger for fatty acid oxidation disorders.' },
        { text: 'Lactose ingestion', why: 'Galactosemia.' },
        { text: 'Oxidant drugs', why: 'G6PD deficiency.' },
      ],
      answer: 1,
      explanation: 'Heat-triggered burning pain (with **hypohidrosis**) is the classic early Fabry symptom.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'In Gaucher disease type 1, the stored lipid accumulates primarily in:',
      choices: [
        { text: 'Neurons', why: 'Type 1 has no primary CNS involvement.' },
        { text: 'Macrophages of the spleen, liver and bone marrow', why: 'Correct.' },
        { text: 'Oligodendrocytes', why: 'MLD affects myelin.' },
        { text: 'Hepatocytes only', why: 'Storage is in macrophages (Kupffer cells), not hepatocytes.' },
        { text: 'Skeletal myocytes', why: 'Pompe.' },
      ],
      answer: 1,
      explanation: 'Macrophage storage → **HSM, cytopenias, bone disease** without primary neurologic disease.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which feature best separates Niemann-Pick type B from type A?',
      choices: [
        { text: 'Hepatosplenomegaly', why: 'Both have it.' },
        { text: 'Relatively preserved neurologic function and survival into adulthood', why: 'Correct.' },
        { text: 'A different deficient enzyme', why: 'Both lack acid sphingomyelinase.' },
        { text: 'Absence of foam cells', why: 'Both have lipid-laden foam cells.' },
        { text: 'X-linked inheritance', why: 'Both are AR.' },
      ],
      answer: 1,
      explanation: 'Same enzyme; **type B** is a chronic **visceral** form (HSM, lung disease, lipids) with preserved CNS function.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'What is the dominant pathologic process in metachromatic leukodystrophy?',
      choices: [
        { text: 'Neuronal GM2 storage', why: 'That is Tay-Sachs.' },
        { text: 'Progressive demyelination of central and peripheral nerves', why: 'Correct.' },
        { text: 'Cholesterol trapping in lysosomes', why: 'Niemann-Pick C.' },
        { text: 'Macrophage glucocerebroside storage', why: 'Gaucher.' },
        { text: 'Cardiac glycogen storage', why: 'Pompe.' },
      ],
      answer: 1,
      explanation: 'MLD = **demyelination** (sulfatide), with peripheral neuropathy and symmetric white-matter MRI changes.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which feature of the eye best distinguishes Hunter from Hurler syndrome?',
      choices: [
        { text: 'Cherry-red macula in Hunter', why: 'Not an MPS feature.' },
        { text: 'No corneal clouding in Hunter', why: 'Correct.' },
        { text: 'Lens dislocation in Hurler', why: 'That is Marfan/homocystinuria.' },
        { text: 'Retinitis pigmentosa in Hurler', why: 'Refsum.' },
        { text: 'Corneal whorls in Hunter', why: 'Fabry.' },
      ],
      answer: 1,
      explanation: '**Hurler: corneal clouding. Hunter: clear corneas** (and X-linked).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'In infantile Pompe disease, hepatomegaly is mainly due to:',
      choices: [
        { text: 'Primary glycogen storage in hepatocytes', why: 'The lecture specifies this is not the main cause.' },
        { text: 'Congestion from cardiac failure', why: 'Correct.' },
        { text: 'Fatty infiltration from fasting', why: 'Not a feature; glucose is normal.' },
        { text: 'Gaucher cell infiltration', why: 'Gaucher disease.' },
        { text: 'Cirrhosis from abnormal glycogen', why: 'Andersen disease.' },
      ],
      answer: 1,
      explanation: 'Massive **hypertrophic cardiomyopathy** → heart failure → **congestive hepatomegaly**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which statement about I-cell disease compared with Hurler syndrome is correct?',
      choices: [
        { text: 'I-cell skeletal disease appears later than in Hurler', why: 'It may be obvious at birth.' },
        { text: 'I-cell skeletal disease may be obvious at birth, and the biochemical defect is mis-targeting of many enzymes', why: 'Correct.' },
        { text: 'I-cell is caused by α-L-iduronidase deficiency', why: 'That is Hurler.' },
        { text: 'I-cell has low plasma lysosomal enzymes', why: 'Plasma levels are high because enzymes are secreted.' },
        { text: 'I-cell is X-linked', why: 'It is AR.' },
      ],
      answer: 1,
      explanation: 'I-cell looks like severe MPS, but the problem is **mannose-6-phosphate targeting**, and skeletal disease is very early.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which test is part of confirming a suspected lysosomal storage disease?',
      choices: [
        { text: 'Sweat chloride', why: 'For cystic fibrosis.' },
        { text: 'Enzyme assay, biomarker and/or molecular genetic testing', why: 'Correct. The lecture\'s confirmation step.' },
        { text: 'Hemoglobin electrophoresis', why: 'For hemoglobinopathies.' },
        { text: 'Glucose tolerance test', why: 'For diabetes.' },
        { text: 'CSF glucose', why: 'For GLUT1 deficiency.' },
      ],
      answer: 1,
      explanation: 'Confirm with **enzyme activity** (leukocytes, dried blood spots), **biomarkers** (e.g., lyso-Gb1, urine GAGs) and **genetics**.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 9-month-old girl was smiling and rolling over at 4 months but now can\'t sit, has weak truncal tone and jerks violently whenever a door slams. Fundoscopy shows bilateral cherry-red spots. Her liver and spleen are not palpable, and skeletal survey is normal. Which enzyme subunit is most likely defective?',
      choices: [
        { text: 'β subunit of hexosaminidase (HEXB)', why: 'Sandhoff often adds organomegaly or skeletal findings.' },
        { text: 'α subunit of hexosaminidase A (HEXA)', why: 'Correct. Tay-Sachs.' },
        { text: 'Acid sphingomyelinase', why: 'NP-A has marked hepatosplenomegaly.' },
        { text: 'Arylsulfatase A', why: 'MLD presents after walking with demyelination.' },
        { text: 'Acid α-glucosidase', why: 'Pompe: cardiomegaly, no cherry-red spot.' },
      ],
      answer: 1,
      explanation: 'Regression from ~3–6 months, **startle**, **cherry-red macula**, **no organomegaly** = **Tay-Sachs**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'An 8-month-old boy has developmental regression, hypotonia, an exaggerated startle response and cherry-red maculae. Unlike his cousin with a "similar" disease, he also has hepatosplenomegaly and mild skeletal changes on x-ray. Which substances accumulate?',
      choices: [
        { text: 'GM2 ganglioside only', why: 'Tay-Sachs lacks visceral storage.' },
        { text: 'GM2 ganglioside and globoside', why: 'Correct. Sandhoff (Hex A and B lost).' },
        { text: 'Sphingomyelin', why: 'NP-A would show massive HSM, foam cells and lung involvement; startle and bone changes favor Sandhoff.' },
        { text: 'Heparan and dermatan sulfate', why: 'MPS: coarse facies, dysostosis; no cherry-red spot.' },
        { text: 'Sulfatide', why: 'MLD.' },
      ],
      answer: 1,
      explanation: 'Tay-Sachs-like syndrome **plus visceral/skeletal storage** = **Sandhoff**: **GM2 + globoside**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 17-year-old girl is evaluated for easy bruising and a "full belly." Her spleen extends to the pelvis, and the liver is moderately enlarged. Platelets are 54,000/μL and Hb 10.2 g/dL. She has had two episodes of excruciating hip pain with fever. Neurologic exam is normal. Which test is the best next step to confirm the diagnosis?',
      choices: [
        { text: 'Glucocerebrosidase activity in leukocytes', why: 'Correct. Gaucher type 1.' },
        { text: 'Hexosaminidase A activity', why: 'Tay-Sachs is neurologic.' },
        { text: 'Sweat chloride', why: 'Cystic fibrosis.' },
        { text: 'Urine sulfatides', why: 'MLD.' },
        { text: 'Hemoglobin electrophoresis only', why: 'Sickle cell can cause bone crises, but it doesn\'t cause massive splenomegaly in a teenager (autosplenectomy).' },
      ],
      answer: 0,
      explanation: 'Massive **splenomegaly + cytopenias + bone crises**, normal neuro exam = **Gaucher 1** → **glucocerebrosidase assay** (± lyso-Gb1, genetics).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 34-year-old man has had hepatosplenomegaly since childhood and mild thrombocytopenia. He now has progressive dyspnea with interstitial changes on chest CT and a low HDL with high triglycerides. Neurologic exam is normal. Bone marrow shows foamy lipid-laden macrophages. Which enzyme is deficient?',
      choices: [
        { text: 'Glucocerebrosidase', why: 'Gaucher cells look like crumpled tissue paper, and lung disease with lipid abnormalities favors NP-B.' },
        { text: 'Acid sphingomyelinase', why: 'Correct. Niemann-Pick type B.' },
        { text: 'NPC1', why: 'NPC is neurologic.' },
        { text: 'α-Galactosidase A', why: 'Fabry: pain, angiokeratomas, renal, cardiac.' },
        { text: 'Acid α-glucosidase', why: 'Pompe.' },
      ],
      answer: 1,
      explanation: '**NP-B**: chronic **visceral** form with HSM, thrombocytopenia, **abnormal lipids**, **progressive lung disease**, preserved neuro function, foam cells.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 26-year-old man has new proteinuria (2 g/day) and left ventricular hypertrophy on echo; BP is normal. On questioning, he recalls burning pain in his hands and feet during fevers as a boy and has never sweated much. He has small dark red papules over his groin. Which diagnosis explains all of this?',
      choices: [
        { text: 'Hypertensive heart and kidney disease', why: 'His blood pressure is normal, and it doesn\'t explain the pain, hypohidrosis or skin lesions.' },
        { text: 'Fabry disease', why: 'Correct. Early pain/skin findings precede renal and cardiac disease by years.' },
        { text: 'Gaucher disease', why: 'No organomegaly or bone disease.' },
        { text: 'Hunter syndrome', why: 'Would have coarse facies and dysostosis from childhood.' },
        { text: 'Amyloidosis', why: 'Can cause proteinuria and LVH but not childhood acroparesthesias and angiokeratomas.' },
      ],
      answer: 1,
      explanation: 'Childhood **acroparesthesias + hypohidrosis + angiokeratomas**, then **proteinuria and LVH** = **Fabry**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 26-month-old who walked at 14 months now falls frequently and can no longer walk. Reflexes are reduced in the legs, nerve conduction is slowed, and MRI shows symmetric periventricular white-matter changes. Which statement about his disease is most accurate?',
      choices: [
        { text: 'It is caused by neuronal GM2 storage', why: 'That is Tay-Sachs, an infant disease with a cherry-red spot.' },
        { text: 'It is a demyelinating disorder involving both central and peripheral nerves', why: 'Correct. MLD (arylsulfatase A).' },
        { text: 'It is X-linked', why: 'MLD is AR (X-ALD is X-linked but has adrenal insufficiency).' },
        { text: 'It mainly affects macrophages of the spleen', why: 'That is Gaucher.' },
        { text: 'It causes vertical gaze palsy', why: 'Niemann-Pick C.' },
      ],
      answer: 1,
      explanation: '**MLD (late-infantile)**: loss of walking, **peripheral neuropathy**, symmetric white-matter changes: **demyelination**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 2-year-old has recurrent ear infections, noisy breathing during sleep and an umbilical hernia. Over the past year his features have coarsened (frontal bossing, depressed nasal bridge, thick lips, large tongue). He has a gibbus deformity, stiff joints, hepatosplenomegaly and a heart murmur. Slit lamp shows hazy corneas. What is the inheritance pattern of his disorder?',
      choices: [
        { text: 'X-linked recessive', why: 'Hunter (X-linked) lacks corneal clouding.' },
        { text: 'Autosomal recessive', why: 'Correct. Hurler syndrome (MPS I).' },
        { text: 'Autosomal dominant', why: 'MPS disorders are recessive.' },
        { text: 'Mitochondrial', why: 'Not an MPS mechanism.' },
        { text: 'Mostly de novo dominant', why: 'Not the pattern for Hurler.' },
      ],
      answer: 1,
      explanation: 'MPS phenotype + **corneal clouding** = **Hurler (α-L-iduronidase), autosomal recessive**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 3-month-old has a weak cry, poor feeding and decreased movement. She is profoundly hypotonic with poor head control and an enlarged tongue. Chest x-ray shows a massive cardiac silhouette; echo shows hypertrophic cardiomyopathy. Glucose, lactate and triglycerides are normal. Where does the abnormal metabolite accumulate?',
      choices: [
        { text: 'Cytosol of hepatocytes', why: 'Liver GSDs cause hypoglycemia; glucose is normal here.' },
        { text: 'Lysosomes of cardiac and skeletal muscle', why: 'Correct. Pompe (acid α-glucosidase).' },
        { text: 'Mitochondria', why: 'Mitochondrial disease would usually raise lactate.' },
        { text: 'Peroxisomes', why: 'Peroxisomal disorders (Zellweger, X-ALD) don\'t present this way.' },
        { text: 'Endoplasmic reticulum', why: 'Not the site.' },
      ],
      answer: 1,
      explanation: '**Floppy infant + hypertrophic cardiomyopathy + normal glucose** = **Pompe**: glycogen in **lysosomes**.',
      omm: false,
    },
  ],
}
