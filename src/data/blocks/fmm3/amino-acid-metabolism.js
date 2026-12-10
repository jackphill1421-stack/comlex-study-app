// Source: FMM3/Biochemistry_export (1).zip › Amino Acid Metabolism DSR (10-6 8am).pptx — FMM3 Biochemistry (38 slides)
// Content marked beyondLecture is board-standard material not on the slides. Patient-photo slides are not reproduced.

const skelSvg = `<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fates of amino acid carbon skeletons. Seven entry points: pyruvate (Ala, Ser, Gly, Cys, Thr, Trp), acetyl-CoA (Leu, Ile, Thr, Trp), acetoacetyl-CoA (Leu, Lys, Phe, Tyr, Trp), alpha-ketoglutarate (Glu, Gln, Pro, Arg, His), succinyl-CoA via propionyl-CoA (Val, Ile, Met, Thr), fumarate (Phe, Tyr) and oxaloacetate (Asp, Asn). Pyruvate and the TCA intermediates can make oxaloacetate and glucose; acetyl-CoA and acetoacetyl-CoA cannot, because pyruvate dehydrogenase is irreversible and both acetyl carbons leave the TCA cycle as CO2. Leucine and lysine are purely ketogenic; isoleucine, phenylalanine, tyrosine, tryptophan and threonine are both; the rest are glucogenic."><defs><marker id="ck-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="var(--muted)"/></marker></defs><style>.ck-t{fill:var(--ink);font-size:13px;font-weight:700}.ck-n{fill:var(--ink);font-size:12px;font-weight:700}.ck-a{font-size:11.5px;font-weight:700}.ck-s{fill:var(--muted);font-size:10.5px}</style>
<text class="ck-t" x="340" y="18" text-anchor="middle">Where amino acid carbon skeletons enter</text>
<rect x="55.0" y="57" width="110" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="110" y="74" text-anchor="middle">Pyruvate</text>
<rect x="305.0" y="57" width="110" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ck-n" x="360" y="74" text-anchor="middle">Acetyl-CoA</text>
<rect x="495.0" y="57" width="150" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ck-n" x="570" y="74" text-anchor="middle">Acetoacetyl-CoA</text>
<text class="ck-a" x="110" y="46" text-anchor="middle"><tspan style="fill:var(--c3)">Ala</tspan> <tspan style="fill:var(--c3)">Ser</tspan> <tspan style="fill:var(--c3)">Gly</tspan> <tspan style="fill:var(--c3)">Cys</tspan> <tspan style="fill:var(--c4)">Thr</tspan> <tspan style="fill:var(--c4)">Trp</tspan></text>
<text class="ck-a" x="360" y="46" text-anchor="middle"><tspan style="fill:var(--c1)">Leu</tspan> <tspan style="fill:var(--c4)">Ile</tspan> <tspan style="fill:var(--c4)">Thr</tspan> <tspan style="fill:var(--c4)">Trp</tspan></text>
<text class="ck-a" x="570" y="46" text-anchor="middle"><tspan style="fill:var(--c1)">Leu</tspan> <tspan style="fill:var(--c1)">Lys</tspan> <tspan style="fill:var(--c4)">Phe</tspan> <tspan style="fill:var(--c4)">Tyr</tspan> <tspan style="fill:var(--c4)">Trp</tspan></text>
<line x1="165" y1="70" x2="303" y2="70" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ck-ar)"/>
<text class="ck-s" x="234" y="62" text-anchor="middle">PDH</text>
<text class="ck-s" x="234" y="90" text-anchor="middle">irreversible</text>
<line x1="495" y1="70" x2="417" y2="70" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ck-ar)"/>
<text class="ck-s" x="570" y="100" text-anchor="middle">ketone bodies</text>
<circle cx="360" cy="236" r="86" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="ck-s" x="360" y="240" text-anchor="middle">TCA cycle</text>
<line x1="360" y1="84" x2="360" y2="140" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ck-ar)"/>
<rect x="317.0" y="139" width="86" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="360" y="156" text-anchor="middle">Citrate</text>
<rect x="415.0" y="195" width="70" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="450" y="212" text-anchor="middle">α-KG</text>
<rect x="395.0" y="259" width="110" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="450" y="276" text-anchor="middle">Succinyl-CoA</text>
<rect x="315.0" y="309" width="90" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="360" y="326" text-anchor="middle">Fumarate</text>
<rect x="235.0" y="223" width="70" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="ck-n" x="270" y="240" text-anchor="middle">OAA</text>
<text class="ck-a" x="492" y="212" text-anchor="start"><tspan style="fill:var(--c3)">Glu</tspan> <tspan style="fill:var(--c3)">Gln</tspan> <tspan style="fill:var(--c3)">Pro</tspan> <tspan style="fill:var(--c3)">Arg</tspan> <tspan style="fill:var(--c3)">His</tspan></text>
<text class="ck-a" x="510" y="276" text-anchor="start"><tspan style="fill:var(--c3)">Val</tspan> <tspan style="fill:var(--c4)">Ile</tspan> <tspan style="fill:var(--c3)">Met</tspan> <tspan style="fill:var(--c4)">Thr</tspan></text>
<text class="ck-s" x="510" y="292" text-anchor="start">via propionyl-CoA →</text>
<text class="ck-s" x="510" y="306" text-anchor="start">methylmalonyl-CoA</text>
<text class="ck-a" x="410" y="352" text-anchor="start"><tspan style="fill:var(--c4)">Phe</tspan> <tspan style="fill:var(--c4)">Tyr</tspan></text>
<text class="ck-a" x="226" y="214" text-anchor="end"><tspan style="fill:var(--c3)">Asp</tspan> <tspan style="fill:var(--c3)">Asn</tspan></text>
<rect x="50.0" y="223" width="120" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ck-n" x="110" y="240" text-anchor="middle">Glucose</text>
<line x1="234" y1="236" x2="172" y2="236" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ck-ar)"/>
<text class="ck-s" x="203" y="256" text-anchor="middle">PEPCK →</text>
<text class="ck-s" x="203" y="270" text-anchor="middle">gluconeogenesis</text>
<line x1="110" y1="84" x2="110" y2="220" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#ck-ar)"/>
<text class="ck-s" x="118" y="150" text-anchor="start">via OAA</text>
<text class="ck-s" x="470" y="124" text-anchor="middle">2 C in → 2 CO₂ out: no net OAA</text>
<rect x="20" y="320" width="12" height="12" rx="2" fill="var(--c3)"/>
<text class="ck-s" x="38" y="330" text-anchor="start">glucogenic</text>
<rect x="20" y="338" width="12" height="12" rx="2" fill="var(--c4)"/>
<text class="ck-s" x="38" y="348" text-anchor="start">both: Ile Phe Tyr Trp Thr</text>
<rect x="20" y="356" width="12" height="12" rx="2" fill="var(--c1)"/>
<text class="ck-s" x="38" y="366" text-anchor="start">ketogenic only: Leu Lys</text>
</svg>`;

export default {
  summary: [
    '**Absorption**: Na⁺–amino acid **secondary active** cotransport plus the Na⁺-independent **L-system** (branched-chain and aromatic). Defects show up in **gut and kidney**: **Hartnup** (neutral AA transporter → **Trp** loss → **niacin** deficiency → **pellagra**: diarrhea, dermatitis, dementia; treat high-protein diet + niacin) and **cystinuria** (**C**ystine, **O**rnithine, **L**ysine, **A**rginine → **cystine staghorn stones**; hydrate, alkalinize urine).',
    '**Carbon skeletons** enter at **7 points**: pyruvate, acetyl-CoA, acetoacetyl-CoA, α-KG, succinyl-CoA, fumarate, OAA. **Ketogenic** skeletons (acetyl-CoA/acetoacetate) cannot make glucose because **PDH is irreversible** and both acetyl carbons leave the TCA cycle as CO₂. **Only Leu and Lys are purely ketogenic**; **Ile, Phe, Tyr, Trp, Thr** are both.',
    '**Sulfur AAs**: Met → SAM → homocysteine → (**cystathionine β-synthase, B6**) → cystathionine → **cysteine**. **Homocystinuria** (CBS deficiency): ↑homocysteine/Met → **thrombosis, atherosclerosis, stroke**, intellectual disability, osteoporosis, **lens dislocation (downward)**, marfanoid habitus; treat **B6**, B12, **betaine**, low-Met diet, add Cys. **Propionyl-CoA** (from **V**al, **O**dd-chain FA, **M**et, **I**le, **T**hr) → methylmalonyl-CoA → (**mutase, B12**) → succinyl-CoA; mutase deficiency = **methylmalonic acidemia** (metabolic acidosis).',
    '**BCAA**: transamination → **BCKDC** (needs **thiamine**, lipoate, CoA, FAD, NAD⁺) → **maple syrup urine disease**: sweet urine, **neurotoxicity/cerebral edema in the first days**, **Leu** most toxic; restrict Val, Ile, Leu + **thiamine**.',
    '**Aromatic**: **PKU** (phenylalanine hydroxylase, or **BH4**/dihydropteridine reductase defects): **musty/mousy odor**, fair skin (↓melanin), severe intellectual disability; **low-Phe diet**, **avoid aspartame**, **Tyr becomes essential**; BH4 forms also ↓dopamine/serotonin (↑prolactin). **Alkaptonuria** (homogentisate oxidase): **urine darkens on standing**, ochronosis, arthritis. **Tyrosinemia I** (fumarylacetoacetate hydrolase): **succinylacetone**, **cabbage odor**, liver failure.',
  ],
  sections: [
    {
      id: 'transport',
      title: 'Amino acid transport and its disorders',
      nodes: [
        { type: 'slide', n: 4, caption: 'Big picture: dietary protein and protein turnover (lysosomal, proteasomal) feed a free amino acid pool used for synthesis, nitrogen-containing compounds, energy and gluconeogenesis; nitrogen leaves as urea.', identify: ['Amino acid pool', 'Protein turnover', 'Urea', 'Carbon skeleton fates'] },
        {
          type: 'list',
          items: [
            'Two transport systems in **gut and kidney**: the **Na⁺–amino acid carrier** (secondary active transport driven by the Na⁺ gradient) and the **L-system** (Na⁺-independent; **branched-chain and aromatic** AAs).',
            'Transporters are grouped by amino acid **class** (neutral, basic/dibasic, acidic, imino/glycine), so a single transporter defect affects a **group** of AAs in **both** intestine and proximal tubule.',
          ],
        },
        { type: 'slide', n: 6, caption: 'Amino acid transport is classified by type of amino acid: neutral, basic (dibasic), acidic and imino/glycine systems, with the inherited disorder of each.', identify: ['Neutral (Hartnup)', 'Basic/dibasic (cystinuria)'] },
        {
          type: 'table',
          head: ['Feature', 'Hartnup disease', 'Cystinuria'],
          rows: [
            ['**Defect**', '**Neutral** AA transporter (gut + kidney); autosomal recessive', '**Dibasic** AA transporter: **cystine, ornithine, lysine, arginine** (COLA)'],
            ['**Mechanism**', 'Poor **Trp** absorption + urinary loss → ↓**niacin** (NAD⁺) synthesis; gut bacteria turn unabsorbed AAs into **indolic** compounds toxic to the CNS', '**Cystine is insoluble** in urine → crystals'],
            ['**Clinical**', '**3 Ds** (pellagra-like): **diarrhea**, photosensitive **dermatitis** (hyperpigmented rash, red tongue), **dementia**/ataxia', '**Cystine stones**, often **staghorn**, in a child with no UTI history; **hexagonal crystals** (beyond)'],
            ['**Treatment**', '**High-protein diet + niacin**', '**Hydration, urinary alkalinization**, stone removal, low-Met diet; chelators (penicillamine/tiopronin, beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Cystinuria ≠ cystinosis',
          items: [
            '**Cystinosis** is a defect in transporting cystine **out of lysosomes** (cystinosin): cystine crystals accumulate inside cells → **Fanconi syndrome**, renal failure, corneal crystals. Different organelle, different disease.',
          ],
        },
      ],
    },
    {
      id: 'skeletons',
      title: 'Fate of carbon skeletons: glucogenic vs ketogenic',
      nodes: [
        { type: 'svg', title: 'Seven entry points of carbon skeletons', svg: skelSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why acetyl-CoA can’t make glucose',
          items: [
            'Gluconeogenesis needs **oxaloacetate**. Glucogenic skeletons become **pyruvate** or **TCA intermediates**, which can be drawn off as OAA (→ PEP via **PEPCK**).',
            'Acetyl-CoA enters by condensing **with** OAA; over one turn **2 carbons enter and 2 leave as CO₂**, so there is **no net OAA**.',
            '**PDH is irreversible**: acetyl-CoA cannot go back to pyruvate. Ketogenic skeletons therefore end as **acetyl-CoA or acetoacetate** (ketone bodies, fatty acids, energy).',
          ],
        },
        { type: 'slide', n: 10, caption: 'Fates of carbon skeletons: the seven intermediates and which amino acids feed each.', identify: ['Pyruvate', 'Acetyl-CoA', 'Acetoacetyl-CoA', 'α-Ketoglutarate', 'Succinyl-CoA', 'Fumarate', 'Oxaloacetate'] },
        { type: 'slide', n: 11, caption: 'Disorders of amino acid degradation mapped onto the pathways (red = glucogenic, brown = both, green = ketogenic; blue caps = the 7 entry metabolites).', identify: ['MSUD', 'PKU', 'Alkaptonuria', 'Homocystinuria', 'Methylmalonic acidemia'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Mnemonics',
          items: [
            'Purely ketogenic: the two **L**s, **Leu and Lys**.',
            'Both: **PITT** + Tyr (Phe, Ile, Thr, Trp, Tyr).',
            'Propionyl-CoA sources: **VOMIT** (Val, Odd-chain fatty acids, Met, Ile, Thr).',
            'Essential AAs: **PVT TIM HaLL** (Phe, Val, Thr, Trp, Ile, Met, His, Leu, Lys).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'sulfur',
      title: 'Sulfur amino acids: homocystinuria and methylmalonic acidemia',
      nodes: [
        { type: 'slide', n: 13, caption: 'Met/Cys metabolism: Met → SAM → homocysteine → cystathionine (cystathionine synthase) → cysteine; the remaining skeleton merges with Thr catabolism at propionyl-CoA.', identify: ['Methionine', 'SAM', 'Homocysteine', 'Cystathionine synthase', 'Cysteine', 'Propionyl-CoA'] },
        {
          type: 'table',
          head: ['Step', 'Enzyme', 'Cofactor'],
          rows: [
            ['Homocysteine → **methionine** (remethylation)', 'Methionine synthase', '**B12** + **methyl-THF** (folate)'],
            ['Homocysteine → **methionine** (liver)', 'Betaine-homocysteine methyltransferase', 'Betaine'],
            ['Homocysteine → **cystathionine**', '**Cystathionine β-synthase**', '**B6**'],
            ['Propionyl-CoA → methylmalonyl-CoA', 'Propionyl-CoA carboxylase', '**Biotin**'],
            ['Methylmalonyl-CoA → **succinyl-CoA**', '**Methylmalonyl-CoA mutase**', '**B12** (adenosylcobalamin)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Feature', 'Homocystinuria (classic)', 'Methylmalonic acidemia'],
          rows: [
            ['**Enzyme**', '**Cystathionine β-synthase**', '**Methylmalonyl-CoA mutase**'],
            ['**Builds up**', '**Homocysteine** (urine), **Met** and metabolites (blood)', '**Methylmalonic acid**'],
            ['**Clinical**', '**Thrombosis** (DVT, stroke), **atherosclerosis**, intellectual disability, **osteoporosis**, **lens dislocation**, long limbs/**chest deformity** (marfanoid)', 'Vomiting, hypotonia, lethargy, hepatomegaly, **metabolic acidosis**, CKD, developmental delay'],
            ['**Treatment**', 'High-dose **B6**, B12, **betaine** (alternative methyl donor), **Met restriction**, **Cys supplement**', '**Low-protein** diet, **B12** (responsive forms)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Homocysteine vs MMA: the B12/folate pair',
          items: [
            '**B12 deficiency**: ↑ **homocysteine** AND ↑ **methylmalonic acid** (both B12 reactions fail) → megaloblastic anemia + **neurologic** signs (subacute combined degeneration).',
            '**Folate deficiency**: ↑ homocysteine, **normal MMA**, megaloblastic anemia, no neuro signs.',
            'Homocystinuria lens: **down and in** (inferonasal); Marfan: **up and out** (beyond lecture).',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two lecture slips',
          items: [
            'The summary table (slide 38) lists the MMA enzyme as "methylmalonyl-CoA **reductase**." The enzyme is **methylmalonyl-CoA mutase** (as slide 15 correctly says).',
            'Slide 15 lists **megaloblastic anemia** under MMA. Megaloblastic anemia comes from **B12 (or folate) deficiency** via the methionine synthase/"folate trap" pathway, not from isolated mutase deficiency. B12 deficiency raises MMA **and** causes megaloblastic anemia, which is probably the link the slide intends.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Methylmalonic acidemia: methylmalonyl-CoA mutase (B12-dependent) fails to convert methylmalonyl-CoA to succinyl-CoA.', identify: ['Propionyl-CoA', 'Methylmalonyl-CoA', 'Methylmalonyl-CoA mutase', 'Succinyl-CoA', 'Vitamin B12'] },
      ],
    },
    {
      id: 'bcaa',
      title: 'Branched-chain amino acids and maple syrup urine disease',
      nodes: [
        {
          type: 'list',
          items: [
            'BCAAs (**Val, Leu, Ile**) are oxidized mainly in **muscle**, adipose, kidney and brain (not liver first).',
            'Three common steps: **transamination** (→ α-keto acids), **oxidative decarboxylation** by **branched-chain α-keto acid dehydrogenase complex (BCKDC)**, then dehydrogenation.',
            'End products: Val → succinyl-CoA; Ile → succinyl-CoA + acetyl-CoA; Leu → acetyl-CoA + acetoacetate.',
          ],
        },
        { type: 'slide', n: 17, caption: 'BCAA degradation: transamination to α-keto acids, then decarboxylation by BCKDC.', identify: ['Valine', 'Leucine', 'Isoleucine', 'α-Keto acids', 'BCKDC'] },
        { type: 'slide', n: 18, caption: 'Maple syrup urine disease: BCKDC deficiency blocks the α-keto acids of Val, Leu and Ile.', identify: ['BCKDC block', 'Branched-chain α-keto acids'] },
        {
          type: 'list',
          items: [
            '**MSUD** (branched-chain ketoaciduria): **BCKDC deficiency** → all three BCAAs and their α-keto acids accumulate.',
            'Urine smells of **maple syrup/burnt sugar** (from the **Ile** keto acid).',
            'Main problem is **neurotoxicity**: lethargy, irritability, poor feeding, apnea, **seizures**, **cerebral edema** in the **first days of life**; **Leu** is the most toxic and can be fatal.',
            'Treatment: diet low in **Val, Ile, Leu**, with **thiamine** supplements.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why thiamine helps (beyond lecture)',
          items: [
            'BCKDC is built like **PDH** and **α-KG dehydrogenase**, sharing the cofactors **TPP (B1), lipoate, CoA, FAD, NAD⁺** ("**T**ender **L**oving **C**are **F**or **N**ancy"). Some MSUD variants have reduced TPP binding and respond to **high-dose thiamine**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'aromatic',
      title: 'Aromatic amino acids: PKU, alkaptonuria, tyrosinemia',
      nodes: [
        { type: 'slide', n: 20, caption: 'Aromatic amino acid metabolism: Phe → Tyr (Phe hydroxylase, BH4) → p-hydroxyphenylpyruvate → homogentisate → maleylacetoacetate → fumarylacetoacetate → fumarate + acetoacetate (glucogenic and ketogenic).', identify: ['Phenylalanine hydroxylase', 'Tyrosine', 'Homogentisate', 'Fumarylacetoacetate', 'Fumarate', 'Acetoacetate'] },
        { type: 'slide', n: 21, caption: 'PKU: classic phenylalanine hydroxylase deficiency, or defects in BH4 regeneration (dihydropteridine reductase) or BH4 synthesis.', identify: ['Phenylalanine hydroxylase', 'BH4', 'Dihydropteridine reductase'] },
        {
          type: 'table',
          head: ['Feature', 'Classic PKU (PAH)', 'BH4 / DHPR defect'],
          rows: [
            ['**Phe**', '↑ (+ phenylketones: phenylpyruvate, phenyllactate)', '↑'],
            ['**Mechanism of brain injury**', 'High Phe **competes for the L-transporter** at the blood-brain barrier, blocking import of other large neutral AAs', 'Same, **plus** BH4 is needed by **tyrosine** and **tryptophan** hydroxylases → ↓**dopamine, NE, Epi, serotonin**'],
            ['**Clinical**', '**Musty/mousy odor**, **fair skin/blonde hair** (↓melanin), eczema, seizures, severe intellectual disability if untreated', 'PKU features + neurotransmitter deficiency; **↑prolactin** (less dopamine inhibition)'],
            ['**Treatment**', '**Low-Phe diet** (synthetic AA mixtures), **avoid aspartame**, **supplement Tyr** (now essential)', 'Restrict Phe, **supplement BH4**, give **L-DOPA and 5-HTP** (neurotransmitter precursors)'],
          ],
        },
        { type: 'slide', n: 23, caption: 'BH4 is shared by phenylalanine, tyrosine and tryptophan hydroxylases, so a DHPR or BH4 synthesis defect lowers catecholamines and serotonin.', identify: ['Tyrosine synthesis', 'Catecholamine synthesis', 'Serotonin synthesis', 'BH4'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'PKU boards points (beyond lecture)',
          items: [
            'Detected by **newborn screening** (after protein feeding begins). Untreated **maternal PKU** → microcephaly, intellectual disability, **congenital heart disease** in the fetus: mothers must resume the low-Phe diet **before conception**.',
            '**Sapropterin** (synthetic BH4) helps some PAH patients with residual activity.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          head: ['Feature', 'Alkaptonuria', 'Tyrosinemia type I'],
          rows: [
            ['**Enzyme**', '**Homogentisate 1,2-dioxygenase** (homogentisic acid oxidase)', '**Fumarylacetoacetate hydrolase**'],
            ['**Marker**', '**Homogentisate** in urine', '**Succinylacetone** (Tyr normal or slightly ↑)'],
            ['**Clinical**', 'Urine **turns black on standing** (diapers); **ochronosis** (blue-black sclera, ear cartilage); often asymptomatic until **~40**; **arthritis** (spine, large joints); coronary/valve calcification', 'Onset in **first months**: vomiting, diarrhea, **failure to thrive**, jaundice, bleeding, **cabbage odor**; **hepatic failure/cirrhosis**, renal tubular dysfunction; ↑ hepatocellular carcinoma (beyond)'],
            ['**Treatment**', 'Restrict **Phe and Tyr**; nitisinone (beyond)', '**Nitisinone** (blocks an upstream step) + low Phe/Tyr diet; liver transplant (beyond)'],
          ],
        },
      ],
    },
    {
      id: 'synthesis',
      title: 'Essential amino acids and important derivatives',
      nodes: [
        { type: 'slide', n: 31, caption: 'Classification of amino acids: 11 nonessential, 9 essential; some are conditionally essential (Cys needs Met’s sulfur; Tyr needs Phe); Arg needed for growth in children.', identify: ['Essential', 'Nonessential', 'Conditionally essential'] },
        {
          type: 'list',
          items: [
            '**Nonessential (11)** can be made; **essential (9)** must come from the diet.',
            '**Conditionally essential**: **Cys** (gets its sulfur from Met), **Tyr** (made by hydroxylating Phe; essential in PKU), **Arg** (needed for normal growth in children), **Gln/Arg** supplementation improves outcomes after trauma, surgery/infection and in immunosuppression; **Gly** in rapid growth.',
          ],
        },
        { type: 'slide', n: 32, caption: 'Glycine and serine: glycine contributes to purines, glutathione, creatine, bile acid conjugation, heme (porphyrin) and conjugation of aromatics for excretion.', identify: ['Glycine', 'Serine', '3-Phosphoglycerate', 'Purines', 'Heme', 'Creatine'] },
        {
          type: 'table',
          head: ['Precursor', 'Product(s)', 'Notes'],
          rows: [
            ['**Glycine**', 'Purines, **glutathione**, **creatine**, **bile acid conjugates**, **heme** (with succinyl-CoA), conjugation of aromatics', '**Conditionally essential** during rapid growth'],
            ['**Serine**', 'Main **1-carbon** source (via THF), signaling lipids (sphingolipids), Gly and Cys, choline/ethanolamine', 'Made from **3-phosphoglycerate** (glycolysis)'],
            ['**Gly + Arg + Met (SAM)**', '**Creatine** (liver)', 'Creatine phosphate = muscle energy buffer; **creatinine** excretion ∝ **muscle mass** (standard for urine metabolites)'],
            ['**Phe → Tyr**', '**L-DOPA → dopamine → NE → Epi**; **thyroxine**; **melanin**', 'BH4 (Phe and Tyr hydroxylases), **B6** (DOPA decarboxylase), **vitamin C** (dopamine β-hydroxylase), **SAM** (PNMT); tyrosinase defect = **oculocutaneous albinism**'],
            ['**Trp**', '**Serotonin → melatonin** (BH4); **niacin** (B6)', 'Niacin deficiency → **pellagra**, ↓NAD⁺/NADP⁺'],
          ],
        },
        { type: 'slide', n: 34, caption: 'Serine/glycine metabolism: glycine cleavage (THF, NADH) is the main glycine pathway; a defect or folate deficiency diverts glyoxylate to oxalate → calcium oxalate stones (treated with citrate).', identify: ['Serine', 'Glycine', 'Glycine cleavage system', 'Glyoxylate', 'Oxalate'] },
        { type: 'slide', n: 35, caption: 'Creatine biosynthesis from Gly, Arg and Met (kidney then liver); creatine phosphate buffers ATP in muscle and brain; creatinine is excreted in urine.', identify: ['Glycine', 'Arginine', 'Guanidinoacetate', 'SAM', 'Creatine', 'Creatinine'] },
        { type: 'slide', n: 36, caption: 'Phenylalanine and tyrosine derivatives: catecholamines (BH4, B6, vitamin C, SAM), thyroxine and melanin.', identify: ['Phe hydroxylase (BH4)', 'Tyrosine hydroxylase (BH4)', 'DOPA decarboxylase (B6)', 'Dopamine β-hydroxylase (vitamin C)', 'PNMT (SAM)'] },
        { type: 'slide', n: 37, caption: 'Tryptophan derivatives: serotonin and melatonin (BH4), and niacin (B6).', identify: ['Tryptophan', 'Serotonin', 'Melatonin', 'Niacin'] },
        { type: 'slide', n: 38, caption: 'Summary table of amino acid disorders (note: the MMA enzyme is methylmalonyl-CoA mutase, not "reductase").', identify: ['MMA', 'Homocystinuria', 'MSUD', 'PKU', 'Tyrosinemia I', 'Alkaptonuria', 'Hartnup', 'Cystinuria'] },
        {
          type: 'table',
          head: ['Disease', 'Defect', 'Builds up', 'Signature'],
          rows: [
            ['**Methylmalonic acidemia**', 'Methylmalonyl-CoA **mutase**', 'Methylmalonic acid', 'Metabolic acidosis'],
            ['**Homocystinuria**', 'Cystathionine β-synthase', 'Homocysteine', 'Vascular disease, lens dislocation, marfanoid'],
            ['**MSUD**', 'BCKDC', 'Val, Leu, Ile + α-keto acids', 'Burnt-sugar/maple urine, neonatal encephalopathy'],
            ['**PKU**', 'Phe hydroxylase; DHPR; BH4 synthesis', 'Phe and derivatives', 'Musty odor, hypopigmentation, intellectual disability'],
            ['**Tyrosinemia I**', 'Fumarylacetoacetate hydrolase', 'Succinylacetone', 'Cabbage odor, liver failure'],
            ['**Alkaptonuria**', 'Homogentisate oxidase', 'Homogentisate', 'Black urine on standing, ochronosis, arthritis'],
            ['**Hartnup**', 'Neutral AA transporter', '— (AAs lost in urine)', 'Pellagra 3 Ds'],
            ['**Cystinuria**', 'Dibasic AA transporter', '— (COLA in urine)', 'Cystine stones'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A defect in a single intestinal amino acid transporter typically also causes aminoaciduria because:',
      choices: [
        { text: 'The liver fails to take up amino acids', why: 'Not the mechanism.' },
        { text: 'The same transporter class is used in the proximal tubule', why: 'Correct.' },
        { text: 'Amino acids are filtered only in disease', why: 'They are always filtered.' },
        { text: 'The L-system is renal-specific', why: 'No.' },
        { text: 'Bacteria in the gut digest the transporter', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Hartnup and cystinuria affect gut and kidney.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which amino acids are lost in cystinuria?',
      choices: [
        { text: 'Neutral amino acids including Trp', why: 'Hartnup.' },
        { text: 'Cystine, ornithine, lysine, arginine', why: 'Correct. COLA.' },
        { text: 'Val, Leu, Ile', why: 'MSUD (not a transporter).' },
        { text: 'Phe and Tyr', why: 'No.' },
        { text: 'Glu and Asp', why: 'Dicarboxylic aminoaciduria.' },
      ],
      answer: 1,
      explanation: 'Only cystine precipitates (insoluble).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which amino acids are purely ketogenic?',
      choices: [
        { text: 'Leucine and lysine', why: 'Correct.' },
        { text: 'Isoleucine and threonine', why: 'Both glucogenic and ketogenic.' },
        { text: 'Phenylalanine and tyrosine', why: 'Both.' },
        { text: 'Alanine and serine', why: 'Glucogenic.' },
        { text: 'Glutamate and glutamine', why: 'Glucogenic.' },
      ],
      answer: 0,
      explanation: 'Their skeletons yield only acetyl-CoA/acetoacetate.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why can’t acetyl-CoA support net gluconeogenesis?',
      choices: [
        { text: 'It cannot enter the TCA cycle', why: 'It does, via citrate synthase.' },
        { text: 'PDH is irreversible and its 2 carbons are lost as 2 CO₂ in the TCA cycle, giving no net OAA', why: 'Correct.' },
        { text: 'It inhibits PEPCK', why: 'No.' },
        { text: 'It is only made in muscle', why: 'No.' },
        { text: 'It is converted to lactate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Odd-chain fatty acids (propionyl-CoA) are the exception among lipids.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Cystathionine β-synthase requires which cofactor?',
      choices: [
        { text: 'B12', why: 'Methionine synthase and MMA mutase.' },
        { text: 'B6 (pyridoxal phosphate)', why: 'Correct.' },
        { text: 'Biotin', why: 'Carboxylases.' },
        { text: 'Thiamine', why: 'Dehydrogenase complexes.' },
        { text: 'BH4', why: 'Aromatic hydroxylases.' },
      ],
      answer: 1,
      explanation: 'Many homocystinuria patients respond to high-dose B6.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which finding is typical of classic homocystinuria?',
      choices: [
        { text: 'Upward lens dislocation and aortic root dilation', why: 'Marfan.' },
        { text: 'Thrombosis, intellectual disability and downward lens dislocation', why: 'Correct.' },
        { text: 'Black urine on standing', why: 'Alkaptonuria.' },
        { text: 'Cabbage odor', why: 'Tyrosinemia I.' },
        { text: 'Cystine stones', why: 'Cystinuria.' },
      ],
      answer: 1,
      explanation: 'Homocysteine damages endothelium and promotes clotting.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Methylmalonic acidemia results from deficiency of which enzyme?',
      choices: [
        { text: 'Methylmalonyl-CoA reductase', why: 'Not an enzyme in this pathway (slide-38 typo).' },
        { text: 'Methylmalonyl-CoA mutase', why: 'Correct.' },
        { text: 'Propionyl-CoA carboxylase', why: 'Propionic acidemia.' },
        { text: 'Cystathionine synthase', why: 'Homocystinuria.' },
        { text: 'BCKDC', why: 'MSUD.' },
      ],
      answer: 1,
      explanation: 'B12-dependent conversion to succinyl-CoA.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which BCAA accumulation is most neurotoxic in maple syrup urine disease?',
      choices: [
        { text: 'Valine', why: 'Less toxic.' },
        { text: 'Isoleucine', why: 'Source of the odor.' },
        { text: 'Leucine', why: 'Correct.' },
        { text: 'Lysine', why: 'Not a BCAA.' },
        { text: 'Tryptophan', why: 'Not a BCAA.' },
      ],
      answer: 2,
      explanation: 'Leu crosses into the brain and causes cerebral edema.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'In classic PKU, which amino acid becomes essential?',
      choices: [
        { text: 'Phenylalanine', why: 'Always essential (and restricted).' },
        { text: 'Tyrosine', why: 'Correct.' },
        { text: 'Tryptophan', why: 'Always essential.' },
        { text: 'Cysteine', why: 'Homocystinuria.' },
        { text: 'Glycine', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Phe can no longer be hydroxylated to Tyr.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A defect in dihydropteridine reductase causes which additional problem beyond hyperphenylalaninemia?',
      choices: [
        { text: 'Hyperammonemia', why: 'Urea cycle.' },
        { text: 'Low dopamine and serotonin, with high prolactin', why: 'Correct. BH4 also serves Tyr and Trp hydroxylases.' },
        { text: 'Black urine', why: 'Alkaptonuria.' },
        { text: 'Cystine stones', why: 'Cystinuria.' },
        { text: 'Megaloblastic anemia', why: 'B12/folate.' },
      ],
      answer: 1,
      explanation: 'Treat with BH4, L-DOPA and 5-HTP plus Phe restriction.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which cofactor is required by dopamine β-hydroxylase?',
      choices: [
        { text: 'BH4', why: 'Tyrosine and Phe hydroxylases.' },
        { text: 'Vitamin B6', why: 'DOPA decarboxylase.' },
        { text: 'Vitamin C', why: 'Correct.' },
        { text: 'SAM', why: 'PNMT (NE → Epi).' },
        { text: 'Biotin', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Dopamine → norepinephrine.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Creatine is synthesized from which amino acids?',
      choices: [
        { text: 'Gly, Arg, Met', why: 'Correct.' },
        { text: 'Gly, Ser, Cys', why: 'No.' },
        { text: 'Phe, Tyr, Trp', why: 'Aromatic.' },
        { text: 'Val, Leu, Ile', why: 'BCAA.' },
        { text: 'Glu, Gln, Asp', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Met contributes a methyl group via SAM.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-year-old girl has a scaly, well-demarcated rash on sun-exposed face and arms, bouts of diarrhea and intermittent ataxia. Urine shows excess neutral amino acids. Laboratory studies will most likely show a deficiency of which amino acid?',
      choices: [
        { text: 'Glycine', why: 'Not the issue.' },
        { text: 'Histidine', why: 'Not the issue.' },
        { text: 'Phenylalanine', why: 'Not the issue.' },
        { text: 'Valine', why: 'Not the issue.' },
        { text: 'Tryptophan', why: 'Correct. Hartnup → ↓Trp → ↓niacin → pellagra.' },
      ],
      answer: 4,
      explanation: 'Lecture vignette (slide 27). Treat with niacin and a high-protein diet.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 1-year-old boy who emigrated from a region without newborn screening has seizures, growth below the 10th percentile, fair skin, a musty body odor and developmental delay. Which enzyme is most likely deficient?',
      choices: [
        { text: 'Aldolase B', why: 'Hereditary fructose intolerance.' },
        { text: 'Branched-chain α-ketoacid dehydrogenase', why: 'MSUD: maple-syrup odor, neonatal crisis.' },
        { text: 'Galactose-1-phosphate uridyltransferase', why: 'Galactosemia: cataracts, liver failure.' },
        { text: 'Homogentisic acid oxidase', why: 'Alkaptonuria: dark urine.' },
        { text: 'Phenylalanine hydroxylase', why: 'Correct. PKU.' },
      ],
      answer: 4,
      explanation: 'Lecture vignette (slide 28).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 4-day-old breastfed boy becomes lethargic, feeds poorly, has alternating hypertonia and opisthotonus, and his diaper smells like burnt sugar. Plasma leucine is very high. Besides restricting BCAAs, which supplement may help?',
      choices: [
        { text: 'Thiamine', why: 'Correct. BCKDC uses TPP.' },
        { text: 'Pyridoxine', why: 'Homocystinuria.' },
        { text: 'Biotin', why: 'Carboxylase defects.' },
        { text: 'Niacin', why: 'Hartnup.' },
        { text: 'Tetrahydrobiopterin', why: 'BH4-deficient PKU.' },
      ],
      answer: 0,
      explanation: 'MSUD presents in the first days of life with encephalopathy.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A tall 14-year-old boy with mild intellectual disability, pectus excavatum and long limbs has a downward-displaced lens. His older brother had a stroke at 20. Plasma homocysteine and methionine are high. First-line therapy?',
      choices: [
        { text: 'High-dose pyridoxine (B6), with B12, betaine and a methionine-restricted, cysteine-supplemented diet', why: 'Correct.' },
        { text: 'β-blocker for aortic root', why: 'Marfan therapy; this is homocystinuria.' },
        { text: 'Low-Phe diet', why: 'PKU.' },
        { text: 'Thiamine', why: 'MSUD.' },
        { text: 'Niacin', why: 'Hartnup.' },
      ],
      answer: 0,
      explanation: 'High Met distinguishes CBS deficiency from remethylation defects (low Met).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 3-week-old girl has vomiting, lethargy and Kussmaul respirations. Labs: pH 7.12, HCO₃⁻ 8, high anion gap, ketonuria and hyperammonemia; urine organic acids show high methylmalonic acid. Serum B12 is normal. Which enzyme is most likely defective?',
      choices: [
        { text: 'Methylmalonyl-CoA mutase', why: 'Correct.' },
        { text: 'Propionyl-CoA carboxylase', why: 'Would raise propionic acid, not MMA.' },
        { text: 'Cystathionine synthase', why: 'Homocystinuria.' },
        { text: 'BCKDC', why: 'MSUD.' },
        { text: 'Ornithine transcarbamylase', why: 'Urea cycle; no organic acidemia.' },
      ],
      answer: 0,
      explanation: 'Treat with protein restriction (limit VOMIT precursors) and B12 trial.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 46-year-old man has low-back and knee pain, bluish-black discoloration of his ear cartilage and sclerae, and says his urine darkens if left standing. Which compound accumulates?',
      choices: [
        { text: 'Homogentisate', why: 'Correct. Alkaptonuria.' },
        { text: 'Succinylacetone', why: 'Tyrosinemia I.' },
        { text: 'Phenylpyruvate', why: 'PKU.' },
        { text: 'Porphobilinogen', why: 'Acute intermittent porphyria (urine darkens with light, but no ochronosis).' },
        { text: 'Methylmalonic acid', why: 'MMA.' },
      ],
      answer: 0,
      explanation: 'Ochronotic arthropathy often appears after age 40.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 3-month-old has failure to thrive, jaundice, easy bruising and a cabbage-like odor. Tyrosine is only mildly elevated, but urine succinylacetone is high. Which enzyme is deficient?',
      choices: [
        { text: 'Fumarylacetoacetate hydrolase', why: 'Correct. Tyrosinemia I.' },
        { text: 'Homogentisate oxidase', why: 'Alkaptonuria.' },
        { text: 'Phenylalanine hydroxylase', why: 'PKU.' },
        { text: 'Tyrosinase', why: 'Albinism.' },
        { text: 'Tyrosine aminotransferase', why: 'Tyrosinemia II (eye/skin lesions).' },
      ],
      answer: 0,
      explanation: 'Nitisinone blocks upstream production of the toxic metabolites (beyond).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 10-year-old boy with no history of UTI has recurrent flank pain; urine shows flat hexagonal crystals and a positive cyanide-nitroprusside test. CT shows a staghorn calculus. Best long-term management?',
      choices: [
        { text: 'High fluid intake and urinary alkalinization (± tiopronin/penicillamine)', why: 'Correct. Cystinuria.' },
        { text: 'Acidify the urine', why: 'Cystine is less soluble in acid.' },
        { text: 'Low-Phe diet', why: 'PKU.' },
        { text: 'Antibiotics for struvite', why: 'No infection history; crystals are hexagonal.' },
        { text: 'Niacin', why: 'Hartnup.' },
      ],
      answer: 0,
      explanation: 'Cystine solubility rises sharply above urine pH ~7.5.',
      omm: false,
    },
  ],
};
