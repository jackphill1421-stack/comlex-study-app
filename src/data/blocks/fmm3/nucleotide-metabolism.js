// Source: FMM3/Biochemistry_export (1).zip › Nucleotide Metabolism - FA26.pptx — FMM3 Biochemistry (42 slides)
// Content marked beyondLecture is board-standard material not on the slides. Patient-photo slides (22, 26) are not reproduced.

const nuSvg = `<svg viewBox="0 0 680 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nucleotide synthesis with enzymes, drugs and diseases. Purines: ribose-5-phosphate from the pentose phosphate pathway becomes PRPP (PRPP synthetase, X-linked; overactivity causes gout). Glutamine-PRPP amidotransferase is the committed step, inhibited by AMP, GMP and 6-mercaptopurine. The ring is built on ribose to IMP (needs glycine, aspartate, glutamine, CO2 and N10-formyl-THF), which becomes AMP and GMP. Salvage: HGPRT converts hypoxanthine and guanine back to IMP and GMP (deficient in Lesch-Nyhan); APRT salvages adenine. Degradation: adenosine deaminase (deficiency causes SCID), purine nucleoside phosphorylase (deficiency causes T-cell immunodeficiency), xanthine oxidase to uric acid (blocked by allopurinol and febuxostat). Pyrimidines: CPS II makes carbamoyl phosphate from glutamine, CO2 and 2 ATP (activated by PRPP, inhibited by UTP); aspartate transcarbamoylase and dihydroorotase follow (the CAD protein); dihydroorotate dehydrogenase makes orotate (inhibited by leflunomide); UMP synthase adds PRPP and decarboxylates to UMP (deficient in hereditary orotic aciduria). UMP gives UTP and CTP. Ribonucleotide reductase makes deoxynucleotides (activated by ATP, inhibited by dATP and hydroxyurea). Thymidylate synthase converts dUMP to dTMP using methylene-THF (inhibited by 5-fluorouracil), and dihydrofolate reductase regenerates THF (inhibited by methotrexate, trimethoprim, pyrimethamine).">
<defs><marker id="nu-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.nu-t{fill:var(--ink);font-size:13px;font-weight:700}.nu-h{fill:var(--muted);font-size:10.5px;font-weight:700}.nu-n{fill:var(--ink);font-size:11.5px;font-weight:700}.nu-e{fill:var(--ink);font-size:10.5px}.nu-d{fill:var(--c1);font-size:10.5px;font-weight:700}.nu-x{fill:var(--c4);font-size:10.5px;font-weight:700}</style>
<text class="nu-t" x="340" y="18" text-anchor="middle">Nucleotide synthesis: enzymes, drugs (red) and diseases (purple)</text>
<text class="nu-h" x="170" y="42" text-anchor="middle">PURINES (ring built on ribose)</text>
<text class="nu-h" x="510" y="42" text-anchor="middle">PYRIMIDINES (ring first, then PRPP)</text>
<line x1="340" y1="34" x2="340" y2="372" stroke="var(--line)" stroke-dasharray="4 4"/>
<rect x="45.0" y="52" width="150" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="120" y="68" text-anchor="middle">Ribose-5-P (HMP shunt)</text>
<line x1="120" y1="76" x2="120" y2="98" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="130" y="91" text-anchor="start">PRPP synthetase</text>
<text class="nu-x" x="236" y="91" text-anchor="start">↑ = gout</text>
<rect x="85.0" y="98" width="70" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="120" y="114" text-anchor="middle">PRPP</text>
<line x1="120" y1="122" x2="120" y2="148" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="130" y="134" text-anchor="start">Gln-PRPP amidotransferase</text>
<text class="nu-d" x="130" y="146" text-anchor="start">committed; ⊣ AMP, GMP, 6-MP</text>
<rect x="45.0" y="150" width="150" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="120" y="166" text-anchor="middle">IMP (hypoxanthine)</text>
<text class="nu-e" x="202" y="160" text-anchor="start">from Gly, Asp, 2 Gln,</text>
<text class="nu-e" x="202" y="173" text-anchor="start">CO₂, 2 N¹⁰-formyl-THF</text>
<line x1="98" y1="174" x2="62" y2="198" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<line x1="142" y1="174" x2="178" y2="198" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<rect x="26.0" y="198" width="60" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="56" y="214" text-anchor="middle">AMP</text>
<rect x="154.0" y="198" width="60" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="184" y="214" text-anchor="middle">GMP</text>
<text class="nu-d" x="112" y="236" text-anchor="middle">mycophenolate ⊣ IMP DH (→ GMP)</text>
<rect x="10" y="252" width="320" height="116" rx="7" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="20" y="270" text-anchor="start">Salvage</text>
<text class="nu-e" x="94" y="270" text-anchor="start">HGPRT: hypoxanthine/guanine + PRPP → IMP/GMP</text>
<text class="nu-x" x="94" y="284" text-anchor="start">Lesch-Nyhan (X-linked): ↑ uric acid, self-injury</text>
<text class="nu-e" x="94" y="298" text-anchor="start">APRT: adenine + PRPP → AMP</text>
<text class="nu-n" x="20" y="318" text-anchor="start">Breakdown</text>
<text class="nu-e" x="94" y="318" text-anchor="start">adenosine → (ADA) inosine → (PNP) hypoxanthine</text>
<text class="nu-x" x="94" y="332" text-anchor="start">ADA ↓ = SCID; PNP ↓ = T-cell defect</text>
<text class="nu-e" x="94" y="348" text-anchor="start">→ xanthine → uric acid (xanthine oxidase)</text>
<text class="nu-d" x="94" y="362" text-anchor="start">allopurinol, febuxostat ⊣ XO</text>
<rect x="410.0" y="52" width="200" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="68" text-anchor="middle">Gln + CO₂ + 2 ATP</text>
<line x1="510" y1="76" x2="510" y2="98" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="520" y="91" text-anchor="start">CPS II (⊕ PRPP, ⊣ UTP)</text>
<rect x="435.0" y="98" width="150" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="114" text-anchor="middle">Carbamoyl-P</text>
<line x1="510" y1="122" x2="510" y2="148" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="520" y="134" text-anchor="start">+ Asp (ATCase), dihydroorotase</text>
<text class="nu-e" x="380" y="134" text-anchor="start">CAD protein</text>
<rect x="445.0" y="148" width="130" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="164" text-anchor="middle">Dihydroorotate</text>
<line x1="510" y1="172" x2="510" y2="194" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-d" x="520" y="187" text-anchor="start">DHODH ⊣ leflunomide</text>
<rect x="465.0" y="194" width="90" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="210" text-anchor="middle">Orotate</text>
<line x1="510" y1="218" x2="510" y2="244" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="520" y="230" text-anchor="start">+ PRPP; UMP synthase</text>
<text class="nu-x" x="520" y="242" text-anchor="start">↓ = orotic aciduria (no ↑ NH₃)</text>
<rect x="475.0" y="244" width="70" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="260" text-anchor="middle">UMP</text>
<line x1="545" y1="256" x2="590" y2="256" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-n" x="630" y="260" text-anchor="middle">UTP → CTP</text>
<line x1="510" y1="268" x2="510" y2="290" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="520" y="283" text-anchor="start">UDP → RNR → dUDP</text>
<rect x="475.0" y="290" width="70" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="306" text-anchor="middle">dUMP</text>
<line x1="510" y1="314" x2="510" y2="340" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#nu-ar)"/>
<text class="nu-e" x="520" y="326" text-anchor="start">thymidylate synthase</text>
<text class="nu-d" x="520" y="338" text-anchor="start">⊣ 5-FU (suicide inhibitor)</text>
<rect x="475.0" y="340" width="70" height="24" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="nu-n" x="510" y="356" text-anchor="middle">dTMP</text>
<text class="nu-e" x="420" y="312" text-anchor="middle">needs N⁵,N¹⁰-</text>
<text class="nu-e" x="420" y="324" text-anchor="middle">methylene-THF</text>
<rect x="10" y="380" width="660" height="82" rx="7" fill="var(--fill2)" stroke="var(--line)"/>
<text class="nu-e" x="22" y="398" text-anchor="start">Ribonucleotide reductase (both): NDP → dNDP using thioredoxin/NADPH; ⊕ ATP, ⊣ dATP</text>
<text class="nu-d" x="520" y="398" text-anchor="start">⊣ hydroxyurea</text>
<text class="nu-e" x="22" y="416" text-anchor="start">Folate recycling: dTMP synthesis leaves DHF; DHFR makes THF again</text>
<text class="nu-d" x="404" y="416" text-anchor="start">⊣ methotrexate (human), trimethoprim (bacteria),</text>
<text class="nu-d" x="404" y="430" text-anchor="start">pyrimethamine (protozoa)</text>
<text class="nu-e" x="22" y="448" text-anchor="start">Sulfonamides block bacterial folate synthesis (PABA analogs). 6-MP/azathioprine: thiopurine analogs.</text>
</svg>`;

export default {
  summary: [
    '**Nucleotides** = base + sugar + phosphate. Uses: DNA/RNA, coenzymes (NAD, FAD, CoA), energy (ATP/GTP), activated intermediates (UDP-glucose), second messengers (cAMP/cGMP), allosteric signals. Dietary nucleotides are **not** used for fuel. **De novo** synthesis (liver mainly) is energy-expensive; **salvage** recycles bases and is the main source for some cells (**lymphocytes**).',
    '**Purines**: ring is **built on ribose**. **PRPP synthetase** (X-linked; control point) makes PRPP; **glutamine-PRPP amidotransferase** is the **committed step** (⊣ AMP, GMP). Atoms: **N from Gln ×2, Asp, Gly**; **C from Gly ×2, N¹⁰-formyl-THF ×2, CO₂**. **IMP** (hypoxanthine) → AMP, GMP; ≥ 6 high-energy bonds per purine. **Salvage**: **HGPRT** (hypoxanthine, guanine), **APRT** (adenine). **Degradation** → **uric acid** via **xanthine oxidase**.',
    '**Purine diseases**: **gout** (urate > 7 mg/dL; 90% under-excretion; **needle-shaped, negatively birefringent** crystals, **1st MTP**; NSAIDs, **allopurinol/febuxostat**); **pseudogout** (CPPD; knee; **rhomboid, positively birefringent**); **Lesch-Nyhan** (**HGPRT**, X-linked: ↑PRPP/de novo → ↑uric acid, gout, **self-mutilation**, dystonia); **ADA deficiency** → **dATP** inhibits ribonucleotide reductase → **SCID** (T + B); **PNP deficiency** → T cells only.',
    '**Pyrimidines**: ring **made first** from **carbamoyl phosphate + aspartate**, then attached to PRPP. **CPS II** (cytosol; Gln as N; **⊕ PRPP, ⊣ UTP**; rate-limiting) → **CAD protein** (CPS II, ATCase, dihydroorotase) → orotate → **UMP synthase** (OPRT + OMP decarboxylase) → UMP → UTP → CTP. **Hereditary orotic aciduria** (UMP synthase): orotic acid in urine, **megaloblastic anemia unresponsive to B12/folate**, no hyperammonemia; treat **uridine (triacetate)**.',
    '**Deoxynucleotides**: **ribonucleotide reductase** (NDP → dNDP; thioredoxin/NADPH; **⊕ ATP, ⊣ dATP**; hydroxyurea). **dTMP** from dUMP by **thymidylate synthase** using **N⁵,N¹⁰-methylene-THF** (**5-FU** = suicide inhibitor) → DHF → **DHFR** (⊣ **methotrexate**; trimethoprim in bacteria). **Sulfonamides** block bacterial folate synthesis; **6-mercaptopurine** mimics hypoxanthine/guanine.',
  ],
  sections: [
    {
      id: 'basics',
      title: 'Nucleotide basics: de novo vs salvage',
      nodes: [
        { type: 'slide', n: 3, caption: 'Structure of nucleotides: purine bases (adenine, guanine; hypoxanthine) and pyrimidine bases (thymine, cytosine, uracil), ribose vs 2-deoxyribose, and phosphate.', identify: ['Adenine', 'Guanine', 'Thymine', 'Cytosine', 'Uracil', 'Ribose', '2-Deoxyribose', 'Phosphate'] },
        {
          type: 'table',
          head: ['Feature', 'De novo', 'Salvage'],
          rows: [
            ['**Meaning**', '"From scratch" (N from amino acids)', 'Re-use bases/nucleosides from nucleic acid breakdown or diet'],
            ['**Where**', 'Mainly **liver** (also brain, immune cells)', 'Most tissues; **major source in lymphocytes**'],
            ['**Cost**', 'Energy-expensive', 'Cheaper'],
            ['**Clinical**', 'Drug targets (antifolates, antimetabolites)', 'Devastating defects (Lesch-Nyhan, SCID)'],
          ],
        },
        { type: 'svg', title: 'Purine and pyrimidine synthesis at a glance', svg: nuSvg },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Purine vs pyrimidine',
          items: [
            '**PURe As Gold**: **PU**rines = **A**denine and **G**uanine (two rings). **CUT the PY**: **C**ytosine, **U**racil, **T**hymine are **PY**rimidines (one ring).',
            'Purines: **ribose first, then ring**; pyrimidines: **ring first, then ribose**.',
            'Purine atoms: **Gly, Asp, Gln** + CO₂ + THF ("**GAG**"). Pyrimidine atoms: **Asp + carbamoyl-P** (from Gln + CO₂).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'purine-synthesis',
      title: 'Purine synthesis',
      nodes: [
        { type: 'slide', n: 8, caption: 'Sources of purine ring atoms: N from glutamine (2), aspartate (1), glycine (1); C from glycine (2), N¹⁰-formyl-THF (2) and CO₂ (1).', identify: ['Aspartate', 'Glycine', 'Glutamine', 'N¹⁰-formyl-THF', 'CO₂'] },
        { type: 'slide', n: 9, caption: 'Step 1: PRPP synthetase makes PRPP ("activated pentose") from ribose-5-phosphate (HMP shunt); activated by Pᵢ, inhibited by purine ribonucleotides. A control point, not the committed step.', identify: ['Ribose-5-phosphate', 'PRPP synthetase', 'PRPP'] },
        { type: 'slide', n: 10, caption: 'First committed step: glutamine:PRPP amidotransferase adds the first N; highly regulated (PRPP availability; inhibited by AMP and GMP).', identify: ['Glutamine:PRPP amidotransferase', '5-Phosphoribosyl-1-amine'] },
        {
          type: 'list',
          items: [
            'The purine base is **built on the ribose** moiety.',
            '**PRPP** availability is a major determinant of rate; the committed step is **inhibited by AMP and GMP** (feedback).',
            'Ten steps later: **IMP** (base = **hypoxanthine**), the first purine nucleotide, branching to **AMP** (needs GTP + Asp) and **GMP** (needs ATP + Gln).',
            'Cost: **≥ 6 high-energy bonds** per purine; uses **folate** (N¹⁰-formyl-THF) and **glutamine** (not free NH₃) as N source.',
          ],
        },
        { type: 'slide', n: 12, caption: 'Ribonucleotide reductase converts ADP, GDP, CDP, UDP to their deoxy forms; activated by ATP, inhibited by dATP. dTMP is made from dUMP by thymidylate synthase.', identify: ['Ribonucleotide reductase', 'dNDP', 'dATP inhibition'] },
        {
          type: 'callout',
          variant: 'note',
          title: '"Dinucleotides" on slide 12',
          items: [
            'Slide 12 calls ADP, GDP, CDP and UDP "dinucleotides." They are **nucleoside diphosphates** (one base, two phosphates). A dinucleotide is two nucleotides joined (e.g., NAD⁺, FAD).',
          ],
        },
        { type: 'slide', n: 14, caption: 'Inhibitors of purine synthesis: sulfonamides (PABA analogs) block bacterial folate synthesis; methotrexate inhibits dihydrofolate reductase, slowing human purine (and thymidine) synthesis.', identify: ['Sulfonamides', 'Methotrexate', 'DHFR'] },
        {
          type: 'table',
          head: ['Drug', 'Target', 'Effect'],
          rows: [
            ['**Sulfonamides**', 'Bacterial **dihydropteroate synthase** (PABA analog)', 'Block bacterial folate synthesis; humans get folate from diet'],
            ['**Methotrexate**', '**DHFR** (human)', '↓THF → ↓purines and ↓dTMP; cancer, RA, ectopic pregnancy'],
            ['**Trimethoprim / pyrimethamine**', 'Bacterial / protozoal DHFR', 'Antimicrobial (beyond)'],
            ['**6-Mercaptopurine / azathioprine**', 'Converted by **HGPRT** to thio-IMP; inhibits PRPP amidotransferase/IMP conversions', 'Leukemia, immunosuppression; **allopurinol raises 6-MP levels** (XO degrades 6-MP, beyond)'],
            ['**Mycophenolate**', '**IMP dehydrogenase**', '↓GMP → lymphocytes (salvage-poor) starve (beyond)'],
            ['**Hydroxyurea**', '**Ribonucleotide reductase**', '↓dNTPs; also ↑HbF in sickle cell (beyond)'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Purine salvage: HGPRT returns hypoxanthine and guanine to IMP and GMP; APRT returns adenine to AMP (using PRPP). 6-mercaptopurine mimics hypoxanthine/guanine.', identify: ['HGPRT', 'APRT', 'PRPP', 'Adenosine deaminase', 'Purine nucleoside phosphorylase'] },
        { type: 'slide', n: 18, caption: 'Pathway summary: de novo synthesis to IMP, salvage via HGPRT and APRT, and degradation through hypoxanthine and xanthine to uric acid by xanthine oxidase.', identify: ['De novo synthesis', 'HGPRT', 'APRT', 'Xanthine oxidase', 'Uric acid'] },
      ],
    },
    {
      id: 'purine-disease',
      title: 'Purine degradation and diseases',
      nodes: [
        {
          type: 'list',
          items: [
            'Degradation: AMP → adenosine → (**adenosine deaminase, ADA**) inosine → (**purine nucleoside phosphorylase, PNP**) hypoxanthine → (**xanthine oxidase**) xanthine → (XO) **uric acid**. GMP → guanosine → guanine → xanthine.',
            'Most **de novo** synthesis is in the liver; other cells (especially **lymphocytes**) depend on **salvage**.',
          ],
        },
        {
          type: 'table',
          head: ['Feature', 'Gout', 'Pseudogout'],
          rows: [
            ['**Crystal**', '**Monosodium urate**', '**Calcium pyrophosphate dihydrate (CPPD)**'],
            ['**Cause**', 'Hyperuricemia (> 7.0 mg/dL): **under-excretion (~90%)** (renal), **overproduction (~10%)** (e.g., ↑PRPP synthetase)', 'Overactive nucleoside triphosphate pyrophosphohydrolase (↑ PPᵢ); aging, hyperparathyroidism, hemochromatosis (beyond)'],
            ['**Classic joint**', '**1st MTP** (podagra)', '**Knee**'],
            ['**Microscopy**', '**Needle-shaped, negatively birefringent**', '**Rhomboid, positively birefringent**'],
            ['**Triggers**', 'Stress, illness, **alcohol**, excess **meat/seafood**', '—'],
            ['**Chronic**', '**Tophi**, stiff swollen joints, **uric acid kidney stones**', 'Chondrocalcinosis'],
          ],
        },
        { type: 'slide', n: 24, caption: 'Gout vs pseudogout: urate crystals (needle-shaped, negatively birefringent; MTP) vs CPPD crystals (rhomboid, positively birefringent; knee).', identify: ['Monosodium urate crystals', 'CPPD crystals'] },
        {
          type: 'table',
          head: ['Gout treatment', 'Mechanism'],
          rows: [
            ['**NSAIDs** (also colchicine, steroids, beyond)', 'Treat the inflammatory flare'],
            ['**Allopurinol, febuxostat**', 'Inhibit **xanthine oxidase** → ↓uric acid production'],
            ['**Probenecid** (beyond)', 'Uricosuric: ↓ renal urate reabsorption'],
            ['**Lifestyle**', 'Limit **red and organ meats**, **beer/alcohol** (yeast), stay hydrated; sugary drinks/fructose also raise urate (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Vegetables and gout',
          items: [
            'Slide 23 lists asparagus, spinach, beans, peas, lentils, oatmeal, cauliflower and mushrooms as foods to avoid. **Purine-rich vegetables have not been shown to raise gout risk**, and current rheumatology guidance (e.g., ACR 2020) does not restrict them. Focus on **meat/organ meat, seafood, alcohol (especially beer) and high-fructose drinks**.',
            'Slide 42 lists "increased xanthine oxidase activity" as a gout cause; overproduction gout is classically from **↑PRPP synthetase** activity or **HGPRT** deficiency, not XO overactivity.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 25, caption: 'Disorders of purine salvage: ADA deficiency (SCID: T and B cells depleted), HGPRT deficiency (Lesch-Nyhan: gout and self-mutilation), PNP deficiency (T cells depleted).', identify: ['Adenosine deaminase', 'HGPRT', 'Purine nucleoside phosphorylase'] },
        {
          type: 'table',
          head: ['Disease', 'Enzyme', 'Mechanism', 'Findings'],
          rows: [
            ['**Lesch-Nyhan**', '**HGPRT** (X-linked recessive)', 'Bases can’t be salvaged → degraded to uric acid; unused **PRPP** drives **↑de novo** synthesis (↑IMP) → more uric acid', 'Children: **self-injury** (lip/finger biting, head banging), involuntary jerking/flailing (dystonia), **gout, kidney stones**, intellectual disability'],
            ['**SCID (ADA)**', '**Adenosine deaminase**', '↑**dATP** in lymphocytes **inhibits ribonucleotide reductase** → no dNTPs → no DNA synthesis', '**Absent T and B cells**: recurrent bacterial/viral/fungal infections, chronic diarrhea, rashes, absent tonsils, bone abnormalities'],
            ['**PNP deficiency**', '**Purine nucleoside phosphorylase**', '↑dGTP is toxic to T cells', '**T cells** depleted; less severe than SCID; neurologic problems (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lesch-Nyhan "HGPRT" mnemonic (beyond lecture)',
          items: [
            '**H**yperuricemia, **G**out, **P**issed off (aggression, self-mutilation), **R**etardation (intellectual disability), dys**T**onia.',
            'Treat hyperuricemia with **allopurinol/febuxostat**; it doesn’t fix the neurologic features.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pyrimidines',
      title: 'Pyrimidine synthesis, salvage and degradation',
      nodes: [
        {
          type: 'list',
          items: [
            'Unlike purines, pyrimidines are **not built as nucleotides**: the ring is **completed first**, then attached to PRPP.',
            'Only **two** precursors: **carbamoyl phosphate** and **aspartate**.',
          ],
        },
        { type: 'slide', n: 30, caption: 'CPS II makes carbamoyl phosphate for pyrimidines from HCO₃⁻, glutamine and 2 ATP; it is rate-limiting, activated by PRPP and inhibited by UTP. Table compares CPS I (mitochondria, urea cycle, NH₃, NAG activator) with CPS II (cytosol, pyrimidines, glutamine, PRPP activator, UTP inhibitor).', identify: ['CPS I', 'CPS II', 'Glutamine', 'Carbamoyl phosphate'] },
        {
          type: 'table',
          head: ['Feature', 'CPS I', 'CPS II'],
          rows: [
            ['**Location**', 'Mitochondria (liver)', '**Cytosol** (all cells)'],
            ['**Pathway**', 'Urea cycle', '**Pyrimidine synthesis**'],
            ['**N source**', '**NH₃**', '**Glutamine** (amide N)'],
            ['**Activator**', '**N-acetylglutamate**', '**PRPP**'],
            ['**Inhibitor**', '—', '**UTP**'],
          ],
        },
        { type: 'slide', n: 32, caption: 'Multifunctional enzymes: the CAD protein (CPS II, aspartate transcarbamoylase, dihydroorotase) and UMP synthase (orotate phosphoribosyltransferase + OMP decarboxylase) channel intermediates between active sites.', identify: ['CAD protein', 'Dihydroorotate dehydrogenase', 'UMP synthase', 'Orotate', 'UMP'] },
        {
          type: 'list',
          items: [
            '**Metabolic channeling**: intermediates pass between active sites of one multifunctional polypeptide (CAD: steps 1–3; UMP synthase: last 2 steps).',
            '**Dihydroorotate dehydrogenase** (mitochondrial inner membrane) makes orotate; **leflunomide** inhibits it (beyond).',
            'UMP + ATP → UDP (NMP kinase) → UTP (NDP kinase); **CTP synthetase** aminates UTP → CTP (glutamine).',
            'Deoxy forms: **ribonucleotide reductase** (thioredoxin, NADPH; ⊕ATP, ⊣dATP) makes dUDP, dCDP.',
          ],
        },
        { type: 'slide', n: 35, caption: 'dTMP synthesis: thymidylate synthase transfers a methyl (from N⁵,N¹⁰-methylene-THF) to dUMP, oxidizing the folate to DHF; DHFR reduces DHF back to THF. Ribonucleotide reductase is not used for dTMP.', identify: ['dUMP', 'Thymidylate synthase', 'N⁵,N¹⁰-methylene-THF', 'DHF', 'DHFR', 'dTMP'] },
        { type: 'slide', n: 36, caption: 'Inhibitors: 5-fluorouracil (as 5-FdUMP) covalently traps thymidylate synthase (suicide inhibitor); methotrexate inhibits DHFR, cutting both purine and dTMP synthesis.', identify: ['5-FdUMP', 'Thymidylate synthase', 'Methotrexate', 'DHFR'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why antifolates and 5-FU hit dividing cells',
          items: [
            'Thymidylate synthase is the **only** reaction that **oxidizes** THF to DHF. Every dTMP made consumes a reduced folate, so dividing cells depend on **DHFR** to keep regenerating THF.',
            '**Methotrexate** (DHFR) starves the cell of THF → ↓dTMP **and** ↓purines. **5-FU** (TS) blocks dTMP directly. **Leucovorin** (folinic acid) bypasses DHFR to rescue normal cells from methotrexate (but **worsens** 5-FU toxicity by stabilizing the TS–FdUMP complex) (beyond).',
          ],
        },
        { type: 'slide', n: 37, caption: 'Pyrimidine base salvage: uridine phosphorylase and thymidine phosphorylase convert free bases to nucleosides; thymidine kinase makes dTMP (a marker of proliferation).', identify: ['Uridine phosphorylase', 'Thymidine phosphorylase', 'Thymidine kinase'] },
        {
          type: 'list',
          items: [
            '**Pyrimidine salvage** occurs in most tissues and is **less clinically significant** than purine salvage.',
            '**Degradation**: nucleotidases → nucleosides; **cytosine/uracil → β-alanine + NH₄⁺ + CO₂**; **thymine → β-aminoisobutyrate + NH₄⁺ + CO₂** (water-soluble; no uric acid equivalent).',
          ],
        },
        { type: 'slide', n: 40, caption: 'Hereditary orotic aciduria: loss of UMP synthase → orotic acid in urine, severe megaloblastic anemia not responsive to B12/folate, growth retardation; treat with uridine (uridine triacetate, Xuriden) to bypass the block.', identify: ['UMP synthase', 'Orotic acid', 'Uridine bypass'] },
        {
          type: 'table',
          head: ['Compare', 'Purine biosynthesis', 'Pyrimidine biosynthesis'],
          rows: [
            ['**Main route**', '**Salvage** is a major pathway', '**De novo** is the major pathway'],
            ['**Ring assembly**', 'Built **while attached to ribose**', 'Built first, **then attached** to ribose (PRPP)'],
            ['**Key intermediate**', '**IMP** (not a typical nucleotide) → AMP, GMP', '**UMP** (a typical nucleotide) → UTP, CTP, dTMP'],
            ['**Defects cause**', '**Uric acid** buildup', '**Orotic acid** buildup'],
          ],
        },
        {
          type: 'table',
          head: ['Megaloblastic anemia', 'Homocysteine', 'MMA', 'Neuro signs', 'Orotic acid'],
          rows: [
            ['**Folate deficiency**', '↑', 'Normal', 'No', 'Normal'],
            ['**B12 deficiency**', '↑', '**↑**', '**Yes**', 'Normal'],
            ['**Orotic aciduria**', 'Normal', 'Normal', '±', '**↑↑** (no hyperammonemia)'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which atoms of the purine ring come from glycine?',
      choices: [
        { text: 'One N and two C', why: 'Correct. Glycine is incorporated whole.' },
        { text: 'Two N only', why: 'Glutamine gives 2 N.' },
        { text: 'One C only', why: 'CO₂ gives 1 C.' },
        { text: 'No atoms', why: 'It contributes 3.' },
        { text: 'All the carbons', why: 'THF and CO₂ also contribute.' },
      ],
      answer: 0,
      explanation: 'N: Gln×2, Asp, Gly; C: Gly×2, N¹⁰-formyl-THF×2, CO₂.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'What is the committed step of de novo purine synthesis?',
      choices: [
        { text: 'PRPP synthetase', why: 'Control point, not committed (PRPP has other uses).' },
        { text: 'Glutamine:PRPP amidotransferase', why: 'Correct.' },
        { text: 'IMP dehydrogenase', why: 'Branch to GMP.' },
        { text: 'Ribonucleotide reductase', why: 'Deoxy formation.' },
        { text: 'Xanthine oxidase', why: 'Degradation.' },
      ],
      answer: 1,
      explanation: 'Inhibited by AMP and GMP.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which enzyme deficiency causes Lesch-Nyhan syndrome?',
      choices: [
        { text: 'APRT', why: 'Adenine salvage (2,8-dihydroxyadenine stones).' },
        { text: 'HGPRT', why: 'Correct.' },
        { text: 'ADA', why: 'SCID.' },
        { text: 'PNP', why: 'T-cell deficiency.' },
        { text: 'Xanthine oxidase', why: 'Xanthinuria.' },
      ],
      answer: 1,
      explanation: 'X-linked recessive.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why does adenosine deaminase deficiency destroy lymphocytes?',
      choices: [
        { text: 'Excess uric acid', why: 'No.' },
        { text: 'dATP accumulates and inhibits ribonucleotide reductase, halting DNA synthesis', why: 'Correct.' },
        { text: 'Lack of PRPP', why: 'No.' },
        { text: 'Orotic acid toxicity', why: 'Pyrimidine.' },
        { text: 'Autoimmune destruction', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lymphocytes rely on salvage.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Joint aspirate shows needle-shaped, negatively birefringent crystals. Which crystal?',
      choices: [
        { text: 'Calcium pyrophosphate', why: 'Rhomboid, positive.' },
        { text: 'Monosodium urate', why: 'Correct. Gout.' },
        { text: 'Cholesterol', why: 'Plate-like.' },
        { text: 'Calcium oxalate', why: 'No.' },
        { text: 'Cystine', why: 'Urine, hexagonal.' },
      ],
      answer: 1,
      explanation: 'Classic 1st MTP.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Allopurinol and febuxostat lower uric acid by inhibiting:',
      choices: [
        { text: 'PRPP synthetase', why: 'No.' },
        { text: 'Xanthine oxidase', why: 'Correct.' },
        { text: 'HGPRT', why: 'No.' },
        { text: 'URAT1', why: 'Uricosurics.' },
        { text: 'ADA', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Blocks hypoxanthine → xanthine → urate.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which statement correctly contrasts CPS I and CPS II?',
      choices: [
        { text: 'CPS II is mitochondrial and uses NH₃', why: 'Those describe CPS I.' },
        { text: 'CPS II is cytosolic, uses glutamine, is activated by PRPP and inhibited by UTP', why: 'Correct.' },
        { text: 'Both need N-acetylglutamate', why: 'CPS I only.' },
        { text: 'CPS I makes pyrimidines', why: 'Urea cycle.' },
        { text: 'CPS II is inhibited by PRPP', why: 'Activated.' },
      ],
      answer: 1,
      explanation: 'Rate-limiting step of pyrimidine synthesis.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which enzyme is deficient in hereditary orotic aciduria?',
      choices: [
        { text: 'OTC', why: 'Urea cycle (with hyperammonemia).' },
        { text: 'UMP synthase', why: 'Correct.' },
        { text: 'CPS II', why: 'Upstream.' },
        { text: 'Thymidylate synthase', why: 'No.' },
        { text: 'DHFR', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Treat with uridine.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'dTMP is made from dUMP by:',
      choices: [
        { text: 'Ribonucleotide reductase', why: 'Makes dNDPs; not used for dTMP.' },
        { text: 'Thymidylate synthase using N⁵,N¹⁰-methylene-THF', why: 'Correct.' },
        { text: 'DHFR', why: 'Regenerates THF.' },
        { text: 'Methionine synthase', why: 'No.' },
        { text: 'Thymidine phosphorylase', why: 'Salvage.' },
      ],
      answer: 1,
      explanation: 'Oxidizes THF to DHF.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Methotrexate inhibits:',
      choices: [
        { text: 'Thymidylate synthase', why: '5-FU.' },
        { text: 'Dihydrofolate reductase', why: 'Correct.' },
        { text: 'Ribonucleotide reductase', why: 'Hydroxyurea.' },
        { text: 'Xanthine oxidase', why: 'Allopurinol.' },
        { text: 'Dihydropteroate synthase', why: 'Sulfonamides.' },
      ],
      answer: 1,
      explanation: '↓THF → ↓purines and ↓dTMP.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Ribonucleotide reductase is allosterically:',
      choices: [
        { text: 'Activated by dATP', why: 'Inhibited.' },
        { text: 'Activated by ATP and inhibited by dATP', why: 'Correct.' },
        { text: 'Inhibited by ATP', why: 'Activated.' },
        { text: 'Unregulated', why: 'Tightly regulated.' },
        { text: 'Activated by UTP', why: 'No.' },
      ],
      answer: 1,
      explanation: 'dATP buildup (ADA deficiency) blocks it.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement contrasts purine and pyrimidine synthesis correctly?',
      choices: [
        { text: 'Pyrimidines are built on ribose', why: 'Purines are.' },
        { text: 'Purines are built on PRPP; pyrimidine rings are made first then attached to PRPP', why: 'Correct.' },
        { text: 'Both make IMP', why: 'Purines only.' },
        { text: 'Pyrimidine defects cause uric acid buildup', why: 'Orotic acid.' },
        { text: 'Pyrimidines need glycine', why: 'Purines.' },
      ],
      answer: 1,
      explanation: 'Lecture compare/contrast slide.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 3-year-old boy has developmental delay, writhing movements, and bites his lips and fingers. His diapers have orange "sand." Serum uric acid is high. Which enzyme is deficient and why is uric acid high?',
      choices: [
        { text: 'HGPRT: purines can’t be salvaged, and unused PRPP drives de novo synthesis', why: 'Correct. Lesch-Nyhan.' },
        { text: 'Xanthine oxidase overactivity', why: 'Not the mechanism.' },
        { text: 'ADA deficiency', why: 'SCID.' },
        { text: 'APRT deficiency', why: 'Different stones; no neuro picture.' },
        { text: 'UMP synthase', why: 'Orotic aciduria.' },
      ],
      answer: 0,
      explanation: 'Orange crystals = urate.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 5-month-old has recurrent pneumonia, thrush, chronic diarrhea and no palpable lymph nodes; the thymic shadow is absent. Lymphocytes are very low (T and B). Which metabolite accumulates?',
      choices: [
        { text: 'dATP (from ADA deficiency) inhibiting ribonucleotide reductase', why: 'Correct.' },
        { text: 'Uric acid', why: 'No.' },
        { text: 'Orotic acid', why: 'No.' },
        { text: 'dGTP only, sparing B cells', why: 'PNP deficiency (T cells).' },
        { text: 'Homocysteine', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with enzyme replacement, HSCT or gene therapy (beyond).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 52-year-old man wakes with an exquisitely painful, red, swollen right big toe after a night of beer and steak. Aspirate shows needle-shaped, negatively birefringent crystals. Best acute treatment?',
      choices: [
        { text: 'NSAID (or colchicine/steroids)', why: 'Correct. Treat the flare.' },
        { text: 'Increase purine-rich vegetables', why: 'Irrelevant.' },
        { text: 'Antibiotics alone', why: 'Crystals confirm gout.' },
        { text: 'Methotrexate', why: 'No.' },
        { text: 'Calcium supplements', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Long-term: urate-lowering (allopurinol/febuxostat) for recurrent flares or tophi.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 72-year-old woman has an acutely swollen knee. Aspirate shows rhomboid, positively birefringent crystals; X-ray shows chondrocalcinosis. Diagnosis?',
      choices: [
        { text: 'Pseudogout (CPPD)', why: 'Correct.' },
        { text: 'Gout', why: 'Needle-shaped, negative.' },
        { text: 'Septic arthritis', why: 'Crystals point to CPPD (but culture anyway).' },
        { text: 'Osteoarthritis', why: 'No crystals.' },
        { text: 'Lesch-Nyhan', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Overactive NTP pyrophosphohydrolase → PPᵢ.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 9-month-old has failure to thrive and megaloblastic anemia that does not respond to B12 or folate. Ammonia is normal; urine contains needle-like orotic acid crystals. Best treatment?',
      choices: [
        { text: 'Uridine (triacetate)', why: 'Correct. Bypasses UMP synthase.' },
        { text: 'Sodium benzoate', why: 'For hyperammonemia.' },
        { text: 'Higher-dose folate', why: 'Already failed.' },
        { text: 'Citrulline', why: 'OTC deficiency.' },
        { text: 'Allopurinol', why: 'Purine pathway.' },
      ],
      answer: 0,
      explanation: 'UMP also feeds back to inhibit CPS II, reducing orotate.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 60-year-old with colon cancer receives 5-fluorouracil. Which enzyme is irreversibly inhibited, and what is the consequence?',
      choices: [
        { text: 'Thymidylate synthase (by 5-FdUMP): ↓dTMP, impaired DNA synthesis', why: 'Correct.' },
        { text: 'DHFR', why: 'Methotrexate.' },
        { text: 'Ribonucleotide reductase', why: 'Hydroxyurea.' },
        { text: 'HGPRT', why: 'No.' },
        { text: 'Xanthine oxidase', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Suicide inhibitor.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A kidney-transplant patient on azathioprine (a 6-MP prodrug) is started on allopurinol for gout and develops severe pancytopenia. Why?',
      choices: [
        { text: 'Xanthine oxidase normally inactivates 6-MP; allopurinol blocks it, raising 6-MP levels', why: 'Correct.' },
        { text: 'Allopurinol causes B12 deficiency', why: 'No.' },
        { text: 'Azathioprine raises uric acid', why: 'Not the issue.' },
        { text: 'Allopurinol inhibits DHFR', why: 'No.' },
        { text: 'HGPRT is inhibited by allopurinol', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Reduce the thiopurine dose by ~75% or avoid the combination.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A woman with an ectopic pregnancy is treated with methotrexate. Which two pathways in the rapidly dividing trophoblast are impaired?',
      choices: [
        { text: 'De novo purine synthesis and dTMP synthesis (both need THF from DHFR)', why: 'Correct.' },
        { text: 'Glycolysis and TCA cycle', why: 'No.' },
        { text: 'Urea cycle and gluconeogenesis', why: 'No.' },
        { text: 'Purine salvage only', why: 'No.' },
        { text: 'Pyrimidine degradation', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture slide 36.',
      omm: false,
    },
  ],
};
