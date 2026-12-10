// Source: FMM4/Biochemistry_export (1).zip › DSR_Micronutrients_2_(Monday 11-2 9am).pptx — Robert Bateman (25 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const mtSvg = `<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Folate and B12 metabolism. Left: the folate cycle. Dietary folic acid is reduced by dihydrofolate reductase (DHFR) to dihydrofolate and then tetrahydrofolate (THF); DHFR is inhibited by methotrexate, trimethoprim and pyrimethamine, and leucovorin (folinic acid) bypasses it. THF picks up a carbon from serine to make N5,N10-methylene-THF, which thymidylate synthase uses to make dTMP from dUMP, oxidizing the folate back to DHF; 5-fluorouracil inhibits thymidylate synthase. Methylene-THF is reduced by MTHFR, an FAD-dependent enzyme, to N5-methyl-THF. Center: methionine synthase uses methylcobalamin (B12) to move the methyl group from N5-methyl-THF to homocysteine, making methionine and regenerating THF. Without B12, folate is trapped as N5-methyl-THF (the methyl-folate trap), so DNA synthesis fails and megaloblastic anemia results. Right: methionine becomes S-adenosylmethionine, the universal methyl donor, then S-adenosylhomocysteine and homocysteine. Homocysteine can go to cystathionine and cysteine through B6-dependent cystathionine beta-synthase. Bottom right: methylmalonyl-CoA mutase needs adenosylcobalamin to convert methylmalonyl-CoA to succinyl-CoA. Lab summary: folate deficiency raises homocysteine only; B12 deficiency raises both homocysteine and methylmalonic acid and causes neurologic damage.">
<style>.mt-t{fill:var(--ink);font-size:13px;font-weight:700}.mt-h{fill:var(--ink);font-size:11px;font-weight:700}.mt-v{fill:var(--ink);font-size:10.5px}.mt-s{fill:var(--muted);font-size:10px}.mt-x{fill:var(--c1);font-size:10px;font-weight:700}</style>
<defs><marker id="mt-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="mt-t" x="340" y="18" text-anchor="middle">Folate, B12 and the methionine cycle</text>
<rect x="20" y="40" width="110" height="26" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="mt-h" x="75.0" y="57" text-anchor="middle">Folic acid (diet)</text>
<rect x="20" y="100" width="110" height="26" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="mt-h" x="75.0" y="117" text-anchor="middle">DHF</text>
<rect x="20" y="170" width="110" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="mt-h" x="75.0" y="187" text-anchor="middle">THF</text>
<rect x="20" y="240" width="140" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="mt-h" x="90.0" y="257" text-anchor="middle">N⁵,N¹⁰-methylene-THF</text>
<rect x="200" y="300" width="120" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mt-h" x="260.0" y="317" text-anchor="middle">N⁵-methyl-THF</text>
<line x1="75" y1="66" x2="75" y2="98" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<line x1="75" y1="126" x2="75" y2="168" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="84" y="86" text-anchor="start">DHFR</text>
<text class="mt-s" x="84" y="150" text-anchor="start">DHFR</text>
<text class="mt-x" x="120" y="140" text-anchor="start">✕ methotrexate, TMP,</text>
<text class="mt-x" x="120" y="152" text-anchor="start">pyrimethamine</text>
<line x1="75" y1="196" x2="75" y2="238" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="84" y="222" text-anchor="start">+ C from serine (B6)</text>
<path d="M 20 253 C -4 200, -4 150, 18 113" fill="none" stroke="var(--c4)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="4" y="290" text-anchor="start">thymidylate synthase:</text>
<text class="mt-v" x="4" y="302" text-anchor="start">dUMP → dTMP</text>
<text class="mt-x" x="4" y="314" text-anchor="start">✕ 5-FU</text>
<line x1="120" y1="266" x2="198" y2="306" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="166" y="282" text-anchor="start">MTHFR (FAD, B2)</text>
<rect x="230" y="150" width="150" height="62" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="mt-h" x="305" y="170" text-anchor="middle">Methionine synthase</text>
<text class="mt-v" x="305" y="186" text-anchor="middle">methyl-cobalamin (B12)</text>
<text class="mt-s" x="305" y="202" text-anchor="middle">Hcy + CH₃ → Met</text>
<line x1="262" y1="298" x2="282" y2="214" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<line x1="232" y1="172" x2="134" y2="182" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="150" y="200" text-anchor="start">THF regenerated</text>
<text class="mt-x" x="336" y="236" text-anchor="start">No B12: folate</text>
<text class="mt-x" x="336" y="248" text-anchor="start">trapped as</text>
<text class="mt-x" x="336" y="260" text-anchor="start">N⁵-methyl-THF</text>
<text class="mt-x" x="336" y="272" text-anchor="start">(methyl trap) →</text>
<text class="mt-x" x="336" y="284" text-anchor="start">no dTMP →</text>
<text class="mt-x" x="336" y="296" text-anchor="start">megaloblastic</text>
<rect x="430" y="60" width="100" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="mt-h" x="480.0" y="77" text-anchor="middle">Methionine</text>
<rect x="560" y="60" width="100" height="26" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="mt-h" x="610.0" y="77" text-anchor="middle">SAM</text>
<rect x="560" y="130" width="100" height="26" rx="6" fill="var(--fill2)" stroke="var(--line)"/>
<text class="mt-h" x="610.0" y="147" text-anchor="middle">SAH</text>
<rect x="430" y="130" width="100" height="26" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="mt-h" x="480.0" y="147" text-anchor="middle">Homocysteine</text>
<line x1="530" y1="73" x2="558" y2="73" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<line x1="610" y1="86" x2="610" y2="128" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<line x1="560" y1="143" x2="532" y2="143" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="620" y="112" text-anchor="start">methyl</text>
<text class="mt-s" x="620" y="124" text-anchor="start">transfer</text>
<line x1="430" y1="150" x2="382" y2="170" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<line x1="382" y1="160" x2="452" y2="88" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<rect x="430" y="200" width="100" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="mt-h" x="480.0" y="217" text-anchor="middle">Cystathionine</text>
<line x1="480" y1="156" x2="480" y2="198" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<text class="mt-s" x="488" y="182" text-anchor="start">CBS (B6)</text>
<rect x="560" y="200" width="100" height="26" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="mt-h" x="610.0" y="217" text-anchor="middle">Cysteine</text>
<line x1="530" y1="213" x2="558" y2="213" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#mt-ar)"/>
<rect x="450" y="250" width="210" height="58" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="mt-h" x="555" y="268" text-anchor="middle">Methylmalonyl-CoA mutase</text>
<text class="mt-v" x="555" y="284" text-anchor="middle">adenosyl-Cbl (B12)</text>
<text class="mt-s" x="555" y="299" text-anchor="middle">methylmalonyl-CoA → succinyl-CoA</text>
<rect x="430" y="318" width="230" height="34" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="mt-v" x="438" y="332" text-anchor="start">Folate def: ↑ Hcy, normal MMA, no neuro</text>
<text class="mt-v" x="438" y="346" text-anchor="start">B12 def: ↑ Hcy AND ↑ MMA, neuro (SCD)</text>
</svg>`

export default {
  summary: [
    '**B7 biotin** is attached covalently (by **holocarboxylase synthetase**) to the **carboxylases**: **pyruvate C, acetyl-CoA C, propionyl-CoA C, 3-methylcrotonyl-CoA C**. **Biotinidase** recycles it. **Raw egg white avidin** binds it. Deficiency: **alopecia, periorificial scaly rash, conjunctivitis, glossitis, ataxia/seizures, organic aciduria**.',
    '**B9 folate → THF** carries one-carbon units for **dTMP (thymidylate synthase)** and **purine** synthesis and feeds **methionine synthase** as N⁵-methyl-THF. Deficiency → **megaloblastic anemia** and **neural tube defects** (400 µg/day for all who could become pregnant). **Folinic acid (leucovorin)** bypasses DHFR for methotrexate rescue and cerebral folate deficiency.',
    '**B12 cobalamin** has only two human enzymes: **methionine synthase** (methyl-Cbl; homocysteine → methionine) and **methylmalonyl-CoA mutase** (adenosyl-Cbl). Deficiency → **megaloblastic anemia + ↑ homocysteine + ↑ MMA + neurologic damage** (subacute combined degeneration). **Large liver stores** (years). Most deficiency is **malabsorption** (pernicious anemia, atrophic gastritis, metformin, PPIs, ileal disease).',
    '**High-dose folate masks B12 deficiency**: it corrects the anemia (bypassing the methyl trap) while the **neurologic damage progresses**. Always check B12 before treating megaloblastic anemia with folate.',
    '**Vitamin C** is a reducing cofactor for **prolyl and lysyl hydroxylases (collagen)**, **dopamine β-hydroxylase**, and keeps **nonheme iron reduced (Fe²⁺)** for absorption. Humans lack **L-gulonolactone oxidase**. **Scurvy**: corkscrew hairs, **perifollicular hemorrhage**, **gum bleeding**, poor wound healing. **Choline** (not a vitamin, but essential) prevents fatty liver via **phosphatidylcholine for VLDL** export.',
  ],
  sections: [
    {
      id: 'b7',
      title: 'Vitamin B7: biotin',
      nodes: [
        {
          type: 'list',
          items: [
            'Covalently attached to a **lysine** of target enzymes (the biotinyl-lysine "biocytin" arm) by **holocarboxylase synthetase**. Carries activated **CO₂** (as carboxybiotin, using ATP).',
            'AI **30 µg**. Sources: liver, **egg yolk**, whole grains; some made by gut flora.',
            '**Biotin-dependent carboxylases**: **pyruvate carboxylase** (gluconeogenesis), **acetyl-CoA carboxylase** (fatty acid synthesis), **propionyl-CoA carboxylase** (odd-chain FA, Val/Ile/Met/Thr), **3-methylcrotonyl-CoA carboxylase** (leucine).',
            '**Egg white avidin** binds biotin tightly (cooking denatures avidin). Requires ~20 raw eggs a day for weeks.',
            'Higher needs: **pregnancy**, **holocarboxylase synthetase deficiency** and **biotinidase deficiency** (both cause **multiple carboxylase deficiency**; biotinidase deficiency is on the **newborn screen**), **long-term anticonvulsants**, **TPN without biotin**.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Biotin structure and its covalent attachment to a lysine residue of the carboxylase (biocytin); the ureido ring nitrogen is the CO₂-carrying site.', identify: ['Biotin ureido ring (CO₂ site)', 'Lysine residue', 'Biocytin arm'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Biotin deficiency picture',
          items: [
            '**Alopecia**, **scaly red periorificial dermatitis** (eyes, nose, mouth, genital area), **conjunctivitis**, glossitis, nausea and anorexia.',
            '**Neurologic**: hypotonia, **ataxia, seizures**, developmental delay (biotinidase deficiency in infants).',
            'Labs: **organic aciduria** (3-hydroxyisovalerate, lactic acidosis, hyperammonemia) from failing carboxylases.',
            'Treatment: oral biotin (lifelong high-dose for biotinidase deficiency).',
            'Lab trap: **high-dose biotin supplements** (hair/nail products) **interfere with streptavidin–biotin immunoassays** → falsely abnormal **TSH, free T4, troponin** results.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Almost all carboxylases"',
          text: 'The lecture says biotin serves "almost all carboxylases". Be precise: humans have **four biotin-dependent carboxylases** (listed above). Notable non-biotin carboxylations: **vitamin K–dependent γ-glutamyl carboxylase** (clotting factors), **carbamoyl phosphate synthetase** and the **purine-synthesis AIR carboxylase**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'folate',
      title: 'Vitamin B9: folate',
      nodes: [
        {
          type: 'list',
          items: [
            'Coenzyme: **tetrahydrofolate (THF)**, which carries **one-carbon units** at several oxidation states (methyl, methylene, formyl, methenyl).',
            'RDA **400 µg DFE**; **600 µg** in pregnancy; **UL 1,000 µg** of synthetic folic acid.',
            'Sources: **green leafy vegetables** ("foliage"), citrus, legumes, fortified grains. **Heat-labile**; stores are small (**~3–4 months**).',
            'Higher needs: **pregnancy**, heavy alcohol use, smoking, hemolysis, malabsorption (**celiac, tropical sprue**), cancer, drugs: **methotrexate, trimethoprim, pyrimethamine, phenytoin, sulfasalazine**.',
            'Absorbed in the **jejunum** after deconjugation of polyglutamates. **Raised gastric pH** (antacids, PPIs) and **alcohol** reduce absorption.',
            'Key enzymes: **DHFR**, **thymidylate synthase**, **methionine synthase** (with B12), **serine hydroxymethyltransferase** (B6), **MTHFR** (B2).',
          ],
        },
        { type: 'svg', title: 'The folate and methionine cycles', svg: mtSvg },
        {
          type: 'table',
          title: 'Folate vitamers',
          head: ['Form', 'Notes'],
          rows: [
            ['**Folic acid**', '**Oxidized, stable** form in supplements and fortified foods. Must be reduced by **DHFR**, which has **limited capacity** in humans → unmetabolized folic acid appears in plasma at high intakes'],
            ['**THF**', 'Fully reduced, active coenzyme'],
            ['**N⁵-methyl-THF**', '**Main circulating form** and the main form in food; the only form that needs **B12** (methionine synthase) to be released'],
            ['**Folinic acid (leucovorin, N⁵-formyl-THF)**', 'Already reduced, so **bypasses DHFR**: used for **methotrexate rescue**, with 5-FU (stabilizes TS inhibition), and **cerebral folate deficiency** (crosses the BBB by a different transporter than methyl-THF)'],
          ],
        },
        { type: 'slide', n: 9, caption: 'Folate metabolism (Lippincott Fig 20.12): folic acid → DHF → THF via DHFR; THF → N⁵,N¹⁰-methylene-THF → N⁵-methyl-THF; folinic acid (N⁵-formyl-THF) enters without DHFR.', identify: ['Folic acid', 'DHF', 'THF', 'N⁵-methyl-THF', 'Folinic acid (leucovorin)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Folate deficiency on the boards',
          items: [
            '**Megaloblastic anemia** (↑ MCV, **hypersegmented neutrophils** ≥ 6 lobes), glossitis, diarrhea, weight loss. **No neurologic deficits**.',
            '**↑ Homocysteine, normal methylmalonic acid** (vs B12 deficiency: both ↑).',
            '**Neural tube defects** (spina bifida, anencephaly): neural tube closes by **day 28**, often before a pregnancy is recognized → **400 µg/day for all who could become pregnant**; **4 mg/day** after a prior NTD-affected pregnancy or with valproate/carbamazepine. ↑ **maternal serum AFP** on screening.',
            'Drug causes: **methotrexate** (DHFR), **trimethoprim** (bacterial > human DHFR, but can cause it at high doses), **phenytoin**, **pyrimethamine**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Lecture claim: folic acid "blocks THF transport into the CNS"',
          text: 'The lecture gives a specific mechanism for high-dose folic acid toxicity. Concerns about unmetabolized folic acid (competition for folate receptor α, effects on NK cells) are **plausible but not established**. The **firm reason for the 1,000-µg UL** is the one on slide 8: **masking B12 deficiency** while neurologic damage progresses.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'b12',
      title: 'Vitamin B12: cobalamin',
      nodes: [
        {
          type: 'list',
          items: [
            'A **cobalt**-containing corrinoid, **made only by bacteria**; found only in **animal products** (shellfish such as clams and mussels, meat, eggs, dairy). **Light-sensitive**.',
            'Coenzymes: **methylcobalamin** (methionine synthase), **5′-deoxyadenosylcobalamin** (methylmalonyl-CoA mutase; main storage form in liver). **Hydroxocobalamin** and **cyanocobalamin** are therapeutic forms.',
            'RDA **2.4 µg**; no UL. **Body stores 2–5 mg**, mostly hepatic, with slow turnover, so dietary deficiency takes **years** to appear.',
            'Higher risk: **vegans** (and their breastfed infants), **older adults** (atrophic gastritis), **GI surgery** (gastrectomy, bariatric, ileal resection).',
          ],
        },
        {
          type: 'table',
          title: 'B12 absorption: where it fails',
          head: ['Step', 'Normal', 'Failure'],
          rows: [
            ['Mouth/stomach', '**Haptocorrin (R-binder)** from saliva binds B12 freed from protein by **gastric acid and pepsin**', '**Achlorhydria**: atrophic gastritis, **PPIs/H2 blockers** (food-bound B12 not released)'],
            ['Stomach', '**Parietal cells** secrete **intrinsic factor (IF)**', '**Pernicious anemia** (autoimmune: anti-IF and anti-parietal cell antibodies), gastrectomy'],
            ['Duodenum', '**Pancreatic proteases** digest haptocorrin → B12 binds IF', '**Chronic pancreatitis** (rarely clinical)'],
            ['**Terminal ileum**', '**Cubilin** receptors absorb B12–IF', '**Crohn disease**, ileal resection, **Diphyllobothrium latum**, bacterial overgrowth (blind loop), **metformin**'],
            ['Blood', '**Transcobalamin II** delivers to tissues', 'TC II deficiency (rare, genetic)'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why B12 deficiency causes both anemia and neurologic damage',
          text: '**Anemia (methyl trap)**: without methylcobalamin, methionine synthase stops, and folate accumulates as **N⁵-methyl-THF**. MTHFR is essentially irreversible, so that folate cannot be recycled → too little **methylene-THF for thymidylate synthase** → impaired DNA synthesis → **megaloblastic** (nuclear–cytoplasmic asynchrony) marrow. **Neurologic damage**: the exact mechanism is debated. Leading ideas: (1) **↓ SAM** (from ↓ methionine) impairs methylation of myelin proteins and lipids; (2) **↑ methylmalonyl-CoA/propionyl-CoA** produce **abnormal odd-chain and branched fatty acids** incorporated into myelin. Folate rescues only the DNA-synthesis arm, which is why it **masks** the anemia while the cord degenerates.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Subacute combined degeneration',
          items: [
            '**Dorsal columns** (↓ vibration and proprioception, **positive Romberg**, sensory ataxia) + **lateral corticospinal tracts** (spasticity, **upgoing toes**, hyperreflexia, but ankle reflexes may be lost from peripheral neuropathy) + **peripheral neuropathy**.',
            'Also **dementia, depression, psychosis** ("megaloblastic madness"), optic neuropathy.',
            'Can occur **without anemia**, especially if folate intake is high.',
            '**Nitrous oxide** (recreational "whippets", repeated anesthesia) **oxidizes cobalamin**, causing the same syndrome, sometimes with normal serum B12 → check **MMA and homocysteine**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two numbers and a name on slide 12',
          items: [
            '"**Pernicious anemia**" is not the name of B12 deficiency. It is one **cause** (autoimmune loss of intrinsic factor/parietal cells), the most common cause of severe deficiency in adults. Other causes are listed in the absorption table.',
            'The slide’s "**35 µg methyl- and 430 µg hydroxocobalamin circulating**" can’t be right: normal serum B12 is ~200–900 **pg/mL**, which totals only a few **micrograms** in the whole plasma volume. Nearly all body B12 (**2–5 mg**) is in the **liver** as adenosylcobalamin.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Diagnosis and treatment',
          items: [
            'Serum B12 is insensitive near the low-normal range → measure **methylmalonic acid (most specific)** and **homocysteine**. **Anti-intrinsic factor antibodies** are specific for pernicious anemia (the Schilling test is obsolete).',
            '**Severe deficiency or neurologic signs**: **IM** cyanocobalamin/hydroxocobalamin (nasal spray is an alternative).',
            '**Mild deficiency**: **high-dose oral B12 ≥ 1,000 µg/day** works even without intrinsic factor, because **~1% of free B12 is absorbed passively** along the whole intestine.',
            'Watch for **hypokalemia** when treating severe megaloblastic anemia (rapid new cell production). **Pernicious anemia raises gastric cancer and carcinoid risk.**',
          ],
        },
      ],
    },
    {
      id: 'vit-c',
      title: 'Vitamin C: ascorbic acid',
      nodes: [
        {
          type: 'list',
          items: [
            'Acts directly (not as a bound coenzyme) as a **reducing agent and antioxidant**, keeping enzyme metals reduced (**Fe²⁺** in hydroxylases, **Cu⁺** in dopamine β-hydroxylase).',
            'RDA **75 mg (women) / 90 mg (men)**, **+35 mg for smokers**; **UL 2,000 mg** (diarrhea, GI upset). Tissues ~80% saturated at **200 mg/day**.',
            'Higher needs: **smokers**, malnutrition, malabsorption, **dialysis**. Sources: citrus, strawberries, peppers, broccoli. **Heat-sensitive** (lost in cooking).',
            'Humans (and other primates, guinea pigs, fruit bats) **lack L-gulonolactone oxidase**, the last enzyme in ascorbate synthesis from glucose, a fixed loss-of-function mutation.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Ascorbate is required by prolyl and lysyl hydroxylases (with Fe²⁺, O₂ and α-ketoglutarate) to hydroxylate collagen; without it collagen triple helices are unstable and weak.', identify: ['Prolyl hydroxylase', 'Lysyl hydroxylase', 'Fe²⁺', 'α-Ketoglutarate → succinate'] },
        { type: 'slide', n: 16, caption: 'Dopamine β-hydroxylase (a Cu-dependent enzyme) needs ascorbate to convert dopamine to norepinephrine; ascorbate also reduces dietary ferric iron to ferrous iron for absorption.', identify: ['Dopamine → norepinephrine', 'Dopamine β-hydroxylase (Cu)', 'Ascorbate → dehydroascorbate'] },
        { type: 'slide', n: 17, caption: 'Ascorbic acid synthesis from glucose in plants and most animals; humans lack L-gulonolactone oxidase, the final enzyme.', identify: ['L-Gulonolactone', 'L-Gulonolactone oxidase (absent)', 'Ascorbic acid'] },
        { type: 'slide', n: 18, caption: 'Forms of vitamin C: at pH 7 it exists mainly as the ascorbate anion (fully reduced); oxidation produces the ascorbyl radical and dehydroascorbate (DHA).', identify: ['Ascorbic acid', 'Ascorbate (pH 7)', 'Dehydroascorbate'] },
        { type: 'slide', n: 19, caption: 'Vitamin C transport: reduced ascorbate enters cells via Na⁺-dependent SVCT1 (intestine, kidney; low affinity, high capacity) and SVCT2 (most tissues; high affinity); oxidized dehydroascorbate enters via GLUT1/GLUT3 and is reduced inside.', identify: ['SVCT1', 'SVCT2', 'GLUT1/3 (DHA)', 'Enterocyte'] },
        { type: 'slide', n: 20, caption: 'Approximate ascorbate concentrations: millimolar in leukocytes, pituitary, adrenal and brain neurons compared with ~0.04–0.08 mM in plasma, reflecting SVCT2 concentrating it.', identify: ['Plasma', 'Leukocytes', 'Adrenal', 'Pituitary'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Scurvy',
          items: [
            '**Collagen** failure: **perifollicular hemorrhages**, **corkscrew hairs**, **swollen bleeding gums**, loose teeth, **poor wound healing**, ecchymoses, **hemarthrosis** and subperiosteal bleeding (painful legs, pseudoparalysis in infants).',
            'Also **microcytic anemia** (↓ iron absorption + bleeding), fatigue, malaise; can be fatal.',
            'Total body pool ~**1,500 mg**; symptoms appear when it drops below ~350 mg, after **4–12 weeks** with no intake. Deficiency: plasma < **11.4 µM**.',
            'Modern settings: **severely restricted diets** (autism spectrum, eating disorders), **alcohol use disorder**, older adults on "tea and toast", **dialysis**, smokers.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Excess vitamin C',
          text: 'Generally safe, but high doses raise **urinary oxalate** (calcium oxalate stones), cause **osmotic diarrhea**, worsen **iron overload** in hemochromatosis, can precipitate **hemolysis in G6PD deficiency** (IV megadoses) and **interfere with glucose meter and stool guaiac tests**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'choline',
      title: 'Choline',
      nodes: [
        {
          type: 'list',
          items: [
            '**Not a vitamin or coenzyme**, but an **essential nutrient**: the body makes some (PEMT pathway, estrogen-induced) but not enough.',
            'AI **425 mg (women) – 550 mg (men)**; higher in pregnancy and lactation; **UL 3,500 mg**.',
            'Used to make **acetylcholine**, **phosphatidylcholine** (lecithin, needed for **VLDL** assembly and bile), **sphingomyelin** and **betaine** (methyl donor for homocysteine → methionine in the liver).',
            'Sources: **eggs**, meat, cruciferous vegetables, peanuts, dairy. Vegans may fall short.',
            '**Deficiency**: impaired **VLDL secretion** → **hepatic steatosis (NAFLD)** and liver damage, muscle damage; in infants, growth and cognitive delays.',
            '**Excess** (10–16 g/day): **fishy body odor** (trimethylamine), vomiting, sweating, salivation, hypotension.',
            '**Most prenatal vitamins contain little or no choline**, and > 90% of pregnant people consume less than the AI (the lecture says "RDA"; choline only has an AI).',
          ],
        },
      ],
    },
    {
      id: 'compare',
      title: 'Rapid review: B7, B9, B12, C',
      nodes: [
        {
          type: 'table',
          head: ['', 'Coenzyme / role', 'Deficiency', 'Board hook'],
          rows: [
            ['**B7** biotin', 'Carboxylases (CO₂ carrier)', 'Alopecia, periorificial dermatitis, conjunctivitis, organic aciduria', 'Raw egg whites (avidin); biotinidase on newborn screen; immunoassay interference'],
            ['**B9** folate', 'THF one-carbon transfers', 'Megaloblastic anemia, NTDs; **no neuro**; ↑ Hcy, **normal MMA**', 'Methotrexate, phenytoin, alcohol; leucovorin rescue'],
            ['**B12** cobalamin', 'Methionine synthase, methylmalonyl-CoA mutase', 'Megaloblastic anemia + **SCD**; ↑ Hcy **and ↑ MMA**', 'Pernicious anemia, metformin, PPIs, vegans, N₂O, D. latum'],
            ['**C** ascorbate', 'Hydroxylases (collagen, DBH); iron reduction', 'Scurvy', 'Corkscrew hairs; ↑ Fe absorption'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which enzyme requires biotin?',
      choices: [
        { text: 'Pyruvate dehydrogenase', why: 'TPP, lipoate, CoA, FAD, NAD⁺.' },
        { text: 'Propionyl-CoA carboxylase', why: 'Correct.' },
        { text: 'Methylmalonyl-CoA mutase', why: 'B12.' },
        { text: 'Transketolase', why: 'TPP.' },
        { text: 'γ-Glutamyl carboxylase', why: 'Vitamin K.' },
      ],
      answer: 1,
      explanation: 'Biotin carboxylases: pyruvate, acetyl-CoA, propionyl-CoA, 3-methylcrotonyl-CoA.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Eating large amounts of raw egg whites causes biotin deficiency because:',
      choices: [
        { text: 'Avidin binds biotin and prevents its absorption', why: 'Correct.' },
        { text: 'Egg whites contain thiaminase', why: 'No.' },
        { text: 'Egg whites inhibit holocarboxylase synthetase', why: 'No.' },
        { text: 'Egg whites kill gut flora', why: 'No.' },
        { text: 'Egg whites are high in folate', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Cooking denatures avidin.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The main circulating form of folate is:',
      choices: [
        { text: 'Folic acid', why: 'Supplement form.' },
        { text: 'Dihydrofolate', why: 'No.' },
        { text: 'N⁵-methyl-THF', why: 'Correct.' },
        { text: 'Folinic acid', why: 'Drug form.' },
        { text: 'Polyglutamate folate', why: 'Dietary/intracellular.' },
      ],
      answer: 2,
      explanation: 'Its release requires B12-dependent methionine synthase.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Leucovorin can rescue normal cells from methotrexate because it:',
      choices: [
        { text: 'Inhibits thymidylate synthase', why: 'That’s 5-FU.' },
        { text: 'Is already reduced and bypasses DHFR', why: 'Correct.' },
        { text: 'Increases DHFR expression', why: 'No.' },
        { text: 'Binds methotrexate in plasma', why: 'No.' },
        { text: 'Replaces B12', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Folinic acid = N⁵-formyl-THF.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which lab pattern distinguishes B12 deficiency from folate deficiency?',
      choices: [
        { text: '↑ Homocysteine and ↑ methylmalonic acid', why: 'Correct.' },
        { text: '↑ Homocysteine with normal MMA', why: 'Folate deficiency.' },
        { text: 'Low MCV', why: 'Both are macrocytic.' },
        { text: 'Hypersegmented neutrophils', why: 'Both.' },
        { text: 'Low reticulocyte count', why: 'Both.' },
      ],
      answer: 0,
      explanation: 'MMA rises only when methylmalonyl-CoA mutase (B12) fails.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The two human enzymes that require cobalamin are:',
      choices: [
        { text: 'Methionine synthase and methylmalonyl-CoA mutase', why: 'Correct.' },
        { text: 'DHFR and thymidylate synthase', why: 'Folate enzymes.' },
        { text: 'MTHFR and CBS', why: 'B2 and B6.' },
        { text: 'Pyruvate carboxylase and ACC', why: 'Biotin.' },
        { text: 'ALA synthase and ALT', why: 'B6.' },
      ],
      answer: 0,
      explanation: 'Methyl-Cbl and adenosyl-Cbl respectively.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Mild B12 deficiency can be treated with high-dose oral B12 even without intrinsic factor because:',
      choices: [
        { text: '~1% of free B12 is absorbed passively', why: 'Correct.' },
        { text: 'Oral B12 is absorbed in the stomach', why: 'No.' },
        { text: 'Haptocorrin substitutes for IF', why: 'No.' },
        { text: 'Gut bacteria convert it to an active form', why: 'No.' },
        { text: 'B12 is made in the liver', why: 'Bacteria only.' },
      ],
      answer: 0,
      explanation: '1,000 µg/day → ~10 µg absorbed.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Treating B12-deficiency megaloblastic anemia with high-dose folate alone risks:',
      choices: [
        { text: 'Progressive irreversible neurologic damage while the anemia improves', why: 'Correct.' },
        { text: 'Worsening anemia', why: 'Anemia improves.' },
        { text: 'Folate toxicity causing hemolysis', why: 'No.' },
        { text: 'Neural tube defects', why: 'No.' },
        { text: 'Hyperkalemia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The rationale for the folic acid UL.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Vitamin C is required for:',
      choices: [
        { text: 'Prolyl hydroxylation of collagen', why: 'Correct.' },
        { text: 'Lysyl oxidase cross-linking', why: 'Copper.' },
        { text: 'Glycine every third residue', why: 'Gene sequence.' },
        { text: 'Procollagen peptidase cleavage', why: 'Not vitamin C.' },
        { text: 'γ-Carboxylation', why: 'Vitamin K.' },
      ],
      answer: 0,
      explanation: 'Also lysyl hydroxylase and dopamine β-hydroxylase.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Humans require dietary vitamin C because they lack:',
      choices: [
        { text: 'L-Gulonolactone oxidase', why: 'Correct.' },
        { text: 'Dopamine β-hydroxylase', why: 'Present; uses vitamin C.' },
        { text: 'SVCT2', why: 'Present.' },
        { text: 'Prolyl hydroxylase', why: 'Present.' },
        { text: 'Glucose-6-phosphatase', why: 'Unrelated.' },
      ],
      answer: 0,
      explanation: 'The last step of ascorbate synthesis from glucose.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Vitamin C increases absorption of nonheme iron by:',
      choices: [
        { text: 'Reducing Fe³⁺ to Fe²⁺', why: 'Correct.' },
        { text: 'Oxidizing Fe²⁺ to Fe³⁺', why: 'Opposite.' },
        { text: 'Increasing hepcidin', why: 'Hepcidin blocks absorption.' },
        { text: 'Binding transferrin', why: 'No.' },
        { text: 'Inhibiting ferroportin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'DMT1 transports Fe²⁺.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Choline deficiency causes fatty liver mainly because of:',
      choices: [
        { text: 'Impaired phosphatidylcholine synthesis limiting VLDL secretion', why: 'Correct.' },
        { text: 'Excess acetylcholine', why: 'No.' },
        { text: 'Increased β-oxidation', why: 'No.' },
        { text: 'Loss of bile acids', why: 'Not primary.' },
        { text: 'Insulin deficiency', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Triglyceride gets stuck in the hepatocyte.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 68-year-old woman with hypothyroidism and vitiligo has fatigue, MCV 118, hypersegmented neutrophils, decreased vibration sense in the feet and a positive Romberg. Most specific test for the underlying cause?',
      choices: [
        { text: 'Anti-intrinsic factor antibodies', why: 'Correct. Pernicious anemia.' },
        { text: 'Serum folate', why: 'Won’t explain the neuro findings.' },
        { text: 'Ferritin', why: 'Microcytic.' },
        { text: 'Hemoglobin electrophoresis', why: 'No.' },
        { text: 'Schilling test', why: 'Obsolete.' },
      ],
      answer: 0,
      explanation: 'Autoimmune clustering; treat with IM B12. Also check MMA.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 25-year-old who uses inhaled nitrous oxide daily develops leg numbness, gait ataxia and loss of proprioception. Serum B12 is low-normal. Which pair of labs best supports the diagnosis?',
      choices: [
        { text: '↑ Methylmalonic acid and ↑ homocysteine', why: 'Correct. N₂O inactivates cobalamin.' },
        { text: '↓ Homocysteine', why: 'Opposite.' },
        { text: '↑ Ferritin', why: 'No.' },
        { text: '↓ Lactate', why: 'No.' },
        { text: '↑ Folate only', why: 'Not diagnostic.' },
      ],
      answer: 0,
      explanation: 'Functional B12 deficiency: subacute combined degeneration.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 27-year-old woman with epilepsy on valproate plans pregnancy. What folate recommendation is appropriate?',
      choices: [
        { text: 'High-dose folic acid (~4 mg/day) starting before conception', why: 'Correct.' },
        { text: 'No folate until a positive pregnancy test', why: 'Neural tube closes by day 28.' },
        { text: '400 µg only after the first trimester', why: 'Too late.' },
        { text: 'Folate is contraindicated with antiepileptics', why: 'No.' },
        { text: 'Vitamin B12 instead of folate', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Higher dose for valproate/carbamazepine or a prior NTD pregnancy.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 4-month-old with hypotonia, seizures, alopecia and an eczematous periorificial rash has lactic acidosis and 3-hydroxyisovaleric aciduria. The newborn screen was missed. Which enzyme is deficient?',
      choices: [
        { text: 'Biotinidase', why: 'Correct. Multiple carboxylase deficiency.' },
        { text: 'Phenylalanine hydroxylase', why: 'PKU.' },
        { text: 'Galactose-1-P uridyltransferase', why: 'Galactosemia.' },
        { text: 'MCAD', why: 'Hypoketotic hypoglycemia.' },
        { text: 'Cystathionine β-synthase', why: 'Homocystinuria.' },
      ],
      answer: 0,
      explanation: 'Treated with lifelong oral biotin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 72-year-old widower who eats mostly tea and toast has bleeding gums, corkscrew hairs with perifollicular hemorrhages, and a hemarthrosis of the knee. Which step in collagen synthesis is impaired?',
      choices: [
        { text: 'Hydroxylation of proline and lysine', why: 'Correct.' },
        { text: 'Glycosylation of hydroxylysine', why: 'Not vitamin C.' },
        { text: 'Lysyl oxidase cross-linking', why: 'Copper.' },
        { text: 'Procollagen cleavage', why: 'Ehlers–Danlos dermatosparaxis.' },
        { text: 'Triple-helix glycine', why: 'Osteogenesis imperfecta.' },
      ],
      answer: 0,
      explanation: 'Scurvy: prolyl and lysyl hydroxylases need ascorbate.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 55-year-old woman taking 10 mg biotin daily for hair growth has a TSH of 0.01 and very high free T4 but no symptoms of hyperthyroidism. Best next step?',
      choices: [
        { text: 'Stop biotin for ≥ 2 days and repeat the thyroid tests', why: 'Correct. Assay interference.' },
        { text: 'Start methimazole', why: 'Treating a lab artifact.' },
        { text: 'Radioactive iodine uptake scan', why: 'Premature.' },
        { text: 'Thyroidectomy', why: 'No.' },
        { text: 'Increase biotin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Biotin interferes with streptavidin–biotin immunoassays.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 46-year-old with rheumatoid arthritis on weekly methotrexate develops mouth ulcers and pancytopenia with macrocytosis. Mechanism and prevention?',
      choices: [
        { text: 'DHFR inhibition → ↓ THF; give folic acid (or leucovorin for toxicity)', why: 'Correct.' },
        { text: 'Thymidylate synthase inhibition; give B12', why: 'That’s 5-FU, and B12 won’t help.' },
        { text: 'B12 malabsorption; give IM B12', why: 'No.' },
        { text: 'Iron deficiency; give iron', why: 'Macrocytic.' },
        { text: 'Hemolysis; give steroids', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Low-dose MTX users take folic acid on non-MTX days.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 74-year-old with B12-deficiency subacute combined degeneration (sensory ataxia, positive Romberg) is starting IM B12. He wants OMT for chronic thoracolumbar pain. Most appropriate approach?',
      choices: [
        { text: 'Gentle indirect techniques (counterstrain, balanced ligamentous tension) with fall precautions; neurologic recovery depends on B12 replacement', why: 'Correct.' },
        { text: 'HVLA to the thoracic spine as first-line', why: 'Elderly, possible osteoporosis, poor proprioception.' },
        { text: 'OMT will reverse the dorsal column damage', why: 'No.' },
        { text: 'Standing techniques with eyes closed', why: 'Positive Romberg → fall risk.' },
        { text: 'Defer B12 until OMT is complete', why: 'Never delay B12.' },
      ],
      answer: 0,
      explanation: 'Match techniques to frailty and fall risk.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
